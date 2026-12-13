/* config.js — ค่าคงที่ระบบ รหัสยืนยัน และคำที่บล็อก (CVC EATS วิทยาลัยอาชีวศึกษาชุมพร) */
const ADMIN_CODE="CVC-ADMIN2569"; // รหัสเจ้าหน้าที่/ผู้ดูแลระบบ
const VENDOR_CODE="CVC-SHOP2569"; // รหัสยืนยันผู้ประกอบการ
const COOLDOWN_MS=15000; // หน่วงเวลาหลังส่งคำขอสมัครร้าน
const K={shops:'cvc_shops',menus:'cvc_menus',orders:'cvc_orders',cart:'cvc_cart',pending:'cvc_pending_shops',settings:'cvc_settings',users:'cvc_users',session:'cvc_session'};
const CATS=['อาหารตามสั่ง','ก๋วยเตี๋ยว','ข้าวราดแกง','เครื่องดื่มและของทานเล่น'];
const ST={pending:'รอยืนยัน',cooking:'กำลังปรุง',ready:'พร้อมรับอาหาร',done:'เสร็จสิ้น'};
const STEPS=['pending','cooking','ready','done'];
const BAD=['ควย','เหี้ย','สัส','เย็ด','ไอ้สัตว์','fuck','shit','bitch'];
const THEME={primary:"#0284C7",sky:"#0EA5E9",cyan:"#38BDF8",deep:"#0369A1",navy:"#082F49",soft:"#E0F2FE",surface:"#F0F9FF"}; // สีธีมสีฟ้า
const DEPTS=["นักศึกษา ปวช. 3/5 แผนกเทคโนโลยีธุรกิจดิจิทัล","นักศึกษา ปวช. 1-3 (แผนกอื่นๆ)","นักศึกษา ปวส. 1-2","บุคลากร / ครู-อาจารย์ วิทยาลัยอาชีวศึกษาชุมพร"];
const PICKUPS=["รับทันที (ตามคิวหน้าร้าน)","พักเที่ยงรอบ 11:30 น.","พักเที่ยงรอบ 11:45 น.","พักเที่ยงรอบ 12:00 น.","พักเที่ยงรอบ 12:30 น."];
const WAITS=["5 นาที","5-10 นาที","10-15 นาที","15-20 นาที","คิวแน่น ~25 นาที"];
const REASONS=["วัตถุดิบ/เมนูหมดชั่วคราว","คิวเต็ม/ปิดรับชั่วคราว","ผู้สั่งขอยกเลิก"];
const SEED_USERS=[{code:"67219100199",name:"นักศึกษาทดสอบ",info:DEPTS[0],pass:"123456",role:"student"},{code:"T0001",name:"ครูทดสอบ",info:DEPTS[3],pass:"123456",role:"staff"}];
const SYNC_KEYS=["shops","menus","orders","pending"]; // node ที่ซิงก์ผ่าน Firebase แยกกัน
