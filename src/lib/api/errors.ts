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

    // Handle nested backend structure: { error: { code, message, details }, requestId }
    const nested =
      typeof err.error === "object" && err.error !== null
        ? (err.error as Record<string, unknown>)
        : undefined;

    const code =
      typeof nested?.code === "string"
        ? nested.code
        : typeof err.code === "string"
        ? err.code
        : "API_ERROR";

    const message =
      typeof nested?.message === "string"
        ? nested.message
        : typeof err.message === "string"
        ? err.message
        : typeof err.error === "string"
        ? err.error
        : "An unexpected error occurred. Please try again.";

    let fieldErrors =
      typeof err.fieldErrors === "object" && err.fieldErrors !== null
        ? (err.fieldErrors as Record<string, string>)
        : undefined;

    if (!fieldErrors && Array.isArray(nested?.details)) {
      fieldErrors = {};
      for (const item of nested.details) {
        if (typeof item === "object" && item !== null && "path" in item && "message" in item) {
          fieldErrors[String(item.path)] = String(item.message);
        }
      }
    }

    const requestId =
      typeof err.requestId === "string"
        ? err.requestId
        : typeof nested?.requestId === "string"
        ? nested.requestId
        : undefined;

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
