# Pre-Launch Checklist — RSP Wellness

Verify every item below before sharing the production URL with customers or university placement officers.

## Authenticity & Content
- [ ] All items in `OWNER_INFORMATION_REQUIRED.md` reviewed and updated in `src/data/`
- [ ] Policy pages (`/privacy-policy/`, `/terms/`, `/cancellation-policy/`, `/recruitment-policy/`) approved by owner and Owner Review Notice banners removed
- [ ] Confirmed active job openings have valid external application URLs (`confirmedOpen: true`), or inactive ones remain hidden (`confirmedOpen: false`)
- [ ] Zero dummy phone numbers, sample employees, fake reviews, or stock photos labeled as real premises/staff

## Build & Static Output
- [ ] `npx next typegen` and `npx tsc --noEmit` pass with 0 errors
- [ ] `npm run lint` passes with 0 errors
- [ ] `npm run build` succeeds and produces `out/`
- [ ] `out/` contains `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `_headers`, `images/`, and all route folders

## Security & Privacy
- [ ] `public/_headers` active on Cloudflare Pages (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`)
- [ ] Tested on [Security Headers](https://securityheaders.com/) after deployment
- [ ] GitHub repository visibility reviewed (private recommended if not open-source) and 2FA enabled on GitHub & Cloudflare accounts
- [ ] Zero secrets, `.env` files, resumes, or private employee records committed

## SEO & Performance
- [ ] `NEXT_PUBLIC_SITE_URL` matches final production domain
- [ ] `NEXT_PUBLIC_ALLOW_INDEXING` is `true` on production
- [ ] Submit `sitemap.xml` in Google Search Console
- [ ] Test Lighthouse scores (Performance, Accessibility, Best Practices, SEO) against deployed URL
