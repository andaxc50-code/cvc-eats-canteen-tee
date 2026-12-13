/* admin.js — สมัครร้านใหม่และผู้ดูแลระบบ (CVC EATS วิทยาลัยอาชีวศึกษาชุมพร) */
/* ===== สมัครเปิดร้านใหม่ ===== */
/* ฟอร์มสมัครเปิดร้านใหม่ (เฉพาะแม่ครัวที่ได้รับอนุญาต) */
function openReg(){openM(`<div class="font-bold text-lg mb-2">สมัครเปิดร้านค้าใหม่</div><div class="bg-yellow-100 text-yellow-800 rounded-xl p-2 text-sm mb-2">เฉพาะแม่ครัว/ผู้ประกอบการที่ได้รับอนุญาตในโรงอาหารวิทยาลัยอาชีวศึกษาชุมพรเท่านั้น ห้ามนักเรียน-นักศึกษาสมัครเล่นหรือสร้างข้อมูลเท็จ</div>
 <div class="space-y-2"><input id="rn" class="inp" placeholder="ชื่อร้านค้า"><input id="rs" class="inp" placeholder="หมายเลขล็อก เช่น ล็อก 6"><select id="rc" class="inp">${CATS.map(c=>`<option>${c}</option>`).join('')}</select><input id="ro" class="inp" placeholder="ชื่อ-สกุล แม่ครัว / ผู้ประกอบการ"><input id="rp" class="inp" inputmode="numeric" placeholder="เบอร์โทรศัพท์ (9-10 หลัก)"><input id="rk" class="inp" inputmode="numeric" maxlength="4" placeholder="PIN 4 หลัก"><input id="rv" class="inp" placeholder="Vendor Code จากเจ้าหน้าที่ (ทดสอบ: CVC-SHOP2569)"></div><button class="btn g w-full py-3 mt-3" onclick="submitReg()">ส่งคำขอสมัคร</button>`)}
/* ตรวจข้อมูลสมัครร้าน: Cooldown 15 วินาที ช่องว่าง คำหยาบ Vendor Code เบอร์โทร PIN ชื่อร้านและล็อกซ้ำ แล้วบันทึกเป็น pending */
function submitReg(){
 const st=ld('settings',{});if(Date.now()-st.lastReg<COOLDOWN_MS)return toast('กรุณารอ 15 วินาทีก่อนส่งคำขออีกครั้ง');
 const v=id=>$(id).value.trim(),d={name:v('rn'),stall:v('rs'),cat:v('rc'),owner:v('ro'),phone:v('rp'),pin:v('rk')};
 if(Object.values(d).some(x=>!x)||!v('rv'))return toast('กรุณากรอกข้อมูลให้ครบทุกช่อง');
 if(bad(d.name+d.owner+d.stall))return toast('พบคำไม่เหมาะสม ไม่สามารถบันทึกได้');
 if(v('rv')!==VENDOR_CODE)return toast('Vendor Code ไม่ถูกต้อง ปฏิเสธการสมัคร');
 if(!/^\d{9,10}$/.test(d.phone))return toast('เบอร์โทรต้องเป็นตัวเลข 9-10 หลัก');
 if(!/^\d{4}$/.test(d.pin))return toast('PIN ต้องเป็นตัวเลข 4 หลัก');
 const all=[...ld('shops',[]),...ld('pending',[])];
 if(all.some(s=>s.name===d.name))return toast('ชื่อร้านนี้ถูกใช้แล้ว');
 if(all.some(s=>s.stall.replace(/\s/g,'')===d.stall.replace(/\s/g,'')))return toast('หมายเลขล็อกนี้ถูกใช้แล้ว');
 const p=ld('pending',[]);p.push({id:Date.now(),...d,wait:'10 นาที',rating:4.5,open:true,ts:Date.now()});sv('pending',p);st.lastReg=Date.now();sv('settings',st);closeM();render();toast('ส่งคำขอแล้ว รอเจ้าหน้าที่อนุมัติ')}
/* ===== ผู้ดูแลระบบ (ต้องกรอกรหัส) ===== */
/* หน้าผู้ดูแลระบบ: ต้องกรอกรหัสก่อน แล้วอนุมัติหรือปฏิเสธคำขอเปิดร้าน */
function vAdmin(){
 if(!adminOK)return `<div class="bg-white rounded-2xl p-5 text-center shadow-sm"><div class="font-bold mb-2">เฉพาะเจ้าหน้าที่โรงอาหาร / ผู้ดูแลระบบ</div><input id="ap" type="password" class="inp !w-64 text-center" placeholder="รหัสผ่านผู้ดูแลระบบ"><div><button class="btn g mt-3" onclick="if($('ap').value===ADMIN_CODE){adminOK=true;render()}else toast('รหัสไม่ถูกต้อง')">เข้าสู่ระบบ</button> <button class="btn bg-gray-100 mt-3" onclick="$('ap').value=ADMIN_CODE">กรอกรหัสทดสอบอัตโนมัติ</button></div></div>`;
 const p=ld('pending',[]);
 return `<button class="btn bg-gray-100 mb-3" onclick="adminOK=false;render()">ออกจากระบบ Admin</button>`+(p.length?p.map(s=>`<div class="bg-white rounded-2xl p-3 mb-3 shadow-sm"><b>${esc(s.name)}</b> (${esc(s.stall)})<div class="text-sm text-gray-600">หมวด: ${esc(s.cat)} • ผู้ประกอบการ: ${esc(s.owner)} • โทร ${esc(s.phone)} • PIN ${esc(s.pin)}</div><div class="flex gap-2 mt-2"><button class="btn g" onclick="approve(${s.id})">อนุมัติเปิดร้าน</button><button class="btn bg-red-500 text-white" onclick="reject(${s.id})">ปฏิเสธ / ลบคำขอสมัครเล่น</button></div></div>`).join(''):'<div class="text-center text-gray-500 py-10">ไม่มีคำขอที่รออนุมัติ</div>');
}
/* อนุมัติร้าน: ย้ายจาก pending ไปรายชื่อร้านหลัก พร้อมสร้างเมนูเริ่มต้น */
function approve(id){const p=ld('pending',[]),s=p.find(x=>x.id===id);const shops=ld('shops',[]);shops.push({...s,id:Date.now()});const sid=shops[shops.length-1].id,m=ld('menus',[]);m.push({id:Date.now()+1,shopId:sid,name:'เมนูแนะนำของร้าน',desc:'เจ้าของร้านแก้ไขได้ในหน้าร้านค้า',price:40,avail:true});sv('shops',shops);sv('menus',m);sv('pending',p.filter(x=>x.id!==id));beep();render();toast('อนุมัติร้านแล้ว แสดงบนหน้าสั่งอาหารทันที')}
/* ปฏิเสธและลบคำขอสมัครออกจากระบบ */
function reject(id){sv('pending',ld('pending',[]).filter(x=>x.id!==id));render();toast('ลบคำขอแล้ว')}
