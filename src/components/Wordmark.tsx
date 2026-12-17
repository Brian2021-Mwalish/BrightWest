interface WordmarkProps {
  className?: string;
}

/**
 * BrightWest Case Management brand mark.
 */
export function Wordmark({ className = 'h-24 w-auto' }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="https://res.cloudinary.com/simkhvfg/image/upload/v1797513884/WhatsApp_Image_2026-12-17_at_16.22.39.jpg"
        alt="BrightWest Case Management"
        className="block h-full w-auto max-w-full object-contain"
      />
    </span>
  );
}

export function NdisBadge() {
  return (
    <span
      title="BrightWest Case Management supports the National Disability Insurance Scheme"
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wide text-navy-700 shadow-sm sm:text-xs"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7">
        <circle cx="16" cy="16" r="15" fill="#1f9e74" />
        <circle cx="16" cy="16" r="10.5" fill="none" stroke="#ffffff" strokeWidth="2" />
        <path d="M10.5 16.5 14 20l7.5-8" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>
        I support
        <span className="block leading-tight text-teal-700">the NDIS</span>
      </span>
    </span>
  );
}
