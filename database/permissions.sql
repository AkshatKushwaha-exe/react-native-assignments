begin;
-- Review any existing policies before reapplying these two named catalogue policies.
select tablename, policyname, cmd from pg_policies
where schemaname = 'public' and tablename in ('category','products');

revoke all privileges on public.category, public.products from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.category, public.products to anon, authenticated;
alter table public.category enable row level security;
alter table public.products enable row level security;
drop policy if exists catalogue_category_read on public.category;
drop policy if exists catalogue_product_read on public.products;
create policy catalogue_category_read on public.category
  for select to anon, authenticated using (true);
create policy catalogue_product_read on public.products
  for select to anon, authenticated using (true);
commit;
