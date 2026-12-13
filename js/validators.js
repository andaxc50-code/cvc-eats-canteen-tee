/* validators.js — ตรวจสอบข้อมูล กันป่วน กันกดซ้ำ กัน XSS (CVC EATS) */
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); // Sanitize กัน XSS
const bad=t=>BAD.some(w=>String(t).toLowerCase().includes(w)); // พบคำหยาบ/คำป่วนหรือไม่
const isPhone=t=>/^\d{9,10}$/.test(String(t).trim());
const isPin=t=>/^\d{4}$/.test(String(t).trim());
const _once={};
function once(key,ms=1200){const n=Date.now();if(_once[key]&&n-_once[key]<ms)return false;_once[key]=n;return true} // Double-Submit Guard
function dupShop(name,stall){const all=[...ld("shops",[]),...ld("pending",[])];return all.some(s=>s.name===name||String(s.stall).replace(/\s/g,"")===String(stall).replace(/\s/g,""))}
