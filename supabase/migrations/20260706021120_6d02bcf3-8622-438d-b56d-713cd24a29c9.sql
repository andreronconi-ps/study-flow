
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
  WHERE (
      _scope = 'mundial'
      OR (_scope = 'local' AND p.city IS NOT DISTINCT FROM _me.city)
      OR (_scope = 'regional' AND p.state IS NOT DISTINCT FROM _me.state)
      OR (_scope = 'nacional' AND p.country IS NOT DISTINCT FROM _me.country)
      OR (_scope = 'amigos' AND (p.id = ANY(_friend_ids) OR p.id = auth.uid()))
    )
  ORDER BY p.total_points DESC, p.display_name ASC
  LIMIT 200;
END;
$$;
