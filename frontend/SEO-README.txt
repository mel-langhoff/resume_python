MEL LANGHOFF — PORTFOLIO SEO

INSTALL
Back up or commit your existing files first.
From frontend in Git Bash:

  cd ~/Documents/coding_projects/resume_python/frontend
  unzip -o ~/Downloads/Mel-Langhoff-Portfolio-SEO.zip -d .
  VITE_FORMSPREE_ID=xaejlvvn npm run build

This replaces App.jsx and vite.config.js and adds an SEO data module,
PageSEO component, a Vite build plugin, deployment packager, social
preview graphic and optional Vercel configuration example.

Your index.html is NOT replaced: its existing favicon, title template,
Cloudflare analytics, and main.jsx script remain in place. Your portfolio
pages, art, vending machine, audio, contact form and CSS are unchanged.

RECOMMENDED: YOUR EXISTING VERCEL PREBUILT WORKFLOW
Run from frontend, after the successful build:

  node scripts/package-vercel.mjs &&
  cd .. &&
  vercel deploy --prebuilt --prod --archive=tgz

The packager regenerates only .vercel/output, not the linked project.
Do not run the previous manual "echo version:3" command: it would remove
the new clean URL routing. Existing old /#/about etc. links migrate in
the browser; /bio redirects to /about. Unknown paths receive 404.

OPTIONAL: GITHUB AUTOMATIC DEPLOYMENTS
Set the Vercel project's Root Directory to frontend, Framework Preset
to Vite, Build Command npm run build, Output Directory dist.
If no frontend/vercel.json exists, rename or copy vercel.seo.json to
vercel.json. If an active vercel.json already exists, merge these
settings rather than replacing its unrelated configuration.
Set VITE_FORMSPREE_ID in Vercel environment variables if your contact
form uses it. This workflow is separate from the prebuilt workflow.

SEO CHECKS AFTER DEPLOY
  curl -I https://mel-langhoff.com/about
  curl -s https://mel-langhoff.com/about | grep -E 'description|canonical|<title'
  curl -I https://mel-langhoff.com/social-preview.jpg
  curl -s https://mel-langhoff.com/sitemap.xml
  curl -s https://mel-langhoff.com/robots.txt

Open each page directly and refresh. Check the gallery, contact and
résumé PDF. Check old /#/resume and /bio links. The site origin assumes
https://mel-langhoff.com is your preferred canonical domain; if the
production site redirects to www instead, update src/data/seo.mjs.

In Google Search Console, choose your verified mel-langhoff.com domain
property, open Sitemaps, and submit sitemap.xml. Use URL Inspection to
request indexing for the homepage and key pages. Google indexing is
not guaranteed or instantaneous. The build supplies per-page HTML
metadata, not server-rendered full React content.

The social image is public/social-preview.jpg, 1200 x 630. The same
image is used across the site, with a unique title and description per
route. Use your artwork or branded graphic as a replacement if desired.
