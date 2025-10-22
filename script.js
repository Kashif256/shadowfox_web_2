const products = [];

// Images per Category
// Images per Category
const clothesImages = [
  "https://picsum.photos/id/1011/600/400",
  "https://picsum.photos/id/1012/600/400",
  "https://picsum.photos/id/1013/600/400",
  "https://picsum.photos/id/1014/600/400",
  "https://picsum.photos/id/1015/600/400"
];

const accessoriesImages = [
  "https://picsum.photos/id/1020/600/400",
  "https://picsum.photos/id/1021/600/400",
  "https://picsum.photos/id/1022/600/400",
  "https://picsum.photos/id/1023/600/400",
  "https://picsum.photos/id/1024/600/400"
];

const electronicsImages = [
  "https://picsum.photos/id/1030/600/400",
  "https://picsum.photos/id/1031/600/400",
  "https://picsum.photos/id/1032/600/400",
  "https://picsum.photos/id/1033/600/400",
  "https://picsum.photos/id/1034/600/400"
];

const footwearImages = [
  "https://picsum.photos/id/1040/600/400",
  "https://picsum.photos/id/1041/600/400",
  "https://picsum.photos/id/1042/600/400",
  "https://picsum.photos/id/1043/600/400",
  "https://picsum.photos/id/1044/600/400"
];

// Product Types
const productTypes = {
  Clothes: ["Shirt", "Pant", "Shorts", "Jacket", "Dress"],
  Accessories: ["Watch", "Bag", "Belt", "Scarf", "Sunglasses"],
  Electronics: ["Phone", "Laptop", "Camera", "Headphones", "Speaker"],
  Footwear: ["Sneakers", "Sandals", "Boots", "Heels", "Flats"]
};

// Generate 100 Products
for (let i = 1; i <= 100; i++) {
  let category, imageUrl;
  if (i <= 25) { category="Clothes"; imageUrl=clothesImages[(i-1)%clothesImages.length]; }
  else if(i<=50){ category="Accessories"; imageUrl=accessoriesImages[(i-26)%accessoriesImages.length]; }
  else if(i<=75){ category="Electronics"; imageUrl=electronicsImages[(i-51)%electronicsImages.length]; }
  else { category="Footwear"; imageUrl=footwearImages[(i-76)%footwearImages.length]; }

  const type = productTypes[category][i % productTypes[category].length];
  const price = Math.floor(Math.random() * 5000) + 500;
  products.push({ id:i, name:`${category} ${type} ${i}`, price, category, image:imageUrl });
}

// DOM Elements
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const priceRange = document.getElementById('priceRange');
const sortSelect = document.getElementById('sortSelect');

const cart = [];
const favourites = [];
let directOrderItem = null;

// Display Products
function displayProducts(items){
  productGrid.innerHTML = '';
  if(!items.length){
    productGrid.innerHTML='<p style="text-align:center">No products found 😔</p>';
    return;
  }
  items.forEach(p=>{
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="info">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">🛒 Add</button>
        <button onclick="toggleFavourite(${p.id})">❤️</button>
        <button onclick="placeDirectOrder(${p.id})">🛍️ Order Now</button>
      </div>`;
    productGrid.appendChild(card);
  });
}
displayProducts(products);

// Filters
function applyFilters(){
  let filtered = [...products];
  const q=searchInput.value.toLowerCase();
  const c=categorySelect.value;
  const r=priceRange.value;
  const s=sortSelect.value;
  if(c!=='all') filtered=filtered.filter(p=>p.category===c);
  if(q) filtered=filtered.filter(p=>p.name.toLowerCase().includes(q));
  if(r==='low') filtered=filtered.filter(p=>p.price<1000);
  else if(r==='mid') filtered=filtered.filter(p=>p.price>=1000 && p.price<=5000);
  else if(r==='high') filtered=filtered.filter(p=>p.price>5000);
  if(s==='priceAsc') filtered.sort((a,b)=>a.price-b.price);
  else if(s==='priceDesc') filtered.sort((a,b)=>b.price-a.price);
  displayProducts(filtered);
}
[searchInput, categorySelect, priceRange, sortSelect].forEach(el=>el.addEventListener('input', applyFilters));

// Cart & Favourites
function addToCart(id){
  const existing = cart.find(c=>c.id===id);
  if(existing) existing.qty++;
  else cart.push({...products.find(p=>p.id===id), qty:1});
  document.getElementById('cartCount').textContent=cart.length;
}
function toggleFavourite(id){
  const i=favourites.findIndex(f=>f.id===id);
  if(i>-1) favourites.splice(i,1);
  else favourites.push(products.find(p=>p.id===id));
  document.getElementById('favCount').textContent=favourites.length;
}

// Modals
const cartModal = document.getElementById('cartModal');
const favModal = document.getElementById('favModal');
const checkoutModal = document.getElementById('checkoutModal');
const reviewModal = document.getElementById('reviewModal');
const orderConfirmModal = document.getElementById('orderConfirmModal');
const paymentModal = document.getElementById('paymentModal');
const closes = document.querySelectorAll('.close');

document.getElementById('cartBtn').onclick = () => {
  const list=document.getElementById('cartItems');
  list.innerHTML=cart.map(i=>`
    <li>${i.name} - ₹${i.price} 
      <button onclick="changeQty(${i.id},-1)">-</button>
      ${i.qty}
      <button onclick="changeQty(${i.id},1)">+</button>
    </li>`).join('');
  document.getElementById('cartTotal').textContent=`Total: ₹${cart.reduce((a,b)=>a+b.price*b.qty,0)}`;
  cartModal.classList.remove('hidden');
};
function changeQty(id,d){
  const item=cart.find(c=>c.id===id);
  if(!item) return;
  item.qty+=d;
  if(item.qty<=0) cart.splice(cart.indexOf(item),1);
  document.getElementById('cartBtn').onclick();
  document.getElementById('cartCount').textContent=cart.length;
}
document.getElementById('favBtn').onclick = () => {
  const list=document.getElementById('favItems');
  list.innerHTML=favourites.map(i=>`<li>${i.name} - ₹${i.price}</li>`).join('') || '<p>No favourites yet ❤️</p>';
  favModal.classList.remove('hidden');
};
closes.forEach(c=>c.onclick=()=>c.parentElement.parentElement.classList.add('hidden'));

// Direct Order
function placeDirectOrder(id){
  directOrderItem = products.find(p=>p.id===id);
  checkoutModal.classList.remove('hidden');
}

// Checkout
document.getElementById('checkoutForm').onsubmit=(e)=>{
  e.preventDefault();
  const name=document.getElementById('fullName').value;
  const email=document.getElementById('email').value;
  const address=document.getElementById('address').value;
  checkoutModal.classList.add('hidden');
  reviewModal.classList.remove('hidden');
  const orderItems=directOrderItem ? [directOrderItem] : cart;
  const total=orderItems.reduce((a,b)=>a+b.price*(b.qty||1),0);
  document.getElementById('orderSummary').innerHTML=`
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Address:</b> ${address}</p><hr>
    <h3>Items:</h3>
    <ul>${orderItems.map(i=>`<li>${i.name} - ₹${i.price*(i.qty||1)}</li>`).join('')}</ul>
    <p><b>Total:</b> ₹${total}</p>`;
};
// ✅ Cart Modal - Proceed to Checkout
document.getElementById('checkoutBtn').onclick = () => {
  cartModal.classList.add('hidden');   // hide cart modal
  directOrderItem = null;              // null because this is cart checkout
  checkoutModal.classList.remove('hidden');  // show checkout modal
};


// Payment
const upiInput=document.getElementById('upiId');
const cardInput=document.getElementById('cardNum');

document.getElementById('placeOrderBtn').onclick=()=>{
  reviewModal.classList.add('hidden');
  paymentModal.classList.remove('hidden');
};
document.getElementById('paymentForm').addEventListener('change',()=>{
  const selected=document.querySelector('input[name="payment"]:checked').value;
  upiInput.style.display=selected==='UPI'?'block':'none';
  cardInput.style.display=selected==='Credit/Debit Card'?'block':'none';
});
document.getElementById('paymentForm').onsubmit=(e)=>{
  e.preventDefault();
  const method=document.querySelector('input[name="payment"]:checked').value;
  const orderId='ORD'+Math.floor(Math.random()*1000000);
  const deliveryDays=Math.floor(Math.random()*5)+2;
  paymentModal.classList.add('hidden');
  document.getElementById('orderMsg').textContent=`Your Order ID is ${orderId}. Payment Method: ${method}. Expected delivery in ${deliveryDays} days.`;
  orderConfirmModal.classList.remove('hidden');
  cart.length=0;
  directOrderItem=null;
  document.getElementById('cartCount').textContent=0;
};
document.getElementById('closeOrderBtn').onclick=()=>{ orderConfirmModal.classList.add('hidden'); window.scrollTo({top:0,behavior:'smooth'}); };
