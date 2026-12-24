# Mechanical dispensing update

Install from the React frontend directory, overwriting the two listed source files only.
- src/components/VendingMachine.jsx
- src/styles/VendingMachine.css

Desktop: stationary shelf clip at 76.3% of machine artwork height, measured against
the supplied red-line screenshot. The bottle falls through that line, disappears
behind the cabinet, and rolls into the existing PUSH compartment. The compartment
clips the bottle until its center reaches the opening. The bottle then emerges
and flies forward to the existing impact pose; the page opens after 1.5 seconds.

Mobile: the same sequence uses the selected bottle's shelf and the actual
collection door; short screens scroll to the door if needed. The sound toggle,
existing sound playback, external-link fallback, and reduced-motion bypass
are preserved. The 2.2-second sequence matches the original sound/impact timing.

The shelf boundary is adjustable via dropBoundary in VendingMachine.jsx if you
change the machine artwork. No new assets, dependencies or changes to other pages.

Verification: independent desktop/mobile coordinate, clipping, animation handoff
and time checks passed. The full Vite build/browser test was unavailable because
the workspace lacks the project's npm dependencies.
