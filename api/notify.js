const { sel, ins } = require("./_db");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const b = req.body || {};
  const { id, type } = b;
  const q = String(b.q || "").slice(0, 300), a = String(b.a || "").slice(0, 300);
  const n = Number.isInteger(b.n) && b.n >= 0 && b.n < 100000 ? b.n : 0;
  if (!/^[A-Za-z0-9]{4,20}$/.test(String(id)) || !["open", "answer", "done"].includes(type)) return res.status(400).json({ ok: false });
  const r = await sel("links", `id=eq.${id}&select=config`);
  const c = r[0] && r[0].config;
  if (!c) return res.status(404).json({ ok: false });
  await ins("events", { link: id, kind: type, q: q || null, a: a || null, n });
  const tries = n ? `\n😂 ${n} No attempt${n === 1 ? "" : "s"}` : "";
  const text =
    type === "open" ? `👀 ${c.n} opened your Riz link.`
    : type === "answer" ? `💬 ${c.n} answered:\n${q}\n→ ${a}${b.d ? tries : ""}`
    : `✅ ${c.n} finished your Riz link.${tries}`;
  const t = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: c.t, text }),
  });
  res.status(t.ok ? 200 : 502).json({ ok: t.ok });
};
