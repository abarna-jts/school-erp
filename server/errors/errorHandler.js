import BaseError from './BaseError.js';

const errorHandler = (err, req, res, next) => {
  if (err instanceof BaseError) {
    res.status(err.statusCode).json({
      error: {
        name: err.name,
        message: err.message,
        statusCode: err.statusCode,
      },
    });
  } else {
    res.status(500).json({
      error: {
        name: 'InternalServerError',
        message: err.message || 'Something went wrong!',
      },
    });
  }
};

export default errorHandler;
