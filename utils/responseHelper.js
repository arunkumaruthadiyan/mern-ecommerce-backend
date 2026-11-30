// Success Response
exports.successResponse = (res, statusCode = 200, message = 'Success', data = null) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};

// Error Response
exports.errorResponse = (res, statusCode = 500, message = 'Internal Server Error', error = null) => {
    return res.status(statusCode).json({
        success: false,
        message,
        error,
    });
};