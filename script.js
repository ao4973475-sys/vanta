const U=(id,w=700)=>`https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
// ← غيّر الصور هنا بصورك الحقيقية (مثال: "images/hoodie.jpg") | Replace images here with your own photos
const P=[
{id:1,en:'Oversized Hoodie',ar:'هودي أوفر سايز',pr:899,old:1199,cat:'hoodies',img:'assets/img/p1.svg'},
{id:2,en:'Graphic Street Tee',ar:'تيشيرت ستريت جرافيك',pr:399,cat:'tees',img:'assets/img/p2.svg'},
{id:3,en:'Cargo Pants',ar:'بنطلون كارجو',pr:749,old:949,cat:'pants',img:'assets/img/p3.svg'},
{id:4,en:'Chunky Sneakers',ar:'كوتشي تشانكي',pr:1599,cat:'kicks',img:'assets/img/p4.svg'},
{id:5,en:'Bomber Jacket',ar:'جاكيت بومبر',pr:1399,old:1799,cat:'jackets',img:'assets/img/p5.svg'},
{id:6,en:'Washed Denim',ar:'جينز مغسول',pr:699,cat:'pants',img:'assets/img/p6.svg'},
{id:7,en:'Zip-Up Hoodie',ar:'هودي بسوستة',pr:849,cat:'hoodies',img:'assets/img/p7.svg'},
{id:8,en:'Boxy Tee',ar:'تيشيرت بوكسي',pr:349,old:449,cat:'tees',img:'assets/img/p8.svg'},
{id:9,en:'Black Heavyweight Hoodie',ar:'هودي بلاك تقيل',pr:999,old:1299,cat:'hoodies',img:'assets/img/p9.svg'},
{id:10,en:'Olive Zip Hoodie',ar:'هودي زيتي بسوستة',pr:899,cat:'hoodies',img:'assets/img/p10.svg'},
{id:11,en:'Black Wide Cargo',ar:'بنطلون كارجو أسود واسع',pr:799,old:999,cat:'pants',img:'assets/img/p11.svg'},
{id:12,en:'Light Wash Jeans',ar:'جينز فاتح مغسول',pr:749,cat:'pants',img:'assets/img/p12.svg'}];
const CATS={all:['All','الكل'],hoodies:['Hoodies','هوديز'],tees:['Tees','تيشيرتات'],pants:['Pants','بناطيل'],jackets:['Jackets','جواكت'],kicks:['Kicks','كوتشيات']};
const T={en:{n1:'Scene',n2:'Shop',n3:'Lookbook',n4:'Payment',h1a:'Own the',h1b:'Street',hp:'Heavy fits, loud silhouettes, built in Cairo for the ones who walk the city after dark.',cta:'Shop the drop',scr:'Scroll',mq:'NEW DROP ★ FREE SHIPPING OVER 1500 EGP ★ VISA & INSTAPAY ★ ',c1h:'Cut loud',c1p:'Oversized shapes and heavy cotton, made to be seen.',c2h:'Worn in',c2p:'Washed denim and cargo pockets that look better every wear.',c3h:'After dark',c3p:'Bombers and kicks for the late-night crew.',shopT:'The drop',lookT:'Lookbook',payT:'Pay your way',p1:'Pay securely with any Visa card.',p2:'Transfer instantly with InstaPay and send the reference.',p3:'Cash on delivery across Egypt.',foot:'Streetwear from Egypt',cart:'Your cart',total:'Total',checkout:'Checkout',fn:'Full name',fp:'Phone number',fa:'Delivery address',ir:'InstaPay reference number',ipTxt:'Send the total to this address, then enter the reference below.',codTxt:'Pay in cash when your order arrives.',pay:'Pay',ok:'Order placed',okp:'We will message you to confirm delivery.',cod:'Cash',add:'Add to cart',empty:'Your cart is empty. Add something from the drop.',added:'Added to cart',egp:'EGP',e1:'Fill in your name, phone and address.',e2:'Enter a valid 16-digit card number.',e3:'Enter expiry as MM/YY and a 3-digit CVV.',e4:'Enter the InstaPay reference number.',sale:'Sale'},
ar:{n1:'المشهد',n2:'المتجر',n3:'اللوك بوك',n4:'الدفع',h1a:'املك',h1b:'الشارع',hp:'قطع واسعة وستايل جريء، مصمم في القاهرة لمن يمشي في المدينة بعد الغروب.',cta:'تسوق الكولكشن',scr:'اسحب لأسفل',mq:'كولكشن جديد ★ شحن مجاني فوق 1500 جنيه ★ فيزا وانستا باي ★ ',c1h:'ستايل عالي',c1p:'قصات أوفر سايز وقطن تقيل عشان تتشاف.',c2h:'يحلى بالاستعمال',c2p:'جينز مغسول وجيوب كارجو أحلى مع كل لبسة.',c3h:'بعد الغروب',c3p:'جواكت بومبر وكوتشيات لشلة السهر.',shopT:'الكولكشن',lookT:'لوك بوك',payT:'ادفع زي ما تحب',p1:'ادفع بأمان بأي كارت فيزا.',p2:'حوّل فوراً بانستا باي وابعت رقم المرجع.',p3:'الدفع عند الاستلام في كل مصر.',foot:'ستريت وير من مصر',cart:'سلة المشتريات',total:'الإجمالي',checkout:'إتمام الشراء',fn:'الاسم بالكامل',fp:'رقم الموبايل',fa:'عنوان التوصيل',ir:'رقم مرجع انستا باي',ipTxt:'حوّل الإجمالي على العنوان ده ثم اكتب رقم المرجع.',codTxt:'ادفع كاش عند وصول الطلب.',pay:'ادفع',ok:'تم تأكيد الطلب',okp:'هنكلمك على واتساب لتأكيد التوصيل.',cod:'كاش',add:'أضف للسلة',empty:'السلة فاضية. اختار حاجة من الكولكشن.',added:'تمت الإضافة للسلة',egp:'ج.م',e1:'اكتب الاسم والموبايل والعنوان.',e2:'اكتب رقم كارت صحيح من 16 رقم.',e3:'اكتب تاريخ الانتهاء MM/YY ورقم CVV من 3 أرقام.',e4:'اكتب رقم مرجع انستا باي.',sale:'خصم'}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang=localStorage.lang||'en',cart=JSON.parse(localStorage.cart||'[]'),cat='all',pm='card';
const t=k=>T[lang][k],money=n=>n.toLocaleString(lang==='ar'?'ar-EG':'en-US')+' '+t('egp');
const imgTag=(s,a)=>`<img src="${s}" alt="${a}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.opacity=0">`;
const nm=p=>lang==='ar'?p.ar:p.en;
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $$('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));
 $('#lang').textContent=lang==='ar'?'EN':'ع';
 $('#filters').innerHTML=Object.keys(CATS).map(k=>`<button data-c="${k}" class="${k===cat?'on':''}">${CATS[k][lang==='ar'?1:0]}</button>`).join('');
 renderGrid();renderCart();
}
function renderGrid(){
 $('#grid').innerHTML=P.filter(p=>cat==='all'||p.cat===cat).map(p=>`<article class="card" data-id="${p.id}"><div class="pic">${imgTag(p.img,nm(p))}${p.old?`<span class="tag">${t('sale')} -${Math.round((1-p.pr/p.old)*100)}%</span>`:''}</div><div class="info"><h4>${nm(p)}</h4><div class="pr"><b>${money(p.pr)}</b>${p.old?`<s>${money(p.old)}</s>`:''}</div><div class="sizes">${['S','M','L','XL'].map((s,i)=>`<button class="${i===1?'on':''}">${s}</button>`).join('')}</div><button class="add">${t('add')}</button></div></article>`).join('');
 $$('.card').forEach((c,i)=>{io.observe(c);c.style.transitionDelay=(i%4)*80+'ms';
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transitionDelay='0ms';c.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateZ(8px)`});
  c.addEventListener('mouseleave',()=>c.style.transform='')});
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
function renderCart(){
 const n=cart.reduce((a,c)=>a+c.q,0),sum=cart.reduce((a,c)=>a+c.q*P.find(p=>p.id===c.id).pr,0);
 $('#count').textContent=n;$('#total').textContent=money(sum);$('#payTot').textContent=money(sum);
 $('#items').innerHTML=cart.length?cart.map((c,i)=>{const p=P.find(x=>x.id===c.id);return `<div class="ci">${imgTag(p.img,nm(p))}<div><b>${nm(p)}</b><br><small>${c.s} · ${money(p.pr)}</small><div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${c.q}</span><button data-q="${i}" data-d="1">+</button></div></div><b>${money(p.pr*c.q)}</b></div>`}).join(''):`<p class="empty">${t('empty')}</p>`;
 localStorage.cart=JSON.stringify(cart);$('#checkout').disabled=!cart.length;
}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),1800)}
function drawer(o){$('#drawer').classList.toggle('on',o);$('#veil').classList.toggle('on',o)}
function modal(o){$('#modal').classList.toggle('on',o);if(o){$('#formView').hidden=false;$('#doneView').hidden=true;$('#err').textContent=''}}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.c){cat=b.dataset.c;applyLang()}
 else if(b.closest('.sizes')){b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on')}
 else if(b.classList.contains('add')){const c=b.closest('.card'),id=+c.dataset.id,s=c.querySelector('.sizes .on').textContent,f=cart.find(x=>x.id===id&&x.s===s);f?f.q++:cart.push({id,s,q:1});renderCart();toast(t('added'))}
 else if(b.dataset.q){const i=+b.dataset.q;cart[i].q+=+b.dataset.d;if(cart[i].q<1)cart.splice(i,1);renderCart()}
 else if(b.dataset.m){pm=b.dataset.m;$$('#pm button').forEach(x=>x.classList.toggle('on',x===b));['card','insta','cod'].forEach(k=>$('#p-'+k).hidden=k!==pm)}
});
$('#lang').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.lang=lang;applyLang()};
$('#theme').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;localStorage.theme=n};
$('#cartBtn').onclick=()=>drawer(true);$('#closeCart').onclick=$('#veil').onclick=()=>drawer(false);
$('#checkout').onclick=()=>{drawer(false);modal(true)};$('#closeM').onclick=()=>modal(false);
$('#cn').oninput=e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();$('#pvNum').textContent=e.target.value||'•••• •••• •••• ••••'};
$('#ce').oninput=e=>{let v=e.target.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);e.target.value=v;$('#pvExp').textContent=v||'MM/YY'};
$('#cc').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'');
$('#fn').oninput=e=>$('#pvName').textContent=(e.target.value||'NAME').toUpperCase();
$('#pay2').onclick=()=>{
 const err=m=>$('#err').textContent=t(m);
 if(!$('#fn').value.trim()||$('#fp').value.trim().length<8||!$('#fa').value.trim())return err('e1');
 if(pm==='card'){if($('#cn').value.replace(/\s/g,'').length!==16)return err('e2');if(!/^(0[1-9]|1[0-2])\/\d\d$/.test($('#ce').value)||$('#cc').value.length!==3)return err('e3')}
 if(pm==='insta'&&$('#ir').value.trim().length<5)return err('e4');
 $('#ordNo').textContent='#VNT-'+Math.floor(100000+Math.random()*900000);
 $('#formView').hidden=true;$('#doneView').hidden=false;cart=[];renderCart();
};
// Scroll-driven cinematic scene
const ring=$('#ring'),N=8;
P.slice(0,8).forEach((p,i)=>{const d=document.createElement('div');d.className='panel';d.innerHTML=imgTag(p.img,p.en);ring.appendChild(d)});
const mos=['l1','l2','l3','l4','l5','l6'].map(x=>`assets/img/${x}.svg`);
$('#mosaic').innerHTML=mos.map(m=>`<div>${imgTag(m,'Vanta lookbook')}</div>`).join('');$$('#mosaic div').forEach(d=>io.observe(d));
const caps=$$('.cap'),scene=$('#scene');let ticking=false;
const small=matchMedia('(max-width:800px),(pointer:coarse)').matches;let curK=-1;
function onScroll(){
 // reads first, writes after (no layout thrash)
 const y=scrollY,vh=innerHeight,vw=innerWidth,max=document.documentElement.scrollHeight-vh,r=scene.getBoundingClientRect();
 const pr=Math.min(1,Math.max(0,-r.top/(r.height-vh)));
 const rad=Math.round(Math.min(vw,900)*(vw<800?.32:.3))+90,w=360/N;
 $('#bar').style.transform=`scaleX(${y/max})`;
 if(!small&&y<vh*1.2)$('#heroBg').style.transform=`translateY(${y*.25}px) scale(${1+y/4000})`;
 ring.style.transform=`translateZ(-${rad}px) rotateX(${-8+pr*10}deg) rotateY(${pr*360}deg)`;
 if(rad!==onScroll.r){onScroll.r=rad;[...ring.children].forEach((c,i)=>c.style.transform=`rotateY(${i*w}deg) translateZ(${rad}px)`)}
 const k=Math.min(2,Math.floor(pr*3));if(k!==curK){curK=k;caps.forEach((c,i)=>c.classList.toggle('on',i===k))}
 ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;onScroll()}});// ignore mobile URL-bar height changes
if(!small)addEventListener('pointermove',e=>{const g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
document.documentElement.dataset.theme=localStorage.theme||'dark';
applyLang();onScroll();
