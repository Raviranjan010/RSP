# Owner Information Required Before Public Launch

To uphold business authenticity, unconfirmed details have been omitted or gracefully hidden in production. Fill in these confirmed details in `src/data/` before sharing widely with customers or university placement departments.

---

## 1. Business & Legal Details (`src/data/company.ts`)
- [ ] **Domain Name & Email Verification**: Confirm DNS & mailbox setup for `contact@rspwellness.in` and set `NEXT_PUBLIC_SITE_URL` once custom domain is purchased.
- [ ] **Dedicated Business Phone Number**: Replace `phone: null`.
- [ ] **Business WhatsApp Number**: Replace `whatsappNumber: null`.
- [ ] **Verified Physical Centre Street Address**: Replace `streetAddress: null`.
- [ ] **Confirmed Operating Hours**: Replace `operatingHours: null`.
- [ ] **Legal Entity / Registration Status**: Add `registrationNumber` / `gstNumber` if applicable and desired publicly.
- [ ] **Legal Policy Review**: Review and approve `Privacy Policy`, `Terms & Conditions`, and `Cancellation Policy` templates (remove the Owner Review Notice banner once approved).

## 2. Services & Pricing (`src/data/services.ts`)
- [ ] Confirm final ₹ rates, durations, and exact scope for each service your qualified team currently delivers.

## 3. Team & Founders (`src/data/team.ts`)
- [ ] Collect written consent, verified names, designations, 2–3 line bios, responsibilities, and optional LinkedIn URLs for your 10–12 members.
- [ ] Supply genuine, EXIF-stripped `.webp` headshots inside `public/images/team/` (do not use stock/AI images for team members).

## 4. Genuine Gallery Photographs (`src/data/gallery.ts`)
- [ ] Capture and compress genuine photos of premises, reception, therapy suites, equipment, and team activities (or remote collaboration if remote), stripping GPS/EXIF metadata before adding to `public/images/gallery/`.

## 5. Social Handles (`src/data/social.ts`)
- [ ] Add verified `linkedin` and `instagram` company page URLs once created.

## 6. Campus Recruitment & Internships (`src/data/careers.ts`)
- [ ] Confirm whether SDE Intern and Data Analyst Intern cohorts are currently open (`confirmedOpen`).
- [ ] Provide confirmed `location`, `workMode`, `duration`, `stipend`, `workingHours`, `deadline`, and approved `externalApplicationUrl` (Google Form / LinkedIn / Internshala / Unstop).
- [ ] Place approved Company Profile PDF and JD PDFs in `public/documents/` and link them in `CAMPUS_DOCUMENTS`.
