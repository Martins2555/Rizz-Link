const { sel } = require("./_db");

module.exports = async (req, res) => {
  const t = String(req.query.token || "");
  if (!/^[a-z0-9]{8,24}$/.test(t)) return res.status(400).end();
  const r = await sel("connects", `token=eq.${t}&select=token`);
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ connected: !!r[0] });
};
