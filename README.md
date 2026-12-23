# RSP Wellness — Static Company Website

Official static website for **RSP Wellness** (*Professional Care. Personal Wellness.*), serving individuals, working professionals, and corporate clients across **Delhi NCR** through both home services and our physical wellness centre.

## Architecture

- **Framework**: Next.js (Static Export — `output: "export"`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Motion (`motion/react`)
- **Icons**: Lucide React
- **Hosting Target**: Cloudflare Pages (`out/` build output)
- **Backend / Database**: None (100% static frontend; appointment requests and enquiries route via Business WhatsApp and official email)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static Production Build

```bash
npm run lint
npm run build
```

This generates the static site in `out/`.

## Cloudflare Pages Deployment

- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Security headers**: Configured in `public/_headers`
