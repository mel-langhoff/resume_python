# Mel Langhoff — Résumé page

A drop-in React/Vite page for the vending-machine portfolio. This is not a new
project. There are no backend changes and no new npm packages.

## 1. Copy the files (Windows Git Bash)

Download the ZIP into your Downloads folder, then open Git Bash:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Resume.zip -d .
```

If the archive has a different downloaded filename, adjust the command.
The archive contains only new résumé-specific files, this guide and a
verification report. The PDF is the original Rails site's PDF; if you already
have a newer file at the same path, back it up before using the unzip command
or only extract the src files and retain your newer PDF.

## 2. Connect the route

Open `src/App.jsx` in VS Code and add this import with the other page imports:

```jsx
import Resume from './pages/Resume'
```

Replace only the existing placeholder route for /resume:

```jsx
<Route
  path="/resume"
  element={<Resume />}
/>
```

Keep HashRouter, your other routes, the About page and the vending machine
exactly as they are. Your resume bottle already links to /resume. No changes to
VendingMachine.jsx or App.css are required for this page.

## 3. Run and verify

```bash
npm run dev
```

Click the résumé bottle, or navigate to the local URL displayed by Vite followed
by `/#/resume` (usually http://localhost:5173/#/resume).

- Click Download résumé. The paper feeds out and the original PDF downloads.
- Direct PDF download works without the animation.
- Expand/collapse jobs; all jobs start expanded for quick recruiter access.
- Use B0–B4 to jump to each section without changing the HashRouter route.
- Search for Python, SAP or Agile. Try the In development filter.
- Resize the browser and check the responsive layout.
- The footer's Print web résumé button prints a plain-text-friendly version
  including all work experience and all skill categories, even if filtered.
- Build the project before deploying:

```bash
npm run build
```

Vercel continues to deploy the existing Vite frontend. Do not add Flask, app.py,
or a Python API for this page.

## Files

- `src/pages/Resume.jsx` — page, navigation, dispenser, timeline, search and print
- `src/styles/Resume.css` — route-specific theme, mobile layout, print layout
- `src/data/resume.js` — all résumé content, extracted from original Rails source
- `src/assets/resume/bottle.webp` — original green bottle, isolated from the
  machine's assets so its inventory is not changed
- `public/Melissa_Langhoff_Resume.pdf` — existing downloadable PDF

Edit résumé wording, dates and skills in resume.js. Replace the public PDF
when you update your printable résumé; the website and PDF are independent.
The supplied PDF still describes the earlier Rails portfolio in its projects
section. That wording was intentionally not changed in the PDF. The web
résumé preserves the original source's employment dates, metrics and learning
categories verbatim (with whitespace normalized).

## Commit when happy

```bash
git status
git add src/pages/Resume.jsx src/styles/Resume.css src/data/resume.js src/assets/resume/bottle.webp public/Melissa_Langhoff_Resume.pdf src/App.jsx
git commit -m "Build interactive soda-themed resume page"
git push
```
