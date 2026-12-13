/* ui-helpers.js — ตัวช่วย UI รวมศูนย์ (CVC EATS) */
const baht=n=>"฿"+Number(n||0).toLocaleString("th-TH");
const fmtTime=t=>new Date(t).toLocaleString("th-TH",{hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"});
function copyText(t){ // คัดลอกลง Clipboard พร้อม Fallback
 const ok=()=>toast("คัดลอกแล้ว: "+t);
 try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,()=>fb(t));return}}catch(e){}fb(t);
 function fb(x){try{const a=document.createElement("textarea");a.value=x;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove();ok()}catch(e){toast("คัดลอกไม่ได้ กรุณาจดเอง: "+x)}}}
function updateChrome(){ // อัปเดตแถบสถานะ ตะกร้าลอย และ Bottom Nav
 const c=ld("cart",[]),n=c.reduce((a,i)=>a+i.qty,0),f=document.getElementById("fcart");
 if(f){f.classList.toggle("hidden",!(n&&view==="c"));f.querySelector("span").textContent=n+" รายการ • "+baht(cartTotal())}
 const R={student:"นักศึกษา",staff:"บุคลากร",merchant:"ร้านค้า",admin:"Admin",guest:"ผู้เยี่ยมชม"},u=document.getElementById("ubadge");
 if(u)u.textContent=SESSION?SESSION.name+" ("+R[SESSION.role]+")":"ยังไม่ได้เข้าสู่ระบบ";
 [["bn-c",view==="c"&&sess.tab!=="orders"],["bn-o",view==="c"&&sess.tab==="orders"],["bn-m",view==="m"],["bn-a",view==="a"]].forEach(x=>{const b=document.getElementById(x[0]);if(b)b.classList.toggle("on",x[1])});
 if(FBSync)FBSync.status(FBSync.mode==="live"?"live":"local");
}
function navHome(){sess.tab="";view="c";render()}
function navOrders(){view="c";sess.tab="orders";render()}
function toggleMobile(){document.body.classList.toggle("mobile-frame")}
function initMobile(){const f=()=>document.body.classList.toggle("is-mobile",window.innerWidth<=768);f();window.addEventListener("resize",f)}
function openAbout(){openM(`<div class="font-bold text-lg text-sky-800 mb-2">เกี่ยวกับโครงการ CVC EATS</div><div class="text-sm space-y-2"><p>ระบบสั่งอาหารล่วงหน้าภายในโรงอาหารวิทยาลัยอาชีวศึกษาชุมพร โครงงาน ปวช. 3 แผนกเทคโนโลยีธุรกิจดิจิทัล ปีการศึกษา 2569 (11 พ.ค. 2569 – 11 ก.พ. 2570)</p><p><b>วัตถุประสงค์:</b> สร้างเว็บสั่งอาหารในวิทยาลัย ลดเวลารอคิวช่วงพักเที่ยง ช่วยร้านค้าจัดการออเดอร์ และรองรับการต่อยอดชำระเงินออนไลน์ในอนาคต</p><p><b>ขอบเขต:</b> สั่งล่วงหน้าและรับเองที่หน้าร้านในโรงอาหารเท่านั้น ไม่มีไรเดอร์ ไม่มี GPS ไม่มีที่อยู่จัดส่ง ค่าส่ง 0 บาท</p><p><b>วิธีใช้:</b> นักศึกษา/บุคลากร สั่งอาหารและติดตามสถานะ · ร้านค้า ใส่ PIN เพื่อรับออเดอร์และจัดการเมนู · Admin อนุมัติหรือปฏิเสธคำขอเปิดร้าน</p><p><b>เปิดเรียลไทม์ข้ามเครื่อง:</b> สร้างโปรเจกต์ Firebase Realtime Database ฟรี แล้วใส่ค่าใน <code>js/firebase-sync.js</code> (ดูขั้นตอนใน README.md) ตอนนี้โหมดปัจจุบันคือ ${FBSync.mode==="live"?"Live Sync":"Local Demo"}</p><p><b>หมายเหตุ:</b> เป็นต้นแบบ ข้อมูลผู้ใช้เก็บในเบราว์เซอร์ การเชื่อม MySQL จริงทำในเฟสถัดไป (ดู database/)</p></div><button class="btn g w-full mt-3" onclick="closeM()">ปิด</button>`)}
