-- AFRIQUADIS schema (PostgreSQL) with example RLS policies
-- Note: the user mentioned "Bolt Database" — if you intended a different engine, adapt accordingly.

-- Users / profiles
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Medical records
CREATE TABLE medical_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Health metrics
CREATE TABLE health_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  metric_type TEXT,
  value JSONB,
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Diagnostics
CREATE TABLE diagnostics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  summary JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Consultations
CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  doctor_id UUID,
  notes TEXT,
  scheduled_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Products for marketplace
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC,
  stock INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Social posts
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Example RLS: allow users to SELECT/INSERT on their own rows only
-- Enable RLS per table
ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagnostics ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Policy: owner may access their rows
CREATE POLICY user_is_owner_medical_records ON medical_records USING (profile_id = current_setting('app.current_profile')::UUID) WITH CHECK (profile_id = current_setting('app.current_profile')::UUID);
CREATE POLICY user_is_owner_health_metrics ON health_metrics USING (profile_id = current_setting('app.current_profile')::UUID) WITH CHECK (profile_id = current_setting('app.current_profile')::UUID);
CREATE POLICY user_is_owner_diagnostics ON diagnostics USING (profile_id = current_setting('app.current_profile')::UUID) WITH CHECK (profile_id = current_setting('app.current_profile')::UUID);
CREATE POLICY user_is_owner_consultations ON consultations USING (profile_id = current_setting('app.current_profile')::UUID) WITH CHECK (profile_id = current_setting('app.current_profile')::UUID);

-- Admin role example: allow role 'admin' to access everything (requires app to set role in session)
-- Assuming application sets session role via SET LOCAL on transaction
CREATE POLICY admin_access_medical_records ON medical_records USING ((current_setting('app.current_role', true) = 'admin')) TO PUBLIC;

-- Indexes
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- Notes:
-- - To use these RLS policies your application must set the Postgres settings per session, e.g.:
--   SET app.current_profile = '<UUID>';
--   SET app.current_role = 'user' | 'admin';
-- - If you specifically need "Bolt Database" product, replace SQL with the appropriate DDL or provide access details.
