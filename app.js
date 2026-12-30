// Demo data only - labelled sample products, not real listings.
const products=[
 {id:1,name:"Tomatoes (1 kg)",category:"Vegetables",price:40,farmer:"Ramesh, Sangareddy"},
 {id:2,name:"Onions (1 kg)",category:"Vegetables",price:35,farmer:"Lakshmi, Medak"},
 {id:3,name:"Mangoes (1 kg)",category:"Fruits",price:180,farmer:"Anil, Hyderabad"},
 {id:4,name:"Bananas (dozen)",category:"Fruits",price:60,farmer:"Sunitha, Vikarabad"},
 {id:5,name:"Rice (5 kg)",category:"Grains",price:320,farmer:"Kiran, Nizamabad"},
 {id:6,name:"Groundnuts (1 kg)",category:"Grains",price:140,farmer:"Padma, Mahbubnagar"}];
let cart=[];
function render(){
 const q=document.getElementById('search').value.toLowerCase();
 const c=document.getElementById('category').value;
 document.getElementById('products').innerHTML=products
  .filter(p=>(!c||p.category===c)&&p.name.toLowerCase().includes(q))
  .map(p=>`<article class="card"><h3>${p.name}</h3><p>${p.category}</p><p>Farmer: ${p.farmer}</p>
   <p class="price">₹${p.price}</p><button onclick="add(${p.id})">Add to cart</button></article>`).join('')
  ||'<p>No products found.</p>';
}
function add(id){cart.push(products.find(p=>p.id===id));
 document.getElementById('cartCount').textContent=cart.length;}
function showCart(){const b=document.getElementById('cartBox');b.hidden=false;
 document.getElementById('cartItems').innerHTML=cart.map(p=>`<p>${p.name} - ₹${p.price}</p>`).join('')||'<p>Cart is empty.</p>';
 document.getElementById('total').textContent='Total: ₹'+cart.reduce((s,p)=>s+p.price,0);}
function checkout(){document.getElementById('msg').textContent=cart.length?
 'Demo order placed. Thank you!':'Add a product first.';cart=[];
 document.getElementById('cartCount').textContent=0;}
document.getElementById('search').addEventListener('input',render);
document.getElementById('category').addEventListener('change',render);
render();
