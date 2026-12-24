# DREM.MEL — Pyrography by Candlelight

Adds B1, From Bone to Buck, using the latest nine-piece gallery catalog
previously delivered with Self-Portrait. Includes transparent full-size WEBP
and a smaller lazy-loaded thumbnail. The current page, viewer, styles, logo,
Understudy feature and other gallery entries are not changed.

From Windows Git Bash:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/DREM-MEL-Pyrography.zip -d .
npm run dev
```

If you edited src/data/art.js after the Self-Portrait update, back it up
before extracting or merge just the two new imports and B1 entry.
Select Pyrography by Candlelight in the Art page. The existing viewer opens
the full-size photo on click. The artwork's dimensions are not assumed.
The title can be edited in src/data/art.js.

Verified data module syntax, gallery counts, and asset references against
the previously delivered packages. No live checkout or full Vite build
was available for this update.
