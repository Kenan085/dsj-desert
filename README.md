# Mixy Alliance — Desert Storm Command Hub
## Pre-built Vite Project (Netlify Ready)

This project replaces the old single-file Babel approach with a proper Vite build.
The result: **no runtime transpilation**, instant load, and a much smaller page.

---

## What changed

| Before | After |
|--------|-------|
| Babel runs in the browser on every page load | JSX is compiled once at build time |
| ~1 MB babel-standalone downloaded every visit | Babel removed entirely from production |
| All JS in one `<script type="text/babel">` | Proper modules: App, Firebase, data, utils |
| UMD React/ReactDOM from CDN | Bundled via Vite, tree-shaken |
| Firebase compat SDK (heavier) | Firebase modular SDK (lighter) |

---

## Deploy to Netlify in 3 steps

### Step 1 — Install dependencies (one time)
```bash
npm install
```
Requires Node.js 18+. If you don't have it: https://nodejs.org

### Step 2 — Build
```bash
npm run build
```
This produces a `dist/` folder with plain HTML + JS + CSS — no Babel, no JSX.

### Step 3 — Deploy to Netlify

**Option A — Drag & drop (easiest)**
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag your `dist/` folder onto the page
4. Done ✓

**Option B — Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Option C — Git-connected auto-deploy**
1. Push this project folder to GitHub/GitLab
2. In Netlify: New site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Every push auto-deploys ✓

---

## Local development
```bash
npm run dev
```
Opens at http://localhost:5173 with hot reload.

---

## Project structure
```
mixy-hub/
├── index.html          # Entry point (no Babel!)
├── vite.config.js      # Vite config with code splitting
├── netlify.toml        # Netlify build settings
├── package.json
└── src/
    ├── main.jsx        # React root mount
    ├── App.jsx         # All UI components
    ├── firebase.js     # Firestore (modular SDK)
    ├── data.js         # Constants + all 4-language i18n
    ├── utils.js        # Helpers (rankTeam, fmtPower, etc.)
    └── styles.js       # CSS string (same styles as before)
```

---

## Firebase config
Your credentials are already in `src/firebase.js`. No changes needed.
If you ever rotate your keys, update that file and redeploy.
