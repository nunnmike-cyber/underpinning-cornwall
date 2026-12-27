type IconProps = { className?: string };

export function IconFoundation({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M6 34h36v6H6z" fill="#C2410C" />
      <path d="M10 18h28v16H10z" fill="#0F172A" />
      <path d="M14 10h20v8H14z" fill="#E7DFD2" stroke="#0F172A" strokeWidth="2" />
      <path d="M18 22h4v8h-4zm8 0h4v8h-4z" fill="#F4EFE6" />
    </svg>
  );
}

export function IconCrack({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="8" y="6" width="32" height="36" rx="2" fill="#E7DFD2" stroke="#0F172A" strokeWidth="2" />
      <path d="M24 8l-3 8 5 4-4 8 6 5-3 9" stroke="#C2410C" strokeWidth="2.5" />
    </svg>
  );
}

export function IconMap({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 12l10-4 12 4 10-4v28l-10 4-12-4-10 4V12z" fill="#E7DFD2" stroke="#0F172A" strokeWidth="2" />
      <circle cx="24" cy="22" r="4" fill="#C2410C" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#0F172A" />
      <path d="M7 12.5l3 3 7-7" stroke="#F4EFE6" strokeWidth="2" />
    </svg>
  );
}

export function IconPhone({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3h3l1.5 4-2 1.5a12 12 0 006 6L17 13l4 1.5V18a2 2 0 01-2 2A15 15 0 015 5a2 2 0 012-2z"
        fill="currentColor"
      />
    </svg>
  );
}
