
const PRODUCTS = [
  {id:'car', name:'Mainan Mobil', price:34000, img:'assets/images/car.svg'},
  {id:'robot', name:'Robot Pintar', price:120000, img:'assets/images/robot.svg'},
  {id:'doll', name:'Boneka Lucu', price:68000, img:'assets/images/doll.svg'},
  {id:'blocks', name:'Balok Edukatif', price:95000, img:'assets/images/blocks.svg'},
  {id:'ball', name:'Bola Pelangi', price:45000, img:'assets/images/ball.svg'},
  {id:'lego', name:'Set LEGO Mini', price:110000, img:'assets/images/lego.svg'},
  {id:'plane', name:'Pesawat Mini', price:75000, img:'assets/images/plane.svg'},
  {id:'bear', name:'Boneka Beruang', price:88000, img:'assets/images/bear.svg'},
  {id:'puzzle', name:'Puzzle Edukasi', price:59000, img:'assets/images/puzzle.svg'},
  {id:'bike', name:'Sepeda Mini', price:250000, img:'assets/images/bike.svg'}
];

const fmt = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
const q = s => document.querySelector(s);
const qa = s => Array.from(document.querySelectorAll(s));

const CART_KEY = 'nish_cart_v1';
const TESTI_KEY = 'nish_testi_v1';
function readCart(){ return JSON.parse(localStorage.getItem(CART_KEY)||'[]'); }
function writeCart(v){ localStorage.setItem(CART_KEY, JSON.stringify(v)); updateCartCount(); }
function readTesti(){ return JSON.parse(localStorage.getItem(TESTI_KEY)||'[]'); }
function writeTesti(v){ localStorage.setItem(TESTI_KEY, JSON.stringify(v)); }

function updateCartCount(){ const ct = readCart().reduce((s,i)=>s+i.qty,0); qa('#cartCount,#cartCount2,#cartCount3').forEach(el=>{ if(el) el.textContent = ct; }); }

function renderSlider(){ const wrap = q('#slider'); if(!wrap) return; const best = PRODUCTS.slice(0,5); wrap.innerHTML = best.map(p=>`<article class="card"><img src="${p.img}" alt="${p.name}"><div class="title">${p.name}</div><div class="price">${fmt(p.price)}</div><div class="actions"><button class="btn primary add" data-id="${p.id}">Tambah</button></div></article>`).join(''); }

function renderAll(){ const wrap = q('#allProducts'); if(!wrap) return; wrap.innerHTML = PRODUCTS.map(p=>`<div class="product-card"><img src="${p.img}" alt="${p.name}"><div class="title">${p.name}</div><div class="price">${fmt(p.price)}</div><div class="actions"><button class="btn outline view" data-id="${p.id}">Lihat</button><button class="btn primary add" data-id="${p.id}">Tambah ke Keranjang</button></div></div>`).join(''); }

function renderTestiPreview(){ const arr = readTesti(); const el = q('#testiPreview'); if(!el) return; el.innerHTML = arr.slice(0,3).map(t=>`<div class="testi"><strong>${t.nama}</strong><p>${t.pesan}</p></div>`).join('') || '<p>Belum ada testimoni.</p>'; }
function renderAllTesti(){ const arr = readTesti(); const el = q('#allTesti'); if(!el) return; el.innerHTML = arr.map(t=>`<div class="testi"><strong>${t.nama}</strong><p>${t.pesan}</p></div>`).join('') || '<p>Belum ada testimoni.</p>'; }

function openCart(id){ q('#cartDrawer').classList.add('open'); q('#backdrop').classList.add('show'); renderCart(); }
function closeCart(){ q('#cartDrawer').classList.remove('open'); q('#backdrop').classList.remove('show'); }

function renderCart(){ const items = readCart(); const wrap = q('#cartItems'); const sub = q('#cartSubtotal'); if(!wrap) return; if(items.length===0){ wrap.innerHTML='<p>Keranjang kosong.</p>'; sub.textContent = fmt(0); return; } let sum=0; wrap.innerHTML = items.map(it=>{ const p = PRODUCTS.find(x=>x.id===it.id); const line = p.price*it.qty; sum+=line; return `<div class="cart-item"><img src="${p.img}" alt="${p.name}"><div><div><strong>${p.name}</strong></div><div class="price">${fmt(p.price)} × ${it.qty}</div><div class="qty"><button data-act="dec" data-id="${it.id}">−</button><span>${it.qty}</span><button data-act="inc" data-id="${it.id}">+</button><button data-act="rm" data-id="${it.id}" style="margin-left:8px">Hapus</button></div></div><div><strong>${fmt(line)}</strong></div></div>`; }).join(''); sub.textContent = fmt(sum); }

function addToCart(id){ const cart = readCart(); const f = cart.find(i=>i.id===id); if(f) f.qty+=1; else cart.push({id,qty:1}); writeCart(cart); }
function changeQty(id,delta){ let cart = readCart().map(i=> i.id===id ? {...i, qty: Math.max(1, i.qty+delta)} : i); writeCart(cart); renderCart(); }
function removeItem(id){ let cart = readCart().filter(i=>i.id!==id); writeCart(cart); renderCart(); }

function checkout(){ const cart = readCart(); if(cart.length===0){ alert('Keranjang kosong!'); return; } const lines = cart.map(i=>{ const p = PRODUCTS.find(x=>x.id===i.id); return `• ${p.name} x ${i.qty} = ${fmt(p.price*i.qty)}`; }).join('\n'); const total = cart.reduce((s,i)=> s + PRODUCTS.find(p=>p.id===i.id).price * i.qty, 0); const msg = `Halo Nishstory Toys!\nSaya ingin pesan:\n${lines}\nTotal: ${fmt(total)}\nAlamat: Jl. Dipenogoro 74, Bogor`; window.open('https://wa.me/6281234567890?text=' + encodeURIComponent(msg), '_blank'); }

document.addEventListener('click', (e)=>{ const add = e.target.closest('.add'); if(add) addToCart(add.dataset.id); if(e.target.id==='openCart') openCart(); if(e.target.id==='closeCart') closeCart(); if(e.target.id==='checkoutBtn') checkout(); if(e.target.id==='checkoutBtn2') checkout(); if(e.target.id==='checkoutBtn3') checkout(); if(e.target.id==='ctaCheckout') openCart(); if(e.target.dataset && e.target.dataset.act){ const {act,id} = e.target.dataset; if(act==='inc') changeQty(id,+1); if(act==='dec') changeQty(id,-1); if(act==='rm') removeItem(id); } });
document.addEventListener('DOMContentLoaded', ()=>{ renderSlider(); renderAll(); renderTestiPreview(); renderAllTesti(); updateCartCount(); if(readTesti().length===0){ writeTesti([{nama:'Bunda Sari',pesan:'Mainannya aman dan seru! Anak saya suka.'},{nama:'Pak Joko',pesan:'Pelayanan cepat, kirim rapi.'},{nama:'Dita',pesan:'Balok edukatifnya bikin kreatif.'}]); renderTestiPreview(); renderAllTesti(); } const slider = q('#slider'); const prev = q('#prev'); const next = q('#next'); if(prev && next && slider){ prev.addEventListener('click', ()=> slider.scrollBy({left:-300, behavior:'smooth'})); next.addEventListener('click', ()=> slider.scrollBy({left:300, behavior:'smooth'})); } qa('#yr,#yr2,#yr3').forEach(el=>{ if(el) el.textContent = new Date().getFullYear(); }); // feedback form handler
const fb = q('#feedbackForm'); if(fb){ fb.addEventListener('submit', ev=>{ ev.preventDefault(); alert('Terima kasih! Masukan Anda tersimpan.'); fb.reset(); }); }
const tf = q('#testiForm'); if(tf){ tf.addEventListener('submit', ev=>{ ev.preventDefault(); const data = Object.fromEntries(new FormData(tf).entries()); const arr = readTesti(); arr.unshift(data); writeTesti(arr); renderTestiPreview(); renderAllTesti(); tf.reset(); }); } });
