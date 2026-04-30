# SoBytes Website

Production-ready Next.js App Router website for SoBytes, rebuilt with Tailwind CSS and structured for Vercel deployment.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript

## Local development

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
```

## Contact form configuration

The contact form posts to `src/app/api/contact/route.ts`.

Set these environment variables before deploying if you want form submissions delivered by email through Resend:

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=hello@sobytes.com
CONTACT_FROM_EMAIL=website@sobytes.com
```

If those values are not configured, the form returns a clear error and the site still exposes the direct email address.
