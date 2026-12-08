const LOGIN='admin',PASS='luxury2026';let imgData='';
const fmt=n=>'$'+(+n).toLocaleString('en-US');
const msg=t=>{$('#msg').text(t);setTimeout(()=>$('#msg').text(''),2500)};
function save(){try{localStorage.setItem('ls_products',JSON.stringify(PRODUCTS));return true}catch(e){msg('Saqlab bo\'lmadi: xotira to\'lgan. Kichikroq rasm tanlang.');return false}}
function show(){const ok=sessionStorage.getItem('ls_admin')==='1';$('#loginView').toggleClass('d-none',ok);$('#panel').toggleClass('d-none',!ok);if(ok)render()}
function render(){$('#cnt').text(PRODUCTS.length);$('#rows').html(PRODUCTS.map(p=>`<tr><td>${art(p,54)}</td><td>${p.name}<br><small style="color:var(--mut)">${p.cat} · ${p.sub}</small></td><td>${p.mat}</td><td><input type="number" min="1" value="${p.price}" data-price="${p.id}"></td><td class="text-nowrap"><button class="ab" data-edit="${p.id}" title="Tahrirlash"><i class="bi bi-pencil"></i></button> <button class="ab" data-delp="${p.id}" title="O'chirish"><i class="bi bi-trash"></i></button></td></tr>`).join(''))}
function resetForm(){$('#pForm')[0].reset();$('#pId').val('');imgData='';$('#fTitle').text('Yangi mahsulot qo\'shish');$('#pSave').text('Qo\'shish');$('#pCancel').addClass('d-none')}
$(function(){
$('#pMat').html(Object.keys(MAT).map(m=>`<option>${m}</option>`).join(''));show();
$('#loginForm').on('submit',e=>{e.preventDefault();if($('#lUser').val().trim()===LOGIN&&$('#lPass').val()===PASS){sessionStorage.setItem('ls_admin','1');$('#err').text('');show()}else{$('#err').text('Login yoki parol noto\'g\'ri');$('#lPass').val('')}});
$('#logout').on('click',()=>{sessionStorage.removeItem('ls_admin');show()});
$('#pFile').on('change',function(){const f=this.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);imgData=c.toDataURL('image/jpeg',.8);msg('Rasm tayyor')};im.src=r.result};r.readAsDataURL(f)});
$('#pForm').on('submit',e=>{e.preventDefault();const id=+$('#pId').val(),d={name:$('#pName').val().trim(),cat:$('#pCat').val(),sub:$('#pSub').val().trim(),mat:$('#pMat').val(),type:$('#pType').val()||undefined,price:+$('#pPrice').val(),old:+$('#pOld').val()||undefined,rating:Math.min(5,Math.max(1,+$('#pRating').val())),img:imgData||$('#pImg').val().trim()||undefined,desc:$('#pDesc').val().trim()||undefined};
if(d.old&&d.old<=d.price)d.old=undefined;
if(id){const p=byId(id);if(!imgData&&!$('#pImg').val().trim())d.img=undefined;Object.assign(p,d)}else PRODUCTS.push({id:Math.max(0,...PRODUCTS.map(p=>p.id))+1,date:new Date().toISOString().slice(0,10),...d});
if(save()){render();resetForm();msg(id?'O\'zgarishlar saqlandi':'Mahsulot qo\'shildi')}});
$('#pCancel').on('click',resetForm);
$(document).on('change','[data-price]',function(){const p=byId($(this).data('price')),v=+this.value;if(v>0){p.price=v;if(p.old&&p.old<=v)p.old=undefined;save();msg(p.name+': narx '+fmt(v))}})
.on('click','[data-delp]',function(){const p=byId($(this).data('delp'));if(confirm(p.name+' o\'chirilsinmi?')){PRODUCTS=PRODUCTS.filter(x=>x.id!==p.id);save();render();msg('O\'chirildi')}})
.on('click','[data-edit]',function(){const p=byId($(this).data('edit'));$('#pId').val(p.id);$('#pName').val(p.name);$('#pCat').val(p.cat);$('#pSub').val(p.sub);$('#pMat').val(p.mat);$('#pType').val(p.type||'');$('#pPrice').val(p.price);$('#pOld').val(p.old||'');$('#pRating').val(p.rating);$('#pImg').val(p.img&&!p.img.startsWith('data:')?p.img:'');$('#pDesc').val(p.desc||'');imgData=p.img&&p.img.startsWith('data:')?p.img:'';$('#fTitle').text('Tahrirlash');$('#pSave').text('Saqlash');$('#pCancel').removeClass('d-none');scrollTo(0,0)});
$('#resetAll').on('click',()=>{if(confirm('Barcha mahsulotlar asl holatga qaytarilsinmi?')){localStorage.removeItem('ls_products');location.reload()}});
});
