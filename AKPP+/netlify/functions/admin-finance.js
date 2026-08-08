const {isAuth,json}=require("./_admin");
const {financeStore,ordersStore,suppliersStore}=require("./_db");

exports.handler=async(event)=>{
 if(!isAuth(event))return json(401,{error:"Unauthorized"});
 const store=financeStore();

 if(event.httpMethod==="POST"){
   let b={};try{b=JSON.parse(event.body||"{}")}catch{}
   const id=String(b.id||`exp_${Date.now()}`), obj={
     id,created_at:b.created_at||new Date().toISOString(),type:String(b.type||"expense"),
     category:String(b.category||"Прочее"),amount:Number(b.amount)||0,
     description:String(b.description||""),orderId:String(b.orderId||"")
   };
   await store.setJSON(`entry/${id}`,obj);return json(200,{ok:true,entry:obj});
 }

 if(event.httpMethod==="DELETE"){
   const id=new URLSearchParams(event.rawQuery||"").get("id");if(!id)return json(400,{error:"Missing id"});
   await store.delete(`entry/${id}`);return json(200,{ok:true});
 }

 const l=await store.list({prefix:"entry/"});
 const entries=(await Promise.all((l.blobs||[]).map(x=>store.get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean);

 const ol=await ordersStore().list({prefix:"order/"});
 const orders=(await Promise.all((ol.blobs||[]).map(x=>ordersStore().get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean);

 const pl=await suppliersStore().list({prefix:"purchase/"});
 const purchases=(await Promise.all((pl.blobs||[]).map(x=>suppliersStore().get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean);

 const months={};
 function mkey(d){return String(d||"").slice(0,7)}
 for(const o of orders){
   if(o.status!=="paid"&&o.status!=="completed")continue;
   const k=mkey(o.updated_at||o.created_at);months[k]??={revenue:0,cost:0,expenses:0,purchases:0};
   months[k].revenue+=Number(o.total||0);months[k].cost+=Number(o.cost||0);
 }
 for(const e of entries){
   const k=mkey(e.created_at);months[k]??={revenue:0,cost:0,expenses:0,purchases:0};
   if(e.type==="expense")months[k].expenses+=Number(e.amount||0);else months[k].revenue+=Number(e.amount||0);
 }
 for(const p of purchases){
   const k=mkey(p.created_at);months[k]??={revenue:0,cost:0,expenses:0,purchases:0};
   months[k].purchases+=Number(p.total||0);
 }
 const report=Object.entries(months).sort((a,b)=>b[0].localeCompare(a[0])).map(([month,x])=>({...x,month,gross:x.revenue-x.cost,net:x.revenue-x.cost-x.expenses}));
 return json(200,{entries:entries.sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at))),report});
};