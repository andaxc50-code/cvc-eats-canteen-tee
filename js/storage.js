/* storage.js — Hybrid Safe Storage: localStorage + Firebase (CVC EATS) */
// อ่านแบบปลอดภัย: parse พลาด หรือชนิดข้อมูลไม่ตรง (Array/Object) จะคืนค่าเริ่มต้นแทน ไม่ให้แอปพัง
const ld=(k,d)=>{try{const raw=localStorage.getItem(K[k]);if(raw===null)return d;const v=JSON.parse(raw);if(v===null||v===undefined)return d;if(Array.isArray(d)&&!Array.isArray(v))return d;if(d&&typeof d==="object"&&!Array.isArray(d)&&(typeof v!=="object"||Array.isArray(v)))return d;return v}catch(e){return d}};
// เขียนแบบปลอดภัย แล้วส่งขึ้น Firebase (เฉพาะ node ที่ซิงก์) ถ้าเชื่อมต่ออยู่
const sv=(k,v)=>{try{localStorage.setItem(K[k],JSON.stringify(v))}catch(e){console.warn("บันทึกไม่ได้",e)}try{if(SYNC_KEYS.includes(k))FBSync.push(k,v)}catch(e){}};
function ensureUsers(){if(!Array.isArray(ld("users",null)))sv("users",SEED_USERS)}
