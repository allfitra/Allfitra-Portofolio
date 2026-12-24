-- Jalankan di Supabase > SQL Editor.
-- 1. Ganti GANTI_DENGAN_UID_ADMIN (dua tempat) dengan UID dari Authentication > Users.
-- 2. PERHATIAN: setelah ini, aplikasi lain yang memakai tabel money_management
--    (misalnya aplikasi mobile Balanjo) juga harus login dengan akun yang sama.

begin;

-- Policy lama dihapus dulu, karena satu policy yang longgar cukup untuk membuka tabel.
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename = 'money_management'
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

alter table public.money_management enable row level security;

create policy "owner only" on public.money_management
  for all to authenticated
  using ((select auth.uid()) = 'GANTI_DENGAN_UID_ADMIN'::uuid)
  with check ((select auth.uid()) = 'GANTI_DENGAN_UID_ADMIN'::uuid);

commit;
