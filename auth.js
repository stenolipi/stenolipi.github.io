// Apni Firebase web app ki values yahan paste karein
const FB={apiKey:"AIzaSyBlhKq0GqBJ25Sj9HArYki4N9mVp1yQ39c",authDomain:"stenolipi-ccebf.firebaseapp.com",projectId:"stenolipi-ccebf",appId:"1:860590059338:web:9a20eeac0f599d2d879bb3"};
(()=>{
const box=document.createElement('div');
 box.id='auth';
 const chips=['learn','practice','excel'].map((w,i)=>window.DATA&&(DATA[w]||DATA[w+'-se-d'])?`<div class="chip c${i}"><img src="${(DATA[w]||DATA[w+'-se-d']).img}" alt=""><span>${w}</span></div>`:'').join('');
 box.innerHTML=`<style>
@property --c{syntax:'<color>';inherits:true;initial-value:#35d6ff}
#auth{--c:#35d6ff;position:fixed;inset:0;z-index:999;overflow:auto;background:#050812;color:#fff;font-family:system-ui,sans-serif;display:flex;flex-wrap:wrap-reverse;align-content:safe center;justify-content:center;gap:0 8vw;padding:16px 16px 70px;box-sizing:border-box;transition:--c .8s}
#auth [hidden]{display:none!important}
#auth .card{width:min(360px,100%);box-sizing:border-box;padding:24px;border-radius:20px;background:#0c1120;border:1px solid #ffffff18;transition:.6s;opacity:.28;position:relative}
#auth.on .card{opacity:1;border-color:var(--c);box-shadow:0 0 40px -8px var(--c),inset 0 0 40px -30px var(--c)}
#auth h2{margin:18px 0 4px;font-size:28px;color:var(--c)}#auth small{color:#9aa5bd}
#auth input{width:100%;box-sizing:border-box;margin-top:12px;padding:12px;font-size:16px;background:#070b16;color:#fff;border:1px solid #ffffff22;border-radius:10px}
#auth input:focus{outline:2px solid var(--c)}
#auth #li,#auth #su,#auth #lo,#auth #in{width:100%;margin-top:10px;padding:12px;border:0;border-radius:10px;font-weight:700;color:#061018;background:var(--c)}
#auth .link{background:none;border:0;box-shadow:none;color:var(--c);padding:8px 4px;font-size:13px}
#auth .scene{position:relative;width:min(340px,100%);height:min(420px,34vh);min-height:230px}
#auth #lamp{position:absolute;left:50%;top:0;transform:translateX(-50%);width:130px;height:130px;padding:0;background:none;border:0;box-shadow:none;cursor:pointer;z-index:2}
#auth #lamp:before{content:'';position:absolute;left:64px;top:0;width:2px;height:55px;background:#39435c}
#auth #lamp:after{content:'';position:absolute;left:5px;top:50px;width:120px;height:55px;background:linear-gradient(#49566f,#252e42);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%)}
#auth #lamp i{position:absolute;left:52px;top:96px;width:26px;height:26px;border-radius:50%;background:#333d52}
#auth.on #lamp i{background:#fff;box-shadow:0 0 30px 12px var(--c)}
#auth .beam{position:absolute;left:0;right:0;top:108px;bottom:0;background:linear-gradient(color-mix(in srgb,var(--c) 60%,transparent),transparent);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);opacity:0;transition:.6s}
#auth.on .beam{opacity:1}
#auth .hint{position:absolute;bottom:4px;width:100%;text-align:center;font-size:13px;color:#cfd6e6}
#auth .dots{position:fixed;bottom:10px;left:0;right:0;display:flex;justify-content:center;gap:6px;flex-wrap:wrap}
#auth .dots button{background:#0c1120;color:#fff;border:1px solid #ffffff22;border-radius:20px;padding:6px 10px;font-size:12px;box-shadow:none}
#auth .dots button[aria-pressed=true]{border-color:var(--c)}
#auth .ok{width:64px;height:64px;line-height:64px;margin:0 auto;border-radius:50%;border:3px solid var(--c);font-size:32px;text-align:center}
@media(min-width:800px){#auth{flex-wrap:nowrap;align-items:center}#auth .card{order:-1}#auth .scene{height:520px}
#auth.on .card:after{content:'';position:absolute;left:100%;top:50%;width:calc(8vw + 170px);height:2px;background:linear-gradient(90deg,var(--c),transparent);box-shadow:0 0 10px var(--c)}}
</style>
<div class="scene"><div class="beam"></div><button id="lamp" type="button" aria-label="Lamp on/off" aria-pressed="false"><i></i></button><div class="hint">Lamp dabaiye, login panel jalega</div></div>
<div class="card"><b>steno लिपी</b><h2 id="ti2">Welcome back</h2><small>Apne account mein sign in karein</small>
<div id="lf"><input id="nm" placeholder="Poora naam" aria-label="Poora naam" hidden><input id="em" type="email" placeholder="Email" aria-label="Email"><input id="pw" type="password" placeholder="Password (kam se kam 6)" aria-label="Password">
<button class="link" id="eye" type="button">Password dikhayein</button> <button class="link" id="fp" type="button">Password bhool gaye?</button>
<button id="li">Sign in</button><button id="su" hidden>Account banayein</button>
<button class="link" id="sw2" type="button">Naya account banayein</button></div>
<p id="lm" role="status"></p><button id="lo" hidden>Logout</button></div>
<div class="dots"></div>`;
 {const C={Auto:'',Cyan:'#35d6ff',Violet:'#a45cff',Magenta:'#ff4fa3',Amber:'#ffb23e',Lime:'#8dff45'},list=Object.values(C).slice(1),lamp=box.querySelector('#lamp'),card=box.querySelector('.card'),hint=box.querySelector('.hint');
 let auto=true,n=0;card.inert=true;
 const power=v=>{box.classList.toggle('on',v);card.inert=!v;lamp.setAttribute('aria-pressed',v);hint.textContent=v?'Lamp on hai. Band karne ke liye phir dabaiye':'Lamp dabaiye, login panel jalega'};
 lamp.onclick=()=>power(!box.classList.contains('on'));
 new MutationObserver(()=>{if(box.querySelector('#lm').textContent)power(true)}).observe(box.querySelector('#lm'),{childList:true,subtree:true,characterData:true});
 for(const [name,col] of Object.entries(C)){const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',name==='Auto');
  b.onclick=()=>{auto=!col;if(col)box.style.setProperty('--c',col);box.querySelectorAll('.dots button').forEach(x=>x.setAttribute('aria-pressed',x===b))};box.querySelector('.dots').append(b)}
 setInterval(()=>{if(auto&&box.isConnected)box.style.setProperty('--c',list[n=(n+1)%list.length])},3000)}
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
 w.querySelector('button').onclick=()=>{w.remove();old.forEach(x=>x.hidden=['lo','su','nm'].includes(x.id));q('#lf').hidden=true;q('#lo').hidden=false;lock(false)}}

 q('#sw2').onclick=()=>{reg=!reg;say('');q('#nm').hidden=q('#su').hidden=!reg;q('#li').hidden=q('#fp').hidden=reg;q('#ti2').textContent=reg?'Naya account banayein':'Welcome back';q('#sw2').textContent=reg?'Pehle se account hai? Login karein':'Naya account banayein'};
 q('#eye').onclick=()=>{const p=q('#pw'),h=p.type==='password';p.type=h?'text':'password';q('#eye').textContent=h?'Password chhupayein':'Password dikhayein'};
 q('#fp').onclick=()=>{const m=q('#em').value.trim();if(!m)return say('Pehle apna email likhein.');auth.sendPasswordResetEmail(m).then(()=>say('Reset link email par bhej diya hai.'),e=>say(e.message))};
 q('#pw').onkeydown=e=>{if(e.key==='Enter')q(reg?'#su':'#li').click()};
 q('#li').onclick=()=>go(false);q('#su').onclick=()=>go(true);
q('#lo').onclick=()=>auth.signOut().then(()=>say(''));
})();
