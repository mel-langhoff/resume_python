# DREM.MEL — complete updated Art page

Includes all eight glass engravings, including the five uploaded retouched
photos, the existing collection selector, mobile layout, gallery CSS,
full-size viewer, thumbnails, and original Mercantile photo. No new npm
packages or backend needed.

Save Mel-Langhoff-Art-Complete.zip in Downloads. Commit or back up local changes
first because this archive replaces Art.jsx, Art.css, art.js, and the associated
art assets. It does not replace App.jsx, the vending machine, or other pages.

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Art-Complete.zip -d .
npm run dev
```

If the Art route is still just a placeholder, add the following import to
src/App.jsx alongside the other page imports:

```jsx
import Art from './pages/Art'
```

Change only the /art route inside your existing HashRouter/Routes:

```jsx
<Route path="/art" element={<Art />} />
```

Go to http://localhost:5173/#/art (or the port Vite reports). The Glass After
Hours collection contains eight works. "Amber Acoustic Portrait" is a temporary
descriptive title until the artist provides the musician's name. Dimensions
were retained where known; new dimensions were not invented. Retouched photos
are labeled in the viewer. For the Mercantile, use the original photo link to
inspect genuine lettering, which AI altered in the cleaned image.

```bash
npm run build
git add src/data/art.js src/pages/Art.jsx src/styles/Art.css src/assets/art
git commit -m "Update DREM.MEL artwork collection"
git push
```

Add src/App.jsx to the commit too if you had to change its route.
