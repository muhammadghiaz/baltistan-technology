-- Baltistan Technology: customer inquiries
-- Run in Supabase -> SQL Editor (or apply as a migration). Safe to re-run.

create extension if not exists pgcrypto;

create table if not exists public.inquiries (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text not null check (char_length(name)  between 2 and 100),
  phone      text not null check (char_length(phone) between 7 and 20),
  email      text          check (email is null or char_length(email) <= 200),
  service    text          check (service is null or service in (
               'business-solutions','it-software','ai-automation',
               'data-analytics','engineering-energy','professional-services')),
  message    text not null check (char_length(message) between 5 and 2000),
  status     text not null default 'new' check (status in ('new','contacted','closed'))
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

-- Row Level Security: the public (anon) key may ONLY insert new inquiries.
-- It can never read, update or delete. You read inquiries in the Supabase dashboard
-- (Table Editor), which uses privileged access and bypasses RLS.
alter table public.inquiries enable row level security;

revoke all on table public.inquiries from anon, authenticated;
grant insert on table public.inquiries to anon;

drop policy if exists "Public can submit inquiries" on public.inquiries;
create policy "Public can submit inquiries"
  on public.inquiries
  for insert
  to anon
  with check (status = 'new');
