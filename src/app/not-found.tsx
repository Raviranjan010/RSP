import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B89458]">
        404 • Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-[#103B32] sm:text-5xl">
        This Page Could Not Be Found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#4C5A54] sm:text-base">
        The link you followed may have moved or is no longer active. Return to the RSP Wellness
        homepage or explore our services and careers.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/services/"
          className="rounded-full border border-[#103B32] px-6 py-3 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/40"
        >
          Explore Services
        </Link>
      </div>
    </section>
  );
}
