import BaseError from './BaseError.js';

export class NotFoundError extends BaseError {
  constructor(description = 'Not Found') {
    super('NotFoundError', 404, true, description);
  }
}

export class ValidationError extends BaseError {
  constructor(description = 'Validation Error') {
    super('ValidationError', 400, true, description);
  }
}

export class UnauthorizedError extends BaseError {
  constructor(description = 'Unauthorized') {
    super('UnauthorizedError', 402, true, description);
  }
}
