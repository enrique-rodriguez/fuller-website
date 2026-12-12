import { Router } from 'express';

// GET /api/photos/:album -> { photos: [{ id, name, src, full }] }
// Lists the images in a PUBLIC ("anyone with the link") Google Drive folder.
// Needs GOOGLE_API_KEY plus a folder id per album (DRIVE_FOLDER_REUSE, DRIVE_FOLDER_PROJECTS).
// With nothing configured it returns an empty list and the site shows its built-in photos.
const router = Router();
const FOLDERS = { reuse: process.env.DRIVE_FOLDER_REUSE, projects: process.env.DRIVE_FOLDER_PROJECTS };
const TTL = 10 * 60 * 1000;
const cache = new Map();

router.get('/:album', async (req, res) => {
  const folder = FOLDERS[req.params.album];
  const key = process.env.GOOGLE_API_KEY;
  if (!folder || !key) return res.json({ photos: [], configured: false });

  const hit = cache.get(folder);
  if (hit && Date.now() - hit.at < TTL) return res.json({ photos: hit.photos, configured: true });

  try {
    const q = encodeURIComponent(`'${folder}' in parents and mimeType contains 'image/' and trashed = false`);
    const url = `https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=createdTime desc&pageSize=60&fields=files(id,name)&key=${key}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Drive responded ${r.status}`);
    const { files = [] } = await r.json();
    const photos = files.map((f) => ({
      id: f.id,
      name: f.name.replace(/\.[^.]+$/, ''),
      src: `https://drive.google.com/thumbnail?id=${f.id}&sz=w900`,
      full: `https://drive.google.com/thumbnail?id=${f.id}&sz=w1800`,
    }));
    cache.set(folder, { at: Date.now(), photos });
    res.set('Cache-Control', 'public, max-age=300').json({ photos, configured: true });
  } catch (err) {
    console.warn('Drive photo fetch failed:', err.message);
    res.json({ photos: hit?.photos || [], configured: true });
  }
});

export default router;
