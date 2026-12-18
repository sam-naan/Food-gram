// Tests for secure, role-aware sessions (issue #9).
// The models are mocked, so these tests need no running MongoDB.
process.env.JWT_SECRET = 'test-secret';

// uuid v13 ships only as an ES module, which Jest's CommonJS loader cannot require
jest.mock('uuid', () => ({ v4: () => 'test-uuid' }));
jest.mock('../src/models/user.model', () => ({
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
}));
jest.mock('../src/models/foodpartner.model', () => ({
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
}));
jest.mock('../src/models/food.model', () => ({
    find: jest.fn(),
    create: jest.fn(),
}));

const request = require('supertest');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const app = require('../src/app');
const userModel = require('../src/models/user.model');
const foodPartnerModel = require('../src/models/foodpartner.model');
const foodModel = require('../src/models/food.model');

const USER = { _id: '64b000000000000000000001', fullname: 'Demo Foodie', username: 'demofoodie', email: 'foodie@foodgram.dev' };
const PARTNER = { _id: '64b000000000000000000002', restaurant_name: 'Food-Gram Kitchen', owner_name: 'Chef Demo', email: 'partner@foodgram.dev', phone_no: '1', address: 'x' };

const tokenFor = (payload, options = { expiresIn: '7d' }) => jwt.sign(payload, process.env.JWT_SECRET, options);
const userToken = () => tokenFor({ id: USER._id, role: 'user' });
const partnerToken = () => tokenFor({ id: PARTNER._id, role: 'partner' });
const authCookie = (res) => (res.headers['set-cookie'] || []).find((c) => c.startsWith('token='));

let hashed;
beforeAll(async () => {
    hashed = await bcryptjs.hash('password123', 4);
});

beforeEach(() => {
    jest.clearAllMocks();
    delete process.env.NODE_ENV;
    userModel.findById.mockImplementation(async (id) => (id === USER._id ? USER : null));
    foodPartnerModel.findById.mockImplementation(async (id) => (id === PARTNER._id ? PARTNER : null));
    foodModel.find.mockResolvedValue([]);
});

describe('auth cookie', () => {
    test('customer login sets an HttpOnly, SameSite=Lax cookie that expires in 7 days', async () => {
        userModel.findOne.mockResolvedValue({ ...USER, password: hashed });
        const res = await request(app).post('/api/auth/user/login').send({ email: USER.email, password: 'password123' });

        expect(res.status).toBe(200);
        const cookie = authCookie(res);
        expect(cookie).toMatch(/HttpOnly/);
        expect(cookie).toMatch(/SameSite=Lax/);
        expect(cookie).toMatch(/Max-Age=604800/);
        expect(cookie).toMatch(/Path=\//);
        expect(cookie).not.toMatch(/Secure/); // only in production
    });

    test('the token carries the role and a 7-day expiry', async () => {
        userModel.findOne.mockResolvedValue({ ...USER, password: hashed });
        const res = await request(app).post('/api/auth/user/login').send({ email: USER.email, password: 'password123' });

        const token = authCookie(res).split(';')[0].replace('token=', '');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        expect(decoded.role).toBe('user');
        expect(decoded.id).toBe(USER._id);
        expect(decoded.exp - decoded.iat).toBe(7 * 24 * 60 * 60);
    });

    test('food partner registration issues a partner token', async () => {
        foodPartnerModel.findOne.mockResolvedValue(null);
        foodPartnerModel.create.mockResolvedValue(PARTNER);
        const res = await request(app).post('/api/auth/food-partner/register').send({ ...PARTNER, password: 'password123' });

        expect(res.status).toBe(201);
        const token = authCookie(res).split(';')[0].replace('token=', '');
        expect(jwt.verify(token, process.env.JWT_SECRET).role).toBe('partner');
    });

    test('the cookie is Secure in production', async () => {
        process.env.NODE_ENV = 'production';
        userModel.findOne.mockResolvedValue({ ...USER, password: hashed });
        const res = await request(app).post('/api/auth/user/login').send({ email: USER.email, password: 'password123' });
        expect(authCookie(res)).toMatch(/Secure/);
    });
});

describe('login error messages', () => {
    test('unknown email and wrong password return the same message', async () => {
        userModel.findOne.mockResolvedValueOnce(null);
        const unknown = await request(app).post('/api/auth/user/login').send({ email: 'nobody@x.dev', password: 'password123' });

        userModel.findOne.mockResolvedValueOnce({ ...USER, password: hashed });
        const wrong = await request(app).post('/api/auth/user/login').send({ email: USER.email, password: 'wrong' });

        expect(unknown.status).toBe(400);
        expect(wrong.status).toBe(400);
        expect(unknown.body.message).toBe(wrong.body.message);
    });
});

describe('role checks on routes', () => {
    test('a customer can load the feed', async () => {
        const res = await request(app).get('/api/food').set('Cookie', `token=${userToken()}`);
        expect(res.status).toBe(200);
    });

    test('a food partner can load the feed too', async () => {
        const res = await request(app).get('/api/food').set('Cookie', `token=${partnerToken()}`);
        expect(res.status).toBe(200);
    });

    test('no cookie returns 401', async () => {
        const res = await request(app).get('/api/food');
        expect(res.status).toBe(401);
    });

    test('a customer token on a partner-only route returns 403 without a database lookup', async () => {
        const res = await request(app).post('/api/food').set('Cookie', `token=${userToken()}`);
        expect(res.status).toBe(403);
        expect(foodPartnerModel.findById).not.toHaveBeenCalled();
        expect(userModel.findById).not.toHaveBeenCalled();
    });

    test('a partner token passes the partner-only check', async () => {
        // No video attached, so the controller answers 400: auth let the request through
        const res = await request(app).post('/api/food').set('Cookie', `token=${partnerToken()}`);
        expect(res.status).toBe(400);
        expect(res.body.message).toBe('Video file is required');
    });

    test('an account that no longer exists returns 401', async () => {
        const ghost = tokenFor({ id: '64b0000000000000000000ff', role: 'user' });
        const res = await request(app).get('/api/food').set('Cookie', `token=${ghost}`);
        expect(res.status).toBe(401);
    });
});

describe('invalid tokens', () => {
    test('an expired token returns 401 with a clear message', async () => {
        const expired = tokenFor({ id: USER._id, role: 'user' }, { expiresIn: -10 });
        const res = await request(app).get('/api/food').set('Cookie', `token=${expired}`);
        expect(res.status).toBe(401);
        expect(res.body.message).toMatch(/expired/i);
    });

    test('a token signed with the wrong secret returns 401', async () => {
        const forged = jwt.sign({ id: USER._id, role: 'user' }, 'not-the-secret');
        const res = await request(app).get('/api/food').set('Cookie', `token=${forged}`);
        expect(res.status).toBe(401);
    });

    test('an old token without a role returns 401', async () => {
        const legacy = tokenFor({ id: USER._id });
        const res = await request(app).get('/api/food').set('Cookie', `token=${legacy}`);
        expect(res.status).toBe(401);
    });
});

describe('logout', () => {
    test.each([
        ['customer', '/api/auth/user/logout'],
        ['food partner', '/api/auth/food-partner/logout'],
    ])('%s logout clears the cookie with matching options', async (_who, url) => {
        const res = await request(app).post(url);
        expect(res.status).toBe(200);
        const cookie = authCookie(res);
        expect(cookie).toMatch(/^token=;/);
        expect(cookie).toMatch(/Expires=Thu, 01 Jan 1970/);
        expect(cookie).toMatch(/HttpOnly/);
        expect(cookie).toMatch(/SameSite=Lax/);
    });
});
