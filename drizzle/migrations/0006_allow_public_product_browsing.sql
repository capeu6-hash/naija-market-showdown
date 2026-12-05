GRANT SELECT ON TABLE public.products TO anon;
CREATE POLICY "Guests browse visible products"
ON public.products
FOR SELECT
TO anon
USING (NOT hidden);