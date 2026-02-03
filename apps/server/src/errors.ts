/**
 * Custom error classes for the server.
 */

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string = "INTERNAL_ERROR"
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class NotYourTurnError extends AppError {
  constructor() {
    super("Not your turn", "NOT_YOUR_TURN");
    this.name = "NotYourTurnError";
  }
}

export class InvalidMoveError extends AppError {
  constructor(message: string = "Invalid move") {
    super(message, "INVALID_MOVE");
    this.name = "InvalidMoveError";
  }
}
