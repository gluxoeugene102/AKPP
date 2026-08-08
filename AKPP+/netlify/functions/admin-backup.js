const {allow}=require("./_admin");
const {productsStore,ordersStore,financeStore,suppliersStore,metaStore}=require("./_db");
async function dump(store,prefix=""){const l=await store.list({prefix});const out={};for(const x of (l.blobs||[])){out[x.key]=await store.get(x.key,{type:"json",consistency:"strong"})}return out}
exports.handler=async(event)=>{
 if(!allow(event,["owner"]))return {statusCode:403,body:"Forbidden"};
 const data={version:8,created_at:new Date().toISOString(),products:await dump(productsStore()),orders:await dump(ordersStore()),finance:await dump(financeStore()),suppliers:await dump(suppliersStore()),crm:await dump(metaStore())};
 return {statusCode:200,headers:{"Content-Type":"application/json; charset=utf-8","Content-Disposition":`attachment; filename="akpp-backup-${new Date().toISOString().slice(0,10)}.json"`,"Cache-Control":"no-store"},body:JSON.stringify(data,null,2)};
};