(()=>{
const HASH='13a6e55318e2999328d77669f9c60e1b79d4a8081283bc79ba851c10587d7a80';
const $=s=>document.querySelector(s), app=$('#app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let S=ls.get('so-draft',null), dirty=!!S; S=S||structuredClone(window.SITE);
const PH=window.PHOTOS||{};
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const ICON={Cross:'<path d="M6 6l12 12M18 6L6 18"/>',Dashboard:'<path d="M5 20v-8M12 20V4M19 20v-11"/>',Products:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>','Product Photos':'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="M5 18l5-5 4 4 2-2 4 3"/>',Categories:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>','Banners & Slides':'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M8 3h8"/>','Butchery & Extras':'<path d="M3 7h13l5 3v3H3zM7 13v6h3v-6"/>','Offers & Events':'<path d="M3 12V4h8l10 10-7 7zM7.500 8h.01"/>','Shop Details':'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>','Quotes & Invoices':'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',Settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',View:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',Out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h9"/>'};
const icon=n=>`<svg class="i" viewBox="0 0 24 24">${ICON[n]}</svg>`;
const PAGES=['Dashboard','Products','Product Photos','Categories','Banners & Slides','Butchery & Extras','Offers & Events','Shop Details','Quotes & Invoices','Settings'];
let page='Dashboard',openKey='',query='',doc=[],printing=null;

/* sign in */
const signedIn=()=>{try{return sessionStorage.getItem('so-admin')==='1'}catch(e){return false}};
function login(){app.innerHTML=`<div class="login"><form id="login"><img src="assets/emblem.png" alt=""><h2>Admin sign in</h2><p class="mute">${esc(S.business.name)}</p><input type="password" id="pw" placeholder="Admin password" required autofocus><p id="err" role="alert" style="color:var(--accent)"></p><button class="btn main">Sign in</button><a class="mute" href="index.html">← Back to website</a></form></div>`}

function save(){dirty=true;try{ls.set('so-draft',S)}catch(e){alert('This device is out of storage space. Press Save changes now, and use smaller photos.')}const s=$('#state');if(s)s.textContent='Unpublished changes on this device'}
const cats=()=>[...new Set(S.products.map(p=>p.cat))];
const money=n=>'KSh '+(+n||0).toLocaleString();
const sumOf=q=>q.lines.reduce((t,l)=>t+(+l.price||0)*l.qty,0);
const imgOf=p=>p.img||PH[p.name]||'';

/* fields */
function field(path,lab,type,val){const a=`data-p="${path}"`;
 if(type==='bool')return `<label class="check"><input type="checkbox" ${a} ${val?'checked':''}>${esc(lab)}</label>`;
 if(Array.isArray(type))return `<label>${esc(lab)}<select ${a}>${type.map(o=>`<option ${o===val?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
 if(type==='image')return `<label>${esc(lab)} (link)<input ${a} value="${esc(val)}"></label><label>or upload from this device<input type="file" accept="image/*" data-up="${path}"></label>`;
 return `<label>${esc(lab)}<input type="${type||'text'}" ${a} value="${esc(val)}"></label>`}
const P={products:{name:'Name',page:['Shown on',['food','drink']],cat:'Category',desc:'Description',price:['Price (KES)','number'],sizes:'Sizes, e.g. Half:500, Full:950',img:['Photo','image'],available:['In stock','bool'],popular:['Show in popular strip','bool']},
 slides:{kicker:'Small line',title:'Title',sub:'Text',button:'Button label',link:'Button link',img:['Photo','image']},
 cuts:{name:'Cut',price:['Price per unit (KES)','number'],unit:'Unit (kg or bird)'},extras:{name:'Extra',price:['Price (KES)','number']},
 offers:{title:'Offer',details:'Details',price:['Price (KES)','number']},events:{title:'Event',date:'When',details:'Details'},gallery:{caption:'Caption',img:['Photo','image']},
 areas:{name:'Delivery area',fee:['Fee (KES)','number']},faq:{q:'Question',a:'Answer'}};
function list(k,title){const q=query.toLowerCase();
 return `<div class="card"><div class="head"><h3>${title}</h3><button class="btn sm main" data-new="${k}">+ Add new</button></div></div>`+S[k].map((it,i)=>{const name=it.name||it.title||it.q||it.caption||'New item';if(k==='products'&&q&&!(name+' '+it.cat).toLowerCase().includes(q))return '';const key=k+'.'+i,src=k==='products'?imgOf(it):it.img;
 return `<details class="card" data-key="${key}" ${key===openKey?'open':''}><summary>${src?`<img class="thumb" src="${esc(src)}" alt="">`:''}<span>${esc(name)} <small class="mute">${esc(it.cat||'')}${it.available===false?' · out of stock':''}</small></span><button class="btn sm" data-move="${key}" aria-label="Move up">↑</button><button class="btn sm" data-del="${key}">Delete</button></summary><div class="form">${Object.entries(P[k]).map(([n,d])=>{const [l,t]=Array.isArray(d)?d:[d];return field(`${key}.${n}`,l,t,it[n])}).join('')}</div></details>`}).join('')}
const group=(k,title,type)=>`<div class="card"><h3>${title}</h3><div class="form">${Object.entries(S[k]).map(([n,v])=>field(`${k}.${n}`,n.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()),typeof v==='boolean'?'bool':type,v)).join('')}</div></div>`;

const VIEW={
Dashboard(){const q=ls.get('so-orders',[]),max=Math.max(1,...cats().map(c=>S.products.filter(p=>p.cat===c).length));
 const st=(i,v,l)=>`<div class="card stat"><i>${icon(i)}</i><div><b>${v}</b><span class="mute">${l}</span></div></div>`;
 return `<div class="stats">${st('Products',S.products.length,'Products')}${st('Categories',cats().length,'Categories')}${st('Quotes & Invoices',q.length,'Quotes / invoices')}${st('Offers & Events',money(q.reduce((t,x)=>t+sumOf(x),0)),'Total value')}${st('Cross',S.products.filter(p=>!p.available).length,'Out of stock')}</div>
 <div class="two"><div class="card"><h3>Products per category</h3>${cats().map(c=>{const n=S.products.filter(p=>p.cat===c).length;return `<div class="barrow"><span>${esc(c)}</span><div><i style="width:${n/max*100}%"></i></div><span>${n}</span></div>`}).join('')}</div>
 <div class="card"><div class="head"><h3>Recent orders and quotes</h3><button class="btn sm" data-go="Quotes & Invoices">View all</button></div>${q.length?`<table>${q.slice(0,7).map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(x.name)}</td><td>${esc(x.type)}</td><td>${sumOf(x)?money(sumOf(x)):'To confirm'}</td></tr>`).join('')}</table>`:'<p class="mute">Nothing yet. Orders placed in this browser and quotes you create show here. Customer orders reach you on WhatsApp.</p>'}</div></div>
 <div class="card"><h3>Quick actions</h3><div class="row"><button class="btn main" data-new="products">+ Add product</button><button class="btn" data-go="Banners & Slides">Edit banners</button><button class="btn" data-go="Shop Details">Shop details</button><a class="btn" href="index.html" target="_blank">View website</a></div></div>`},
Products(){return `<input id="find" placeholder="Search products" value="${esc(query)}">`+list('products','All products')},
'Product Photos'(){return `<div class="card row"><input id="find" placeholder="Search" value="${esc(query)}" style="max-width:300px"><span class="mute">${S.products.filter(p=>!imgOf(p)).length} products show a drawing because they have no photo. Upload your own here.</span></div><div class="photos">${S.products.map((p,i)=>(p.name+p.cat).toLowerCase().includes(query.toLowerCase())?`<div class="card"><div class="pv" ${imgOf(p)?`style="background-image:url('${esc(encodeURI(decodeURI(imgOf(p))).replace(/&#39;|'/g,'%27'))}')"`:''}>${imgOf(p)?'':'Drawing'}</div><b style="font-weight:500">${esc(p.name)}</b><input type="file" accept="image/*" data-up="products.${i}.img">${p.img?`<button class="btn sm" data-clear="${i}">Remove my photo</button>`:''}</div>`:'').join('')}</div>`},
Categories(){return `<div class="card scroll"><h3>Categories</h3><table><tr><th>Name</th><th>Products</th><th></th></tr>${cats().map(c=>`<tr><td>${esc(c)}</td><td>${S.products.filter(p=>p.cat===c).length}</td><td><button class="btn sm" data-ren="${esc(c)}">Rename</button> <button class="btn sm" data-addto="${esc(c)}">Add product</button> <button class="btn sm" data-delcat="${esc(c)}">Delete</button></td></tr>`).join('')}</table></div><form class="card row" id="newcat"><input name="name" placeholder="New category name" required style="max-width:260px"><select name="page" style="width:auto"><option value="food">Food menu</option><option value="drink">Club page</option></select><button class="btn main">Add category</button></form>`},
'Banners & Slides'(){return list('slides','Banners')},
'Butchery & Extras'(){return list('cuts','Butchery cuts')+list('extras','Food extras')},
'Offers & Events'(){return list('offers','Offers')+list('events','Events')+list('gallery','Gallery')},
'Shop Details'(){return group('business','Business details')+list('areas','Delivery areas')+list('faq','Questions and answers')},
'Quotes & Invoices'(){const q=ls.get('so-orders',[]);const d=printing!=null?q[printing]:null;
 return `<form class="card" id="qf"><h3>New quote or invoice</h3><div class="form"><label>Type<select name="type"><option>Quote</option><option>Invoice</option></select></label><label>Customer<input name="name" required></label><label>Phone<input name="phone"></label></div>
 <div class="row" style="margin:10px 0"><select id="qp" style="max-width:260px">${[...S.products,...S.cuts.map(c=>({name:c.name+' (per '+c.unit+')',price:c.price}))].map(p=>`<option data-price="${+p.price||0}">${esc(p.name)}</option>`).join('')}</select><input id="qq" type="number" value="1" min="0.5" step="0.5" style="width:80px" aria-label="Quantity"><input id="qr" type="number" placeholder="Unit price" style="width:120px"><button type="button" class="btn" data-line>Add line</button></div>
 ${doc.length?`<table>${doc.map((l,i)=>`<tr><td>${esc(l.item)}</td><td>${l.qty} × ${money(l.price)}</td><td><button type="button" class="btn sm" data-unline="${i}">Remove</button></td></tr>`).join('')}</table>`:''}<p style="margin-top:10px"><button class="btn main">Save</button></p></form>
 <div class="card scroll"><h3>Saved</h3>${q.length?`<table>${q.map((x,i)=>`<tr><td>${esc(x.date)}</td><td>${esc(x.name)}</td><td>${esc(x.type)}</td><td>${money(sumOf(x))}</td><td><button class="btn sm" data-view="${i}">Open</button></td></tr>`).join('')}</table>`:'<p class="mute">None yet.</p>'}</div>
 ${d?`<div class="card" id="printable"><h2>${esc(S.business.name)}</h2><p class="mute">${esc(S.business.address)} · ${esc(S.business.phone)}</p><h3 style="margin-top:14px">${esc(d.type)} · ${esc(d.date)}</h3><p>${esc(d.name)} ${esc(d.phone)}</p><table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>${d.lines.map(l=>`<tr><td>${esc(l.item)}</td><td>${l.qty}</td><td>${money(l.price)}</td><td>${money(l.price*l.qty)}</td></tr>`).join('')}<tr><td colspan="3">Total</td><td>${money(sumOf(d))}</td></tr></table>${S.business.till?`<p>M-Pesa Till ${esc(S.business.till)}</p>`:''}<p class="row" style="margin-top:10px"><button class="btn main" onclick="print()">Print or save as PDF</button></p></div>`:''}`},
Settings(){const g=ls.get('so-gh',{});let tok='';try{tok=sessionStorage.getItem('so-token')||''}catch(e){}
 return `<form class="card" id="gh"><h3>Publishing to GitHub</h3><p class="mute">Once filled in, Save changes publishes to your live site. Use a fine-grained token for this repository only, with Contents set to Read and write. The token is forgotten when you close this tab.</p><div class="form"><label>GitHub username<input name="owner" value="${esc(g.owner)}"></label><label>Repository<input name="repo" value="${esc(g.repo)}"></label><label>Branch<input name="branch" value="${esc(g.branch||'main')}"></label><label>Token<input name="token" type="password" value="${esc(tok)}" autocomplete="off"></label></div><p style="margin-top:10px"><button class="btn main">Keep these details</button></p></form>
 ${group('theme','Colours','color')}${group('options','Sections and options')}${group('text','Headings')}
 <form class="card" id="pwf"><h3>Change password</h3><div class="row"><input type="password" name="pw" minlength="8" placeholder="New password, 8 or more characters" required style="max-width:300px"><button class="btn">Change</button></div></form>
 <div class="card"><h3>Backup and reset</h3><div class="row"><button class="btn" data-dl>Download data.js</button><button class="btn" data-reset>Discard unpublished changes</button><label>Restore from data.js<input type="file" id="imp" accept=".js"></label></div></div>`}
};
function draw(){if(!signedIn())return login();const y=window.scrollY;
 app.innerHTML=`<div class="shell"><nav class="side"><div class="who"><img src="assets/emblem.png" alt=""><span><b>${esc(S.business.name)}</b><small>Admin panel</small></span></div>${PAGES.map(p=>`<button class="${p===page?'on':''}" data-go="${p}">${icon(p)}${p}</button>`).join('')}<a class="end" href="index.html" target="_blank">${icon('View')}View website</a><button data-out>${icon('Out')}Sign out</button></nav>
 <main><div class="head"><div><h1>${page}</h1><span class="mute" id="state">${dirty?'Unpublished changes on this device':'Matches the published site'}</span></div><div class="row"><button class="btn main" data-publish>✓ Save changes</button><span class="mute" id="msg">Publishes to GitHub if set up in Settings. Otherwise downloads data.js to upload.</span></div></div>${VIEW[page]()}</main></div>`;window.scrollTo(0,y)}
const go=p=>{page=p;query='';openKey='';printing=null;draw();window.scrollTo(0,0)};
const file=()=>'window.SITE='+JSON.stringify(S,null,1)+';\n';
function download(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file()],{type:'text/javascript'}));a.download='data.js';a.click()}
async function publish(){const g=ls.get('so-gh',{}),m=$('#msg');let tok='';try{tok=sessionStorage.getItem('so-token')||''}catch(e){}
 if(!(g.owner&&g.repo&&tok)){download();m.textContent='data.js downloaded. Upload it into the assets folder on GitHub.';return}
 m.textContent='Publishing…';const url=`https://api.github.com/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}/contents/assets/data.js`,h={Authorization:'Bearer '+tok,Accept:'application/vnd.github+json'},body=file();
 try{const c=await fetch(url+'?ref='+encodeURIComponent(g.branch),{headers:h});if(!c.ok&&c.status!==404)throw new Error('GitHub said '+c.status);const old=c.ok?(await c.json()).sha:undefined;
  const bytes=new TextEncoder().encode(body);let bin='';for(let i=0;i<bytes.length;i+=32768)bin+=String.fromCharCode(...bytes.subarray(i,i+32768));
  const r=await fetch(url,{method:'PUT',headers:h,body:JSON.stringify({message:'Update website content',content:btoa(bin),sha:old,branch:g.branch})});if(!r.ok)throw new Error('GitHub said '+r.status);
  localStorage.removeItem('so-draft');dirty=false;$('#state').textContent='Published';m.textContent='Published. The live site updates in a few minutes.'}
 catch(e){m.textContent='Not published. '+e.message+'. Check Settings.'}}
function set(path,v){const k=path.split('.'),last=k.pop();k.reduce((o,x)=>o[x],S)[last]=v;save()}
function addProduct(cat,pg){S.products.unshift({id:'p'+Date.now(),page:pg,cat,name:'New product',desc:'',img:'',price:0,sizes:'',available:true,popular:false});save();go('Products');openKey='products.0';draw()}
document.addEventListener('input',e=>{const t=e.target;if(t.id==='find'){query=t.value;const pos=t.selectionStart;draw();const f=$('#find');f.focus();f.setSelectionRange(pos,pos);return}
 if(t.dataset.p)set(t.dataset.p,t.type==='checkbox'?t.checked:t.type==='number'?+t.value:t.value)});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.dataset.up&&t.files[0]){try{const img=await createImageBitmap(t.files[0]),s=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);set(t.dataset.up,c.toDataURL('image/jpeg',.72));draw()}catch(err){alert('That picture could not be read. Use a JPG or PNG.')}}
 if(t.id==='imp'&&t.files[0]){try{const x=await t.files[0].text();S=JSON.parse(x.slice(x.indexOf('{'),x.lastIndexOf('}')+1));save();draw()}catch(err){alert('That file could not be read.')}}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
 if(f.id==='login'){const h=await sha($('#pw').value);if(h===(S.adminHash||HASH)||h===(window.SITE.adminHash||HASH)){try{sessionStorage.setItem('so-admin','1')}catch(x){}draw()}else $('#err').textContent='Wrong password.'}
 if(f.id==='gh'){ls.set('so-gh',{owner:d.owner.trim(),repo:d.repo.trim(),branch:d.branch.trim()||'main'});sessionStorage.setItem('so-token',d.token.trim());$('#msg').textContent='Kept. Press Save changes to publish.'}
 if(f.id==='pwf'){S.adminHash=await sha(d.pw);save();f.reset();$('#msg').textContent='Password changed. Press Save changes to publish it.'}
 if(f.id==='newcat')addProduct(d.name.trim(),d.page);
 if(f.id==='qf'){if(!doc.length)return alert('Add at least one line.');ls.set('so-orders',[{type:d.type,date:new Date().toLocaleDateString('en-CA'),name:d.name,phone:d.phone,lines:doc},...ls.get('so-orders',[])]);doc=[];printing=0;draw()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,has=k=>b.hasAttribute('data-'+k);
 if(d.go)go(d.go);
 if(has('out')){sessionStorage.removeItem('so-admin');login()}
 if(has('publish'))publish();if(has('dl'))download();
 if(has('reset')&&confirm('Discard all unpublished changes?')){localStorage.removeItem('so-draft');location.reload()}
 if(d.new){const k=d.new;if(k==='products')return addProduct(cats()[0]||'Choma','food');const it=Object.fromEntries(Object.keys(P[k]).map(n=>[n,['price','fee'].includes(n)?0:'']));S[k].unshift(it);openKey=k+'.0';save();draw()}
 if(d.del){e.preventDefault();const [k,i]=d.del.split('.');if(confirm('Delete this item?')){S[k].splice(+i,1);openKey='';save();draw()}}
 if(d.move){e.preventDefault();const [k,i]=d.move.split('.'),n=+i;if(n){[S[k][n-1],S[k][n]]=[S[k][n],S[k][n-1]];openKey='';save();draw()}}
 if(d.clear){S.products[d.clear].img='';save();draw()}
 if(d.ren){const n=prompt('New name for '+d.ren,d.ren);if(n&&n.trim()){S.products.forEach(p=>{if(p.cat===d.ren)p.cat=n.trim()});save();draw()}}
 if(d.addto)addProduct(d.addto,S.products.find(p=>p.cat===d.addto).page);
 if(d.delcat&&confirm(`Delete "${d.delcat}" and all its products?`)){S.products=S.products.filter(p=>p.cat!==d.delcat);save();draw()}
 if(has('line')){const o=$('#qp').selectedOptions[0];doc.push({item:o.textContent,qty:+$('#qq').value||1,price:+($('#qr').value||o.dataset.price)});keep()}
 if(d.unline){doc.splice(+d.unline,1);keep()}
 if(d.view){printing=+d.view;draw();$('#printable').scrollIntoView()}});
function keep(){const v=Object.fromEntries(new FormData($('#qf')));draw();for(const k in v)$('#qf').elements[k].value=v[k]}
document.addEventListener('toggle',e=>{const d=e.target.dataset?.key;if(d){if(e.target.open)openKey=d;else if(openKey===d)openKey=''}},true);
draw();
})();
