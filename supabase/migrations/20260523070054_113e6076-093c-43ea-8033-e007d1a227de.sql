insert into storage.buckets (id, name, public) values ('property-images', 'property-images', true) on conflict (id) do nothing;

create policy "Public can view property images"
on storage.objects for select
using (bucket_id = 'property-images');

create policy "Admins can upload property images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'property-images' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can update property images"
on storage.objects for update
to authenticated
using (bucket_id = 'property-images' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete property images"
on storage.objects for delete
to authenticated
using (bucket_id = 'property-images' and public.has_role(auth.uid(), 'admin'));