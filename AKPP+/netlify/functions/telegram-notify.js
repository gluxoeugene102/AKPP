const {json}=require("./_admin");

exports.handler=async(event)=>{
  if(event.httpMethod!=="POST") return json(405,{error:"Method not allowed"});
  const token=process.env.TELEGRAM_BOT_TOKEN;
  const chat=process.env.TELEGRAM_CHAT_ID;
  if(!token||!chat) return json(200,{ok:false,skipped:true});

  let b={}; try{b=JSON.parse(event.body||"{}")}catch{}
  const clean=v=>String(v||"").slice(0,500);
  const lines=[
    "🚗 Новая заявка — АКПП Центр",
    "",
    `📞 Телефон: ${clean(b.phone)||"—"}`,
    `🔎 VIN: ${clean(b.vin)||"—"}`,
    `🚘 Авто: ${[b.brand,b.modelYear||b.model].filter(Boolean).map(clean).join(" · ")||"—"}`,
    `⚙️ Запрос: ${clean(b.part)||"—"}`,
    b.selected_product ? `📦 Выбрано: ${clean(b.selected_product)}` : "",
    b.selected_product_oem ? `OEM: ${clean(b.selected_product_oem)}` : "",
    b.selected_product_sku ? `Артикул: ${clean(b.selected_product_sku)}` : "",
    b.comment ? `💬 ${clean(b.comment)}` : ""
  ].filter(Boolean).join("\n");

  try{
    const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:chat,text:lines})
    });
    if(!r.ok) return json(502,{error:"Telegram error"});
    return json(200,{ok:true});
  }catch(e){return json(500,{error:e.message||"Telegram failed"})}
};