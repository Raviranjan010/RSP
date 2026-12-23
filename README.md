# RSP Wellness — Static Website

Official static website for **RSP Wellness** (*Professional Care. Personal Wellness.*), serving individuals, working professionals, and corporate clients in **Delhi NCR**.

## Architecture

- **Framework**: Next.js 16 (Static HTML Export — `output: "export"`, `trailingSlash: true`)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Animation**: Motion (`motion/react`, `reducedMotion="user"`)
- **Icons**: Lucide React
- **Fonts**: Self-hosted `@fontsource/playfair-display` and `@fontsource/inter`
- **Hosting Target**: Cloudflare Pages (`out/` static directory)
- **Backend / Database**: None (zero runtime server, zero database, zero client-side secret storage)

## Project Structure

- `src/app/` — App Router static pages, dynamic `generateStaticParams` routes (`/services/[slug]/`, `/careers/[slug]/`), `manifest.ts`, `robots.ts`, `sitemap.ts`, and `not-found.tsx`
- `src/components/` — Reusable UI, navigation, breadcrumbs, and interactive static client components
- `src/data/` — Modular TypeScript content files (`company.ts`, `services.ts`, `team.ts`, `careers.ts`, `gallery.ts`, `faq.ts`, `social.ts`)
- `public/` — WebP images, social preview image, and Cloudflare Pages `_headers`

## Local Development & Verification

```bash
npm ci
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

Production static output is emitted to `out/`.

## Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) — Cloudflare Pages Git setup, DNS, HTTPS, and Google Search Console
- [SECURITY.md](./SECURITY.md) — Static security architecture and vulnerability reporting
- [CONTENT_UPDATE_GUIDE.md](./CONTENT_UPDATE_GUIDE.md) — How to update company info, services, team, and openings
- [OWNER_INFORMATION_REQUIRED.md](./OWNER_INFORMATION_REQUIRED.md) — Pending owner details to confirm before public launch
- [PRE_LAUNCH_CHECKLIST.md](./PRE_LAUNCH_CHECKLIST.md) — Final verification steps before going live
