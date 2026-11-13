DROP POLICY IF EXISTS "Anyone can view part types" ON public.tipos_parte;
CREATE POLICY "Members view part types" ON public.tipos_parte FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'instrutor') OR public.has_role(auth.uid(),'estudante'));

DROP POLICY IF EXISTS "Anyone can view programs" ON public.programas;
CREATE POLICY "Members view programs" ON public.programas FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'instrutor') OR public.has_role(auth.uid(),'estudante'));

DROP POLICY IF EXISTS "Anyone can view parts" ON public.partes;
CREATE POLICY "Members view parts" ON public.partes FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'instrutor') OR public.has_role(auth.uid(),'estudante'));

DROP POLICY IF EXISTS "Authenticated view programs" ON public.programas_ministeriais;
CREATE POLICY "Members view ministerial programs" ON public.programas_ministeriais FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'instrutor') OR public.has_role(auth.uid(),'estudante'));

DROP POLICY IF EXISTS "Public view official programs" ON public.programas_oficiais;
CREATE POLICY "Members view official programs" ON public.programas_oficiais FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'instrutor') OR public.has_role(auth.uid(),'estudante'));