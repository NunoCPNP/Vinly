-- Enables Row Level Security and defines "self-access" policies
-- for the public.users table. The app writes users.id = auth.uid(),
-- so each authenticated user can only read/insert/update their own row.

alter table public.users enable row level security;

drop policy if exists "users_select_own" on public.users;
drop policy if exists "users_insert_own" on public.users;
drop policy if exists "users_update_own" on public.users;

-- Allow authenticated users to read only their own profile row.
create policy "users_select_own"
on public.users
for select
to authenticated
using (id = auth.uid());

-- Allow authenticated users to insert only a row whose id equals auth.uid().
create policy "users_insert_own"
on public.users
for insert
to authenticated
with check (id = auth.uid());

-- Allow authenticated users to update only their own row, and keep ownership.
create policy "users_update_own"
on public.users
for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());
