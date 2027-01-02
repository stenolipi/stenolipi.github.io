// Apni Firebase web app ki values yahan paste karein
const FB={apiKey:"AIzaSyBlhKq0GqBJ25Sj9HArYki4N9mVp1yQ39c",authDomain:"stenolipi-ccebf.firebaseapp.com",projectId:"stenolipi-ccebf",appId:"1:860590059338:web:9a20eeac0f599d2d879bb3"};
(()=>{
const box=document.createElement('div');
 box.id='auth';
 const chips=['learn','practice','excel'].map((w,i)=>window.DATA&&(DATA[w]||DATA[w+'-se-d'])?`<div class="chip c${i}"><img src="${(DATA[w]||DATA[w+'-se-d']).img}" alt=""><span>${w}</span></div>`:'').join('');
 box.innerHTML=`<style>
#auth{position:fixed;inset:0;z-index:999;overflow:auto;background:#000;color:#fff;font-family:Outfit,system-ui,sans-serif;display:flex;flex-wrap:wrap;align-content:safe center;align-items:center;justify-content:center;gap:16px 9vw;padding:20px;box-sizing:border-box;transition:background .8s}
#auth.on{background:radial-gradient(ellipse at 35% 50%,#36301a,#17160f 60%,#101010)}
#auth [hidden]{display:none!important}
#auth .scene{position:relative;width:320px;max-width:100%;height:380px}
#auth .pole{position:absolute;left:158px;top:78px;width:4px;height:280px;background:#1c1c1c}
#auth .base{position:absolute;left:115px;top:354px;width:90px;height:12px;border-radius:12px 12px 3px 3px;background:#1a1a1a}
#auth .shade{position:absolute;left:100px;top:34px;width:120px;height:48px;border-radius:60px 60px 8px 8px;background:#171717;z-index:2}
#auth.on .shade{box-shadow:0 6px 0 -1px #fff3c4,0 10px 40px 8px #ffdf7099}
#auth .beam{position:absolute;inset:82px 0 14px;background:linear-gradient(#ffe89acc,#ffd85a10);clip-path:polygon(32% 0,68% 0,100% 100%,0 100%);opacity:0;transition:.7s}
#auth #lamp{position:absolute;left:184px;top:82px;width:40px;height:86px;padding:0;background:none;border:0;box-shadow:none;cursor:pointer;z-index:3;transition:transform .15s}
#auth #lamp:before{content:'';position:absolute;left:19px;top:0;width:2px;height:66px;background:#555}
#auth #lamp:after{content:'';position:absolute;left:14px;top:64px;width:12px;height:18px;border-radius:6px;background:#e9c85a;box-shadow:0 0 10px #ffd70066}
#auth #lamp:active{transform:translateY(12px)}
#auth.on .beam{opacity:1}
#auth .card{width:min(360px,100%);box-sizing:border-box;padding:32px 26px;border-radius:18px;background:#ffffff0d;border:1px solid #ffffff12;box-shadow:0 20px 50px #0008;text-align:center;opacity:0;visibility:hidden;transform:translateX(30px);transition:.7s;z-index:1}
#auth.on .card{opacity:1;visibility:visible;transform:none}
#auth h2{margin:0 0 6px;font-size:28px;color:#fff}#auth small{color:#aaa}
#auth input{width:100%;box-sizing:border-box;margin-top:12px;padding:13px 14px;font-size:16px;background:#0006;color:#fff;border:1px solid #ffffff18;border-radius:10px}
#auth input:focus{outline:1px solid #ffd600}
#auth #li,#auth #su,#auth #lo,#auth #in{width:100%;margin-top:16px;padding:13px;border:0;border-radius:10px;font-weight:700;color:#111;background:#ffd600}
#auth .link{background:none;border:0;box-shadow:none;color:#ffd600;padding:8px 4px;font-size:13px}
#auth .or{margin:12px 0;font-size:12px;color:#999;text-transform:uppercase}
#auth .soc{display:flex;gap:10px}
#auth .soc button{flex:1;padding:11px;border:1px solid #ffffff12;border-radius:10px;background:#ffffff0d;color:#fff;box-shadow:none}
#auth .fly{position:fixed;width:5px;height:5px;border-radius:50%;background:#ffd600;box-shadow:0 0 8px 2px #ffd60099;pointer-events:none;opacity:0;animation:fly linear infinite}
#auth.on .fly{opacity:.8}
@keyframes fly{50%{transform:translate(30px,-50px)}}
@media(prefers-reduced-motion:reduce){#auth .fly{animation:none}}
#auth .ok{font-size:40px;color:#ffd600}
</style>
<div class="scene"><div class="beam"></div><div class="pole"></div><div class="base"></div><div class="shade"></div><button id="lamp" type="button" aria-label="Lamp ki dori kheenchein" aria-pressed="false"></button></div>
<div class="card"><h2 id="ti2">Welcome Back</h2><small>Enter your details to access your account</small>
<div id="lf"><input id="nm" placeholder="Username" aria-label="Username"><input id="em" type="email" placeholder="Email Address" aria-label="Email"><input id="pw" type="password" placeholder="Password" aria-label="Password">
<button id="li">Sign In</button><button id="su" hidden>Sign Up</button>
<div class="or">Or continue with</div><div class="soc"><button id="gg" type="button"><b style="color:#4285f4">G</b> Google</button><button id="gh" type="button">GitHub</button></div>
<button class="link" id="eye" type="button">Password dikhayein</button> <button class="link" id="fp" type="button">Password bhool gaye?</button>
<button class="link" id="sw2" type="button">Naya account banayein</button></div>
<p id="lm" role="status"></p><button id="lo" hidden>Logout</button></div>`;
 {const lamp=box.querySelector('#lamp'),lm=box.querySelector('#lm');
 const power=v=>{box.classList.toggle('on',v);lamp.setAttribute('aria-pressed',v)};
 lamp.onclick=()=>power(!box.classList.contains('on'));
 new MutationObserver(()=>{if(lm.textContent)power(true)}).observe(lm,{childList:true,subtree:true,characterData:true});
 for(let i=0;i<30;i++){const f=document.createElement('i');f.className='fly';f.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${4+Math.random()*6}s`;box.append(f)}}
 const others=[...document.body.children].filter(e=>e.tagName!=='SCRIPT');
const lock=v=>{others.forEach(e=>e.inert=v);v?document.body.append(box):box.remove()};
const q=s=>box.querySelector(s),say=t=>q('#lm').textContent=t;
lock(true);document.body.classList.add('ready');
if(FB.apiKey==='PASTE')return say('Login setup baaki hai: auth.js mein Firebase values daalein.');
if(!window.firebase)return say('Internet check karke page refresh karein.');
firebase.initializeApp(FB);
const auth=firebase.auth(),db=firebase.firestore();
let dev;try{dev=localStorage.getItem('dev')||crypto.randomUUID();localStorage.setItem('dev',dev)}catch(e){return say('Browser storage band hai. Normal tab mein kholein.')}
let signing=false,fresh=false;q('#lf').hidden=true;say('Ruk jaiye...');
async function check(u){
 q('#lf').hidden=!!u;q('#lo').hidden=!u;lock(true);
 if(!u)return say('');
 try{const ref=db.collection('users').doc(u.uid);let s=await ref.get();
  if(!s.exists){await ref.set({email:u.email,device:dev,approved:false});s=await ref.get()}
  const d=s.data();
  if(!d.approved)return say('Request bhej di gayi hai. Approval ke baad page refresh karein.');
  if(d.device==='')await ref.update({device:dev});
  else if(d.device!==dev)return say('Yeh account doosre device ke liye approve hai. Admin se sampark karein.');
  say('');fresh?won(d):lock(false);fresh=false;
 }catch(e){say('Check nahi ho paya: '+e.message)}
}
auth.onAuthStateChanged(u=>{if(!signing)check(u)});
const go=async create=>{say('Ruk jaiye...');signing=true;fresh=true;try{const r=await auth[create?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](q('#em').value.trim(),q('#pw').value);say('');const n=q('#nm').value.trim();if(create&&n)await r.user.updateProfile({displayName:n});await check(r.user)}catch(e){say(e.message)}signing=false};
let reg=false;
function won(d){const c=q('.card'),old=[...c.children];old.forEach(x=>x.hidden=true);
 const w=document.createElement('div');w.innerHTML='<div class="ok">✓</div><h2>Access granted</h2><p></p><button id="in" type="button">Dashboard kholein</button>';
 w.querySelector('p').textContent='Signed in as '+d.email;c.append(w);
 w.querySelector('button').onclick=()=>{w.remove();old.forEach(x=>x.hidden=['lo','su'].includes(x.id));q('#lf').hidden=true;q('#lo').hidden=false;lock(false)}}

 q('#sw2').onclick=()=>{reg=!reg;say('');q('#su').hidden=!reg;q('#li').hidden=q('#fp').hidden=reg;q('#ti2').textContent=reg?'Create Account':'Welcome Back';q('#sw2').textContent=reg?'Pehle se account hai? Login karein':'Naya account banayein'};
 q('#eye').onclick=()=>{const p=q('#pw'),h=p.type==='password';p.type=h?'text':'password';q('#eye').textContent=h?'Password chhupayein':'Password dikhayein'};
 q('#fp').onclick=()=>{const m=q('#em').value.trim();if(!m)return say('Pehle apna email likhein.');auth.sendPasswordResetEmail(m).then(()=>say('Reset link email par bhej diya hai.'),e=>say(e.message))};
 q('#pw').onkeydown=e=>{if(e.key==='Enter')q(reg?'#su':'#li').click()};
 const social=async P=>{say('Ruk jaiye...');signing=true;fresh=true;try{const r=await auth.signInWithPopup(new firebase.auth[P]());say('');await check(r.user)}catch(e){say(e.message)}signing=false};
 q('#gg').onclick=()=>social('GoogleAuthProvider');q('#gh').onclick=()=>social('GithubAuthProvider');
 q('#li').onclick=()=>go(false);q('#su').onclick=()=>go(true);
q('#lo').onclick=()=>auth.signOut().then(()=>say(''));
})();
