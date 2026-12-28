(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),CAP=location.search.includes('cap'),TIHO=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L='en';
const t=()=>T[L];
// ---------- glass tooth frames ----------
const NB=64,NV=40,wide=()=>innerWidth>=820;let kad={},pol={},papka='';
const PK=7,vz=(p,o,kuda)=>{if(p!==papka)return;for(const i in o){const m=new Image;m.onload=()=>{kuda()[i]=m;gryaz=1};m.src='data:image/webp;base64,'+o[i]}};window.KP=(p,o)=>vz(p,o,()=>kad);window.KH=(p,o)=>vz(p,o,()=>pol); // KH: frames in between, pol[i] sits between frame i and the next one
function gruz(){const p=wide()?'w':'s';if(p===papka)return;papka=p;kad={};pol={};let k=0;const F=[];for(const q of'ph')for(let j=0;j<PK;j++)F.push(q+j);const next=()=>{if(p!==papka||k>=F.length)return;const s=document.createElement('script');s.src=`${p}/${F[k++]}.js`;s.onload=()=>{s.remove();next()};s.onerror=next;document.head.append(s)};next();next()}
function gotov(m){if(m&&m.decode){const n=performance.now();if(!(m._t>n-4000)){m._t=n;m.decode().catch(()=>{})}}}
let vp=0;function blizh(i,a,b){for(let d=0;d<b-a;d++){if(kad[i-d]&&i-d>=a)return kad[i-d];if(kad[i+d]&&i+d<b)return kad[i+d]}return null}
function ris(c,v,oborot,sm=0){const x=c.getContext('2d'),w=c.width,h=c.height;x.imageSmoothingQuality='high';let i=Math.floor(v),f=v-i,A,B,P;const na=v>=vp?1:-1;if(c===K)vp=v;
 if(oborot){i=((i%NV)+NV)%NV;A=blizh(NB+i,NB,NB+NV);B=kad[NB+(i+1)%NV];P=A===kad[NB+i]&&pol[NB+i];for(let j=1;j<5;j++){const q=NB+(((i+na*j)%NV)+NV)%NV;gotov(kad[q]);gotov(pol[q])}}
 else{A=blizh(i,0,NB);B=i+1<NB?kad[i+1]:null;P=A===kad[i]&&pol[i];for(let j=1;j<5;j++){const q=i+na*j;if(q>=0&&q<NB){gotov(kad[q]);gotov(pol[q])}}}
 if(P&&B){if(f<.5){B=P;f*=2}else{A=P;f=f*2-1}}
 if(!A)return;const put=m=>{const s=Math.max(w/m.width,h/m.height)*(sm?1.12:1),W=m.width*s,H=m.height*s;x.drawImage(m,(w-W)/2,(wide()?(h-H)*.6:(h-H)*.35)+sm*h,W,H)};x.globalAlpha=1;put(A);if(B&&B!==A&&f>.02){x.globalAlpha=f;put(B);x.globalAlpha=1}}
const K=$('#k'),K2=$('#k2'),GE=$('.ge'),LI=$('.li');let gryaz=1;
function razm(){const d=Math.min(devicePixelRatio||1,2);for(const c of[K,K2]){const r=c.getBoundingClientRect(),w=Math.round(r.width*d),h=Math.round(r.height*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}}gruz();gryaz=1}
// hero state
const S={p:0,cel:0,ug:0,v:0,tyan:0,faza:-1,ug2:0,idet:0,hod:0};
const KON=.86; // past this share of the scroll the tooth is whole and spins under a finger
function faza(p){const f=p<.13?0:p<.40?1:p<KON?2:3;if(f===S.faza)return;S.faza=f;$$('h1 span').forEach((e,i)=>{e.classList.toggle('on',i===f);e.toggleAttribute('aria-hidden',i!==f)});$$('.po span').forEach((e,i)=>e.classList.toggle('on',i===f));}
function geroi(){const p=S.p;faza(p);document.documentElement.style.setProperty('--o',(100*(1-cl((p-.40)/(KON-.40)))).toFixed(1));
 if(p<KON&&Math.abs(S.ug)<.02)ris(K,cl(p/KON)*(NB-1),0);else ris(K,S.ug,1)}
let x0=0,t0=0;
K.addEventListener('pointerdown',e=>{if(S.p<KON)return;S.tyan=1;x0=e.clientX;t0=e.timeStamp;S.v=0;K.setPointerCapture(e.pointerId)});
K.addEventListener('pointermove',e=>{if(!S.tyan)return;const d=(e.clientX-x0)/innerWidth*(wide()?52:30);x0=e.clientX;S.ug+=d;S.v=S.v*.6+d*.4;gryaz=1});
for(const n of['pointerup','pointercancel'])K.addEventListener(n,()=>{S.tyan=0});
let tp=performance.now();function shag(){const nn=performance.now(),dq=Math.min(.05,(nn-tp)/1000);tp=nn;const r=GE.getBoundingClientRect(),max=GE.offsetHeight-LI.offsetHeight;S.cel=cl(-r.top/max);const d=S.cel-S.p;if(Math.abs(d)>.0002){S.p=TIHO?S.cel:S.p+d*(1-Math.exp(-dq*10.5));gryaz=1}
 if(!S.tyan){if(S.p<KON-.01&&S.ug){let q=((S.ug%NV)+NV)%NV;if(q>NV/2)q-=NV;S.ug=Math.abs(q)<.3?0:q*.86;S.v=0;gryaz=1}else if(Math.abs(S.v)>.004){S.ug+=S.v;S.v*=.955;gryaz=1}else if(S.ug%1&&S.p>=KON){const c=Math.round(S.ug);S.ug=Math.abs(c-S.ug)<.01?c:S.ug+(c-S.ug)*.12;gryaz=1}}
 if(gryaz&&r.bottom>-50){geroi()}
 uprav();shapka();gryaz=0;requestAnimationFrame(shag)}
const SH=$('.sh');let py=0;function shapka(){const y=scrollY,vn=y>GE.offsetHeight-innerHeight*.6;if(Math.abs(y-py)>6||!vn){SH.classList.toggle('hid',vn&&y>py);py=y}SH.classList.toggle('fon',vn);let q=1;for(const s of[$('.ge'),$('.gd'),$('.st'),$('.ce'),$('.za'),$('footer')])if(s.getBoundingClientRect().top<44)q=s;const te=q!==1&&(q.matches('.gd,.ce'));SH.classList.toggle('t',te);SH.classList.toggle('w',q!==1&&q.matches('.st,.za,footer'))}
// ---------- tooth map ----------
const DU=$('#du'),ZZ=$('#zz'),BO=$('.bo'),V0=$('.v0'),V1=$('.v1'),V2=$('.v2');let zub=0,chto=-1;
const CEN={kar:[50,1],nerv:[120,2],tre:[150,2],sko:[60,1],kor:[250,2],mud:[90,1]};
function otvet(n,k){const r=n%10;if(r===8&&k!==1)return['mud',...CEN.mud];if(k===1)return['kar',r<4?60:50,1];if(k===0)return['nerv',r<4?120:r<6?150:200,2];if(k===2)return['tre',r<4?130:180,2];return r<6?['sko',...CEN.sko]:['kor',...CEN.kor]}
function karta(){const z=window.ZUBY;ZZ.innerHTML='';for(const n of[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28,38,37,36,35,34,33,32,31,41,42,43,44,45,46,47,48]){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d','M'+z[n].map(q=>(q[0]*1000).toFixed(0)+' '+(q[1]*1846).toFixed(0)).join('L')+'Z');p.dataset.n=n;p.setAttribute('role','button');p.setAttribute('tabindex',0);p.setAttribute('aria-label',t().N(n).join(', '));p.setAttribute('aria-pressed',n===zub);ZZ.append(p)}}
function vyb(n){zub=n;chto=-1;DU.classList.toggle('on',!!n);if(n){const c=window.ZUBY[n],cx=c.reduce((a,q)=>a+q[0],0)/c.length,cy=c.reduce((a,q)=>a+q[1],0)/c.length;BO.style.clipPath='polygon('+c.map(q=>((cx+(q[0]-cx)*1.03)*100).toFixed(2)+'% '+((cy+(q[1]-cy)*1.03)*100).toFixed(2)+'%').join()+')'}vid()}
function vid(){V0.hidden=!!zub;V1.hidden=!(zub&&chto<0);V2.hidden=!(zub&&chto>=0);$$('#zz path').forEach(p=>p.setAttribute('aria-pressed',+p.dataset.n===zub));if(!zub)return;const[a,b]=t().N(zub);for(const h of[$('#zn'),$('#zn2')]){h.textContent=a;const s=document.createElement('small');s.textContent=b;h.append(s)}
 $('#ch').innerHTML='';t().ch.forEach((c,i)=>{const q=document.createElement('button');q.textContent=c;q.onclick=()=>{chto=i;vid()};$('#ch').append(q)});
 if(chto>=0){const[d,c,v]=otvet(zub,chto);$('#di').textContent=t().D[d];$('#ce').textContent=t().cena(c);$('#vi').textContent=t().V(v)}}
ZZ.addEventListener('click',e=>{const n=+e.target.dataset?.n;if(n)vyb(n===zub?0:n)});
ZZ.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const n=+e.target.dataset?.n;if(n){e.preventDefault();vyb(n)}}});
$('#naz').onclick=()=>vyb(0);$('#szub').onclick=()=>{B.a=0;B.sh=1;zap()};
// ---------- hold your finger ----------
const ST=$('.st'),DE=$('#de'),R1=$('#de .r1'),MIN=42,DL=15;let pr=0,shn=-1,tr_=0;
function derzh(a){if(a&&S.hod>=1){S.hod=0}if(S.idet===a)return;S.idet=a;ST.classList.toggle('id',!!a);tekst()}
function tekst(){const m=S.hod*MIN,s=t().S;let i=0;while(i<s.length-1&&m>=s[i+1][0]-.01)i++;const k=!S.idet&&S.hod>0&&S.hod<1?'stop':i;$('#mi').textContent=Math.round(m);if(k!==shn){shn=k;$('#sh').textContent=k==='stop'?t().stop:s[i][1]}$('#det').textContent=S.hod>=1?t().de3:S.idet?t().de1:S.hod>0?t().de2:t().de0;R1.style.strokeDasharray=`${(S.hod*100).toFixed(2)} 100`}
DE.addEventListener('pointerdown',e=>{DE.setPointerCapture(e.pointerId);derzh(1)});for(const n of['pointerup','pointercancel','lostpointercapture','blur'])DE.addEventListener(n,()=>derzh(0));
DE.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();derzh(1)}});DE.addEventListener('keyup',()=>derzh(0));DE.addEventListener('contextmenu',e=>e.preventDefault());
let sk=0,bylo=-1;function uprav(){const n=performance.now(),dt=Math.min(.05,(n-tr_)/1000);tr_=n;sk+=((S.idet?1:0)-sk)*(S.idet?.06:.3);if(sk<.004)sk=0;S.ug2+=sk*dt*7;if(S.idet){S.hod=Math.min(1,S.hod+dt/DL);if(S.hod>=1)derzh(0);tekst()}const r=ST.getBoundingClientRect();if((sk||bylo!==S.ug2||gryaz)&&r.top<innerHeight&&r.bottom>0){ris(K2,S.ug2,1,wide()?0:.035);bylo=S.ug2}}
// ---------- booking ----------
const ZS=$('#zs'),B={sh:0,a:-1,d:-1,t:''},VR=['9:00 am','10:30 am','12:00 pm','2:30 pm','4:00 pm','6:30 pm'];
function dni(){const o=[],n=new Date;for(let i=0;i<6;i++){const d=new Date(n);d.setDate(n.getDate()+i);o.push(d)}return o}
const imya=d=>`${t().mo[d.getMonth()]} ${d.getDate()}`;
function zap(){const q=t();ZS.innerHTML='';const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;ZS.append(e);return e};
 if(B.sh<3){el('p','',[q.q1,q.q2,q.q3][B.sh]);const o=el('div','zo');const kn=(a,b,f)=>{const e=document.createElement('button');if(a){const s=document.createElement('small');s.textContent=a;e.append(s)}e.append(b);e.onclick=()=>{e.classList.add('na');setTimeout(f,TIHO?0:190)};o.append(e)};
  if(B.sh===0)q.A.forEach((a,i)=>kn('',a,()=>{B.a=i;B.sh=1;zap()}));
  if(B.sh===1)dni().forEach((d,i)=>kn(i===0?q.zt:i===1?q.za_:q.dn[d.getDay()],imya(d,i),()=>{B.d=i;B.sh=2;zap()}));
  if(B.sh===2)VR.forEach(v=>kn('',v,()=>{B.t=v;B.sh=3;zap()}));
  if(B.sh>0){const b=el('button','ln',q.naz);b.onclick=()=>{B.sh--;zap()}}}
 else{const g=el('div','go'),d=dni()[B.d],h=document.createElement('h3');h.textContent=q.go;const p=document.createElement('p');p.textContent=q.gp((B.d===0?q.zt:B.d===1?q.za_:q.dn[d.getDay()][0].toUpperCase()+q.dn[d.getDay()].slice(1))+', '+imya(d),B.t);g.append(h,p);const z=document.createElement('p');z.style.fontSize='19px';z.style.opacity=1;const zz=zub&&chto>=0?q.N(zub).join(', ').toLowerCase()+', '+q.ch[chto].toLowerCase():q.A[B.a].toLowerCase();z.textContent=q.gz(zz);g.append(z);const n=document.createElement('p');n.textContent=q.gn;g.append(n);const b=document.createElement('button');b.className='ln';b.textContent=q.esh;b.onclick=()=>{B.sh=0;zap()};g.append(b);h.tabIndex=-1}}
// ---------- language ----------
function yazyk(l){L=l;document.documentElement.lang=l;$$('[data-t]').forEach(e=>{e.textContent=t()[e.dataset.t]});$$('[data-a]').forEach(e=>e.setAttribute('aria-label',t()[e.dataset.a]));$$('.yz button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 $('#cl').innerHTML='';for(const[a,b,c]of t().C){const li=document.createElement('li');for(const[n,x]of[['b',a],['span',c],['small',b]]){const e=document.createElement(n);e.textContent=x;li.append(e)}$('#cl').append(li)}
 shn=-1;karta();vid();tekst();zap()}
$$('.yz button').forEach(b=>b.onclick=()=>yazyk(b.dataset.l));
addEventListener('resize',razm);yazyk(L);razm();
if(CAP){window.S=S;window.API={hero(p,ug=0){S.p=p;S.ug=ug;geroi()},pusto(){const m=kad[NB+NV];if(m){const x=K.getContext('2d'),s=Math.max(K.width/m.width,K.height/m.height);x.drawImage(m,(K.width-m.width*s)/2,(K.height-m.height*s)*.35,m.width*s,m.height*s)}},zub:vyb,chto(i){chto=i;vid()},kad:()=>Object.keys(kad).length,B,zap}}else requestAnimationFrame(shag);
})();
