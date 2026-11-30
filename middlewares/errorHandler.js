const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    console.error('❌ Global Error Caught:', err);

    // 1. Mongoose Duplicate Key Error (e.g., Duplicate Email)
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        const message = `Duplicate field value entered: ${field} already exists.`;
        return res.status(400).json({ success: false, message });
    }

    // 2. Mongoose Validation Error (Required fields missing)
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map((val) => val.message).join(', ');
        return res.status(400).json({ success: false, message });
    }

    // 3. Default Error
    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Server Internal Error',
    });
};

module.exports = errorHandler;