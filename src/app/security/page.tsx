import type { Metadata } from "next";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Security & Responsible Disclosure",
  description:
    "Static security posture and responsible vulnerability disclosure contact for RSP Wellness.",
};

export default function SecurityPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
        Security Contact
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#163D32]">
        Website Security & Responsible Disclosure
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#202823]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            Static-First Architecture
          </h2>
          <p className="mt-2">
            {COMPANY.domain} is built as a pure static Next.js export hosted on Cloudflare Pages.
            It maintains no public database, no user authentication backend, no administrative
            dashboard, and no server-side APIs or file-upload storage on the public web origin.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            HTTP Security Headers
          </h2>
          <p className="mt-2">
            Cloudflare Pages serves strict response headers configured in <code>public/_headers</code>
            , including <code>X-Content-Type-Options: nosniff</code>,{" "}
            <code>X-Frame-Options: DENY</code>, <code>Referrer-Policy</code>,{" "}
            <code>Permissions-Policy</code>, and a baseline <code>Content-Security-Policy</code>.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            Report a Security Issue
          </h2>
          <p className="mt-2">
            If you believe you have discovered a vulnerability, misconfiguration, or domain
            impersonation affecting {COMPANY.name}, please report it responsibly to{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
              {COMPANY.email}
            </a>{" "}
            with the subject line <code>[Security]</code>. Please refrain from automated load
            testing against live endpoints.
          </p>
        </section>
      </div>
    </article>
  );
}
