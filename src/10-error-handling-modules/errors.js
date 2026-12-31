export class AppError extends Error {
    constructor(message, code = "APP_ERROR", status = 500) {
        super(message);
        this.name = this.constructor.name;
        this.code = code;
        this.status = status;
    }
}

export class ValidationError extends AppError {
    constructor(message, fields = {}) {
        super(message, "VALIDATION_ERROR", 400);
        this.fields = fields;
    }
}

export class NotFoundError extends AppError {
    constructor(resource = "Resource") {
        super(`${resource} not found`, "NOT_FOUND", 404);
    }
}

export class AuthError extends AppError {
    constructor(message = "Unauthorized") {
        super(message, "AUTH_ERROR", 401);
    }
}
