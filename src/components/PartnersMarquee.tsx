import React, { useState } from 'react';
import { ExternalLink, Pause, Play } from 'lucide-react';
import type { Language, PartnerItem } from '../types';
import { PartnerLogo } from './PartnerEmblems';

interface PartnersMarqueeProps {
  partners: PartnerItem[];
  lang: Language;
  dataSaver: boolean;
}

const CATEGORY_LABELS: Record<Language, Record<PartnerItem['category'], string>> = {
  ru: {
    international: 'Международная организация',
    donor: 'Донор · Фонд',
    state: 'Государственный партнёр',
    civil_society: 'Гражданское общество',
  },
  tj: {
    international: 'Созмони байналмилалӣ',
    donor: 'Донор · Бунёд',
    state: 'Шарики давлатӣ',
    civil_society: 'Ҷомеаи шаҳрвандӣ',
  },
  en: {
    international: 'International Agency',
    donor: 'Donor · Foundation',
    state: 'State Partner',
    civil_society: 'Civil Society',
  },
};

export function PartnersMarquee({ partners, lang, dataSaver }: PartnersMarqueeProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [manualPaused, setManualPaused] = useState(false);

  const getPartnerName = (p: PartnerItem) =>
    lang === 'tj' ? p.nameTj : lang === 'en' ? p.nameEn : p.nameRu;

  const isValidExternalUrl = (url?: string) =>
    Boolean(url && (url.startsWith('https://') || url.startsWith('http://')));

  const renderCard = (partner: PartnerItem, keySuffix: string) => {
    const partnerName = getPartnerName(partner);
    const isActive = selectedId === partner.id;
    const hasLink = isValidExternalUrl(partner.websiteUrl);

    return (
      <div
        key={`${partner.id}-${keySuffix}`}
        onClick={() => setSelectedId((prev) => (prev === partner.id ? null : partner.id))}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedId((prev) => (prev === partner.id ? null : partner.id));
          }
        }}
        role="button"
        tabIndex={0}
        aria-pressed={isActive}
        className={`group relative rounded-2xl border px-5 py-4 flex items-center gap-4 transition-all duration-200 ease-out cursor-pointer select-none ${
          dataSaver ? 'w-full' : 'w-64 sm:w-72 shrink-0'
        } ${
          isActive
            ? 'bg-white border-[#0D5C54] ring-2 ring-[#0D5C54]/20 -translate-y-1 shadow-md'
            : 'bg-[#FAF7F2]/85 border-stone-200/90 hover:bg-white hover:border-[#0D5C54] hover:-translate-y-1.5 hover:shadow-md'
        }`}
      >
        <PartnerLogo
          emblemKey={partner.emblemKey}
          logoUrl={partner.logoUrl}
          shortCode={partner.shortCode}
          name={partnerName}
          active={isActive}
        />

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold tracking-wider text-stone-500 group-hover:text-[#0D5C54] transition-colors truncate">
              {partner.shortCode}
            </span>
            {hasLink && (
              <a
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${partnerName} (${partner.websiteUrl})`}
                className="text-stone-400 hover:text-[#0D5C54] transition-colors p-0.5 shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <div className="text-xs sm:text-sm font-bold text-stone-900 leading-snug line-clamp-2">
            {partnerName}
          </div>
          <div className="text-[11px] text-stone-500 truncate">
            {CATEGORY_LABELS[lang][partner.category]}
          </div>
        </div>
      </div>
    );
  };

  // Data Saver Mode: Calm static responsive grid with zero animation
  if (dataSaver) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {partners.map((partner) => renderCard(partner, 'static'))}
      </div>
    );
  }

  const isPaused = manualPaused || selectedId !== null;
  const pauseLabel =
    lang === 'tj'
      ? isPaused
        ? 'Идомаи ҳаракат'
        : 'Таваққуф'
      : lang === 'en'
        ? isPaused
          ? 'Resume strip'
          : 'Pause strip'
        : isPaused
          ? 'Возобновить ленту'
          : 'Приостановить ленту';

  return (
    <div className="space-y-3">
      <div className="partners-marquee-viewport py-2">
        <div className="partners-marquee-track" data-paused={isPaused ? 'true' : 'false'}>
          <div className="flex items-stretch gap-4 pr-4">
            {partners.map((partner) => renderCard(partner, 'a'))}
          </div>
          <div className="flex items-stretch gap-4 pr-4" aria-hidden="true">
            {partners.map((partner) => renderCard(partner, 'b'))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 text-xs text-stone-500">
        <span>
          {lang === 'tj'
            ? 'Барои дидани тафсилот болои нишон пахш кунед'
            : lang === 'en'
              ? 'Hover or tap any partner card to pause and inspect'
              : 'Наведите курсор или нажмите на логотип для паузы и перехода'}
        </span>
        <button
          type="button"
          onClick={() => {
            if (selectedId) setSelectedId(null);
            setManualPaused((prev) => !prev);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-stone-200 bg-[#FAF7F2] hover:bg-white text-stone-700 hover:text-[#0D5C54] transition-colors cursor-pointer shrink-0"
        >
          {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          <span>{pauseLabel}</span>
        </button>
      </div>
    </div>
  );
}
