const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
let cart = JSON.parse(localStorage.getItem("notilus-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("notilus-wishlist") || "[]");
let activeCategory = "All";
const $ = s => document.querySelector(s);

function save(){localStorage.setItem("notilus-cart",JSON.stringify(cart));localStorage.setItem("notilus-wishlist",JSON.stringify(wishlist));}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100);}
function renderProducts(){
 const query=($("#productSearch").value||"").toLowerCase();
 const category=$("#categoryFilter").value;
 const filtered=PRODUCTS.filter(p=>(category==="All"||p.category===category)&&(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.category+" "+p.desc).toLowerCase().includes(query));
 $("#productGrid").innerHTML=filtered.map(p=>`<article class="product-card"><div class="product-image"><span class="product-tag">${p.tag}</span><button class="wish-btn ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button><span class="product-art">${p.icon}</span></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-desc">${p.desc}</div><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join("") || `<p class="empty-state">No products found. Try another search.</p>`;
}
function updateCounts(){$("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);$("#wishlistCount").textContent=wishlist.length;$("#cartSubtotal").textContent=money(cart.reduce((n,x)=>n+x.price*x.qty,0));}
function renderCart(){
 const target=$("#cartItems");
 if(!cart.length){target.innerHTML='<p class="empty-state">Your bag is waiting for something good.</p>';updateCounts();return;}
 target.innerHTML=cart.map(x=>`<div class="drawer-item"><div class="drawer-thumb">${x.icon}</div><div class="drawer-item-info"><b>${x.name}</b><small>${money(x.price)}</small><div class="qty-control"><button data-qty="${x.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${x.id}" aria-label="Remove item">×</button></div>`).join("");
 updateCounts();
}
function renderWishlist(){
 const target=$("#wishlistItems");
 if(!wishlist.length){target.innerHTML='<p class="empty-state">Save products you want to revisit.</p>';return;}
 target.innerHTML=wishlist.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean).map(p=>`<div class="drawer-item"><div class="drawer-thumb">${p.icon}</div><div class="drawer-item-info"><b>${p.name}</b><small>${money(p.price)}</small></div><button class="add-btn" data-add="${p.id}">+</button></div>`).join("");
}
function openDrawer(id){$("#overlay").classList.add("show");$(id).classList.add("open");}
function closeDrawers(){$("#overlay").classList.remove("show");document.querySelectorAll(".side-drawer").forEach(d=>d.classList.remove("open"));}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]"); if(add){const p=PRODUCTS.find(x=>x.id===Number(add.dataset.add));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});save();renderCart();toast("Added to your bag");}
 const wish=e.target.closest("[data-wish]");if(wish){const id=Number(wish.dataset.wish);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();renderWishlist();updateCounts();toast(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist");}
 const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(x=>x.id===Number(qty.dataset.qty));item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);save();renderCart();}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));save();renderCart();}
 if(e.target.closest("[data-close]")||e.target.id==="overlay")closeDrawers();
 const cat=e.target.closest("[data-category]");if(cat){activeCategory=cat.dataset.category;$("#categoryFilter").value=activeCategory;$("#products").scrollIntoView({behavior:"smooth"});renderProducts();}
});
$("#cartButton").addEventListener("click",()=>{renderCart();openDrawer("#cartDrawer")});
$("#wishlistButton").addEventListener("click",()=>{renderWishlist();openDrawer("#wishlistDrawer")});
$("#overlay").addEventListener("click",closeDrawers);
$("#productSearch").addEventListener("input",renderProducts);
$("#categoryFilter").addEventListener("change",()=>{activeCategory="All";renderProducts()});
$("#showAll").addEventListener("click",()=>{activeCategory="All";$("#categoryFilter").value="All";$("#productSearch").value="";renderProducts()});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("open")});
$("#searchToggle").addEventListener("click",()=>{$("#products").scrollIntoView({behavior:"smooth"});$("#productSearch").focus()});
$("#checkoutButton").addEventListener("click",()=>toast("Checkout is not connected yet. Configure Ecwid + Razorpay before accepting orders."));
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="Thanks for your interest! Newsletter signup needs a mailing-list connection.";e.target.reset()});
renderProducts();renderCart();renderWishlist();updateCounts();