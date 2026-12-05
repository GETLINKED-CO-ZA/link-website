const img=n=>`<img src="/images/${n}" alt="" loading="lazy" onerror="this.remove()">`;
const R=n=>'R'+n.toLocaleString('en-ZA');
// --------------------------------------------
const NAV=[['/project-green-fever','Green Fever'],['https://flam.getlinked.co.za','F.L.A.M'],['/the-linkage-magazine','Linkage Magazine'],['/services','Services'],['https://havencafe.getlinked.co.za','Haven Café'],['/shop','Shop'],['/contact','Contact'],['/terms','Terms']];
let cart=[];try{cart=JSON.parse(localStorage.getItem('gl-cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('gl-cart',JSON.stringify(cart))}catch(e){}draw()};
const $=s=>document.querySelector(s);
function add(id,name,price){const i=cart.find(c=>c.id===id);i?i.q++:cart.push({id,name,price,q:1});save();$('#drawer').classList.add('open')}
function draw(){
 $('#cartCount').textContent=cart.reduce((a,c)=>a+c.q,0);
 $('#items').innerHTML=cart.length?cart.map((c,n)=>`<div class="ci"><div><strong>${c.name}</strong><br>${c.q} × ${R(c.price)}</div><button data-d="${n}" aria-label="Remove ${c.name}">✕</button></div>`).join(''):'<p>Your cart is empty.</p>';
 const t=cart.reduce((a,c)=>a+c.q*c.price,0);$('#total').textContent=R(t);
}
function chrome(){
 const p=location.pathname.replace(/\/$/,'');
 document.body.insertAdjacentHTML('afterbegin',`<header><a class="logo" href="/"><img src="/images/logo-white.png" alt="LINK – home"></a><nav id="nav">${NAV.map(([h,t])=>`<a href="${h}"${h===p?' class="on"':''}>${t}</a>`).join('')}</nav>
 <button id="cartBtn" aria-label="Open cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h3l2.7 12.4a2 2 0 002 1.6h8.1a2 2 0 002-1.5L21 7H6"/><circle cx="10" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/></svg><span id="cartCount">0</span></button><button id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></header>
 <aside id="drawer"><div style="display:flex;justify-content:space-between"><h2>Your cart</h2><button id="cx" class="btn sm alt" style="color:var(--ink)">Close</button></div>
 <div class="items" id="items"></div><p class="price">Total <span id="total"></span></p><input id="cn" placeholder="Your name" autocomplete="name"><input id="ce" type="email" placeholder="Your email" autocomplete="email"><button id="checkout" class="btn">Pay with Paystack</button><p id="cmsg" role="status"></p></aside>`);
 document.body.insertAdjacentHTML('beforeend',`<footer><span>© GetLinked</span><a href="/terms">Terms and conditions</a><a href="/">getlinked.co.za</a></footer>`);
 $('#menuBtn').onclick=()=>{const h=$('header'),o=h.classList.toggle('menu-open');$('#menuBtn').setAttribute('aria-expanded',o)};
 $('#cartBtn').onclick=()=>$('#drawer').classList.toggle('open');$('#cx').onclick=()=>$('#drawer').classList.remove('open');
 $('#checkout').onclick=async()=>{const m=$('#cmsg'),b=$('#checkout');if(!cart.length){m.textContent='Your cart is empty.';return}
  const name=$('#cn').value.trim(),email=$('#ce').value.trim();if(!name||!/^\S+@\S+\.\S+$/.test(email)){m.textContent='Enter your name and a valid email.';return}
  b.disabled=true;m.textContent='Taking you to Paystack…';
  try{const r=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,items:cart.map(c=>({id:c.id,q:c.q}))})});const d=await r.json();if(!r.ok||!d.url)throw new Error(d.error||'Checkout failed');location.href=d.url}
  catch(e){m.textContent=e.message;b.disabled=false}};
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
 chrome();if(document.body.dataset.clear){cart=[];save()}draw();
 document.querySelectorAll('[data-render]').forEach(el=>el.innerHTML=R_[el.dataset.render]());
 if($('.terms-pick')){const show=id=>{const t=TERMS.find(x=>x.id===id);if(!t)return;document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===id));$('#tbody').className='show';$('#tbody').innerHTML=`<h2>${t.name}</h2><br><p>${t.text}</p>`};
  $('.terms-pick').onclick=e=>{const b=e.target.closest('[data-t]');if(b){history.replaceState(0,'','#'+b.dataset.t);show(b.dataset.t)}};show(location.hash.slice(1))}
 const f=$('#contactForm');if(f)f.onsubmit=async e=>{e.preventDefault();const m=$('#fmsg'),b=f.querySelector('button');b.disabled=true;m.textContent='Sending…';
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not send');f.reset();m.textContent='Thank you. LINK has received your message and we have emailed you a confirmation.'}
  catch(err){m.textContent=err.message}b.disabled=false};
});
