import type { ApiError } from "@/types/api";

export class ApiException extends Error {
  public readonly code: string;
  public readonly fieldErrors?: Record<string, string>;
  public readonly requestId?: string;
  public readonly status?: number;

  constructor(error: ApiError) {
    super(error.message);
    this.name = "ApiException";
    this.code = error.code || "UNKNOWN_ERROR";
    this.fieldErrors = error.fieldErrors;
    this.requestId = error.requestId;
    this.status = error.status;
    Object.setPrototypeOf(this, ApiException.prototype);
  }

  public toApiError(): ApiError {
    return {
      code: this.code,
      message: this.message,
      fieldErrors: this.fieldErrors,
      requestId: this.requestId,
      status: this.status,
    };
  }
}

export function isApiException(error: unknown): error is ApiException {
  return error instanceof ApiException;
}

export function normalizeApiError(error: unknown, status?: number): ApiError {
  if (isApiException(error)) {
    return error.toApiError();
  }

  if (error instanceof Error) {
    return {
      code: "CLIENT_ERROR",
      message: error.message,
      status,
    };
  }

  if (typeof error === "object" && error !== null) {
    const err = error as Record<string, unknown>;
    const code = typeof err.code === "string" ? err.code : "API_ERROR";
    const message =
      typeof err.message === "string"
        ? err.message
        : typeof err.error === "string"
        ? err.error
        : "An unexpected error occurred. Please try again.";
    const fieldErrors =
      typeof err.fieldErrors === "object" && err.fieldErrors !== null
        ? (err.fieldErrors as Record<string, string>)
        : undefined;
    const requestId = typeof err.requestId === "string" ? err.requestId : undefined;

    return {
      code,
      message,
      fieldErrors,
      requestId,
      status,
    };
  }

  return {
    code: "UNKNOWN_ERROR",
    message: "A network or system error occurred. Please check your connection.",
    status,
  };
}
