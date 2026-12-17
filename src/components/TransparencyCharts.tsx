import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, MapPin, PieChart, TrendingUp, Users } from 'lucide-react';
import type { Language, SiteConfigData } from '../types';
import { AnimatedCounter, usePrefersReducedMotion } from './Motion3D';
import { SuzaniRibbon } from './TajikMotifs';

interface TransparencyChartsProps {
  config: SiteConfigData;
  lang: Language;
  t: any;
  dataSaver?: boolean;
}

function getPeopleLabel(lang: Language): string {
  if (lang === 'tj') return 'нафар';
  if (lang === 'en') return 'people';
  return 'чел.';
}

export const TransparencyCharts: React.FC<TransparencyChartsProps> = ({
  config,
  lang,
  t,
  dataSaver = false,
}) => {
  const yearly = config.yearlyReach;
  const categories = config.aidCategories;
  const districts = config.districtDistribution;

  const [activeYearIdx, setActiveYearIdx] = useState<number>(Math.max(0, yearly.length - 1));
  const [activeSliceIdx, setActiveSliceIdx] = useState<number>(0);
  const [hoveredDistrictId, setHoveredDistrictId] = useState<string | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const skipMotion = dataSaver || reducedMotion;
  const [hasEntered, setHasEntered] = useState<boolean>(skipMotion);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skipMotion) {
      setHasEntered(true);
      return;
    }
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setHasEntered(true);
      return;
    }
    const node = wrapperRef.current;
    if (!node) {
      setHasEntered(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [skipMotion]);

  const safeYearIdx = Math.min(activeYearIdx, Math.max(0, yearly.length - 1));
  const safeSliceIdx = Math.min(activeSliceIdx, Math.max(0, categories.length - 1));

  const maxYearlyCount = useMemo(() => {
    const maxVal = Math.max(...yearly.map((y) => y.count), 1000);
    return Math.ceil(maxVal / 500) * 500;
  }, [yearly]);

  const activeYearPoint = yearly[safeYearIdx] || { year: '2026', count: 2560 };
  const prevYearPoint = safeYearIdx > 0 ? yearly[safeYearIdx - 1] : null;
  const yearDeltaPct =
    prevYearPoint && prevYearPoint.count > 0
      ? Math.round(((activeYearPoint.count - prevYearPoint.count) / prevYearPoint.count) * 100)
      : null;

  const totalSlicePercent = useMemo(
    () => Math.max(1, categories.reduce((acc, item) => acc + Math.max(0, item.percent), 0)),
    [categories]
  );

  const totalSliceCount = useMemo(
    () => categories.reduce((acc, item) => acc + Math.max(0, item.count), 0),
    [categories]
  );

  const donutRadius = 54;
  const donutCircumference = 2 * Math.PI * donutRadius;

  const donutSegments = useMemo(() => {
    let offsetAcc = 0;
    return categories.map((item, idx) => {
      const ratio = Math.max(0, item.percent) / totalSlicePercent;
      const length = ratio * donutCircumference;
      const dashOffset = -offsetAcc;
      offsetAcc += length;
      return {
        ...item,
        idx,
        ratio,
        length,
        dashOffset,
      };
    });
  }, [categories, totalSlicePercent, donutCircumference]);

  const activeSlice = donutSegments[safeSliceIdx] || donutSegments[0];

  const totalDistrictReach = useMemo(
    () => Math.max(1, districts.reduce((acc, d) => acc + Math.max(0, d.count), 0)),
    [districts]
  );
  const maxDistrictCount = useMemo(
    () => Math.max(1, ...districts.map((d) => d.count)),
    [districts]
  );

  const peopleUnit = t?.transparency?.chartPeopleUnit || getPeopleLabel(lang);
  const transitionCls = dataSaver ? '' : 'transition-all duration-300';

  return (
    <div ref={wrapperRef} className="mt-12 sm:mt-14 space-y-6">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200/80 pb-5">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9E2A2B] mb-2">
            <TrendingUp className="w-4 h-4 shrink-0" />
            <span>{t.transparency.chartsEyebrow}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
            {t.transparency.chartsTitle}
          </h3>
          <p className="mt-2 text-sm text-stone-600 max-w-2xl leading-relaxed">
            {t.transparency.chartsSubtitle}
          </p>
        </div>

        <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#FCFBF7] border border-stone-200/90 shadow-xs shrink-0 self-start md:self-auto">
          <Users className="w-4 h-4 text-[#0D5C54] shrink-0" />
          <div className="leading-tight">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              {t.hero.kpi2Label}
            </div>
            <div className="text-lg font-extrabold text-[#0D5C54] font-serif tabular-nums">
              <AnimatedCounter value={config.beneficiariesCount} disabled={dataSaver} />
            </div>
          </div>
        </div>
      </div>

      {/* Top 2-Column Editorial Charts: Yearly Reach Bars + Aid Categories Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Yearly Reach Column Chart */}
        <div className="lg:col-span-6 bg-[#FCFBF7] rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden flex flex-col">
          <SuzaniRibbon className="opacity-80" />
          <div className="p-5 sm:p-6 flex-1 flex flex-col">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D5C54]">
                  <BarChart3 className="w-4 h-4 shrink-0" />
                  <span>{t.transparency.chartYearlyTitle}</span>
                </div>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  {t.transparency.chartYearlySubtitle}
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80 text-right shrink-0">
                <div className="text-xs font-semibold text-emerald-900">
                  {activeYearPoint.year}
                </div>
                <div className="text-sm font-extrabold text-[#0D5C54] flex items-center gap-1.5">
                  <span>
                    {activeYearPoint.count.toLocaleString()} {peopleUnit}
                  </span>
                  {yearDeltaPct !== null && (
                    <span className="text-[11px] font-bold text-[#9A5D12]">
                      {yearDeltaPct >= 0 ? `+${yearDeltaPct}%` : `${yearDeltaPct}%`}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive SVG/Flex Column Chart */}
            <div className="relative mt-auto pt-4">
              {/* Background Y-Axis Gridlines */}
              <div className="relative h-52 sm:h-56 flex items-end justify-between gap-2 sm:gap-3 pt-6 pb-8 pl-10 pr-1">
                {[1, 0.5, 0].map((ratio) => {
                  const tickVal = Math.round(maxYearlyCount * ratio);
                  const bottomPct = ratio * 100;
                  return (
                    <div
                      key={ratio}
                      className="pointer-events-none absolute left-0 right-0 flex items-center"
                      style={{ bottom: `calc(2rem + ${bottomPct * 0.72}%)` }}
                    >
                      <span className="w-9 text-[10px] font-semibold text-stone-400 text-right pr-2">
                        {tickVal}
                      </span>
                      <div className="flex-1 border-t border-dashed border-stone-200" />
                    </div>
                  );
                })}

                {yearly.map((pt, idx) => {
                  const isActive = idx === safeYearIdx;
                  const heightPct = Math.max(8, Math.round((pt.count / maxYearlyCount) * 100));
                  return (
                    <button
                      key={`${pt.year}-${idx}`}
                      type="button"
                      onClick={() => setActiveYearIdx(idx)}
                      onMouseEnter={() => {
                        if (!dataSaver) setActiveYearIdx(idx);
                      }}
                      className="group relative flex-1 h-full flex flex-col items-center justify-end focus:outline-none min-w-0"
                      aria-label={`${pt.year}: ${pt.count} ${peopleUnit}`}
                    >
                      {/* Value above bar */}
                      <span
                        className={`mb-1.5 text-[10px] sm:text-xs font-bold tabular-nums ${transitionCls} ${
                          isActive
                            ? 'text-[#0D5C54] scale-105'
                            : 'text-stone-500 group-hover:text-stone-800'
                        }`}
                      >
                        {pt.count.toLocaleString()}
                      </span>

                      {/* Bar Container */}
                      <div className="w-full max-w-[44px] h-[72%] flex items-end justify-center">
                        <div
                          className={`w-full rounded-t-lg border-t-2 ${
                            isActive
                              ? 'bg-gradient-to-t from-[#094740] to-[#0D5C54] border-[#C48422] shadow-md shadow-emerald-900/15'
                              : 'bg-gradient-to-t from-emerald-800/45 to-teal-700/55 border-emerald-600/40 group-hover:from-[#0D5C54]/80 group-hover:to-teal-700/80'
                          }`}
                          style={{
                            height: `${heightPct}%`,
                            transformOrigin: 'bottom',
                            transform: hasEntered || skipMotion ? 'scaleY(1)' : 'scaleY(0)',
                            transition: skipMotion
                              ? 'none'
                              : `transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 70}ms, background-color 240ms ease, box-shadow 240ms ease`,
                          }}
                        />
                      </div>

                      {/* X-Axis Year */}
                      <span
                        className={`absolute -bottom-0.5 text-[11px] sm:text-xs font-bold ${
                          isActive ? 'text-stone-900 underline decoration-[#C48422] decoration-2 underline-offset-4' : 'text-stone-500'
                        }`}
                      >
                        {pt.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Interactive Aid Directions Donut Chart */}
        <div className="lg:col-span-6 bg-[#FCFBF7] rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden flex flex-col">
          <SuzaniRibbon className="opacity-80" />
          <div className="p-5 sm:p-6 flex-1 flex flex-col">
            <div className="mb-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9E2A2B]">
                <PieChart className="w-4 h-4 shrink-0" />
                <span>{t.transparency.chartCategoriesTitle}</span>
              </div>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                {t.transparency.chartCategoriesSubtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 my-auto">
              {/* Interactive SVG Donut */}
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 150 150"
                  className="w-full h-full -rotate-90 overflow-visible"
                  role="img"
                  aria-label={t.transparency.chartCategoriesTitle}
                >
                  <circle
                    cx="75"
                    cy="75"
                    r={donutRadius}
                    fill="none"
                    stroke="#ECE7DC"
                    strokeWidth="22"
                  />
                  {donutSegments.map((seg) => {
                    const isSelected = seg.idx === safeSliceIdx;
                    const visibleLen = hasEntered || skipMotion ? Math.max(0, seg.length - 1.5) : 0;
                    return (
                      <circle
                        key={seg.id}
                        cx="75"
                        cy="75"
                        r={donutRadius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isSelected ? 26 : 21}
                        strokeDasharray={`${visibleLen} ${donutCircumference}`}
                        strokeDashoffset={seg.dashOffset}
                        strokeLinecap="butt"
                        className="cursor-pointer"
                        style={{
                          opacity: isSelected ? 1 : 0.8,
                          transition: skipMotion
                            ? 'none'
                            : `stroke-dasharray 820ms cubic-bezier(0.16, 1, 0.3, 1) ${seg.idx * 85}ms, stroke-width 220ms ease, opacity 220ms ease`,
                        }}
                        onClick={() => setActiveSliceIdx(seg.idx)}
                        onMouseEnter={() => {
                          if (!dataSaver) setActiveSliceIdx(seg.idx);
                        }}
                      />
                    );
                  })}
                </svg>

                {/* Center KPI Readout */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
                  <span
                    className="text-2xl font-extrabold font-serif leading-none"
                    style={{ color: activeSlice?.color || '#0D5C54' }}
                  >
                    {activeSlice?.percent ?? 0}%
                  </span>
                  <span className="mt-1 text-[11px] font-bold text-stone-700 leading-tight line-clamp-2">
                    {activeSlice?.label?.[lang] || activeSlice?.label?.ru}
                  </span>
                  <span className="mt-0.5 text-[10px] font-medium text-stone-500">
                    {(activeSlice?.count ?? 0).toLocaleString()} / {totalSliceCount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Clickable Legend List */}
              <div className="w-full flex-1 space-y-2 min-w-0">
                {donutSegments.map((seg) => {
                  const isSelected = seg.idx === safeSliceIdx;
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setActiveSliceIdx(seg.idx)}
                      onMouseEnter={() => {
                        if (!dataSaver) setActiveSliceIdx(seg.idx);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 ${transitionCls} ${
                        isSelected
                          ? 'bg-white border-stone-300 shadow-sm ring-1 ring-stone-200'
                          : 'bg-[#F8F5EE]/70 border-stone-200/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-3 h-3 rounded-sm shrink-0"
                          style={{ backgroundColor: seg.color }}
                        />
                        <span className="text-xs font-semibold text-stone-800 break-words leading-snug">
                          {seg.label[lang] || seg.label.ru}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-extrabold text-stone-900 tabular-nums">
                          {seg.percent}%
                        </span>
                        <span className="block text-[10px] text-stone-500 tabular-nums">
                          {seg.count.toLocaleString()} {peopleUnit}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart 3: Geographic Coverage Across Cities & Districts */}
      <div className="bg-[#FCFBF7] rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D3E6E]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{t.transparency.chartDistrictsTitle}</span>
              </div>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                {t.transparency.chartDistrictsSubtitle}
              </p>
            </div>
            <div className="text-xs font-bold text-stone-600 shrink-0 tabular-nums">
              {totalDistrictReach.toLocaleString()} {peopleUnit}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {districts.map((dist, idx) => {
              const barPct = Math.max(6, Math.round((dist.count / maxDistrictCount) * 100));
              const sharePct = Math.round((dist.count / totalDistrictReach) * 100);
              const isHovered = hoveredDistrictId === dist.id;
              return (
                <div
                  key={dist.id}
                  onMouseEnter={() => {
                    if (!dataSaver) setHoveredDistrictId(dist.id);
                  }}
                  onMouseLeave={() => setHoveredDistrictId(null)}
                  className="min-w-0 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-stone-800 min-w-0 break-words leading-snug">
                      {dist.label[lang] || dist.label.ru}
                    </span>
                    <span className="font-bold text-stone-700 shrink-0 tabular-nums">
                      {dist.count.toLocaleString()} {peopleUnit}{' '}
                      <span className="text-stone-400 font-semibold">({sharePct}%)</span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#ECE7DC] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${barPct}%`,
                        backgroundColor: dist.color,
                        opacity: hoveredDistrictId && !isHovered ? 0.65 : 1,
                        transformOrigin: 'left',
                        transform: hasEntered || skipMotion ? 'scaleX(1)' : 'scaleX(0)',
                        transition: skipMotion
                          ? 'none'
                          : `transform 720ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 55}ms, opacity 220ms ease`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
