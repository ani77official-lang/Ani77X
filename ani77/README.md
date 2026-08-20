# Ani77 — Stream Hindi Dub Anime Free

A full-stack anime streaming website built with React + Vite + Tailwind CSS (frontend) and Node.js + Express (backend).

## Features

- **Premium UI** matching the Ani77 logo (electric blue + amber gold theme)
- **Fully responsive** — Mobile, Desktop, Tablet, Laptop, Large Monitors
- **Animations & transitions** throughout
- **Shimmer/skeleton loading** for all images and content
- **Cookie-based storage** for watchlist, favorites, continue watching, and settings
- **Dark mode** toggle
- **Hero banner** with auto-slide every 7 seconds + manual controls
- **Horizontal scrollable rows** — Trending, Popular, Continue Watching, Genre sections
- **Video player** supporting Vimeo, YouTube, and Google Drive embeds
- **Search** by title or genre
- **Schedule page** for upcoming releases
- **Settings page** with cookie toggle, dark mode, and data clearing
- **Anilist & Jikan API** integration via backend proxy
- **SVG icons** (react-icons) — no emojis
- **Google Fonts** — Poppins, Inter, Orbitron

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Backend | Node.js, Express 4 |
| APIs | Anilist (GraphQL), Jikan v4 (MyAnimeList) |
| Storage | Browser cookies |
| Deploy | Render |

## Project Structure

```
ani77/
├── package.json              # Root monorepo scripts
├── server/
│   ├── package.json
│   ├── index.js              # Express server entry
│   ├── Library.json          # Anime data (episodes, schedule, etc.)
│   └── routes/
│       ├── library.js        # Library API endpoints
│       └── anime.js          # Anilist/Jikan API proxy
├── client/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   ├── public/
│   │   └── logo.svg          # Ani77 logo SVG
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── context/
│       │   └── SettingsContext.jsx   # Cookies, dark mode, watchlist, favorites
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── HeroBanner.jsx
│       │   ├── AnimeCard.jsx
│       │   ├── AnimeRow.jsx
│       │   ├── ContinueWatchingRow.jsx
│       │   ├── VideoPlayer.jsx
│       │   ├── Skeleton.jsx
│       │   └── ScrollToTop.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Watch.jsx
│       │   ├── Schedule.jsx
│       │   ├── Watchlist.jsx
│       │   ├── Favorites.jsx
│       │   ├── Settings.jsx
│       │   ├── Search.jsx
│       │   └── NotFound.jsx
│       └── utils/
│           └── api.js
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd ani77

# Install all dependencies (root + server + client)
npm run install:all
```

Or install manually:
```bash
npm install                    # root deps
cd server && npm install       # server deps
cd ../client && npm install    # client deps
```

### Development

```bash
# Run both server and client concurrently
npm run dev

# Or run separately:
npm run dev:server             # Express on :5000
npm run dev:client             # Vite on :5173
```

The client proxies `/api` requests to the server at `localhost:5000`.

### Build

```bash
npm run build                  # Builds client to client/dist/
```

### Production

```bash
npm start                      # Starts Express server
```

In production, Express serves the built React app from `client/dist/`.

## Deployment on Render

### Option 1: Single Web Service (Recommended)

1. Push this repo to GitHub
2. On Render, create a new **Web Service**
3. Settings:
   - **Build Command:** `cd client && npm install && npm run build && cd ../server && npm install`
   - **Start Command:** `cd server && npm start`
   - **Environment Variables:** 
     - `NODE_ENV=production`
     - `PORT=10000` (Render assigns this)
4. Deploy

### Option 2: Static Site + API

- Deploy `client/` as a Static Site (build: `npm run build`, publish dir: `dist`)
- Deploy `server/` as a Web Service
- Update `client/src/utils/api.js` with the server URL

## API Endpoints

### Library API
| Endpoint | Description |
|----------|-------------|
| `GET /api/library` | Full library |
| `GET /api/library/anime` | All anime |
| `GET /api/library/anime/:id` | Single anime |
| `GET /api/library/anime/:id/season/:num` | Season episodes |
| `GET /api/library/trending` | Trending anime |
| `GET /api/library/popular` | Popular anime |
| `GET /api/library/genres` | Anime grouped by genre |
| `GET /api/library/genre/:genre` | Anime by genre |
| `GET /api/library/search?q=` | Search anime |
| `GET /api/library/schedule` | Upcoming schedule |

### External API Proxy
| Endpoint | Description |
|----------|-------------|
| `POST /api/anime/anilist` | Anilist GraphQL proxy |
| `GET /api/anime/jikan/*` | Jikan v4 proxy |
| `GET /api/anime/trending` | Trending from Jikan |
| `GET /api/anime/season/:year/:season` | Seasonal anime |

## Adding Anime

Edit `server/Library.json` to add new anime, episodes, or schedule entries. Follow the existing structure.

### Episode types:
- `vimeo` — Vimeo video (needs `videoId`)
- `youtube` — YouTube video (needs `videoId`)
- `gdrive` — Google Drive video (needs `videoId`)

## Customization

- **Colors:** Edit `client/tailwind.config.js` → `brand` (blue) and `accent` (gold)
- **Fonts:** Edit `client/index.html` Google Fonts link
- **Logo:** Replace `client/public/logo.svg`

## License

For educational use. Anime data and video links belong to their respective owners.
