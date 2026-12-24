# Mel Langhoff — Projects

A drop-in orange-soda project catalog for the existing React/Vite portfolio.
No new npm packages, Python backend, or changes to your vending machine,
About page, Résumé page, or other routes.

## Install in Windows Git Bash

Download the ZIP into Downloads. In Git Bash:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Projects.zip -d .
```

Open src/App.jsx, add the import alongside the other page imports:

```jsx
import Projects from './pages/Projects'
```

Replace only the existing /projects route with:

```jsx
<Route path="/projects" element={<Projects />} />
```

Keep the HashRouter and every other route. Your Projects bottle already points
to /projects. Leave VendingMachine.jsx alone.

```bash
npm run dev
```

Click the Projects bottle, or open http://localhost:5173/#/projects (use the
port that Vite displays). Select C1–C8, or click All details to see a full
catalog. Try a category, then search by title, stack, project description
or slot code. All external links open in a new tab.

## Update content

- src/data/projects.js holds the eight projects, descriptions, categories,
  technology tags, headings, statuses and link destinations.
- src/pages/Projects.jsx contains the page, selector, filters, search and
  keyboard-accessible controls.
- src/styles/Projects.css contains the page-specific theme and responsive layout.
- src/assets/projects/bottle.webp is your original orange bottle artwork. It is
  separate from the vending machine's bottle inventory.

Content decisions:
- All eight projects and your introduction are preserved from the supplied page.
- Understudy points to your standalone site and Fourth Wall demo instead of
  an unavailable internal /understudy route. The external site and demo URLs
  were taken from your earlier instructions; their live status is unverified.
- The personal portfolio now describes the React/Vite project and retains a
  clearly labelled link to the original Rails repository. Replace or supplement
  that link with the new repository once its URL is confirmed.
- The recovery platform retains its private status and has no public link;
  its description and stack reflect the Python/Jinja2 migration. Rails-only
  technology tags on your other existing Rails projects are retained.
- Inside Wants Out remains in development; no publication or source code link
  was invented.

## Deploy

```bash
npm run build
git status
git add src/pages/Projects.jsx src/data/projects.js src/styles/Projects.css src/assets/projects/bottle.webp src/App.jsx
git commit -m "Add interactive soda-themed projects catalog"
git push
```

Vercel continues to deploy the existing React frontend.
