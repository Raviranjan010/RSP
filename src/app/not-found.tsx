import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C6A46C]">
        404 • Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-[#163D32] sm:text-5xl">
        This Page Could Not Be Found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#556058] sm:text-base">
        The link you followed may have moved or is no longer active. Return to the RSP Wellness
        homepage or explore our services and careers.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/services/"
          className="rounded-full border border-[#163D32] px-6 py-3 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
        >
          Explore Services
        </Link>
      </div>
    </section>
  );
}
