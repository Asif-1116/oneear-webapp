interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
}

export function Logo({ className = 'h-9 w-9', showWordmark = true, wordmarkClassName = '' }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="oneear-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B2EFF" />
            <stop offset="100%" stopColor="#00D4B8" />
          </linearGradient>
        </defs>
        <path
          d="M 150 40 C 210 40, 250 85, 250 145 C 250 195, 220 225, 185 235 C 175 238, 168 232, 168 222 C 168 205, 182 200, 190 188 C 200 173, 200 155, 190 140 C 178 122, 155 118, 138 130 C 120 143, 118 168, 132 185 C 140 195, 138 210, 126 216 C 112 223, 96 212, 90 195 C 78 160, 88 118, 118 90 C 128 80, 140 40, 150 40 Z"
          fill="none"
          stroke="url(#oneear-logo-gradient)"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M 115 150 C 115 128, 132 112, 152 112 C 172 112, 188 128, 188 150"
          fill="none"
          stroke="url(#oneear-logo-gradient)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="152" cy="150" r="16" fill="url(#oneear-logo-gradient)" />
      </svg>
      {showWordmark && (
        <span className={`font-display font-semibold text-xl tracking-tight text-ink ${wordmarkClassName}`}>
          oneear
        </span>
      )}
    </div>
  );
}
