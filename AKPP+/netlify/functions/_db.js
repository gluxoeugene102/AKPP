const { getStore } = require("@netlify/blobs");

function metaStore() {
  return getStore({ name: "akpp-crm", consistency: "strong" });
}
function productsStore() {
  return getStore({ name: "akpp-products", consistency: "strong" });
}
function ordersStore() {
  return getStore({ name: "akpp-orders", consistency: "strong" });
}
function financeStore() {
  return getStore({ name: "akpp-finance", consistency: "strong" });
}
function suppliersStore() {
  return getStore({ name: "akpp-suppliers", consistency: "strong" });
}
async function getLeadMeta(id) {
  return (await metaStore().get(`lead/${id}`, {type:"json", consistency:"strong"})) || {
    status:"new", priority:"normal", manager:"", deal_value:0, next_contact:"", notes:[], history:[]
  };
}
async function saveLeadMeta(id, meta) {
  await metaStore().setJSON(`lead/${id}`, meta);
  return meta;
}
module.exports={metaStore,productsStore,ordersStore,financeStore,suppliersStore,getLeadMeta,saveLeadMeta};