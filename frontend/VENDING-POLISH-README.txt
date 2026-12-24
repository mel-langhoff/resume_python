MEL LANGHOFF – VENDING MACHINE POLISH

This package includes the previous responsive vending machine update
plus a vintage bottle-cap loading screen and a persistent sound switch.

INSTALL (Git Bash)
Commit or back up your existing edits first.

  cd ~/Documents/coding_projects/resume_python/frontend
  unzip -o ~/Downloads/Mel-Langhoff-Vending-Polish.zip -d .
  npm run dev

The package replaces:
  src/components/VendingMachine.jsx
  src/styles/VendingMachine.css

No changes are required to App.jsx, index.html, the page components,
bottles.js, the dispenser component, or your existing audio assets/utility.
No new dependencies.

LOADING SCREEN
While the home machine's required image assets load and decode, a red
and cream ML crown bottle cap spins. Cached images may load too quickly
to show the cap. No artificial minimum wait. If a request fails or takes
more than eight seconds, the loader clears instead of trapping the visitor.
Reduced-motion preferences stop the cap animation and preserve immediate
navigation.

SOUND
The Sound ON/OFF button sits in the mobile cabinet header and at the
top-right of the desktop viewport. The preference is stored locally in
the visitor's browser. By default sound is enabled; no audio plays until
a bottle is selected. The switch controls future dispensing sounds;
it does not attempt to stop audio already playing in your existing utility.

VERIFY
  npm run build

Check Firefox Responsive Design Mode (Ctrl+Shift+M), then check the real
phone. Toggle Sound OFF, reload, and select a bottle. Toggle back ON and
select another. To see the loader, disable cache or apply a slow network
setting in DevTools and reload.

The prior desktop machine, mobile cabinet, bottle positions, existing
audio call, impact rotation, hold, new-tab fallback and routes are retained.
