const {isAuth,json}=require("./_admin");
const {getLeadMeta}=require("./_db");

exports.handler=async(event)=>{
  if(!isAuth(event)) return json(401,{error:"Unauthorized"});
  const token=process.env.NETLIFY_ACCESS_TOKEN;
  const site=process.env.SITE_ID || process.env.NETLIFY_SITE_ID;
  if(!token||!site) return json(500,{error:"NETLIFY_ACCESS_TOKEN / SITE_ID are not configured"});
  try{
    const r=await fetch(`https://api.netlify.com/api/v1/sites/${encodeURIComponent(site)}/submissions?per_page=100`,{
      headers:{Authorization:`Bearer ${token}`}
    });
    if(!r.ok) return json(r.status,{error:`Netlify API error ${r.status}`});
    const raw=await r.json();
    const submissions=await Promise.all(raw.map(async s=>({
      id:s.id,
      created_at:s.created_at,
      form_name:s.form_name || (s.form && s.form.name) || "",
      data:s.data || {},
      crm:await getLeadMeta(s.id)
    })));
    return json(200,{submissions});
  }catch(e){ return json(500,{error:e.message||"Failed to load submissions"}); }
};