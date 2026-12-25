const I={
msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 3.5a4 4 0 0 1 0 8"/><path d="M22 21a7 7 0 0 0-4-6.3"/>',
tag:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
spark:'<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 3v4M17 5h4"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
loop:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
bolt:'<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
check:'<path d="M20 6L9 17l-5-5"/>',
arrow:'<path d="M5 12h14M13 5l7 7-7 7"/>',
left:'<path d="M19 12H5M11 19l-7-7 7-7"/>',
phone:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5a2.5 2.5 0 0 0-2.5-1.5c-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2a2.5 2.5 0 0 1-2.5-1.5M12 6v2M12 16v2"/>',
send:'<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
plug:'<path d="M12 22v-5M9 8V2M15 8V2M18 8v4a6 6 0 0 1-12 0V8z"/>',
box:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
pause:'<circle cx="12" cy="12" r="10"/><path d="M10 15V9M14 15V9"/>',
hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 0 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
bed:'<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20"/><path d="M6 8v9"/>',
qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
web:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/><path d="M15 15l2 2 3-4"/>',
page:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'
};
document.querySelectorAll('i[data-i]').forEach(e=>{e.innerHTML='<svg viewBox="0 0 24 24">'+(I[e.dataset.i]||'')+'</svg>'});
document.querySelectorAll('.ze').forEach(e=>{try{e.style.setProperty('--L',Math.ceil(e.getTotalLength()))}catch(_){}});

const stage=document.getElementById('stage'),slides=[...document.querySelectorAll('.slide')];
const fit=()=>stage.style.setProperty('--k',Math.min(innerWidth/1920,innerHeight/1080));
addEventListener('resize',fit);fit();
const Q=new URLSearchParams(location.search);
if(Q.has('static'))document.body.classList.add('static');
if(Q.has('clean'))document.body.classList.add('clean');
if(Q.has('notes'))document.body.classList.add('notes');
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const themes=[[[-200,-260],[1250,500],[1500,-200],[300,650]],[[1300,-300],[-150,450],[900,700],[1500,600]],[[600,-350],[1400,350],[-200,650],[-250,-200]],[[-300,300],[1100,-250],[1450,650],[500,700]]];
const blobs=[...document.querySelectorAll('#bg .blob')];
const notes=document.getElementById('notes'),nt=document.getElementById('nt');

/* gán bước: data-steps="sel|sel", nhóm bắt đầu bằng * thì mỗi phần tử một bước */
slides.forEach(s=>{const spec=s.dataset.steps;
 if(spec){let st=1;spec.split('|').forEach(seg=>{const each=seg[0]=='*',els=[...s.querySelectorAll(each?seg.slice(1):seg)];if(!els.length)return;
  els.forEach(e=>{if(!e.hasAttribute('data-a'))e.setAttribute('data-a','rise');e.dataset.s=each?st++:st});if(!each)st++})}
 s.querySelectorAll('[data-a]').forEach(e=>{e._d0=parseInt(e.style.getPropertyValue('--d'))||0;if(e.dataset.s)return;
  const p=e.parentElement.closest('[data-s]');if(p&&s.contains(p)){e.dataset.s=p.dataset.s;e._p=p}})});

let cur=0,step=0;
const maxStep=s=>Math.max(0,...[...s.querySelectorAll('[data-s]')].map(e=>+e.dataset.s));
function show(k){const s=slides[cur];step=k;
 const g={};s.querySelectorAll('[data-s]').forEach(e=>{if(!e._p)(g[e.dataset.s]=g[e.dataset.s]||[]).push(e)});
 Object.values(g).forEach(els=>els.sort((a,b)=>a._d0-b._d0).forEach((e,r)=>e._r=r));
 s.querySelectorAll('[data-s]').forEach(e=>{const n=+e.dataset.s,was=e.classList.contains('wait');e.classList.toggle('wait',n>k);
  e._d=e._p?Math.max(0,(e._p._d||0)+e._d0-e._p._d0):e._r*140;if(n<=k&&was)e.style.setProperty('--d',e._d)});
 rail6(s);cu(s);
 if(!Q.has('static')&&k>0){const inp=s.querySelector(`[data-s="${k}"] input`);if(inp)setTimeout(()=>inp.focus({preventScroll:true}),400)}}

/* số minh hoạ chạy tăng dần */
function cu(s){const f=(e,n)=>e.textContent=Math.round(n).toLocaleString('vi-VN')+(e.dataset.s2||'');
 document.querySelectorAll('.zcu').forEach(e=>{const T=+e.dataset.v;
  if(!s.contains(e)||e.closest('.wait')){e._on=0;f(e,0);return}
  if(Q.has('static')){f(e,T);return}
  if(e._on)return;e._on=1;const t0=performance.now()+350,d=1500;
  const tick=t=>{if(!e._on)return;const p=Math.max(0,Math.min(1,(t-t0)/d));f(e,T*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)})}

/* slide Theo chân một tin nhắn: thanh chạy tới trạm vừa mở */
function rail6(s){if(s.id!=='s6r')return;const ns=[...s.querySelectorAll('.z6n')],k=[...s.querySelectorAll('.z6c')].filter(e=>!e.classList.contains('wait')).length;
 ns.forEach((n,i)=>{n.classList.toggle('done',i<k-1);n.classList.toggle('cur',i===k-1)});
 const x=k?parseFloat(ns[k-1].style.left):96,f=s.querySelector('.z6f');if(f)f.style.transform=`scaleX(${k?(x-170)/1580:0})`}

function go(n,atEnd){n=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,i)=>{s.classList.toggle('active',i===n);s.classList.toggle('prev',i<n)});cur=n;
 document.getElementById('ci').textContent=String(n+1).padStart(2,'0');document.getElementById('ct').textContent=slides.length;document.getElementById('cs').textContent=slides[n].dataset.sec||'';
 document.getElementById('prog').style.width=((n+1)/slides.length*100)+'%';
 themes[n%themes.length].forEach((p,i)=>{if(blobs[i])blobs[i].style.transform=`translate(${p[0]}px,${p[1]}px)`});
 const note=slides[n].dataset.note||'';nt.textContent=note;notes.classList.toggle('has',!!note);
 history.replaceState(null,'',location.pathname+location.search+'#'+(n+1));
 slides[n].querySelectorAll('[data-s]').forEach(e=>e.classList.add('wait'));
 if(document.activeElement&&document.activeElement.tagName==='INPUT')document.activeElement.blur();
 show(Q.has('static')?99:atEnd?maxStep(slides[n]):Q.has('step')?+Q.get('step'):0)}
function next(){step<maxStep(slides[cur])?show(step+1):cur<slides.length-1&&go(cur+1)}
function prev(){step>0?show(step-1):cur>0&&go(cur-1,true)}

/* slide Con số của Nguyên Hà */
const F=['f1','f2','f3'].map(id=>document.getElementById(id));
const fmt=x=>x.toLocaleString('vi-VN',{maximumFractionDigits:1});
function calc(){if(!F[0])return;const v=F.map(f=>f.value===''?null:Math.max(0,+f.value));LS.set('nguyenha-s4',F.map(f=>f.value));
 const [a,b,c]=v;
 document.getElementById('r1').textContent=a!=null?fmt(a*26):'?';
 document.getElementById('r2').textContent=(a!=null&&c!=null)?(a*c>=60?fmt(a*c/60)+' giờ':fmt(a*c)+' phút'):'?';
 document.getElementById('r3').textContent=(a!=null&&b!=null)?fmt(Math.round(a*b/100))+' đơn':'?';
 const w=document.getElementById('w1');
 if(w)w.innerHTML=(a!=null||b!=null||c!=null)?[a!=null?fmt(a)+' đơn mỗi ngày':null,b!=null?fmt(b)+'% là khách quen':null,c!=null?fmt(c)+' phút để nhập một đơn':null].filter(Boolean).join(', ')+'.':'Con số vừa điền<br>sẽ hiện ở đây.'}
const EX=['350','80','3'],saved=LS.get('nguyenha-s4');
(Array.isArray(saved)&&saved.some(v=>v!==''&&v!=null)?saved:EX).forEach((v,i)=>{if(F[i]&&v!=null)F[i].value=v});
F.forEach(f=>f&&f.addEventListener('input',calc));calc();

const start=parseInt(Q.get('s')||location.hash.slice(1)||'1',10)-1;go(isNaN(start)?0:start);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.key==='Enter'){e.preventDefault();e.target.blur();next()}else if(e.key==='Escape')e.target.blur();return}
 if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();next()}
 else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(e.key)){e.preventDefault();prev()}
 else if(e.key=='Home')go(0);else if(e.key=='End')go(slides.length-1,true);
 else if(e.key=='f'||e.key=='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
 else if(e.key=='t'||e.key=='T')document.body.classList.toggle('clean');
 else if(e.key=='n'||e.key=='N')document.body.classList.toggle('notes');
 else if((e.key=='r'||e.key=='R')&&F[0]&&slides[cur].contains(F[0])){F.forEach(f=>f.value='');calc()}
 else if((e.key=='v'||e.key=='V')&&F[0]&&slides[cur].contains(F[0])){F.forEach((f,i)=>f.value=EX[i]);calc()}});
document.getElementById('nx').onclick=e=>{e.stopPropagation();next()};
document.getElementById('pv').onclick=e=>{e.stopPropagation();prev()};
stage.addEventListener('click',e=>{if(e.target.closest('input,label,#hud'))return;const r=stage.getBoundingClientRect();(e.clientX-r.left)<r.width*.12?prev():next()});
stage.addEventListener('contextmenu',e=>{e.preventDefault();prev()});
let tx=null;stage.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)dx<0?next():prev();tx=null});
stage.addEventListener('mousemove',e=>{const r=stage.getBoundingClientRect();stage.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);stage.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)});
document.querySelectorAll('.glass.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');el.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*12+'deg')});el.addEventListener('mouseleave',()=>{el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')})});
