const { find } = require("./_db");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const { id, text } = req.body || {};
  if (!/^[A-Za-z0-9]{4,20}$/.test(String(id)) || typeof text !== "string" || !text || text.length > 1500) {
    return res.status(400).json({ ok: false });
  }
  const c = await find(id);
  if (!c) return res.status(404).json({ ok: false });
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: c.t, text }),
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
};
