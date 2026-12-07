-- Catalogue and product lists.
select id, name from public.category order by name;
select id, category_id, name, quantity, price from public.products order by name;

-- One shelf, partial names, inexpensive stock and the full price order.
select p.name from public.products p join public.category c on c.id = p.category_id
where c.name = 'Paper Goods' order by p.name;
select name from public.products where name ilike '%lab%' order by name;
select name, price from public.products where price < 100 order by price, name;
select name, price from public.products order by price, name;

-- All items alongside their shelf names, and counts including empty shelves.
select c.name as shelf, p.name as product from public.products p
join public.category c on c.id = p.category_id order by c.name, p.name;
select c.name, count(p.id) as products from public.category c
left join public.products p on p.category_id = c.id group by c.id, c.name order by c.name;

-- Switch one notebook to a lower-bandwidth version of the same illustration.
update public.products set image = 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/72x72/1F4D3.png'
where name = 'Quad Field Notes' and category_id = (select id from public.category where name = 'Paper Goods')
  and image is distinct from 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/72x72/1F4D3.png';
select id, name, image from public.products where name = 'Quad Field Notes'
  and category_id = (select id from public.category where name = 'Paper Goods');
