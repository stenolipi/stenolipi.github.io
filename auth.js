// Apni Firebase web app ki values yahan paste karein
const FB={apiKey:"AIzaSyBlhKq0GqBJ25Sj9HArYki4N9mVp1yQ39c",authDomain:"stenolipi-ccebf.firebaseapp.com",projectId:"stenolipi-ccebf",appId:"1:860590059338:web:9a20eeac0f599d2d879bb3"};
(()=>{
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:999;background:#101820;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
box.innerHTML=`<div style="width:min(360px,100%);background:#fffdf6;color:#1d2742;border-radius:24px 4px;border-top:8px solid #e6a417;padding:24px;text-align:center">
<h2 style="margin:0 0 16px">steno लिपी</h2>
<div id="lf"><input id="em" type="email" placeholder="Email" style="width:100%;margin-bottom:10px;color:#111;background:#fff"><input id="pw" type="password" placeholder="Password (kam se kam 6)" style="width:100%;margin-bottom:14px;color:#111;background:#fff"><button id="li">Login</button> <button id="su">Signup</button></div>
<p id="lm"></p><button id="lo" hidden>Logout</button></div>`;
const others=[...document.body.children].filter(e=>e.tagName!=='SCRIPT');
const lock=v=>{others.forEach(e=>e.inert=v);v?document.body.append(box):box.remove()};
const q=s=>box.querySelector(s),say=t=>q('#lm').textContent=t;
lock(true);
if(FB.apiKey==='PASTE')return say('Login setup baaki hai: auth.js mein Firebase values daalein.');
if(!window.firebase)return say('Internet check karke page refresh karein.');
firebase.initializeApp(FB);
const auth=firebase.auth(),db=firebase.firestore();
let dev;try{dev=localStorage.getItem('dev')||crypto.randomUUID();localStorage.setItem('dev',dev)}catch(e){return say('Browser storage band hai. Normal tab mein kholein.')}
let signing=false;
async function check(u){
 q('#lf').hidden=!!u;q('#lo').hidden=!u;lock(true);
 if(!u)return;
 try{const ref=db.collection('users').doc(u.uid);let s=await ref.get();
  if(!s.exists){await ref.set({email:u.email,device:dev,approved:false});s=await ref.get()}
  const d=s.data();
  if(!d.approved)return say('Request bhej di gayi hai. Approval ke baad page refresh karein.');
  if(d.device==='')await ref.update({device:dev});
  else if(d.device!==dev)return say('Yeh account doosre device ke liye approve hai. Admin se sampark karein.');
  say('');lock(false);
 }catch(e){say('Check nahi ho paya: '+e.message)}
}
auth.onAuthStateChanged(u=>{if(!signing)check(u)});
const go=async create=>{say('Ruk jaiye...');signing=true;try{const r=await auth[create?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](q('#em').value.trim(),q('#pw').value);say('');await check(r.user)}catch(e){say(e.message)}signing=false};
q('#li').onclick=()=>go(false);q('#su').onclick=()=>go(true);
q('#lo').onclick=()=>auth.signOut().then(()=>say(''));
})();
