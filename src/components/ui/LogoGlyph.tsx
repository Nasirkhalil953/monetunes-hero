interface LogoGlyphProps {
  className?: string;
}

export function LogoGlyph({ className }: LogoGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle cx="8.5" cy="15.5" r="3.5" />
      <path d="M12 15.5V8a4.5 4.5 0 1 1 4.5 4.5H15" />
    </svg>
  );
}
