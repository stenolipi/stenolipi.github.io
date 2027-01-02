// Apni Firebase web app ki values yahan paste karein
const FB={apiKey:"AIzaSyBlhKq0GqBJ25Sj9HArYki4N9mVp1yQ39c",authDomain:"stenolipi-ccebf.firebaseapp.com",projectId:"stenolipi-ccebf",appId:"1:860590059338:web:9a20eeac0f599d2d879bb3"};
(()=>{
const box=document.createElement('div');
 box.id='auth';
 const chips=['learn','practice','excel'].map((w,i)=>window.DATA&&(DATA[w]||DATA[w+'-se-d'])?`<div class="chip c${i}"><img src="${(DATA[w]||DATA[w+'-se-d']).img}" alt=""><span>${w}</span></div>`:'').join('');
 box.innerHTML=`<style>
#auth{position:fixed;inset:0;z-index:999;overflow:auto;display:grid;place-items:center;padding:20px;box-sizing:border-box;background:#101a4a;color:#17214d;font-family:system-ui,sans-serif;perspective:1200px}
#auth [hidden]{display:none!important}
#auth canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#auth .card{position:relative;width:min(380px,100%);box-sizing:border-box;padding:30px 24px 22px 50px;border-radius:6px 18px 18px 6px;background:linear-gradient(90deg,transparent 36px,#e0566b 36px 38px,transparent 38px),repeating-linear-gradient(#fbfcff 0 31px,#cdd9f5 31px 32px);box-shadow:0 30px 70px #0008;transform-origin:left center;transform:rotateX(var(--x,0deg)) rotateY(var(--y,0deg));transition:transform .15s;animation:open 1s cubic-bezier(.2,.8,.2,1) both}
#auth .card.flip{animation:flip .7s ease-in-out}
@keyframes open{from{transform:rotateY(-100deg);opacity:0}}
@keyframes flip{50%{transform:rotateY(-90deg)}}
#auth .brand{font:italic 700 20px Georgia,serif}
#auth h2{margin:10px 0 14px;font:700 30px/1.3 Georgia,serif}
#auth svg{display:block;width:150px;height:28px;margin:-14px 0 8px;fill:none;stroke:#e0566b;stroke-width:3;stroke-linecap:round}
#auth svg path{stroke-dasharray:400;animation:write 2s .6s both}
@keyframes write{from{stroke-dashoffset:400}}
#auth input{width:100%;box-sizing:border-box;margin:0 0 14px;padding:10px 4px;font-size:17px;color:#17214d;background:#fbfcffcc;border:0;border-bottom:2px solid #17214d55;border-radius:0;outline:0;transition:.3s}
#auth input:focus{border-color:#e0566b;transform:translateX(6px);box-shadow:0 8px 14px -10px #e0566b}
#auth #li,#auth #su,#auth #lo,#auth #in{position:relative;overflow:hidden;width:100%;padding:13px;border:0;border-radius:30px;font-weight:700;font-size:16px;color:#fff;background:#17214d}
#auth #li:after,#auth #su:after{content:'';position:absolute;top:0;bottom:0;width:40px;left:-60px;background:#ffffff55;transform:skewX(-20deg);animation:shine 3s infinite}
@keyframes shine{60%,100%{left:120%}}
#auth .link{display:block;margin:10px auto 0;padding:6px;background:none;border:0;box-shadow:none;color:#17214d;text-decoration:underline}
#auth #lm{min-height:1.5em;margin:8px 0;font-size:14px;color:#a3162d;text-align:center}
#auth .ok{width:110px;margin:16px auto;padding:10px;border:4px double #e0566b;border-radius:10px;color:#e0566b;font:700 40px Georgia,serif;text-align:center;transform:rotate(-12deg);animation:stamp .5s both}
@keyframes stamp{from{transform:scale(3) rotate(15deg);opacity:0}}
@media(prefers-reduced-motion:reduce){#auth *,#auth *:after{animation:none!important;transition:none!important}}
</style>
<canvas aria-hidden="true"></canvas>
<div class="card"><div class="brand">steno लिपी</div><h2 id="ti2">Welcome Back</h2><svg viewBox="0 0 150 28" aria-hidden="true"><path d="M4 20C20 2 34 4 40 14s-10 12-8 2 22-10 38-4 26 12 40 0q14-10 34 4"/></svg>
<div id="lf"><input id="nm" placeholder="Username" aria-label="Username" autocomplete="username" autocapitalize="none"><input id="pw" type="password" placeholder="Password" aria-label="Password"><input id="pw2" type="password" placeholder="Confirm Password" aria-label="Confirm Password" autocomplete="new-password" hidden>
<button id="li">Login</button><button id="su" hidden>Sign Up</button>
<button class="link" id="sw2" type="button">Naya account? Sign Up</button></div>
<p id="lm" role="status"></p><button id="lo" hidden>Logout</button></div>`;
 const lit=Promise.resolve();
 {const card=box.querySelector('.card'),cv=box.querySelector('canvas'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,S=[];
 const add=(x,y,col)=>{const r=()=>Math.random()*120-60;S.push({p:[x,y,x+r(),y+r(),x+r(),y+r(),x+r(),y+r()],t:0,col});if(S.length>60)S.shift()};
 const at=(p,i,t)=>{const u=1-t;return u*u*u*p[i]+3*u*u*t*p[i+2]+3*u*t*t*p[i+4]+t*t*t*p[i+6]};
 let f=0;const draw=()=>{requestAnimationFrame(draw);if(!box.isConnected)return;
  if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}
  if(++f%14===0)add(Math.random()*cv.width,Math.random()*cv.height,'#8fb4ff');
  g.clearRect(0,0,cv.width,cv.height);g.lineCap='round';g.lineWidth=3;
  for(const s of S){s.t+=.012;const e=Math.min(s.t,1);g.globalAlpha=Math.max(0,Math.min(1,2.5-s.t))*.7;g.strokeStyle=g.fillStyle=s.col;g.beginPath();g.moveTo(s.p[0],s.p[1]);
   for(let t=.05;t<=e;t+=.05)g.lineTo(at(s.p,0,t),at(s.p,1,t));g.stroke();
   if(s.t<1){g.beginPath();g.arc(at(s.p,0,e),at(s.p,1,e),4,0,7);g.fill()}}};
 if(!still){draw();
  box.addEventListener('pointermove',e=>{card.style.setProperty('--y',(e.clientX/innerWidth-.5)*10+'deg');card.style.setProperty('--x',(.5-e.clientY/innerHeight)*8+'deg')});
  box.addEventListener('pointerdown',e=>add(e.clientX,e.clientY,'#ff8095'));
  box.addEventListener('input',e=>{const r=e.target.getBoundingClientRect();add(Math.random()<.5?r.left:r.right,r.top+r.height/2,'#ff8095')});
  box.addEventListener('click',e=>{if(e.target.id!=='sw2')return;card.classList.remove('flip');card.offsetWidth;card.classList.add('flip')})}}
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
  say('');fresh?won(d):lit.then(()=>setTimeout(()=>lock(false),900));fresh=false;
 }catch(e){say('Check nahi ho paya: '+e.message)}
}
auth.onAuthStateChanged(u=>{if(!signing)check(u)});
const go=async create=>{const name=q('#nm').value.trim().toLowerCase(),pw=q('#pw').value;
 if(!/^[a-z0-9._-]{3,30}$/.test(name)&&!(!create&&name.includes('@')))return say('Username 3 se 30 akshar ka ho: a-z, 0-9, dot, dash (space nahi).');
 if(pw.length<6)return say('Password kam se kam 6 akshar ka ho.');
 if(create&&pw!==q('#pw2').value)return say('Dono password same nahi hain.');
 say('Ruk jaiye...');signing=true;fresh=true;
 try{const r=await auth[create?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](name.includes('@')?name:name+'@stenolipi.local',pw);say('');if(create)await r.user.updateProfile({displayName:name});await check(r.user)}
 catch(e){say(e.code==='auth/email-already-in-use'?'Yeh username pehle se liya hua hai.':/credential|password|user-not-found/.test(e.code)?'Username ya password galat hai.':e.message)}signing=false};
let reg=false;
function won(d){const c=q('.card'),old=[...c.children];old.forEach(x=>x.hidden=true);
 const w=document.createElement('div');w.innerHTML='<div class="ok">✓</div><h2>Access granted</h2><p></p><button id="in" type="button">Dashboard kholein</button>';
 w.querySelector('p').textContent='Signed in as '+d.email.replace('@stenolipi.local','');c.append(w);
 w.querySelector('button').onclick=()=>{w.remove();old.forEach(x=>x.hidden=['lo','su'].includes(x.id));q('#lf').hidden=true;q('#lo').hidden=false;lock(false)}}

 q('#sw2').onclick=()=>{reg=!reg;say('');q('#pw').value=q('#pw2').value='';q('#pw2').hidden=q('#su').hidden=!reg;q('#li').hidden=reg;q('#ti2').textContent=reg?'Create Account':'Welcome Back';q('#sw2').textContent=reg?'Account hai? Login':'Naya account? Sign Up'};
 q('#pw').onkeydown=q('#pw2').onkeydown=e=>{if(e.key==='Enter')q(reg?'#su':'#li').click()};
 q('#li').onclick=()=>go(false);q('#su').onclick=()=>go(true);
q('#lo').onclick=()=>auth.signOut().then(()=>say(''));
})();
