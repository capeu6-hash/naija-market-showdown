-- Run this read-only regression query against Lovable Cloud after settings policy changes.
-- Evaluate the installed predicates against active and unrelated rows, substituting
-- auth.uid() with explicit signed-in/signed-out identities without changing sessions.
WITH policies AS (
  SELECT tablename, roles, qual
  FROM pg_policies
  WHERE schemaname = 'public'
    AND cmd = 'SELECT'
    AND tablename IN ('store_settings', 'bank_settings')
), checks AS (
  SELECT tablename,
    roles = ARRAY['authenticated']::name[] AS authenticated_only,
    query_to_xml(format(
      'SELECT count(*) AS allowed FROM (VALUES (''store''), (''private-other-shop'')) AS settings(id) WHERE %s',
      replace(qual, 'auth.uid()', '''00000000-0000-4000-8000-000000000001''::uuid')
    ), false, true, '') AS signed_in,
    query_to_xml(format(
      'SELECT count(*) AS allowed FROM (VALUES (''store''), (''private-other-shop'')) AS settings(id) WHERE %s',
      replace(qual, 'auth.uid()', 'NULL::uuid')
    ), false, true, '') AS signed_out,
    query_to_xml(format(
      'SELECT count(*) AS allowed FROM (VALUES (''private-other-shop'')) AS settings(id) WHERE %s',
      replace(qual, 'auth.uid()', '''00000000-0000-4000-8000-000000000001''::uuid')
    ), false, true, '') AS unrelated
  FROM policies
)
SELECT tablename,
  authenticated_only,
  (xpath('//allowed/text()', signed_in))[1]::text = '1' AS active_settings_readable,
  (xpath('//allowed/text()', signed_out))[1]::text = '0' AS signed_out_denied,
  (xpath('//allowed/text()', unrelated))[1]::text = '0' AS unrelated_settings_denied
FROM checks
ORDER BY tablename;