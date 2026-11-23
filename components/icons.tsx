export function Bottle({ className = "h-24 w-8 text-wine" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 120" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M16 4h8v18c0 6 8 10 8 24v66a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V46c0-14 8-18 8-24V4z" />
      <path d="M8 70h24M8 94h24" />
    </svg>
  );
}

export function Check({ className = "h-5 w-5 text-wine" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="9" opacity="0.35" />
      <path d="M6 10.5l2.7 2.7L14 7.5" />
    </svg>
  );
}

export function Star() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-rose" fill="currentColor">
      <path d="M10 1.5l2.6 5.6 6 .7-4.5 4.1 1.3 6L10 14.9 4.6 17.9l1.3-6L1.4 7.8l6-.7L10 1.5z" />
    </svg>
  );
}

export function Pin() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Clock() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function Phone() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}
