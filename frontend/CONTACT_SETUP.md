# Retro payphone contact page

This is a replacement for the previous Contact page only. The rest of the portfolio, HashRouter, vending machine, and page routes are untouched. The art is a WebP photographic background, and the form is real interactive React/HTML.

## Install in Windows Git Bash

From the frontend directory:

```bash
cd ~/Documents/coding_projects/resume_python/frontend
unzip -o ~/Downloads/Mel-Langhoff-Payphone-Contact.zip -d .
npm run dev
```

Use the actual folder where you downloaded the ZIP if it differs. The ZIP intentionally overwrites src/pages/Contact.jsx and src/styles/Contact.css. It adds the new photo asset and form helper. It does not replace App.jsx. If you have not already installed the Contact route, add the import and the route in your existing App.jsx:

```jsx
import Contact from './pages/Contact'
```

```jsx
<Route path="/contact" element={<Contact />} />
```

Visit the Vite URL followed by /#/contact (normally http://localhost:5173/#/contact).

## Connect real email delivery (one-time setup)

The form submits to Formspree without opening the visitor's email client. No new npm packages or Python/Flask backend are needed. It is not connected to a real inbox until you supply a live Formspree form ID. If not configured, the submit button is disabled and the direct email link remains usable.

1. Sign up at https://formspree.io/ and verify the email address.
2. Create a form in your dashboard named Mel Langhoff Portfolio Contact. Configure email notifications to go to mel@mel-langhoff.com and confirm the recipient if prompted.
3. On the form's Integration tab, copy the ID at the end of its endpoint (for example, if the endpoint is https://formspree.io/f/abcd1234, the ID is abcd1234; this is only an example).
4. In the frontend folder, open or create .env.local, preserving existing environment variables, and add:

```dotenv
VITE_FORMSPREE_ID=YOUR_ACTUAL_FORM_ID
```

5. Replace YOUR_ACTUAL_FORM_ID with the actual ID. Restart npm run dev. Fill out the form with your own test details, send it, and verify that it appears in Formspree and is delivered to your inbox.

Official form setup documentation: https://help.formspree.io/articles/building-your-form/building-an-html-form

The ID is a public endpoint identifier, not a secret key. Contact details and messages are transmitted to the hosted Formspree service for delivery, so review its privacy terms/settings and enable spam filtering there. This code does not store messages locally.

### Deploy on Vercel

Add VITE_FORMSPREE_ID to the frontend project's Vercel environment variables and redeploy (it is read at build time). Keep .env.local out of Git. Run:

```bash
npm run build
git add src/pages/Contact.jsx src/styles/Contact.css src/assets/contact/phone-station.webp src/utils/contactForm.js
git commit -m "Redesign contact page as retro payphone station"
git push
```

If you edited App.jsx add that file too. Verify delivery again on the deployed domain. The prior payphone.webp, lime-banner.webp and contactDraft.js are no longer imported by this Contact page; the ZIP does not delete them in case other pages use them.

## Verification and limitations

- Production Vite build, route navigation, native required/email validation, form POST payload, success and error UI, and desktop and mobile viewport checks were exercised in an isolated preview.
- Submission testing intercepted the service request and used synthetic responses; no real email was sent.
- The actual Formspree form ID, inbox delivery, exact existing project integration and production Vercel environment are not verified.
- Photo is generated from the approved concept. The phone and bottle are static photographic assets; the handset is not separately animated.
