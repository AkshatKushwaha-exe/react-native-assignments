-- All checks run inside one rolled-back transaction.
begin;
do $$
declare
  shelf integer;
  item integer;
begin
  insert into public.category(name,image) values ('Constraint probe','https://example.org/probe.png')
    returning id into shelf;
  insert into public.products(category_id,name,quantity,price,image)
    values (shelf,'Probe','1 unit',0,'https://example.org/probe.png') returning id into item;
  raise notice 'Generated category and product IDs: %, %', shelf, item;
  begin
    update public.products set price = -1 where id = item;
    raise exception 'Negative price accepted';
  exception when check_violation then raise notice 'Negative price rejected'; end;
  begin
    update public.products set category_id = -1 where id = item;
    raise exception 'Invalid category accepted';
  exception when foreign_key_violation then raise notice 'Orphan product rejected'; end;
  begin
    update public.products set quantity = null where id = item;
    raise exception 'Null pack size accepted';
  exception when not_null_violation then raise notice 'Null quantity rejected'; end;
  begin
    delete from public.category where id = shelf;
    raise exception 'Referenced shelf deleted';
  exception when foreign_key_violation then raise notice 'Referenced shelf protected'; end;
end $$;
select relname as catalogue_table, relrowsecurity as rls_enabled
from pg_class where oid in ('public.category'::regclass, 'public.products'::regclass)
order by relname;
rollback;
