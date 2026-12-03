const crypto = require("crypto");
const { insert } = require("./_db");
const A = "abcdefghijkmnpqrstuvwxyz23456789";
const mk = () => Array.from(crypto.randomBytes(7), (b) => A[b % A.length]).join("");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const c = req.body || {};
  const ok =
    typeof c.n === "string" && c.n.length <= 60 &&
    typeof c.f === "string" && c.f.length <= 60 &&
    /^\d{5,15}$/.test(String(c.t)) &&
    /^#[0-9a-fA-F]{6}$/.test(c.c) &&
    Array.isArray(c.s) && c.s.length > 0 && c.s.length <= 20 &&
    c.s.every((x) => x && typeof x.q === "string" && x.q.length <= 600 && Array.isArray(x.o) && x.o.length <= 8 &&
      x.o.every((o) => typeof o === "string" && o.length <= 60));
  if (!ok) return res.status(400).json({ error: "bad" });
  const config = { n: c.n, f: c.f, t: String(c.t), c: c.c, s: c.s.map((x) => ({ q: x.q, o: x.o, d: !!x.d })) };
  for (let i = 0; i < 3; i++) {
    const id = mk();
    const r = await insert(id, config);
    if (r.ok) return res.status(200).json({ id });
    if (r.status !== 409) break;
  }
  res.status(500).json({ error: "db" });
};
