const errorHandler = (err, req, res, next) => {
    res.status(500).json({
        status: 'error',
        message: 'UNEXPECTED ERROR: ' + err
    });
};

module.exports = { errorHandler };