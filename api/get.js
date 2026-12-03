const { find } = require("./_db");

module.exports = async (req, res) => {
  const id = String(req.query.id || "");
  if (!/^[A-Za-z0-9]{4,20}$/.test(id)) return res.status(400).end();
  const c = await find(id);
  if (!c) return res.status(404).end();
  const { t, ...pub } = c; // the Telegram ID never leaves the server
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(pub);
};
