const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('./asyncHandler');
const { errorResponse } = require('../utils/responseHelper');

// Protect Routes (Token Verification)
exports.protect = asyncHandler(async (req, res, next) => {
    let token;

    // 1. Check if token exists in Authorization Header (Bearer <token>)
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return errorResponse(res, 401, 'Not authorized to access this route, token missing');
    }

    try {
        // 2. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Find user and attach to req.user (Password will NOT come because select: false!)
        req.user = await User.findById(decoded.id);

        if (!req.user) {
            return errorResponse(res, 404, 'No user found with this token');
        }

        next(); // அடுத்த Controller-க்கு அனுமதி!
    } catch (error) {
        return errorResponse(res, 401, 'Not authorized, token invalid or expired');
    }
});