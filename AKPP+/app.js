
let products = [
 {id:1,brand:"BMW",model:"5 Series",years:[2017,2023],type:"АКПП",code:"ZF 8HP45",name:"АКПП ZF 8HP45 для BMW",oem:"24008607876",sku:"8HP45-00123",maker:"ZF",gears:8,engine:"2.0–3.0 л",drive:"Задний",condition:"Контрактная",warehouse:"Москва",warranty:12,price:145000,oldPrice:159000,stock:true,tested:true,popular:10,delivery:"Отправка сегодня"},
 {id:2,brand:"BMW",model:"X5",years:[2014,2022],type:"Раздатка",code:"ATC45L",name:"Раздаточная коробка ATC45L BMW xDrive",oem:"27108643149",sku:"ATC45L-00482",maker:"ZF",gears:0,engine:"2.0–4.4 л",drive:"Полный",condition:"Восстановленная",warehouse:"Москва",warranty:12,price:128000,oldPrice:139000,stock:true,tested:true,popular:8,delivery:"Отправка сегодня"},
 {id:3,brand:"Mercedes-Benz",model:"E-Class",years:[2012,2020],type:"АКПП",code:"722.9",name:"АКПП 7G-Tronic 722.9 Mercedes-Benz",oem:"A2212701702",sku:"722.9-00123",maker:"Mercedes-Benz",gears:7,engine:"2.0–5.5 л",drive:"Задний",condition:"Контрактная",warehouse:"Европа",warranty:6,price:119000,oldPrice:129000,stock:false,tested:true,popular:9,delivery:"Под заказ 5–8 дней"},
 {id:4,brand:"Volkswagen",model:"Golf",years:[2012,2020],type:"DSG",code:"DQ200",name:"DSG DQ200 0AM / 0CW 7-ступ.",oem:"0AM300058",sku:"DQ200-00198",maker:"VAG",gears:7,engine:"1.2–1.8 л",drive:"Передний",condition:"Восстановленная",warehouse:"Москва",warranty:12,price:98000,oldPrice:112000,stock:true,tested:true,popular:10,delivery:"Отправка сегодня"},
 {id:5,brand:"Audi",model:"A3",years:[2009,2018],type:"DSG",code:"DQ250",name:"DSG DQ250 02E 6-ступ. VAG",oem:"02E300052",sku:"DQ250-00317",maker:"Getrag",gears:6,engine:"1.8–3.2 л",drive:"Передний",condition:"Контрактная",warehouse:"Санкт-Петербург",warranty:6,price:112000,oldPrice:123000,stock:true,tested:false,popular:8,delivery:"Отправка 1–2 дня"},
 {id:6,brand:"Nissan",model:"Qashqai",years:[2007,2015],type:"CVT",code:"JF011E",name:"Вариатор Jatco JF011E RE0F10A",oem:"310201XF2C",sku:"JF011E-00874",maker:"Jatco",gears:0,engine:"2.0–2.5 л",drive:"Передний",condition:"Восстановленная",warehouse:"Москва",warranty:12,price:135000,oldPrice:149000,stock:true,tested:true,popular:9,delivery:"Отправка сегодня"},
 {id:7,brand:"Toyota",model:"Camry",years:[2011,2018],type:"АКПП",code:"Aisin U760E",name:"АКПП Aisin U760E Toyota / Lexus",oem:"3050033440",sku:"U760E-00123",maker:"Aisin",gears:6,engine:"2.5–3.5 л",drive:"Передний",condition:"Контрактная",warehouse:"Европа",warranty:6,price:108000,oldPrice:119000,stock:true,tested:true,popular:7,delivery:"Отправка 3–5 дней"},
 {id:8,brand:"Volkswagen",model:"Tiguan",years:[2015,2024],type:"DSG",code:"DQ500",name:"DSG DQ500 0BH / 0BT VAG",oem:"0BH300012",sku:"DQ500-00642",maker:"Getrag",gears:7,engine:"2.0 л",drive:"Полный",condition:"Контрактная",warehouse:"Москва",warranty:6,price:169000,oldPrice:185000,stock:true,tested:true,popular:9,delivery:"Отправка сегодня"},
 {id:9,brand:"Audi",model:"A6",years:[2011,2018],type:"TCM",code:"DL501 TCM",name:"Мехатроник / TCM DL501 S-Tronic",oem:"0B5927156",sku:"DL501-TCM-091",maker:"VAG",gears:7,engine:"2.0–3.0 л",drive:"Полный",condition:"Восстановленная",warehouse:"Санкт-Петербург",warranty:12,price:79000,oldPrice:88000,stock:true,tested:true,popular:6,delivery:"Отправка 1–2 дня"},
 {id:10,brand:"Chevrolet",model:"Cruze",years:[2010,2016],type:"АКПП",code:"6T40",name:"АКПП 6T40 Chevrolet / Opel",oem:"24265002",sku:"6T40-00123",maker:"GM",gears:6,engine:"1.6–1.8 л",drive:"Передний",condition:"Контрактная",warehouse:"Москва",warranty:6,price:75000,oldPrice:85000,stock:false,tested:false,popular:6,delivery:"Под заказ 4–7 дней"},
 {id:11,brand:"Nissan",model:"X-Trail",years:[2014,2021],type:"CVT",code:"JF016E",name:"Вариатор Jatco JF016E / RE0F10D",oem:"310203VX2A",sku:"JF016E-00212",maker:"Jatco",gears:0,engine:"2.0–2.5 л",drive:"Полный",condition:"Восстановленная",warehouse:"Москва",warranty:12,price:149000,oldPrice:165000,stock:true,tested:true,popular:8,delivery:"Отправка сегодня"},
 {id:12,brand:"Lexus",model:"RX",years:[2009,2015],type:"АКПП",code:"Aisin U660E",name:"АКПП Aisin U660E Toyota / Lexus",oem:"3050033471",sku:"U660E-00123",maker:"Aisin",gears:6,engine:"3.5 л",drive:"Передний",condition:"Контрактная",warehouse:"Европа",warranty:12,price:80000,oldPrice:90000,stock:true,tested:true,popular:9,delivery:"Отправка 3–5 дней"}
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
let currentPage = 1;
let selectedType = "";
let listMode = false;

const modelsByBrand = {};
products.forEach(p => {
  modelsByBrand[p.brand] ??= new Set();
  modelsByBrand[p.brand].add(p.model);
});

function updateModels(){
  const brand = $('#brandFilter').value;
  const sel = $('#modelFilter');
  const current = sel.value;
  sel.innerHTML = '<option value="">Выбрать модель</option>';
  (brand && modelsByBrand[brand] ? [...modelsByBrand[brand]].sort() : [...new Set(products.map(p=>p.model))].sort())
    .forEach(m => sel.insertAdjacentHTML('beforeend', `<option>${m}</option>`));
  if([...sel.options].some(o=>o.value===current)) sel.value=current;
}

function filtersState(){
  return {
    q: $('#catalogSearch').value.trim().toLowerCase(),
    brand: $('#brandFilter').value,
    model: $('#modelFilter').value,
    yearFrom: Number($('#yearFromFilter').value || 0),
    yearTo: Number($('#yearToFilter').value || 9999),
    type: selectedType || $('#typeFilter').value,
    drive: $('#driveFilter').value,
    maker: $('#makerFilter').value,
    gears: Number($('#gearsFilter').value || 0),
    condition: $('#conditionFilter').value,
    warehouse: $('#warehouseFilter').value,
    maxPrice: Number($('#priceFilter').value),
    stock: $('#stockFilter').checked,
    discount: $('#discountFilter').checked,
    warranty12: $('#warranty12Filter').checked,
    tested: $('#testedFilter').checked,
    sort: $('#sortFilter').value,
    pageSize: Number($('#pageSizeFilter').value)
  };
}

function getFiltered(){
  const f = filtersState();
  let items = products.filter(p => {
    const hay = [p.brand,p.model,p.type,p.code,p.name,p.oem,p.sku,p.maker,p.condition].join(' ').toLowerCase();
    return (!f.q || hay.includes(f.q)) &&
      (!f.brand || p.brand===f.brand) &&
      (!f.model || p.model===f.model) &&
      (!f.type || p.type===f.type) &&
      (!f.drive || p.drive===f.drive) &&
      (!f.maker || p.maker===f.maker) &&
      (!f.gears || p.gears===f.gears) &&
      (!f.condition || p.condition===f.condition) &&
      (!f.warehouse || p.warehouse===f.warehouse) &&
      p.years[1] >= f.yearFrom && p.years[0] <= f.yearTo &&
      p.price <= f.maxPrice &&
      (!f.stock || p.stock) &&
      (!f.discount || p.oldPrice>p.price) &&
      (!f.warranty12 || p.warranty>=12) &&
      (!f.tested || p.tested);
  });
  if(f.sort==='priceAsc') items.sort((a,b)=>a.price-b.price);
  else if(f.sort==='priceDesc') items.sort((a,b)=>b.price-a.price);
  else if(f.sort==='warranty') items.sort((a,b)=>b.warranty-a.warranty);
  else items.sort((a,b)=>b.popular-a.popular);
  return items;
}

function activeFilterChips(){
  const f=filtersState(), chips=[];
  if(f.brand) chips.push(['brandFilter',f.brand]);
  if(f.model) chips.push(['modelFilter',f.model]);
  if(f.type) chips.push(['type',f.type]);
  if(f.drive) chips.push(['driveFilter',f.drive]);
  if(f.maker) chips.push(['makerFilter',f.maker]);
  if(f.condition) chips.push(['conditionFilter',f.condition]);
  if(f.warehouse) chips.push(['warehouseFilter',f.warehouse]);
  if(f.stock) chips.push(['stockFilter','В наличии']);
  if(f.warranty12) chips.push(['warranty12Filter','Гарантия 12 мес.']);
  if(f.tested) chips.push(['testedFilter','Проверено']);
  $('#activeChips').innerHTML = chips.map(([id,label])=>`<button data-clear="${id}">${label} ×</button>`).join('');
  $$('#activeChips button').forEach(btn=>btn.addEventListener('click',()=>{
    const id=btn.dataset.clear;
    if(id==='type'){selectedType=''; $('#typeFilter').value=''; $$('.category-tab').forEach(x=>x.classList.toggle('active',x.dataset.type===''));}
    else if($('#'+id)?.type==='checkbox') $('#'+id).checked=false;
    else if($('#'+id)) $('#'+id).value='';
    currentPage=1; renderProducts();
  }));
}

function productCard(p){
  const discount = Math.round((1-p.price/p.oldPrice)*100);
  return `
    <article class="product-card ${listMode?'list-mode':''}">
      <div class="product-visual">
        <span class="badge">${p.condition}</span>
        <span class="stock" style="${p.stock?'':'background:#3977aa'}">${p.stock?`В наличии${p.qty!==undefined?' · '+Math.max(0,Number(p.qty||0)-Number(p.reserved||0))+' шт.':''}`:'Под заказ'}</span>
        <button class="favorite" aria-label="В избранное">♡</button>
      </div>
      <div class="product-body">
        <div>
          <div class="product-type">${p.type} • ${p.maker}</div>
          <h3>${p.name}</h3>
          <div class="compat-line">${p.brand} ${p.model} • ${p.years[0]}–${p.years[1]}</div>
          <div class="sku-line">Артикул: ${p.sku} · OEM: ${p.oem}</div>
          <div class="spec-table">
            <span>Код <b>${p.code}</b></span>
            <span>Привод <b>${p.drive}</b></span>
            <span>Двигатель <b>${p.engine}</b></span>
            <span>Передач <b>${p.gears || 'CVT'}</b></span>
            <span>Склад <b>${p.warehouse}</b></span>
            <span>Гарантия <b>${p.warranty} мес.</b></span>
          </div>
          <div class="card-badges">
            ${p.tested?'<span class="good">✓ Проверено на стенде</span>':''}
            <span>VIN-проверка</span><span>Документы</span>
          </div>
        </div>
        <div class="price-row enhanced">
          <div class="price-top"><strong>${fmt(p.price)}</strong><del>${fmt(p.oldPrice)}</del><span class="discount-tag">-${discount}%</span></div>
          <div class="delivery-mini">🚚 ${p.delivery} · упаковка включена</div>
          <div class="card-actions">
            <button class="cart-mini buy-btn" data-product="${p.name}" aria-label="В корзину">🛒</button>
            <button class="btn ghost details-btn" data-product="${p.name}">Подробнее</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderPagination(total, pageSize){
  const pages=Math.max(1,Math.ceil(total/pageSize));
  if(currentPage>pages) currentPage=pages;
  let html='';
  for(let i=1;i<=pages;i++){
    if(pages>7 && i>3 && i<pages-1 && Math.abs(i-currentPage)>1){
      if(i===4) html+='<span>…</span>';
      continue;
    }
    html+=`<button class="${i===currentPage?'active':''}" data-page="${i}">${i}</button>`;
  }
  $('#pagination').innerHTML=html;
  $$('#pagination button').forEach(b=>b.addEventListener('click',()=>{currentPage=Number(b.dataset.page);renderProducts();document.querySelector('#catalog').scrollIntoView({behavior:'smooth'});}));
}

function renderProducts(){
  const f=filtersState();
  const items=getFiltered();
  const total=items.length;
  const start=(currentPage-1)*f.pageSize;
  const visible=items.slice(start,start+f.pageSize);
  $('#resultCount').textContent=`Найдено: ${total}`;
  $('#activeFilterText').textContent=f.type ? `Категория: ${f.type}` : 'Все коробки передач';
  $('#productGrid').innerHTML=visible.length ? visible.map(productCard).join('') : `<div class="empty">По выбранным параметрам ничего не найдено.<br><a href="#vin">Пришлите VIN — найдем подходящий агрегат вручную.</a></div>`;
  activeFilterChips();
  renderPagination(total,f.pageSize);

  $$('.buy-btn,.details-btn').forEach(btn=>btn.addEventListener('click',()=>{
    const chosen = products.find(p => p.name === btn.dataset.product);
    if (chosen) {
      const pField = document.querySelector('#selectedProductField');
      const skuField = document.querySelector('#selectedProductSkuField');
      const oemField = document.querySelector('#selectedProductOemField');
      const priceField = document.querySelector('#selectedProductPriceField');
      if (pField) pField.value = chosen.name;
      if (skuField) skuField.value = chosen.sku || '';
      if (oemField) oemField.value = chosen.oem || '';
      if (priceField) priceField.value = chosen.price || '';
    }
    showToast(`Вы выбрали: ${btn.dataset.product}. Оставьте VIN — проверим совместимость.`);
    document.querySelector('#vin').scrollIntoView({behavior:'smooth'});
  }));
  $$('.favorite').forEach(btn=>btn.addEventListener('click',()=>{
    btn.textContent=btn.textContent==='♡'?'♥':'♡';
  }));
}

function resetAll(){
  ['catalogSearch','brandFilter','modelFilter','yearFromFilter','yearToFilter','typeFilter','driveFilter','makerFilter','gearsFilter','conditionFilter','warehouseFilter'].forEach(id=>$('#'+id).value='');
  ['stockFilter','discountFilter','warranty12Filter','testedFilter'].forEach(id=>$('#'+id).checked=false);
  $('#priceFilter').value=350000; $('#priceOutput').textContent='до '+fmt(350000);
  selectedType=''; currentPage=1;
  $$('.category-tab').forEach(x=>x.classList.toggle('active',x.dataset.type===''));
  updateModels(); renderProducts();
}

$('#brandFilter').addEventListener('change',()=>{updateModels();currentPage=1;renderProducts();});
['modelFilter','yearFromFilter','yearToFilter','typeFilter','driveFilter','makerFilter','gearsFilter','conditionFilter','warehouseFilter','sortFilter','pageSizeFilter']
  .forEach(id=>$('#'+id).addEventListener('change',()=>{currentPage=1;renderProducts();}));
['stockFilter','discountFilter','warranty12Filter','testedFilter'].forEach(id=>$('#'+id).addEventListener('change',()=>{currentPage=1;renderProducts();}));
$('#catalogSearch').addEventListener('input',()=>{currentPage=1;renderProducts();});
$('#catalogSearchBtn').addEventListener('click',()=>{currentPage=1;renderProducts();});
$('#priceFilter').addEventListener('input',e=>{$('#priceOutput').textContent='до '+fmt(Number(e.target.value));currentPage=1;renderProducts();});
$('#resetFilters').addEventListener('click',resetAll);
$('#applyFilters').addEventListener('click',()=>{currentPage=1;renderProducts();});

$$('.category-tab').forEach(btn=>btn.addEventListener('click',()=>{
  selectedType=btn.dataset.type;
  $('#typeFilter').value=selectedType;
  $$('.category-tab').forEach(x=>x.classList.toggle('active',x===btn));
  currentPage=1;renderProducts();
}));

$$('[data-quick]').forEach(a=>a.addEventListener('click',()=>{
  selectedType=a.dataset.quick; $('#typeFilter').value=selectedType;
  $$('.category-tab').forEach(x=>x.classList.toggle('active',x.dataset.type===selectedType));
  currentPage=1;setTimeout(renderProducts,100);
}));

$$('.view-btn').forEach((btn,i)=>btn.addEventListener('click',()=>{
  listMode=i===1;
  $$('.view-btn').forEach(x=>x.classList.remove('active')); btn.classList.add('active'); renderProducts();
}));

function showToast(text){
  const t=$('#toast'); t.textContent=text; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3500);
}

async function loadCatalogFromServer(){
  try{
    const r=await fetch('/.netlify/functions/catalog-products',{cache:'no-store'});
    if(!r.ok) throw new Error('catalog');
    const data=await r.json();
    if(Array.isArray(data.products) && data.products.length){
      products=data.products;
    }
  }catch(e){
    console.info('Используется локальный каталог.');
  }
  updateModels();
  renderProducts();
}
loadCatalogFromServer();


// VIN form: send to Netlify Forms without leaving the page
const vinForm = document.querySelector('#vinForm');
if (vinForm) {
  vinForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitBtn = vinForm.querySelector('.vin-submit-btn');
    const successBox = document.querySelector('#vinFormSuccess');
    const originalText = submitBtn.textContent;

    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем заявку…';
    successBox.classList.remove('show');

    try {
      const formData = new FormData(vinForm);

      const response = await fetch('/', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Form submit failed');

      // Server-side Telegram notification (only if TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are configured).
      try {
        const notify = {};
        for (const [key, value] of formData.entries()) {
          if (typeof value === 'string') notify[key] = value;
        }
        fetch('/.netlify/functions/telegram-notify', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(notify)
        }).catch(()=>{});
      } catch (_) {}

      submitBtn.classList.remove('is-loading');
      submitBtn.classList.add('is-success');
      submitBtn.textContent = 'Заявка принята ✓';
      successBox.classList.add('show');

      // Keep selected product metadata for the confirmation, then clear form.
      const selectedSnapshot = {
        product: document.querySelector('#selectedProductField')?.value || '',
        sku: document.querySelector('#selectedProductSkuField')?.value || '',
        oem: document.querySelector('#selectedProductOemField')?.value || '',
        price: document.querySelector('#selectedProductPriceField')?.value || ''
      };
      vinForm.reset();
      if (document.querySelector('#selectedProductField')) document.querySelector('#selectedProductField').value = selectedSnapshot.product;
      if (document.querySelector('#selectedProductSkuField')) document.querySelector('#selectedProductSkuField').value = selectedSnapshot.sku;
      if (document.querySelector('#selectedProductOemField')) document.querySelector('#selectedProductOemField').value = selectedSnapshot.oem;
      if (document.querySelector('#selectedProductPriceField')) document.querySelector('#selectedProductPriceField').value = selectedSnapshot.price;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-success');
        submitBtn.textContent = originalText;
      }, 5000);

    } catch (error) {
      // If local preview or network blocks Netlify, keep a clear message for the customer.
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Попробовать ещё раз';
      showToast('Не удалось отправить заявку. Проверьте интернет и повторите попытку.');
      console.error(error);
    }
  });
}
