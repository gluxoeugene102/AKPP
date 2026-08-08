const crypto = require("crypto");

const COOKIE = "akpp_admin";

function b64url(input){return Buffer.from(input).toString("base64url")}
function sign(payload){
  const secret=process.env.ADMIN_SECRET;
  if(!secret) throw new Error("ADMIN_SECRET is not configured");
  const body=b64url(JSON.stringify(payload));
  const sig=crypto.createHmac("sha256",secret).update(body).digest("base64url");
  return `${body}.${sig}`;
}
function verify(token){
  try{
    const secret=process.env.ADMIN_SECRET;if(!secret||!token)return null;
    const [body,sig]=token.split(".");
    const expected=crypto.createHmac("sha256",secret).update(body).digest("base64url");
    if(!sig||sig.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return null;
    const p=JSON.parse(Buffer.from(body,"base64url").toString("utf8"));
    return p.exp&&Date.now()<p.exp?p:null;
  }catch{return null}
}
function cookieFrom(headers={}){
  const raw=headers.cookie||headers.Cookie||"";
  const part=raw.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="));
  return part?part.slice(COOKIE.length+1):"";
}
function authUser(event){return verify(cookieFrom(event.headers||{}))}
function isAuth(event){return !!authUser(event)}
function allow(event,roles=[]){
  const u=authUser(event);return !!u&&(!roles.length||roles.includes(u.role));
}
function json(statusCode,body,extra={}){
  return {statusCode,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...extra},body:JSON.stringify(body)};
}
module.exports={COOKIE,sign,verify,authUser,isAuth,allow,json};
