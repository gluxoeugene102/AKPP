const {COOKIE,json}=require("./_admin");
exports.handler=async()=>json(200,{ok:true},{"Set-Cookie":`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`});