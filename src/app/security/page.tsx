import type { Metadata } from "next";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Security Contact",
  description:
    "Static security posture and responsible vulnerability disclosure contact for RSP Wellness.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/security/`,
  },
};

export default function SecurityPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Security Contact" }]} />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
        Security Contact
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#103B32]">
        Website Security & Responsible Disclosure
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#1D2925]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            Static Architecture
          </h2>
          <p className="mt-2">
            This website is a static Next.js export prepared for Cloudflare Pages. It contains no
            public database, no authentication backend, no administrative panel, and no direct file
            upload storage on the public web origin.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            HTTP Security Headers
          </h2>
          <p className="mt-2">
            Cloudflare Pages serves response headers defined in <code>public/_headers</code>,
            including <code>X-Content-Type-Options: nosniff</code>,{" "}
            <code>X-Frame-Options: DENY</code>, <code>Referrer-Policy</code>,{" "}
            <code>Permissions-Policy</code>, and a restrictive <code>Content-Security-Policy</code>.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            Responsible Reporting
          </h2>
          <p className="mt-2">
            If you discover a vulnerability or domain impersonation issue related to{" "}
            {COMPANY.name}, please email{" "}
            <a href={`mailto:${COMPANY.securityEmail}`} className="underline text-[#103B32]">
              {COMPANY.securityEmail}
            </a>{" "}
            with the subject <code>[Security]</code>. Please avoid automated load or intrusive
            scanning against live services.
          </p>
        </section>
      </div>
    </article>
  );
}
