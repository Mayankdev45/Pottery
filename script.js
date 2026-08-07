const products = [
  { id:'p1', name:'Handmade Clay Cups', category:'cups', price:50, tag:'Stoneware',
    img: 'clay cups.jpg',
    desc:'A sturdy handle-thrown mug, just the right size for a strong cup of chai.' },
  { id:'p2', name:'Pottery Studio Shelf Set', category:'vases', price:150, tag:'Stoneware',
    img: 'pots.jpg',
    desc:'A curated set of pots and vases straight from the studio shelf.' },
  { id:'p3', name:'Unglazed Ceramic Bowls', category:'bowls', price:90, tag:'Stoneware',
    img: 'ceramic bowl.jpg',
    desc:'Deecp serving bowls left unglazed to show off the natural clay texture.' },
  { id:'p4', name:'Decorative Table Planter', category:'planters', price:250, tag:'Terracotta',
    img: 'planter.jpg',
    desc:'Classic terracotta planter with drainage, sized for indoor plants.' },
  { id:'p5', name:'Hand-painted Clay Bowl', category:'bowls', price:70, tag:'Hand-painted',
    img: 'clay bowl.jpg',
    desc:'A bowl finished with a hand-painted sun motif, no two exactly alike.' },
];

/* ============ Render products ============ */
const grid = document.getElementById('productGrid');
function renderProducts(filter='all'){
  grid.innerHTML = '';
  products.filter(p => filter==='all' || p.category===filter).forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-art"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <span class="card-tag mono">${p.tag}</span>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="card-foot">
        <span class="price mono">₹${p.price}</span>
        <button class="add-btn" data-id="${p.id}">Add to cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}
renderProducts();

document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if(!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(btn.dataset.filter);
});

/* ============ Cart state ============ */
let cart = [];

function addToCart(id, btn){
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if(existing){ existing.qty += 1; }
  else{ cart.push({ ...product, qty:1 }); }
  renderCart();
  showToast(`${product.name} added to cart`);
  if(btn){
    btn.classList.add('added');
    btn.textContent = 'Added ✓';
    setTimeout(() => { btn.classList.remove('added'); btn.textContent = 'Add to cart'; }, 1200);
  }
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if(!btn) return;
  addToCart(btn.dataset.id, btn);
});

function changeQty(id, delta){
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ cart = cart.filter(i => i.id !== id); }
  renderCart();
}

function removeItem(id){
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

const drawerItems = document.getElementById('drawerItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

function renderCart(){
  const totalQty = cart.reduce((s,i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s,i) => s + i.qty * i.price, 0);
  cartCount.textContent = totalQty;
  cartTotal.textContent = '₹' + totalPrice;

  if(cart.length === 0){
    drawerItems.innerHTML = `<p class="drawer-empty">Your cart is empty. Go add something from the shop!</p>`;
    return;
  }
  drawerItems.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="thumb"><img src="${i.img}" alt="${i.name}"></div>
      <div class="info">
        <h4>${i.name}</h4>
        <div class="row">
          <div class="qty-ctrl">
            <button data-action="dec" data-id="${i.id}" aria-label="Decrease quantity">−</button>
            <span class="mono">${i.qty}</span>
            <button data-action="inc" data-id="${i.id}" aria-label="Increase quantity">+</button>
          </div>
          <span class="price mono">₹${i.qty * i.price}</span>
        </div>
        <button class="remove-btn" data-action="remove" data-id="${i.id}">Remove</button>
      </div>
    </div>
  `).join('');
}

drawerItems.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const id = btn.dataset.id;
  if(btn.dataset.action === 'inc') changeQty(id, 1);
  if(btn.dataset.action === 'dec') changeQty(id, -1);
  if(btn.dataset.action === 'remove') removeItem(id);
});

/* ============ Drawer open/close ============ */
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
function openDrawer(){ drawer.classList.add('show'); overlay.classList.add('show'); }
function closeDrawer(){ drawer.classList.remove('show'); overlay.classList.remove('show'); }
document.getElementById('cartToggle').addEventListener('click', openDrawer);
document.getElementById('closeDrawer').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if(cart.length === 0){ showToast('Your cart is empty'); return; }
  showToast('Thank you! This is a demo — no real order was placed.');
  cart = [];
  renderCart();
  closeDrawer();
});

/* ============ Toast ============ */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ============ Mobile menu ============ */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('nav.links');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.style.display === 'flex';
  navLinks.style.display = isOpen ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '68px';
  navLinks.style.right = '20px';
  navLinks.style.background = 'var(--surface)';
  navLinks.style.border = '1px solid var(--line)';
  navLinks.style.padding = '16px 22px';
  navLinks.style.borderRadius = '8px';
  navLinks.style.gap = '14px';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  if(window.innerWidth <= 920) navLinks.style.display = 'none';
}));

/* ============ Contact form (demo only, no backend) ============ */
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formNote').classList.add('show');
  e.target.reset();
  setTimeout(() => document.getElementById('formNote').classList.remove('show'), 4000);
});
