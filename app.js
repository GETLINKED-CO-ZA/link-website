const WHATSAPP='27000000000'; // <- your WhatsApp number, no + or spaces
const img=n=>`<img src="/images/${n}" alt="" loading="lazy" onerror="this.remove()">`;
const R=n=>'R'+n.toLocaleString('en-ZA');
// ---------- EDIT YOUR CONTENT HERE ----------
const PACKAGES=[
 {id:'gf-seed',name:'Seed',price:1500,img:'gf-seed.jpg',inc:['Starter kit','1 workshop','Support for 1 month']},
 {id:'gf-grow',name:'Grow',price:4500,img:'gf-grow.jpg',inc:['Everything in Seed','3 workshops','On-site visit','Support for 3 months']},
 {id:'gf-thrive',name:'Thrive',price:9500,img:'gf-thrive.jpg',inc:['Everything in Grow','Full installation','Monthly check-ins','Support for 12 months']}];
const SERVICES=[
 {id:'sv-photo',name:'Photography',img:'sv-photo.jpg',opts:[['Portrait session',1200],['Event coverage (4h)',3500],['Product shoot',2800]]},
 {id:'sv-video',name:'Videography',img:'sv-video.jpg',opts:[['Promo reel',4500],['Event highlights',6000]]},
 {id:'sv-design',name:'Graphic design',img:'sv-design.jpg',opts:[['Logo',1800],['Brand pack',6500],['Poster / flyer',650]]}];
const PRODUCTS=[
 {id:'p-1',name:'Pieker product 1',brand:'Pieker',price:120,img:'pieker-1.jpg'},
 {id:'p-2',name:'Pieker product 2',brand:'Pieker',price:150,img:'pieker-2.jpg'},
 {id:'p-3',name:'Plaasjaap product 1',brand:'Plaasjaap',price:95,img:'plaasjaap-1.jpg'},
 {id:'p-4',name:'Plaasjaap product 2',brand:'Plaasjaap',price:110,img:'plaasjaap-2.jpg'},
 {id:'p-5',name:'Wolfbear product 1',brand:'Wolfbear',price:240,img:'wolfbear-1.jpg'},
 {id:'p-6',name:'Wolfbear product 2',brand:'Wolfbear',price:280,img:'wolfbear-2.jpg'}];
// Upload PDFs to /magazines and add a line here. Newest first.
const MAGAZINES=[
 {title:'Issue 1',date:'2026',cover:'mag-1.jpg',pdf:'/magazines/issue-1.pdf'}];
const TERMS=[
 {id:'general',name:'General',img:'t-general.jpg',text:'Add your general terms and conditions here.'},
 {id:'green-fever',name:'Project Green Fever',img:'t-gf.jpg',text:'Add the Project Green Fever terms here.'},
 {id:'services',name:'Services',img:'t-services.jpg',text:'Add the services terms here (bookings, cancellations, deposits).'},
 {id:'shop',name:'Shop',img:'t-shop.jpg',text:'Add the shop terms here (delivery, returns, payment).'},
 {id:'privacy',name:'Privacy',img:'t-privacy.jpg',text:'Add your privacy policy here.'}];
// --------------------------------------------
const NAV=[['/project-green-fever','Green Fever'],['https://flam.getlinked.co.za','F.L.A.M'],['/the-linkage-magazine','Linkage Magazine'],['/services','Services'],['https://havencafe.getlinked.co.za','Haven Café'],['/shop','Shop'],['/terms','Terms']];
let cart=[];try{cart=JSON.parse(localStorage.getItem('gl-cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('gl-cart',JSON.stringify(cart))}catch(e){}draw()};
const $=s=>document.querySelector(s);
function add(id,name,price){const i=cart.find(c=>c.id===id);i?i.q++:cart.push({id,name,price,q:1});save();$('#drawer').classList.add('open')}
function draw(){
 $('#cartCount').textContent=cart.reduce((a,c)=>a+c.q,0);
 $('#items').innerHTML=cart.length?cart.map((c,n)=>`<div class="ci"><div><strong>${c.name}</strong><br>${c.q} × ${R(c.price)}</div><button data-d="${n}" aria-label="Remove ${c.name}">✕</button></div>`).join(''):'<p>Your cart is empty.</p>';
 const t=cart.reduce((a,c)=>a+c.q*c.price,0);$('#total').textContent=R(t);
 const msg='Hi GetLinked, I would like to order:\n'+cart.map(c=>`${c.q} × ${c.name} (${R(c.price*c.q)})`).join('\n')+`\nTotal: ${R(t)}`;
 $('#checkout').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
function chrome(){
 const p=location.pathname.replace(/\/$/,'');
 document.body.insertAdjacentHTML('afterbegin',`<header><a class="logo" href="/">GetLinked</a><nav>${NAV.map(([h,t])=>`<a href="${h}"${h===p?' class="on"':''}>${t}</a>`).join('')}</nav>
 <button id="cartBtn" aria-label="Open cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h3l2.7 12.4a2 2 0 002 1.6h8.1a2 2 0 002-1.5L21 7H6"/><circle cx="10" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/></svg><span id="cartCount">0</span></button></header>
 <aside id="drawer"><div style="display:flex;justify-content:space-between"><h2>Your cart</h2><button id="cx" class="btn sm alt" style="color:var(--ink)">Close</button></div>
 <div class="items" id="items"></div><p class="price">Total <span id="total"></span></p><a id="checkout" class="btn" style="text-align:center;margin-top:.5rem">Order on WhatsApp</a></aside>`);
 document.body.insertAdjacentHTML('beforeend',`<footer><span>© GetLinked</span><a href="/terms">Terms and conditions</a><a href="/">getlinked.co.za</a></footer>`);
 $('#cartBtn').onclick=()=>$('#drawer').classList.toggle('open');$('#cx').onclick=()=>$('#drawer').classList.remove('open');
 $('#items').onclick=e=>{const d=e.target.dataset.d;if(d!==undefined){cart.splice(+d,1);save()}};
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-add]');if(b){const[i,n,p]=b.dataset.add.split('|');return add(i,n,+p)}
  const o=e.target.closest('[data-opt]');if(o){const s=$('#'+o.dataset.opt),[n,p]=s.value.split('|');return add(o.dataset.opt+'-'+n,o.dataset.name+': '+n,+p)}
  const a=e.target.closest('a[href]');if(!a||a.target||e.ctrlKey||e.metaKey||a.id==='checkout')return;
  const u=new URL(a.href,location);if(u.protocol.startsWith('http')&&!(u.hash&&u.pathname===location.pathname)){e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=u.href,1100)}
 });
 addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('out')});
}
const card=(im,h,body,foot)=>`<article class="card"><div class="ph">${img(im)}</div><div class="b"><h3>${h}</h3>${body}<div class="row">${foot}</div></div></article>`;
const R_={
 packages:()=>PACKAGES.map(p=>card(p.img,p.name,`<ul>${p.inc.map(i=>`<li>${i}</li>`).join('')}</ul>`,`<span class="price">${R(p.price)}</span><button class="btn sm" data-add="${p.id}|Green Fever ${p.name}|${p.price}">Add to cart</button>`)).join(''),
 services:()=>SERVICES.map(s=>card(s.img,s.name,`<select id="${s.id}" aria-label="${s.name} option">${s.opts.map(([n,p])=>`<option value="${n}|${p}">${n} – ${R(p)}</option>`).join('')}</select>`,`<button class="btn sm" data-opt="${s.id}" data-name="${s.name}">Add to cart</button>`)).join(''),
 shop:()=>PRODUCTS.map(p=>card(p.img,p.name,`<small>${p.brand}</small>`,`<span class="price">${R(p.price)}</span><button class="btn sm" data-add="${p.id}|${p.name}|${p.price}">Add to cart</button>`)).join(''),
 magazines:()=>{const[m,...rest]=MAGAZINES;return`<div class="mag"><div class="ph">${img(m.cover)}</div><div><h2>${m.title}</h2><p>${m.date}</p><br><a class="btn" href="${m.pdf}">Read now</a></div></div>
 ${rest.length?`<h2 style="margin:3rem 0 1rem">Earlier issues</h2><div class="grid">${rest.map(x=>card(x.cover,x.title,`<small>${x.date}</small>`,`<a class="btn sm" href="${x.pdf}">Read</a>`)).join('')}</div>`:''}`},
 terms:()=>`<div class="terms-pick">${TERMS.map(t=>`<button data-t="${t.id}" style="background-image:linear-gradient(rgba(16,35,26,.35),rgba(16,35,26,.8)),url(/images/${t.img}),linear-gradient(135deg,#2f6b3f,#8fb996)">${t.name}</button>`).join('')}</div><div id="tbody" aria-live="polite"></div>`
};
document.addEventListener('DOMContentLoaded',()=>{
 chrome();draw();
 document.querySelectorAll('[data-render]').forEach(el=>el.innerHTML=R_[el.dataset.render]());
 if($('.terms-pick')){const show=id=>{const t=TERMS.find(x=>x.id===id);if(!t)return;document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===id));$('#tbody').className='show';$('#tbody').innerHTML=`<h2>${t.name}</h2><br><p>${t.text}</p>`};
  $('.terms-pick').onclick=e=>{const b=e.target.closest('[data-t]');if(b){history.replaceState(0,'','#'+b.dataset.t);show(b.dataset.t)}};show(location.hash.slice(1))}
});
