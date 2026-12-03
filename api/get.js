const { sel } = require("./_db");

module.exports = async (req, res) => {
  const id = String(req.query.id || "");
  if (!/^[A-Za-z0-9]{4,20}$/.test(id)) return res.status(400).end();
  const r = await sel("links", `id=eq.${id}&select=config`);
  if (!r[0]) return res.status(404).end();
  const { t, ...pub } = r[0].config; // the Telegram chat never leaves the server
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(pub);
};
