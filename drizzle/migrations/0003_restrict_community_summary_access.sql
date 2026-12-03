REVOKE EXECUTE ON FUNCTION public.get_public_community_questions() FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_public_community_answers(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_public_community_counts() FROM anon;
GRANT EXECUTE ON FUNCTION public.get_public_community_questions() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_public_community_answers(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_public_community_counts() TO authenticated;