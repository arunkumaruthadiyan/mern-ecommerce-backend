const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const asyncHandler = require('../middlewares/asyncHandler');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// @desc    Register a new user
// @route   POST /api/auth/register
exports.register = asyncHandler(async (req, res) => {

    const { name, email, password } = req.body || {};

    // 1. Basic Validation
    if (!name || !email || !password) {
        return errorResponse(res, 400, 'Please provide name, email, and password');
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return errorResponse(res, 400, 'User already exists with this email');
    }

    // 3. Create User (password will be hashed automatically by pre-save hook)
    const user = await User.create({
        name,
        email,
        password,
    });

    // 4. Send Response (Password-ஐ response-ல் அனுப்பக் கூடாது)
    return successResponse(res, 201, 'User registered successfully!', {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        wallet: user.wallet,
        createdAt: user.createdAt,
    });

});



// @desc    Login user & return JWT token
// @route   POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
    const { email, password } = req.body || {};
    // 1. Validation Check
    if (!email || !password) {
        return errorResponse(res, 400, 'Please provide email and password');
    }
    // 2. Check if user exists
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        return errorResponse(res, 401, 'Invalid email or password');
    }
    // 3. Check password matching via bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return errorResponse(res, 401, 'Invalid email or password');
    }
    // 4. Generate JWT Token (Valid for 7 days)
    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
    // 5. Success Response with Token
    return successResponse(res, 200, 'Login successful!', {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            wallet: user.wallet,
        },
    });
});


// @desc    Get Current User Profile
// @route   GET /api/auth/profile
// @access  Private (Needs Token)
exports.getProfile = asyncHandler(async (req, res) => {
    // req.user-ல் Middleware ஏற்கனவே User Data-வை எடுத்து வைத்துவிட்டது!
    return successResponse(res, 200, 'Profile fetched successfully', req.user);
});

// @desc    Update User Profile
// @route   PUT /api/auth/profile
// @access  Private (Needs Token)
exports.updateProfile = asyncHandler(async (req, res) => {
    const { name, bio, phone } = req.body || {};
    const user = await User.findById(req.user.id);
    if (name) user.name = name;
    if (bio) user.profile.bio = bio;
    if (phone) user.profile.phone = phone;
    const updatedUser = await user.save();
    return successResponse(res, 200, 'Profile updated successfully', updatedUser);
});


// @desc    Logout User
// @route   POST /api/auth/logout
// @access  Private / Public
exports.logout = asyncHandler(async (req, res) => {
    // JWT என்பது Stateless. Server-ல் Session இருக்காது.
    // Frontend-ல் localStorage / cookies-ல் உள்ள Token-ஐ அழிக்கச் சொல்லி மெசேஜ் அனுப்புவோம்.
    return successResponse(res, 200, 'Logged out successfully! Token cleared.');
});