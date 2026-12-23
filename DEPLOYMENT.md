# Cloudflare Pages Deployment Guide — RSP Wellness

This project builds as a **100% static Next.js export** (`output: "export"`), outputting static HTML, CSS, JavaScript, self-hosted fonts, and WebP images into `out/`. No Node.js runtime server, Workers, Functions, or database services are required.

---

## 1. Prerequisites

- GitHub account with access to `https://github.com/Raviranjan010/RSP`
- Cloudflare account (Free plan)
- Verified business details updated in `src/data/` (see `OWNER_INFORMATION_REQUIRED.md`)

---

## 2. Connect GitHub & Select Repository

1. Log in to the **Cloudflare Dashboard**.
2. Go to **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Authorize Cloudflare to access GitHub and select the **RSP** repository.

---

## 3. Cloudflare Pages Build Settings

Configure the build exactly as follows:

| Setting | Value |
| --- | --- |
| **Production branch** | `main` |
| **Framework preset** | `Next.js (Static HTML Export)` (or `None`) |
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Root directory** | `/` (repository root) |

### Environment Variables (Build-Time)

| Variable | Recommended Value | Purpose |
| --- | --- | --- |
| `NODE_VERSION` | `22` | Matches `.nvmrc` and local Node v22 LTS |
| `NEXT_PUBLIC_SITE_URL` | `https://rsp-wellness.pages.dev` (update when custom domain is connected) | Used for canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` for production (`false` on staging) | Controls `robots.txt` indexing directive |

---

## 4. First Deployment

1. Click **Save and Deploy**.
2. Cloudflare runs `npm ci` / `npm install` and `npm run build`.
3. Once complete, your static site is served at your `*.pages.dev` URL (`https://rsp-wellness.pages.dev` or assigned subdomain).
4. Verify `out/_headers` is active by checking response headers (e.g. `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy`).

---

## 5. Custom Domain & DNS Configuration

1. Open your Cloudflare Pages project -> **Custom domains** -> **Set up a custom domain**.
2. Enter your purchased domain (e.g. `rspwellness.in` and/or `www.rspwellness.in`).
3. If the domain's DNS is managed on Cloudflare, Cloudflare creates the `CNAME` record pointing to your `*.pages.dev` hostname automatically.
4. If managed by an external registrar, add the exact `CNAME` record shown by Cloudflare in your registrar's DNS panel.

---

## 6. HTTPS Verification

1. Wait for Cloudflare Universal SSL certificate status to show **Active**.
2. Under **SSL/TLS** -> **Edge Certificates**, verify **Always Use HTTPS** is enabled.
3. Confirm `https://` loads cleanly without mixed-content warnings.

---

## 7. Updating Production URL (`NEXT_PUBLIC_SITE_URL`)

Once your custom domain is live:

1. In Cloudflare Pages -> **Settings** -> **Environment variables** -> **Production**, set:
   `NEXT_PUBLIC_SITE_URL=https://your-custom-domain.in`
2. Trigger a **Retry deployment** (or push a commit to `main`) so `sitemap.xml`, `robots.txt`, canonical tags, and JSON-LD structured data regenerate with the custom domain.

---

## 8. Redeployment & Rollback

- **Automatic Redeployment**: Pushing approved changes to `main` automatically rebuilds and publishes the `out/` output.
- **Instant Rollback**: In Cloudflare Pages -> **Deployments**, open the menu on any previous successful deployment and click **Rollback to this deployment**.

---

## 9. Google Search Console Submission

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add your production property (URL prefix or Domain verification via DNS TXT record).
3. Submit your sitemap URL: `https://<your-domain>/sitemap.xml`.
4. Confirm indexing status under **Pages** after Google crawls the site.
