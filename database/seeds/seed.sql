-- Insert Categories
INSERT INTO categories (name) VALUES 
('Beverages'),
('Snacks'),
('Dairy'),
('Grains'),
('Canned Foods'),
('Condiments');

-- Insert Sample Products
-- Note: Nutrients are per 100g/100ml
-- Score calculation is approximate for seed data, will be calculated by engine in app

-- 1. Coca Cola (Bad)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '5449000000996', 
    'Coca-Cola Original', 
    'Coca-Cola', 
    1, 
    'https://images.openfoodfacts.org/images/products/544/900/000/0996/front_en.586.400.jpg',
    '{"calories": 42, "fat": 0, "sat_fat": 0, "sugar": 10.6, "salt": 0, "proteins": 0}',
    '["E150d", "E338"]',
    15,
    'red',
    '[]',
    '["High sugar", "Additives"]'
);

-- 2. Mineral Water (Excellent)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '3068320110043', 
    'Evian Mineral Water', 
    'Evian', 
    1, 
    'https://images.openfoodfacts.org/images/products/306/832/011/0043/front_en.188.400.jpg',
    '{"calories": 0, "fat": 0, "sat_fat": 0, "sugar": 0, "salt": 0, "proteins": 0}',
    '[]',
    100,
    'green',
    '["No calories", "No sugar", "No additives"]',
    '[]'
);

-- 3. Greek Yogurt (Good)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '3033490004743', 
    'Greek Yogurt Plain', 
    'Danone', 
    3, 
    'https://images.openfoodfacts.org/images/products/303/349/000/4743/front_fr.4.400.jpg',
    '{"calories": 59, "fat": 0, "sat_fat": 0, "sugar": 3.2, "salt": 0.1, "proteins": 10}',
    '[]',
    90,
    'green',
    '["High protein", "Low calorie", "No additives"]',
    '[]'
);

-- 4. Nutella (Bad)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '3017620422003', 
    'Nutella Hazelnut Spread', 
    'Ferrero', 
    2, 
    'https://images.openfoodfacts.org/images/products/301/762/042/2003/front_fr.348.400.jpg',
    '{"calories": 539, "fat": 30.9, "sat_fat": 10.6, "sugar": 56.3, "salt": 0.1, "proteins": 6.3}',
    '["E322"]',
    25,
    'red',
    '[]',
    '["High sugar", "High saturated fat", "High calorie"]'
);

-- 5. Oats (Excellent)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '5000108842408', 
    'Rolled Oats', 
    'Quaker', 
    4, 
    'https://images.openfoodfacts.org/images/products/500/010/884/2408/front_en.13.400.jpg',
    '{"calories": 374, "fat": 8, "sat_fat": 1.5, "sugar": 1, "salt": 0, "proteins": 11}',
    '[]',
    95,
    'green',
    '["High fiber", "High protein", "No additives"]',
    '[]'
);

-- 6. Orange Juice (Mediocre)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '3124480183973', 
    'Orange Juice 100%', 
    'Tropicana', 
    1, 
    'https://images.openfoodfacts.org/images/products/312/448/018/3973/front_fr.45.400.jpg',
    '{"calories": 45, "fat": 0, "sat_fat": 0, "sugar": 9, "salt": 0, "proteins": 0.7}',
    '[]',
    60,
    'orange',
    '["Fruit content"]',
    '["High sugar"]'
);

-- 7. Potato Chips (Bad)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '3006930001770', 
    'Lays Salted Chips', 
    'Lays', 
    2, 
    'https://images.openfoodfacts.org/images/products/300/693/000/1770/front_fr.4.400.jpg',
    '{"calories": 535, "fat": 33, "sat_fat": 2.8, "sugar": 0.5, "salt": 1.4, "proteins": 6.2}',
    '[]',
    35,
    'red',
    '[]',
    '["High fat", "High salt", "High calorie"]'
);

-- 8. Almonds (Good)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '8480000340331', 
    'Raw Almonds', 
    'Hacendado', 
    2, 
    'https://images.openfoodfacts.org/images/products/848/000/034/0331/front_es.3.400.jpg',
    '{"calories": 600, "fat": 50, "sat_fat": 3.8, "sugar": 4, "salt": 0, "proteins": 21}',
    '[]',
    85,
    'green',
    '["High protein", "Healthy fats", "No additives"]',
    '["High calorie"]'
);

-- 9. Tomato Sauce (Good)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '8000010000055', 
    'Tomato Puree', 
    'Mutti', 
    5, 
    'https://images.openfoodfacts.org/images/products/800/001/000/0055/front_en.13.400.jpg',
    '{"calories": 36, "fat": 0.2, "sat_fat": 0, "sugar": 4.5, "salt": 0.5, "proteins": 1.6}',
    '[]',
    90,
    'green',
    '["Low calorie", "Low fat", "No additives"]',
    '[]'
);

-- 10. Ketchup (Mediocre)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '0057000000023', 
    'Tomato Ketchup', 
    'Heinz', 
    6, 
    'https://images.openfoodfacts.org/images/products/005/700/000/0023/front_en.3.400.jpg',
    '{"calories": 102, "fat": 0.1, "sat_fat": 0, "sugar": 22.8, "salt": 1.8, "proteins": 1.2}',
    '[]',
    45,
    'orange',
    '[]',
    '["High sugar", "High salt"]'
);

-- 11. Dark Chocolate 85% (Good)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '7610400010013', 
    'Dark Chocolate 85%', 
    'Lindt', 
    2, 
    'https://images.openfoodfacts.org/images/products/761/040/001/0013/front_fr.4.400.jpg',
    '{"calories": 584, "fat": 46, "sat_fat": 28, "sugar": 14, "salt": 0.03, "proteins": 12.5}',
    '[]',
    65,
    'orange',
    '["Low sugar", "High fiber"]',
    '["High saturated fat", "High calorie"]'
);

-- 12. Milk Chocolate (Bad)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '7622210202020', 
    'Milka Alpine Milk', 
    'Milka', 
    2, 
    'https://images.openfoodfacts.org/images/products/762/221/020/2020/front_fr.4.400.jpg',
    '{"calories": 530, "fat": 29, "sat_fat": 17, "sugar": 59, "salt": 0.3, "proteins": 6.3}',
    '["E322"]',
    30,
    'red',
    '[]',
    '["High sugar", "High saturated fat", "Additives"]'
);

-- 13. Green Tea (Excellent)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '8722700010013', 
    'Pure Green Tea', 
    'Lipton', 
    1, 
    'https://images.openfoodfacts.org/images/products/872/270/001/0013/front_en.4.400.jpg',
    '{"calories": 0, "fat": 0, "sat_fat": 0, "sugar": 0, "salt": 0, "proteins": 0}',
    '[]',
    100,
    'green',
    '["No calories", "No additives", "Antioxidants"]',
    '[]'
);

-- 14. Energy Drink (Bad)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '9002490100070', 
    'Red Bull', 
    'Red Bull', 
    1, 
    'https://images.openfoodfacts.org/images/products/900/249/010/0070/front_en.4.400.jpg',
    '{"calories": 46, "fat": 0, "sat_fat": 0, "sugar": 11, "salt": 0.1, "proteins": 0}',
    '["E150a", "E330", "E331"]',
    10,
    'red',
    '[]',
    '["High sugar", "Additives"]'
);

-- 15. Whole Wheat Bread (Good)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '5000169106098', 
    'Wholemeal Bread', 
    'Hovis', 
    4, 
    'https://images.openfoodfacts.org/images/products/500/016/910/6098/front_en.4.400.jpg',
    '{"calories": 232, "fat": 2.1, "sat_fat": 0.4, "sugar": 3.4, "salt": 0.9, "proteins": 10.4}',
    '["E472e"]',
    82,
    'green',
    '["High fiber", "High protein"]',
    '["Additives"]'
);

-- 16. White Bread (Mediocre)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '5000169106081', 
    'Soft White Bread', 
    'Hovis', 
    4, 
    'https://images.openfoodfacts.org/images/products/500/016/910/6081/front_en.4.400.jpg',
    '{"calories": 239, "fat": 1.6, "sat_fat": 0.3, "sugar": 3.2, "salt": 1, "proteins": 8.5}',
    '["E472e", "E282"]',
    55,
    'orange',
    '[]',
    '["Low fiber", "Additives"]'
);

-- 17. Apple (Excellent)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '3276559825547', 
    'Golden Delicious Apples', 
    'Generic', 
    2, 
    'https://images.openfoodfacts.org/images/products/327/655/982/5547/front_fr.4.400.jpg',
    '{"calories": 52, "fat": 0.2, "sat_fat": 0, "sugar": 10, "salt": 0, "proteins": 0.3}',
    '[]',
    100,
    'green',
    '["Natural product", "No additives", "High fiber"]',
    '[]'
);

-- 18. Mayonnaise (Bad)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '8712100325953', 
    'Real Mayonnaise', 
    'Hellmanns', 
    6, 
    'https://images.openfoodfacts.org/images/products/871/210/032/5953/front_en.4.400.jpg',
    '{"calories": 721, "fat": 79, "sat_fat": 6.2, "sugar": 1.3, "salt": 1.5, "proteins": 1.1}',
    '["E385"]',
    20,
    'red',
    '[]',
    '["High fat", "High calorie", "Additives"]'
);

-- 19. Soy Sauce (Mediocre)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '8715035110106', 
    'Soy Sauce', 
    'Kikkoman', 
    6, 
    'https://images.openfoodfacts.org/images/products/871/503/511/0106/front_en.4.400.jpg',
    '{"calories": 77, "fat": 0, "sat_fat": 0, "sugar": 0.6, "salt": 16.9, "proteins": 10}',
    '[]',
    50,
    'orange',
    '["High protein"]',
    '["Very high salt"]'
);

-- 20. Chickpeas (Excellent)
INSERT INTO products (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
VALUES (
    '8002366000049', 
    'Canned Chickpeas', 
    'Cirio', 
    5, 
    'https://images.openfoodfacts.org/images/products/800/236/600/0049/front_en.4.400.jpg',
    '{"calories": 115, "fat": 2.1, "sat_fat": 0.3, "sugar": 0.5, "salt": 0.6, "proteins": 6.5}',
    '[]',
    95,
    'green',
    '["High fiber", "High protein", "No additives"]',
    '[]'
);
