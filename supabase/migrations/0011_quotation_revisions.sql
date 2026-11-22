-- 0011_quotation_revisions.sql
-- Enforces immutability check / functions and triggers for quotation_revisions

CREATE OR REPLACE FUNCTION public.check_quotation_revision_immutable()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Quotation revisions are immutable and cannot be updated or deleted';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_immutable_quotation_revisions ON public.quotation_revisions;

CREATE TRIGGER trg_immutable_quotation_revisions
BEFORE UPDATE OR DELETE ON public.quotation_revisions
FOR EACH ROW EXECUTE FUNCTION public.check_quotation_revision_immutable();
