ALTER TABLE public.shrimp_rates
  ADD COLUMN IF NOT EXISTS state text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS source_name text,
  ADD COLUMN IF NOT EXISTS source_url text,
  ADD COLUMN IF NOT EXISTS collected_by text NOT NULL DEFAULT 'admin';
ALTER TABLE public.fish_rates
  ADD COLUMN IF NOT EXISTS source_name text,
  ADD COLUMN IF NOT EXISTS source_url text,
  ADD COLUMN IF NOT EXISTS collected_by text NOT NULL DEFAULT 'admin';
CREATE UNIQUE INDEX IF NOT EXISTS fish_rates_date_species_location_key ON public.fish_rates (date, species, location);
GRANT ALL ON public.shrimp_rates TO service_role;
GRANT ALL ON public.fish_rates TO service_role;