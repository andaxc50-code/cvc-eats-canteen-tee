CREATE DATABASE IF NOT EXISTS cvc_food_ordering CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cvc_food_ordering;
CREATE TABLE users(user_id INT AUTO_INCREMENT PRIMARY KEY,student_or_staff_code VARCHAR(20) UNIQUE,full_name VARCHAR(100) NOT NULL,department_class VARCHAR(120),password_hash VARCHAR(255) NOT NULL DEFAULT '',role ENUM('student','staff','merchant','admin') DEFAULT 'student',created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE shops(shop_id INT AUTO_INCREMENT PRIMARY KEY,shop_name VARCHAR(100) NOT NULL UNIQUE,stall_number VARCHAR(20) NOT NULL UNIQUE,category VARCHAR(60),owner_name VARCHAR(100),phone VARCHAR(10),merchant_pin CHAR(4),est_wait_minutes VARCHAR(40),approval_status ENUM('pending','approved','rejected') DEFAULT 'pending',is_open TINYINT(1) DEFAULT 1,approved_at DATETIME NULL,created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE menus(menu_id INT AUTO_INCREMENT PRIMARY KEY,shop_id INT NOT NULL,menu_name VARCHAR(120) NOT NULL,description VARCHAR(255),base_price DECIMAL(8,2) NOT NULL,is_available TINYINT(1) DEFAULT 1,FOREIGN KEY(shop_id) REFERENCES shops(shop_id) ON DELETE CASCADE);
CREATE TABLE orders(order_id INT AUTO_INCREMENT PRIMARY KEY,order_code VARCHAR(12) NOT NULL UNIQUE,user_id INT NULL,customer_name VARCHAR(100) NOT NULL,customer_info VARCHAR(150),shop_id INT NOT NULL,pickup_time VARCHAR(40),payment_method ENUM('cash','qr') DEFAULT 'cash',order_status ENUM('pending','cooking','ready','done','cancelled') DEFAULT 'pending',cancel_reason VARCHAR(150),total_amount DECIMAL(8,2),created_at DATETIME DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id) REFERENCES users(user_id),FOREIGN KEY(shop_id) REFERENCES shops(shop_id));
CREATE TABLE order_items(item_id INT AUTO_INCREMENT PRIMARY KEY,order_id INT NOT NULL,menu_id INT NOT NULL,portion_size VARCHAR(20),toppings VARCHAR(200),special_note VARCHAR(200),quantity INT NOT NULL,unit_price DECIMAL(8,2),subtotal DECIMAL(8,2),FOREIGN KEY(order_id) REFERENCES orders(order_id) ON DELETE CASCADE,FOREIGN KEY(menu_id) REFERENCES menus(menu_id));
INSERT INTO users(student_or_staff_code,full_name,department_class,role) VALUES('66001','สมชาย (ตัวอย่าง)','ปวช. 3/5 เทคโนโลยีธุรกิจดิจิทัล','student'),('T001','ครูตัวอย่าง','บุคลากร','staff');
INSERT INTO shops(shop_name,stall_number,category,owner_name,phone,merchant_pin,est_wait_minutes,approval_status,is_open,approved_at) VALUES
('ป้าต้อย อาหารตามสั่ง','ล็อก 1','อาหารตามสั่ง','ป้าต้อย','0811111111','1111','10-15','approved',1,NOW()),
('ก๋วยเตี๋ยวเรือปักษ์ใต้','ล็อก 2','ก๋วยเตี๋ยว','ลุงชัย','0822222222','2222','5-10','approved',1,NOW()),
('ครัวปักษ์ใต้ ข้าวราดแกง','ล็อก 3','ข้าวราดแกง','ป้าน้อย','0833333333','3333','5','approved',1,NOW()),
('คาเฟ่อาชีวะ & ของทานเล่น','ล็อก 4','เครื่องดื่มและของทานเล่น','พี่แอน','0844444444','4444','5-10','approved',1,NOW()),
('ส้มตำแซ่บ ยายมะลิ','ล็อก 5','อาหารตามสั่ง','ยายมะลิ ใจดี','0855555555','5555','10','pending',1,NULL);
INSERT INTO menus(shop_id,menu_name,description,base_price) VALUES
(1,'ข้าวกะเพราหมูสับ','เมนูแนะนำ',40),(1,'ข้าวผัดกุ้งสด','เมนูแนะนำ',50),(1,'ข้าวไข่เจียวหมูสับ','เมนูแนะนำ',35),(1,'คะน้าหมูกรอบราดข้าว','เมนูแนะนำ',50),(1,'ข้าวหมูกระเทียมพริกไทย','เมนูแนะนำ',45),
(2,'ก๋วยเตี๋ยวเรือหมูน้ำตก','เมนูแนะนำ',40),(2,'บะหมี่ต้มยำน้ำข้น','เมนูแนะนำ',45),(2,'เกาเหลาหมูตุ๋น + ข้าวเปล่า','เมนูแนะนำ',50),(2,'ก๋วยเตี๋ยวเย็นตาโฟ','เมนูแนะนำ',45),
(3,'ข้าวราดแกงเขียวหวานไก่ + ไข่พะโล้','เมนูแนะนำ',40),(3,'ข้าวราดคั่วกลิ้งหมูสับ + ผัดผักรวม','เมนูแนะนำ',40),(3,'ข้าวราดพะแนงหมู + กุนเชียงทอด','เมนูแนะนำ',45),(3,'ข้าวราดผัดเผ็ดปลาดุกกรอบ','เมนูแนะนำ',40),
(4,'ชาไทยเย็น','เมนูแนะนำ',25),(4,'โกโก้เย็นเข้มข้น','เมนูแนะนำ',25),(4,'น้ำแดงมะนาวโซดา','เมนูแนะนำ',25),(4,'ลูกชิ้นปิ้งรวมชุดใหญ่','เมนูแนะนำ',30),(4,'เฟรนช์ฟรายส์ชีส','เมนูแนะนำ',35);
INSERT INTO orders(order_code,user_id,customer_name,customer_info,shop_id,pickup_time,payment_method,order_status,total_amount) VALUES('CVC-1001',1,'สมชาย (ตัวอย่าง)','ปวช. 3/5',1,'พักเที่ยงรอบ 11:45 น.','cash','pending',50);
INSERT INTO order_items(order_id,menu_id,portion_size,toppings,special_note,quantity,unit_price,subtotal) VALUES(1,1,'ธรรมดา','ไข่ดาว','เผ็ดน้อย',1,50,50);

CREATE INDEX idx_menus_shop ON menus(shop_id,is_available);
CREATE INDEX idx_orders_shop_status ON orders(shop_id,order_status);
CREATE INDEX idx_shops_status ON shops(approval_status);
