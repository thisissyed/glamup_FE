-- 0019_rate_limit_access_hardening.sql
-- Rate-limit rows are operational data. They must only be touched by the
-- service role (which bypasses RLS) or by SECURITY DEFINER functions.
-- Removing the broad "any authenticated user can read everything" policy.

DROP POLICY IF EXISTS "service_rate_limits_access" ON public.rate_limits;

-- Explicitly remove table privileges from browser-facing roles. The service
-- role bypasses RLS and retains access through its elevated role.
REVOKE ALL ON TABLE public.rate_limits FROM anon;
REVOKE ALL ON TABLE public.rate_limits FROM authenticated;
GRANT ALL ON TABLE public.rate_limits TO service_role;