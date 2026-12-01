DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON public.enquiries;
REVOKE INSERT ON TABLE public.enquiries FROM anon, authenticated;