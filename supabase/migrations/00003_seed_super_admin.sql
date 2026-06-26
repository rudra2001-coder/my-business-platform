-- ============================================================================
-- Seed: Super Admin Account + Demo Data
-- Run this AFTER migration 00002 in your Supabase SQL editor
-- 
-- This creates:
--   1. Super admin user (email: rudra, password: rudra)
--   2. Super admin profile
--   3. A demo tenant with sample data
-- ============================================================================

-- 1. Create the super admin user in auth.users
-- NOTE: Supabase hashes passwords with bcrypt. This uses the built-in crypt function.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'rudra') THEN
    INSERT INTO auth.users (
      instance_id, id, aud, role, email,
      encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, email_change,
      email_change_token_new, recovery_token
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated', 'authenticated',
      'rudra',
      crypt('rudra', gen_salt('bf')),
      now(),
      jsonb_build_object(
        'provider', 'email',
        'providers', ARRAY['email'],
        'role', 'super_admin',
        'tenant_id', NULL
      ),
      jsonb_build_object('full_name', 'Super Admin'),
      now(), now(), '', '', '', ''
    );
    END IF;
  END;
  $$;

-- 2. Create the super admin profile
INSERT INTO public.profiles (user_id, tenant_id, role, full_name)
SELECT id, NULL, 'super_admin', 'Super Admin'
FROM auth.users
WHERE email = 'rudra'
  AND NOT EXISTS (SELECT 1 FROM public.profiles WHERE user_id = auth.users.id);

-- 3. Create a helper function to set up tenant owners
-- This can be called by super admin to create tenant accounts
CREATE OR REPLACE FUNCTION public.create_tenant_account(
  p_email TEXT,
  p_password TEXT,
  p_full_name TEXT,
  p_business_name TEXT,
  p_business_type TEXT DEFAULT 'custom',
  p_plan TEXT DEFAULT 'free'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID;
  v_tenant_id UUID;
  v_slug TEXT;
BEGIN
  -- Create auth user
  INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password,
    email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
    created_at, updated_at, confirmation_token,
    email_change, email_change_token_new, recovery_token
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated', 'authenticated',
    p_email, crypt(p_password, gen_salt('bf')),
    now(),
    jsonb_build_object('provider', 'email', 'providers', ARRAY['email']),
    jsonb_build_object('full_name', p_full_name),
    now(), now(), '', '', '', ''
  )
  RETURNING id INTO v_user_id;

  -- Create tenant
  v_slug := lower(regexp_replace(p_business_name, '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr(gen_random_uuid()::text, 1, 8);

  INSERT INTO public.tenants (name, slug, business_type, subdomain, status, plan)
  VALUES (p_business_name, v_slug, p_business_type, v_slug, 'active', p_plan)
  RETURNING id INTO v_tenant_id;

  -- Set app_metadata
  UPDATE auth.users
  SET raw_app_meta_data = jsonb_build_object(
    'provider', 'email',
    'providers', ARRAY['email'],
    'tenant_id', v_tenant_id,
    'role', 'owner'
  )
  WHERE id = v_user_id;

  -- Create profile
  INSERT INTO public.profiles (user_id, tenant_id, role, full_name)
  VALUES (v_user_id, v_tenant_id, 'owner', p_full_name);

  RETURN jsonb_build_object(
    'user_id', v_user_id,
    'tenant_id', v_tenant_id,
    'slug', v_slug
  );
END;
$$;

-- 4. Create a demo tenant if you want sample data (optional)
-- SELECT public.create_tenant_account('demo@demo.com', 'demo123', 'Demo Owner', 'Demo Store', 'restaurant', 'pro');
