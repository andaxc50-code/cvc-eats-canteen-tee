/* auth.js — หน้าล็อกอิน เซสชัน บทบาท (CVC EATS) */
let SESSION=null,gateTab="c";
function loadSession(){try{const s=JSON.parse(localStorage.getItem(K.session));SESSION=s&&s.role?s:null}catch(e){SESSION=null}}
function saveSession(s){SESSION=s;try{s?localStorage.setItem(K.session,JSON.stringify(s)):localStorage.removeItem(K.session)}catch(e){}}
function restoreSession(){if(SESSION&&SESSION.role==="merchant"&&SESSION.shopId){mShop=SESSION.shopId;unlocked[SESSION.shopId]=true}if(SESSION&&SESSION.role==="admin")adminOK=true}
const isRole=r=>!!SESSION&&SESSION.role===r;
function requireRole(v){ // บังคับล็อกอินตามสิทธิ์ (c = ผู้สั่ง, m = ร้านค้า, a = admin)
 const ok=v==="c"?(isRole("student")||isRole("staff")):v==="m"?isRole("merchant"):isRole("admin");
 if(!ok){openGate(v);toast("กรุณาเข้าสู่ระบบตามสิทธิ์ก่อน")}return ok}
function openGate(t){gateTab=t||"c";const g=document.getElementById("gate");g.classList.remove("hidden");renderGate()}
function hideGate(){document.getElementById("gate").classList.add("hidden")}
function renderGate(){
 const tabs=[["c","นักเรียน / นักศึกษา / บุคลากร"],["m","ผู้ประกอบการร้านค้า / แม่ครัว"],["a","ผู้ดูแลระบบ"],["r","ลงทะเบียนใหม่"]];
 let f="";
 if(gateTab==="c")f=`<input id="g1" class="inp" placeholder="รหัสนักศึกษา / รหัสบุคลากร (เช่น 67219100199)"><input id="g2" type="password" class="inp mt-2" placeholder="รหัสผ่าน (เช่น 123456)"><button class="btn g w-full mt-3" onclick="loginUser()">เข้าสู่ระบบ</button><button class="btn bg-sky-100 w-full mt-2" onclick="quick('67219100199')">เข้าสู่ระบบด่วนด้วยบัญชีทดสอบ (นักศึกษา ปวช. 3/5)</button><button class="btn bg-sky-100 w-full mt-2" onclick="quick('T0001')">บัญชีทดสอบบุคลากร / ครู-อาจารย์</button>`;
 if(gateTab==="m")f=`<select id="g1" class="inp">${ld("shops",[]).map(s=>`<option value="${s.id}">${esc(s.name)} (${esc(s.stall)})</option>`).join("")}</select><input id="g2" type="password" maxlength="4" inputmode="numeric" class="inp mt-2" placeholder="PIN 4 หลักของร้าน"><button class="btn g w-full mt-3" onclick="loginMerchant()">เข้าสู่ระบบร้านค้า</button><button class="btn bg-sky-100 w-full mt-2" onclick="autoPin()">กรอก PIN ทดสอบอัตโนมัติ</button><button class="btn bg-white border w-full mt-2" onclick="hideGate();view='m';render();openReg()">+ สมัครเปิดร้านค้าใหม่ (สำหรับแม่ครัว)</button>`;
 if(gateTab==="a")f=`<input id="g1" class="inp" placeholder="ชื่อผู้ใช้ (admin)"><input id="g2" type="password" class="inp mt-2" placeholder="รหัสผ่าน"><button class="btn g w-full mt-3" onclick="loginAdmin()">เข้าสู่ระบบผู้ดูแล</button><button class="btn bg-sky-100 w-full mt-2" onclick="$('g1').value='admin';$('g2').value=ADMIN_CODE">กรอกรหัสทดสอบอัตโนมัติ</button>`;
 if(gateTab==="r")f=`<input id="g1" class="inp" placeholder="รหัสนักศึกษา / บุคลากร"><input id="g3" class="inp mt-2" placeholder="ชื่อ-สกุล"><select id="g4" class="inp mt-2">${DEPTS.map(d=>`<option>${d}</option>`).join("")}</select><input id="g2" type="password" class="inp mt-2" placeholder="ตั้งรหัสผ่าน (อย่างน้อย 4 ตัว)"><button class="btn g w-full mt-3" onclick="registerUser()">ลงทะเบียน</button>`;
 document.getElementById("gate").innerHTML=`<div class="gcard"><div class="gtitle">CVC EATS // CANTEEN ACCESS TERMINAL</div><div class="text-center text-sm text-sky-800 mb-3">วิทยาลัยอาชีวศึกษาชุมพร</div><div class="flex flex-wrap gap-1 mb-3">${tabs.map(t=>`<button class="gtab ${gateTab===t[0]?"on":""}" onclick="openGate('${t[0]}')">${t[1]}</button>`).join("")}</div>${f}<button class="btn w-full mt-4 border border-sky-300 text-sky-800" onclick="guest()">เข้าสู่หน้าเว็บแบบผู้เยี่ยมชม (Guest Access)</button></div>`;
}
function afterLogin(s,v){saveSession(s);view=v;sess.tab="";hideGate();render();toast("ยินดีต้อนรับ "+s.name)}
function loginUser(){const c=$("g1").value.trim(),p=$("g2").value,u=ld("users",[]).find(x=>x.code===c&&x.pass===p);if(!u)return toast("รหัสหรือรหัสผ่านไม่ถูกต้อง");afterLogin({role:u.role,name:u.name,info:u.info,code:u.code},"c")}
function quick(c){const u=ld("users",[]).find(x=>x.code===c);if(u)afterLogin({role:u.role,name:u.name,info:u.info,code:u.code},"c")}
function autoPin(){const s=ld("shops",[]).find(x=>x.id==$("g1").value);if(s)$("g2").value=s.pin}
function loginMerchant(){const s=ld("shops",[]).find(x=>x.id==$("g1").value);if(!s||$("g2").value!==s.pin)return toast("PIN ไม่ถูกต้อง");mShop=s.id;unlocked[s.id]=true;afterLogin({role:"merchant",name:s.name,shopId:s.id},"m")}
function loginAdmin(){if($("g1").value.trim()==="admin"&&$("g2").value===ADMIN_CODE){adminOK=true;afterLogin({role:"admin",name:"ผู้ดูแลระบบ"},"a")}else toast("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง")}
function registerUser(){
 if(!once("reg",1500))return;const c=$("g1").value.trim(),n=$("g3").value.trim(),p=$("g2").value;
 if(!c||!n||p.length<4)return toast("กรอกข้อมูลให้ครบ (รหัสผ่านอย่างน้อย 4 ตัว)");if(bad(n+c))return toast("พบคำไม่เหมาะสม");
 const us=ld("users",[]);if(us.some(u=>u.code===c))return toast("รหัสนี้ลงทะเบียนแล้ว");
 const info=$("g4").value;us.push({code:c,name:n,info,pass:p,role:info.startsWith("บุคลากร")?"staff":"student"});sv("users",us);toast("ลงทะเบียนสำเร็จ เข้าสู่ระบบได้เลย");openGate("c")}
function guest(){saveSession({role:"guest",name:"ผู้เยี่ยมชม"});hideGate();view="c";render()}
function logout(){saveSession(null);adminOK=false;unlocked={};mShop=null;view="c";sess.tab="";render();openGate("c")}
