const crypto=require("crypto");
const {COOKIE,sign,json}=require("./_admin");

function safeEq(a,b){a=Buffer.from(String(a));b=Buffer.from(String(b));return a.length===b.length&&crypto.timingSafeEqual(a,b)}
function users(){
  try{
    const x=JSON.parse(process.env.ADMIN_USERS||"[]");
    if(Array.isArray(x)&&x.length)return x;
  }catch{}
  if(process.env.ADMIN_PASSWORD)return [{username:"admin",password:process.env.ADMIN_PASSWORD,role:"owner",name:"Владелец"}];
  return [];
}
exports.handler=async(event)=>{
  if(event.httpMethod!=="POST")return json(405,{error:"Method not allowed"});
  let b={};try{b=JSON.parse(event.body||"{}")}catch{}
  const username=String(b.username||"admin"), password=String(b.password||"");
  const u=users().find(x=>String(x.username)===username);
  if(!u||!safeEq(password,u.password||""))return json(401,{error:"Invalid credentials"});
  const payload={username:u.username,name:u.name||u.username,role:u.role||"manager",exp:Date.now()+8*60*60*1000};
  const token=sign(payload);
  return json(200,{ok:true,user:{username:payload.username,name:payload.name,role:payload.role}},{"Set-Cookie":`${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800`});
};