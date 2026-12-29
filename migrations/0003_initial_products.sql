-- Seed only. D1 is authoritative at runtime. Test parity with src/data/products.ts.
INSERT INTO products(product_id,name,description,category,kind,price,image,active,purchasable,display_order) VALUES
('PTK-001','Digital Product Selling Master Guide','20 eBooks + 30 bonuses','ebooks','main',19900,'blueprint/en-1-160.webp',1,1,1),
('PTK-002','60+ Digital Products Mega Bundle','Ready-to-sell products with Master Resell Rights (MRR).','templates','addon',29700,'extra-products.webp',1,1,2),
('PTK-003','PAN India Database Bundle','Business and consumer data for sales generation across India.','database','addon',29900,'extra-database.webp',1,0,3);
