ALTER POLICY "Customers read store settings"
ON public.store_settings
TO authenticated
USING (id = 'store' AND auth.uid() IS NOT NULL);

ALTER POLICY "Members read bank transfer details"
ON public.bank_settings
TO authenticated
USING (id = 'store' AND auth.uid() IS NOT NULL);