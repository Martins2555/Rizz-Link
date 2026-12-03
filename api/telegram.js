// Telegram webhook: links a chat to a sender when they press Start from the "Connect Telegram" button.
// Env: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET.
const { ins } = require("./_db");
const send = (chat, text) =>
  fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });

module.exports = async (req, res) => {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secret || req.headers["x-telegram-bot-api-secret-token"] !== secret) return res.status(401).end();
  const m = (req.body || {}).message;
  if (m && m.chat && typeof m.text === "string") {
    const t = m.text.match(/^\/start\s+([a-z0-9]{8,24})$/);
    if (t) {
      await ins("connects", { token: t[1], chat: String(m.chat.id) }, ",resolution=merge-duplicates");
      await send(m.chat.id, "Connected ✅ You’ll get your Riz link answers here. Go back to the site and make your link.");
    } else if (m.text.startsWith("/start")) {
      await send(m.chat.id, "Hi! Open the Riz link site and tap Connect Telegram to link this chat.");
    }
  }
  res.status(200).json({ ok: true });
};
