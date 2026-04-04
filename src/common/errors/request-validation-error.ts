import { ValidationError } from "express-validator";
import { CustomError } from "..";

export class RequestValidationError extends CustomError {
  statusCode = 400;

  constructor(public errors: ValidationError[]) {
    super("Invalid request");

    Object.setPrototypeOf(this, RequestValidationError.prototype);
  }

  serializeErrors() {
    return this.errors.map((error) => {
      if ("path" in error) {
        return { message: error.msg, field: error.path };
      }

      return { message: error.msg, field: "unknown" };
    });
  }
}
