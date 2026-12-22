-- Persistent Lead Management Schema (PostgreSQL / Supabase)
-- Run this migration in your PostgreSQL or Supabase SQL editor before enabling
-- SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY.

create table if not exists public.leads (
  id text primary key,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Qualified', 'Closed')),
  enquiry_type text not null check (enquiry_type in ('student', 'professional', 'institution', 'general')),
  full_name text not null,
  mobile text not null,
  email text,
  course_interest text,
  university_interest text,
  study_destination text,
  current_qualification text,
  message text,
  consent_privacy boolean not null default true,
  consent_contact boolean not null default true,
  consent_marketing boolean not null default false,
  consent_recorded_at timestamptz not null,
  source_page text not null default '/',
  referrer text not null default '',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  raw_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_mobile_idx on public.leads (mobile);
create index if not exists leads_status_idx on public.leads (status);
