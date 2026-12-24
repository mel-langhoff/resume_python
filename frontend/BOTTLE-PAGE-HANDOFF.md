# Bottle page handoff
This update includes the previous mechanical clipping animation. Extract into the
frontend directory; only App.jsx, App.css, VendingMachine.jsx and VendingMachine.css
are replaced. Keep any later independent changes to those files.

The bottle dispenses and hits the screen. After the 450ms impact finishes, the
exact final image pose is carried to a fixed overlay above React Router. The
destination loads behind that overlay; after route commit, visible image decoding
and fonts are given up to 1.8 seconds (plus a brief minimum display period).
The image slides clear of the page, without returning to the shelf. A 5-second
safety timeout prevents an indefinite cover; Back/Forward interrupts a pending
handoff. Reduced motion bypasses the animation. Recruiter mode is unaffected.
External links still use the original new-tab flow, because an overlay cannot
follow the browser to another website.

Independent handoff and geometry logic checked; full Vite build and visual
browser verification not performed (npm dependencies unavailable offline).
