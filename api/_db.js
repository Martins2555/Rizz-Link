// Tiny Supabase helper (REST API, no packages). Env: SUPABASE_URL, SUPABASE_SERVICE_KEY.
const base = () => process.env.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/links";
const hdr = () => {
  const k = process.env.SUPABASE_SERVICE_KEY;
  const h = { apikey: k, "Content-Type": "application/json" };
  if (k.startsWith("eyJ")) h.Authorization = "Bearer " + k;
  return h;
};
exports.insert = (id, config) =>
  fetch(base(), { method: "POST", headers: { ...hdr(), Prefer: "return=minimal" }, body: JSON.stringify({ id, config }) });
exports.find = async (id) => {
  const r = await fetch(`${base()}?id=eq.${encodeURIComponent(id)}&select=config`, { headers: hdr() });
  if (!r.ok) return null;
  const a = await r.json();
  return a[0] ? a[0].config : null;
};
