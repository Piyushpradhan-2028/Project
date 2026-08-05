# Piyush Pradhan — Brutalist Project Showcase

A two-page portfolio: a public, brutalist-styled project showcase, and a
password-protected owner dashboard to manage what's shown there. No photos
or illustrations anywhere — the design is pure type, flat color, and thick
black borders.

---

## Requirements

- **Node.js** 18 or newer (Node 20 LTS recommended)
- **npm** 9 or newer (ships with Node)

Check what you have installed:

```bash
node -v
npm -v
```

---

## 1. Install

From the project root:

```bash
cd anime-portfolio
npm install
```

This reads `package.json` and installs every dependency the project needs:
`react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`,
`tailwindcss`, `postcss`, `autoprefixer`, and `vite` as the build tool.

---

## 2. Set your dashboard password (optional but recommended)

```bash
cp .env.example .env
```

Then open `.env` and change:

```env
VITE_ADMIN_PASSWORD=choose-your-own-password
```

If you skip this step, the default password is `showcase123`.

---

## 3. Run it locally

```bash
npm run dev
```

Open `http://localhost:5173`:

- `/` — the public portfolio
- `/admin` — the owner dashboard (login with your password from step 2)

---

## 4. Build for production

```bash
npm run build
```

This outputs a static, deployable site into `dist/`. Preview that build
locally with:

```bash
npm run preview
```

---

## 5. Deploy

`dist/` is a plain static site, so any static host works:

- **Vercel** — `vercel`, or connect the repo in the Vercel dashboard. Set
  `VITE_ADMIN_PASSWORD` under Project Settings → Environment Variables.
- **Netlify** — drag-and-drop `dist/`, or connect the repo with build
  command `npm run build` and publish directory `dist`.
- **GitHub Pages** — build, then push `dist/`'s contents to a `gh-pages`
  branch (or use the `gh-pages` npm package).

---

## Project structure

```text
anime-portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── .env.example
└── src/
    ├── main.jsx / App.jsx / index.css
    ├── components/        # Navbar, Hero, ProjectCard, forms, etc.
    ├── pages/              # Home, AdminLogin, AdminDashboard, NotFound
    ├── services/           # storage.js, projectService.js, authService.js
    └── data/               # sampleProjects.js — seed data on first run
```

---

## Notes

- **Data storage:** projects are saved in the browser via `localStorage`
  (no database needed to run this). See the comments in
  `src/services/storage.js` for how to swap in a real backend later.
- **Adding your own projects:** log in at `/admin` and use Add/Edit/Delete —
  no code changes required. To replace the sample projects shown on first
  run, edit `src/data/sampleProjects.js`.
- **No images required:** the design uses no photos, illustrations, or
  character art. Project screenshots (an image URL per project) are
  optional and can be left blank.
