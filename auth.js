// Apni Firebase web app ki values yahan paste karein
const FB={apiKey:"AIzaSyBlhKq0GqBJ25Sj9HArYki4N9mVp1yQ39c",authDomain:"stenolipi-ccebf.firebaseapp.com",projectId:"stenolipi-ccebf",appId:"1:860590059338:web:9a20eeac0f599d2d879bb3"};
(()=>{
const box=document.createElement('div');
 box.id='auth';
 const chips=['learn','practice','excel'].map((w,i)=>window.DATA&&(DATA[w]||DATA[w+'-se-d'])?`<div class="chip c${i}"><img src="${(DATA[w]||DATA[w+'-se-d']).img}" alt=""><span>${w}</span></div>`:'').join('');
 box.innerHTML=`<style>
#auth{position:fixed;inset:0;z-index:999;overflow:auto;background:radial-gradient(800px 500px at 50% 0,#2d4a7c,#0b1222);color:#1d2742;line-height:1.5}
#auth [hidden]{display:none!important}
#auth aside{color:#fff;text-align:center;padding:24px 16px 0}
#auth .brand{display:block;width:min(420px,92%);margin:0 auto;animation:logo 1.2s cubic-bezier(.2,.8,.2,1) both,glow 3s 1.2s ease-in-out infinite}
#auth .float{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:600px;margin:16px auto 0}
#auth .chip{background:#fffdf6;color:#1d2742;border-radius:14px;padding:10px 6px;font-size:14px;box-shadow:0 14px 30px #0006;border-bottom:4px solid #e6a417;animation:up .7s both,bob 4s 1.5s ease-in-out infinite}
#auth .chip img{display:block;height:36px;max-width:100%;margin:0 auto;object-fit:contain}
#auth .c0{animation-delay:.5s,1.5s}#auth .c1{animation-delay:.65s,2s}#auth .c2{animation-delay:.8s,2.5s}#auth .c3{animation-delay:.95s,3s}
@keyframes logo{from{opacity:0;transform:translateY(-40px) scale(.7);filter:blur(8px)}}@keyframes glow{50%{filter:drop-shadow(0 0 16px #e6a417aa)}}
@media(max-width:600px){#auth .float{gap:8px;max-width:340px}}
#auth main{display:flex;align-items:center;justify-content:center;padding:20px}
#auth .card{width:min(380px,100%);box-sizing:border-box;background:#fff;border-radius:22px;padding:28px 24px;text-align:center;box-shadow:0 24px 60px #1d274222;animation:up .7s .15s ease both}
#auth h2{margin:0 0 14px;font:700 24px/1.3 Georgia,serif}
#auth input{width:100%;box-sizing:border-box;margin:0 0 12px;padding:11px 14px;font-size:16px;background:#fff;color:#111;border:1px solid #cdd3e3;border-radius:12px}
#auth button{background:#17223d;color:#fff;border-radius:12px;padding:10px 16px}
#auth #li,#auth #su,#auth #lo{width:100%}
#auth .link{background:none;box-shadow:none;color:#2f4b9c;padding:6px;text-decoration:underline}
@keyframes up{from{opacity:0;transform:translateY(30px)}}@keyframes bob{50%{transform:translateY(-8px)}}
@media(prefers-reduced-motion:reduce){#auth *{animation:none!important}}
</style>
<aside><img class="brand" alt="steno लिपी" src="${document.getElementById('logo').src}"><p>Shorthand seekhiye, speed badhaiye</p><div class="float">${chips}</div></aside>
<main><div class="card"><h2 id="ti2">steno लिपी mein login</h2>
<div id="lf"><input id="nm" placeholder="Poora naam" aria-label="Poora naam" hidden><input id="em" type="email" placeholder="Email" aria-label="Email"><input id="pw" type="password" placeholder="Password (kam se kam 6)" aria-label="Password">
<button class="link" id="eye" type="button">Password dikhayein</button> <button class="link" id="fp" type="button">Password bhool gaye?</button>
<button id="li">Login</button><button id="su" hidden>Account banayein</button>
<button class="link" id="sw2" type="button">Naya account banayein</button></div>
<p id="lm" role="status"></p><button id="lo" hidden>Logout</button></div></main>`;
 const others=[...document.body.children].filter(e=>e.tagName!=='SCRIPT');
const lock=v=>{others.forEach(e=>e.inert=v);v?document.body.append(box):box.remove()};
const q=s=>box.querySelector(s),say=t=>q('#lm').textContent=t;
lock(true);document.body.classList.add('ready');
if(FB.apiKey==='PASTE')return say('Login setup baaki hai: auth.js mein Firebase values daalein.');
if(!window.firebase)return say('Internet check karke page refresh karein.');
firebase.initializeApp(FB);
const auth=firebase.auth(),db=firebase.firestore();
let dev;try{dev=localStorage.getItem('dev')||crypto.randomUUID();localStorage.setItem('dev',dev)}catch(e){return say('Browser storage band hai. Normal tab mein kholein.')}
let signing=false;q('#lf').hidden=true;say('Ruk jaiye...');
async function check(u){
 q('#lf').hidden=!!u;q('#lo').hidden=!u;lock(true);
 if(!u)return say('');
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
const go=async create=>{say('Ruk jaiye...');signing=true;try{const r=await auth[create?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](q('#em').value.trim(),q('#pw').value);say('');const n=q('#nm').value.trim();if(create&&n)await r.user.updateProfile({displayName:n});await check(r.user)}catch(e){say(e.message)}signing=false};
let reg=false;
 q('#sw2').onclick=()=>{reg=!reg;say('');q('#nm').hidden=q('#su').hidden=!reg;q('#li').hidden=q('#fp').hidden=reg;q('#ti2').textContent=reg?'Naya account banayein':'steno लिपी mein login';q('#sw2').textContent=reg?'Pehle se account hai? Login karein':'Naya account banayein'};
 q('#eye').onclick=()=>{const p=q('#pw'),h=p.type==='password';p.type=h?'text':'password';q('#eye').textContent=h?'Password chhupayein':'Password dikhayein'};
 q('#fp').onclick=()=>{const m=q('#em').value.trim();if(!m)return say('Pehle apna email likhein.');auth.sendPasswordResetEmail(m).then(()=>say('Reset link email par bhej diya hai.'),e=>say(e.message))};
 q('#pw').onkeydown=e=>{if(e.key==='Enter')q(reg?'#su':'#li').click()};
 q('#li').onclick=()=>go(false);q('#su').onclick=()=>go(true);
q('#lo').onclick=()=>auth.signOut().then(()=>say(''));
})();
