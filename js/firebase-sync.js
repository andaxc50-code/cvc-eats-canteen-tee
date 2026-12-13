/* firebase-sync.js — ซิงก์เรียลไทม์ข้ามเครื่องผ่าน Firebase Realtime Database (CVC EATS) */
/* วิธีใส่ค่า: Firebase Console → Project settings → Your apps → Web app แล้วคัดลอกค่า apiKey, authDomain, databaseURL, projectId มาวางด้านล่าง
   ถ้า databaseURL ว่างอยู่ ระบบจะทำงานโหมด Local Demo (ซิงก์ข้ามแท็บในเครื่อง) โดยไม่เกิด Error */
const FIREBASE_CONFIG={apiKey:"",authDomain:"",databaseURL:"",projectId:""};
const FBSync={mode:"local",db:null,
 init(){
  try{
   const u=FIREBASE_CONFIG.databaseURL;
   if(!u||!/^https:\/\/.+firebase/.test(u)||typeof firebase==="undefined"){this.status("local");return}
   firebase.initializeApp(FIREBASE_CONFIG);this.db=firebase.database();this.mode="live";this.status("live");
   this.db.ref(".info/connected").on("value",s=>this.status(s.val()?"live":"offline"));
   SYNC_KEYS.forEach(k=>this.db.ref("cvc/"+k).on("value",snap=>this.onRemote(k,snap.val())));
  }catch(e){console.warn("Firebase ใช้งานไม่ได้ สลับเป็น Local Mode",e);this.mode="local";this.status("local")}
 },
 status(m){const b=document.getElementById("syncbadge");if(!b)return;
  b.textContent=m==="live"?"🟢 เชื่อมต่อเรียลไทม์ข้ามเครื่องแล้ว (Live Sync)":m==="offline"?"🟠 หลุดการเชื่อมต่อ กำลังลองใหม่":"🔵 โหมดทดสอบในเครื่อง (Local Sync) — ดูวิธีเปิดเรียลไทม์"},
 push(k,v){ // เขียนแยกตาม node เก็บเป็นสตริง JSON เพื่อเทียบค่าและกัน Loop
  if(this.mode!=="live"||!this.db)return;
  try{const s=JSON.stringify(v);if(localStorage.getItem(K[k])===s&&this._last[k]===s)return;this._last[k]=s;this.db.ref("cvc/"+k).set({json:s,ts:Date.now()})}catch(e){console.warn(e)}
 },
 _last:{},
 onRemote(k,r){
  try{
   if(!r||typeof r.json!=="string"){const loc=localStorage.getItem(K[k]);if(loc)this.push(k,JSON.parse(loc));return} // ฐานข้อมูลว่าง → ส่งข้อมูลเริ่มต้นขึ้นไป
   if(localStorage.getItem(K[k])===r.json)return; // ค่าเท่ากัน ไม่ต้อง render ซ้ำ (กัน Infinite Loop)
   const before=k==="orders"?ld("orders",[]):null;
   this._last[k]=r.json;localStorage.setItem(K[k],r.json);
   if(k==="orders")this.notify(before,ld("orders",[]));
   if(typeof render==="function"&&!document.getElementById("modal").classList.contains("hidden")===false)render();
  }catch(e){console.warn(e)}
 },
 notify(b,a){ // เสียงแจ้งเตือนเมื่อมีออเดอร์ใหม่ / อาหารพร้อมรับ
  try{
   if(a.length>b.length&&view==="m")playNewOrderSound();
   a.forEach(o=>{const p=b.find(x=>x.code===o.code);if(o.status==="ready"&&p&&p.status!=="ready"){playReadyOrderSound();toast("ออเดอร์ "+o.code+" พร้อมรับอาหารแล้ว!")}});
  }catch(e){}
 }};
