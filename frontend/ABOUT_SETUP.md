# Mel Langhoff — The Original Cherry Blend
A genuine rotatable Three.js bottle for your personal portfolio, not Understudy.

## Windows / Git Bash installation
1. Download and extract this ZIP **inside resume_python/frontend**. Its src
   directory merges with your existing src. It is intentionally NOT an entire
   Vite project; no vending machine component, routes, or bottle inventory is
   overwritten. If you have already created an About page, back it up first.
2. From the existing frontend directory:
   
   ```bash
   cd ~/Documents/coding_projects/resume_python/frontend
   unzip -o ~/Downloads/Mel-Langhoff-About-3D.zip
   npm install three@0.188.0
   ```

   This is an ordinary JavaScript dependency. No API, backend, account,
   external model downloads, or paid service is needed. Keep react-router-dom.
3. In src/App.jsx add:

   ```jsx
   import About from './pages/About'
   ```

   Replace ONLY the existing /about route (leave every other route untouched):

   ```jsx
   <Route path="/about" element={<About />} />
   ```

   If your App.jsx uses lazy-loaded routes, you can lazy-load this page instead.
   Three.js is sizeable, so lazy-loading is recommended once the integration works.
4. Make sure your existing src/assets/bottles/about.webp is present. It is used
   only when WebGL is not available. Your original hiking photograph is included
   in src/assets/about/hiking.jpg (from your uploaded Rails portfolio archive).
5. Run:

   ```bash
   npm run dev
   ```

   Open http://localhost:5173/#/about directly or vend the About bottle. Use the arrows,
   drag the 3D model, or select a label. You can also use Read full bio.

## Files
- src/pages/About.jsx — page and readable biography, React state and navigation.
- src/components/CherryBottle.jsx — real WebGL model and wraparound label via Three.js.
- src/data/about.js — editable biography, skill groups, route destinations.
- src/styles/About.css — fully scoped retro cherry/cream design.
- src/assets/about/hiking.jpg — original portfolio photograph.

## How it works
The bottle is a mesh rather than a photographed sprite. LatheGeometry revolves
a cross-section to produce the glass, a second mesh approximates the liquid, and
a CanvasTexture creates the four label sections. Pointer dragging updates the
desired rotation; the bottle smoothly settles onto the closest label. Buttons
select exact faces, and React displays the corresponding readable content next
to the mesh. A keyboard user can select any section through standard buttons.
Reduced-motion preference removes the spin interpolation and content animation.
The fallback shows the existing About bottle and keeps all reading controls.

## Decisions and boundaries
- Original About biography preserved, with the technical project-management
  paragraphs moved into their own Experience section. Added skills are grouped
  from your previously described tools, without fictional ratings or percentages.
- The 3D bottle is a procedural approximation of the existing cherry bottle,
  not a scan or identical photographic reconstruction.
- The site remains frontend-only for this feature. Nothing in the Flask
  backend or vending mechanism needs to change.
- The four labels intentionally use concise text; the full biography is
  available as accessible HTML beside the model.
- Tested in an isolated Vite harness, not in your current Windows repo.
  Integration with the live site and your Firefox installation has not been
  tested. See VERIFICATION.md.
