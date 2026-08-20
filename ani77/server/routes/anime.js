import { Router } from 'express';

const router = Router();

const ANILIST_API = 'https://graphql.anilist.co';
const JIKAN_API = 'https://api.jikan.moe/v4';

// POST /api/anime/anilist - GraphQL query proxy
router.post('/anilist', async (req, res) => {
  try {
    const { query, variables } = req.body;
    if (!query) return res.status(400).json({ error: 'GraphQL query required' });

    const resp = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ query, variables })
    });

    if (!resp.ok) {
      const errBody = await resp.text();
      return res.status(resp.status).json({ error: 'Anilist API error', details: errBody });
    }

    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to reach Anilist API', message: err.message });
  }
});

// GET /api/anime/jikan/* - proxy to Jikan v4
router.get('/jikan/*', async (req, res) => {
  try {
    const path = req.params[0];
    const queryString = new URLSearchParams(req.query).toString();
    const url = `${JIKAN_API}/${path}${queryString ? '?' + queryString : ''}`;

    const resp = await fetch(url);
    if (!resp.ok) {
      const errBody = await resp.text();
      return res.status(resp.status).json({ error: 'Jikan API error', details: errBody });
    }

    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to reach Jikan API', message: err.message });
  }
});

// GET /api/anime/trending - combined trending from Jikan
router.get('/trending', async (req, res) => {
  try {
    const resp = await fetch(`${JIKAN_API}/top/anime?filter=airing&limit=10`);
    if (!resp.ok) throw new Error('Jikan API error');
    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch trending', message: err.message });
  }
});

// GET /api/anime/season/:year/:season - seasonal anime from Jikan
router.get('/season/:year/:season', async (req, res) => {
  try {
    const { year, season } = req.params;
    const resp = await fetch(`${JIKAN_API}/seasons/${year}/${season}?limit=20`);
    if (!resp.ok) throw new Error('Jikan API error');
    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch seasonal anime', message: err.message });
  }
});

export default router;
