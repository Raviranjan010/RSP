# Security Policy

## Scope

This repository hosts the **RSP Wellness** public static website (`rspwellness.in`), built with Next.js static export (`output: "export"`) and hosted on Cloudflare Pages without a backend database, user authentication, or server-side APIs.

## Security Architecture

- **No Server Attack Surface**: All pages are pre-rendered into static HTML, CSS, and JavaScript (`out/`).
- **No Sensitive Data in Repository**: No API secrets, database credentials, employee private records, or candidate resumes are stored in this repository or published static bundles.
- **External Recruitment Handling**: Candidate applications and resumes are collected via designated external application channels rather than public file uploads.
- **HTTP Security Headers**: Configured in `public/_headers` for Cloudflare Pages (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and baseline `Content-Security-Policy`).

## Reporting a Vulnerability

If you discover a security issue, misconfiguration, or impersonation concern related to **RSP Wellness** or `rspwellness.in`, please report it responsibly:

- **Email**: contact@rspwellness.in
- **Subject**: `[Security] Brief summary of issue`

Please avoid testing denial-of-service loads or automated scanning against production endpoints. We review all reports promptly.
