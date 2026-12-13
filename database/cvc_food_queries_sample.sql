-- ตัวอย่างคำสั่ง SQL สำหรับใช้งานจริงในอนาคต
USE cvc_food_ordering;
-- 1) ร้านที่อนุมัติแล้วพร้อมเมนูที่พร้อมขาย
SELECT s.shop_name,s.stall_number,m.menu_name,m.base_price FROM shops s JOIN menus m ON m.shop_id=s.shop_id WHERE s.approval_status='approved' AND s.is_open=1 AND m.is_available=1 ORDER BY s.shop_id,m.menu_id;
-- 2) บันทึกคำสั่งซื้อแบบ Transaction
START TRANSACTION;
INSERT INTO orders(order_code,user_id,customer_name,customer_info,shop_id,pickup_time,payment_method,total_amount) VALUES('CVC-1002',1,'สมชาย','ปวช. 3/5',1,'พักเที่ยงรอบ 12:00 น.','cash',50);
INSERT INTO order_items(order_id,menu_id,portion_size,toppings,special_note,quantity,unit_price,subtotal) VALUES(LAST_INSERT_ID(),1,'ธรรมดา','ไข่ดาว','เผ็ดน้อย',1,50,50);
COMMIT;
-- 3) อัปเดตสถานะคิว
UPDATE orders SET order_status='cooking' WHERE order_code='CVC-1002';
UPDATE orders SET order_status='cancelled',cancel_reason='วัตถุดิบ/เมนูหมดชั่วคราว' WHERE order_code='CVC-1002';
-- 4) อนุมัติร้านค้า
UPDATE shops SET approval_status='approved',approved_at=NOW() WHERE shop_id=5;
-- 5) สรุปยอดขายรายร้านและวิธีชำระเงิน
SELECT s.shop_name,o.payment_method,COUNT(*) AS orders_count,SUM(o.total_amount) AS sales FROM orders o JOIN shops s ON s.shop_id=o.shop_id WHERE o.order_status='done' GROUP BY s.shop_name,o.payment_method;
