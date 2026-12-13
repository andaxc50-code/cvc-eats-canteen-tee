/* customer.js — ลอจิกฝั่งผู้สั่งอาหาร (CVC EATS วิทยาลัยอาชีวศึกษาชุมพร) */
/* หน้าผู้สั่งอาหารสไตล์ LINE MAN: ส่วนหัว ค้นหา หมวดหมู่ แบนเนอร์ และรายการร้าน */
function vCustomer(){
 if(sess.tab==='orders')return vOrders();
 const cart=ld('cart',[]),n=cart.reduce((a,c)=>a+c.qty,0),sum=cart.reduce((a,c)=>a+c.qty*c.unit,0);
 const act=ld('orders',[]).filter(o=>o.status!=='done'&&o.status!=='cancelled').length;
 const shops=apprShops().filter(s=>(cat==='ทั้งหมด'||s.cat===cat));
 const menus=ld('menus',[]);
 let h=`<div class="bg-white rounded-2xl p-3 flex items-center gap-2 shadow-sm"><div class="text-2xl">📍</div><div class="flex-1"><div class="font-bold text-[#0284C7]">โรงอาหาร วิทยาลัยอาชีวศึกษาชุมพร</div><div class="text-xs text-gray-500">สั่งล่วงหน้าและรับเองที่หน้าร้านเท่านั้น (ไม่มีบริการส่งนอกวิทยาลัย)</div></div>
 <button class="btn bg-gray-100" onclick="sess.tab='orders';render()">ออเดอร์ของฉัน ${act?`<span class="bg-red-500 text-white rounded-full px-1.5 text-xs">${act}</span>`:''}</button>
 <button class="btn g" onclick="openCart()">🛒 ตะกร้า ${n?`(${n}) ฿${sum}`:''}</button></div>
 <input class="inp mt-3" placeholder="ค้นหาชื่อเมนู หรือชื่อร้านในโรงอาหาร..." value="${esc(q)}" oninput="q=this.value;renderList()">
 <div class="flex gap-2 overflow-x-auto noscroll my-3">${['ทั้งหมด',...CATS].map(c=>`<button class="btn whitespace-nowrap ${cat===c?'g':'bg-white border'}" onclick="cat='${c}';render()">${c}</button>`).join('')}</div>
 <div class="rounded-2xl p-4 text-white font-semibold bg-gradient-to-r from-[#082F49] via-[#0369A1] to-[#0EA5E9] mb-3">พักเที่ยงไม่ต้องต่อคิวนาน! สั่งล่วงหน้าไว้ก่อน แล้วเดินไปรับที่หน้าร้านในโรงอาหารได้เลย</div><div id="list"></div>`;
 setTimeout(renderList,0);return h;
}
/* วาดรายการร้านและเมนู กรองตามคำค้นและหมวดหมู่ (แสดงเฉพาะร้านที่อนุมัติแล้ว) เมนูหมดจะแสดงป้าย "สินค้าหมด" และกดสั่งไม่ได้ */
function renderList(){
 const menus=ld('menus',[]),kw=q.trim().toLowerCase();let h='';
 apprShops().filter(s=>cat==='ทั้งหมด'||s.cat===cat).forEach(s=>{
  const ms=menus.filter(m=>m.shopId===s.id&&(!kw||m.name.toLowerCase().includes(kw)||s.name.toLowerCase().includes(kw)));
  if(!ms.length)return;
  h+=`<div class="bg-white rounded-2xl p-3 mb-3 shadow-sm"><div class="flex justify-between items-start"><div><div class="font-bold">${esc(s.name)} <span class="text-xs text-gray-500">(${esc(s.stall)})</span></div><div class="text-xs text-gray-500">${esc(s.cat)} • รอประมาณ ${esc(s.wait)} • ⭐ ${s.rating}</div></div><span class="text-xs px-2 py-1 rounded-full ${s.open?'bg-sky-100 text-sky-700':'bg-gray-200 text-gray-600'}">${s.open?'เปิดร้าน':'ปิดร้าน'}</span></div>
  ${ms.map(m=>`<div class="flex items-center justify-between py-2 border-t mt-2"><div><div class="font-medium">${esc(m.name)}</div><div class="text-sm text-[#0284C7] font-semibold">฿${m.price}</div></div>${m.avail&&s.open?`<button class="btn g" onclick="openItem(${m.id})">+ สั่ง</button>`:`<span class="text-xs bg-gray-200 text-gray-500 rounded-full px-3 py-1">${m.avail?'ปิดร้าน':'สินค้าหมด'}</span>`}</div>`).join('')}</div>`;});
 $('list').innerHTML=h||'<div class="text-center text-gray-500 py-10">ไม่พบเมนูหรือร้านที่ค้นหา ลองเปลี่ยนคำค้นหรือหมวดหมู่</div>';
}
/* ===== หน้าต่างปรับแต่งเมนู ===== */
const TOPS=[['ไข่ดาว',10],['ไข่เจียว',10],['เพิ่มเนื้อสัตว์ / ลูกชิ้น',15]],CHIPS=['ไม่ใส่ผักชี','เผ็ดน้อย','แยกน้ำซุป','หวานน้อย'];
/* เปิดหน้าต่างปรับแต่งเมนู (ขนาด ท็อปปิ้ง หมายเหตุ จำนวน) */
function openItem(id){cz={m:ld('menus',[]).find(m=>m.id===id),size:0,tops:[],note:'',qty:1};drawItem()}
/* คำนวณราคาต่อชิ้น = ราคาเมนู + ขนาดพิเศษ + ท็อปปิ้งที่เลือก */
function czPrice(){return cz.m.price+cz.size+cz.tops.reduce((a,i)=>a+TOPS[i][1],0)}
function drawItem(){openM(`<div class="font-bold text-lg">${esc(cz.m.name)}</div><div class="text-sm text-gray-500 mb-2">ราคาเริ่มต้น ฿${cz.m.price}</div>
 <div class="font-semibold">ขนาด / ปริมาณ (เลือก 1)</div>${[['ธรรมดา',0],['พิเศษ',10]].map(s=>`<label class="flex gap-2 py-1"><input type="radio" name="sz" ${cz.size===s[1]?'checked':''} onchange="cz.size=${s[1]};drawItem()"> ${s[0]} (+${s[1]} บาท)</label>`).join('')}
 <div class="font-semibold mt-2">ท็อปปิ้งเพิ่มเติม</div>${TOPS.map((t,i)=>`<label class="flex gap-2 py-1"><input type="checkbox" ${cz.tops.includes(i)?'checked':''} onchange="tg(${i})"> ${t[0]} (+${t[1]} บาท)</label>`).join('')}
 <div class="font-semibold mt-2">หมายเหตุถึงร้านค้า</div><input id="note" class="inp" placeholder="เช่น ไม่ใส่ผักชี, เผ็ดน้อย" value="${esc(cz.note)}" oninput="cz.note=this.value">
 <div class="flex gap-2 flex-wrap mt-2">${CHIPS.map(c=>`<button class="btn bg-gray-100 !py-1" onclick="chip('${c}')">${c}</button>`).join('')}</div>
 <div class="flex items-center justify-center gap-4 my-3"><button class="btn bg-gray-100" onclick="cz.qty=Math.max(1,cz.qty-1);drawItem()">-</button><b>${cz.qty}</b><button class="btn bg-gray-100" onclick="cz.qty++;drawItem()">+</button></div>
 <button class="btn g w-full py-3" onclick="addCart()">เพิ่มลงตะกร้า • ฿${czPrice()*cz.qty}</button>`)}
function tg(i){cz.tops.includes(i)?cz.tops=cz.tops.filter(x=>x!==i):cz.tops.push(i);drawItem()}
function chip(c){cz.note=cz.note?cz.note+', '+c:c;drawItem()}
/* ตรวจคำไม่เหมาะสมในหมายเหตุ แล้วเพิ่มรายการลงตะกร้า */
function addCart(){
 if(bad(cz.note))return toast('หมายเหตุมีคำไม่เหมาะสม กรุณาแก้ไข');
 const c=ld('cart',[]);c.push({menuId:cz.m.id,shopId:cz.m.shopId,name:cz.m.name,size:cz.size?'พิเศษ':'ธรรมดา',tops:cz.tops.map(i=>TOPS[i][0]),note:cz.note.trim(),qty:cz.qty,unit:czPrice()});
 sv('cart',c);closeM();render();toast('เพิ่มลงตะกร้าแล้ว')}
/* ===== ติดตามสถานะ ===== */
/* หน้าติดตามสถานะออเดอร์ เรียงใหม่ไปเก่า พร้อม Stepper 4 ขั้นตอนและป้ายยกเลิก */
function vOrders(){
 const shops=ld('shops',[]),os=[...ld('orders',[])].reverse();
 return `<button class="btn bg-white mb-3" onclick="sess.tab='';render()">← กลับไปเลือกอาหาร</button>`+(os.length?os.map(o=>{const s=shops.find(x=>x.id===o.shopId)||{};const idx=STEPS.indexOf(o.status);
 return `<div class="bg-white rounded-2xl p-3 mb-3 shadow-sm"><div class="flex justify-between"><b>${o.code} <button class="text-xs text-sky-600" onclick="copyText('${o.code}')">คัดลอกเลขคิว</button></b><b class="text-[#0284C7]">฿${o.total}</b></div><div class="text-sm">${esc(s.name)} (${esc(s.stall)}) • รับ: ${esc(o.pickup)}</div><div class="text-xs text-gray-500">${esc(o.customer)} • ${esc(o.info)} • ${o.pay==='cash'?'เงินสดหน้าร้าน':'QR พร้อมเพย์'}</div>
 ${o.items.map(i=>`<div class="text-sm">• ${esc(i.name)} x${i.qty} (${i.size}${i.tops.length?', '+esc(i.tops.join(', ')):''})${i.note?' — '+esc(i.note):''}</div>`).join('')}
 ${o.status==='cancelled'?`<div class="mt-2 bg-red-100 text-red-700 rounded-xl p-2 text-sm font-semibold">ยกเลิกออเดอร์ — ${esc(o.reason)}</div>`:`<div class="grid grid-cols-4 gap-1 mt-3 text-center text-xs">${STEPS.map((k,i)=>`<div><div class="h-2 rounded ${i<=idx?(k==='ready'?'bg-[#0284C7]':'bg-sky-300'):'bg-gray-200'}"></div><div class="${i===idx?'font-bold':''} ${k==='ready'&&i===idx?'text-[#0284C7]':''}">${ST[k]}</div></div>`).join('')}</div>${o.status==='ready'?`<div class="mt-2 bg-sky-100 text-sky-800 rounded-xl p-2 text-sm font-semibold">อาหารพร้อมแล้ว! มารับที่หน้าร้าน ${esc(s.stall)} ในโรงอาหาร</div>`:''}`}</div>`}).join(''):'<div class="text-center text-gray-500 py-10">ยังไม่มีออเดอร์ เริ่มสั่งอาหารมื้อแรกได้เลย</div>');
}
