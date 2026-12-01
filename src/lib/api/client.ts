import { ApiException, normalizeApiError } from "./errors";

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined | null>;
}

const DEFAULT_BASE_URL = "http://localhost:4000/api/v1";

export function getApiBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!url || url.trim() === "") {
    return DEFAULT_BASE_URL;
  }
  return url.replace(/\/+$/, "");
}

export function buildUrl(
  path: string,
  params?: Record<string, string | number | boolean | undefined | null>
): string {
  const baseUrl = getApiBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = new URL(`${baseUrl}${normalizedPath}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        fullUrl.searchParams.append(key, String(value));
      }
    });
  }

  return fullUrl.toString();
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { body, params, headers: customHeaders, ...restOptions } = options;

  const url = buildUrl(path, params);

  const headers = new Headers(customHeaders);
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  if (!isFormData && body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  // Automatically attach stored admin session token for authenticated requests
  if (!headers.has("Authorization") && typeof window !== "undefined") {
    try {
      const adminToken = localStorage.getItem("admin_token");
      if (adminToken && adminToken.trim().length > 0) {
        headers.set("Authorization", `Bearer ${adminToken.trim()}`);
      }
    } catch {
      // Ignore localStorage read issues in restricted sandboxes
    }
  }

  const fetchInit: RequestInit = {
    ...restOptions,
    headers,
    credentials: restOptions.credentials || "include",
    body: isFormData
      ? (body as FormData)
      : body !== undefined
      ? JSON.stringify(body)
      : undefined,
  };

  let response: Response;
  try {
    response = await fetch(url, fetchInit);
  } catch {
    throw new ApiException({
      code: "NETWORK_ERROR",
      message:
        "Unable to connect to the service. Please check your internet connection.",
    });
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return undefined as unknown as T;
  }

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  let responseData: unknown;
  try {
    responseData = isJson ? await response.json() : await response.text();
  } catch {
    responseData = null;
  }

  if (!response.ok) {
    const normalized = normalizeApiError(responseData, response.status);
    throw new ApiException(normalized);
  }

  // If backend wraps payload in standard { data: ..., meta: ... } envelope, unwrap data
  if (
    responseData !== null &&
    typeof responseData === "object" &&
    "data" in responseData
  ) {
    return (responseData as { data: T }).data;
  }

  return responseData as T;
}
