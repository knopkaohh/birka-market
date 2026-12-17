create table if not exists request_limits (
  bucket text primary key,
  hits integer not null,
  reset_at timestamptz not null
);
