# DREM.MEL artwork update

Requires the existing Art page from Mel-Langhoff-Art.zip. Adds four works to the
Glass After Hours collection without changing the routing, CSS, or existing
artwork assets. No additional npm dependencies.

## Windows Git Bash

Save Mel-Langhoff-Art-Update.zip in your Downloads folder. In your frontend
directory, first commit or back up any local edits to Art.jsx and art.js;
this update replaces those two files.

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Art-Update.zip -d .
npm run dev
```

Open the /#/art route on the Vite local URL. Glass After Hours should show seven
works, and the new photos open in the existing full-size viewer.

```bash
npm run build
git add src/data/art.js src/pages/Art.jsx src/assets/art
git commit -m "Add four glass engravings to DREM.MEL gallery"
git push
```

New entries: The Notorious B.I.G., Francis, Marlee, and Fern Fronds. The new
dimensions were not supplied, so they are omitted. Add size fields later if
desired. Full-size and smaller thumbnail WebPs are included. The supplied
AI-retouched images may differ from the handmade originals; the full-size
viewer identifies these four photos as AI-retouched. Check against the original
physical pieces before publishing.

Verification: production Vite build and isolated Chromium desktop/mobile
checks passed for seven cards, thumbnail loading, all four new full-size
images, zoom controls, collection navigation and dialog. The user's actual
Windows checkout and deployment were not accessed.
