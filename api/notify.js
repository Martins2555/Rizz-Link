module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const { chat, text } = req.body || {};
  if (!/^\d{5,15}$/.test(String(chat)) || typeof text !== "string" || !text || text.length > 1500) {
    return res.status(400).json({ ok: false });
  }
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
};
