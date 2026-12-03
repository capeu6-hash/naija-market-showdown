ALTER TABLE public.products ADD COLUMN colors jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.order_items ADD COLUMN color_name text;
ALTER TABLE public.order_items ADD COLUMN color_code text;
CREATE OR REPLACE VIEW public.public_products WITH (security_invoker = true) AS
SELECT p.id, p.name, p.description, p.image_url, p.selling_price, p.stock,
       p.created_at, p.old_price, p.category, p.images, p.sold_count,
       p.supplier_name, p.rating, p.colors
FROM public.products p
WHERE NOT p.hidden;
GRANT SELECT ON public.public_products TO anon, authenticated;
GRANT ALL ON public.public_products TO service_role;