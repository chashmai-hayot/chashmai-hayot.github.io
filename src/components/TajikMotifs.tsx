import React, { useId } from 'react';

/**
 * Traditional Khujand & Istaravshan Suzani / Ceramic ornamental frieze.
 * Uses pure geometric & floral Tajik palette: Emerald (#0D5C54), Pomegranate (#9E2A2B),
 * Zardozi Gold (#C48422), and Lapis (#1D3E6E).
 */
export function SuzaniRibbon({
  className = '',
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const patternId = useId();
  const bgStroke = variant === 'dark' ? '#134e4a' : '#e6dccb';
  const diamondFill = variant === 'dark' ? '#14b8a6' : '#0d5c54';
  const pomegranateFill = variant === 'dark' ? '#fb7185' : '#9e2a2b';
  const goldFill = variant === 'dark' ? '#fbbf24' : '#c48422';
  const lapisFill = variant === 'dark' ? '#60a5fa' : '#1d3e6e';

  return (
    <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-3.5 sm:h-4 block"
        preserveAspectRatio="none"
        viewBox="0 0 1200 16"
        fill="none"
      >
        <defs>
          <pattern id={patternId} width="64" height="16" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0.75" x2="64" y2="0.75" stroke={bgStroke} strokeWidth="0.75" />
            <line x1="0" y1="15.25" x2="64" y2="15.25" stroke={bgStroke} strokeWidth="0.75" />

            {/* Central Tajik Octagram / Suzani Medallion */}
            <path d="M32 2.2L37.8 8L32 13.8L26.2 8Z" fill={diamondFill} fillOpacity="0.88" />
            <circle cx="32" cy="8" r="2.1" fill={goldFill} />

            {/* Flanking Pomegranate (Anor) Leaves */}
            <path d="M16 4.5C18 4.5 20.5 6.2 20.5 8C20.5 9.8 18 11.5 16 11.5C14 11.5 11.5 9.8 11.5 8C11.5 6.2 14 4.5 16 4.5Z" fill={pomegranateFill} fillOpacity="0.85" />
            <circle cx="16" cy="8" r="1.3" fill={goldFill} />

            <path d="M48 4.5C50 4.5 52.5 6.2 52.5 8C52.5 9.8 50 11.5 48 11.5C46 11.5 43.5 9.8 43.5 8C43.5 6.2 46 4.5 48 4.5Z" fill={pomegranateFill} fillOpacity="0.85" />
            <circle cx="48" cy="8" r="1.3" fill={goldFill} />

            {/* Corner Lapis & Gold Connectors */}
            <path d="M0 5L4 8L0 11Z" fill={lapisFill} fillOpacity="0.75" />
            <path d="M64 5L60 8L64 11Z" fill={lapisFill} fillOpacity="0.75" />
            <circle cx="7" cy="8" r="1" fill={goldFill} />
            <circle cx="57" cy="8" r="1" fill={goldFill} />
          </pattern>
        </defs>
        <rect width="1200" height="16" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Architectural Tajik Gireh (8-pointed star tilework) subtle repeating texture overlay.
 */
export function GirehLattice({
  className = '',
  tone = 'emerald',
}: {
  className?: string;
  tone?: 'emerald' | 'ivory' | 'gold';
}) {
  const patternId = useId();
  const strokeColor =
    tone === 'ivory'
      ? 'rgba(13, 92, 84, 0.065)'
      : tone === 'gold'
        ? 'rgba(217, 160, 54, 0.14)'
        : 'rgba(255, 255, 255, 0.075)';

  return (
    <svg
      className={`pointer-events-none select-none w-full h-full ${className}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
          {/* Intersecting squares (Rub el Hizb / Ситораи ҳаштгӯша) */}
          <rect
            x="18"
            y="18"
            width="36"
            height="36"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <rect
            x="18"
            y="18"
            width="36"
            height="36"
            transform="rotate(45 36 36)"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <circle cx="36" cy="36" r="4.5" fill="none" stroke={strokeColor} strokeWidth="0.9" />
          <path d="M0 36H10 M62 36H72 M36 0V10 M36 62V72" stroke={strokeColor} strokeWidth="0.9" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Clean 8-pointed Tajik Rosette / Spring Star mark for section kickers and seals.
 */
export function TajikStarMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}
