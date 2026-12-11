// @ts-nocheck
/* eslint-disable */
/*
 * Landing page behaviour: hero arrows, shortlist board, counsellor chat, pinned scroll funnel,
 * ledger, closing route loop and the pause-motion control.
 * Ported directly from the approved reference (disha-landing.html) so the motion matches exactly.
 * Forms and dialogs are React components, not part of this file.
 * initLanding() returns a disposer so React strict mode and route changes leave no listeners behind.
 */
export function initLanding(): () => void {
const AC=new AbortController(),sig=AC.signal,obs=[];let dead=false;
const ON=(t,type,fn,o)=>t.addEventListener(type,fn,Object.assign({},typeof o==='object'?o:{capture:!!o},{signal:sig}));
const IO=(cb,o)=>{const x=new IntersectionObserver(cb,o);obs.push(x);return x};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RD=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
let PAUSED=false;try{PAUSED=localStorage.getItem('disha.pause')==='1'}catch(e){}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const sleep=ms=>new Promise(r=>setTimeout(r,RD?Math.min(ms,120):ms));

/* Pause motion */
const mp=$('#mpause');
const applyPause=()=>{document.documentElement.classList.toggle('paused',PAUSED);mp.setAttribute('aria-pressed',PAUSED);mp.setAttribute('aria-label',PAUSED?'Play animations':'Pause animations')};
if(RD)mp.hidden=true;
ON(mp,'click',()=>{PAUSED=!PAUSED;try{localStorage.setItem('disha.pause',PAUSED?'1':'0')}catch(e){}applyPause();document.dispatchEvent(new Event('motionchange'))});
applyPause();

/* Toast */
const toastEl=$('#toast');let tT;
const toast=m=>{toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>toastEl.classList.remove('show'),2200)};

/* Ledger */
$$('.rh').forEach(b=>ON(b,'click',()=>{const row=b.closest('.row');const o=!row.classList.contains('open');row.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));

/* Reveal: used on a few headings and panels only */
const io=IO(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;
  const sib=[...t.parentElement.children].filter(x=>x.classList.contains('rv'));
  t.style.setProperty('--d',Math.min(Math.max(sib.indexOf(t),0),4)*70+'ms');
  requestAnimationFrame(()=>{t.classList.add('in');t.classList.remove('pre')});io.unobserve(t)}),{threshold:.08,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight*.92){el.classList.add('pre');io.observe(el)}});


/* Hero background: arrows travelling along route lines */
(function(){
  const svg=$('#hbg');if(!svg)return;
  const rs=$$('.hr',svg).map((g,i)=>{const p=$('.hb',g),t=$('.ht',g),a=$('.ha',g),L=p.getTotalLength();return {t,a,L,off:i*.31,dur:[11,13,15,12,14,16][i]*1000,trail:Math.min(L*.28,420)}});
  let vis=true,start=performance.now();
  function frame(now,still){
    rs.forEach(r=>{
      const cyc=still?.62:(((now-start)/r.dur)+r.off)%1;
      const pos=cyc*(r.L+r.trail),head=Math.min(pos,r.L);
      const pt=r.t.getPointAtLength(head),pb=r.t.getPointAtLength(Math.max(head-1,0)),pa=r.t.getPointAtLength(Math.min(head+1,r.L));
      const ang=Math.atan2(pa.y-pb.y,pa.x-pb.x)*180/Math.PI;
      r.a.setAttribute('transform',`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      const fade=pos<r.L?Math.min(1,pos/120):Math.max(0,1-(pos-r.L)/(r.trail*.6));
      r.a.style.opacity=fade.toFixed(2);r.t.style.opacity=(.5*fade).toFixed(2);
      r.t.style.strokeDasharray=`${r.trail} ${r.L+r.trail}`;r.t.style.strokeDashoffset=r.trail-pos;
    });
  }
  if(RD){frame(0,true);return}
  IO(es=>{vis=es[0].isIntersecting;if(vis)requestAnimationFrame(tick)}).observe($('#top'));
  function tick(now){if(!vis||PAUSED||dead)return;frame(now);requestAnimationFrame(tick)}
  ON(document,'motionchange',()=>{PAUSED?frame(0,true):requestAnimationFrame(tick)});
  if(PAUSED)frame(0,true);
  requestAnimationFrame(tick);
})();

/* Closing route: an arrow travels the line again and again */
(function(){
  const svg=$('#rbig'),draw=$('#rdraw'),tip=$('#rtip'),L=draw.getTotalLength(),END=1440;
  const endLen=(()=>{let lo=0,hi=L;for(let i=0;i<30;i++){const m=(lo+hi)/2;draw.getPointAtLength(m).x<END?lo=m:hi=m}return lo})();
  const trail=endLen*.5,total=endLen+trail,DUR=6500,HOLD=.12;
  let vis=false,start=performance.now();
  function frame(now,still){
    const c=still?.6:((now-start)/DUR)%1,u=Math.min(1,c/(1-HOLD)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    const pos=e*total,head=Math.min(pos,endLen);
    const p=draw.getPointAtLength(head),a=draw.getPointAtLength(Math.max(head-1,0)),b=draw.getPointAtLength(Math.min(head+1,L));
    tip.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI).toFixed(1)})`);
    const fadeOut=pos>endLen?Math.max(0,1-(pos-endLen)/(trail*.5)):1,fadeIn=Math.min(1,pos/90);
    tip.style.opacity=(fadeOut*fadeIn).toFixed(2);
    draw.style.strokeDasharray=`${trail} ${L+trail}`;draw.style.strokeDashoffset=trail-pos;
    draw.style.opacity=(fadeOut*fadeIn).toFixed(2);
  }
  if(RD){draw.style.strokeDasharray='none';draw.style.opacity=1;frame(0,true);draw.style.strokeDasharray='none';tip.style.opacity=1;return}
  function tick(now){if(!vis||PAUSED||dead)return;frame(now);requestAnimationFrame(tick)}
  ON(document,'motionchange',()=>{if(PAUSED)frame(0,true);else{start=performance.now();requestAnimationFrame(tick)}});
  if(PAUSED)frame(0,true);
  IO(es=>{vis=es[0].isIntersecting;if(vis){start=performance.now();requestAnimationFrame(tick)}}).observe(svg);
})();

/* ---------- Hero shortlist board ---------- */
const PROFILES={
  student:{profile:'Class 12, Commerce. Wants a career in finance and would like to stay in the home state.',items:[
    {c:'UG',lv:'Undergraduate',m:'Full-time',t:'B.Com (Finance)',u:'Riverside University',d:'3 years',s:'ok'},
    {c:'UG',lv:'Undergraduate',m:'Full-time',t:'BBA',u:'Lakeview Institute of Management',d:'3 years',s:'ok'},
    {c:'UG',lv:'Undergraduate',m:'Full-time',t:'BA Economics',u:'Kestrel College',d:'3 years',s:'confirm',n:'Confirm Class 12 maths'},
    {c:'UG',lv:'Undergraduate',m:'Full-time',t:'BBA in Banking',u:'Harbour University',d:'3 years',s:'ok'},
    {c:'DIP',lv:'Diploma',m:'Full-time',t:'Diploma in Accounting',u:'Meridian Polytechnic',d:'1 year',s:'ok'},
    {c:'CRT',lv:'Certificate',m:'Online',t:'Certificate in Financial Markets',u:'Summit Academy',d:'6 months',s:'confirm',n:'Counsellor to confirm'}]},
  pro:{profile:'Five years in operations. Wants to move into management while continuing to work full time.',items:[
    {c:'PG',lv:'Postgraduate',m:'Online',t:'MBA (Online)',u:'Summit Open University',d:'2 years',s:'ok'},
    {c:'PG',lv:'Postgraduate',m:'Weekend',t:'Executive MBA',u:'Lakeview Institute of Management',d:'1 year',s:'confirm',n:'Confirm work experience'},
    {c:'PGD',lv:'PG Diploma',m:'Weekend',t:'PG Diploma in Business Analytics',u:'Harbour Institute',d:'12 months',s:'ok'},
    {c:'PG',lv:'Postgraduate',m:'Online',t:'MBA in Operations',u:'Riverside University',d:'2 years',s:'ok'},
    {c:'CRT',lv:'Certificate',m:'Online',t:'Certificate in Project Management',u:'Meridian Academy',d:'6 months',s:'ok'},
    {c:'PGD',lv:'PG Diploma',m:'Evening',t:'PG Diploma in Supply Chain',u:'Kestrel Institute',d:'12 months',s:'confirm',n:'Counsellor to confirm'}]}
};
const cardsEl=$('#cards'),listEl=$('#list'),countEl=$('#count'),runBtn=$('#run'),seg=$('#seg');
let prof='student',state=[],touched=false,runToken=0,cardEls=[],tiEls=[];
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

function renderBoard(){
  const P=PROFILES[prof];state=P.items.map(()=>null);
  $('#profText').textContent=P.profile;
  $$('.pc',cardsEl).forEach(n=>n.remove());
  cardEls=P.items.map((it,i)=>{
    const b=document.createElement('button');b.type='button';b.className='pc';b.dataset.i=i;b.dataset.s='idle';
    b.style.setProperty('--n',i);b.style.setProperty('--z',[0,8,0,10,0,6][i]+'px');
    b.innerHTML=`<span class="pc-top"><i class="pill">${esc(it.lv)}</i><span>${esc(it.m)}</span></span><b class="pc-t">${esc(it.t)}</b><span class="pc-u">${esc(it.u)}</span><span class="pc-b"><span class="dur">${esc(it.d)}</span><span class="st"><span class="ck"></span><span class="stx">Check eligibility</span></span></span>`;
    cardsEl.appendChild(b);return b});
  listEl.innerHTML='';
  tiEls=P.items.map((it,i)=>{
    const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.className='ti';b.dataset.s='idle';
    b.innerHTML=`<span class="av">${it.c}<b></b></span><span class="tx"><b>${esc(it.t)}</b><small>Not checked yet</small></span><time>${esc(it.d)}</time>`;
    listEl.appendChild(b);return b});
  cardEls.forEach((el,i)=>{
    ON(el,'click',()=>{touched=true;runToken++;toggle(i)});
    ON(el,'pointerenter',()=>hl(i,true));ON(el,'pointerleave',()=>hl(i,false));
    ON(el,'focus',()=>hl(i,true));ON(el,'blur',()=>hl(i,false));
    ON(tiEls[i],'click',()=>{touched=true;runToken++;toggle(i)});
    ON(tiEls[i],'pointerenter',()=>hl(i,true));ON(tiEls[i],'pointerleave',()=>hl(i,false));
  });
  update();requestAnimationFrame(()=>requestAnimationFrame(layoutRoute));
}
function hl(i,on){cardEls[i]&&cardEls[i].classList.toggle('hl',on);tiEls[i]&&tiEls[i].classList.toggle('hl',on)}
function set(i,on){
  const it=PROFILES[prof].items[i];state[i]=on?it.s:null;const s=state[i]||'idle';
  cardEls[i].dataset.s=s;tiEls[i].dataset.s=s;
  const txt=s==='ok'?'Meets criteria':s==='confirm'?it.n:'Check eligibility';
  cardEls[i].querySelector('.stx').textContent=txt;
  tiEls[i].querySelector('small').textContent=s==='idle'?'Not checked yet':txt;
}
function toggle(i){set(i,!state[i]);update()}
function update(){
  const n=state.filter(Boolean).length;
  countEl.innerHTML=`<b>${n}</b> of 6 checked`;
  runBtn.textContent=n===6?'Reset':'Check all 6';
  const len=rprog.getTotalLength?rprog.getTotalLength():0;
  if(len){rprog.style.strokeDasharray=len;rprog.style.strokeDashoffset=len*(1-n/6)}
}
async function runAll(){
  const tok=++runToken;
  if(state.every(Boolean)){state.forEach((_,i)=>set(i,false));update();return}
  for(let i=0;i<6;i++){if(tok!==runToken)return;if(!state[i]){set(i,true);update();await sleep(380)}}
}
ON(runBtn,'click',()=>{touched=true;runAll()});

/* Route line through the cards, in reading order (snake) */
const rbase=$('#rbase'),rprog=$('#rprog'),routeSvg=$('#route');
function layoutRoute(){
  if(!cardEls.length||innerWidth<=1040)return;
  const order=[0,1,2,5,4,3];
  const pts=order.map(i=>{const c=cardEls[i];return [c.offsetLeft+c.offsetWidth/2,c.offsetTop+c.offsetHeight/2]});
  const d=pts.map((p,k)=>(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  rbase.setAttribute('d',d);rprog.setAttribute('d',d);update();
}
ON(window,'resize',layoutRoute);

function setProfile(p,auto){
  prof=p;seg.dataset.p=p;$$('button',seg).forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));
  runToken++;renderBoard();
  if(auto)setTimeout(()=>{if(!touched||auto==='force')runAll()},900);
}
$$('button',seg).forEach(b=>ON(b,'click',()=>{if(b.dataset.p!==prof){touched=false;setProfile(b.dataset.p,'force')}}));
ON($('#proBtn'),'click',()=>{touched=false;if(prof!=='pro')setProfile('pro','force');$('#pw').scrollIntoView({behavior:RD?'auto':'smooth',block:'center'})});
setProfile('student',false);

/* Auto-run once when the board comes into view */
let autoDone=false;
IO((es,o)=>{if(es[0].isIntersecting&&!autoDone){autoDone=true;o.disconnect();setTimeout(()=>{if(!touched&&!PAUSED&&!state.some(Boolean))runAll()},1500)}},{threshold:.5}).observe($('#stage'));

/* Pointer tilt (fine pointers, wide screens only) */
(function(){
  if(RD||!FINE)return;
  const stage=$('#stage'),board=$('#board');const BX=14,BY=-10;
  let tx=BY,ty=BX,cx=BY,cy=BX,raf=0;
  const tick=()=>{cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;board.style.transform=`rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
    if(Math.abs(tx-cx)>.02||Math.abs(ty-cy)>.02)raf=requestAnimationFrame(tick);else raf=0};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  ON(stage,'pointermove',e=>{if(innerWidth<=1040||PAUSED)return;const r=stage.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;tx=BY+nx*12;ty=BX-ny*10;kick()});
  ON(stage,'pointerleave',()=>{tx=BY;ty=BX;kick()});
})();

/* ---------- Counsellor conversation ---------- */
const msgs=$('#msgs');let chatTok=0,chatStarted=false;
const add=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;msgs.appendChild(d);return d};
async function playChat(){
  const tok=++chatTok;msgs.innerHTML='';const alive=()=>tok===chatTok;
  await sleep(500);if(!alive())return;
  add('m me','I am in Class 12, commerce. I cannot decide between B.Com and BBA.');
  await sleep(900);if(!alive())return;
  let t=add('typing','<i></i><i></i><i></i>');await sleep(1300);if(!alive())return;t.remove();
  add('m cn','Fair question. What would you like to be doing in five years?');
  await sleep(1300);if(!alive())return;
  add('m me','Something in finance. My family would like me to stay in our state.');
  await sleep(900);if(!alive())return;
  t=add('typing','<i></i><i></i><i></i>');await sleep(1000);if(!alive())return;t.remove();
  const s=add('status','Checking eligibility for three programmes');await sleep(1800);if(!alive())return;s.remove();
  add('reslist','<div><b>B.Com (Finance)</b><em>Meets criteria</em></div><div><b>BBA</b><em>Meets criteria</em></div><div><b>BA Economics</b><em class="n">Confirm maths</em></div>');
  await sleep(900);if(!alive())return;
  const m=add('m cn','Here are three to start with. Shall we book a call to go through them with your parents?<div class="acts"><button class="go" type="button">Book a call</button><button type="button">Not yet</button></div>');
  const [go,no]=$$('.acts button',m);
  go.onclick=()=>{go.disabled=no.disabled=true;toast('Taking you to the callback form');setTimeout(()=>$('#callback').scrollIntoView({behavior:RD?'auto':'smooth'}),400)};
  no.onclick=()=>{go.disabled=no.disabled=true;toast('No problem. Replay any time.')};
}
IO(es=>{if(es[0].isIntersecting&&!chatStarted){chatStarted=true;playChat()}},{threshold:.4}).observe($('.chat'));
ON($('#replay'),'click',playChat);

/* ---------- Scroll: nav progress and pinned story ---------- */
const track=$('#track'),ptxt=$('#ptxt'),pph=$('#pph'),live=$('#live'),steps=$$('#steps li');
const PROMPT='I finished Class 12 in commerce and want a career in finance. I would like to study in my home state.';
const KW=['Class 12','commerce','finance','home state'];
const ENDS=KW.map(k=>PROMPT.indexOf(k)+k.length);
const lerp=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
const story={p:0,n:0};
const funnel=$('#funnel'),fcv=$('#fcv'),fx=fcv.getContext('2d'),fchips=$$('#fchips span'),fnum=$('#fnum'),fcs=$$('.fc'),fnode=$('#fnode'),fsd=$('#fsd'),fsb=$('#fsb');
let FW=0,FH=0,dots=[],slots=[];
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function layoutFunnel(){
  FW=funnel.clientWidth;FH=funnel.clientHeight;if(!FW)return;
  const dpr=Math.min(devicePixelRatio||1,2);fcv.width=FW*dpr;fcv.height=FH*dpr;fx.setTransform(dpr,0,0,dpr,0,0);
  const T=88,cols=6,rows=10,cw=FW/cols,rh=(FH-T-12)/rows,R=rng(11);
  dots=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)dots.push({x:cw*(c+.5)+(R()-.5)*cw*.6,y:T+rh*(r+.5)+(R()-.5)*rh*.6,ph:R()*6.283,e:0,rad:3.6+R()*1.5});
  const surv=[10,31,51],rest=dots.map((_,i)=>i).filter(i=>!surv.includes(i));
  for(let i=rest.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}
  rest.forEach((id,k)=>{dots[id].e=k<19?1:k<38?2:k<51?3:4});
  surv.forEach((id,k)=>{dots[id].e=5;dots[id].k=k});
  const ch=64,gap=10,start=T+(FH-T-56-3*ch-2*gap)*.45;
  slots=[0,1,2].map(i=>start+i*(ch+gap));
  fcs.forEach((el,i)=>{el.style.top=slots[i]+'px';el.style.height=ch+'px'});
  const y0=slots[0]+ch/2,y2=slots[2]+ch/2,yn=FH-12-24;
  const d=`M28 ${y0} L28 ${FH-12-48-2}`;fsb.setAttribute('d',d);fsd.setAttribute('d',d);
  fnode.style.top=(FH-12-48)+'px';
  drawFunnel(0);
}
function drawFunnel(time){
  if(!FW)return;
  fx.clearRect(0,0,FW,FH);
  const n=story.n,p=story.p;
  const S=ENDS.map(e=>sm(clamp((n-e)/14)));
  const t1=sm(clamp((p-.32)/.22)),cT=sm(clamp((p-.5)/.12));
  let alive=0;const top=[];
  dots.forEach(d=>{
    const s=d.e>=1&&d.e<=4?S[d.e-1]:0;if(s<.5)alive++;
    const still=RD||PAUSED,dx=still?0:Math.sin(time*.0008+d.ph)*2.2,dy=still?0:Math.cos(time*.0007+d.ph*1.3)*2.2;
    let x=d.x+dx,y=d.y+dy+s*14;
    if(d.e===5){top.push([d,x,y]);return}
    const a=lerp(.78,.13,s)*(1-cT);if(a<.01)return;
    fx.fillStyle=`rgba(23,59,91,${a.toFixed(3)})`;fx.beginPath();fx.arc(x,y,lerp(d.rad,2.6,s),0,6.283);fx.fill();
  });
  top.forEach(([d,x,y])=>{
    const tx=28,ty=slots[d.k]+32;
    x=lerp(x,tx,t1);y=lerp(y,ty,t1);
    const r=lerp(d.rad,9,t1),ok=d.k<2;
    const c=ok?[lerp(23,26,cT),lerp(59,110,cT),lerp(91,82,cT)]:[23,59,91];
    fx.fillStyle=`rgb(${c.map(Math.round).join(',')})`;fx.beginPath();fx.arc(x,y,r,0,6.283);fx.fill();
    if(cT>.4){fx.strokeStyle=`rgba(255,255,255,${clamp((cT-.4)/.4)})`;fx.lineWidth=2;fx.lineCap='round';fx.lineJoin='round';fx.beginPath();
      if(ok){fx.moveTo(x-3.6,y+.2);fx.lineTo(x-1,y+2.8);fx.lineTo(x+3.8,y-2.6)}else{fx.moveTo(x,y-3.4);fx.lineTo(x,y+.6);fx.moveTo(x,y+3.2);fx.lineTo(x,y+3.3)}
      fx.stroke()}
  });
  fnum.textContent=cT>.5?3:alive;
  fchips.forEach((c,i)=>c.classList.toggle('on',n>=ENDS[i]));
  fcs.forEach((el,i)=>{const o=sm(clamp(cT*1.5-i*.22));el.style.opacity=o;el.style.transform=`translateY(${((1-o)*10).toFixed(1)}px)`});
  fsd.style.strokeDashoffset=1-clamp((p-.62)/.2);fsb.style.opacity=clamp((p-.5)/.1);
  {const o=clamp((p-.8)/.1);fnode.style.opacity=o;fnode.inert=o<.5}
}
let lastN=-1,lastS=-1,lastM='';
function onScroll(){
  const r=track.getBoundingClientRect(),total=r.height-innerHeight*.85,p=clamp(-r.top/(total||1));
  const n=Math.round(clamp(p/.28)*PROMPT.length);
  story.p=p;story.n=n;
  if(n!==lastN){ptxt.textContent=PROMPT.slice(0,n);pph.hidden=n>0;lastN=n}
  const s=p>.62?2:n>=ENDS[0]?1:0;
  if(s!==lastS){steps.forEach((li,i)=>li.classList.toggle('on',i<=s));lastS=s}
  const msg=p<.02?'Waiting for your details':p<.3?'Narrowing the options':p<.62?'Three programmes left':'Ready to discuss with a counsellor';
  if(msg!==lastM){live.textContent=msg;live.classList.toggle('on',p>=.62);lastM=msg}
  if(RD||!fvis)drawFunnel(0);
}
let fvis=false;
IO(es=>{fvis=es[0].isIntersecting;if(fvis&&!RD)loop()}).observe(track);
function loop(){if(!fvis||RD||PAUSED||dead)return;drawFunnel(performance.now());requestAnimationFrame(loop)}
ON(document,'motionchange',()=>{if(PAUSED)drawFunnel(0);else loop()});
let sRaf=0;ON(window,'scroll',()=>{if(!sRaf)sRaf=requestAnimationFrame(()=>{onScroll();sRaf=0})},{passive:true});
ON(window,'resize',()=>{layoutFunnel();onScroll()});layoutFunnel();onScroll();


return ()=>{dead=true;AC.abort();obs.forEach(o=>o.disconnect());runToken++;chatTok++;
  document.documentElement.classList.remove('paused');
  cardEls.forEach(n=>n.remove());if(listEl)listEl.innerHTML='';if(msgs)msgs.innerHTML=''};
}
