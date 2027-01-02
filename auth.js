// Apni Firebase web app ki values yahan paste karein
const FB={apiKey:"AIzaSyBlhKq0GqBJ25Sj9HArYki4N9mVp1yQ39c",authDomain:"stenolipi-ccebf.firebaseapp.com",projectId:"stenolipi-ccebf",appId:"1:860590059338:web:9a20eeac0f599d2d879bb3"};
(()=>{
const box=document.createElement('div');
 box.id='auth';
 const chips=['learn','practice','excel'].map((w,i)=>window.DATA&&(DATA[w]||DATA[w+'-se-d'])?`<div class="chip c${i}"><img src="${(DATA[w]||DATA[w+'-se-d']).img}" alt=""><span>${w}</span></div>`:'').join('');
 box.innerHTML=`<style>
@import url('https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&display=swap');
#auth{position:fixed;inset:0;z-index:999;overflow:auto;display:grid;place-items:center;padding:16px;box-sizing:border-box;background:radial-gradient(circle at 50% 30%,#6b4a32,#24160d 75%);color:#1c2a6b;font-family:Kalam,cursive;perspective:1600px}
#auth [hidden]{display:none!important}
#auth .book{position:relative;width:min(350px,90vw);height:540px;transform-style:preserve-3d;transition:transform 1.1s;animation:come 1.4s cubic-bezier(.2,.8,.2,1) both}
@keyframes come{from{transform:translateY(90vh) rotate(-18deg) rotateX(50deg)}}
#auth .pg,#auth .cover,#auth .leaf{position:absolute;inset:0;box-sizing:border-box;border-radius:4px 14px 14px 4px}
#auth .pg,#auth .leaf{background:linear-gradient(90deg,#0003,transparent 24px,transparent 38px,#d9606e 38px 40px,transparent 40px),repeating-linear-gradient(#fdf8e9 0 33px,#b9c7e4 33px 34px)}
#auth .pg{padding:28px 22px 20px 52px;overflow:auto;box-shadow:5px 5px 0 #e8dfc4,9px 9px 0 #3a1f12,0 30px 60px #000a}
#auth .cover{z-index:3;border:0;cursor:pointer;transform-origin:left;transition:transform 1.3s cubic-bezier(.6,.05,.3,1),visibility 0s 1.3s;color:#f0cf7a;background:linear-gradient(90deg,#2a0d0d 24px,#000 26px,#6e1f22 30px,#501417);box-shadow:inset 0 0 0 10px #0002,inset 0 0 0 12px #f0cf7a66,8px 14px 40px #000a;font:700 34px/1.5 Kalam,cursive}
#auth .cover small{display:block;font-size:17px;font-weight:400}
#auth .cover svg{display:block;width:170px;margin:18px auto;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-dasharray:500;animation:draw 2.5s 1s both}
@keyframes draw{from{stroke-dashoffset:500}}
#auth.open .cover{transform:rotateY(-165deg);visibility:hidden}
@media(min-width:800px){#auth.open .book{transform:translateX(50%)}#auth.open .cover{visibility:visible}}
#auth .leaf{z-index:2;transform-origin:left;backface-visibility:hidden;visibility:hidden;pointer-events:none;box-shadow:0 0 30px #0006}
#auth .leaf.turn{animation:turn .9s ease-in-out}
@keyframes turn{from{visibility:visible;transform:none}to{visibility:visible;transform:rotateY(-140deg)}}
#auth .brand{font-size:22px;font-weight:700}#auth h2{margin:14px 0;font:700 34px/1.4 Kalam,cursive}
#auth:not(.form) #ti2,#auth:not(.form) #lf,#auth.form #menu,#auth #lf[hidden]~#menu{display:none}
#auth.open .w{animation:write 1.6s .7s steps(22) both}
@keyframes write{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -5% 0 0)}}
#auth button:not(.cover){font:700 20px Kalam,cursive;color:#1c2a6b;background:none;border:2px solid #1c2a6b;border-radius:40% 12px 45% 14px/14px 45% 12px 40%;padding:8px 16px;width:100%;margin:14px 0 0;box-shadow:none}
#auth button:not(.cover):hover{background:#ffe86b88}
#auth #sw2{border:0;font-size:17px;text-decoration:underline}
#auth .f{position:relative;height:50px;margin-top:14px;border-bottom:2px dotted #1c2a6b88}
#auth .f input,#auth .ink{position:absolute;inset:0;width:100%;box-sizing:border-box;margin:0;padding:0 4px;border:0;background:none;outline:0;font:400 26px/50px Kalam,cursive}
#auth .f input{color:transparent;caret-color:transparent}
#auth .f input::placeholder{color:#1c2a6b77;font-size:19px}
#auth .ink{pointer-events:none;white-space:pre;overflow:hidden;color:#1c2a6b}
#auth .ink b{display:inline-block;font-weight:400;animation:pen .35s ease-out both}
@keyframes pen{from{clip-path:inset(0 100% 0 0);opacity:.3;filter:blur(1px)}to{clip-path:inset(-20% -20% -20% 0)}}
#auth .f:focus-within{border-color:#d9606e}
#auth .f:focus-within .ink:after{content:'✒';display:inline-block;color:#d9606e;animation:nib .5s infinite alternate}
@keyframes nib{to{transform:translate(2px,-4px) rotate(8deg)}}
#auth #lm{color:#b3202f;font-size:17px;min-height:1.5em}
#auth .ok{font-size:64px;color:#d9606e}
@media(prefers-reduced-motion:reduce){#auth *{animation:none!important;transition:none!important}}
</style>
<div class="book"><div class="pg"><div class="brand w">steno लिपी</div><h2 id="ti2" class="w">Welcome Back</h2>
<div id="lf"><div class="f"><input id="nm" placeholder="Username" aria-label="Username" autocomplete="username" autocapitalize="none"></div><div class="f"><input id="pw" type="password" placeholder="Password" aria-label="Password"></div><div class="f" hidden><input id="pw2" type="password" placeholder="Confirm Password" aria-label="Confirm Password" autocomplete="new-password" hidden></div>
<button id="li">Login</button><button id="su" hidden>Sign Up</button>
<button id="sw2" type="button">Naya account? Sign Up</button></div>
<div id="menu"><h2 class="w">Meri shorthand diary</h2><button id="cl" type="button">Login</button><button id="cs" type="button">Sign Up</button></div>
<p id="lm" class="w" role="status"></p><button id="lo" hidden>Logout</button></div>
<div class="leaf"></div>
<button class="cover" type="button">Shorthand<br>Diary<svg viewBox="0 0 170 50" aria-hidden="true"><path d="M8 35C30 0 55 5 60 25s-20 20-14 2 35-18 56-6 30 20 44 2q8-10 18-6"/></svg><small>kholne ke liye click karein</small></button></div>`;
 let wake;const lit=new Promise(r=>wake=r);
 {const $q=s=>box.querySelector(s),leaf=$q('.leaf');
 const turn=()=>{leaf.classList.remove('turn');leaf.offsetWidth;leaf.classList.add('turn');box.querySelectorAll('.pg .w').forEach(e=>{e.style.animationName='none';e.offsetWidth;e.style.animationName=''})};
 box.querySelectorAll('.f input').forEach(i=>{const ink=document.createElement('div');ink.className='ink';ink.setAttribute('aria-hidden','true');i.after(ink);
  i.draw=()=>{const v=i.type==='password'?'✱'.repeat(i.value.length):i.value,c=ink.children;
   let n=0;while(n<c.length&&c[n].textContent===v[n])n++;while(c.length>n)ink.lastChild.remove();
   for(const ch of v.slice(n)){const s=document.createElement('b');s.textContent=ch===' '?'\u00a0':ch;s.style.transform=`translateY(${Math.random()*3-1.5}px) rotate(${Math.random()*8-4}deg)`;ink.append(s)}
   i.parentElement.hidden=i.hidden;ink.scrollLeft=ink.scrollWidth};
  i.addEventListener('input',i.draw)});
 const redraw=()=>box.querySelectorAll('.f input').forEach(i=>i.draw());
 $q('.cover').onclick=()=>{box.classList.add('open');wake()};
 const choose=sign=>{turn();box.classList.add('form');if($q('#su').hidden===sign)$q('#sw2').click();redraw()};
 $q('#cl').onclick=()=>choose(false);$q('#cs').onclick=()=>choose(true);
 $q('#sw2').addEventListener('click',()=>{turn();setTimeout(redraw)});
 $q('#lm').addEventListener('animationend',e=>e.target.style.animationDelay='0s')}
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
