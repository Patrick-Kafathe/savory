(()=>{
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const draft=store.get('so-draft',null), S=draft||window.SITE, B=S.business, O=S.options, T=S.text, PAGE=document.body.dataset.page;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^\s*javascript:/i.test(u||'')?'#':esc(u);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON={cart:'<path d="M3 4h2l2.400 11h10.400l2.200-8H6M9 20h.01M17 20h.01"/>',chat:'<path d="M4 20l1.300-4A8 8 0 1 1 8 18.700z"/><path d="M9 9c0 3 3 6 6 6l1-1.500-2-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2z"/>',pin:'<path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',phone:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',home:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>',heart:'<path d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 6a4.500 4.500 0 0 1 9 2.500C21 14.500 12 20 12 20z"/>',
All:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 5-4 9h4"/>',Choma:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 4 2-2 2-5 1-9z"/>',Chicken:'<path d="M14 4a6 6 0 0 1 3 10c-2 2-5 1-7 2l-2 2a2 2 0 1 1-2-2 2 2 0 1 1 2-2l1-1c1-2 0-5 1-7a6 6 0 0 1 4-2z"/>',Fish:'<path d="M3 12c4-7 11-7 15 0-4 7-11 7-15 0zM18 12l3-4v8zM8 11h.01"/>',Burgers:'<path d="M4 10a8 6 0 0 1 16 0zM3 14h18M5 17h14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/>',Juices:'<path d="M6 7h12l-1.500 14h-9zM12 7l2-4h3"/>',
'Beers & Ciders':'<path d="M6 8h10v13H6zM16 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M6 8a3 3 0 0 1 4-4 3 3 0 0 1 5 1"/>',Wines:'<path d="M7 3h10c1 6-1 10-5 10S6 9 7 3zM12 13v8M8 21h8"/>',Spirits:'<path d="M10 2h4v5l2 3v12H8V10l2-3zM8 13h8M8 18h8"/>'};
const icon=n=>`<svg class="i" viewBox="0 0 24 24">${ICON[n]||ICON.All}</svg>`;
const PH=window.PHOTOS||{};
const art=(name,cat)=>{const k=/Beer/.test(cat)?['#7a3f0c',32,14]:/Wine/.test(cat)?['#5a0f1f',34,11]:/Spirit/.test(cat)?['#9a6a1c',40,12]:/Soft/.test(cat)?['#1d6b52',30,13]:null;
const w=String(name||'').split(' '),h=Math.ceil(w.length/2),l=w.length>1?[w.slice(0,h).join(' '),w.slice(h).join(' ')]:w;
const txt=(y,c)=>l.map((s,i)=>`<text x="100" y="${y+i*13}" text-anchor="middle" font-size="11" fill="${c}">${esc(s)}</text>`).join('');
const body=k?`<path d="M${100-k[2]/2} 14h${k[2]}v34c0 8 ${(k[1]-k[2])/2} 12 ${(k[1]-k[2])/2} 24v72q0 6-6 6h-${k[1]-12}q-6 0-6-6v-72c0-12 ${(k[1]-k[2])/2}-16 ${(k[1]-k[2])/2}-24z" fill="${k[0]}"/><rect x="${100-k[2]/2}" y="10" width="${k[2]}" height="8" rx="2" fill="#ffb81c"/><rect x="${100-k[1]/2}" y="94" width="${k[1]}" height="30" fill="#fff"/>${txt(166,'#3b3332')}`
:`<circle cx="100" cy="78" r="56" fill="#fff" stroke="#e3dcda" stroke-width="3"/><circle cx="100" cy="78" r="40" fill="#fbeaea"/><g transform="translate(76 54) scale(2)" fill="none" stroke="#c8102e" stroke-width="1.4">${ICON[cat]||ICON.All}</g>${txt(154,'#3b3332')}`;
return `<svg viewBox="0 0 200 190" role="img" aria-label="${esc(name)}" style="position:absolute;inset:0;width:100%;height:100%">${body}</svg>`};
const pic=(src,alt,ic)=>{src=src||PH[alt];return `<div class="ph">${art(alt,ic)}${src?`<img src="${safe(src)}" alt="${esc(alt)}" loading="lazy">`:''}</div>`};
const money=n=>+n>0?'KES '+(+n).toLocaleString():'Ask price';
const sizesOf=p=>String(p.sizes||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>{const [n,v]=s.split(':');return{n:n.trim(),price:+v||0}});
const priceOf=p=>{const s=sizesOf(p).find(x=>x.price);return s?'From '+money(Math.min(...sizesOf(p).filter(x=>x.price).map(x=>x.price))):money(p.price)};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
const r=document.documentElement.style;r.setProperty('--accent',S.theme.accent);r.setProperty('--gold',S.theme.gold);r.setProperty('--dark',S.theme.dark);
const brand=()=>`<a class="brand" href="index.html"><img src="assets/emblem.png" alt=""><span><b>${esc(B.name)}</b><small>${esc(B.tagline)}</small></span></a>`;
const tel='tel:+'+B.whatsapp.replace(/\D/g,''), wa='https://wa.me/'+B.whatsapp.replace(/\D/g,'');
const send=t=>{const u=wa+'?text='+encodeURIComponent(t);if(!window.open(u,'_blank'))location.href=u};

/* shell */
const links=[['index.html','Home'],['index.html#menu','Menu'],['index.html#butchery','Butchery'],['club.html','Club'],['index.html#book','Bookings'],['#contact','Contact']];
document.body.insertAdjacentHTML('afterbegin',
`${O.splash&&!sessionStorage_get()?`<div id="splash">${brand()}</div>`:''}
${draft?'<div class="preview">Previewing unpublished changes on this device. <button id="exitPreview"><u>Exit preview</u></button></div>':''}
<div class="bar"><div class="wrap"><span>${B.announcement?esc(B.announcement):`Order on WhatsApp: <b>${esc(B.phone)}</b>`}</span><span>${esc(B.address)}</span></div></div>
<header><div class="wrap">${brand()}<nav>${links.map(([h,n])=>`<a href="${h}" class="${PAGE==='club'&&n==='Club'?'on':''}">${n}</a>`).join('')}</nav>
<button class="ico" data-act="favs" aria-label="Favourites">${icon('heart')}</button><button class="ico" data-act="cart" aria-label="Your order">${icon('cart')}<span class="count">0</span></button></div></header>`);
function sessionStorage_get(){try{const v=sessionStorage.getItem('so-seen');sessionStorage.setItem('so-seen','1');return v}catch(e){return null}}
setTimeout(()=>$('#splash')?.classList.add('off'),1100);
const social=[['facebook','Facebook'],['instagram','Instagram'],['tiktok','TikTok']].filter(([k])=>B[k]).map(([k,n])=>`<a href="${safe(B[k])}" target="_blank" rel="noopener">${n}</a>`).join(' · ');
document.body.insertAdjacentHTML('beforeend',
`<footer class="site" id="contact"><div class="wrap"><div class="cols">
<div>${brand()}<p>${esc(B.about)}</p><p>${social}</p></div>
<div><h4>Explore</h4><ul>${links.slice(1,5).map(([h,n])=>`<li><a href="${h}">${n}</a></li>`).join('')}</ul></div>
<div><h4>Contact us</h4><ul class="contact">
<li>${icon('phone')}<a href="${tel}">${esc(B.phone)}</a></li><li>${icon('chat')}<a href="${wa}" target="_blank" rel="noopener">WhatsApp us</a></li>
<li>${icon('mail')}<a href="mailto:${esc(B.email)}">${esc(B.email)}</a></li>
<li>${icon('pin')}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapQuery)}" target="_blank" rel="noopener">${esc(B.address)}<br><u>Get directions</u></a></li>
${B.hours?`<li>${icon('clock')}<span>${esc(B.hours)}</span></li>`:''}${B.till?`<li>${icon('cart')}<span>M-Pesa Till ${esc(B.till)}</span></li>`:''}</ul></div></div>
<div class="copy">© ${new Date().getFullYear()} ${esc(B.name)} · ${esc(B.slogan)} · Alcohol is not for sale to persons under 18.<br>Photos: Unsplash. “Ugali and cabbage” by Mark Skipper, CC BY 2.0.</div></div></footer>
<a class="wa" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('chat')}</a>
<div class="mbar"><a href="index.html">${icon('home')}Home</a><a href="index.html#menu">${icon('All')}Menu</a><a href="club.html">${icon('Wines')}Club</a><button data-act="cart">${icon('cart')}<span>Order (<span class="count">0</span>)</span></button></div>
<aside aria-label="Your order"></aside><dialog></dialog>`);

/* cards + lists */
let favs=store.get('so-favs',[]), cart=store.get('so-cart',[]);
const byId=id=>S.products.find(p=>p.id===id);
const card=p=>`<article class="card ${p.available?'':'sold'}"><button class="open" data-open="${esc(p.id)}">${pic(p.img,p.name,p.cat)}<div class="t"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p></div></button>
<button class="fav ${favs.includes(p.id)?'on':''}" data-fav="${esc(p.id)}" aria-label="Save ${esc(p.name)}">${icon('heart')}</button>
<footer><span class="price">${p.available?priceOf(p):'Sold out'}</span><button class="btn sm" data-open="${esc(p.id)}">${p.available?'Choose':'View'}</button></footer></article>`;
const thumbs=list=>`<div class="strip">${list.map(p=>`<button data-open="${esc(p.id)}">${pic(p.img,p.name,p.cat)}<span>${esc(p.name)}</span></button>`).join('')}</div>`;
function listing(root,page){
 const all=S.products.filter(p=>p.page===page), cats=['All',...new Set(all.map(p=>p.cat))];let cat='All';
 root.innerHTML=`<div class="cats">${cats.map(c=>`<button data-c="${esc(c)}">${`<i>${icon(c)}</i>`}${esc(c.replace('Soft Drinks & Mixers','Soft drinks'))}</button>`).join('')}</div>
 <div class="tools" style="margin-top:12px"><input type="search" placeholder="Search" aria-label="Search"><select aria-label="Sort"><option value="">Recommended</option><option value="az">Name A to Z</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div><div class="grid"></div>`;
 const draw=()=>{const q=$('input',root).value.toLowerCase(),sort=$('select',root).value;
  let l=all.filter(p=>(cat==='All'||p.cat===cat)&&(p.name+' '+p.cat+' '+p.desc).toLowerCase().includes(q));
  if(sort==='az')l.sort((a,b)=>a.name.localeCompare(b.name));if(sort==='low')l.sort((a,b)=>(a.price||1e9)-(b.price||1e9));if(sort==='high')l.sort((a,b)=>b.price-a.price);
  $('.grid',root).innerHTML=l.map(card).join('')||'<p class="mute">Nothing matches. Call us and ask.</p>';
  $$('.cats button',root).forEach(b=>b.classList.toggle('on',b.dataset.c===cat))};
 $('input',root).oninput=draw;$('select',root).onchange=draw;$$('.cats button',root).forEach(b=>b.onclick=()=>{cat=b.dataset.c;draw()});draw();
}

/* pop-up */
const dlg=$('dialog');
const show=html=>{dlg.innerHTML=`<button class="x" data-act="close" aria-label="Close">✕</button>${html}`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
function openProduct(id){const p=byId(id);if(!p)return;const sz=sizesOf(p),ex=p.page==='food'?S.extras:[];
 const rel=S.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,8), pair=S.products.filter(x=>p.page==='food'?(x.cat==='Sides'||x.cat==='Juices')&&x.id!==p.id:x.cat==='Soft Drinks & Mixers'&&x.id!==p.id).slice(0,8);
 show(`<div class="detail">${pic(p.img,p.name,p.cat)}<div><small class="mute">${esc(p.cat)}</small><h2>${esc(p.name)}</h2><p>${esc(p.desc)}</p><div class="price" id="dp">${priceOf(p)}</div>
 <form id="pf" data-id="${esc(p.id)}" style="display:grid;gap:10px">
 ${sz.length?`<div class="opts"><h4>Choose size</h4>${sz.map((s,i)=>`<label><input type="radio" name="size" value="${i}" ${i?'':'checked'}>${esc(s.n)}${s.price?' · '+money(s.price):''}</label>`).join('')}</div>`:''}
 ${ex.length?`<div class="opts"><h4>Add extras</h4>${ex.map((x,i)=>`<label><input type="checkbox" name="extra" value="${i}">${esc(x.name)}${x.price?' · '+money(x.price):''}</label>`).join('')}</div>`:''}
 <label>Quantity<input type="number" name="qty" value="1" min="1" max="99"></label><label>Instructions<input name="note" placeholder="${p.page==='food'?'e.g. well done, no onions':'e.g. cold, with ice'}"></label>
 <button class="btn" ${p.available?'':'disabled'}>${p.available?'Add to order':'Sold out'}</button></form>
 <div class="row"><button class="btn alt sm" data-fav="${esc(p.id)}">Save to favourites</button><button class="btn alt sm" data-share="${esc(p.id)}">Share</button></div></div></div>
 ${pair.length?`<div class="more"><h3>Goes well with</h3>${thumbs(pair)}</div>`:''}${rel.length?`<div class="more"><h3>You may also like</h3>${thumbs(rel)}</div>`:''}`);
}
const showFavs=()=>show(`<div style="padding:16px"><h2>Your favourites</h2><div class="grid" style="margin-top:10px">${favs.map(byId).filter(Boolean).map(card).join('')||'<p class="mute">Tap the heart on any item to save it here.</p>'}</div></div>`);

/* cart */
function add(item){const k=JSON.stringify([item.name,item.opts,item.note]),f=cart.find(x=>x.k===k);if(f)f.qty+=item.qty;else cart.push({...item,k});save();toast('Added to your order')}
function toast(m){$('#toast')?.remove();(dlg.open?dlg:document.body).insertAdjacentHTML('beforeend',`<div id="toast" role="status">${esc(m)}</div>`);setTimeout(()=>$('#toast')?.remove(),1500)}
const aside=$('aside');
const sum=()=>cart.reduce((t,i)=>t+i.price*i.qty,0);
function save(){store.set('so-cart',cart);$$('.count').forEach(e=>e.textContent=cart.reduce((n,i)=>n+i.qty,0));drawCart()}
aside.innerHTML=`<div class="row" style="justify-content:space-between"><h2>Your order</h2><button data-act="closecart" aria-label="Close">✕</button></div><div id="items"></div>
<form id="of" class="form" style="grid-template-columns:1fr;margin-top:10px">
<label>Name<input name="name" required></label><label>Phone<input name="phone" type="tel" required></label>
<label>How<select name="how"></select></label><label id="areaL">Delivery area<select name="area">${S.areas.map((a,i)=>`<option value="${i}">${esc(a.name)}${a.fee?' · '+money(a.fee):''}</option>`).join('')}</select></label>
<label>Payment<select name="pay"><option>M-Pesa</option><option>Cash</option><option>Card (ask us)</option></select></label>
<label>Landmark, table number or notes<textarea name="note" rows="2"></textarea></label><p id="total"></p><p class="mute" id="drinkNote"></p><button class="btn">Send order on WhatsApp</button></form>`;
const hasDrink=()=>cart.some(i=>i.drink);
function drawCart(){
 $('#items').innerHTML=cart.map((i,n)=>`<div class="li"><div>${esc(i.name)}<small>${esc([i.opts,i.note].filter(Boolean).join(' · '))} ${i.price?money(i.price*i.qty):''}</small></div><button data-q="-1" data-n="${n}" aria-label="Less">−</button>${i.qty}<button data-q="1" data-n="${n}" aria-label="More">+</button></div>`).join('')||'<p class="mute" style="padding:10px 0">Your order is empty.</p>';
 const how=$('[name=how]',aside),was=how.value,opts=hasDrink()&&!O.drinkDelivery?['Pickup','Eat in']:['Delivery','Pickup','Eat in'];
 how.innerHTML=opts.map(o=>`<option ${o===was?'selected':''}>${o}</option>`).join('');
 $('#drinkNote').textContent=hasDrink()?(O.drinkDelivery?'Proof of age (18+) is required on delivery.':'Orders with drinks are for pickup or eating in. ID may be requested.'):'';
 totals()}
function totals(){const del=$('[name=how]',aside).value==='Delivery';$('#areaL').hidden=!del;$('#areaL').style.display=del?'':'none';
 const fee=del?+(S.areas[$('[name=area]',aside).value]?.fee||0):0,open=cart.some(i=>!i.price)||(del&&!fee);
 $('#total').textContent=!cart.length?'':sum()?`Total: ${money(sum()+fee)}${open?' plus items or delivery still to be confirmed':''}`:'We confirm the total on WhatsApp.'}

document.addEventListener('change',e=>{if(e.target.closest('#of'))totals();const f=e.target.closest('#pf');if(f&&e.target.name==='size'){const s=sizesOf(byId(f.dataset.id))[e.target.value];$('#dp').textContent=money(s.price||byId(f.dataset.id).price)}});
document.addEventListener('submit',e=>{const f=e.target;e.preventDefault();const d=new FormData(f);
 if(f.id==='pf'){const p=byId(f.dataset.id),s=sizesOf(p)[d.get('size')],x=d.getAll('extra').map(i=>S.extras[i]);
  add({name:p.name,opts:[s?.n,...x.map(e=>e.name)].filter(Boolean).join(', '),note:d.get('note'),qty:Math.max(1,+d.get('qty')||1),price:(s?.price||+p.price)?(s?.price||+p.price)+x.reduce((t,e)=>t+ +e.price,0):0,drink:p.page==='drink'&&p.cat!=='Soft Drinks & Mixers'});dlg.close()}
 if(f.id==='of'){if(!cart.length)return toast('Add an item first');
  store.set('so-orders',[{type:'Order',date:new Date().toISOString().slice(0,10),name:d.get('name'),phone:d.get('phone'),lines:cart.map(i=>({item:i.name,qty:i.qty,price:i.price}))},...store.get('so-orders',[])].slice(0,200));const del=d.get('how')==='Delivery';
  send(`Hello ${B.name}, my order:\n${cart.map(i=>`• ${i.qty} x ${i.name}${i.opts?' ('+i.opts+')':''}${i.note?' - '+i.note:''}`).join('\n')}\n\n${sum()?'Listed items total: '+money(sum())+'\n':''}Name: ${d.get('name')}\nPhone: ${d.get('phone')}\n${d.get('how')}${del?' to '+S.areas[d.get('area')]?.name:''}\nPayment: ${d.get('pay')}\n${d.get('note')}`)}
 if(f.id==='bf')send(`Hello ${B.name}, booking request:\n`+[...d].map(([k,v])=>`${k}: ${v}`).join('\n'));
});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===dlg)return dlg.close();if(!b)return;const d=b.dataset;
 if(b.id==='exitPreview'){localStorage.removeItem('so-draft');location.reload()}
 if(d.open)openProduct(d.open);
 if(d.fav){favs=favs.includes(d.fav)?favs.filter(x=>x!==d.fav):[...favs,d.fav];store.set('so-favs',favs);$$(`.fav[data-fav="${d.fav}"]`).forEach(x=>x.classList.toggle('on',favs.includes(d.fav)));toast(favs.includes(d.fav)?'Saved':'Removed')}
 if(d.share){const p=byId(d.share),t=`${p.name} at ${B.name}, ${B.address}. Call ${B.phone}`;if(navigator.share)navigator.share({text:t}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}
 if(d.cut){const c=S.cuts[d.cut],q=+b.previousElementSibling.value;add({name:c.name,opts:`${q} ${c.unit}`,note:'',qty:1,price:(+c.price||0)*q})}
 if(d.q){cart[d.n].qty+=+d.q;if(cart[d.n].qty<1)cart.splice(d.n,1);save()}
 if(d.act==='cart'){dlg.close();aside.classList.add('open')}if(d.act==='closecart')aside.classList.remove('open');
 if(d.act==='close')dlg.close();if(d.act==='favs')showFavs();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')aside.classList.remove('open')});

/* pages */
const main=$('main');
const events=()=>O.showEvents&&S.events.length?`<section><div class="wrap"><div class="head"><h2>What's on</h2></div><div class="three">${S.events.map(v=>`<div class="box"><small class="price">${esc(v.date)}</small><h3>${esc(v.title)}</h3><p class="mute">${esc(v.details)}</p></div>`).join('')}</div></div></section>`:'';
if(PAGE==='home'){
 const pop=S.products.filter(p=>p.popular&&p.page==='food');
 main.innerHTML=`<section class="hero">${S.slides.map((s,i)=>`<div class="slide ${i?'':'on'}">${s.img?`<img src="${safe(s.img)}" alt="">`:''}<div class="wrap"><span class="kicker">${esc(s.kicker)}</span><h2>${esc(s.title)}</h2><p>${esc(s.sub)}</p><a class="btn" href="${safe(s.link)}">${esc(s.button)}</a></div></div>`).join('')}<div class="dots">${S.slides.map((s,i)=>`<button aria-label="Banner ${i+1}" class="${i?'':'on'}"></button>`).join('')}</div></section>
 ${pop.length?`<section><div class="wrap"><div class="head"><h2>${esc(T.stripTitle)}</h2><div class="row"><button class="btn alt sm" id="prev" aria-label="Previous">←</button><button class="btn alt sm" id="next" aria-label="Next">→</button></div></div><div id="auto">${thumbs(pop)}</div></div></section>`:''}
 ${O.showOffers&&S.offers.length?`<section class="tint"><div class="wrap"><div class="head"><h2>Offers</h2></div><div class="three">${S.offers.map(o=>`<div class="box"><h3>${esc(o.title)}</h3><p class="mute">${esc(o.details)}</p><span class="price">${money(o.price)}</span> <a class="btn sm" target="_blank" rel="noopener" href="${wa}?text=${encodeURIComponent('I would like the offer: '+o.title)}">Order</a></div>`).join('')}</div></div></section>`:''}
 <section id="menu"><div class="wrap"><div class="head"><div><h2>${esc(T.menuTitle)}</h2><p class="mute">${esc(T.menuSub)}</p></div></div><div id="list"></div></div></section>
 ${O.showButchery?`<section id="butchery" class="tint"><div class="wrap split"><div><h2>${esc(T.butcheryTitle)}</h2><p class="mute">${esc(T.butcherySub)}</p>${S.cuts.map((c,i)=>`<div class="row cut"><span>${esc(c.name)}<br><small class="price">${money(c.price)} / ${esc(c.unit)}</small></span><select aria-label="Amount">${(c.unit==='kg'?[.5,1,2,3,5,10]:[1,2,3,5,10]).map(v=>`<option value="${v}" ${v===1?'selected':''}>${v} ${esc(c.unit)}</option>`).join('')}</select><button class="btn sm" data-cut="${i}">Add</button></div>`).join('')}</div>
 <div class="ph" style="height:100%;min-height:230px;border-radius:12px"><img src="${safe(S.slides[1]?.img)}" alt="Fresh meat" loading="lazy"></div></div></section>`:''}
 <section><div class="wrap three"><a class="box" href="club.html"><h3>Visit the club →</h3><p class="mute">Beers, wines, spirits and mixers.</p></a><a class="box" href="#book"><h3>Parties and catering →</h3><p class="mute">Birthdays, group meals and bulk choma.</p></a><a class="box" href="${wa}" target="_blank" rel="noopener"><h3>Order on WhatsApp →</h3><p class="mute">${esc(B.phone)}</p></a></div></section>
 ${events()}
 ${O.showGallery&&S.gallery.length?`<section><div class="wrap"><div class="head"><h2>Gallery</h2></div><div class="four">${S.gallery.map(g=>`<figure>${pic(g.img,g.caption,'All')}<figcaption class="mute">${esc(g.caption)}</figcaption></figure>`).join('')}</div></div></section>`:''}
 <section class="tint"><div class="wrap split">
 ${O.showBooking?`<div id="book"><h2>${esc(T.bookTitle)}</h2><p class="mute">Your booking is confirmed once we reply.</p><form id="bf" class="form"><label>Name<input name="Name" required></label><label>Phone<input name="Phone" type="tel" required></label><label>Date<input name="Date" type="date" min="${new Date(Date.now()+108e5).toISOString().slice(0,10)}" required></label><label>Time<input name="Time" type="time" required></label><label>Guests<input name="Guests" type="number" min="1" value="2"></label><label>Occasion<select name="Occasion"><option>Meal</option><option>Night out</option><option>Birthday</option><option>Company or group</option><option>Outside catering</option></select></label><label class="full">Notes<textarea name="Notes" rows="2"></textarea></label><button class="btn full">Send request</button></form></div>`:''}
 ${O.showFaq?`<div><h2>Questions</h2>${S.faq.map(f=>`<details><summary>${esc(f.q)}</summary><p class="mute">${esc(f.a)}</p></details>`).join('')}</div>`:''}</div></section>`;
 listing($('#list'),'food');
 let cur=0,t;const sl=$$('.slide'),dots=$$('.dots button');
 const go=i=>{cur=(i+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j===cur));dots.forEach((s,j)=>s.classList.toggle('on',j===cur));clearInterval(t);if(!still)t=setInterval(()=>go(cur+1),5500)};
 dots.forEach((d,i)=>d.onclick=()=>go(i));if(sl.length)go(0);
 const strip=$('#auto .strip');
 if(strip){let hold=false;const move=d=>{const step=strip.firstElementChild.offsetWidth+12,max=strip.scrollWidth-strip.clientWidth;let x=strip.scrollLeft+d*step;if(d>0&&strip.scrollLeft>=max-5)x=0;if(d<0&&strip.scrollLeft<=5)x=max;strip.scrollTo({left:x,behavior:'smooth'})};
  strip.onpointerenter=()=>hold=true;strip.onpointerleave=strip.onpointerup=strip.onpointercancel=()=>hold=false;$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
  if(O.autoScroll&&!still)setInterval(()=>{if(!hold&&!dlg.open&&!document.hidden)move(1)},4500)}
}
if(PAGE==='club'){
 main.innerHTML=`<section class="club-hero"><div class="wrap"><span class="kicker">Here for the vibes</span><h2>${esc(T.clubTitle)}</h2><p>${esc(T.clubSub)}</p></div></section><section><div class="wrap" id="list"></div></section>${events()}<section class="tint"><div class="wrap"><p class="mute">Strictly 18 and above. Excessive alcohol consumption is harmful to your health. Don't drink and drive.</p></div></section>`;
 listing($('#list'),'drink');
 let ok=false;try{ok=sessionStorage.getItem('so-18')}catch(x){}
 if(!ok){const g=document.createElement('dialog');g.innerHTML=`<div style="padding:24px;text-align:center;display:grid;gap:12px;justify-items:center">${brand()}<h3>Are you 18 or older?</h3><div class="row"><button class="btn" id="yes">Yes, I am</button><a class="btn alt" href="index.html">No</a></div></div>`;g.style.width='min(360px,92vw)';document.body.append(g);g.addEventListener('cancel',e=>e.preventDefault());g.showModal();$('#yes',g).onclick=()=>{try{sessionStorage.setItem('so-18','1')}catch(x){}g.close();g.remove()}}
}
save();
if(location.hash)setTimeout(()=>$(location.hash)?.scrollIntoView(),50);
})();
