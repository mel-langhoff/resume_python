MEL LANGHOFF / MOBILE VENDING MACHINE

INSTALL (Git Bash, from your frontend directory)

  cd ~/Documents/coding_projects/resume_python/frontend
  unzip -o ~/Downloads/Mel-Langhoff-Mobile-Vending.zip -d .
  npm run dev

The archive replaces:
  src/components/VendingMachine.jsx
  src/styles/VendingMachine.css

Commit or back up existing work before extracting.
Keep the existing SodaBottle.jsx, DispenserDoor.jsx, bottles.js,
bottle images, audio utility, App.css and all portfolio pages.

The desktop photograph and original 2.2-second dispensing sequence
are retained. Portrait and narrow viewports use a separate CSS vending
cabinet, with the same eight bottle assets in two rows of four.
The mobile animation retains randomized impact rotation, screen shake,
and a 1.5-second hold. The existing reduced-motion preference is honored.
Browsers that block a delayed external tab show a direct link instead.

Check frontend/index.html for:
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

Verify in Firefox using Ctrl+Shift+M (Responsive Design Mode).
Try 320 x 568, 390 x 844, 768 x 1024, and desktop. Select each bottle;
check internal routing and new tabs. Verify the remaining portfolio pages
on a phone separately; this archive updates the home machine only.

Run the production build before committing:
  npm run build
  git add src/components/VendingMachine.jsx src/styles/VendingMachine.css
  git commit -m "Make vending machine responsive on mobile"
  git push
