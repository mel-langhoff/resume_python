# Add Self-Portrait to the DREM.MEL gallery

This update uses the eight-entry gallery from Mel-Langhoff-Art-Complete and adds A9, Self-Portrait. It preserves the existing Understudy feature and viewer because no page components or CSS are replaced. The original 1080 × 800 WebP photo is included unchanged, and no dimensions are assumed for the artwork.

In Windows Git Bash:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/DREM-MEL-Self-Portrait.zip -d .
npm run dev
```

This overwrites src/data/art.js with the nine-entry catalog. If you have edited that catalog locally since installing the art package, back it up first or merge only the selfie import and A9 entry.

Open /#/art and select Glass After Hours. Self-Portrait is the ninth work and can be opened in the existing full-size viewer.

Verified: module syntax, all nine unique IDs, all corresponding asset paths in the combined supplied packages, and byte-for-byte preservation of the source WebP. Not verified: a full Vite build or your exact Windows checkout.
