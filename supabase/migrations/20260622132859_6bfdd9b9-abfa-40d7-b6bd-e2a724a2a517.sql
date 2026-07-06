
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.record_answer(TEXT, public.focus_id, BOOLEAN, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_answer(TEXT, public.focus_id, BOOLEAN, INT) TO authenticated;
