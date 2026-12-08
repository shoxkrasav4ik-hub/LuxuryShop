const stars=r=>'★'.repeat(r)+'☆'.repeat(5-r);
function card(p,rv=true){const off=p.old?Math.round((1-p.price/p.old)*100):0;
return `<div class="pcard ${rv?'reveal':''}"><button class="wish ${wish.includes(p.id)?'on':''}" data-wish="${p.id}" aria-label="Wishlist"><i class="bi bi-heart-fill"></i></button>${off?`<span class="badge-off">−${off}%</span>`:''}<div class="pimg" data-qv="${p.id}">${art(p)}</div><div class="pbody"><span class="mat">${p.mat} · ${p.sub}</span><h5>${p.name}</h5><div class="stars">${stars(p.rating)}</div><div class="price">${fmt(p.price)}${p.old?`<del>${fmt(p.old)}</del>`:''}</div><div class="pbtns"><button class="btn-gold btn-sm" data-add="${p.id}">Add to cart</button><button class="btn-line btn-sm" data-qv="${p.id}">Quick view</button></div></div></div>`}
function applyFilters(){const q=$('#fSearch').val().toLowerCase().trim(),m=$('#fMat').val(),c=$('#fCat').val(),pr=+$('#fPrice').val(),s=$('#fSort').val();
let r=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)&&(!m||p.mat===m)&&(!c||p.cat===c)&&p.price<=pr);
if(s==='low')r.sort((a,b)=>a.price-b.price);if(s==='high')r.sort((a,b)=>b.price-a.price);if(s==='new')r.sort((a,b)=>b.date.localeCompare(a.date));
$('#grid').html(r.map(p=>`<div class="col-sm-6 col-lg-4 col-xl-3">${card(p)}</div>`).join('')||'<p class="empty">No timepieces match these filters. Try a higher price or reset.</p>');$('#fPriceVal').text(fmt(pr));observe()}
function goShop(){document.getElementById('shop').scrollIntoView()}
function owl(id,list,opt={}){$(id).html(list).owlCarousel(Object.assign({loop:true,margin:24,nav:true,dots:true,autoplay:true,autoplayTimeout:4500,autoplayHoverPause:true,smartSpeed:800,navText:['‹','›'],responsive:{0:{items:1},576:{items:2},992:{items:3},1200:{items:4}}},opt))}
function quickView(id){const p=byId(id);$('#qvBody').html(`<div class="col-md-6 qv-img">${art(p,320)}</div><div class="col-md-6 qv-info"><span class="mat">${p.mat} · ${p.sub}</span><h3>${p.name}</h3><div class="stars">${stars(p.rating)}</div><div class="price my-2">${fmt(p.price)}${p.old?`<del>${fmt(p.old)}</del>`:''}</div><p style="color:var(--mut)">${p.desc}</p><p><b style="color:var(--champ)">Material:</b> ${p.mat}</p><div class="d-flex gap-3 align-items-center"><div class="qty"><button id="qm" aria-label="Decrease">−</button><span id="qn">1</span><button id="qp" aria-label="Increase">+</button></div><button class="btn-gold" id="qAdd" data-id="${p.id}">Add to cart</button></div></div>`);bootstrap.Modal.getOrCreateInstance('#qv').show()}
function openCart(o){$('#cart,#overlay').toggleClass('open on',o)}
$(function(){
$('#heroWatch').html(artSvg(DEFAULT_PRODUCTS[0],460));tick();setInterval(tick,1000);
$('#catGrid').html(CATS.map(([k,n,l])=>`<div class="col-sm-6 col-lg-3 reveal"><div class="cat" data-cat="${k}"><h4>${n}</h4><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`).join(''));
$('#matChips').html(Object.keys(MAT).map(m=>`<button data-mat="${m}">${m}</button>`).join(''));
$('#fMat').append(Object.keys(MAT).map(m=>`<option>${m}</option>`).join(''));
applyFilters();
owl('#featured',PRODUCTS.slice(0,8).map(p=>card(p,false)).join(''));
owl('#best',[...PRODUCTS].sort((a,b)=>b.price-a.price).slice(0,6).map(p=>card(p,false)).join(''),{autoplayTimeout:5200});
owl('#limitedCar',PRODUCTS.filter(p=>p.cat==='limited'||p.mat==='Diamond').map(p=>card(p,false)).join(''),{responsive:{0:{items:1},768:{items:2},1200:{items:3}}});
owl('#testi',[['Every detail, from the case to the delivery, felt like a private ceremony.','Alexander V., Monaco'],['The Emerald Empress arrived exactly as promised. Flawless.','Layla R., Dubai'],['Their watchmakers answered every question I had before I bought.','James K., London'],['The only boutique I trust with a purchase of this size.','Mei L., Singapore']].map(([q,n])=>`<div class="tq"><p>“${q}”</p><b>${n}</b></div>`).join(''),{responsive:{0:{items:1}},nav:false});
renderCart();$('#wishCount').text(wish.length);observe();counters();particles();
$(document).on('click','[data-add]',function(){addToCart($(this).data('add'))})
.on('click','[data-qv]',function(){quickView($(this).data('qv'))})
.on('click','[data-wish]',function(){toggleWish($(this).data('wish'))})
.on('click','[data-q]',function(){changeQty($(this).data('id'),+$(this).data('q'))})
.on('click','[data-del]',function(){removeItem($(this).data('del'))})
.on('click','[data-cat]',function(){$('#fCat').val($(this).data('cat'));$('#fMat').val('');applyFilters();goShop();bootstrap.Collapse.getInstance('#menu')?.hide()})
.on('click','[data-mat]',function(){$('#fMat').val($(this).data('mat'));$('#fCat').val('');applyFilters();goShop()})
.on('click','#qm,#qp',function(){$('#qn').text(Math.max(1,+$('#qn').text()+(this.id==='qp'?1:-1)))})
.on('click','#qAdd',function(){addToCart($(this).data('id'),+$('#qn').text());bootstrap.Modal.getInstance('#qv').hide()});
$('.nav-link:not([data-cat])').on('click',()=>bootstrap.Collapse.getInstance('#menu')?.hide());
$('#fSearch,#fMat,#fCat,#fSort,#fPrice').on('input change',applyFilters);
$('#fReset').on('click',()=>{$('#fSearch').val('');$('#fMat,#fCat,#fSort').val('');$('#fPrice').val(250000);applyFilters()});
$('#cartBtn').on('click',()=>openCart(true));$('#cartClose,#overlay').on('click',()=>openCart(false));
$('#wishBtn').on('click',()=>{const l=PRODUCTS.filter(p=>wish.includes(p.id));if(!l.length)return toast('Your wishlist is empty');$('#fCat,#fMat').val('');$('#grid').html(l.map(p=>`<div class="col-sm-6 col-lg-4 col-xl-3">${card(p)}</div>`).join(''));goShop();observe()});
$('#checkout').on('click',()=>{if(!cart.length)return toast('Your cart is empty');cart=[];saveCart();openCart(false);toast('Order placed. Our concierge will contact you.')});
$('#searchBtn').on('click',()=>{$('#searchBar').toggleClass('open');$('#topSearch').trigger('focus')});
$('#topSearch').on('keydown',function(e){if(e.key==='Enter'){$('#fSearch').val(this.value);$('#fCat,#fMat').val('');applyFilters();$('#searchBar').removeClass('open');goShop()}});
$('#newsForm').on('submit',e=>{e.preventDefault();$('#newsEmail').val('');toast('Subscribed. Welcome to the private list.')});
});
