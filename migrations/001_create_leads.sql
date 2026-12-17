create table if not exists leads (
  id bigserial primary key,
  created_at timestamptz not null default now(),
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
