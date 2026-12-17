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

/**
 * Intricate Tajik Khan-Atlas (Абрбандӣ / Ikat) & Ganch-Carved Section Divider.
 * Features signature wave-ikat zigzags anchored by centered 8-pointed Tajik star.
 */
export function AtlasOrnamentDivider({
  className = '',
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const patternId = useId();
  const lineTone = tone === 'dark' ? 'rgba(245, 193, 92, 0.28)' : 'rgba(13, 92, 84, 0.22)';
  const accentEmerald = tone === 'dark' ? '#2DD4BF' : '#0D5C54';
  const accentGold = tone === 'dark' ? '#F5C15C' : '#C48422';
  const accentPomegranate = tone === 'dark' ? '#FB7185' : '#9E2A2B';
  const accentLapis = tone === 'dark' ? '#60A5FA' : '#1D3E6E';

  return (
    <div
      className={`relative w-full py-2 flex items-center justify-center overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg className="w-full h-5 block" viewBox="0 0 1200 20" preserveAspectRatio="none" fill="none">
        <defs>
          <pattern id={patternId} width="80" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M0 10 L10 3 L20 10 L30 17 L40 10 L50 3 L60 10 L70 17 L80 10"
              stroke={accentEmerald}
              strokeOpacity="0.35"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M0 10 L10 17 L20 10 L30 3 L40 10 L50 17 L60 10 L70 3 L80 10"
              stroke={accentGold}
              strokeOpacity="0.45"
              strokeWidth="1"
              fill="none"
            />
            {/* Signature Abrbandi ikat lozenge */}
            <polygon points="20,6 24,10 20,14 16,10" fill={accentPomegranate} fillOpacity="0.42" />
            <polygon points="60,6 64,10 60,14 56,10" fill={accentLapis} fillOpacity="0.38" />
            <circle cx="40" cy="10" r="1.6" fill={accentGold} fillOpacity="0.85" />
          </pattern>
        </defs>
        <line x1="0" y1="10" x2="1200" y2="10" stroke={lineTone} strokeWidth="0.75" />
        <rect x="0" y="0" width="1200" height="20" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Volumetric 3D-inspired Tajik Suzani Corner Medallions for showcase frames.
 */
export function SuzaniCornerMedallions({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Top-left gold & emerald ganch rosette */}
      <svg
        viewBox="0 0 64 64"
        className="absolute top-2.5 left-2.5 w-8 h-8 opacity-75 drop-shadow-xs"
        fill="none"
      >
        <path
          d="M4 30 V10 C4 6.686 6.686 4 10 4 H30"
          stroke="#F5C15C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="13" cy="13" r="4.5" stroke="#F5C15C" strokeWidth="1.1" fill="#0D5C54" fillOpacity="0.35" />
        <circle cx="13" cy="13" r="1.6" fill="#F5C15C" />
      </svg>

      {/* Bottom-right matching rosette */}
      <svg
        viewBox="0 0 64 64"
        className="absolute bottom-2.5 right-2.5 w-8 h-8 opacity-75 drop-shadow-xs rotate-180"
        fill="none"
      >
        <path
          d="M4 30 V10 C4 6.686 6.686 4 10 4 H30"
          stroke="#F5C15C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="13" cy="13" r="4.5" stroke="#F5C15C" strokeWidth="1.1" fill="#9E2A2B" fillOpacity="0.35" />
        <circle cx="13" cy="13" r="1.6" fill="#F5C15C" />
      </svg>
    </div>
  );
}
