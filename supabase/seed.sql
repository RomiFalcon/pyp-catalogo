-- P&P Distribuidora — datos iniciales del catálogo.
-- Correr esto en el SQL Editor de Supabase DESPUÉS de schema.sql, una sola vez.
-- Reemplaza el contenido hoy hardcodeado en catalog/products.js.

insert into products (id, cat, brand, name, img, description, tags, price, variants) values
-- ---- Panificados ----
('mm-integral', 'panificados', 'Masa Madre', 'Pan de Masa Madre Integral', 'assets/catalog-pub/masamadre-integral.png', 'Fermentación natural, miga húmeda y corteza rústica.', '["Artesanal","Integral"]', 4700, null),
('mm-salvado', 'panificados', 'Masa Madre', 'Pan de Masa Madre con Salvado', 'assets/catalog-pub/masamadre-salvado.png', 'Salvado de trigo, más fibra y sabor.', '["Artesanal","Con fibra"]', 4700, null),
('mm-aleman', 'panificados', 'Masa Madre', 'Pan Tipo Alemán', 'assets/catalog-pub/masamadre-aleman.png', 'Denso y nutritivo, ideal para fiambres.', '["Artesanal"]', 4700, null),
('mm-calabaza', 'panificados', 'Masa Madre', 'Pan de Molde Calabaza', 'assets/catalog-pub/masamadre-calabaza.png', 'Pan de molde de masa madre con calabaza y avena.', '["Artesanal"]', 4700, null),
('mm-semillas', 'panificados', 'Masa Madre', 'Pan de Molde Semillas Andinas', 'assets/catalog-pub/masamadre-semillas-andinas.png', 'Pan de molde de masa madre con semillas andinas.', '["Artesanal"]', 4700, null),
('mm-centeno', 'panificados', 'Masa Madre', 'Pan de Molde Centeno', 'assets/catalog-pub/masamadre-centeno.png', 'Pan de molde de masa madre de centeno.', '["Artesanal"]', 4700, null),
('mm-multicereal', 'panificados', 'Masa Madre', 'Pan de Molde Multicereal', 'assets/catalog-pub/masamadre-multicereal.png', 'Pan de molde de masa madre con mix de cereales y semillas.', '["Artesanal"]', 4700, null),
('mm-parmesanitas', 'panificados', 'Masa Madre', 'Parmesanitas', 'assets/catalog-pub/masamadre-parmesanitas.png', 'Crackers de masa madre con queso, para picar.', '["Artesanal","Para picar"]', 3500, null),
('pz-arabe', 'panificados', 'Panez', 'Pan Árabe', 'assets/catalog-pub/panez-arabe.png', 'Clásico pan pita para rellenar.', '["Práctico"]', 2400, null),
('pz-arabe-int', 'panificados', 'Panez', 'Pan Árabe Integral', 'assets/catalog-pub/panez-arabe-integral.png', 'Versión integral, fuente de fibra.', '["Integral","Con fibra"]', 2400, null),
('pz-sand-semillas', 'panificados', 'Panez', 'Pan Sandwichero con Semillas', 'assets/catalog-pub/panez-sandwichero-semillas.webp', 'Tierno y parejo, sin orillas duras, con semillas. Paquete x3 unidades.', '["Práctico","x3"]', 2500, null),
('pz-sand-queso', 'panificados', 'Panez', 'Pan Sandwichero con Queso', 'assets/catalog-pub/panez-sandwichero-queso.webp', 'Tierno y parejo, sin orillas duras, con queso gratinado. Paquete x3 unidades.', '["Práctico","x3"]', 2500, null),
('pz-sand-especias', 'panificados', 'Panez', 'Pan Sandwichero con Especias', 'assets/catalog-pub/panez-sandwichero-especias.webp', 'Tierno y parejo, sin orillas duras, con especias. Paquete x3 unidades.', '["Práctico","x3"]', 2500, null),
('pz-molde-centeno', 'panificados', 'Panez', 'Pan de Molde Centeno', 'assets/catalog-pub/panez-molde-centeno.webp', 'Pan de molde en fetas, sabor centeno. Rinde más por unidad, para sándwiches.', '["Rinde más","Integral"]', 3000, null),
('pz-molde-salvado', 'panificados', 'Panez', 'Pan de Molde con Salvado', 'assets/catalog-pub/panez-molde-salvado.webp', 'Pan de molde en fetas con salvado. Rinde más por unidad, para sándwiches.', '["Rinde más","Con fibra"]', 3000, null),
('pz-molde-integral', 'panificados', 'Panez', 'Pan de Molde Integral', 'assets/catalog-pub/panez-molde-integral.webp', 'Pan de molde en fetas integral. Rinde más por unidad, para sándwiches.', '["Rinde más","Integral"]', 3000, null),
('pa-chips-tradicional', 'panificados', 'Pazzi', 'Chips Pazzi Tradicional', 'assets/catalog-pub/pazzi-chips-tradicional.png', 'Chips de pan de papa, para picar, sabor tradicional.', '["Pan de papa","Para picar"]', 1700, null),
('pa-chips-queso', 'panificados', 'Pazzi', 'Chips Pazzi con Queso', 'assets/catalog-pub/pazzi-chips.png', 'Chips de pan de papa, para picar, con queso.', '["Pan de papa","Para picar"]', 1700, null),
('pa-burger', 'panificados', 'Pazzi', 'Pan de Hamburguesa Clásico', 'assets/catalog-pub/pazzi-burger.png', 'Pan de papa, esponjoso. Contiene 4 unidades.', '["Pan de papa","x4"]', 2900, null),
('pa-queso', 'panificados', 'Pazzi', 'Pan de Hamburguesa con Queso', 'assets/catalog-pub/pazzi-burger-queso.png', 'Con queso en la superficie, dorado al horno.', '["Pan de papa","x4"]', 3600, null),
('pa-semillas', 'panificados', 'Pazzi', 'Pan de Hamburguesa con Semillas', 'assets/catalog-pub/pazzi-burger-semillas.png', 'Topping de semillas, más textura.', '["Pan de papa","x4"]', 3000, null),
('pa-pebete', 'panificados', 'Pazzi', 'Pebetes', 'assets/catalog-pub/pazzi-pebete.png', 'Pebetes de pan de papa, listos para rellenar.', '["Pan de papa"]', 1700, null),
('pa-pancho-xl-tradicional', 'panificados', 'Pazzi', 'Pan de Pancho XL Tradicional', 'assets/catalog-pub/pazzi-pancho-xl.webp', 'Panchos packs x 6 u. 85 gr · 5 cm de ancho x 22 cm de largo.', '["Pan de papa","x6"]', 4000, null),
('pa-pancho-xl-semillas', 'panificados', 'Pazzi', 'Pan de Pancho XL con Semillas', 'assets/catalog-pub/pazzi-pancho-xl-semillas.webp', 'Panchos packs x 6 u. 85 gr · 5 cm de ancho x 22 cm de largo.', '["Pan de papa","x6"]', 4100, null),
('pa-pancho-xl-queso', 'panificados', 'Pazzi', 'Pan de Pancho XL con Queso', 'assets/catalog-pub/pazzi-pancho-xl-queso.webp', 'Panchos packs x 6 u. 85 gr · 5 cm de ancho x 22 cm de largo.', '["Pan de papa","x6"]', 5500, null),
('to-pizzetas', 'panificados', 'Tomatito', 'Pizzetas de Tomate', 'assets/catalog-pub/tomatto-pizzetas.png', 'Pizzetas de tomate listas para hornear. Vienen en paquete de 12 unidades.', '["x12"]', 1850, null),

-- ---- Galletas Mom's ----
('mo-surtidas', 'galletas', 'Mom''s', 'Galletas de Avena Surtidas', 'assets/catalog-pub/moms-variedades-hq.webp', 'Caja de 10 unidades surtidas: chocolate, mix de frutos secos, cacao y naranja, crumble de coco y arándanos.', '["Plant based","Caja x10 surtida"]', 12750, null),
('mo-avena', 'galletas', 'Mom''s', 'Galletas de Avena', 'assets/catalog-pub/moms-variedades-hq.webp', 'Caja de 10 unidades del mismo sabor. Elegí el sabor.', '["Plant based","Caja x10"]', 12750, '["Chocolate","Mix de frutos secos","Cacao y Naranja","Crumble de Coco","Arándanos"]'),
('mo-proteicas', 'galletas', 'Mom''s', 'Galletas Proteicas', 'assets/catalog-pub/moms-proteicas-hq.webp', 'Caja de 10 unidades del mismo sabor. 12 g de proteína por galleta, 100% vegano. Elegí el sabor.', '["Proteica","12g proteína","Vegano","Caja x10"]', 12750, '["Black","Dubai","Lemon Pie","Choco blanco y arándanos","Chocolate y nuez"]'),
('mo-proteicas-surtidas', 'galletas', 'Mom''s', 'Galletas Proteicas Surtidas', 'assets/catalog-pub/moms-proteicas-hq.webp', 'Caja de 10 unidades surtidas: Black, Dubai, Lemon Pie, Choco blanco y arándanos, Chocolate y nuez.', '["Proteica","12g proteína","Vegano","Caja x10 surtida"]', 12750, null),

-- ---- Snacks & Crackers ----
('nc-queso', 'snacks', 'Nutri Crack', 'Crackers Integrales Queso', 'assets/catalog-pub/nutricrack-queso.webp', 'Crackers integrales 100% artesanales, sabor queso.', '["Integral","Artesanal"]', 2250, null),
('nc-capresse', 'snacks', 'Nutri Crack', 'Crackers Integrales Capresse', 'assets/catalog-pub/nutricrack-capresse.webp', 'Crackers integrales 100% artesanales, sabor capresse.', '["Integral","Artesanal"]', 2250, null),
('nc-semillas', 'snacks', 'Nutri Crack', 'Crackers Integrales Semillas', 'assets/catalog-pub/nutricrack-semillas.webp', 'Crackers integrales 100% artesanales, con semillas.', '["Integral","Artesanal"]', 2250, null),
('nc-semillas-agridulces', 'snacks', 'Nutri Crack', 'Cookies Integrales Semillas Agridulces', 'assets/catalog-pub/nutricrack-semillas-agridulces.webp', 'Cookies integrales 100% artesanales, semillas agridulces.', '["Integral","Artesanal"]', 2250, null),
('no-mani', 'snacks', 'Nötter', 'Maní con Cobertura', 'assets/catalog-pub/notter-mani-surtido.webp', 'Bolsas de 200 g. Se vende por caja de 10 unidades (2 kg en total). Sabores surtidos: salame, pizza, jamón y queso.', '["Para picar","200 g c/u","Caja x10 (2 kg)"]', 29850, null),
('rk-pochoclo', 'snacks', 'Rakan', 'Pochoclo', 'assets/catalog-pub/rakan-pochoclo.jpeg', 'Pochoclo liviano, 150 g. Ideal para el mostrador.', '["Para picar","150 g"]', 3200, null),
('ch-mani-chocolate', 'snacks', 'Chok', 'Maní con Chocolate Chok', 'assets/catalog-pub/chok-mani-chocolate.webp', 'Maní bañado en chocolate, aprox. 120 g.', '["Para picar","120 g"]', 2300, null),
('ch-bocaditos', 'snacks', 'Chok', 'Bocaditos Chok', 'assets/catalog-pub/chok-bocaditos.webp', 'Bocaditos bañados en chocolate, bolsa x12.', '["Para picar","Bolsa x12"]', 4200, null),
('mm-talitas', 'snacks', 'Masa Madre', 'Talitas Masa Madre', 'assets/catalog-pub/masamadre-talitas.webp', 'Crackers artesanales de masa madre, 150 g. Elegí el sabor.', '["Artesanal","150 g"]', 3000, '["Clásica","Rúcula-Parmesano","Tomate-Albahaca","Multicereal","Pizza","Cúrcuma-Pimienta","Orégano","Queso-Cebolla","Calabaza-Curry","Pimentón","Queso","Integral","Romero-Aceituna"]'),
('mm-fajitas', 'snacks', 'Masa Madre', 'Fajitas Masa Madre', 'assets/catalog-pub/masamadre-fajitas.webp', 'Fajitas artesanales de masa madre, 100 g. Elegí el sabor.', '["Artesanal","100 g"]', 2200, '["Clásica","Pimentón","Queso"]'),

-- ---- Pastafrolas & Dulces ----
('ac-brownie', 'dulces', 'AC Artesanal', 'Pastafrola Sabor Brownie', 'assets/catalog-pub/ac-frola-brownie.png', 'Masa de cacao, intensa. Sin conservantes.', '["Artesanal","Sin conservantes"]', 5100, null),
('ac-coco', 'dulces', 'AC Artesanal', 'Pastafrola Sabor Coco', 'assets/catalog-pub/ac-frola-coco.png', 'Con coco rallado, dulzor justo.', '["Artesanal"]', 5100, null),
('ac-mixta', 'dulces', 'AC Artesanal', 'Pastafrola Mixta', 'assets/catalog-pub/ac-frola-mixta.png', 'Membrillo y batata, la combinación clásica.', '["Artesanal"]', 5100, null),
('ac-membrillo', 'dulces', 'AC Artesanal', 'Pastafrola Sabor Membrillo', 'assets/catalog-pub/ac-frola-membrillo.png', 'El clásico de membrillo, enrejado a mano. Sin conservantes.', '["Artesanal","Sin conservantes"]', 5100, null),
('ac-ddl', 'dulces', 'AC Artesanal', 'Pastafrola Sabor Dulce de Leche', 'assets/catalog-pub/ac-frola-ddl-new.webp', 'Relleno de dulce de leche, 100% calidad artesanal.', '["Artesanal"]', 5100, null),
('ac-ddl-choco', 'dulces', 'AC Artesanal', 'Pastafrola Dulce de Leche y Chocolate', 'assets/catalog-pub/ac-frola-ddl-choco.png', 'Dulce de leche con hilos de chocolate. Una tradición familiar.', '["Artesanal"]', 5100, null),
('ac-batata', 'dulces', 'AC Artesanal', 'Pastafrola Sabor Batata', 'assets/catalog-pub/ac-frola-batata.webp', 'Masa artesanal rellena con dulce de batata. Sin conservantes.', '["Artesanal","Sin conservantes"]', 5100, null),
('ac-membrillo-choco', 'dulces', 'AC Artesanal', 'Pastafrola Membrillo y Chocolate', 'assets/catalog-pub/ac-frola-membrillo-chocolate.webp', 'Relleno de membrillo con hilos de chocolate. Sin conservantes.', '["Artesanal","Sin conservantes"]', 5100, null),
('ya-pepas-arandanos', 'dulces', 'Yaiza', 'Pepas Yaiza Dulce de Arándanos', 'assets/catalog-pub/yaiza-pepas-arandanos.webp', 'Galletitas integrales con semillas de chía, rellenas con dulce de arándanos.', '["Integral"]', 2900, null),
('ya-pepas-frutilla', 'dulces', 'Yaiza', 'Pepas Yaiza Dulce de Frutilla', 'assets/catalog-pub/yaiza-pepas-frutilla.webp', 'Galletitas sabor vainilla, rellenas con dulce de frutilla.', '["Artesanal"]', 2900, null),
('ya-pepas-batata', 'dulces', 'Yaiza', 'Pepas Yaiza Dulce de Batata', 'assets/catalog-pub/yaiza-pepas-batata.webp', 'Galletitas sabor vainilla, rellenas con dulce de batata.', '["Artesanal"]', 2900, null),
('ya-pepas-frutos-bosque', 'dulces', 'Yaiza', 'Pepas Yaiza Frutos del Bosque', 'assets/catalog-pub/yaiza-pepas-frutos-del-bosque.webp', 'Galletitas de algarroba y avena, rellenas con dulce de frutos del bosque.', '["Algarroba"]', 2900, null),
('ya-pepas-membrillo', 'dulces', 'Yaiza', 'Pepas Yaiza Dulce de Membrillo', 'assets/catalog-pub/yaiza-pepas-membrillo-new.webp', 'Galletitas sabor vainilla, rellenas con dulce de membrillo.', '["Artesanal"]', 2900, null),
('il-pepas-durazno', 'dulces', 'Il Cuoco', 'Pepas Il Cuoco Avena y Algarroba con Duraznos', 'assets/catalog-pub/ilcuoco-pepas-durazno-algarroba.webp', 'Pepas de avena y algarroba rellenas con mermelada de duraznos, 250 g.', '["Artesanal","250 g"]', 2900, null),
('il-pepas-membrillo', 'dulces', 'Il Cuoco', 'Pepas Artesanales Il Cuoco Membrillo, Sésamo y Lino', 'assets/catalog-pub/ilcuoco-pepas-membrillo.webp', 'Pepas de harina integral y avena con mermelada de membrillos y semillas de sésamo y lino, 250 g.', '["Artesanal","250 g"]', 2900, null),
('il-pepas-membrillo-algarroba', 'dulces', 'Il Cuoco', 'Pepas Il Cuoco Integral y Algarroba con Membrillo', 'assets/catalog-pub/ilcuoco-pepas-membrillo-algarroba.webp', 'Pepas de harina integral y algarroba rellenas con mermelada de membrillos, 250 g.', '["Artesanal","250 g"]', 2900, null),
('ot-cuadrados', 'dulces', 'On Track', 'Cuadrados sin TACC', 'assets/catalog-pub/ontrack-cuadrados-hq.webp', 'Caja surtida de 12 unidades libres de gluten, 80 g c/u: tarta con mermelada de membrillo, tarta con coco rellena con dulce de leche, brownie con nuez.', '["Sin TACC","Caja x12 surtida"]', 20900, null),
('jh-merengadas', 'dulces', 'J. Hosber', 'Galletitas Merengadas · Frutilla', 'assets/catalog-pub/jhosber-frutilla.png', 'Galletitas rellenas sabor frutilla, 195 g.', '["Dulce"]', 2700, null),

-- ---- Alfajores ----
('ar-alfajor-caja12', 'alfajores', 'Arroyito', 'Alfajores Arroyito Caja x12', 'assets/catalog-pub/arroyito-alfajores-variedades.webp', 'Caja de 12 unidades del mismo sabor. Elegí la variedad.', '["Artesanal","Caja x12"]', null, '[{"name":"Bomba","price":51000},{"name":"Dinamita","price":42000},{"name":"Molotov","price":36000}]'),
('ar-alfajor-surtidos', 'alfajores', 'Arroyito', 'Alfajores Arroyito Caja x12 Surtidos', 'assets/catalog-pub/arroyito-alfajores-variedades.webp', 'Caja de 12 unidades surtidas: Bomba, Dinamita y Molotov.', '["Artesanal","Caja x12 surtida"]', 44400, null),
('ch-chocolate', 'alfajores', 'Chok', 'Alfajor Chok Chocolate', 'assets/catalog-pub/chok-chocolate.png', 'Alfajor artesanal sabor chocolate, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-chispas', 'alfajores', 'Chok', 'Alfajor Chok Chocolate con Chispas', 'assets/catalog-pub/chok-chispas.png', 'Alfajor artesanal con chispas de chocolate, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-praline', 'alfajores', 'Chok', 'Alfajor Chok Chocolate con Praliné', 'assets/catalog-pub/chok-praline.png', 'Alfajor artesanal con praliné, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-praline-blanco', 'alfajores', 'Chok', 'Alfajor Chok Praliné Blanco', 'assets/catalog-pub/chok-praline-blanco.png', 'Alfajor artesanal con praliné blanco, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-glaseados', 'alfajores', 'Chok', 'Alfajor Chok Glaseado', 'assets/catalog-pub/chok-glaseados.png', 'Alfajor artesanal glaseado, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-impalpables', 'alfajores', 'Chok', 'Alfajor Chok Azúcar Impalpable', 'assets/catalog-pub/chok-impalpables.png', 'Alfajor artesanal con azúcar impalpable, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-maicena', 'alfajores', 'Chok', 'Alfajor Chok Maicena', 'assets/catalog-pub/chok-maicena.png', 'Alfajor artesanal de maicena, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-mixtos', 'alfajores', 'Chok', 'Alfajor Chok Mixto', 'assets/catalog-pub/chok-mixtos.png', 'Alfajor artesanal surtido, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('ch-conitos', 'alfajores', 'Chok', 'Alfajor Chok Conitos', 'assets/catalog-pub/chok-conitos.png', 'Alfajor artesanal con conitos, pote de ~200 g.', '["Artesanal","~200 g"]', 3800, null),
('altc-alfajor', 'alfajores', 'Altas Cumbres', 'Alfajor Cordobés x12', 'assets/catalog-pub/altascumbres-variedades.png', 'Caja de 12 alfajores cordobeses, elaboración artesanal. Elegí el sabor.', '["x12","Artesanal"]', 19500, '["Higo-Pera","Dulce de leche","Membrillo-Durazno"]'),

-- ---- Miel Pampa ----
('pm-solida', 'miel', 'Pampa', 'Miel Pura Sólida', 'assets/catalog-pub/pampa-miel-solida.png', 'Miel pura de pradera, cristalizada y untable. Elegí el tamaño. Se entrega por 6 unidades.', '["100% natural","x6"]', null, '[{"name":"¼ kg","price":21100},{"name":"½ kg","price":30800},{"name":"1 kg","price":49500}]'),
('pm-liquida', 'miel', 'Pampa', 'Miel Pura Líquida', 'assets/catalog-pub/pampa-miel-liquida.png', 'Miel pura de pradera, fluida y clara. Elegí el tamaño. Se entrega por 6 unidades.', '["100% natural","x6"]', null, '[{"name":"¼ kg","price":21100},{"name":"½ kg","price":30800},{"name":"1 kg","price":49500}]'),
('pm-panal', 'miel', 'Pampa', 'Miel en Panal', 'assets/catalog-pub/pampa-miel-panal.png', 'Panal natural en pote, miel pura de pradera.', '["100% natural"]', 4750, null)

on conflict (id) do update set
  cat = excluded.cat,
  brand = excluded.brand,
  name = excluded.name,
  img = excluded.img,
  description = excluded.description,
  tags = excluded.tags,
  price = excluded.price,
  variants = excluded.variants;

-- Verificación rápida (debería dar 73 filas):
-- select count(*) from products;
