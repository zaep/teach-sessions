-- Lesson 1: a wide "one big table" of coffee-shop web orders, as you might inherit it.
-- 1,000 orders, no documentation. Your job: find out what one row means.
CREATE OR REPLACE TABLE orders_wide AS
WITH products(product_id, product_name, category, unit_price) AS (
    VALUES (1, 'Espresso beans', 'Coffee', 12.00), (2, 'Filter beans', 'Coffee', 11.00),
           (3, 'Decaf beans', 'Coffee', 13.00),    (4, 'Filter paper', 'Supplies', 4.00),
           (5, 'Descaler', 'Supplies', 7.00),      (6, 'Milk jug', 'Equipment', 18.00),
           (7, 'Hand grinder', 'Equipment', 65.00), (8, 'Mug', 'Equipment', 9.00)
),
orders AS (
    SELECT o AS order_id,
           DATE '2026-01-01' + CAST(o % 90 AS INTEGER) AS order_date,
           1 + o % 170 AS customer_id,
           1 + (o * 7) % 4 AS line_count,
           CASE WHEN o % 3 = 0 THEN 0.00 WHEN o % 3 = 1 THEN 4.90 ELSE 7.90 END AS delivery_fee
    FROM range(1, 1001) AS r(o)
),
lines AS (
    SELECT orders.*,
           l AS line_number,
           -- in every 10th order the second line repeats the first line's product
           1 + (order_id * 3 + CASE WHEN order_id % 10 = 0 AND l = 2 THEN 1 ELSE l END * 5) % 8 AS product_id,
           1 + (order_id + l) % 3 AS quantity
    FROM orders CROSS JOIN range(1, 5) AS r(l)
    WHERE l <= line_count
)
SELECT order_id, line_number, order_date, customer_id,
       product_id, product_name, category,
       quantity, CAST(quantity * unit_price AS DECIMAL(10, 2)) AS line_amount,
       CAST(delivery_fee AS DECIMAL(10, 2)) AS delivery_fee
FROM lines JOIN products USING (product_id)
ORDER BY order_id, line_number;
