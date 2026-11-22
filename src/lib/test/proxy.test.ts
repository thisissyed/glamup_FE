import { describe, it, expect, vi, beforeEach } from "vitest";
import { proxy } from "../../proxy";
import { NextRequest } from "next/server";

const mockGetUser = vi.fn();

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn(() => ({
    auth: {
      getUser: mockGetUser,
    },
  })),
}));

describe("proxy", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "dummy-anon-key";
  });

  it("redirects unauthenticated /dashboard requests to /login with redirect param", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null }, error: null });

    const req = new NextRequest("https://example.com/dashboard/bookings", {
      headers: { host: "example.com" },
    });

    const result = await proxy(req);
    expect(result.status).toBe(307);
    const location = result.headers.get("location") || "";
    expect(location).toContain("/login");
    expect(location).toContain("redirect=%2Fdashboard%2Fbookings");
  });

  it("allows authenticated /dashboard requests through", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: "user-123", email: "artist@glamup.com" } },
      error: null,
    });

    const req = new NextRequest("https://example.com/dashboard/bookings", {
      headers: { host: "example.com" },
    });

    const result = await proxy(req);
    expect(result.status).toBe(200);
  });

  it("handles chunked Supabase auth cookies by delegating to getUser()", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: "user-123", email: "artist@glamup.com" } },
      error: null,
    });

    const req = new NextRequest("https://example.com/dashboard/calendar", {
      headers: {
        host: "example.com",
        cookie: "sb-project-auth-token.0=chunk1; sb-project-auth-token.1=chunk2",
      },
    });

    const result = await proxy(req);
    expect(result.status).toBe(200);
    expect(mockGetUser).toHaveBeenCalledTimes(1);
  });

  it("passes through public paths without requiring authentication", async () => {
    const req = new NextRequest("https://example.com/about", {
      headers: { host: "example.com" },
    });

    const result = await proxy(req);
    expect(result.status).toBe(200);
  });
});
