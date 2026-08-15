type IconProps = { className?: string };

export function PhoneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="4" width="20" height="40" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <line x1="20" y1="9" x2="28" y2="9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="24" cy="38" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function LaptopIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="8" width="28" height="19" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 34H42L38 40H10L6 34Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="16" y1="30.5" x2="32" y2="30.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TabletIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="6" width="32" height="36" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="36" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function EarbudsIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="10" width="8" height="14" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <rect x="26" y="10" width="8" height="14" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M18 24V30C18 33 20 35 24 35C28 35 30 33 30 30V24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function WatchIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="15" y="14" width="18" height="20" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M19 14V8H29V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19 34V40H29V34" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="24" y1="20" x2="24" y2="24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="24" y1="24" x2="27" y2="25.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 5L40 11V22C40 32 33 39.5 24 43C15 39.5 8 32 8 22V11L24 5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M17 23L22 28L32 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TruckIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="14" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M28 20H37L44 26V32H28V20Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="14" cy="36" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="36" cy="36" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function RecycleIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M20 8L26 14L20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 14H18C13 14 9 18 9 23V25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 34L6 28L12 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 28H30C35 28 39 24 39 19V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M32 40L38 34L32 28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M38 34H24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CheckPointsIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="1.6" />
      <path d="M17 24L22 29L32 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EuropeIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 24H43" stroke="currentColor" strokeWidth="1.6" />
      <path d="M24 5C29 10.5 32 17 32 24C32 31 29 37.5 24 43C19 37.5 16 31 16 24C16 17 19 10.5 24 5Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
