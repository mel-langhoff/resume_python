# The Backroom — Code Schnibbles

A theatrical interactive addition to Mel Langhoff's React/Vite vending-machine portfolio.

## Install in Git Bash

Download this ZIP to your Downloads directory and open Git Bash.

```bash
cd ~/Documents/coding_projects/resume_python/frontend &&
python -m zipfile -e ~/Downloads/Mel-Langhoff-The-Backroom.zip . &&
python scripts/install-backroom.py &&
npm run dev
```

Click the coin mechanism on the desktop machine, or the coin mechanism above the dispenser on mobile. You can also visit http://localhost:5173/backroom directly (use the port shown by Vite).

Nothing needs to be installed from npm beyond the frontend's existing dependencies. The ZIP contains new source files, a small WebP illustration, an MP3 mechanical sound effect, and a surgical installer. It does not replace the existing machine artwork, bottle assets, route handoff, art page, current headers, résumé, or package.json. The installer modifies only VendingMachine.jsx, App.jsx and the existing SEO table if present; it validates expected anchors before modifying those files and writes backups into the operating system's temporary directory. It can safely be rerun. Use the printed backup location if you want to undo the three integrations, and remove the new files if desired.

## Experience

- Desktop: use the existing metal coin panel and its integrated displays.
- Mobile: a matching metal coin control sits near the dispenser.
- Narrow and ultrawide desktop viewports: compact payment control in a visible viewport corner.
- A coin enters the slot; display accepts it; metal shutters close and reopen onto the workshop.
- The generated mechanical Foley respects the existing vending sound preference.
- Cancel/Escape aborts the entrance; reduced-motion users navigate directly.

## Seven live instruments

1. Pixel Peeler: grayscale, inversion, threshold, Sobel edge detection and PNG export.
2. Linguistic Dissection: Unicode-aware word counts, frequency, diversity and simple sentence counts.
3. Regex Wrecks: isolated worker with input/match caps and execution timeout.
4. JSON Janitor: validate, format and compact JSON.
5. Color Me Impressed: RGB palette quantization and copyable hex values.
6. The Algorithm Aquarium: interactive bubble and insertion sort playback with counters.
7. Git Blame Barbie: configurable Git Bash prompt with readable, copyable shell code.

Every instrument exposes its actual core JavaScript source; all processing takes place in the browser. Pixel Peeler is a classical computer vision demo, not the full Understudy application. No new API, account, paid service, or backend is required.

## Test and deploy

```bash
node --test tests/backroom-tools.test.mjs
npm run build
```

Your earlier static SEO and Vercel packaging scripts use the shared route table, so they will include /backroom. If deploying by your existing prebuilt workflow:

```bash
VITE_FORMSPREE_ID=xaejlvvn npm run build &&
node scripts/package-vercel.mjs &&
cd .. &&
vercel deploy --prebuilt --prod --archive=tgz
```

If GitHub-connected Vercel is working, commit the files instead and push your configured deployment branch.

## Verification

Eight Node tests passed, including the regex worker logic, pixel processing, palette extraction, shell syntax for all Bash prompt combinations, and sorting. The installer was run twice against both previously supplied versions of the portfolio; second runs were unchanged. The existing SEO plugin and Vercel packaging generated /backroom.html, sitemap metadata and the correct deep-link route in an isolated sample build. A full Vite build and live desktop/mobile browser check could not be run in this environment because the supplied frontend did not have its node_modules and the local browser executable was unavailable. Before deployment, preview locally and verify desktop coin-slot alignment, mobile layout, animation, and clipboard/download controls.
