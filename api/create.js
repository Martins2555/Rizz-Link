const crypto = require("crypto");
const { sel, ins } = require("./_db");
const A = "abcdefghijkmnpqrstuvwxyz23456789";
const rnd = (n) => Array.from(crypto.randomBytes(n), (b) => A[b % A.length]).join("");
const str = (v, n) => typeof v === "string" && v.length > 0 && v.length <= n;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const c = req.body || {};
  let chat = /^\d{5,15}$/.test(String(c.t)) ? String(c.t) : null;
  if (!chat && /^[a-z0-9]{8,24}$/.test(String(c.ct))) {
    const r = await sel("connects", `token=eq.${c.ct}&select=chat`);
    if (r[0]) chat = r[0].chat;
  }
  const ok = chat && str(c.n, 60) && str(c.f, 60) && /^#[0-9a-fA-F]{6}$/.test(c.c) &&
    Array.isArray(c.s) && c.s.length > 0 && c.s.length <= 20 &&
    c.s.every((x) => x && str(x.q, 600) && Array.isArray(x.o) && x.o.length <= 8 && x.o.every((o) => str(o, 60)));
  if (!ok) return res.status(400).json({ error: "bad" });
  const config = {
    n: c.n, f: c.f, t: chat, c: c.c,
    m: ["auto", "light", "dark"].includes(c.m) ? c.m : "auto",
    s: c.s.map((x) => ({
      q: x.q, o: x.o, d: !!x.d,
      g: (Array.isArray(x.g) ? x.g : []).slice(0, x.o.length).map((v) => (Number.isInteger(v) && v > 0 && v <= 20 ? v : 0)),
    })),
  };
  const key = rnd(16);
  for (let i = 0; i < 3; i++) {
    const id = rnd(7);
    const r = await ins("links", { id, config, owner: key });
    if (r.ok) return res.status(200).json({ id, key });
    if (r.status !== 409) break;
  }
  res.status(500).json({ error: "db" });
};
