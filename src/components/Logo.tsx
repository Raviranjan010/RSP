import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export function Logo({ variant = "dark", showTagline = false }: LogoProps) {
  const titleColor = variant === "light" ? "text-[#FAF8F3]" : "text-[#163D32]";
  const subColor = variant === "light" ? "text-[#E5D4B3]" : "text-[#556058]";

  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A46C]/60 bg-[#163D32] text-[#C6A46C] shadow-xs transition-transform duration-300 group-hover:scale-105">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 3C8.5 6.8 6.5 10.6 6.5 14C6.5 17.5 9 20.5 12 20.5C15 20.5 17.5 17.5 17.5 14C17.5 10.6 15.5 6.8 12 3Z"
            stroke="#C6A46C"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.5V20.5M12 12.5L15 10M12 15.5L9 13"
            stroke="#FAF8F3"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`font-serif text-lg font-semibold tracking-tight ${titleColor}`}>
          RSP Wellness
        </span>
        {showTagline && (
          <span className={`text-[11px] tracking-wide ${subColor}`}>
            Professional Care. Personal Wellness.
          </span>
        )}
      </span>
    </Link>
  );
}
