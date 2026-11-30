const express = require('express');
const router = express.Router();
const {
    register,
    login,
    getProfile,
    updateProfile,
    logout
} = require('../controllers/authController');
const { protect } = require('../middlewares/auth');

// POST /api/auth/register
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

// Protected Routes (Token கட்டாயம் தேவை)
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);


module.exports = router;