export function ArrowIcon({ className = '', left = false }) {
  return (
    <svg
      className={`ico ico-arrow ${left ? 'ico-arrow-l' : ''} ${className}`.trim()}
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={left ? 'M20 12H5M11 6l-6 6 6 6' : 'M4 12h15M13 6l6 6-6 6'} />
    </svg>
  );
}

export function CaseIcon() {
  return (
    <svg
      className="ico ico-case"
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="handle" d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M3 13h18M10 13v2h4v-2" />
    </svg>
  );
}
