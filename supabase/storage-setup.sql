-- Supabase Storage setup for the Project Photos feature.
-- Run once in Supabase: SQL Editor -> New query -> Run.
-- It creates a public bucket for project photos and lets the app
-- (which has no login, so it uses the anon role) list, upload and delete
-- files in that bucket only.

insert into storage.buckets (id, name, public)
values ('project-photos', 'project-photos', true);

create policy "Anyone can view project photos" on storage.objects
  for select to anon using (bucket_id = 'project-photos');

create policy "Anyone can upload project photos" on storage.objects
  for insert to anon with check (bucket_id = 'project-photos');

create policy "Anyone can delete project photos" on storage.objects
  for delete to anon using (bucket_id = 'project-photos');
