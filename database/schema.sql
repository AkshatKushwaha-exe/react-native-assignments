begin;

create table public.category (
  id integer generated always as identity primary key,
  name text not null unique,
  image text not null,
  created_at timestamptz not null default now()
);

create table public.products (
  id integer generated always as identity primary key,
  name text not null,
  image text not null,
  quantity text not null,
  price numeric(10, 2) not null check (price >= 0),
  category_id integer not null references public.category(id) on delete restrict,
  unique (category_id, name)
);

alter table public.category enable row level security;
alter table public.products enable row level security;
revoke all on public.category, public.products from public, anon, authenticated;

commit;
