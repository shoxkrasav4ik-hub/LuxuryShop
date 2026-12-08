const MAT={Gold:['#f7dc8a','#a87a1c'],'Rose Gold':['#f3cf8e','#8a5e1a'],'White Gold':['#fbeab8','#b8963f'],Silver:['#efd99a','#7d6224'],Platinum:['#f1dfa6','#6e5520'],Titanium:['#d8b863','#3a2c10'],Ceramic:['#c9a24a','#0a0805'],'Carbon Fiber':['#b8912f','#14100a'],Diamond:['#fff3c8','#c9a24a'],Ruby:['#e8c264','#5a3f0c'],Sapphire:['#d9b45a','#2c2008'],Emerald:['#f0d27a','#4a3509'],'Stainless Steel':['#e3c77c','#5c4718']};
const DEFAULT_PRODUCTS=[
{id:1,name:'Royal Gold Master',cat:'gold',sub:'18K Gold',mat:'Gold',price:125000,old:139000,rating:5,date:'2026-11-02'},
{id:2,name:'Diamond Royal Watch',cat:'diamond',sub:'Diamond',mat:'Diamond',price:250000,rating:5,date:'2026-10-15'},
{id:3,name:'24K Golden Watch',cat:'gold',sub:'24K Gold',mat:'Gold',price:85000,old:92000,rating:5,date:'2026-09-20'},
{id:4,name:'Ruby Edition Watch',cat:'diamond',sub:'Ruby',mat:'Ruby',price:180000,rating:5,date:'2026-11-20'},
{id:5,name:'Silver Elite Watch',cat:'silver',sub:'Pure Silver',mat:'Silver',price:12000,old:14500,rating:4,date:'2026-08-01'},
{id:6,name:'Platinum Royal',cat:'silver',sub:'Platinum',mat:'Platinum',price:95000,rating:5,date:'2026-10-02'},
{id:7,name:'Gold iPhone 15 Pro Max Limited Edition',cat:'limited',sub:'Limited',mat:'Gold',price:75000,rating:5,date:'2026-11-28',type:'phone'},
{id:8,name:'Ruby Nokia Limited Edition',cat:'limited',sub:'Limited',mat:'Ruby',price:45000,old:52000,rating:4,date:'2026-07-11',type:'phone'},
{id:9,name:'Rose Gold Aurora',cat:'gold',sub:'Rose Gold',mat:'Rose Gold',price:68000,rating:4,date:'2026-06-14'},
{id:10,name:'White Gold Meridian',cat:'gold',sub:'White Gold',mat:'White Gold',price:72000,rating:5,date:'2026-05-30'},
{id:11,name:'Sapphire Ocean Crown',cat:'diamond',sub:'Sapphire',mat:'Sapphire',price:165000,rating:5,date:'2026-10-28'},
{id:12,name:'Emerald Empress',cat:'diamond',sub:'Emerald',mat:'Emerald',price:172000,old:189000,rating:5,date:'2026-09-03'},
{id:13,name:'Handmade Titanium Phantom',cat:'limited',sub:'Handmade',mat:'Titanium',price:54000,rating:5,date:'2026-12-01'},
{id:14,name:'Ceramic Noir',cat:'silver',sub:'Silver Luxury',mat:'Ceramic',price:28000,rating:4,date:'2026-04-18'},
{id:15,name:'Carbon Velocity',cat:'silver',sub:'Silver Luxury',mat:'Carbon Fiber',price:31000,rating:4,date:'2026-03-09'},
{id:16,name:'Steel Heritage',cat:'silver',sub:'Silver Luxury',mat:'Stainless Steel',price:15500,rating:4,date:'2026-02-22'}];
let PRODUCTS;try{PRODUCTS=JSON.parse(localStorage.getItem('ls_products'))}catch(e){}
if(!Array.isArray(PRODUCTS)||!PRODUCTS.length)PRODUCTS=JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
PRODUCTS.forEach(p=>p.desc=p.desc||`The ${p.name} is finished by hand in ${p.mat.toLowerCase()}, with a Swiss automatic movement, sapphire crystal and a 72-hour power reserve. Each piece ships with a certificate of authenticity and our signature walnut case.`);
const byId=id=>PRODUCTS.find(p=>p.id===+id);
const CATS=[['gold','Gold watches',['18K Gold','24K Gold','Rose Gold','White Gold']],['diamond','Diamond watches',['Diamond','Ruby','Sapphire','Emerald']],['silver','Silver watches',['Pure Silver','Platinum','Silver Luxury Collection']],['limited','Limited edition',['Gold iPhone 15 Pro Max','Ruby Nokia','Diamond Luxury','Exclusive Handmade']]];
let _g=0;
function art(p,s=240){return p.img?`<img src="${p.img}" alt="${p.name}" width="${s}" class="pphoto" onerror="this.outerHTML=artSvg(byId(${p.id}),${s})">`:artSvg(p,s)}
function artSvg(p,s=240){const [a,b]=MAT[p.mat],g='g'+(++_g),d=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs>`;
if(p.type==='phone'){const w=p.mat==='Ruby'?60:80,x=100-w/2;return `<svg viewBox="0 0 200 220" width="${s}">${d}<rect x="${x}" y="15" width="${w}" height="${w*2.4}" rx="${w/5}" fill="url(#${g})"/><rect x="${x+6}" y="23" width="${w-12}" height="${p.mat==='Ruby'?60:w*2.4-16}" rx="${w/8}" fill="#000"/>${p.mat==='Ruby'?[0,1,2,3].map(r=>[0,1,2].map(c=>`<circle cx="${x+15+c*15}" cy="${100+r*16}" r="5" fill="#1a1408" stroke="#c9a24a" stroke-width=".6"/>`).join('')).join(''):`<circle cx="100" cy="40" r="4" fill="#3a2f17"/>`}</svg>`}
let t='';for(let i=0;i<12;i++){const r=i*30*Math.PI/180;t+=`<line x1="${100+48*Math.sin(r)}" y1="${110-48*Math.cos(r)}" x2="${100+(i%3?44:40)*Math.sin(r)}" y2="${110-(i%3?44:40)*Math.cos(r)}" stroke="${a}" stroke-width="${i%3?1.5:3}"/>`}
const gem=['Diamond','Ruby','Sapphire','Emerald'].includes(p.mat)?[...Array(24)].map((_,i)=>{const r=i*15*Math.PI/180;return `<circle cx="${100+62*Math.sin(r)}" cy="${110-62*Math.cos(r)}" r="3.2" fill="#fff3c8" opacity=".9"/>`}).join(''):'';
return `<svg viewBox="0 0 200 220" width="${s}">${d}<rect x="76" y="0" width="48" height="220" rx="8" fill="${b}" opacity=".85"/><circle cx="100" cy="110" r="70" fill="url(#${g})"/>${gem}<circle cx="100" cy="110" r="55" fill="#000" stroke="${b}" stroke-width="2"/>${t}<g class="hh"><line x1="100" y1="110" x2="100" y2="82" stroke="${a}" stroke-width="4" stroke-linecap="round"/></g><g class="mh"><line x1="100" y1="110" x2="100" y2="70" stroke="${a}" stroke-width="2.5" stroke-linecap="round"/></g><g class="sh"><line x1="100" y1="118" x2="100" y2="66" stroke="#c9a24a" stroke-width="1"/></g><circle cx="100" cy="110" r="3.5" fill="${a}"/><rect x="168" y="104" width="10" height="12" rx="2" fill="${b}"/></svg>`}
