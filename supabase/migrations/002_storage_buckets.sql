-- 002_storage_buckets.sql: Supabase Storage Buckets & RLS

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'catalog-images',
    'catalog-images',
    true,
    5242880, -- 5MB
    array['image/webp', 'image/jpeg', 'image/png']
  ),
  (
    'customer-logos',
    'customer-logos',
    false, -- Private bucket: zero anon read
    10485760, -- 10MB
    array['image/svg+xml', 'application/pdf', 'image/png', 'image/jpeg']
  )
on conflict (id) do nothing;

-- Public read for catalog-images
create policy "Public read catalog-images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'catalog-images');

-- Admin write/delete for catalog-images
create policy "Authenticated write catalog-images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'catalog-images');

create policy "Authenticated update catalog-images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'catalog-images');

create policy "Authenticated delete catalog-images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'catalog-images');

-- Private customer-logos: zero anon access; authenticated admins can read via signed URLs
create policy "Authenticated read customer-logos"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'customer-logos');
