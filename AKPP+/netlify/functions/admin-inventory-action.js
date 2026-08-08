const {allow,json}=require("./_admin");
const {productsStore,metaStore,getLeadMeta,saveLeadMeta}=require("./_db");
const seed=require("../../data/products.json");

function sync(p){
  p.stocks=p.stocks||{[p.warehouse||"Москва"]:{qty:Number(p.qty)||0,reserved:Number(p.reserved)||0}};
  p.qty=Object.values(p.stocks).reduce((a,x)=>a+Number(x.qty||0),0);
  p.reserved=Object.values(p.stocks).reduce((a,x)=>a+Number(x.reserved||0),0);
  p.stock=p.qty>0;return p;
}
async function load(){return ((await productsStore().get("catalog",{type:"json",consistency:"strong"}))||seed).map(sync)}
async function log(m){await metaStore().setJSON(`movement/${Date.now()}-${Math.random().toString(36).slice(2,8)}`,{...m,at:new Date().toISOString()})}

exports.handler=async(event)=>{
 if(!allow(event,["owner","warehouse","manager"]))return json(401,{error:"Unauthorized"});
 if(event.httpMethod!=="POST")return json(405,{error:"Method not allowed"});
 let b={};try{b=JSON.parse(event.body||"{}")}catch{}
 const leadId=String(b.leadId||""),productId=Number(b.productId),qty=Math.max(1,Number(b.qty)||1),action=String(b.action||""),warehouse=String(b.warehouse||"");
 if(!leadId||!productId||!["reserve","release","sale"].includes(action))return json(400,{error:"Invalid request"});
 const ps=await load(),p=ps.find(x=>Number(x.id)===productId);if(!p)return json(404,{error:"Product not found"});
 const meta=await getLeadMeta(leadId),current=meta.reservation||null;

 if(action==="reserve"){
   if(current)return json(409,{error:"У заявки уже есть резерв"});
   const wh=warehouse||Object.keys(p.stocks).find(k=>(p.stocks[k].qty-p.stocks[k].reserved)>=qty);
   if(!wh||!p.stocks[wh])return json(409,{error:"Нет подходящего склада"});
   const s=p.stocks[wh],available=s.qty-s.reserved;if(available<qty)return json(409,{error:`На складе ${wh} доступно ${available} шт.`});
   s.reserved+=qty;meta.reservation={productId:p.id,sku:p.sku,name:p.name,qty,warehouse:wh,at:new Date().toISOString()};
   meta.history=meta.history||[];meta.history.unshift({at:new Date().toISOString(),event:`Резерв ${wh}: ${p.name}, ${qty} шт.`});
   await log({type:"reserve",leadId,productId:p.id,sku:p.sku,name:p.name,qty,warehouse:wh});
 }
 if(action==="release"){
   if(!current)return json(409,{error:"Нет резерва"});
   const rp=ps.find(x=>Number(x.id)===Number(current.productId));const wh=current.warehouse;
   if(rp&&rp.stocks?.[wh])rp.stocks[wh].reserved=Math.max(0,rp.stocks[wh].reserved-Number(current.qty||1));
   await log({type:"release",leadId,productId:current.productId,sku:current.sku,name:current.name,qty:current.qty,warehouse:wh});
   meta.history=meta.history||[];meta.history.unshift({at:new Date().toISOString(),event:`Резерв снят: ${current.name} (${wh})`});meta.reservation=null;
 }
 if(action==="sale"){
   if(!current)return json(409,{error:"Сначала зарезервируйте товар"});
   const sp=ps.find(x=>Number(x.id)===Number(current.productId)),wh=current.warehouse;if(!sp||!sp.stocks?.[wh])return json(404,{error:"Reserved stock missing"});
   const q=Number(current.qty||1),s=sp.stocks[wh];if(s.qty<q)return json(409,{error:"Недостаточный остаток"});
   s.qty-=q;s.reserved=Math.max(0,s.reserved-q);meta.status="won";meta.sold_product={...current,sold_at:new Date().toISOString(),costPrice:Number(sp.costPrice)||0};
   meta.history=meta.history||[];meta.history.unshift({at:new Date().toISOString(),event:`Продажа и списание ${wh}: ${sp.name}, ${q} шт.`});meta.reservation=null;
   await log({type:"sale",leadId,productId:sp.id,sku:sp.sku,name:sp.name,qty:q,warehouse:wh,costPrice:sp.costPrice||0,dealValue:Number(meta.deal_value)||Number(sp.price)||0});
 }
 ps.forEach(sync);await productsStore().setJSON("catalog",ps);await saveLeadMeta(leadId,meta);return json(200,{ok:true,products:ps,crm:meta});
};