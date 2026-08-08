const {allow,json}=require("./_admin");
const {productsStore}=require("./_db");
const seed=require("../../data/products.json");

function normalize(p,i=0){
  const stocks=(p.stocks&&typeof p.stocks==="object")?p.stocks:{[p.warehouse||"Москва"]:{qty:Number(p.qty)||0,reserved:Number(p.reserved)||0}};
  for(const [k,v] of Object.entries(stocks)){
    stocks[k]={qty:Math.max(0,Number(v.qty)||0),reserved:Math.max(0,Number(v.reserved)||0)};
    if(stocks[k].reserved>stocks[k].qty)stocks[k].reserved=stocks[k].qty;
  }
  const qty=Object.values(stocks).reduce((a,x)=>a+x.qty,0), reserved=Object.values(stocks).reduce((a,x)=>a+x.reserved,0);
  return {...p,id:Number(p.id)||Date.now()+i,price:Number(p.price)||0,oldPrice:Number(p.oldPrice)||0,costPrice:Number(p.costPrice)||0,warranty:Number(p.warranty)||0,gears:Number(p.gears)||0,stocks,qty,reserved,stock:qty>0};
}
exports.handler=async(event)=>{
  if(!allow(event,["owner","manager","warehouse","accountant"]))return json(401,{error:"Unauthorized"});
  const store=productsStore();
  if(event.httpMethod==="GET"){const saved=await store.get("catalog",{type:"json",consistency:"strong"});return json(200,{products:(saved||seed).map(normalize)})}
  if(event.httpMethod==="POST"){
    if(!allow(event,["owner","warehouse"]))return json(403,{error:"Недостаточно прав"});
    let b={};try{b=JSON.parse(event.body||"{}")}catch{}
    if(!Array.isArray(b.products))return json(400,{error:"products must be array"});
    const products=b.products.map(normalize);await store.setJSON("catalog",products);return json(200,{ok:true,products});
  }
  return json(405,{error:"Method not allowed"});
};