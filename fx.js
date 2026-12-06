(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mobile=matchMedia('(max-width:800px),(pointer:coarse)').matches;
Object.assign(T.en,{s1:'Happy customers',s2:'Pieces in the drop',s3:'Average rating',s4:'Hours to ship'});
Object.assign(T.ar,{s1:'عميل سعيد',s2:'قطعة في الكولكشن',s3:'متوسط التقييم',s4:'ساعة للشحن'});
Object.assign(T.en,{t1:'Visa & Mastercard',t2:'InstaPay',t3:'Cash on delivery',b1:'Secure card payment',b2:'Instant transfer',b3:'Pay when it arrives'});Object.assign(T.ar,{t1:'فيزا وماستركارد',t2:'انستا باي',t3:'الدفع عند الاستلام',b1:'دفع آمن بالكارت',b2:'تحويل فوري',b3:'ادفع عند الوصول'});
applyLang();
// Preloader
const pre=$('#pre'),pn=$('#pnum');let n=0;
const iv=setInterval(()=>{n=Math.min(100,n+1+Math.random()*9|0);pn.textContent=n+'%';
 if(n>=100){clearInterval(iv);setTimeout(()=>{pre.classList.add('go');document.body.classList.remove('loading');setTimeout(()=>pre.remove(),1400)},350)}},55);
// Custom cursor + magnetic buttons
if(matchMedia('(pointer:fine)').matches){
 const d=$('#cd'),r=$('#cr');let x=0,y=0,rx=0,ry=0;document.body.classList.add('cur');
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;d.style.transform=`translate(${x}px,${y}px)`});
 (function lp(){rx+=(x-rx)*.15;ry+=(y-ry)*.15;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(lp)})();
 document.addEventListener('pointerover',e=>r.classList.toggle('big',!!e.target.closest('a,button,.card,.panel,.float')));
 $$('.cta,.tools button,.badge').forEach(b=>{b.addEventListener('pointermove',e=>{const q=b.getBoundingClientRect();b.style.translate=`${(e.clientX-q.left-q.width/2)*.35}px ${(e.clientY-q.top-q.height/2)*.45}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
}
// Hero 3D parallax + particles
const hero=$('.hero'),fl=$('.float'),bd=$('.badge'),cv=$('#pcv'),c=cv.getContext('2d');let W,H,pts=[],m={x:-999,y:-999};
if(!mobile)hero.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5,q=hero.getBoundingClientRect();
 fl.style.transform=`rotateY(${x*22}deg) rotateX(${-y*22}deg)`;bd.style.transform=`translate(${x*-50}px,${y*-50}px)`;m.x=e.clientX-q.left;m.y=e.clientY-q.top});
const rs=()=>{W=cv.width=hero.offsetWidth;H=cv.height=hero.offsetHeight;pts=Array.from({length:Math.min(70,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()*.8-.4,vy:Math.random()*.8-.4}))};
if(!mobile){rs();addEventListener('resize',rs)}
(function draw(){if(mobile)return;requestAnimationFrame(draw);if(scrollY>H||innerWidth<800)return;c.clearRect(0,0,W,H);
 pts.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<130){p.x+=dx/d*2.5;p.y+=dy/d*2.5}
  c.fillStyle='#ff5a1f';c.fillRect(p.x,p.y,3,3);
  for(let j=i+1;j<pts.length;j++){const q=pts[j],l=Math.hypot(p.x-q.x,p.y-q.y);if(l<120){c.strokeStyle=`rgba(140,110,255,${.55-l/220})`;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke()}}})})();
// Title wipe + scramble, stats reveal
function scr(el){const s=el.textContent,ch='ABCDEFGHJKLMNPRSTUVWXYZ#%@';let f=0;const t=setInterval(()=>{el.textContent=s.split('').map((k,i)=>k===' '||i<f/2?k:ch[Math.random()*ch.length|0]).join('');if(++f>s.length*2){clearInterval(t);el.textContent=s}},30)}
$$('.stats b').forEach(b=>new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();
 const to=+b.dataset.n,d=+(b.dataset.d||0),s=performance.now();
 (function f(now){const k=Math.min(1,(now-s)/2000),v=to*(1-Math.pow(1-k,4));
  b.textContent=v.toLocaleString(lang==='ar'?'ar-EG':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d})+(b.dataset.s||'');if(k<1)requestAnimationFrame(f)})(s)}).observe(b));
// Fly-to-cart
document.addEventListener('click',e=>{const b=e.target.closest('.add');if(!b)return;
 const im=b.closest('.card').querySelector('img'),cb=$('#cartBtn');if(!im)return;
 const a=im.getBoundingClientRect(),z=cb.getBoundingClientRect(),f=im.cloneNode();
 Object.assign(f.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',objectFit:'cover',borderRadius:'18px',zIndex:120,pointerEvents:'none',opacity:1});
 document.body.appendChild(f);
 f.animate([{transform:'none',opacity:1},{transform:`translate(${z.left-a.left+z.width/2-a.width/2}px,${z.top-a.top+z.height/2-a.height/2}px) scale(.04) rotate(200deg)`,opacity:.4}],{duration:850,easing:'cubic-bezier(.6,-.2,.4,1)'})
  .onfinish=()=>{f.remove();cb.animate([{transform:'scale(1)'},{transform:'scale(1.4) rotate(-12deg)'},{transform:'scale(1)'}],350)}});
// Scroll-velocity skew on marquee
let ly=scrollY,sk=0;const mq=$('.marquee');
if(!mobile)(function lp(){requestAnimationFrame(lp);const y=scrollY,v=y-ly;ly=y;sk+=(Math.max(-14,Math.min(14,v))-sk)*.12;if(!v&&Math.abs(sk)<.02)return;mq.style.transform=`rotate(-1.5deg) skewX(${(-sk*.9).toFixed(2)}deg)`})();

// Reliable reveal (scroll-based, so clipped elements never stay hidden)
const pend=$$('.title,.mosaic div,.stats div');let rvT=false;
const rv=()=>{rvT=false;const lim=innerHeight*.92,hit=[];
 for(const el of pend){const r=el.getBoundingClientRect();if(r.top<lim&&r.bottom>0)hit.push(el)}
 hit.forEach(el=>{pend.splice(pend.indexOf(el),1);el.classList.add('in');if(!mobile&&el.matches('.title')&&lang!=='ar')scr(el)})};
const rvq=()=>{if(!rvT&&pend.length){rvT=true;requestAnimationFrame(rv)}};
addEventListener('scroll',rvq,{passive:true});addEventListener('resize',rvq);rvq();
// Pause infinite animations when off-screen
const pz=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
['.hero','.marquee','.rv-wrap'].forEach(s=>{const el=$(s);el&&pz.observe(el)});
// Reviews + perks + countdown
Object.assign(T.en,{n5:'Reviews',revT:'Real fits, real words',whyT:'Why Vanta',dd:'Days',dh:'Hours',dm:'Minutes',ds:'Seconds',w1:'Free shipping',w1d:'On every order over 1500 EGP, anywhere in Egypt.',w2:'14-day returns',w2d:'Wrong size? Swap it or send it back.',w3:'Secure payment',w3d:'Visa, InstaPay or cash on delivery.',w4:'Ships in 24 hours',w4d:'Orders leave our Cairo studio the next day.'});
Object.assign(T.ar,{n5:'الآراء',revT:'لبس حقيقي وكلام حقيقي',whyT:'ليه فانتا',dd:'يوم',dh:'ساعة',dm:'دقيقة',ds:'ثانية',w1:'شحن مجاني',w1d:'على كل طلب فوق 1500 جنيه في كل مصر.',w2:'استرجاع 14 يوم',w2d:'المقاس مش مظبوط؟ بدّله أو رجّعه.',w3:'دفع آمن',w3d:'فيزا أو انستا باي أو كاش عند الاستلام.',w4:'شحن خلال 24 ساعة',w4d:'الطلبات بتخرج من استوديو القاهرة تاني يوم.'});
const R=[['Omar K.','Cairo','عمر ك.','القاهرة','The black hoodie is heavy and fits exactly like the photos. Worth every pound.','الهودي الأسود تقيل ومظبوط زي الصور بالظبط. يستاهل كل جنيه.'],
['Youssef A.','Alexandria','يوسف أ.','الإسكندرية','Cargo pants are super comfy and the pockets actually fit my phone.','بنطلون الكارجو مريح جداً والجيوب ماسكة الموبايل فعلاً.'],
['Mariam S.','Giza','مريم س.','الجيزة','Ordered for my brother, he has not taken the zip hoodie off since. Fast delivery too.','طلبت لأخويا ومبيقلعش الهودي بالسوستة. والتوصيل كان سريع.'],
['Karim M.','Mansoura','كريم م.','المنصورة','Paid with InstaPay, confirmed in minutes. Smooth experience.','دفعت بانستا باي وتأكد في دقايق. تجربة سلسة.'],
['Nour H.','Tanta','نور هـ.','طنطا','The washed jeans look even better in person. Already ordering a second pair.','الجينز المغسول أحلى في الواقع. هطلب بنطلون تاني.'],
['Ziad R.','Hurghada','زياد ر.','الغردقة','Quality is way above the price. The boxy tee is my daily one now.','الجودة أعلى بكتير من السعر. التيشيرت البوكسي بقى لبسي اليومي.']];
function renderRev(){const a=lang==='ar',cards=R.map(r=>`<div class="rvc"><div class="st">★★★★★</div><p>${a?r[5]:r[4]}</p><div class="who"><span>${(a?r[2]:r[0])[0]}</span><div><b>${a?r[2]:r[0]}</b><small>${a?r[3]:r[1]}</small></div></div></div>`).join('');$('#rv').innerHTML=cards+cards}
const _al=window.applyLang;window.applyLang=()=>{_al();renderRev();rvq()};
const end=new Date('2026-12-31T23:59:59');// ← change drop end date here
const p2=v=>String(Math.max(0,v)).padStart(2,'0');
setInterval(()=>{const d=end-new Date();$('#cd-d').textContent=p2(Math.floor(d/864e5));$('#cd-h').textContent=p2(Math.floor(d/36e5)%24);$('#cd-m').textContent=p2(Math.floor(d/6e4)%60);$('#cd-s').textContent=p2(Math.floor(d/1e3)%60)},1000);
window.applyLang();
})();
