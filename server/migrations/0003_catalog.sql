-- Catalog: parent products, child SKUs (variants), colours and images.
-- Seeded from the storefront's original hardcoded catalog; INSERT OR IGNORE keeps it re-runnable.
CREATE TABLE IF NOT EXISTS colors(
  name TEXT PRIMARY KEY,
  hex TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  preview TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS products(
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  highlights TEXT NOT NULL DEFAULT '[]',
  features TEXT NOT NULL DEFAULT '[]',
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS variants(
  sku TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size TEXT NOT NULL,
  color TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  price_cents INTEGER NOT NULL CHECK (price_cents > 0),
  stock INTEGER CHECK (stock IS NULL OR stock >= 0),
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (product_id, size, color)
);
CREATE TABLE IF NOT EXISTS product_images(
  id INTEGER PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt TEXT NOT NULL DEFAULT '',
  color TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS variants_product ON variants(product_id, sort_order);
CREATE INDEX IF NOT EXISTS product_images_product ON product_images(product_id, sort_order);
INSERT OR IGNORE INTO colors(name,hex,description,preview,sort_order) VALUES('Ivory','#EEE3D3','A warm, timeless neutral that complements any bedroom aesthetic.','/images/econest-bedding-ivory.jpg',0);
INSERT OR IGNORE INTO colors(name,hex,description,preview,sort_order) VALUES('White','#FCFBF8','Crisp, classic, and endlessly elegant. The hallmark of luxury hospitality.','/images/econest-sheet-set-white.jpg',10);
INSERT OR IGNORE INTO colors(name,hex,description,preview,sort_order) VALUES('Sage','#A1AA94','A gentle green inspired by nature''s quiet moments.','/images/econest-bedding-sage.jpg',20);
INSERT OR IGNORE INTO colors(name,hex,description,preview,sort_order) VALUES('Light Gray','#C5C6C8','A refined neutral that brings calm balance to contemporary bedrooms.','/images/econest-bedding-light-gray.jpg',30);
INSERT OR IGNORE INTO colors(name,hex,description,preview,sort_order) VALUES('Light Blue','#B3C5D0','A powder-soft blue that reflects quiet mornings and resort-like calm.','/images/econest-bedding-light-blue.jpg',40);
INSERT OR IGNORE INTO products(id,name,tagline,description,highlights,features,active,sort_order,updated_at) VALUES('sheet-set','1000 Thread Count Egyptian Cotton Sheet Set','The Foundation of Luxurious Sleep','A complete 1000 Thread Count Egyptian cotton sleep foundation with a smooth sateen weave, breathable touch, and the polished finish of luxury hotel bedding.','["100% Egyptian Cotton","1000 Thread Count","Cooling Sateen Weave"]','["100% premium Egyptian cotton","1000 thread count for a dense, smooth hand feel","Cooling sateen weave with subtle luster","Deep pockets designed for mattresses up to 16 inches","Includes flat sheet, fitted sheet, and two pillowcases"]',1,0,0);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-SS-QUE-SAG','sheet-set','Queen','Sage','6-piece set with top sheet, deep-pocket fitted sheet, and queen pillowcases',8999,NULL,1,0);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-SS-FUL-IVO','sheet-set','Full','Ivory','6-piece deep-pocket sheet set, designed to fit up to 16-inch mattresses',8499,NULL,1,10);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-SS-TXL-IVO','sheet-set','Twin XL','Ivory','4-piece dorm-ready set with top sheet, fitted sheet, and two pillowcases',6399,NULL,1,20);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-SS-SKG-LGY','sheet-set','Split King','Light Gray','7-piece adjustable-bed set with two fitted sheets and 16-inch deep pockets',10999,NULL,1,30);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-SS-SKG-LBL','sheet-set','Split King','Light Blue','7-piece adjustable-bed set with two fitted sheets and 16-inch deep pockets',10999,NULL,1,40);
INSERT INTO product_images(product_id,url,alt,color,sort_order) SELECT 'sheet-set','/images/econest-sheet-set-white.jpg','1000 Thread Count Egyptian Cotton Sheet Set',NULL,0 WHERE NOT EXISTS (SELECT 1 FROM product_images WHERE product_id='sheet-set');
INSERT OR IGNORE INTO products(id,name,tagline,description,highlights,features,active,sort_order,updated_at) VALUES('fitted-sheet','Egyptian Cotton Fitted Sheet','Perfectly Tailored Fit','A 100% Egyptian Cotton fitted sheet designed with a 16-inch deep pocket, all-around elastic, and a cooling sateen finish for a smooth, secure hotel-quality fit.','["16-inch Deep Pocket","All-around Elastic","Soft Cooling Comfort"]','["100% premium Egyptian cotton","1000 thread count for soft, durable comfort","All-around elastic for secure fit","16-inch deep pocket design","Cooling sateen weave finish"]',1,10,0);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-FS-QUE-WHT','fitted-sheet','Queen','White','1000 thread count fitted sheet with a 16-inch deep pocket',4699,NULL,1,0);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-FS-FUL-IVO','fitted-sheet','Full','Ivory','1000 thread count fitted sheet, 54 × 75 inches with a 16-inch deep pocket',4499,NULL,1,10);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-FS-TXL-WHT','fitted-sheet','Twin XL','White','800 thread count fitted sheet with cooling sateen weave and 16-inch deep pocket',2849,NULL,1,20);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-FS-KNG-SAG','fitted-sheet','King','Sage','800 thread count fitted sheet, 78 x 80 inches with a 16-inch deep pocket',3999,NULL,1,30);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-FS-KNG-LGY','fitted-sheet','King','Light Gray','800 thread count fitted sheet with a 16-inch deep pocket',3349,NULL,1,50);
INSERT INTO product_images(product_id,url,alt,color,sort_order) SELECT 'fitted-sheet','/images/econest-fitted-sheet-white.jpg','Egyptian Cotton Fitted Sheet',NULL,0 WHERE NOT EXISTS (SELECT 1 FROM product_images WHERE product_id='fitted-sheet');
INSERT OR IGNORE INTO products(id,name,tagline,description,highlights,features,active,sort_order,updated_at) VALUES('pillowcase-set','Egyptian Cotton Pillowcase Set','Rest Your Head on Luxury','A refined finishing layer for the bed, woven from the same 1000 Thread Count Egyptian cotton for a soft, breathable surface and a clean hotel-inspired finish.','["1000 Thread Count","Envelope Closure","Breathable Finish"]','["100% premium Egyptian cotton","1000 thread count for a smooth surface","Envelope closure for a clean look","Available in Standard / Queen and King sizes","Pair with any Econest sheet set or fitted sheet"]',1,20,0);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-PC-STQ-WHT','pillowcase-set','Standard / Queen','White','Two Egyptian cotton pillowcases with a breathable sateen finish',2799,NULL,1,0);
INSERT OR IGNORE INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES('ECO-PC-KNG-WHT','pillowcase-set','King','White','Two Egyptian cotton pillowcases with a breathable sateen finish',2999,NULL,1,10);
INSERT INTO product_images(product_id,url,alt,color,sort_order) SELECT 'pillowcase-set','/images/econest-pillowcases-white.jpg','Egyptian Cotton Pillowcase Set',NULL,0 WHERE NOT EXISTS (SELECT 1 FROM product_images WHERE product_id='pillowcase-set');
