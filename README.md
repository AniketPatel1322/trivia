# Trivia portfolio

Original React / Vite portfolio, with responsive layout adjustments. No new dependencies.

## Run locally
Use Node.js 22.12+ (or a newer supported LTS release).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Edit
- `src/Pages/`: existing section content and JSX.
- `src/index.css`: responsive layout rules and shared page gutter.
- `src/Components/`: existing animation implementations.
- `public/images/`: artwork.

## Contact
Copy `.env.example` to `.env.local` and set `VITE_CONTACT_EMAIL` to your public contact email. The form opens the visitor's email client; it does not send or store messages on a server. No CAPTCHA is implemented. Do not put secrets in VITE_ variables. The original contact copy and phone number are retained; verify them before publishing.

## Deploy
Import the project into Vercel or Netlify. Select Vite, build command `npm run build`, output directory `dist`, and set the public email environment variable. Security headers are provided for both hosts. Use HTTPS. Test headers and animations on the deployed preview.

## Verification still required
Dependency installation was unavailable in the editing environment. Build, lint, audit and browser/device testing have not been completed. Run `npm audit` and `npm run lint`, then test at 320, 375, 390, 768, 1024, 1440 and 1920px, portrait/landscape, keyboard navigation, reduced motion, WebGL unavailable, contact and navigation. Review the desktop layout against your approved original before publishing.
