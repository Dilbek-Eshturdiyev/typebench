# TypeBench — Precision Typing Studio

![TypeBench](https://img.shields.io/badge/TypeBench-v3.0-191816?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-UZ%20%7C%20RU%20%7C%20EN-c2410c?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS%20%7C%20Supabase-1d4ed8?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-1b5e34?style=flat-square)

A calm, distraction-free, solid-color typing studio built with **zero frontend frameworks** (pure HTML, CSS, JavaScript) and backed by **Supabase** + **Google OAuth** (with a zero-dependency Node.js fallback server).

**Live Demo:** https://typebench-studio.netlify.app

---

## Screenshots

### Home & BenchBot Mascot
![TypeBench Home](screenshots/home.png)

### Practice Studio
![TypeBench Practice](screenshots/practice.png)

---

## Key Features

- **Full 3-Language UI & Word Banks (`UZ`, `RU`, `EN`)** — switch the entire interface and typing prompts instantly from the hover-reveal sidebar.
- **4 Typing Modes + Custom Text (`+`)** — Text, Words, Long Words, Short Words, or paste your own custom passage.
- **5-Tier Missions (`Easy`, `Mid`, `Hard`, `Extreme`, `Hell`)** — earn SVG sticker badges and pin active missions above the typing stage.
- **Live Leaderboard & Head-to-Head Challenge** — Daily, Weekly, and Monthly rankings synced with Supabase, plus a **Challenge** button to race against any player's WPM.
- **Free / Pro / Max Tiers** — Free basic metrics, Pro deep analytics (Raw WPM, consistency, weak-key tips), and Max exclusive **10-Finger QWERTY Trainer** with interactive Left/Right hand SVG guides.
- **Smooth Light / Dark Themes** — animated logo transition and error sound feedback (Web Audio API).

---

## Run Locally

### Static (no build step)
Open `index.html` in any modern browser.

### With Node.js Backend
```bash
npm start
# Runs at http://localhost:3001
```

---

## License

MIT © [Dilbek Eshturdiyev](https://github.com/Dilbek-Eshturdiyev)
