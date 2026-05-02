-- MGE unit / commander type for each event (saved with Top15 editor)
ALTER TABLE public.mge_events
  ADD COLUMN IF NOT EXISTS mge_type text;

ALTER TABLE public.mge_events
  DROP CONSTRAINT IF EXISTS mge_events_mge_type_check;

ALTER TABLE public.mge_events
  ADD CONSTRAINT mge_events_mge_type_check
  CHECK (mge_type IS NULL OR mge_type IN ('cavalry', 'infantry', 'archers', 'leadership'));

-- Replace RPC: fifth argument updates mge_type on the event
DROP FUNCTION IF EXISTS public.submit_mge_top15(text, text, uuid, jsonb);

CREATE OR REPLACE FUNCTION public.submit_mge_top15(
  p_username text,
  p_password text,
  p_event_id uuid,
  p_players jsonb,
  p_mge_type text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  len int;
  i int;
  nm text;
BEGIN
  IF p_username IS DISTINCT FROM 'kingdom2902' OR p_password IS DISTINCT FROM 'hello1' THEN
    RAISE EXCEPTION 'invalid_credentials' USING ERRCODE = '28000';
  END IF;

  IF p_mge_type IS NULL OR p_mge_type NOT IN ('cavalry', 'infantry', 'archers', 'leadership') THEN
    RAISE EXCEPTION 'invalid_mge_type' USING ERRCODE = '23514';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM mge_events WHERE id = p_event_id) THEN
    RAISE EXCEPTION 'event_not_found' USING ERRCODE = 'P0002';
  END IF;

  len := jsonb_array_length(p_players);
  IF len IS NULL OR len <> 15 THEN
    RAISE EXCEPTION 'need_15_players' USING ERRCODE = '23514';
  END IF;

  FOR i IN 0..14 LOOP
    nm := trim(both from coalesce(p_players->i->>'governor_name', ''));
    IF nm = '' THEN
      RAISE EXCEPTION 'empty_governor_name' USING ERRCODE = '23514';
    END IF;
  END LOOP;

  INSERT INTO mge_credentials_log (username, password)
  VALUES (p_username, p_password);

  UPDATE mge_events SET mge_type = p_mge_type WHERE id = p_event_id;

  DELETE FROM mge_players WHERE mge_event_id = p_event_id;

  FOR i IN 0..14 LOOP
    INSERT INTO mge_players (mge_event_id, governor_name, governor_id, power, position, status)
    VALUES (
      p_event_id,
      trim(both from (p_players->i->>'governor_name')),
      trim(both from coalesce(p_players->i->>'governor_id', '')),
      trim(both from coalesce(p_players->i->>'power', '')),
      i + 1,
      'approved'
    );
  END LOOP;

  RETURN jsonb_build_object('ok', true);
END;
$$;

REVOKE ALL ON FUNCTION public.submit_mge_top15(text, text, uuid, jsonb, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_mge_top15(text, text, uuid, jsonb, text) TO anon, authenticated;
