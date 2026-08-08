const {productsStore}=require("./_db");
const seed=require("../../data/products.json");

exports.handler=async()=>{
  try{
    const store=productsStore();
    const saved=await store.get("catalog",{type:"json",consistency:"strong"});
    return {statusCode:200,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"},body:JSON.stringify({products:saved||seed})};
  }catch(e){
    return {statusCode:200,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"},body:JSON.stringify({products:seed})};
  }
};