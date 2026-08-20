import { Router } from 'express';

const router = Router();

// GET /api/library - full library
router.get('/', (req, res) => {
  try {
    res.json(req.library);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch library' });
  }
});

// GET /api/library/anime - all anime
router.get('/anime', (req, res) => {
  try {
    res.json(req.library.anime || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch anime list' });
  }
});

// GET /api/library/anime/:id - single anime by id
router.get('/anime/:id', (req, res) => {
  try {
    const anime = (req.library.anime || []).find(a => a.id === req.params.id);
    if (!anime) return res.status(404).json({ error: 'Anime not found' });
    res.json(anime);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch anime' });
  }
});

// GET /api/library/anime/:id/season/:seasonNum - episodes for a season
router.get('/anime/:id/season/:seasonNum', (req, res) => {
  try {
    const anime = (req.library.anime || []).find(a => a.id === req.params.id);
    if (!anime) return res.status(404).json({ error: 'Anime not found' });
    const season = (anime.seasons || []).find(s => s.seasonNumber === parseInt(req.params.seasonNum));
    if (!season) return res.status(404).json({ error: 'Season not found' });
    res.json(season);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch season' });
  }
});

// GET /api/library/trending
router.get('/trending', (req, res) => {
  try {
    const trending = (req.library.anime || []).filter(a => a.trending);
    res.json(trending);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch trending' });
  }
});

// GET /api/library/popular
router.get('/popular', (req, res) => {
  try {
    const popular = [...(req.library.anime || [])].sort((a, b) => b.popularity - a.popularity);
    res.json(popular);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch popular' });
  }
});

// GET /api/library/genres - all unique genres
router.get('/genres', (req, res) => {
  try {
    const genreMap = {};
    (req.library.anime || []).forEach(a => {
      (a.genres || []).forEach(g => {
        if (!genreMap[g]) genreMap[g] = [];
        genreMap[g].push(a);
      });
    });
    res.json(genreMap);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch genres' });
  }
});

// GET /api/library/genre/:genre - anime by genre
router.get('/genre/:genre', (req, res) => {
  try {
    const genre = decodeURIComponent(req.params.genre);
    const results = (req.library.anime || []).filter(a =>
      (a.genres || []).some(g => g.toLowerCase() === genre.toLowerCase())
    );
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch genre' });
  }
});

// GET /api/library/search?q= query
router.get('/search', (req, res) => {
  try {
    const q = (req.query.q || '').toLowerCase().trim();
    if (!q) return res.json([]);
    const results = (req.library.anime || []).filter(a =>
      a.title.toLowerCase().includes(q) ||
      (a.titleHindi || '').includes(q) ||
      (a.genres || []).some(g => g.toLowerCase().includes(q))
    );
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Failed to search' });
  }
});

// GET /api/library/schedule
router.get('/schedule', (req, res) => {
  try {
    res.json(req.library.schedule || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
});

export default router;
