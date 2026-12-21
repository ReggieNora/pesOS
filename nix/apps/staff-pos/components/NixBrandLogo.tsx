'use client';

interface NixBrandLogoProps {
  variant?: 'header' | 'login';
  className?: string;
}

/**
 * Transparent NIX Venue Intelligence logo:
 * geometric cat-eared 'N' in neon purple-to-electric-blue gradient,
 * wide-spaced white 'NIX', and 'VENUE INTELLIGENCE' below.
 */
export function NixBrandLogo({ variant = 'header', className = '' }: NixBrandLogoProps) {
  const isHeader = variant === 'header';
  return (
    <div
      className={`inline-flex flex-col items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 100 78"
        className={
          isHeader
            ? 'w-11 h-9 drop-shadow-[0_0_14px_rgba(139,92,246,0.55)]'
            : 'w-14 h-11 drop-shadow-[0_0_18px_rgba(139,92,246,0.65)]'
        }
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nix-cat-n-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="35%" stopColor="#7C3AED" />
            <stop offset="70%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        {/* Geometric 'N' with subtle cat-ear peaks at top-left and top-right */}
        <path
          d="M 18 70 L 18 10 L 32 24 L 66 54 L 66 24 L 80 10 L 80 70 L 66 70 L 32 39 L 32 70 Z"
          fill="url(#nix-cat-n-grad)"
        />
        {/* Crisp inner ear highlights */}
        <path
          d="M 22 18 L 28 24 L 22 28 Z"
          fill="rgba(255,255,255,0.22)"
        />
        <path
          d="M 76 18 L 70 24 L 76 28 Z"
          fill="rgba(255,255,255,0.22)"
        />
      </svg>

      <span
        className={`font-display font-extrabold text-white uppercase leading-none mt-1 ${
          isHeader
            ? 'text-xl sm:text-2xl tracking-[0.34em]'
            : 'text-2xl sm:text-[28px] tracking-[0.36em]'
        } drop-shadow-[0_2px_12px_rgba(7,4,15,0.9)]`}
      >
        NIX
      </span>
      <span
        className={`font-sans font-bold uppercase tracking-[0.26em] leading-none mt-1 ${
          isHeader ? 'text-[7.5px]' : 'text-[8.5px]'
        } text-indigo-300/85`}
      >
        VENUE INTELLIGENCE
      </span>
    </div>
  );
}

/**
 * Pure SVG <g> watermark for the Mezzanine VIP Floor Map center open area.
 */
export function NixMapWatermarkSvg({ opacity = 0.45 }: { opacity?: number }) {
  return (
    <g opacity={opacity} style={{ pointerEvents: 'none', userSelect: 'none' }}>
      <defs>
        <linearGradient id="nix-map-wm-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="40%" stopColor="#7C3AED" />
          <stop offset="75%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <g transform="translate(106, 193) scale(0.4)">
        <path
          d="M 18 70 L 18 10 L 32 24 L 66 54 L 66 24 L 80 10 L 80 70 L 66 70 L 32 39 L 32 70 Z"
          fill="url(#nix-map-wm-grad)"
        />
      </g>
      <text
        x="126"
        y="241"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="800"
        letterSpacing="6"
      >
        NIX
      </text>
      <text
        x="126"
        y="253"
        textAnchor="middle"
        fill="#A5B4FC"
        fontSize="6.2"
        fontWeight="700"
        letterSpacing="2.2"
      >
        VENUE INTELLIGENCE
      </text>
    </g>
  );
}
