export class AppError extends Error {
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends AppError {
  constructor(msg) {
    super(400, msg);
  }
}
export class UnauthorizedError extends AppError {
  constructor(msg) {
    super(401, msg);
  }
}
export class ForbiddenError extends AppError {
  constructor(msg) {
    super(403, msg);
  }
}
export class NotFoundError extends AppError {
  constructor(msg) {
    super(404, msg);
  }
}
export class ConflictError extends AppError {
  constructor(msg) {
    super(409, msg);
  }
}
export class UnprocessableEntityError extends AppError {
  constructor(msg) {
    super(422, msg);
  }
}
export class TooManyRequestsError extends AppError {
  constructor(msg) {
    super(429, msg);
  }
}
export class InternalServerError extends AppError {
  constructor(msg) {
    super(500, msg);
  }
}
