export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path d="M5 19L19 5M9 5h10v10" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.65-.6-2.9-1.25-4.8-4.16-4.94-4.35-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.81 2 .88 2.15.07.14.11.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.53 1.9 1.05.94 1.93 1.23 2.2 1.37.28.14.44.12.6-.07.16-.19.7-.82.89-1.1.19-.28.37-.23.63-.14.26.09 1.66.79 1.94.93.28.14.47.21.53.33.07.12.07.68-.17 1.36Z" />
    </svg>
  );
}

export function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 1118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.34 1.79.66 2.64a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.44-1.23a2 2 0 012.11-.45c.85.32 1.74.54 2.64.66A2 2 0 0122 16.92z" />
    </svg>
  );
}

export function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path d="M4 4h16v16H4z" />
      <path d="M4 6l8 7 8-7" />
    </svg>
  );
}

export function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 8.98h4V21H3V8.98zM9 8.98h3.8v1.64h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3v5.8H9V8.98z" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      {/* Crest Shield Silhouette */}
      <path
        d="M20 3 L35 9.5 V19.5 C35 28.5 28.5 35 20 37 C11.5 35 5 28.5 5 19.5 V9.5 Z"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner Accent Line */}
      <path
        d="M20 6.5 L32 11.5 V19 C32 26.2 26.8 32 20 33.8 C13.2 32 8 26.2 8 19 V11.5 Z"
        stroke="#A9834F"
        strokeWidth={0.8}
        strokeOpacity={0.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central Pillar of Law & Truth */}
      <path d="M20 8 V29.5" stroke="#A9834F" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M14 29.5 H26" stroke="#A9834F" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M16.5 31.5 H23.5" stroke="#A9834F" strokeWidth={1} strokeLinecap="round" />
      <path d="M20 6.5 L22 9 L20 11.5 L18 9 Z" fill="#A9834F" />

      {/* Balance Beam of Justice */}
      <path
        d="M10.5 15 C14.5 13.8 25.5 13.8 29.5 15"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinecap="round"
      />

      {/* Left Scale */}
      <path d="M10.5 15 L7.5 21.5 M10.5 15 L13.5 21.5" stroke="currentColor" strokeWidth={0.9} strokeLinecap="round" />
      <path
        d="M6.5 21.5 C7.5 24 13.5 24 14.5 21.5 Z"
        stroke="#A9834F"
        strokeWidth={1.1}
        fill="#A9834F"
        fillOpacity={0.15}
        strokeLinejoin="round"
      />

      {/* Right Scale */}
      <path d="M29.5 15 L26.5 21.5 M29.5 15 L32.5 21.5" stroke="currentColor" strokeWidth={0.9} strokeLinecap="round" />
      <path
        d="M25.5 21.5 C26.5 24 32.5 24 33.5 21.5 Z"
        stroke="#A9834F"
        strokeWidth={1.1}
        fill="#A9834F"
        fillOpacity={0.15}
        strokeLinejoin="round"
      />
    </svg>
  );
}
