import React, { useState } from 'react';
import type { PartnerEmblemKey } from '../types';

interface PartnerLogoProps {
  emblemKey: PartnerEmblemKey;
  logoUrl?: string;
  shortCode: string;
  name: string;
  active?: boolean;
}

export function PartnerLogo({
  emblemKey,
  logoUrl,
  shortCode,
  name,
  active = false,
}: PartnerLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const colorStateClass = active
    ? 'grayscale-0 opacity-100 scale-105'
    : 'grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-focus-within:grayscale-0 group-focus-within:opacity-100 group-hover:scale-105';

  const safeLogoUrl =
    logoUrl &&
    (logoUrl.startsWith('data:image/') ||
      logoUrl.startsWith('https://') ||
      logoUrl.startsWith('http://') ||
      logoUrl.startsWith('./'))
      ? logoUrl
      : '';

  if (safeLogoUrl && !imgFailed) {
    return (
      <div className="h-14 w-14 flex items-center justify-center shrink-0">
        <img
          src={safeLogoUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`max-h-12 max-w-12 object-contain transition-all duration-200 ${colorStateClass}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`h-14 w-14 flex items-center justify-center shrink-0 transition-all duration-200 ${colorStateClass}`}
      aria-hidden="true"
    >
      <PartnerVectorEmblem emblemKey={emblemKey} shortCode={shortCode} />
    </div>
  );
}

function PartnerVectorEmblem({
  emblemKey,
  shortCode,
}: {
  emblemKey: PartnerEmblemKey;
  shortCode: string;
}) {
  switch (emblemKey) {
    case 'un':
    case 'unifem': {
      const color = emblemKey === 'unifem' ? '#0284C7' : '#009EDB';
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          {/* Symmetrical UN olive branches */}
          <path
            d="M19 46C11 39 9 27 14 17M45 46C53 39 55 27 50 17"
            fill="none"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M15 24c-3 1-5 3-5 5 3 0 5-1 6-3M14 32c-3 1-5 3-5 5 3 0 5-1 6-3M16 40c-2 2-3 4-3 6 3-1 5-2 6-4"
            fill={color}
            opacity="0.85"
          />
          <path
            d="M49 24c3 1 5 3 5 5-3 0-5-1-6-3M50 32c3 1 5 3 5 5-3 0-5-1-6-3M48 40c2 2 3 4 3 6-3-1-5-2-6-4"
            fill={color}
            opacity="0.85"
          />
          <path
            d="M23 50c3 2 6 3 9 3s6-1 9-3"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Polar globe projection */}
          <circle cx="32" cy="29" r="13.5" fill="none" stroke={color} strokeWidth="1.9" />
          <circle cx="32" cy="29" r="8.5" fill="none" stroke={color} strokeWidth="1.3" />
          <circle cx="32" cy="29" r="3.5" fill="none" stroke={color} strokeWidth="1.2" />
          <path
            d="M32 15.5v27M18.5 29h27M22.5 19.5l19 19M41.5 19.5l-19 19"
            stroke={color}
            strokeWidth="1.15"
            opacity="0.9"
          />
          {emblemKey === 'unifem' && (
            <circle cx="32" cy="29" r="2.2" fill="#0F766E" />
          )}
        </svg>
      );
    }

    case 'iom': {
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="24" fill="#EFF6FF" stroke="#0033A0" strokeWidth="2" />
          {/* Olive wreath base */}
          <path
            d="M17 44c-5-6-6-16-2-24M47 44c5-6 6-16 2-24"
            fill="none"
            stroke="#0033A0"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Globe & interlocking migration curves */}
          <circle cx="32" cy="30" r="11.5" fill="none" stroke="#0033A0" strokeWidth="1.9" />
          <ellipse cx="32" cy="30" rx="5.5" ry="11.5" fill="none" stroke="#0033A0" strokeWidth="1.3" />
          <path d="M20.5 30h23M22.5 24h19M22.5 36h19" stroke="#0033A0" strokeWidth="1.2" />
          <path
            d="M16 49h32"
            stroke="#009EDB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    case 'osce': {
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          {/* OSCE outer shield ring & laurel */}
          <circle cx="32" cy="32" r="23" fill="#F0F7FF" stroke="#004A99" strokeWidth="2" />
          <path
            d="M16 42c-3-5-3-14 1-20M48 42c3-5 3-14-1-20"
            fill="none"
            stroke="#004A99"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="12" fill="#004A99" />
          <circle cx="32" cy="32" r="8.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          <ellipse cx="32" cy="32" rx="4" ry="8.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M23.5 32h17" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      );
    }

    case 'undp': {
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <rect x="14" y="10" width="36" height="44" rx="5" fill="#0468B1" />
          <path
            d="M21 18h22M21 46h22"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            opacity="0.65"
          />
          {/* UN olive globe crest inside banner */}
          <circle cx="32" cy="31" r="9" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <ellipse cx="32" cy="31" rx="4.2" ry="9" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M23 31h18M24.5 26.5h15M24.5 35.5h15" stroke="#FFFFFF" strokeWidth="1.1" />
          <path
            d="M19 39c-2-4-2-11 1-15M45 39c2-4 2-11-1-15"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    case 'eu': {
      const stars = Array.from({ length: 12 }, (_, idx) => {
        const angle = (idx * 30 - 90) * (Math.PI / 180);
        const cx = 32 + 15.5 * Math.cos(angle);
        const cy = 32 + 15.5 * Math.sin(angle);
        return { cx, cy };
      });
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="24" fill="#003399" />
          <circle cx="32" cy="32" r="22" fill="none" stroke="#FFCC00" strokeWidth="0.7" opacity="0.4" />
          {stars.map((pos, i) => (
            <polygon
              key={i}
              points="0,-3.2 0.9,-1 3.2,-1 1.4,0.4 2,2.7 0,1.4 -2,2.7 -1.4,0.4 -3.2,-1 -0.9,-1"
              transform={`translate(${pos.cx.toFixed(2)}, ${pos.cy.toFixed(2)})`}
              fill="#FFCC00"
            />
          ))}
        </svg>
      );
    }

    case 'usaid': {
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="23.5" fill="#FFFFFF" stroke="#002F6C" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="19" fill="#002F6C" />
          {/* Diplomatic handshake / solidarity arch */}
          <path
            d="M19 33c3.5-4.5 8-6 13-3 5-3 9.5-1.5 13 3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M23 38h18"
            stroke="#BA0C2F"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M25 22h14M28 18h8" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    }

    case 'akf': {
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          {/* Geometric 8-pointed rosette crest */}
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="2"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="2"
            transform="rotate(45 32 32)"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <circle cx="32" cy="32" r="10.5" fill="#ECFDF5" stroke="#047857" strokeWidth="2" />
          <circle cx="32" cy="32" r="4" fill="#0F766E" />
        </svg>
      );
    }

    case 'sughd_gov':
    case 'women_committee':
    case 'migration_service':
    case 'dca': {
      const primary =
        emblemKey === 'sughd_gov'
          ? '#047857'
          : emblemKey === 'women_committee'
            ? '#0D9488'
            : emblemKey === 'migration_service'
              ? '#1D4ED8'
              : '#1E3A8A';
      const gold = '#D97706';
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          {/* Heraldic state shield */}
          <path
            d="M15 14h34v18c0 11.5-7.5 19.5-17 23-9.5-3.5-17-11.5-17-23V14z"
            fill="#F8FAFC"
            stroke={primary}
            strokeWidth="2.4"
          />
          {/* 7-star / crown motif */}
          <path
            d="M23 22l4.5-4.5L32 22l4.5-4.5L41 22"
            fill="none"
            stroke={gold}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="34" r="7" fill="none" stroke={primary} strokeWidth="1.8" />
          <path d="M22 44c3 2 6.5 3 10 3s7-1 10-3" stroke={gold} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    }

    case 'sdf':
    case 'tiroz_fidokor': {
      const accent = emblemKey === 'tiroz_fidokor' ? '#D97706' : '#0F766E';
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="22" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2" />
          <circle cx="32" cy="21" r="4" fill={accent} />
          <circle cx="22" cy="38" r="4" fill="#0F766E" />
          <circle cx="42" cy="38" r="4" fill="#0F766E" />
          <path
            d="M32 25l-8 10M32 25l8 10M26 38h12"
            stroke="#0F766E"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    case 'custom':
    default: {
      const label = (shortCode || 'NGO').slice(0, 4).toUpperCase();
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="22" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="17" fill="none" stroke="#D97706" strokeWidth="1.2" strokeDasharray="3 2" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#0F766E"
            fontFamily="Manrope, sans-serif"
          >
            {label}
          </text>
        </svg>
      );
    }
  }
}
