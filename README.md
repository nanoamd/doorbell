# Studio website

The website for the studio (working name: Launch Window), part of Strata HQ.

## Running it

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static pages + the contact form's endpoint
```

The name, email and links are in `src/config/site.config.ts`; every other
text is in `src/config/theme.config.ts`.

## Hosting

Cloudflare Workers, connected to this repository:

- Build command: `pnpm build`
- Deploy command: `npx wrangler deploy`
- Variables: `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` for the contact
  form, and `SITE_URL` once the domain is live.

## Credit

Built on [Astro Orbit](https://github.com/hansmartensdev/Astro-Orbit) by Hans
Martens, under the MIT licence (see `LICENSE`).
