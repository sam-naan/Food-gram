const jwt = require('jsonwebtoken');

// One place that decides how the login cookie and the token inside it look.
const COOKIE_NAME = 'token';
const TOKEN_TTL = '7d';
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days, same as TOKEN_TTL

const ROLES = Object.freeze({
    USER: 'user',
    PARTNER: 'partner',
});

// Options shared by setting and clearing the cookie.
// clearCookie only removes a cookie when these match the ones it was set with.
function cookieOptions() {
    return {
        httpOnly: true, // page scripts cannot read the token
        sameSite: 'lax', // not sent on cross-site form posts or embeds
        secure: process.env.NODE_ENV === 'production', // HTTPS only in production
        path: '/',
    };
}

// Sign a token carrying the account id and its role, and set it as the cookie.
function issueAuthCookie(res, { id, role }) {
    const token = jwt.sign(
        { id: String(id), role },
        process.env.JWT_SECRET,
        { expiresIn: TOKEN_TTL }
    );
    res.cookie(COOKIE_NAME, token, { ...cookieOptions(), maxAge: MAX_AGE_MS });
    return token;
}

function clearAuthCookie(res) {
    res.clearCookie(COOKIE_NAME, cookieOptions());
}

module.exports = {
    COOKIE_NAME,
    ROLES,
    cookieOptions,
    issueAuthCookie,
    clearAuthCookie,
};
