-- ============================================================
-- OneEar — Initial schema, RLS policies, and storage setup
-- Run this in the Supabase SQL Editor, or via the CLI:
--   supabase db push
-- ============================================================

-- Required for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- profiles
-- One row per authenticated user, keyed to auth.users.id
-- ------------------------------------------------------------
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  bio text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = user_id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = user_id);

-- ------------------------------------------------------------
-- devices
-- Paired phone/laptop devices per user
-- ------------------------------------------------------------
create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_type text not null check (device_type in ('phone', 'laptop')),
  device_name text not null,
  status text not null default 'disconnected' check (status in ('connected', 'disconnected', 'pairing')),
  last_connected_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.devices enable row level security;

create policy "Users can view their own devices"
  on public.devices for select
  using (auth.uid() = user_id);

create policy "Users can insert their own devices"
  on public.devices for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own devices"
  on public.devices for update
  using (auth.uid() = user_id);

create policy "Users can delete their own devices"
  on public.devices for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- activity_log
-- Read-mostly event history per user (device pairing, bridge
-- start/stop, settings changes, etc.)
-- ------------------------------------------------------------
create table if not exists public.activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null,
  description text not null,
  created_at timestamptz not null default now()
);

alter table public.activity_log enable row level security;

create policy "Users can view their own activity"
  on public.activity_log for select
  using (auth.uid() = user_id);

create policy "Users can insert their own activity"
  on public.activity_log for insert
  with check (auth.uid() = user_id);

-- ------------------------------------------------------------
-- settings
-- One row per user; audio/notification preferences
-- ------------------------------------------------------------
create table if not exists public.settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  bridge_mode text not null default 'media_only' check (bridge_mode in ('media_only', 'media_and_calls')),
  transport_preference text not null default 'wifi' check (transport_preference in ('wifi', 'usb')),
  email_alerts boolean not null default true,
  connection_alerts boolean not null default true
);

alter table public.settings enable row level security;

create policy "Users can view their own settings"
  on public.settings for select
  using (auth.uid() = user_id);

create policy "Users can insert their own settings"
  on public.settings for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own settings"
  on public.settings for update
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- contact_submissions
-- Public insert (anyone can submit the contact form), but only
-- readable by an admin role — no public select policy is defined
-- on purpose, so anon/authenticated users cannot read submissions.
-- ------------------------------------------------------------
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

create policy "Anyone can submit the contact form"
  on public.contact_submissions for insert
  with check (true);

-- To let a specific admin account read submissions, add a policy like:
-- create policy "Admins can view submissions"
--   on public.contact_submissions for select
--   using (auth.jwt() ->> 'email' = 'you@yourcompany.com');

-- ------------------------------------------------------------
-- subscriptions
-- Billing plan state per user (wire this up to your payment
-- provider's webhooks once you pick one — Stripe, Paddle, etc.)
-- ------------------------------------------------------------
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  status text not null default 'active' check (status in ('active', 'trialing', 'past_due', 'canceled')),
  current_period_end timestamptz
);

alter table public.subscriptions enable row level security;

create policy "Users can view their own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- Auto-provision profile + settings + subscription rows on signup
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (user_id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');

  insert into public.settings (user_id)
  values (new.id);

  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active');

  insert into public.activity_log (user_id, event_type, description)
  values (new.id, 'account_created', 'Welcome to OneEar — your account was created.');

  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ------------------------------------------------------------
-- Storage: avatars bucket
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "Avatar images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can update their own avatar"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can delete their own avatar"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
