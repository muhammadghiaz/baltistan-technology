export function LogoMark({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lm-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1677e8" />
          <stop offset="1" stopColor="#0b2a6b" />
        </linearGradient>
      </defs>
      <path d="M2 60 L38 8 L56 34 L44 60 Z" fill="url(#lm-a)" />
      <path d="M38 8 L47 22 L41 20 L36 25 L32 17 Z" fill="#fff" opacity=".9" />
      <path d="M30 60 L72 4 L118 60 Z" fill="#0b2a6b" />
      <path d="M72 4 L84 21 L77 18 L72 25 L66 17 L60 21 Z" fill="#fff" opacity=".95" />
      <path d="M52 60 L88 22 L118 60 Z" fill="#1677e8" opacity=".85" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-9 w-auto sm:h-10" />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-wide text-navy sm:text-xl">BALTISTAN</span>
        <span className="mt-0.5 text-[11px] font-semibold tracking-[0.22em] text-brand sm:text-[13px]">TECHNOLOGY</span>
      </span>
    </span>
  );
}
