/* audio.js — เสียงแจ้งเตือน Web Audio API (CVC EATS วิทยาลัยอาชีวศึกษาชุมพร) */
/* ===== เสียงแจ้งเตือนด้วย Web Audio API ===== */
let AC;function beep(f=880){if(!ld('settings',{}).sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.18)}catch(e){}}
/* สลับเปิด/ปิดเสียงแจ้งเตือน เก็บค่าไว้ใน cvc_settings */
function toggleSound(){const s=ld('settings',{});s.sound=!s.sound;sv('settings',s);beep();render()}

/* เสียงเฉพาะเหตุการณ์ */
function playNewOrderSound(){beep(880);setTimeout(()=>beep(990),150)} // มีออเดอร์ใหม่ฝั่งร้านค้า
function playReadyOrderSound(){beep(1040);setTimeout(()=>beep(1320),180)} // อาหารพร้อมรับฝั่งผู้สั่ง
