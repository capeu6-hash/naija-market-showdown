-- Read-only regression check for signed-out product browsing.
WITH anon_policy AS (
  SELECT roles, qual
  FROM pg_policies
  WHERE schemaname = 'public'
    AND tablename = 'products'
    AND cmd = 'SELECT'
    AND 'anon' = ANY(roles)
), public_view AS (
  SELECT c.reloptions, pg_get_viewdef(c.oid, true) AS definition
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'public'
    AND c.relname = 'public_products'
    AND c.relkind = 'v'
), private_costs AS (
  SELECT c.relrowsecurity
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'public'
    AND c.relname = 'product_private'
    AND c.relkind = 'r'
)
SELECT
  EXISTS (
    SELECT 1 FROM anon_policy
    WHERE qual ILIKE '%not hidden%'
  ) AS anonymous_policy_limits_reads_to_visible_products,
  has_table_privilege('anon', 'public.products', 'SELECT') AS anonymous_role_can_read_catalog,
  EXISTS (
    SELECT 1 FROM public_view
    WHERE 'security_invoker=true' = ANY(reloptions)
      AND definition ILIKE '%where not hidden%'
  ) AS public_view_hides_hidden_products,
  EXISTS (
    SELECT 1 FROM private_costs WHERE relrowsecurity
  )
  AND NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'product_private'
      AND cmd = 'SELECT'
      AND roles && ARRAY['anon', 'authenticated', 'public']::name[]
  ) AS product_costs_remain_private;