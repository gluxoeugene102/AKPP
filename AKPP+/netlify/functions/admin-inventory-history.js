const {isAuth,json}=require("./_admin");
const {metaStore}=require("./_db");
exports.handler=async(event)=>{
  if(!isAuth(event)) return json(401,{error:"Unauthorized"});
  try{
    const store=metaStore(), listed=await store.list({prefix:"movement/"});
    const blobs=listed.blobs||[];
    const items=(await Promise.all(blobs.slice(-300).map(x=>store.get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
    return json(200,{movements:items});
  }catch(e){return json(500,{error:e.message||"History error"})}
};