const Store={get(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cart=Store.get('ls_cart'),wish=Store.get('ls_wish');
const fmt=n=>'$'+n.toLocaleString('en-US');
function toast(m){$('#toast').text(m).addClass('on');clearTimeout(window._t);window._t=setTimeout(()=>$('#toast').removeClass('on'),2200)}
function addToCart(id,q=1){id=+id;const i=cart.find(c=>c.id===id);i?i.q+=q:cart.push({id,q});saveCart();toast('Added to cart')}
function changeQty(id,d){const i=cart.find(c=>c.id===+id);if(!i)return;i.q+=d;if(i.q<1)cart=cart.filter(c=>c.id!==+id);saveCart()}
function removeItem(id){cart=cart.filter(c=>c.id!==+id);saveCart();toast('Removed from cart')}
function saveCart(){Store.set('ls_cart',cart);renderCart()}
function renderCart(){let t=0,n=0;$('#cartItems').html(cart.map(c=>{const p=byId(c.id);if(!p)return'';t+=p.price*c.q;n+=c.q;
return `<div class="ci"><div style="width:64px">${art(p,64)}</div><div class="flex-grow-1"><h6>${p.name}</h6><small>${fmt(p.price)}</small><br><div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Decrease">−</button><span>${c.q}</span><button data-q="1" data-id="${p.id}" aria-label="Increase">+</button></div></div><button class="ci-del" data-del="${p.id}" aria-label="Remove"><i class="bi bi-x-lg"></i></button></div>`}).join('')||'<p class="empty">Your cart is empty. Add a timepiece to begin.</p>');
$('#cartTotal').text(fmt(t));$('#cartCount').text(n)}
function toggleWish(id){id=+id;wish=wish.includes(id)?wish.filter(w=>w!==id):[...wish,id];Store.set('ls_wish',wish);$(`[data-wish="${id}"]`).toggleClass('on',wish.includes(id));$('#wishCount').text(wish.length);toast(wish.includes(id)?'Added to wishlist':'Removed from wishlist')}
