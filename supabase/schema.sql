-- Om Patil Portfolio — Supabase schema (run in Supabase SQL editor)
create table if not exists visitors (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamptz default now(), page text, referrer text,
  user_agent text, device text, session_id text, ip_hash text, country text, city text
);
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, phone text,
  subject text not null, message text not null,
  is_read boolean default false, created_at timestamptz default now()
);
create table if not exists certificates (
  id uuid primary key default gen_random_uuid(), slug text unique, title text not null,
  issuer text, platform text, type text, status text default 'Completed',
  issued_label text, categories text[] default '{}', description text,
  image_url text, credential_id text, verify_url text,
  published boolean default true, sort_order int default 0, created_at timestamptz default now()
);
create table if not exists projects (
  id uuid primary key default gen_random_uuid(), slug text unique, title text not null,
  subtitle text, category text, subcategory text, description text, problem text, solution text,
  tech text[] default '{}', steps jsonb default '[]', architecture jsonb default '[]',
  key_points jsonb default '[]', skills text[] default '{}',
  live_url text, github_url text, featured boolean default false,
  published boolean default true, sort_order int default 0, created_at timestamptz default now()
);
alter table visitors enable row level security;
alter table messages enable row level security;
alter table certificates enable row level security;
alter table projects enable row level security;
-- Public: insert visitors/messages, read published content + visitor count
create policy "public insert visitors" on visitors for insert to anon with check (true);
create policy "public count visitors" on visitors for select to anon using (true);
create policy "public insert messages" on messages for insert to anon with check (true);
create policy "public read certificates" on certificates for select to anon using (published);
create policy "public read projects" on projects for select to anon using (published);
-- Admin (authenticated user = Om): full access
create policy "admin all visitors" on visitors for all to authenticated using (true) with check (true);
create policy "admin all messages" on messages for all to authenticated using (true) with check (true);
create policy "admin all certificates" on certificates for all to authenticated using (true) with check (true);
create policy "admin all projects" on projects for all to authenticated using (true) with check (true);
