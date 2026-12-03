// Tiny Supabase helper (REST API, no packages). Env: SUPABASE_URL, SUPABASE_SERVICE_KEY.
const base = (t) => process.env.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/" + t;
const hdr = () => {
  const k = process.env.SUPABASE_SERVICE_KEY;
  const h = { apikey: k, "Content-Type": "application/json" };
  if (k.startsWith("eyJ")) h.Authorization = "Bearer " + k;
  return h;
};
exports.sel = async (t, q) => {
  const r = await fetch(`${base(t)}?${q}`, { headers: hdr() });
  return r.ok ? r.json() : [];
};
exports.ins = (t, row, extra = "") =>
  fetch(base(t), { method: "POST", headers: { ...hdr(), Prefer: "return=minimal" + extra }, body: JSON.stringify(row) });
