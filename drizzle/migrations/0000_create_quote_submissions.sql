CREATE TABLE public.quote_submissions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), full_name text NOT NULL, whatsapp text NOT NULL, email text NOT NULL, company text NOT NULL, lives text NOT NULL, need text NOT NULL);
GRANT ALL ON public.quote_submissions TO service_role;
ALTER TABLE public.quote_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX quote_submissions_created_at_idx ON public.quote_submissions (created_at DESC);