begin;

-- If Paper Goods was entered in Studio, its existing row is reused.
insert into public.category (name, image) values
  ('Paper Goods', 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4D3.png'),
  ('Snack Break', 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F36A.png'),
  ('Lab & Studio', 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F52C.png'),
  ('Hydration', 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4A7.png'),
  ('Dorm Basics', 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4A1.png'),
  ('Campus Pop-up', 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F3AA.png')
on conflict (name) do nothing;

with stock(shelf, name, quantity, price, image) as (values
  ('Paper Goods', 'Quad Field Notes', 'A5 · 80 pages', 65, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4D3.png'),
  ('Paper Goods', 'Margin Markers', 'Set of 4', 85, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F58D.png'),
  ('Paper Goods', 'Campus Clip Pack', 'Box of 25', 30, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4CE.png'),
  ('Snack Break', 'Mango Study Bites', '60 g pouch', 55, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F96D.png'),
  ('Snack Break', 'Cocoa Canteen Cookie', '1 large cookie', 35, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F36A.png'),
  ('Snack Break', 'Night Lab Trail Mix', '100 g pouch', 90, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F95C.png'),
  ('Lab & Studio', 'Studio Set Square', '15 cm triangle', 75, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4D0.png'),
  ('Lab & Studio', 'Lab Safety Glasses', '1 clear pair', 190, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F97D.png'),
  ('Lab & Studio', 'Critique Pencil Set', '6 graphite pencils', 120, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/270F.png'),
  ('Hydration', 'Lecture Flask', '600 ml bottle', 280, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F9CB.png'),
  ('Hydration', 'Library Tea Cup', '350 ml cup', 145, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/2615.png'),
  ('Hydration', 'Practice Pitcher', '1 litre jug', 225, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1FAD7.png'),
  ('Dorm Basics', 'Desk Reading Lamp', '1 USB lamp', 390, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F4A1.png'),
  ('Dorm Basics', 'Laundry Day Basket', '12 litre basket', 175, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F9FA.png'),
  ('Dorm Basics', 'Room Key Ring', '1 brass ring', 45, 'https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F511.png')
)
insert into public.products (category_id, name, quantity, price, image)
select c.id, s.name, s.quantity, s.price, s.image
from stock s join public.category c on c.name = s.shelf
on conflict (category_id, name) do nothing;

commit;
