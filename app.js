
const products = [
 {id:1, brand:"BMW", type:"АКПП", code:"ZF 8HP45", name:"АКПП ZF 8HP45 для BMW", oem:"24008607876", model:"3 / 5 Series, X3", drive:"Задний", condition:"Контрактная", warranty:12, price:145000, oldPrice:159000, popular:10},
 {id:2, brand:"BMW", type:"Раздатка", code:"ATC45L", name:"Раздаточная коробка ATC45L BMW xDrive", oem:"27108643149", model:"X3 / X4 / X5", drive:"Полный", condition:"Восстановленная", warranty:12, price:128000, oldPrice:139000, popular:8},
 {id:3, brand:"Mercedes-Benz", type:"АКПП", code:"722.9", name:"АКПП 7G-Tronic 722.9 Mercedes-Benz", oem:"A2212701702", model:"C / E / S / GL", drive:"Задний", condition:"Контрактная", warranty:6, price:119000, oldPrice:129000, popular:9},
 {id:4, brand:"Volkswagen", type:"DSG", code:"DQ200", name:"DSG DQ200 0AM / 0CW 7-ступ.", oem:"0AM300058", model:"Golf / Passat / Octavia", drive:"Передний", condition:"Восстановленная", warranty:12, price:98000, oldPrice:112000, popular:10},
 {id:5, brand:"Audi", type:"DSG", code:"DQ250", name:"DSG DQ250 02E 6-ступ. VAG", oem:"02E300052", model:"A3 / TT / Q3", drive:"Передний", condition:"Контрактная", warranty:6, price:112000, oldPrice:123000, popular:8},
 {id:6, brand:"Nissan", type:"CVT", code:"JF011E", name:"Вариатор Jatco JF011E RE0F10A", oem:"310201XF2C", model:"Qashqai / X-Trail", drive:"Передний", condition:"Восстановленная", warranty:12, price:135000, oldPrice:149000, popular:9},
 {id:7, brand:"Toyota", type:"АКПП", code:"Aisin U760E", name:"АКПП Aisin U760E Toyota / Lexus", oem:"3050033440", model:"Camry / ES / RAV4", drive:"Передний", condition:"Контрактная", warranty:6, price:108000, oldPrice:119000, popular:7},
 {id:8, brand:"Volkswagen", type:"DSG", code:"DQ500", name:"DSG DQ500 0BH / 0BT VAG", oem:"0BH300012", model:"Tiguan / Transporter", drive:"Полный", condition:"Контрактная", warranty:6, price:169000, oldPrice:185000, popular:9},
 {id:9, brand:"Audi", type:"TCM", code:"DL501 TCM", name:"Мехатроник / TCM DL501 S-Tronic", oem:"0B5927156", model:"A4 / A5 / A6 / Q5", drive:"Полный", condition:"Восстановленная", warranty:12, price:79000, oldPrice:88000, popular:6}
];

const $ = s => document.querySelector(s);
const fmt = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

function renderProducts(){
  const q = $('#catalogSearch').value.trim().toLowerCase();
  const brand = $('#brandFilter').value;
  const type = $('#typeFilter').value;
  const condition = $('#conditionFilter').value;
  const drive = $('#driveFilter').value;
  const warranty = Number($('#warrantyFilter').value || 0);
  const maxPrice = Number($('#priceFilter').value);
  const sort = $('#sortFilter').value;

  let items = products.filter(p => {
    const hay = [p.brand,p.type,p.code,p.name,p.oem,p.model,p.condition].join(' ').toLowerCase();
    return (!q || hay.includes(q)) &&
      (!brand || p.brand===brand) &&
      (!type || p.type===type) &&
      (!condition || p.condition===condition) &&
      (!drive || p.drive===drive) &&
      (!warranty || p.warranty>=warranty) &&
      p.price<=maxPrice;
  });

  if(sort==='priceAsc') items.sort((a,b)=>a.price-b.price);
  if(sort==='priceDesc') items.sort((a,b)=>b.price-a.price);
  if(sort==='popular') items.sort((a,b)=>b.popular-a.popular);

  $('#resultCount').textContent = `Найдено: ${items.length}`;
  $('#productGrid').innerHTML = items.length ? items.map(p=>`
    <article class="product-card">
      <div class="product-visual">
        <span class="badge">${p.condition}</span>
        <span class="stock">● В наличии</span>
      </div>
      <div class="product-body">
        <div class="product-type">${p.type} • ${p.brand}</div>
        <h3>${p.name}</h3>
        <div class="product-meta">
          <span>Код: <b>${p.code}</b></span>
          <span>OEM: <b>${p.oem}</b></span>
          <span>Авто: <b>${p.model}</b></span>
          <span>Гарантия: <b>${p.warranty} мес.</b></span>
        </div>
        <div class="price-row">
          <div class="price"><del>${fmt(p.oldPrice)}</del><strong>${fmt(p.price)}</strong></div>
          <button class="btn primary buy-btn" data-product="${p.name}">Купить</button>
        </div>
      </div>
    </article>
  `).join('') : `<div class="empty">По выбранным параметрам ничего не найдено.<br><a href="#vin">Оставьте VIN — подберем вручную.</a></div>`;

  document.querySelectorAll('.buy-btn').forEach(btn=>btn.addEventListener('click',()=> {
    showToast(`Вы выбрали: ${btn.dataset.product}. Менеджер свяжется с вами после заявки.`);
    document.querySelector('#vin').scrollIntoView({behavior:'smooth'});
  }));
}

['catalogSearch','brandFilter','typeFilter','conditionFilter','driveFilter','warrantyFilter','priceFilter','sortFilter']
  .forEach(id => $('#'+id).addEventListener('input', renderProducts));

$('#priceFilter').addEventListener('input', e => $('#priceOutput').textContent = fmt(Number(e.target.value)));

$('#resetFilters').addEventListener('click',()=>{
  ['catalogSearch','brandFilter','typeFilter','conditionFilter','driveFilter','warrantyFilter'].forEach(id => $('#'+id).value='');
  $('#priceFilter').value=350000; $('#priceOutput').textContent=fmt(350000); renderProducts();
});

document.querySelectorAll('[data-chip]').forEach(btn=>btn.addEventListener('click',()=>{
  $('#catalogSearch').value = btn.dataset.chip; renderProducts();
}));

document.querySelectorAll('[data-quick]').forEach(a=>a.addEventListener('click',()=>{
  $('#typeFilter').value = a.dataset.quick; setTimeout(renderProducts,100);
}));

function showToast(text){
  const t=$('#toast'); t.textContent=text; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3500);
}


renderProducts();
