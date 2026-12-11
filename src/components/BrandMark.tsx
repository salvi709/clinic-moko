interface BrandMarkProps {
  size?: number;
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 28, variant = 'dark' }: BrandMarkProps) {
  const strokeColor = variant === 'light' ? '#F8FAF8' : '#123B40';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="6"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <path
        d="M9 10L14 19L19 10"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="8" r="1.5" fill="#D7A76B" />
    </svg>
  );
}
