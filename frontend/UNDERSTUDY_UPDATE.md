# Understudy featured on the DREM.MEL art page

Requires the existing Art page and its assets (including Mel-Langhoff-Art-Complete).
This update replaces only src/pages/Art.jsx and src/styles/Art.css. Back up local
edits to those files before installing. No gallery data, assets, links, or
other pages are changed.

Windows Git Bash:
```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/DREM-MEL-Understudy-Feature.zip -d .
npm run dev
```

The featured Understudy panel appears between the hero and the gallery, opens
the independent Understudy website in a new tab, and does not assert a release
status. All eight artwork entries and the full-size viewer remain unchanged.
Production build passed; page and feature were checked in a desktop/mobile
preview at 1440, 390 and 320px widths. No changes were made to the user's
actual Windows checkout.
