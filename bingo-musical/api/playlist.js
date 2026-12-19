const { sp } = require("./_spotify");
// GET /api/playlist?url=<enlace o id>  ->  [{id,name,artists}]  (hasta 200 canciones)
module.exports = async (req, res) => {
  const m = String(req.query.url || "").match(/playlist[/:]([A-Za-z0-9]{10,})/) || String(req.query.url || "").match(/^([A-Za-z0-9]{10,})$/);
  if (!m) return res.status(400).json({ error: "No reconozco ese enlace de playlist." });
  const out = [];
  try {
    for (let off = 0; off < 200; off += 50) {
      const { status, j } = await sp(`/playlists/${m[1]}/items?limit=50&offset=${off}`);
      if (status !== 200) return res.status(status).json({ error: status === 404 || status === 403
        ? "Spotify no dejó leer esa playlist. Revisa que sea pública." : (j.error?.message || "Error de Spotify") });
      for (const it of j.items || []) {
        const t = it.item || it.track;
        if (!t || t.is_local || t.type === "episode") continue;
        out.push({ id: t.id, name: t.name, artists: (t.artists || []).map(a => a.name).join(", ") });
      }
      if (!j.next) break;
    }
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
};
