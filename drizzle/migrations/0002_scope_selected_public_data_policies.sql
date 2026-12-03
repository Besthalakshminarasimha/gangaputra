DROP POLICY IF EXISTS "Authenticated users can log views" ON public.carousel_analytics;
CREATE POLICY "Users can log their own views"
ON public.carousel_analytics
FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can view endorsements" ON public.skill_endorsements;
CREATE POLICY "Users can view their own endorsements"
ON public.skill_endorsements
FOR SELECT TO authenticated
USING (auth.uid() = endorser_id);

DROP POLICY IF EXISTS "Anyone can view questions" ON public.questions;
CREATE POLICY "Users can view their own questions"
ON public.questions
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can view answers" ON public.answers;
CREATE POLICY "Users can view their own answers"
ON public.answers
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can view handshake counts" ON public.question_handshakes;
CREATE POLICY "Users can view their own handshakes"
ON public.question_handshakes
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can view reviews" ON public.doctor_reviews;
CREATE POLICY "Users can view their own reviews"
ON public.doctor_reviews
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.get_public_community_questions()
RETURNS TABLE (
  id uuid,
  title text,
  content text,
  created_at timestamptz,
  author_name text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT q.id, q.title, q.content, q.created_at,
         NULLIF(BTRIM(p.full_name), '') AS author_name
  FROM public.questions q
  LEFT JOIN public.profiles p ON p.id = q.user_id
  ORDER BY q.created_at DESC;
$function$;
REVOKE ALL ON FUNCTION public.get_public_community_questions() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_community_questions() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_public_community_answers(_question_id uuid)
RETURNS TABLE (
  id uuid,
  question_id uuid,
  content text,
  created_at timestamptz,
  author_name text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT a.id, a.question_id, a.content, a.created_at,
         NULLIF(BTRIM(p.full_name), '') AS author_name
  FROM public.answers a
  LEFT JOIN public.profiles p ON p.id = a.user_id
  WHERE a.question_id = _question_id
  ORDER BY a.created_at ASC;
$function$;
REVOKE ALL ON FUNCTION public.get_public_community_answers(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_community_answers(uuid) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_public_community_counts()
RETURNS TABLE (
  question_id uuid,
  answer_count integer,
  handshake_count integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT q.id,
         COUNT(DISTINCT a.id)::integer AS answer_count,
         COUNT(DISTINCT h.id)::integer AS handshake_count
  FROM public.questions q
  LEFT JOIN public.answers a ON a.question_id = q.id
  LEFT JOIN public.question_handshakes h ON h.question_id = q.id
  GROUP BY q.id;
$function$;
REVOKE ALL ON FUNCTION public.get_public_community_counts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_community_counts() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_public_skill_endorsement_counts()
RETURNS TABLE (
  job_profile_id uuid,
  skill text,
  endorsement_count integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT e.job_profile_id, e.skill, COUNT(*)::integer AS endorsement_count
  FROM public.skill_endorsements e
  GROUP BY e.job_profile_id, e.skill;
$function$;
REVOKE ALL ON FUNCTION public.get_public_skill_endorsement_counts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_skill_endorsement_counts() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_public_doctor_reviews()
RETURNS TABLE (
  id uuid,
  doctor_id uuid,
  rating integer,
  review text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT r.id, r.doctor_id, r.rating, r.review
  FROM public.doctor_reviews r;
$function$;
REVOKE ALL ON FUNCTION public.get_public_doctor_reviews() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_doctor_reviews() TO anon, authenticated;