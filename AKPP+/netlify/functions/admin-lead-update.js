const {isAuth,json}=require("./_admin");
const {getLeadMeta,saveLeadMeta}=require("./_db");

exports.handler=async(event)=>{
  if(!isAuth(event)) return json(401,{error:"Unauthorized"});
  if(event.httpMethod!=="POST") return json(405,{error:"Method not allowed"});
  let body={}; try{body=JSON.parse(event.body||"{}")}catch{}
  const id=String(body.id||"");
  if(!id) return json(400,{error:"Missing id"});
  const current=await getLeadMeta(id);
  const before=JSON.stringify({status:current.status,priority:current.priority,manager:current.manager,deal_value:current.deal_value,next_contact:current.next_contact});
  const allowed=["status","priority","manager","deal_value","next_contact"];
  for(const k of allowed) if(body[k]!==undefined) current[k]=body[k];
  if(body.note && String(body.note).trim()){
    current.notes=current.notes||[];
    current.notes.unshift({text:String(body.note).trim(),at:new Date().toISOString()});
  }
  const after=JSON.stringify({status:current.status,priority:current.priority,manager:current.manager,deal_value:current.deal_value,next_contact:current.next_contact});
  if(before!==after){
    current.history=current.history||[];
    current.history.unshift({at:new Date().toISOString(),event:"Обновлены данные заявки"});
  }
  current.updated_at=new Date().toISOString();
  await saveLeadMeta(id,current);
  return json(200,{ok:true,crm:current});
};