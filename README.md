# CVC EATS — ระบบสั่งอาหารล่วงหน้า โรงอาหารวิทยาลัยอาชีวศึกษาชุมพร

โครงงาน ปวช. 3 แผนกเทคโนโลยีธุรกิจดิจิทัล ปีการศึกษา 2569 (11 พ.ค. 2569 – 11 ก.พ. 2570)

**วัตถุประสงค์:** (1) สร้างเว็บสั่งอาหารล่วงหน้าในวิทยาลัย (2) ลดเวลารอคิวและความแออัดช่วงพักเที่ยง ช่วยร้านค้าจัดการออเดอร์เป็นระบบ (3) รองรับการต่อยอดชำระเงินออนไลน์และแจ้งเตือนในอนาคต
**ขอบเขต:** สั่งล่วงหน้าและรับเองที่หน้าร้านเท่านั้น ไม่มีไรเดอร์ ไม่มี GPS ไม่มีที่อยู่จัดส่ง ค่าส่ง 0 บาท

## โครงสร้างไฟล์ (21 ไฟล์)
`index.html` · `README.md` · `css/` variables, login-gate, style, mobile-app, print-summary · `js/` config, validators, mock-data, firebase-sync, storage, audio, auth, cart, customer, merchant, admin, ui-helpers, app · `database/` cvc_food_ordering.sql, cvc_food_queries_sample.sql

## รหัสทดสอบ
| บทบาท | รหัส |
|---|---|
| นักศึกษา | 67219100199 / 123456 |
| บุคลากร | T0001 / 123456 |
| PIN ร้าน 1–4 | 1111 / 2222 / 3333 / 4444 |
| Admin | admin / CVC-ADMIN2569 |
| Vendor Code สมัครร้าน | CVC-SHOP2569 |

## เปิดใช้งานใน VS Code
เปิดโฟลเดอร์ด้วย VS Code แล้วกด Go Live (Live Server)

## เปิดโหมดเรียลไทม์ข้ามเครื่อง (Firebase ฟรี)
1. เข้า console.firebase.google.com → Add project
2. Build → Realtime Database → Create database (เลือก test mode ระหว่างทดสอบ)
3. Project settings → Your apps → เพิ่ม Web app แล้วคัดลอก config
4. วางค่า `apiKey`, `authDomain`, `databaseURL`, `projectId` ใน `js/firebase-sync.js`
5. อัปโหลดใหม่ ป้ายด้านบนจะเป็น 🟢 Live Sync

> คำเตือน: test mode เปิดให้ทุกคนอ่าน/เขียนได้ ใช้เฉพาะสาธิต ถ้าใช้จริงต้องตั้ง Security Rules และเปลี่ยนไปใช้ระบบล็อกอินฝั่งเซิร์ฟเวอร์ ข้อมูลบัญชีผู้ใช้ในต้นแบบนี้เก็บเฉพาะในเบราว์เซอร์ของแต่ละเครื่อง

## อัปโหลด GitHub และเปิด GitHub Pages
```
git init
git add .
git commit -m "CVC EATS"
git branch -M main
git remote add origin https://github.com/USERNAME/cvc-eats-canteen.git
git push -u origin main
```
จากนั้น Settings → Pages → Deploy from a branch → `main` / `(root)` เปิดที่ `https://USERNAME.github.io/cvc-eats-canteen/`

## เชื่อม MySQL ในอนาคต
สร้าง API (PHP หรือ Node.js + Express + mysql2) ให้ฟังก์ชันใน `storage.js` เรียก `fetch('/api/...')` แทน localStorage โดยใช้สคริปต์ใน `database/` เป็นโครงสร้างและตัวอย่าง Query

## แก้ปัญหาเบื้องต้น
- หน้าขาว: กด F12 ดู Console และกด `รีเซ็ตข้อมูลเริ่มต้น`
- ไม่ซิงก์ข้ามเครื่อง: ตรวจ `databaseURL` และกฎ Realtime Database
- ไม่มีเสียง: กดหน้าเว็บ 1 ครั้งก่อน เบราว์เซอร์บล็อกเสียงอัตโนมัติ
