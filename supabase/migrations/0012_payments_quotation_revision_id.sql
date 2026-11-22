-- 0012_payments_quotation_revision_id.sql
-- Staged migration: Ensure foreign key constraint and non-null guarantees where applicable

DO $$
BEGIN
    -- Validate or alter constraint if missing
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payments_quotation_revision_id_fkey'
    ) THEN
        ALTER TABLE public.payments
        ADD CONSTRAINT payments_quotation_revision_id_fkey
        FOREIGN KEY (quotation_revision_id)
        REFERENCES public.quotation_revisions(id)
        ON DELETE RESTRICT;
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS payments_quotation_revision_id_idx
ON public.payments (quotation_revision_id);
