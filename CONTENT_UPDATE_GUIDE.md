# Content Update Guide — RSP Wellness

All website text, services, team profiles, job specifications, FAQs, and contact details live inside centralized TypeScript modules in `src/data/`. You do not need to edit page layouts to update business information.

---

## Data Files Overview

| File | What It Controls |
| --- | --- |
| `src/data/company.ts` | Site URL, indexing flag, company name, email, phone, WhatsApp, address, hours, highlights, values, milestones, benefits, and appointment steps |
| `src/data/services.ts` | All service cards, durations, prices, benefits, delivery modes, and `/services/[slug]/` detail pages |
| `src/data/team.ts` | `TEAM_MEMBERS` (consented employee profiles) and `TEAM_DEPARTMENTS` overview |
| `src/data/careers.ts` | `INTERNSHIP_ROLES`, `TECHNOLOGY_PROJECTS`, `TECH_STACK`, and `CAMPUS_DOCUMENTS` |
| `src/data/gallery.ts` | Gallery items and illustrative vs real-premise labels |
| `src/data/faq.ts` | Expandable FAQ entries by category |
| `src/data/social.ts` | Official LinkedIn and Instagram URLs (`null` hides unconfigured links cleanly) |

---

## Common Updates

### 1. Add Business Phone, WhatsApp, or Centre Address
Edit `COMPANY` in `src/data/company.ts`:
- Set `phone: "+91 ..."`
- Set `whatsappNumber: "91..."` (digits only, with country code)
- Set `streetAddress: "..."` and `operatingHours: "..."`
The Navbar/Footer/Contact/WhatsApp button will render them automatically once non-`null`.

### 2. Publish Consented Team Member Profiles
Edit `TEAM_MEMBERS` in `src/data/team.ts`:
- Place verified portrait photos inside `public/images/team/` (compressed `.webp`, EXIF stripped).
- Add each team member's approved `name`, `designation`, `department`, `bio`, `responsibility`, `photo`, and optional `linkedin`.

### 3. Open or Close an Internship Vacancy
Edit `INTERNSHIP_ROLES` in `src/data/careers.ts`:
- Set `confirmedOpen: true` only when duration, stipend, deadline, and `externalApplicationUrl` (e.g. Google Form, LinkedIn Jobs, Internshala, AICTE, or Unstop) are confirmed.
- Set `confirmedOpen: false` when closed so `/careers/` reverts cleanly to **No Current Openings** and stops emitting `JobPosting` schema.

### 4. Verify After Editing
Run locally before pushing:
```bash
npx tsc --noEmit
npm run lint
npm run build
```
