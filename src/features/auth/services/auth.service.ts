import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: "artist" | "admin";
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: UserSession;
  token?: string;
}

export async function loginArtist(credentials: LoginRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>(API_ENDPOINTS.auth.login, {
    method: "POST",
    body: credentials,
  });
}

export async function logoutArtist(): Promise<void> {
  return apiRequest<void>(API_ENDPOINTS.auth.logout, {
    method: "POST",
  });
}

export async function getAuthSession(): Promise<UserSession | null> {
  try {
    return await apiRequest<UserSession>(API_ENDPOINTS.auth.session, {
      method: "GET",
    });
  } catch {
    return null;
  }
}
