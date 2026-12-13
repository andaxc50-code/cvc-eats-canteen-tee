/* cart.js — ตะกร้าสินค้า การคำนวณราคา และเช็กเอาต์ (CVC EATS) */
const cartTotal=()=>ld("cart",[]).reduce((a,i)=>a+i.qty*i.unit,0); // ยอดรวมตะกร้า (ค่าส่ง 0 บาท)
/* ===== ตะกร้าและการยืนยันสั่งซื้อ ===== */
/* ตะกร้าสินค้าและฟอร์มข้อมูลผู้สั่ง (ไม่มีที่อยู่จัดส่ง ค่าจัดส่ง 0 บาท รับที่หน้าร้านเท่านั้น) */
function openCart(){
 const c=ld('cart',[]),shops=apprShops(),sum=c.reduce((a,i)=>a+i.qty*i.unit,0);
 if(!c.length)return openM(`<div class="text-center py-8 text-gray-500">ตะกร้ายังว่าง เลือกเมนูจากร้านในโรงอาหารได้เลย</div><button class="btn g w-full" onclick="closeM()">ปิด</button>`);
 openM(`<div class="font-bold text-lg mb-2">ตะกร้าของฉัน</div>${c.map((i,x)=>`<div class="border-b py-2"><div class="text-xs text-gray-500">${esc(shops.find(s=>s.id===i.shopId)?.name||'')}</div><div class="font-medium">${esc(i.name)} • ${i.size}</div><div class="text-xs text-gray-500">${i.tops.length?'ท็อปปิ้ง: '+esc(i.tops.join(', ')):''} ${i.note?'หมายเหตุ: '+esc(i.note):''}</div>
 <div class="flex items-center gap-2 mt-1"><button class="btn bg-gray-100 !py-0" onclick="qty(${x},-1)">-</button>${i.qty}<button class="btn bg-gray-100 !py-0" onclick="qty(${x},1)">+</button><span class="ml-auto font-semibold">฿${i.qty*i.unit}</span><button class="text-red-500 text-sm" onclick="qty(${x},-99)">ลบ</button></div></div>`).join('')}
 <button class="text-sm text-red-500 mt-1" onclick="sv('cart',[]);closeM();render()">ล้างตะกร้า</button>
 <div class="mt-3 space-y-2"><input id="cn" class="inp" value="${esc(SESSION&&SESSION.role!=='guest'&&SESSION.name?SESSION.name:'')}" placeholder="ชื่อ-สกุล ผู้สั่งซื้อ (บังคับ)">
 <select id="ci" class="inp"><option>นักศึกษา ปวช. 3/5 แผนกเทคโนโลยีธุรกิจดิจิทัล</option><option>นักศึกษา ปวช. 1-3 (แผนกอื่นๆ)</option><option>นักศึกษา ปวส. 1-2</option><option>บุคลากร / ครู-อาจารย์ วิทยาลัยอาชีวศึกษาชุมพร</option></select>
 <select id="cp" class="inp"><option>รับทันที (ตามคิวหน้าร้าน)</option><option>พักเที่ยงรอบ 11:30 น.</option><option>พักเที่ยงรอบ 11:45 น.</option><option>พักเที่ยงรอบ 12:00 น.</option><option>พักเที่ยงรอบ 12:30 น.</option></select>
 <select id="cy" class="inp" onchange="$('qr').classList.toggle('hidden',this.value!=='qr')"><option value="cash">ชำระเงินสดหน้าร้าน (ตอนรับอาหาร)</option><option value="qr">สแกน QR พร้อมเพย์ / ชำระเงินออนไลน์ (รองรับการต่อยอดในอนาคต)</option></select>
 <div id="qr" class="hidden text-center border-2 border-dashed rounded-xl p-4 text-sm text-gray-500"><div class="text-5xl">▦</div>QR Code จำลอง — ยังไม่เชื่อมระบบชำระเงินจริง รองรับการต่อยอดในอนาคต</div></div>
 <div class="flex justify-between font-bold my-3"><span>ยอดรวม (ค่าจัดส่ง ฿0)</span><span>฿${sum}</span></div>
 <button class="btn g w-full py-3" onclick="checkout()">ยืนยันคำสั่งซื้อล่วงหน้า</button>`)}
function qty(x,d){const c=ld('cart',[]);c[x].qty+=d;if(c[x].qty<=0)c.splice(x,1);sv('cart',c);openCart();render()}
/* ยืนยันคำสั่งซื้อ: ตรวจชื่อ แยกออเดอร์ตามร้าน สร้างรหัส CVC-xxxx บันทึก ล้างตะกร้า แล้วเปิดหน้าติดตามสถานะ */
function checkout(){
 if(!once("checkout",1500))return; // กันกดซ้ำ
 if(!requireRole("c"))return; // ต้องล็อกอินนักศึกษา/บุคลากรก่อนสั่ง
 const name=$('cn').value.trim();if(!name)return toast('กรุณากรอกชื่อ-สกุล');if(bad(name))return toast('ชื่อมีคำไม่เหมาะสม');
 const c=ld('cart',[]),orders=ld('orders',[]),st=ld('settings',{});const by={};c.forEach(i=>(by[i.shopId]=by[i.shopId]||[]).push(i));
 for(const sid in by){st.orderSeq++;orders.push({code:'CVC-'+st.orderSeq,shopId:+sid,items:by[sid],customer:name,info:$('ci').value,pickup:$('cp').value,pay:$('cy').value,status:'pending',reason:'',total:by[sid].reduce((a,i)=>a+i.qty*i.unit,0),ts:Date.now()})}
 sv('orders',orders);sv('settings',st);sv('cart',[]);closeM();sess.tab='orders';beep(660);render();toast('สั่งอาหารสำเร็จ รอร้านยืนยัน')}
