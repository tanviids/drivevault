create extension if not exists "pgcrypto";
create type public.app_role as enum ('customer','admin');
create type public.booking_status as enum ('pending','confirmed','active','completed','cancelled','rejected');
create type public.payment_status as enum ('pending','authorized','paid','failed','refunded','partially_refunded');
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '', phone text, role public.app_role not null default 'customer',
  account_status text not null default 'active' check (account_status in ('active','suspended')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.branches (
  id uuid primary key default gen_random_uuid(), name text not null, city text not null,
  address text not null, phone text, active boolean not null default true, created_at timestamptz not null default now()
);
create table public.vehicle_categories (
  id uuid primary key default gen_random_uuid(), name text not null unique, description text, active boolean not null default true
);
create table public.vehicles (
  id uuid primary key default gen_random_uuid(), category_id uuid references public.vehicle_categories(id), branch_id uuid references public.branches(id),
  make text not null, model text not null, year smallint, registration_ref text unique, description text,
  seats smallint not null check(seats between 1 and 12), transmission text not null check(transmission in ('automatic','manual')),
  fuel_type text not null check(fuel_type in ('petrol','diesel','electric','hybrid','cng')),
  daily_rate numeric(12,2) not null check(daily_rate>=0), security_deposit numeric(12,2) not null default 0 check(security_deposit>=0),
  status text not null default 'available' check(status in ('available','rented','maintenance','archived')),
  archived_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.vehicle_images (
  id uuid primary key default gen_random_uuid(), vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  storage_path text not null, alt_text text, sort_order int not null default 0, created_at timestamptz not null default now()
);
create table public.bookings (
  id uuid primary key default gen_random_uuid(), customer_id uuid not null references public.profiles(id), branch_pickup_id uuid not null references public.branches(id),
  branch_return_id uuid not null references public.branches(id), pickup_at timestamptz not null, return_at timestamptz not null,
  status public.booking_status not null default 'pending', currency char(3) not null default 'INR', subtotal numeric(12,2) not null,
  tax_amount numeric(12,2) not null default 0, additional_charges numeric(12,2) not null default 0, total numeric(12,2) not null,
  security_deposit numeric(12,2) not null default 0, payment_status public.payment_status not null default 'pending', notes text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check(return_at>pickup_at)
);
create table public.booking_items (
  id uuid primary key default gen_random_uuid(), booking_id uuid not null references public.bookings(id) on delete cascade,
  vehicle_id uuid not null references public.vehicles(id), daily_rate numeric(12,2) not null, days int not null check(days>0), subtotal numeric(12,2) not null
);
create table public.payments (
  id uuid primary key default gen_random_uuid(), booking_id uuid not null references public.bookings(id), provider text not null default 'razorpay',
  provider_order_id text unique, provider_payment_id text unique, amount numeric(12,2) not null, currency char(3) not null default 'INR',
  status public.payment_status not null default 'pending', refund_amount numeric(12,2) not null default 0,
  security_deposit_amount numeric(12,2) not null default 0, security_deposit_status text not null default 'not_collected',
  verified_at timestamptz, created_at timestamptz not null default now()
);
create table public.maintenance_records (
  id uuid primary key default gen_random_uuid(), vehicle_id uuid not null references public.vehicles(id), branch_id uuid references public.branches(id),
  title text not null, service_provider text, scheduled_at timestamptz, completed_at timestamptz, unavailable_from timestamptz,
  unavailable_until timestamptz, expense numeric(12,2) not null default 0, notes text, created_at timestamptz not null default now()
);
create table public.reviews (
  id uuid primary key default gen_random_uuid(), booking_id uuid not null unique references public.bookings(id),
  customer_id uuid not null references public.profiles(id), vehicle_id uuid not null references public.vehicles(id),
  rating smallint not null check(rating between 1 and 5), comment text, published boolean not null default false, created_at timestamptz not null default now()
);
create index bookings_date_range_idx on public.bookings(pickup_at,return_at) where status in ('pending','confirmed','active');
create index booking_items_vehicle_idx on public.booking_items(vehicle_id,booking_id);
create index vehicles_search_idx on public.vehicles(status,category_id,branch_id,daily_rate);
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin' and account_status='active') $$;
alter table public.profiles enable row level security;
alter table public.branches enable row level security;
alter table public.vehicle_categories enable row level security;
alter table public.vehicles enable row level security;
alter table public.vehicle_images enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_items enable row level security;
alter table public.payments enable row level security;
alter table public.maintenance_records enable row level security;
alter table public.reviews enable row level security;
create policy "Customers read own profile" on public.profiles for select to authenticated using(id=auth.uid() or public.is_admin());
create policy "Customers update own profile" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid() and role='customer');
create policy "Admins manage profiles" on public.profiles for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Public reads active branches" on public.branches for select to anon,authenticated using(active or public.is_admin());
create policy "Admins manage branches" on public.branches for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Public reads active categories" on public.vehicle_categories for select to anon,authenticated using(active or public.is_admin());
create policy "Admins manage categories" on public.vehicle_categories for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Public reads available vehicles" on public.vehicles for select to anon,authenticated using((status='available' and archived_at is null) or public.is_admin());
create policy "Admins manage vehicles" on public.vehicles for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Public reads vehicle images" on public.vehicle_images for select to anon,authenticated using(exists(select 1 from public.vehicles v where v.id=vehicle_id and (v.status='available' or public.is_admin())));
create policy "Admins manage vehicle images" on public.vehicle_images for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Customers read own bookings" on public.bookings for select to authenticated using(customer_id=auth.uid() or public.is_admin());
create policy "Customers request own booking" on public.bookings for insert to authenticated with check(customer_id=auth.uid() and status='pending' and payment_status='pending');
create policy "Admins manage bookings" on public.bookings for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Customers read own booking items" on public.booking_items for select to authenticated using(exists(select 1 from public.bookings b where b.id=booking_id and (b.customer_id=auth.uid() or public.is_admin())));
create policy "Admins manage booking items" on public.booking_items for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Customers read own payments" on public.payments for select to authenticated using(exists(select 1 from public.bookings b where b.id=booking_id and (b.customer_id=auth.uid() or public.is_admin())));
create policy "Admins manage payments" on public.payments for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Admins manage maintenance" on public.maintenance_records for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Public reads published reviews" on public.reviews for select to anon,authenticated using(published or customer_id=auth.uid() or public.is_admin());
create policy "Customers write own reviews" on public.reviews for insert to authenticated with check(customer_id=auth.uid() and exists(select 1 from public.bookings b where b.id=booking_id and b.customer_id=auth.uid() and b.status='completed'));
create policy "Admins manage reviews" on public.reviews for all to authenticated using(public.is_admin()) with check(public.is_admin());
-- For production, route all booking writes through a transaction that checks overlapping booking_items
-- and maintenance windows while holding a row/advisory lock. Never trust client totals or availability.
