/* ── PRODUCT DATA ── */
const products = [
  {id:1,  name:'Sofa Nordic Linen',        cat:'Ruang Tamu',  emoji:'🛋️', bg:'#EDD9C8', price:4200000, old:5500000,  badge:'Terlaris', rating:5},
  {id:2,  name:'Meja Kopi Akasia Solid',   cat:'Ruang Tamu',  emoji:'🪵', bg:'#D9C4B0', price:1850000, old:null,     badge:'Baru',     rating:5},
  {id:3,  name:'Kursi Santai Baca',        cat:'Ruang Tamu',  emoji:'🪑', bg:'#D4DFCE', price:2100000, old:null,     badge:'Terlaris', rating:5},
  {id:4,  name:'Rak Buku Dinding',         cat:'Ruang Tamu',  emoji:'📚', bg:'#D4DFCE', price:890000,  old:1100000,  badge:'Diskon',   rating:4},
  {id:5,  name:'Ranjang Rotan Asri',       cat:'Kamar Tidur', emoji:'🛏️', bg:'#D4DFCE', price:6300000, old:7800000,  badge:'Diskon',   rating:4},
  {id:6,  name:'Nakas Kayu Jati',          cat:'Kamar Tidur', emoji:'🗄️', bg:'#EDD9C8', price:980000,  old:null,     badge:null,       rating:5},
  {id:7,  name:'Lemari Pakaian Minimalis', cat:'Kamar Tidur', emoji:'🚪', bg:'#F7F3EE', price:3750000, old:4500000,  badge:'Promo',    rating:4},
  {id:8,  name:'Set Meja Makan 4 Kursi',   cat:'Dapur',       emoji:'🍽️',bg:'#F7F3EE', price:5400000, old:6200000,  badge:'Promo',    rating:5},
  {id:9,  name:'Kursi Makan Bambu',        cat:'Dapur',       emoji:'🪑', bg:'#EDD9C8', price:650000,  old:null,     badge:'Baru',     rating:5},
  {id:10, name:'Pot Tanaman Terrazzo',     cat:'Dekorasi',    emoji:'🌿', bg:'#D4DFCE', price:185000,  old:null,     badge:'Baru',     rating:4},
  {id:11, name:'Bingkai Galeri Set 5',     cat:'Dekorasi',    emoji:'🖼️',bg:'#EDD9C8', price:320000,  old:420000,   badge:'Diskon',   rating:5},
  {id:12, name:'Lilin Aroma Cendana',      cat:'Dekorasi',    emoji:'🕯️',bg:'#D9C4B0', price:95000,   old:null,     badge:'Baru',     rating:5},
];

let cart=[], activeFilter='Semua';
const wishlist=new Set();
const fmt=n=>'Rp '+n.toLocaleString('id-ID');

function renderProducts(){
  const list=activeFilter==='Semua'?products:products.filter(p=>p.cat===activeFilter);
  document.getElementById('productGrid').innerHTML=list.map(p=>`
    <div class="col-sm-6 col-lg-3 fade-in">
      <div class="product-card">
        <div class="product-img" style="background:${p.bg}">
          <span>${p.emoji}</span>
          ${p.badge?`<span class="p-badge${p.badge==='Diskon'||p.badge==='Promo'?' sale':''}">${p.badge}</span>`:''}
          <button class="p-wish${wishlist.has(p.id)?' active':''}" onclick="toggleWish(${p.id},this)">
            <i class="bi ${wishlist.has(p.id)?'bi-heart-fill':'bi-heart'}"></i>
          </button>
        </div>
        <div class="product-body">
          <div class="p-cat">${p.cat}</div>
          <div class="p-name">${p.name}</div>
          <div class="p-price">${fmt(p.price)}${p.old?`<del>${fmt(p.old)}</del>`:''}</div>
          <div class="p-footer">
            <div class="p-stars">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</div>
            <button class="btn-addcart" onclick="addCart(${p.id})">+ Keranjang</button>
          </div>
        </div>
      </div>
    </div>`).join('');
  document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));
}

function filterProducts(cat){
  activeFilter=cat;
  document.querySelectorAll('.ftab').forEach(b=>{
    b.classList.toggle('active',b.textContent.trim()===cat||(cat==='Semua'&&b.textContent.trim()==='Semua'));
  });
  renderProducts();
}

function toggleWish(id,btn){
  if(wishlist.has(id)){wishlist.delete(id);btn.classList.remove('active');btn.innerHTML='<i class="bi bi-heart"></i>';}
  else{wishlist.add(id);btn.classList.add('active');btn.innerHTML='<i class="bi bi-heart-fill"></i>';showToast('Ditambahkan ke wishlist ♡');}
}

function addCart(id){
  const p=products.find(x=>x.id===id), ex=cart.find(x=>x.id===id);
  ex?ex.qty++:cart.push({...p,qty:1});
  updateCart(); showToast(`${p.emoji} ${p.name} ditambahkan`);
}
function removeCart(id){cart=cart.filter(x=>x.id!==id);updateCart();}
function changeQty(id,d){const it=cart.find(x=>x.id===id);if(!it)return;it.qty+=d;it.qty<=0?removeCart(id):updateCart();}

function updateCart(){
  const total=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent=total;
  const body=document.getElementById('cartItems'),ft=document.getElementById('cartFooter');
  if(!cart.length){
    body.innerHTML=`<div class="empty-cart"><i class="bi bi-bag"></i><p>Keranjang Anda masih kosong</p></div>`;
    ft.style.display='none';
  } else {
    const sum=cart.reduce((s,i)=>s+i.price*i.qty,0);
    body.innerHTML=cart.map(i=>`
      <div class="cart-item">
        <div class="ci-img">${i.emoji}</div>
        <div style="flex:1">
          <div class="ci-name">${i.name}</div>
          <div class="ci-price">${fmt(i.price)}</div>
          <div class="ci-qty">
            <button class="qty-btn" onclick="changeQty(${i.id},-1)">−</button>
            <span style="font-size:.85rem;font-weight:500">${i.qty}</span>
            <button class="qty-btn" onclick="changeQty(${i.id},1)">+</button>
          </div>
        </div>
        <button class="ci-del" onclick="removeCart(${i.id})"><i class="bi bi-trash"></i></button>
      </div>`).join('');
    document.getElementById('cartTotalPrice').textContent=fmt(sum);
    ft.style.display='block';
  }
}

function openCart(){document.getElementById('cartSidebar').classList.add('open');document.getElementById('cartOverlay').classList.add('open');updateCart();}
function closeCart(){document.getElementById('cartSidebar').classList.remove('open');document.getElementById('cartOverlay').classList.remove('open');}
document.getElementById('cartBtn').addEventListener('click',openCart);

function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.style.opacity='1';t.style.transform='translateX(-50%) translateY(0)';
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(-50%) translateY(100px)';},2500);
}

function subscribeNL(){
  const v=document.getElementById('nlEmail').value;
  if(!v||!v.includes('@')){showToast('⚠ Masukkan email yang valid');return;}
  showToast('🎉 Berhasil! Cek inbox Anda.');
  document.getElementById('nlEmail').value='';
}

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:.12});
document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

window.addEventListener('scroll',()=>{
  document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>40);
});

renderProducts(); updateCart();