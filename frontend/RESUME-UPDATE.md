# Résumé page update

This is a drop-in update for the existing React/Vite portfolio, not a new app.
It includes the supplied PDF unchanged and synchronizes the web résumé with it.

## Install

In Windows Git Bash:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Resume-Updated.zip -d .
npm run dev
```

The archive replaces src/data/resume.js, src/pages/Resume.jsx,
src/styles/Resume.css and public/Melissa_Langhoff_resume.pdf.
Back up those files beforehand if you have made local customizations.
No App.jsx, Vite, routes, dependencies, backend files, or logo assets are changed.
The existing src/assets/resume/bottle.webp is still required.

Changes:
- New résumé profile, title, work experience, and education, using the PDF text.
- Turing listed in the experience timeline as in the PDF; omitted tutor role
  removed from the web timeline.
- New Projects section: Understudy, Fourth Wall, Backstage, Technically Art,
  and Top Shelf Roles, including seven links extracted from the PDF.
- Six skills categories from the PDF in the existing searchable accordion.
  The older learning-only lists are removed; all supplied skills are retained.
- Existing interests remain as supplemental portfolio content.
- Existing animated PDF dispenser, green theme, scrolling section navigation,
  mobile styles and print button retained.
- Download URL matches the lowercase-r filename used in your frontend/public.

## Validation
The supplied PDF was copied byte for byte. The data module passes node --check.
All profile, experience and project descriptions were compared against the
extracted PDF text. All seven project links match the source annotations.
The six section IDs and their data counts were checked.
No full Vite build or browser test was possible without your live checkout.
Run npm run build after installing and then deploy as usual.
