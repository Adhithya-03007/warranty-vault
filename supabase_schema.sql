-- ==========================================================
-- WARRANTYVAULT - SUPABASE DATABASE & STORAGE SCHEMA
-- Run this script in your Supabase SQL Editor (https://app.supabase.com)
-- ==========================================================

-- 1. Create Warranties Table
create table if not exists public.warranties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  brand text,
  category text default 'Electronics',
  retailer text,
  purchase_date date not null,
  warranty_months integer default 12,
  expiry_date date not null,
  serial_number text,
  price numeric(10,2) default 0.00,
  receipt_url text,
  notes text,
  status text check (status in ('active', 'expiring_soon', 'expired')) default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index for fast user queries
create index if not exists warranties_user_id_idx on public.warranties(user_id);
create index if not exists warranties_expiry_date_idx on public.warranties(expiry_date);

-- Enable Row Level Security (RLS)
alter table public.warranties enable row level security;

-- Drop existing policies if any to avoid errors on re-run
drop policy if exists "Users can view own warranties" on public.warranties;
drop policy if exists "Users can insert own warranties" on public.warranties;
drop policy if exists "Users can update own warranties" on public.warranties;
drop policy if exists "Users can delete own warranties" on public.warranties;

-- Create RLS Policies for Warranties (Users only access their own data)
create policy "Users can view own warranties" on public.warranties 
  for select using (auth.uid() = user_id);

create policy "Users can insert own warranties" on public.warranties 
  for insert with check (auth.uid() = user_id);

create policy "Users can update own warranties" on public.warranties 
  for update using (auth.uid() = user_id);

create policy "Users can delete own warranties" on public.warranties 
  for delete using (auth.uid() = user_id);


-- 2. Create User Settings Table
create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email_notifications boolean default true,
  reminder_days integer default 30,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.user_settings enable row level security;

drop policy if exists "Users can view own settings" on public.user_settings;
drop policy if exists "Users can manage own settings" on public.user_settings;

create policy "Users can view own settings" on public.user_settings 
  for select using (auth.uid() = user_id);

create policy "Users can manage own settings" on public.user_settings 
  for all using (auth.uid() = user_id);


-- 3. Create Storage Bucket for Receipts
insert into storage.buckets (id, name, public) 
values ('receipts', 'receipts', true) 
on conflict (id) do nothing;

drop policy if exists "Authenticated Users Upload Receipts" on storage.objects;
drop policy if exists "Public Read Receipts" on storage.objects;
drop policy if exists "Users Delete Own Receipts" on storage.objects;

create policy "Authenticated Users Upload Receipts" on storage.objects 
  for insert with check (bucket_id = 'receipts' and auth.role() = 'authenticated');

create policy "Public Read Receipts" on storage.objects 
  for select using (bucket_id = 'receipts');

create policy "Users Delete Own Receipts" on storage.objects 
  for delete using (bucket_id = 'receipts' and auth.uid()::text = (storage.foldername(name))[1]);

-- Function to automatically recalculate warranty status based on expiry_date
create or replace function public.update_warranty_status()
returns trigger as $$
begin
  if NEW.expiry_date < CURRENT_DATE then
    NEW.status := 'expired';
  elsif NEW.expiry_date <= (CURRENT_DATE + interval '30 days') then
    NEW.status := 'expiring_soon';
  else
    NEW.status := 'active';
  end if;
  return NEW;
end;
$$ language plpgsql;

drop trigger if exists trigger_update_warranty_status on public.warranties;
create trigger trigger_update_warranty_status
  before insert or update on public.warranties
  for each row execute function public.update_warranty_status();
