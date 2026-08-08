const {allow,json}=require("./_admin");
const {metaStore}=require("./_db");
exports.handler=async(event)=>{
 if(!allow(event,["owner","accountant","manager"]))return json(401,{error:"Unauthorized"});
 const store=metaStore();
 if(event.httpMethod==="GET"){return json(200,{settings:(await store.get("settings/company",{type:"json",consistency:"strong"}))||{name:"АКПП Центр",legal_name:"",inn:"",kpp:"",ogrn:"",bank:"",bik:"",account:"",corr_account:"",address:"",phone:"",email:"",warranty_text:"Гарантия действует при соблюдении условий установки и эксплуатации."}})}
 if(event.httpMethod==="POST"){
   if(!allow(event,["owner","accountant"]))return json(403,{error:"Недостаточно прав"});
   let b={};try{b=JSON.parse(event.body||"{}")}catch{};await store.setJSON("settings/company",b);return json(200,{ok:true,settings:b});
 }
 return json(405,{error:"Method not allowed"});
};