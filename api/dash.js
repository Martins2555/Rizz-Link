const { sel } = require("./_db");

module.exports = async (req, res) => {
  const key = String(req.query.key || "");
  if (!/^[a-z0-9]{10,30}$/.test(key)) return res.status(400).end();
  const r = await sel("links", `owner=eq.${key}&select=id,config`);
  if (!r[0]) return res.status(404).end();
  const ev = await sel("events", `link=eq.${r[0].id}&select=kind,q,a,n,created_at&order=created_at.asc&limit=200`);
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ id: r[0].id, n: r[0].config.n, events: ev.map((e) => ({ kind: e.kind, q: e.q, a: e.a, n: e.n, at: e.created_at })) });
};
