import React, { useMemo, useState } from 'react';
import { MapPin, Phone, Users } from 'lucide-react';
import { DEFAULT_SITE_CONFIG, REGIONAL_HUBS } from '../data/ngoData';
import type { DistrictReachItem, Language, RegionalHubItem, SiteConfigData } from '../types';

interface DistrictGeometry {
  id: string;
  path: string;
  pinX: number;
  pinY: number;
  labelX: number;
  labelY: number;
  labelAnchor?: 'start' | 'middle' | 'end';
  shortLabel: Record<Language, string>;
}

/**
 * Stylized geographic territories of Sughd Region (North, Fergana East, Syr Darya Core, Zeravshan Valley)
 * drawn on an editorial 560x380 vector coordinate system.
 */
const SUGHD_MAP_DISTRICTS: DistrictGeometry[] = [
  {
    id: 'asht',
    path: 'M322,34 L388,22 L428,46 L418,108 L366,118 L314,88 Z',
    pinX: 374,
    pinY: 66,
    labelX: 374,
    labelY: 50,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Ашт', tj: 'Ашт', en: 'Asht' },
  },
  {
    id: 'b-ghafurov',
    path: 'M294,94 L366,118 L382,164 L328,196 L284,160 Z',
    pinX: 334,
    pinY: 146,
    labelX: 344,
    labelY: 136,
    labelAnchor: 'start',
    shortLabel: { ru: 'Б. Гафуров', tj: 'Б. Ғафуров', en: 'B. Ghafurov' },
  },
  {
    id: 'khujand-hq',
    path: 'M278,124 L318,122 L326,154 L286,162 Z',
    pinX: 302,
    pinY: 142,
    labelX: 302,
    labelY: 114,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
  },
  {
    id: 'kanibadam',
    path: 'M382,118 L452,102 L476,144 L444,174 L386,164 Z',
    pinX: 430,
    pinY: 138,
    labelX: 430,
    labelY: 123,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Канибадам', tj: 'Конибодом', en: 'Kanibadam' },
  },
  {
    id: 'isfara',
    path: 'M434,170 L492,150 L534,186 L516,226 L450,214 Z',
    pinX: 486,
    pinY: 188,
    labelX: 486,
    labelY: 173,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Исфара', tj: 'Исфара', en: 'Isfara' },
  },
  {
    id: 'jabbor-rasulov',
    path: 'M252,154 L298,162 L308,204 L256,204 L242,176 Z',
    pinX: 274,
    pinY: 182,
    labelX: 274,
    labelY: 201,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Дж. Расулов', tj: 'Ҷ. Расулов', en: 'J. Rasulov' },
  },
  {
    id: 'spitamen',
    path: 'M192,140 L254,146 L256,192 L202,196 L180,170 Z',
    pinX: 222,
    pinY: 168,
    labelX: 212,
    labelY: 152,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Спитамен', tj: 'Спитамен', en: 'Spitamen' },
  },
  {
    id: 'istaravshan',
    path: 'M184,196 L264,202 L276,252 L212,262 L172,232 Z',
    pinX: 226,
    pinY: 228,
    labelX: 226,
    labelY: 214,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Истаравшан', tj: 'Истаравшан', en: 'Istaravshan' },
  },
  {
    id: 'mastchoh-mountain',
    path: 'M278,224 L374,218 L398,268 L338,308 L268,284 Z',
    pinX: 332,
    pinY: 262,
    labelX: 332,
    labelY: 247,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Горная Матча', tj: 'Мастчоҳи Кӯҳӣ', en: 'Mastchoh' },
  },
  {
    id: 'ayni',
    path: 'M162,258 L272,254 L286,312 L222,344 L148,314 Z',
    pinX: 218,
    pinY: 298,
    labelX: 218,
    labelY: 284,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Айни', tj: 'Айнӣ', en: 'Ayni' },
  },
  {
    id: 'panjakent',
    path: 'M46,246 L160,256 L154,322 L84,344 L30,300 Z',
    pinX: 102,
    pinY: 294,
    labelX: 102,
    labelY: 279,
    labelAnchor: 'middle',
    shortLabel: { ru: 'Пенджикент', tj: 'Панҷакент', en: 'Panjakent' },
  },
];

interface ResolvedDistrictMeta {
  id: string;
  name: string;
  count: number;
  program: string;
  color: string;
  hotline: string;
  addressOrDesk: string;
  role: string;
  isHq?: boolean;
  isKhatlon?: boolean;
}

interface SughdInteractiveMapProps {
  siteConfig: SiteConfigData;
  lang: Language;
  selectedHubId: string;
  onSelectHubId: (id: string) => void;
  beneficiariesUnit: string;
  mapTitle: string;
  hoverHint: string;
  dataSaver?: boolean;
}

export const SughdInteractiveMap: React.FC<SughdInteractiveMapProps> = ({
  siteConfig,
  lang,
  selectedHubId,
  onSelectHubId,
  beneficiariesUnit,
  mapTitle,
  hoverHint,
  dataSaver = false,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId || selectedHubId || 'khujand-hq';

  // Resolve live metrics and editable program descriptions from Firestore siteConfig + fallback hubs
  const resolveDistrict = useMemo(() => {
    const configItems = siteConfig.districtDistribution || [];
    const defaultItems = DEFAULT_SITE_CONFIG.districtDistribution;
    const hubMap = new Map<string, RegionalHubItem>(REGIONAL_HUBS.map((h) => [h.id, h]));

    const byId = new Map<string, ResolvedDistrictMeta>();

    // Populate from core regional hubs + matching config overrides
    REGIONAL_HUBS.forEach((hub) => {
      const cfgMatch = configItems.find((d) => d.id === hub.id);
      const defMatch = defaultItems.find((d) => d.id === hub.id);
      const legacyShared =
        hub.id === 'khujand-hq'
          ? configItems.find((d) => d.id === 'khujand-ghafurov')
          : undefined;

      const count =
        cfgMatch?.count ??
        (legacyShared ? Math.round(legacyShared.count * 0.6) : defMatch?.count ?? 180);

      const programText =
        cfgMatch?.program?.[lang] ||
        defMatch?.program?.[lang] ||
        hub.focus[lang];

      byId.set(hub.id, {
        id: hub.id,
        name: cfgMatch?.label?.[lang] || hub.name[lang],
        count,
        program: programText,
        color:
          cfgMatch?.color ||
          (hub.isHeadquarters ? '#C48422' : hub.region === 'khatlon' ? '#1D3E6E' : '#0D5C54'),
        hotline: hub.hotline,
        addressOrDesk: hub.addressOrDesk[lang],
        role: hub.role[lang],
        isHq: hub.isHeadquarters,
        isKhatlon: hub.region === 'khatlon',
      });
    });

    // Include any extra custom districts created by Super-Admin in configItems
    const extraCustom: DistrictReachItem[] = configItems.filter(
      (d) => !hubMap.has(d.id) && d.id !== 'khujand-ghafurov'
    );

    extraCustom.forEach((d) => {
      byId.set(d.id, {
        id: d.id,
        name: d.label[lang] || d.label.ru,
        count: d.count,
        program: d.program?.[lang] || d.program?.ru || '',
        color: d.color || '#0D5C54',
        hotline: siteConfig.contactPhone1,
        addressOrDesk: siteConfig.contactAddress[lang],
        role: lang === 'tj' ? 'Минтақаи барномавӣ' : lang === 'en' ? 'Program District' : 'Программный район',
      });
    });

    return { byId, extraCustom };
  }, [siteConfig, lang]);

  const activeMeta: ResolvedDistrictMeta =
    resolveDistrict.byId.get(activeId) ||
    resolveDistrict.byId.get('khujand-hq') || {
      id: 'khujand-hq',
      name: REGIONAL_HUBS[0].name[lang],
      count: 450,
      program: REGIONAL_HUBS[0].focus[lang],
      color: '#C48422',
      hotline: siteConfig.contactPhone1,
      addressOrDesk: REGIONAL_HUBS[0].addressOrDesk[lang],
      role: REGIONAL_HUBS[0].role[lang],
      isHq: true,
    };

  const handleSelectDistrict = (id: string) => {
    onSelectHubId(id);
    setHoveredId(id);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-stone-900">{mapTitle}</div>
        <span className="text-[11px] text-stone-500">{hoverHint}</span>
      </div>

      {/* Main Vector Map Canvas */}
      <div className="relative rounded-2xl bg-[#FAF7F2] border border-stone-200/90 overflow-hidden shadow-xs">
        <svg
          viewBox="0 0 560 375"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={mapTitle}
        >
          <defs>
            <linearGradient id="sughdValleyGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF7F2" />
              <stop offset="100%" stopColor="#EFE7D8" />
            </linearGradient>
            <pattern id="sughdMapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#0D5C54" strokeOpacity="0.06" strokeWidth="0.7" />
            </pattern>
          </defs>

          <rect width="560" height="375" fill="url(#sughdValleyGlow)" />
          <rect width="560" height="375" fill="url(#sughdMapGrid)" />

          {/* Stylized Topographic Title & Compass */}
          <g transform="translate(22, 24)" aria-hidden="true">
            <text x="0" y="10" fontSize="11" fontWeight="800" fill="#0D5C54" letterSpacing="1.6">
              {lang === 'tj' ? 'ВИЛОЯТИ СУҒД' : lang === 'en' ? 'SUGHD REGION' : 'СОГДИЙСКАЯ ОБЛАСТЬ'}
            </text>
            <text x="0" y="24" fontSize="8.5" fontWeight="600" fill="#9E2A2B" opacity="0.85">
              {lang === 'tj'
                ? '18 шаҳру ноҳия · Қаламрави фаъолият'
                : lang === 'en'
                  ? 'Northern Tajikistan · Legal & Social Outreach'
                  : 'Северный Таджикистан · Правовой и социальный охват'}
            </text>
          </g>

          {/* Stylized Tajik 8-Pointed Compass Rose top-right */}
          <g transform="translate(514, 38)" opacity="0.7" aria-hidden="true">
            <circle cx="0" cy="0" r="15" stroke="#C48422" strokeWidth="0.8" fill="none" strokeDasharray="2 2" />
            <rect x="-7" y="-7" width="14" height="14" stroke="#0D5C54" strokeWidth="1" fill="none" />
            <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" stroke="#C48422" strokeWidth="1" fill="none" />
            <text x="0" y="-19" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0D5C54">
              N
            </text>
          </g>

          {/* Stylized Syr Darya River flowing west across Fergana-Khujand-Spitamen */}
          <path
            d="M486,126 Q420,148 358,136 T274,158 T176,156"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="3.5"
            strokeLinecap="round"
            aria-hidden="true"
          />

          {/* Stylized Zeravshan River across Mountain Mastchoh, Ayni, Panjakent */}
          <path
            d="M366,272 Q294,284 224,296 T40,282"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.38"
            strokeWidth="2.8"
            strokeLinecap="round"
            aria-hidden="true"
          />

          {/* Interactive Sughd District Polygons */}
          {SUGHD_MAP_DISTRICTS.map((geo) => {
            const isSelected = activeId === geo.id;
            const meta = resolveDistrict.byId.get(geo.id);
            const isHq = geo.id === 'khujand-hq';

            const fillColor = isSelected
              ? isHq
                ? '#C48422'
                : '#0D5C54'
              : isHq
                ? '#F6E5C0'
                : '#DCECE7';

            const strokeColor = isSelected
              ? isHq
                ? '#8F5D10'
                : '#073B35'
              : isHq
                ? '#C48422'
                : '#0D5C54';

            return (
              <g
                key={geo.id}
                className="cursor-pointer group focus:outline-none"
                role="button"
                tabIndex={0}
                aria-label={`${meta?.name || geo.shortLabel[lang]} (${meta?.count || 0} ${beneficiariesUnit})`}
                onMouseEnter={() => setHoveredId(geo.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleSelectDistrict(geo.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectDistrict(geo.id);
                  }
                }}
              >
                <path
                  d={geo.path}
                  fill={fillColor}
                  fillOpacity={isSelected ? 0.92 : 0.78}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 2 : 1.15}
                  strokeLinejoin="round"
                  className={dataSaver ? '' : 'transition-all duration-200 hover:fill-[#0D5C54]/75'}
                />

                {/* Active pulse ring */}
                {isSelected && !dataSaver && (
                  <circle
                    cx={geo.pinX}
                    cy={geo.pinY}
                    r="11"
                    fill={isHq ? '#F5C15C' : '#14B8A6'}
                    fillOpacity="0.28"
                  />
                )}

                {/* Marker node */}
                <circle
                  cx={geo.pinX}
                  cy={geo.pinY}
                  r={isHq ? 5.2 : isSelected ? 4.8 : 3.6}
                  fill={isSelected ? '#F5C15C' : isHq ? '#C48422' : '#0D5C54'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />

                {/* District label */}
                <text
                  x={geo.labelX}
                  y={geo.labelY}
                  textAnchor={geo.labelAnchor || 'middle'}
                  fontSize={isHq || isSelected ? '9.2' : '8.2'}
                  fontWeight={isHq || isSelected ? '800' : '700'}
                  fill={isSelected ? '#FFFFFF' : '#1C1917'}
                  style={{
                    paintOrder: 'stroke',
                    stroke: isSelected ? '#073530' : '#FAF7F2',
                    strokeWidth: isSelected ? '2.4px' : '2.2px',
                    strokeLinejoin: 'round',
                  }}
                >
                  {geo.shortLabel[lang]}
                </text>
              </g>
            );
          })}

          {/* Corner Inset Badge for Khatlon (Kulob & Khovaling — English Access Hub) */}
          {(() => {
            const isSelected = activeId === 'kulob-khovaling';
            const khatlonMeta = resolveDistrict.byId.get('kulob-khovaling');
            return (
              <g
                transform="translate(382, 276)"
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                aria-label={`${khatlonMeta?.name || 'Kulob & Khovaling'} (${khatlonMeta?.count || 230} ${beneficiariesUnit})`}
                onMouseEnter={() => setHoveredId('kulob-khovaling')}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleSelectDistrict('kulob-khovaling')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectDistrict('kulob-khovaling');
                  }
                }}
              >
                <rect
                  x="0"
                  y="0"
                  width="156"
                  height="78"
                  rx="10"
                  fill={isSelected ? '#1D3E6E' : '#FFFFFF'}
                  fillOpacity={isSelected ? 0.96 : 0.9}
                  stroke={isSelected ? '#C48422' : '#1D3E6E'}
                  strokeWidth={isSelected ? 2 : 1.1}
                  strokeDasharray={isSelected ? 'none' : '3 2'}
                />
                <text
                  x="12"
                  y="20"
                  fontSize="7.8"
                  fontWeight="700"
                  fill={isSelected ? '#F5C15C' : '#1D3E6E'}
                  letterSpacing="0.8"
                >
                  {lang === 'tj' ? 'ВИЛОЯТИ ХАТЛОН' : lang === 'en' ? 'KHATLON HUB' : 'ХАТЛОНСКАЯ ОБЛ.'}
                </text>
                <circle cx="18" cy="40" r="4.2" fill="#C48422" stroke="#FFFFFF" strokeWidth="1.2" />
                <text
                  x="28"
                  y="43"
                  fontSize="9.5"
                  fontWeight="800"
                  fill={isSelected ? '#FFFFFF' : '#1C1917'}
                >
                  {lang === 'tj' ? 'Кӯлоб · Ховалинг' : lang === 'en' ? 'Kulob · Khovaling' : 'Куляб · Ховалинг'}
                </text>
                <text
                  x="12"
                  y="62"
                  fontSize="8.2"
                  fontWeight="600"
                  fill={isSelected ? '#E7E5E4' : '#57534E'}
                >
                  English Access · {khatlonMeta?.count ?? 230} {beneficiariesUnit}
                </text>
              </g>
            );
          })()}
        </svg>

        {/* Live Floating / Docked Interactive Detail Card synced with siteConfig.districtDistribution */}
        <div
          key={activeMeta.id}
          className={`bg-white/95 backdrop-blur-sm border-t border-stone-200 p-4 sm:p-5 space-y-2.5 ${
            dataSaver ? '' : 'animate-map-popup'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: activeMeta.color }}
              />
              <span className="text-sm sm:text-base font-bold text-stone-900 font-editorial truncate">
                {activeMeta.name}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0D5C54]/10 border border-[#0D5C54]/20 text-xs font-bold text-[#0D5C54] tabular-nums shrink-0">
              <Users className="w-3.5 h-3.5" />
              <span>
                {activeMeta.count.toLocaleString()} {beneficiariesUnit}
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            {activeMeta.program}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 text-[11px] text-stone-500 border-t border-stone-100">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C48422] shrink-0" />
              <span>{activeMeta.addressOrDesk}</span>
            </span>
            <a
              href={`tel:${activeMeta.hotline.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1 font-mono font-bold text-[#0D5C54] hover:underline tabular-nums shrink-0"
            >
              <Phone className="w-3 h-3" />
              <span>{activeMeta.hotline}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Extra Custom Districts added via Super-Admin Panel */}
      {resolveDistrict.extraCustom.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {resolveDistrict.extraCustom.map((extra) => {
            const isActive = activeId === extra.id;
            return (
              <button
                key={extra.id}
                type="button"
                onClick={() => handleSelectDistrict(extra.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0D5C54] text-white border-[#0D5C54]'
                    : 'bg-[#FAF7F2] text-stone-700 border-stone-200 hover:border-[#0D5C54]/50'
                }`}
              >
                {extra.label[lang] || extra.label.ru} · {extra.count.toLocaleString()}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
