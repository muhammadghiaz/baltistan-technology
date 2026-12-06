const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ServiceIcon({ slug, className = "h-14 w-14" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...common}>
      {slug === "business-solutions" && (
        <>
          <rect x="13" y="14" width="38" height="25" rx="2.5" />
          <path d="M6 46h52l-4 6H10z" />
          <path d="M28 43h8" />
        </>
      )}
      {slug === "it-software" && (
        <>
          <path d="M22 18 8 32l14 14" />
          <path d="M42 18l14 14-14 14" />
          <path d="M36 12 28 52" />
        </>
      )}
      {slug === "ai-automation" && (
        <>
          <rect x="17" y="17" width="30" height="30" rx="5" />
          <path d="M26 8v9M38 8v9M26 47v9M38 47v9M8 26h9M8 38h9M47 26h9M47 38h9" />
          <path d="M25 40l4.5-14 4.5 14M26.8 35h5.4M39 26v14" strokeWidth="2.8" />
        </>
      )}
      {slug === "data-analytics" && (
        <>
          <path d="M10 52h46" />
          <rect x="13" y="38" width="8" height="14" />
          <rect x="27" y="29" width="8" height="23" />
          <rect x="41" y="20" width="8" height="32" />
          <path d="M12 26 28 14l9 7 15-11" />
          <path d="M44 9h8v8" />
        </>
      )}
      {slug === "engineering-energy" && (
        <>
          <path d="M20 30a12 12 0 0 1 24 0" />
          <path d="M16 30h32v4H16z" />
          <path d="M32 18v12" />
          <path d="M14 56c0-9 8-14 18-14s18 5 18 14" />
          <circle cx="32" cy="46" r="3.5" />
        </>
      )}
      {slug === "professional-services" && (
        <>
          <path d="M5 24h8v22H5zM51 24h8v22h-8z" />
          <path d="M13 27l11-5 8 4 8-4 11 5" />
          <path d="M13 43l12 7c3 2 6 1 8-1l6-5" />
          <path d="M25 33l9 7M30 29l9 8" />
          <path d="M51 43l-5 3" />
        </>
      )}
    </svg>
  );
}
