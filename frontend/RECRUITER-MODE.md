# Recruiter mode

Drop-in update for the existing React/Vite portfolio, based on the previous
BrowserRouter and clean-URL SEO package. No npm dependencies or new images.

## Install in Windows Git Bash

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Recruiter-Mode.zip -d .
npm run dev
```

Visit the homepage and click Recruiter mode, or open /recruiter directly.
The shortcut is available while the vending machine loads. On mobile it has
its own row above the cabinet. The Recruiter Mode page does not mount the
vending machine and contains no dispense animation or vending audio.
Direct links: résumé, PDF download, projects, contact, About, Art, Understudy,
GitHub, LinkedIn and email. Return to machine switches to the original view.
The browser back button returns from a linked portfolio page to the shortcut
menu. The résumé PDF filename matches the latest resume update.

The archive changes only App.jsx, src/data/seo.mjs and scripts/seo-plugin.mjs
and adds RecruiterMode.jsx and RecruiterMode.css. The earlier vending
component, sound toggle, loader, all portfolio pages, and their CSS remain
untouched. If App.jsx or SEO has been edited since the prior SEO package,
back it up or merge the added route, wrapper, and metadata entry manually.

Run npm run build before deploying. The existing SEO plugin generates a
recruiter.html page; the existing Vercel packager automatically maps the
new URL without additional configuration. For GitHub/Vercel auto-deployment,
keep the Vite project root set to frontend and clean URLs configured.

## Verification

Route metadata, generated static HTML, canonical, sitemap and the actual
previously supplied prebuilt Vercel packaging script were tested with a
temporary HTML fixture. Existing routes and 404 metadata were retained.
The full React build and browser visual check could not be run in this
environment (no installed project dependencies or working Chromium binary).
