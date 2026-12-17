create table if not exists leads (
  id text primary key,
  created_at timestamptz not null,
  kind text,
  status text,
  telegram text,
  product text not null,
  product_name text not null,
  quantity integer not null,
  name text not null,
  phone text not null,
  contact text not null,
  comment text not null,
  variant text not null,
  size text not null,
  colors text not null,
  sample boolean not null default false,
  page text not null,
  file_name text not null default '',
  file_bytes bytea
);

create table if not exists app_settings (
  key text primary key,
  value text not null
);
