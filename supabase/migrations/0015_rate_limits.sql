-- 0015_rate_limits.sql
-- Table and function for postgres-backed IP rate limiting

CREATE TABLE IF NOT EXISTS public.rate_limits (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    ip_hash text NOT NULL,
    action text NOT NULL,
    window_start timestamptz NOT NULL,
    count int DEFAULT 1 NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL,
    UNIQUE (ip_hash, action, window_start)
);

CREATE INDEX IF NOT EXISTS idx_rate_limits_window ON public.rate_limits(ip_hash, action, window_start);

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- Rate limits can be checked/inserted via service role or security definer RPC
CREATE POLICY "service_rate_limits_access" ON public.rate_limits
    FOR ALL TO authenticated
    USING (true);
