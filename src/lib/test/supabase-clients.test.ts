import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

const mockCreateServerClient = vi.fn();
const mockCreateClient = vi.fn();

vi.mock("@supabase/ssr", () => ({
  createServerClient: (...args: unknown[]) => mockCreateServerClient(...args),
  createBrowserClient: vi.fn(),
}));

vi.mock("@supabase/supabase-js", () => ({
  createClient: (...args: unknown[]) => mockCreateClient(...args),
}));

// Mock next/headers
const mockCookiesStore = {
  getAll: vi.fn(() => [{ name: "test-cookie", value: "test-val" }]),
  set: vi.fn(),
};

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => mockCookiesStore),
}));

describe("Supabase SSR Server and Admin Clients", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-key";
  });

  describe("createSupabaseServerClient", () => {
    it("calls createServerClient with 3 arguments and cookie handlers", async () => {
      const { createSupabaseServerClient } = await import("../supabase/server");
      await createSupabaseServerClient();

      expect(mockCreateServerClient).toHaveBeenCalledTimes(1);
      const [url, key, options] = mockCreateServerClient.mock.calls[0];

      expect(url).toBe("https://test.supabase.co");
      expect(key).toBe("test-anon-key");
      expect(typeof options.cookies.getAll).toBe("function");
      expect(typeof options.cookies.setAll).toBe("function");

      // Verify getAll returns cookies
      const cookies = options.cookies.getAll();
      expect(cookies).toEqual([{ name: "test-cookie", value: "test-val" }]);

      // Verify setAll sets cookies
      options.cookies.setAll([{ name: "sb-auth", value: "val", options: { path: "/" } }]);
      expect(mockCookiesStore.set).toHaveBeenCalledWith("sb-auth", "val", { path: "/" });
    });

    it("silently swallows cookie set errors when called in Server Components", async () => {
      mockCookiesStore.set.mockImplementationOnce(() => {
        throw new Error("Cookies can only be modified in a Server Action or Route Handler");
      });

      const { createSupabaseServerClient } = await import("../supabase/server");
      await createSupabaseServerClient();

      const [, , options] = mockCreateServerClient.mock.calls[0];
      expect(() => {
        options.cookies.setAll([{ name: "a", value: "b" }]);
      }).not.toThrow();
    });
  });

  describe("createAdminClient", () => {
    it("throws an error if SUPABASE_SERVICE_ROLE_KEY is missing", async () => {
      delete process.env.SUPABASE_SERVICE_ROLE_KEY;
      const { createAdminClient } = await import("../supabase/admin");

      expect(() => createAdminClient()).toThrow(
        "SUPABASE_SERVICE_ROLE_KEY is required for admin client"
      );
    });

    it("creates an admin client with autoRefreshToken: false and persistSession: false", async () => {
      process.env.SUPABASE_SERVICE_ROLE_KEY = "valid-secret-key";
      const { createAdminClient } = await import("../supabase/admin");

      createAdminClient();
      expect(mockCreateClient).toHaveBeenCalledTimes(1);
      const [url, key, config] = mockCreateClient.mock.calls[0];

      expect(url).toBe("https://test.supabase.co");
      expect(key).toBe("valid-secret-key");
      expect(config.auth).toEqual({
        autoRefreshToken: false,
        persistSession: false,
      });
    });
  });
});
