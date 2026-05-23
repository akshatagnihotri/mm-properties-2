
-- 1. Restrict profiles SELECT to own profile only
DROP POLICY IF EXISTS "Profiles viewable by authenticated users" ON public.profiles;

CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- 2. Revoke EXECUTE on SECURITY DEFINER / internal functions from public roles
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;

-- has_role must remain callable by authenticated role since RLS policies depend on it
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
