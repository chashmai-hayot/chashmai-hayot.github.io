import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Mail, Phone, Quote, X } from 'lucide-react';
import type { Language, TeamDepartment, TeamMemberItem } from '../types';

export const TEAM_DEPARTMENT_LABELS: Record<Language, Record<TeamDepartment, string>> = {
  ru: {
    leadership: 'Руководство',
    legal: 'Правовая защита',
    projects: 'Проектный менеджмент',
    finance: 'Финансы и аудит',
    it: 'IT и цифровизация',
    programs: 'Координация программ',
    volunteers: 'Волонтёрский корпус',
  },
  tj: {
    leadership: 'Роҳбарият',
    legal: 'Ҳифзи ҳуқуқӣ',
    projects: 'Идоракунии лоиҳаҳо',
    finance: 'Молия ва аудит',
    it: 'IT ва рақамикунонӣ',
    programs: 'Ҳамоҳангсозии барномаҳо',
    volunteers: 'Корпуси волонтёрон',
  },
  en: {
    leadership: 'Leadership',
    legal: 'Legal Protection',
    projects: 'Project Management',
    finance: 'Finance & Audit',
    it: 'IT & Digitalization',
    programs: 'Program Coordination',
    volunteers: 'Volunteer Corps',
  },
};

export function TeamAvatar({
  photoUrl,
  name,
  initials,
  size = 'md',
  zoomOnHover = false,
}: {
  photoUrl?: string;
  name: string;
  initials: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  zoomOnHover?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const safeUrl =
    photoUrl &&
    (photoUrl.startsWith('data:image/') ||
      photoUrl.startsWith('https://') ||
      photoUrl.startsWith('http://') ||
      photoUrl.startsWith('./'))
      ? photoUrl
      : '';

  const sizeClass =
    size === 'sm'
      ? 'w-12 h-12 text-sm'
      : size === 'lg'
        ? 'w-20 h-20 text-xl'
        : size === 'xl'
          ? 'w-24 h-24 text-2xl'
          : 'w-16 h-16 text-base';

  return (
    <div
      className={`${sizeClass} relative rounded-full overflow-hidden shrink-0 ring-2 ring-[#C48422]/45 ring-offset-2 ring-offset-[#FAF7F2] bg-gradient-to-br from-[#073530] via-[#0D5C54] to-[#1D3E6E] flex items-center justify-center text-white font-editorial font-bold select-none`}
    >
      {safeUrl && !imgFailed ? (
        <img
          src={safeUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-200 ease-out ${
            zoomOnHover ? 'group-hover:scale-105' : ''
          }`}
        />
      ) : (
        <span aria-hidden="true" className="tracking-wide">
          {initials || 'ЧҲ'}
        </span>
      )}
    </div>
  );
}

interface TeamSectionProps {
  members: TeamMemberItem[];
  lang: Language;
  title: string;
  subtitle: string;
  dataSaver: boolean;
  onSelectMember: (member: TeamMemberItem) => void;
}

export function TeamSection({
  members,
  lang,
  title,
  subtitle,
  dataSaver,
  onSelectMember,
}: TeamSectionProps) {
  const [deptFilter, setDeptFilter] = useState<'all' | TeamDepartment>('all');
  const [revealed, setRevealed] = useState<boolean>(dataSaver);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (dataSaver) {
      setRevealed(true);
      return;
    }
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }
    const node = gridRef.current;
    if (!node) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [dataSaver]);

  const availableDepartments = useMemo(() => {
    const order: TeamDepartment[] = [
      'leadership',
      'projects',
      'legal',
      'finance',
      'it',
      'programs',
      'volunteers',
    ];
    const present = new Set(members.map((m) => m.department));
    return order.filter((dept) => present.has(dept));
  }, [members]);

  const filteredMembers = useMemo(() => {
    const sorted = [...members].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
    if (deptFilter === 'all') return sorted;
    return sorted.filter((m) => m.department === deptFilter);
  }, [members, deptFilter]);

  const allLabel = lang === 'tj' ? 'Ҳама' : lang === 'en' ? 'All Experts' : 'Вся команда';
  const detailsLabel =
    lang === 'tj' ? 'Маълумоти пурра' : lang === 'en' ? 'Full profile' : 'Подробнее';
  const swipeHint =
    lang === 'tj'
      ? 'Барои дидани мутахассисон ба тараф лағжонед →'
      : lang === 'en'
        ? 'Swipe horizontally to explore team members →'
        : 'Листайте карточки вбок на телефоне →';

  const getName = (m: TeamMemberItem) =>
    lang === 'tj' ? m.nameTj : lang === 'en' ? m.nameEn : m.nameRu;
  const getRole = (m: TeamMemberItem) =>
    lang === 'tj' ? m.roleTj : lang === 'en' ? m.roleEn : m.roleRu;
  const getBio = (m: TeamMemberItem) =>
    lang === 'tj' ? m.bioTj : lang === 'en' ? m.bioEn : m.bioRu;

  return (
    <div className="space-y-8" ref={gridRef}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 font-editorial mb-2">
            {title}
          </h3>
          <p className="text-sm sm:text-base text-stone-600">{subtitle}</p>
        </div>

        {/* Interactive Department Filter */}
        {availableDepartments.length > 1 && (
          <div className="flex flex-wrap items-center gap-1 p-1 bg-white/80 border border-stone-200/80 rounded-xl w-fit">
            <button
              type="button"
              onClick={() => setDeptFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                deptFilter === 'all'
                  ? 'bg-[#0D5C54] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {allLabel}
            </button>
            {availableDepartments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDeptFilter(dept)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  deptFilter === dept
                    ? 'bg-[#0D5C54] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {TEAM_DEPARTMENT_LABELS[lang][dept]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Responsive Grid (3-4 cols on desktop, horizontal swipe on mobile unless Data Saver is active) */}
      <div
        className={
          dataSaver
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
            : 'flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5 sm:overflow-visible'
        }
      >
        {filteredMembers.map((member, index) => {
          const memberName = getName(member);
          const memberRole = getRole(member);
          const memberBio = getBio(member);
          const deptLabel = TEAM_DEPARTMENT_LABELS[lang][member.department];
          const delayMs = dataSaver ? 0 : Math.min(index * 45, 280);

          return (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember(member)}
              style={{ transitionDelay: `${delayMs}ms` }}
              className={`group text-left bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#0D5C54]/60 hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C54] ${
                dataSaver ? 'w-full' : 'w-[80vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none'
              } ${
                revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <TeamAvatar
                    photoUrl={member.photoUrl}
                    name={memberName}
                    initials={member.initials}
                    size="md"
                    zoomOnHover
                  />
                  <span className="inline-block text-[11px] font-semibold tracking-wide text-[#0D5C54] bg-[#0D5C54]/8 border border-[#0D5C54]/20 rounded-md px-2 py-0.5 shrink-0">
                    {deptLabel}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-stone-900 leading-snug group-hover:text-[#0D5C54] transition-colors">
                    {memberName}
                  </h4>
                  <p className="text-xs font-medium text-[#0D5C54] mt-1 leading-snug">
                    {memberRole}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-3">
                  {memberBio}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0D5C54] group-hover:text-[#C48422] transition-colors">
                <span>{detailsLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
            </button>
          );
        })}
      </div>

      {!dataSaver && filteredMembers.length > 1 && (
        <p className="text-xs text-stone-500 sm:hidden">{swipeHint}</p>
      )}
    </div>
  );
}

export function TeamMemberModal({
  member,
  lang,
  onClose,
}: {
  member: TeamMemberItem | null;
  lang: Language;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!member) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [member, onClose]);

  if (!member) return null;

  const name = lang === 'tj' ? member.nameTj : lang === 'en' ? member.nameEn : member.nameRu;
  const role = lang === 'tj' ? member.roleTj : lang === 'en' ? member.roleEn : member.roleRu;
  const bio = lang === 'tj' ? member.bioTj : lang === 'en' ? member.bioEn : member.bioRu;
  const quote = lang === 'tj' ? member.quoteTj : lang === 'en' ? member.quoteEn : member.quoteRu;
  const deptLabel = TEAM_DEPARTMENT_LABELS[lang][member.department];

  const experienceHeading =
    lang === 'tj'
      ? 'Таҷриба ва масъулият'
      : lang === 'en'
        ? 'Experience & Responsibilities'
        : 'Опыт и зона ответственности';
  const contactsHeading =
    lang === 'tj' ? 'Тамос барои ҳамкорӣ' : lang === 'en' ? 'Direct Contacts' : 'Контакты';

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={name}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-xl p-6 sm:p-8 space-y-6 animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <TeamAvatar
              photoUrl={member.photoUrl}
              name={name}
              initials={member.initials}
              size="xl"
            />
            <div className="min-w-0 space-y-1.5">
              <span className="inline-block text-[11px] font-semibold tracking-wide text-[#0D5C54] bg-[#0D5C54]/10 border border-[#0D5C54]/20 rounded-md px-2 py-0.5">
                {deptLabel}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-editorial leading-tight">
                {name}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#0D5C54]">{role}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold tracking-wider text-stone-500">
            {experienceHeading}
          </h4>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed whitespace-pre-line">
            {bio}
          </p>
        </div>

        {quote && (
          <blockquote className="py-4 border-y border-stone-200 space-y-2">
            <Quote className="w-4 h-4 text-[#C48422]" aria-hidden="true" />
            <p className="text-base sm:text-lg font-editorial italic text-stone-800 leading-relaxed">
              «{quote}»
            </p>
          </blockquote>
        )}

        {(member.contactEmail || member.contactPhone) && (
          <div className="bg-[#FAF7F2] border border-stone-200 rounded-xl p-4 space-y-2.5">
            <div className="text-xs font-semibold text-stone-500">{contactsHeading}</div>
            <div className="flex flex-wrap gap-4 text-sm">
              {member.contactEmail && (
                <a
                  href={`mailto:${member.contactEmail}`}
                  className="inline-flex items-center gap-2 text-[#0D5C54] hover:text-[#083D38] font-medium break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{member.contactEmail}</span>
                </a>
              )}
              {member.contactPhone && (
                <a
                  href={`tel:${member.contactPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-stone-800 hover:text-[#0D5C54] font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#0D5C54]" />
                  <span>{member.contactPhone}</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
