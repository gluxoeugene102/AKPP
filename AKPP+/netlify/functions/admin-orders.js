const {isAuth,json}=require("./_admin");
const {ordersStore,getLeadMeta,saveLeadMeta}=require("./_db");

function orderNo(){
  const d=new Date(), y=d.getFullYear(), m=String(d.getMonth()+1).padStart(2,"0"), day=String(d.getDate()).padStart(2,"0");
  return `AKPP-${y}${m}${day}-${String(Date.now()).slice(-5)}`;
}
exports.handler=async(event)=>{
  if(!isAuth(event)) return json(401,{error:"Unauthorized"});
  const store=ordersStore();

  if(event.httpMethod==="GET"){
    const l=await store.list({prefix:"order/"});
    const items=(await Promise.all((l.blobs||[]).map(x=>store.get(x.key,{type:"json",consistency:"strong"})))).filter(Boolean).sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
    return json(200,{orders:items});
  }

  if(event.httpMethod==="POST"){
    let b={};try{b=JSON.parse(event.body||"{}")}catch{}
    const id=String(b.id||`ord_${Date.now()}`);
    let current=await store.get(`order/${id}`,{type:"json",consistency:"strong"});
    if(!current){
      current={
        id, number:orderNo(), created_at:new Date().toISOString(), status:"draft",
        leadId:String(b.leadId||""), customer:b.customer||{}, vehicle:b.vehicle||{},
        items:Array.isArray(b.items)?b.items:[], delivery:b.delivery||{}, payment:b.payment||{},
        discount:Number(b.discount)||0, shipping:Number(b.shipping)||0,
        warranty_months:Number(b.warranty_months)||0, notes:b.notes||""
      };
    }else{
      const allowed=["status","customer","vehicle","items","delivery","payment","discount","shipping","warranty_months","notes"];
      for(const k of allowed) if(b[k]!==undefined) current[k]=b[k];
      current.updated_at=new Date().toISOString();
    }
    current.items=(current.items||[]).map(x=>({...x,qty:Number(x.qty)||1,price:Number(x.price)||0,costPrice:Number(x.costPrice)||0}));
    current.subtotal=current.items.reduce((a,x)=>a+x.qty*x.price,0);
    current.cost=current.items.reduce((a,x)=>a+x.qty*x.costPrice,0);
    current.total=Math.max(0,current.subtotal-Number(current.discount||0)+Number(current.shipping||0));
    current.gross_profit=current.total-current.cost-Number(current.shipping_cost||0);
    await store.setJSON(`order/${id}`,current);

    if(current.leadId){
      const meta=await getLeadMeta(current.leadId);
      meta.order_id=id; meta.order_number=current.number;
      meta.history=meta.history||[];meta.history.unshift({at:new Date().toISOString(),event:`Создан/обновлен заказ ${current.number}`});
      await saveLeadMeta(current.leadId,meta);
    }
    return json(200,{ok:true,order:current});
  }

  if(event.httpMethod==="DELETE"){
    const id=new URLSearchParams(event.rawQuery||"").get("id");
    if(!id) return json(400,{error:"Missing id"});
    await store.delete(`order/${id}`);
    return json(200,{ok:true});
  }
  return json(405,{error:"Method not allowed"});
};