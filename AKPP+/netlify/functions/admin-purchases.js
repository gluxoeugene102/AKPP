const {allow,json}=require("./_admin");
const {suppliersStore,productsStore,metaStore}=require("./_db");
const seed=require("../../data/products.json");
function sync(p){p.stocks=p.stocks||{[p.warehouse||"Москва"]:{qty:Number(p.qty)||0,reserved:Number(p.reserved)||0}};p.qty=Object.values(p.stocks).reduce((a,x)=>a+Number(x.qty||0),0);p.reserved=Object.values(p.stocks).reduce((a,x)=>a+Number(x.reserved||0),0);p.stock=p.qty>0;return p}
async function products(){return ((await productsStore().get("catalog",{type:"json",consistency:"strong"}))||seed).map(sync)}
exports.handler=async(event)=>{
 if(!allow(event,["owner","warehouse","accountant"]))return json(401,{error:"Unauthorized"});
 const store=suppliersStore();
 if(event.httpMethod==="GET"){const l=await store.list({prefix:"purchase/"});const purchases=(await Promise.all((l.blobs||[]).map(x=>store.get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean).sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));return json(200,{purchases})}
 if(event.httpMethod==="POST"){
   let b={};try{b=JSON.parse(event.body||"{}")}catch{}
   const productId=Number(b.productId),qty=Math.max(1,Number(b.qty)||1),unitCost=Math.max(0,Number(b.unitCost)||0),warehouse=String(b.warehouse||"Москва");
   const ps=await products(),p=ps.find(x=>Number(x.id)===productId);if(!p)return json(404,{error:"Товар не найден"});
   p.stocks[warehouse]=p.stocks[warehouse]||{qty:0,reserved:0};p.stocks[warehouse].qty+=qty;if(unitCost>0)p.costPrice=unitCost;sync(p);
   await productsStore().setJSON("catalog",ps);
   const id=`pur_${Date.now()}`,purchase={id,created_at:new Date().toISOString(),supplierId:String(b.supplierId||""),productId:p.id,productName:p.name,sku:p.sku,qty,unitCost,total:qty*unitCost,warehouse,invoice:String(b.invoice||""),comment:String(b.comment||"")};
   await store.setJSON(`purchase/${id}`,purchase);await metaStore().setJSON(`movement/${Date.now()}-${Math.random().toString(36).slice(2,8)}`,{type:"purchase",at:new Date().toISOString(),productId:p.id,sku:p.sku,name:p.name,qty,warehouse,costPrice:unitCost,total:qty*unitCost,supplierId:purchase.supplierId});
   return json(200,{ok:true,purchase,products:ps});
 }
 return json(405,{error:"Method not allowed"});
};