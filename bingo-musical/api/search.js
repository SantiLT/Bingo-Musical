const { sp } = require("./_spotify");
// GET /api/search?q=texto  ->  [{id,name,artists,img}]
module.exports = async (req, res) => {
  const q = String(req.query.q || "").slice(0, 80);
  if (q.length < 2) return res.json([]);
  try {
    const { status, j } = await sp("/search?type=track&limit=10&q=" + encodeURIComponent(q));
    if (status !== 200) return res.status(status).json({ error: j.error?.message || "Error de Spotify" });
    res.setHeader("Cache-Control", "s-maxage=300");
    res.json(j.tracks.items.map(t => ({
      id: t.id, name: t.name,
      artists: t.artists.map(a => a.name).join(", "),
      img: t.album.images?.[2]?.url || t.album.images?.[0]?.url || "",
    })));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
