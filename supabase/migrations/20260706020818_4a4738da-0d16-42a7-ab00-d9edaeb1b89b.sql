
-- 1) Restrict profiles SELECT to own row only
DROP POLICY IF EXISTS "Authenticated users can view all profiles" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- 2) Public-safe ranking function
CREATE OR REPLACE FUNCTION public.get_ranking(_focus public.focus_id, _scope text, _friend_ids uuid[])
RETURNS TABLE(id uuid, display_name text, city text, state text, country text, total_points integer, focus public.focus_id)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _me public.profiles;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;
  SELECT * INTO _me FROM public.profiles WHERE public.profiles.id = auth.uid();
  RETURN QUERY
  SELECT p.id, p.display_name, p.city, p.state, p.country, p.total_points, p.focus
  FROM public.profiles p
  WHERE p.focus = _focus
    AND p.total_points > 0
    AND (
      _scope = 'mundial'
      OR (_scope = 'local' AND p.city IS NOT DISTINCT FROM _me.city)
      OR (_scope = 'regional' AND p.state IS NOT DISTINCT FROM _me.state)
      OR (_scope = 'nacional' AND p.country IS NOT DISTINCT FROM _me.country)
      OR (_scope = 'amigos' AND (p.id = ANY(_friend_ids) OR p.id = auth.uid()))
    )
  ORDER BY p.total_points DESC
  LIMIT 100;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.get_ranking(public.focus_id, text, uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_ranking(public.focus_id, text, uuid[]) TO authenticated;

-- 3) Safe user search by name
CREATE OR REPLACE FUNCTION public.search_users(_name text)
RETURNS TABLE(id uuid, display_name text, city text, state text, country text, total_points integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;
  IF length(btrim(_name)) < 2 THEN
    RETURN;
  END IF;
  RETURN QUERY
  SELECT p.id, p.display_name, p.city, p.state, p.country, p.total_points
  FROM public.profiles p
  WHERE p.display_name ILIKE '%' || _name || '%'
    AND p.id <> auth.uid()
  LIMIT 15;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.search_users(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.search_users(text) TO authenticated;

-- 4) Safe friends listing
CREATE OR REPLACE FUNCTION public.get_friends()
RETURNS TABLE(id uuid, display_name text, city text, state text, country text, total_points integer, focus public.focus_id)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;
  RETURN QUERY
  SELECT p.id, p.display_name, p.city, p.state, p.country, p.total_points, p.focus
  FROM public.profiles p
  WHERE p.id IN (
    SELECT CASE WHEN f.user_id = auth.uid() THEN f.friend_id ELSE f.user_id END
    FROM public.friendships f
    WHERE f.user_id = auth.uid() OR f.friend_id = auth.uid()
  );
END;
$$;
REVOKE EXECUTE ON FUNCTION public.get_friends() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_friends() TO authenticated;

-- 5) Lock down existing SECURITY DEFINER functions
REVOKE EXECUTE ON FUNCTION public.record_answer(text, public.focus_id, boolean, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_answer(text, public.focus_id, boolean, integer) TO authenticated;

REVOKE EXECUTE ON FUNCTION public.touch_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
