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
  const customCreds = credentials as LoginRequest & { secret?: string };
  const payload = {
    ...credentials,
    secret: credentials.password || customCreds.secret,
  };

  const raw = await apiRequest<Record<string, unknown>>(API_ENDPOINTS.auth.login, {
    method: "POST",
    body: payload,
  });

  const rawUser = raw?.user as UserSession | undefined;
  const rawAdmin = raw?.admin as { id?: string; email?: string } | undefined;

  const user: UserSession = rawUser || {
    id: rawAdmin?.id || "admin-owner",
    email: credentials.email || "rumsha@glamup.com",
    name: "Rumsha",
    role: "artist",
  };

  const token = typeof raw?.token === "string" ? raw.token : undefined;
  if (token && typeof window !== "undefined") {
    try {
      localStorage.setItem("admin_token", token);
    } catch {
      // Storage unavailable
    }
  }

  return {
    user,
    token,
  };
}

export async function logoutArtist(): Promise<void> {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("admin_token");
    } catch {
      // Storage unavailable
    }
  }

  return apiRequest<void>(API_ENDPOINTS.auth.logout, {
    method: "POST",
  });
}

export async function getAuthSession(): Promise<UserSession | null> {
  // If in browser and no admin token is stored, do not attempt unauthorized session call
  if (typeof window !== "undefined") {
    try {
      const token = localStorage.getItem("admin_token");
      if (!token) return null;
    } catch {
      // Storage unavailable
    }
  }

  try {
    const raw = await apiRequest<Record<string, unknown>>(API_ENDPOINTS.auth.session, {
      method: "GET",
    });

    if (!raw) return null;
    if (raw.authenticated) {
      const rawUser = raw.user as UserSession | undefined;
      const rawAdmin = raw.admin as { id?: string; email?: string } | undefined;
      return (
        rawUser || {
          id: rawAdmin?.id || "admin-owner",
          email: "rumsha@glamup.com",
          name: "Rumsha",
          role: "artist",
        }
      );
    }
    return (raw.user as UserSession) || (raw as unknown as UserSession);
  } catch {
    return null;
  }
}
