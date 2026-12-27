create table if not exists leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  location text not null,
  property_type text not null,
  service text not null,
  description text not null,
  consent boolean not null,
  source_path text
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_email_idx on leads (email);
