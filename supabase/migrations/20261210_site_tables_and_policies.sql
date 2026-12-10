-- American Cheez: tables behind the public site and the staff pages.
-- Already applied to project iztwwepvwlbhmodhoewr on 2026-12-10 through the
-- Supabase SQL editor. Kept here as the record; safe to re-run on a fresh
-- project that already has public.profiles and the handle_new_user trigger.

begin;

-- 1. Role helpers. Security definer, so a policy can check someone's role
--    without reading profiles through profiles' own policies. (The original
--    "Admins can ..." policies did exactly that and failed with
--    "infinite recursion detected in policy for relation profiles".)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role in ('admin', 'staff')
  );
$$;

revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.is_staff() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_staff() to authenticated;

-- 2. Profiles: replace the two self-referencing policies.
drop policy if exists "Admins can view all profiles" on public.profiles;
drop policy if exists "Admins can update profiles" on public.profiles;

create policy "Admins can view all profiles" on public.profiles
  for select to authenticated
  using ((select public.is_admin()));

create policy "Admins can update profiles" on public.profiles
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 3. Tables.
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  day_of_week text not null,
  "time" text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('pizza', 'specialty', 'garlic_knots', 'toppings')),
  name text not null,
  description text,
  price numeric(8,2) not null,        -- the only price, or the small price
  price_large numeric(8,2),           -- large price; null for one-size items
  created_at timestamptz not null default now()
);

create table if not exists public.inventory (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('beer', 'liquor', 'wine', 'food', 'supplies', 'merch')),
  quantity integer not null default 0,
  unit text not null default 'units',
  par_level integer not null default 0,
  cost_per_unit numeric(10,2) not null default 0,
  supplier text,
  last_restocked timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Row level security.
--    Anyone can read events and the menu. Only staff/admin can change them.
--    Inventory is staff/admin only, read and write.
alter table public.events enable row level security;
alter table public.menu_items enable row level security;
alter table public.inventory enable row level security;

drop policy if exists "Anyone can read events" on public.events;
drop policy if exists "Staff can add events" on public.events;
drop policy if exists "Staff can edit events" on public.events;
drop policy if exists "Staff can delete events" on public.events;
create policy "Anyone can read events" on public.events for select to anon, authenticated using (true);
create policy "Staff can add events" on public.events for insert to authenticated with check ((select public.is_staff()));
create policy "Staff can edit events" on public.events for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Staff can delete events" on public.events for delete to authenticated using ((select public.is_staff()));

drop policy if exists "Anyone can read menu" on public.menu_items;
drop policy if exists "Staff can add menu items" on public.menu_items;
drop policy if exists "Staff can edit menu items" on public.menu_items;
drop policy if exists "Staff can delete menu items" on public.menu_items;
create policy "Anyone can read menu" on public.menu_items for select to anon, authenticated using (true);
create policy "Staff can add menu items" on public.menu_items for insert to authenticated with check ((select public.is_staff()));
create policy "Staff can edit menu items" on public.menu_items for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Staff can delete menu items" on public.menu_items for delete to authenticated using ((select public.is_staff()));

drop policy if exists "Staff can read inventory" on public.inventory;
drop policy if exists "Staff can add inventory" on public.inventory;
drop policy if exists "Staff can edit inventory" on public.inventory;
drop policy if exists "Staff can delete inventory" on public.inventory;
create policy "Staff can read inventory" on public.inventory for select to authenticated using ((select public.is_staff()));
create policy "Staff can add inventory" on public.inventory for insert to authenticated with check ((select public.is_staff()));
create policy "Staff can edit inventory" on public.inventory for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Staff can delete inventory" on public.inventory for delete to authenticated using ((select public.is_staff()));

grant select on public.events, public.menu_items to anon, authenticated;
grant insert, update, delete on public.events, public.menu_items to authenticated;
revoke all on public.inventory from anon;
grant select, insert, update, delete on public.inventory to authenticated;

commit;

-- 5. Starting content (only into empty tables).
--    Events: the two standing weekly nights.
--    Menu: transcribed from the printed menu dated 2023. Confirm prices with Brad.
insert into public.events (event_name, day_of_week, "time", created_at)
select v.event_name, v.day_of_week, v.t, now() + (v.ord * interval '1 second')
from (values
  (1, 'Trivia Night', 'Tuesday', '7:30 PM'),
  (2, 'Karaoke Night', 'Wednesday', '9 PM - 1 AM')
) as v(ord, event_name, day_of_week, t)
where not exists (select 1 from public.events);

insert into public.menu_items (category, name, description, price, price_large, created_at)
select v.category, v.name, v.description, v.price, v.price_large, now() + (v.ord * interval '1 second')
from (values
  (1, 'pizza', 'Cheez Pizza', null, 6, 10),
  (2, 'specialty', 'Peppito', 'Marinara, pepperoni & jalapeño', 8, 14),
  (3, 'specialty', 'Fungus Amungus', 'Parmesan white sauce & mushroom', 8, 14),
  (4, 'specialty', 'Bluto Blanco', 'Parmesan white sauce & spinach', 8, 14),
  (5, 'specialty', 'Blazing Saddles', 'Buffalo sauce & jalapeño', 8, 14),
  (6, 'garlic_knots', 'Garlic Knots', '5 knots with 1 dipping sauce: marinara, garlic butter or buffalo. Extra sauces $1.', 6, null),
  (7, 'toppings', 'Spinach', null, 1, 2),
  (8, 'toppings', 'Mushroom', null, 1, 2),
  (9, 'toppings', 'Pepperoni', null, 1, 2),
  (10, 'toppings', 'Jalapeño', null, 1, 2)
) as v(ord, category, name, description, price, price_large)
where not exists (select 1 from public.menu_items);

notify pgrst, 'reload schema';
