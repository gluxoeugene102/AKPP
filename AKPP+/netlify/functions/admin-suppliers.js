const {isAuth,json}=require("./_admin");
const {suppliersStore}=require("./_db");

exports.handler=async(event)=>{
 if(!isAuth(event)) return json(401,{error:"Unauthorized"});
 const store=suppliersStore();
 if(event.httpMethod==="GET"){
   const l=await store.list({prefix:"supplier/"});
   const suppliers=(await Promise.all((l.blobs||[]).map(x=>store.get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean);
   return json(200,{suppliers});
 }
 if(event.httpMethod==="POST"){
   let b={};try{b=JSON.parse(event.body||"{}")}catch{}
   const id=String(b.id||`sup_${Date.now()}`);
   const obj={id,name:String(b.name||"Новый поставщик"),phone:String(b.phone||""),email:String(b.email||""),country:String(b.country||""),comment:String(b.comment||""),updated_at:new Date().toISOString()};
   await store.setJSON(`supplier/${id}`,obj);return json(200,{ok:true,supplier:obj});
 }
 if(event.httpMethod==="DELETE"){
   const id=new URLSearchParams(event.rawQuery||"").get("id");if(!id)return json(400,{error:"Missing id"});
   await store.delete(`supplier/${id}`);return json(200,{ok:true});
 }
 return json(405,{error:"Method not allowed"});
};