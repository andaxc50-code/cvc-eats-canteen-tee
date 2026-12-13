/* app.js — ตัวควบคุมหลัก (CVC EATS วิทยาลัยอาชีวศึกษาชุมพร) */
if(!localStorage.getItem(K.shops))seed();
/* ===== สถานะหน้าจอ ===== */
let view='c',cat='ทั้งหมด',q='',mShop=null,unlocked={},mTab='q',adminOK=false,cz=null,sess={};
const $=id=>document.getElementById(id);
const apprShops=()=>ld('shops',[]);
function toast(t){const e=$('toast');e.textContent=t;e.classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.add('hidden'),2600)}
/* ล้าง localStorage ทั้งหมดของระบบ แล้วโหลดข้อมูลตัวอย่างใหม่ */
function resetAll(){if(confirm('ล้างข้อมูลทั้งหมดและโหลดข้อมูลตัวอย่างใหม่?')){Object.values(K).forEach(k=>localStorage.removeItem(k));seed();ensureUsers();unlocked={};adminOK=false;mShop=null;render();toast('รีเซ็ตข้อมูลแล้ว')}}
/* สลับบทบาท: c = ผู้สั่งอาหาร, m = ร้านค้า, a = ผู้ดูแลระบบ */
function go(v){if(v!=="c"&&!requireRole(v))return;view=v;closeM();render()}
function openM(h){$('mbox').innerHTML=h;$('modal').classList.remove('hidden')}
function closeM(){$('modal').classList.add('hidden');cz=null}
/* ===== วาดหน้าจอหลัก ===== */
/* วาดหน้าจอตามบทบาทปัจจุบัน และอัปเดต Badge จำนวนร้านที่รออนุมัติ */
function render(){
 try{updateChrome()}catch(e){}
 ['c','m','a'].forEach(v=>$('nb-'+v).className='btn '+(view===v?'g':'bg-gray-100'));
 $('snd').textContent=ld('settings',{}).sound?'ปิดเสียง':'เปิดเสียงแจ้งเตือน';
 const pc=ld('pending',[]).length;$('abadge').textContent=pc||'';
 $('app').innerHTML=view==='c'?vCustomer():view==='m'?vMerchant():vAdmin();
}
/* ===== ซิงก์ข้อมูลข้ามแท็บแบบเรียลไทม์ ===== */
window.addEventListener('storage',e=>{if(e.key&&e.key.startsWith('cvc_')){if(e.key===K.orders)beep();if(!$('modal').classList.contains('hidden'))return;render()}});
/* ดักจับข้อผิดพลาดระดับระบบ ไม่ให้หน้าเว็บค้างเงียบๆ */
window.addEventListener("error",e=>{try{toast("เกิดข้อผิดพลาดเล็กน้อย กรุณาลองใหม่อีกครั้ง")}catch(x){}console.warn(e.message)});
window.addEventListener("unhandledrejection",e=>{try{toast("การทำงานบางอย่างไม่สำเร็จ กรุณาลองใหม่")}catch(x){}console.warn(e.reason)});
ensureUsers();loadSession();restoreSession();FBSync.init();initMobile();
render();
if(!SESSION)openGate("c"); // แสดงหน้าล็อกอินก่อนเข้าเว็บหลัก
