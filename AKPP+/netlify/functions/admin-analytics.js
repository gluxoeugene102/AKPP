const {allow,json}=require("./_admin");
const {ordersStore}=require("./_db");
exports.handler=async(event)=>{
 if(!allow(event,["owner","manager","accountant"]))return json(401,{error:"Unauthorized"});
 const store=ordersStore(),l=await store.list({prefix:"order/"}),orders=(await Promise.all((l.blobs||[]).map(x=>store.get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean).filter(o=>["paid","completed"].includes(o.status));
 const byBrand={},byType={},byManager={},months={};
 for(const o of orders){
   const m=String(o.updated_at||o.created_at).slice(0,7);months[m]??={orders:0,revenue:0,profit:0};months[m].orders++;months[m].revenue+=Number(o.total||0);months[m].profit+=Number(o.total||0)-Number(o.cost||0);
   const brand=o.vehicle?.brand||"Не указано";byBrand[brand]=(byBrand[brand]||0)+Number(o.total||0);
   for(const x of (o.items||[])){const type=x.type||"Агрегат";byType[type]=(byType[type]||0)+Number(x.qty||1)}
   const manager=o.manager||"Не указан";byManager[manager]=(byManager[manager]||0)+Number(o.total||0);
 }
 const sortObj=o=>Object.entries(o).map(([name,value])=>({name,value})).sort((a,b)=>b.value-a.value);
 return json(200,{byBrand:sortObj(byBrand),byType:sortObj(byType),byManager:sortObj(byManager),months:Object.entries(months).map(([month,v])=>({month,...v})).sort((a,b)=>b.month.localeCompare(a.month))});
};