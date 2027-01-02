(()=>{
const $=id=>document.getElementById(id),src=$('src'),typed=$('typed');if(!src||!typed)return;
/* Remington GAIL (Kruti Dev jaisa layout). Koi key aapke ISM chart se alag ho to yahan badlein */
const K="qwertyuiop[]asdfghjkl;'zxcvbnm,./QWERTYUIOP{}ASDFGHJKL:\"ZXCVBNM<>?`~=-|&".split('');
const V="ु ू म त ज ल न प व च ख् , ं े क ि ह ी र ा स य श् ्र ग ब अ इ द उ ए ण् ध् फ ॅ म् त् ज् ल् न् प् व् च् क्ष् द्व । ै क् थ् ळ भ् श्र ज्ञ स् रू ष् र् ग् ब् ट ठ छ ड ढ झ घ् ृ ् त्र . द्य -".split(' ');
const M=Object.fromEntries(K.map((k,i)=>[k,V[i]]));
const J={'ाे':'ो','ाै':'ौ','ाॅ':'ॉ','अा':'आ','आे':'ओ','आै':'औ','अॅ':'ऑ','अाॅ':'ऑ','एे':'ऐ','एॅ':'ऍ'};
let pend=false;
function apply(t,v){
 if(v==='ि'){pend=true;return t+v}
 if(v==='र्'){const r=t.match(/(?:[क-हळ]्)*[क-हळ][ा-ौंँृॅ]*$/);return r?t.slice(0,r.index)+v+r[0]:t+v}
 const p=pend&&t.endsWith('ि');if(p)t=t.slice(0,-1);
 if(v==='ा'&&t.endsWith('्'))t=t.slice(0,-1);
 else if(J[t.slice(-1)+v])t=t.slice(0,-1)+J[t.slice(-1)+v];
 else t+=v;
 if(p){t+='ि';pend=t.slice(-2,-1)==='्'}else pend=false;
 return t}
const T={
en:{ph1:'Paste the original passage here',ph2:'Type the passage here',go:'Submit passage',hide:'Hide original',show:'Show original',acc:'Accuracy',tot:'Original words',ok:'Correct',wr:'Wrong',mi:'Missed',ex:'Extra',sm:'Punctuation / capital',none:'Paste the original and type your passage first.',list:'Mistakes',
 sample:'Shorthand is a skill that grows with daily practice. Listen carefully, write the outlines clearly and then type the passage without haste.'},
mr:{ph1:'मूळ उतारा येथे पेस्ट करा',ph2:'उतारा येथे टाइप करा',go:'उतारा सादर करा',hide:'मूळ उतारा लपवा',show:'मूळ उतारा दाखवा',acc:'अचूकता',tot:'मूळ शब्द',ok:'बरोबर',wr:'चूक',mi:'सुटलेले',ex:'जादा',sm:'विरामचिन्ह',none:'आधी मूळ उतारा द्या आणि टाइप करा.',list:'चुकांचे विश्लेषण',
 sample:'लघुलेखन हे रोजच्या सरावाने वाढणारे कौशल्य आहे. लक्षपूर्वक ऐका, स्पष्ट लिहा आणि घाई न करता उतारा टाइप करा.'}};
let L='en';const keep={en:['',''],mr:['','']};
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e};
const sel=el('select'),go=el('button'),hide=el('button'),out=el('div');
sel.setAttribute('aria-label','Typing language');sel.append(new Option('English typing','en'),new Option('मराठी (Remington GAIL)','mr'));
go.type=hide.type='button';out.setAttribute('role','status');
const bar=el('p');bar.append(go,' ',hide);typed.parentElement.after(bar,out);
const css=el('style',"#src,#typed{width:100%;box-sizing:border-box;min-height:160px;font-size:18px;line-height:1.8;font-family:Mangal,'Noto Sans Devanagari',sans-serif}.cmp{line-height:2.1;overflow-wrap:anywhere}.cmp del{background:#ffd9d9;color:#8a0000}.cmp ins{background:#ffe9b0;color:#5c3d00;text-decoration:none}.cmp u{background:#d9e8ff;color:#06327a}");document.head.append(css);
function ui(){const t=T[L];src.placeholder=t.ph1;typed.placeholder=t.ph2;go.textContent=t.go;hide.textContent=src.hidden?t.show:t.hide;src.lang=typed.lang=L;out.replaceChildren();
 src.value=keep[L][0]||t.sample;typed.value=keep[L][1]}
sel.onchange=()=>{keep[L]=[src.value,typed.value];L=sel.value;pend=false;ui()};
hide.onclick=()=>{src.hidden=!src.hidden;hide.textContent=T[L][src.hidden?'show':'hide']};
typed.addEventListener('beforeinput',e=>{
 if(L!=='mr')return;
 if(e.inputType!=='insertText'||!e.data){if(!e.inputType.startsWith('insertComposition'))pend=false;return}
 e.preventDefault();let t=typed.value.slice(0,typed.selectionStart);const rest=typed.value.slice(typed.selectionEnd);
 for(const c of e.data)if(Object.hasOwn(M,c))t=apply(t,M[c]);else{t+=c;pend=false}
 typed.value=t+rest;typed.setSelectionRange(t.length,t.length)});
typed.addEventListener('pointerdown',()=>pend=false);
const words=s=>s.normalize('NFC').replace(/[\u200B-\u200D]/g,'').trim().split(/\s+/).filter(Boolean);
const bare=w=>w.toLowerCase().replace(/[.,;:!?'"’‘“”()।\-]/g,'');
function compare(a,b){const n=a.length,m=b.length,d=[...Array(n+1)].map((_,i)=>{const r=new Uint32Array(m+1);r[0]=i;return r});
 for(let j=0;j<=m;j++)d[0][j]=j;
 const c=(i,j)=>a[i-1]===b[j-1]?0:1;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=Math.min(d[i-1][j-1]+c(i,j),d[i-1][j]+1,d[i][j-1]+1);
 const r=[];let i=n,j=m;
 while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+c(i,j)){const x=a[--i],y=b[--j];r.push([x===y?'ok':bare(x)===bare(y)?'sm':'wr',x,y])}
  else if(i&&d[i][j]===d[i-1][j]+1)r.push(['mi',a[--i],'']);else r.push(['ex','',b[--j]])}
 return r.reverse()}
go.onclick=()=>{const t=T[L],a=words(src.value),b=words(typed.value);
 if(!a.length||!b.length){out.textContent=t.none;return}
 const r=compare(a,b),n={ok:0,wr:0,mi:0,ex:0,sm:0};r.forEach(x=>n[x[0]]++);
 const err=n.wr+n.mi+n.ex+n.sm/2,acc=Math.max(0,(a.length-err)/a.length*100).toFixed(1);
 const head=el('h3',`${t.acc}: ${acc}%`),sum=el('p',`${t.tot}: ${a.length} | ${['ok','wr','mi','ex','sm'].map(k=>`${t[k]}: ${n[k]}`).join(' | ')}`),p=el('p'),list=el('ol');p.className='cmp';
 for(const [k,x,y] of r){if(k==='ok')p.append(x);else{if(x)p.append(el('del',x),' ');if(y)p.append(el(k==='sm'?'u':'ins',y));list.append(el('li',`${t[k]}: ${x||'—'} → ${y||'—'}`))}p.append(' ')}
 out.replaceChildren(head,sum,p,el('h4',t.list),list)};
ui();
/* Typing section: Marathi option */
const ti=$('ti'),tp=$('tp'),ts=el('select');ts.id='tlang';ts.setAttribute('aria-label','Typing language');
ts.append(new Option('English typing','en'),new Option('मराठी typing (Remington GAIL)','mr'));$('m1').before(ts,el('br'));
ts.onchange=()=>{const m=ts.value==='mr';pend=false;$('m'+($('area').className==='two'?2:1)).click();ti.lang=tp.lang=$('mt').lang=ts.value;ti.placeholder=m?'येथे टाइप करा':'Yahan type karein';tp.placeholder=m?'मराठी उतारा येथे पेस्ट करा':'Apna passage paste karein'};
ti.addEventListener('beforeinput',e=>{if(ts.value!=='mr')return;
 if(e.inputType!=='insertText'||!e.data){if(!e.inputType.startsWith('insertComposition'))pend=false;return}
 e.preventDefault();let t=ti.value.slice(0,ti.selectionStart);const rest=ti.value.slice(ti.selectionEnd);
 for(const c of e.data)if(Object.hasOwn(M,c))t=apply(t,M[c]);else{t+=c;pend=false}
 ti.value=t+rest;ti.setSelectionRange(t.length,t.length);ti.dispatchEvent(new Event('input'))});
ti.addEventListener('pointerdown',()=>pend=false);$('st').addEventListener('click',()=>pend=false);
if(typeof module!=='undefined')module.exports={apply,M};
})();
