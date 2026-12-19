// src/middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require('../models/user.model');
const { COOKIE_NAME, ROLES } = require('../utils/authCookie');

// Read and verify the login cookie. Returns { decoded } or { status, message }.
function readToken(req) {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
        return { status: 401, message: 'Please login first' };
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Tokens issued before roles existed carry no role: treat them as invalid
        if (!Object.values(ROLES).includes(decoded.role)) {
            return { status: 401, message: 'Invalid token' };
        }
        return { decoded };
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return { status: 401, message: 'Session expired, please login again' };
        }
        return { status: 401, message: 'Invalid token' };
    }
}

// Build a middleware that lets through only the given roles.
// The role is checked from the token first, so a wrong-role request
// is rejected with 403 before any database lookup.
function requireRole(...allowedRoles) {
    return async function authMiddleware(req, res, next) {
        const { decoded, status, message } = readToken(req);
        if (!decoded) {
            return res.status(status).json({ message });
        }
        if (!allowedRoles.includes(decoded.role)) {
            return res.status(403).json({ message: 'You do not have access to this resource' });
        }

        if (decoded.role === ROLES.USER) {
            const user = await userModel.findById(decoded.id);
            if (!user) return res.status(401).json({ message: 'Unauthorized' });
            req.user = user;
        } else {
            const foodPartner = await foodPartnerModel.findById(decoded.id);
            if (!foodPartner) return res.status(401).json({ message: 'Unauthorized' });
            req.foodPartner = foodPartner;
        }

        req.auth = { id: decoded.id, role: decoded.role };
        next();
    };
}

const authUserMiddleware = requireRole(ROLES.USER);
const authFoodPartnerMiddleware = requireRole(ROLES.PARTNER);
// For read-only routes that both customers and food partners may use
const authAnyMiddleware = requireRole(ROLES.USER, ROLES.PARTNER);

module.exports = {
    authUserMiddleware,
    authFoodPartnerMiddleware,
    authAnyMiddleware,
    requireRole,
};
