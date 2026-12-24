export default function Mark({ className = 'w-8 h-6', gradientId = 'brandGradient' }) {
  return (
    <svg viewBox="0 0 30 24" fill="none" className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2E6BFF" />
          <stop offset="100%" stopColor="#FF6A3D" />
        </linearGradient>
      </defs>
      <path d="M2 20 L9 9" stroke={`url(#${gradientId})`} strokeWidth="4" strokeLinecap="round" />
      <path d="M11 20 L18 5" stroke={`url(#${gradientId})`} strokeWidth="4" strokeLinecap="round" />
      <path d="M20 20 L28 2" stroke={`url(#${gradientId})`} strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

// compact: for the top menu on phones, where the call, booking and menu
// buttons share the row (smaller name, and only the mark on very small phones).
export function Logo({ dark = false, compact = false }) {
  const size = compact ? 'text-base sm:text-xl max-[359px]:hidden' : 'text-lg sm:text-xl'
  return (
    <div className={`flex items-center ${compact ? 'gap-2 sm:gap-3' : 'gap-3'}`}>
      <Mark />
      <span className={`font-display ${size} font-bold whitespace-nowrap ${dark ? 'text-ink' : 'text-text'}`}>
        LinoCon Digital
      </span>
    </div>
  )
}
