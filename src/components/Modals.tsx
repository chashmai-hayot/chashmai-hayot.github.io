import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Cpu, Download, Printer, ShieldCheck, X } from 'lucide-react';
import type { Translations } from '../data/translations';
import { submitFeedback } from '../services/storageService';
import type {
  AnnualReportItem,
  Language,
  NewsArticle,
  PolicyDocument,
  ProjectItem,
} from '../types';
import { ResilientImage } from './ResilientImage';

export function downloadAnnualReportSummary(report: AnnualReportItem, lang: Language): void {
  const lines = [
    '====================================================================',
    'PO "CHASHMAI HAYOT" / ОО «ЧАШМАИ ҲАЁТ» (TAJIKISTAN)',
    'Reg. Certificate No. 004-2075 "A" | Ministry of Justice of RT',
    'Address: 120/218 Firdousi St., Khujand, Sughd Region, Tajikistan',
    'Email: ngo.chashmaihayot.tj@gmail.com | Tel: +992 92 825 32 66',
    '====================================================================',
    '',
    `REPORT CODE: ${report.code} (${report.year})`,
    `TITLE: ${report.title[lang]}`,
    `AUDIT STATUS: ${report.auditStatus[lang]}`,
    `DIRECT BENEFICIARIES: ${report.beneficiaries} | ACTIVE PROGRAMS: ${report.programsCount}`,
    '',
    'FUND ALLOCATION STANDARD:',
    '- 85% Direct Beneficiary & Aid Programs',
    '- 10% Community & Coalition Development',
    '- 5%  Administration, Compliance & Audit',
    '',
    'EXECUTIVE SUMMARY:',
    report.summary[lang],
    '',
    'KEY HIGHLIGHTS:',
    ...report.highlights[lang].map((h, i) => `${i + 1}. ${h}`),
    '',
    `PARTNERING DONORS & INSTITUTIONS: ${report.donors.join(', ')}`,
    '====================================================================',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Chashmai-Hayot-Report-${report.year}-${lang.toUpperCase()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ProjectDetailModal({
  project,
  lang,
  t,
  onClose,
}: {
  project: ProjectItem | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {project.imageUrl && (
          <div className="h-56 w-full overflow-hidden rounded-t-2xl bg-slate-100">
            <ResilientImage
              src={project.imageUrl}
              alt={project.title[lang]}
              fallbackTitle={project.title[lang]}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-teal-800 mb-2 flex flex-wrap items-center gap-2">
                <span>
                  {project.status === 'active'
                    ? t.projects.statusActive
                    : t.projects.statusCompleted}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.period}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-editorial">
                {project.title[lang]}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-base text-slate-700 leading-relaxed">{project.summary[lang]}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
            <div>
              <dt className="text-xs font-medium text-slate-500 mb-1">{t.projects.donorLabel}</dt>
              <dd className="font-medium text-slate-900">{project.donor[lang]}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 mb-1">{t.projects.geographyLabel}</dt>
              <dd className="font-medium text-slate-900">{project.geography[lang]}</dd>
            </div>
          </dl>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">
                {t.projects.goalsTitle}
              </h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {project.goals[lang].map((goal, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {goal}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">
                {t.projects.resultsTitle}
              </h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {project.results[lang].map((res, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {res}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewsArticleModal({
  article,
  lang,
  t,
  onClose,
}: {
  article: NewsArticle | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
}) {
  if (!article) return null;

  const title = lang === 'tj' ? article.titleTj : lang === 'en' ? article.titleEn : article.titleRu;
  const content =
    lang === 'tj' ? article.contentTj : lang === 'en' ? article.contentEn : article.contentRu;
  const paragraphs = content.split('\n').filter((p) => p.trim().length > 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <article
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-64 sm:h-80 w-full overflow-hidden rounded-t-2xl bg-slate-100">
          <ResilientImage
            src={article.imageUrl}
            alt={title}
            fallbackTitle={title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-10 max-w-2xl mx-auto">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-teal-800">
                {t.news.categories[article.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.authorName}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-editorial leading-tight mb-6">
            {title}
          </h2>

          <div className="space-y-4 text-base text-slate-700 leading-relaxed">
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:text-4xl first-letter:font-bold first-letter:font-editorial first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:text-teal-800'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

export function PolicyDocumentModal({
  docItem,
  lang,
  t,
  onClose,
}: {
  docItem: PolicyDocument | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
}) {
  if (!docItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={docItem.title[lang]}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <div className="text-xs font-mono text-slate-500 mb-1.5 flex items-center gap-2">
              <span>{docItem.code}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{docItem.updated}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-editorial">
              {docItem.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600 mt-5 mb-6 leading-relaxed">{docItem.summary[lang]}</p>

        <div className="space-y-5">
          {docItem.sections[lang].map((sec, idx) => (
            <div key={idx} className="space-y-1.5">
              <h4 className="text-sm font-semibold text-slate-900">{sec.heading}</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500">ОО «Чашмаи Ҳаёт» · Рег. № 004-2075 «А»</span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.documents.printDoc}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function AnnualReportModal({
  report,
  lang,
  t,
  onClose,
}: {
  report: AnnualReportItem | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
}) {
  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={report.title[lang]}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-mono text-teal-800 mb-1.5 flex flex-wrap items-center gap-2">
              <span className="font-bold tabular-nums">{report.year}</span>
              <span aria-hidden="true">·</span>
              <span>{report.code}</span>
              <span aria-hidden="true">·</span>
              <span>{report.auditStatus[lang]}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-editorial">
              {report.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div>
            <div className="text-2xl font-bold font-editorial text-teal-800 tabular-nums">
              {report.beneficiaries}
            </div>
            <div className="text-xs font-medium text-slate-600">{t.transparency.beneficiariesLabel}</div>
          </div>
          <div>
            <div className="text-2xl font-bold font-editorial text-slate-900 tabular-nums">
              {report.programsCount}
            </div>
            <div className="text-xs font-medium text-slate-600">{t.transparency.programsLabel}</div>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{report.summary[lang]}</p>

        <div className="space-y-2.5">
          <h4 className="text-sm font-semibold text-slate-900">{t.projects.resultsTitle}</h4>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            {report.highlights[lang].map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span className="font-semibold text-slate-700">{t.projects.donorLabel}: </span>
          {report.donors.join(' · ')}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => downloadAnnualReportSummary(report, lang)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.transparency.downloadReportBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.documents.printDoc}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ConfidentialReportModal({
  open,
  t,
  onClose,
}: {
  open: boolean;
  t: Translations;
  onClose: () => void;
}) {
  const [category, setCategory] = useState(t.whistleblowing.categories[0]);
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitFeedback({
        type: 'anonymous_report',
        name: isAnonymous ? 'Анонимно' : contactInfo || 'Конфиденциальный заявитель',
        email: '',
        phone: isAnonymous ? '' : contactInfo.slice(0, 40),
        topic: category,
        message,
        isAnonymous,
      });
      setSubmitted(true);
      setMessage('');
      setContactInfo('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit confidential report.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.whistleblowing.modalTitle}
      onClick={resetAndClose}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-editorial">
                {t.whistleblowing.modalTitle}
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {t.whistleblowing.modalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
            <div className="text-sm font-bold text-emerald-950">
              {t.whistleblowing.successTitle}
            </div>
            <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
              {t.whistleblowing.successBody}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-lg cursor-pointer"
            >
              OK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.whistleblowing.categoryLabel}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-teal-700"
              >
                {t.whistleblowing.categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-teal-700"
              />
              <span className="text-xs font-medium text-slate-800 leading-relaxed">
                {t.whistleblowing.anonymousToggle}
              </span>
            </label>

            {!isAnonymous && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.whistleblowing.optionalContact}
                </label>
                <input
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="+992... / email"
                  maxLength={100}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.contacts.messageLabel} *
              </label>
              <textarea
                rows={4}
                required
                minLength={5}
                maxLength={4000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {t.admin.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 disabled:opacity-50 rounded-xl cursor-pointer"
              >
                {submitting ? t.contacts.submittingBtn : t.whistleblowing.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function PartnerSupportModal({
  open,
  t,
  onClose,
}: {
  open: boolean;
  t: Translations;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [partnerType, setPartnerType] = useState(t.partnerModal.partnerTypes[0]);
  const [orgName, setOrgName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [proposal, setProposal] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const copyDetails = () => {
    const detailsText =
      'PO "Chashmai Hayot" / ОО «Чашмаи Ҳаёт»\n' +
      'Registration Certificate: № 004-2075 «А» (Ministry of Justice of Tajikistan)\n' +
      'Address: 120/218 Firdousi St., Khujand, Sughd Region, 735700, Tajikistan\n' +
      'Email: ngo.chashmaihayot.tj@gmail.com | rboboeva@gmail.com\n' +
      'Phone: +992 92 825 32 66 | +992 92 117 99 91';
    navigator.clipboard?.writeText(detailsText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitFeedback({
        type: 'partner_inquiry',
        name: orgName.trim(),
        email: contactInfo.includes('@') ? contactInfo.trim() : '',
        phone: !contactInfo.includes('@') ? contactInfo.trim() : '',
        topic: partnerType,
        message: `[${contactInfo.trim()}]\n\n${proposal.trim()}`,
        isAnonymous: false,
      });
      setSubmitted(true);
      setOrgName('');
      setContactInfo('');
      setProposal('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send partner inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.partnerModal.title}
      onClick={resetAndClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-editorial">
              {t.partnerModal.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              {t.partnerModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NGO Official Registration Details */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
              {t.partnerModal.detailsHeading}
            </h4>
            <button
              type="button"
              onClick={copyDetails}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-white border border-slate-200 hover:border-teal-700 rounded-lg cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.partnerModal.copiedBtn : t.partnerModal.copyBtn}</span>
            </button>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-slate-500">{t.partnerModal.orgNameLabel}</dt>
              <dd className="font-semibold text-slate-900">ОО «Чашмаи Ҳаёт» / PO Chashmai Hayot</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.partnerModal.regLabel}</dt>
              <dd className="font-mono font-semibold text-slate-900">№ 004-2075 «А» (1998 / 2007)</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.partnerModal.addressLabel}</dt>
              <dd className="font-medium text-slate-900">{t.contacts.addressValue}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.partnerModal.emailLabel}</dt>
              <dd className="font-mono text-slate-900 tabular-nums">
                ngo.chashmaihayot.tj@gmail.com · +992 92 825 32 66
              </dd>
            </div>
          </dl>
        </div>

        {/* Partnership Proposal Form */}
        {submitted ? (
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
            <p className="text-sm font-medium text-emerald-950 leading-relaxed">
              {t.partnerModal.successMsg}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-lg cursor-pointer"
            >
              OK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900">{t.partnerModal.formHeading}</h4>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.partnerModal.partnerTypeLabel}
              </label>
              <select
                value={partnerType}
                onChange={(e) => setPartnerType(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-teal-700"
              >
                {t.partnerModal.partnerTypes.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.partnerModal.orgOrNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  maxLength={120}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.partnerModal.contactInfoLabel}
                </label>
                <input
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  maxLength={140}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.partnerModal.proposalLabel}
              </label>
              <textarea
                rows={3}
                required
                minLength={5}
                maxLength={3500}
                value={proposal}
                onChange={(e) => setProposal(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {t.admin.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-50 rounded-xl cursor-pointer"
              >
                {submitting ? t.contacts.submittingBtn : t.partnerModal.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function LegalNoticeModal({
  kind,
  lang,
  onClose,
}: {
  kind: 'privacy' | 'terms' | null;
  lang: Language;
  onClose: () => void;
}) {
  if (!kind) return null;

  const isPrivacy = kind === 'privacy';
  const title = isPrivacy
    ? lang === 'tj'
      ? 'Сиёсати махфият'
      : lang === 'en'
        ? 'Privacy Policy'
        : 'Политика конфиденциальности'
    : lang === 'tj'
      ? 'Шартномаи истифодабарӣ'
      : lang === 'en'
        ? 'Terms of Use'
        : 'Пользовательское соглашение';

  const paragraphs = isPrivacy
    ? [
        'Общественная организация «Чашмаи Ҳаёт» гарантирует защиту ваших личных данных в соответствии с международными стандартами и законодательством Республики Таджикистан.',
        'Вся информация, полученная через форму обратной связи, включая телефонные номера и адреса электронной почты, используется исключительно для оказания правовой или консультационной помощи и не передается третьим лицам без вашего согласия.',
        'Анонимные сообщения (канал PSEA и обратная связь бенефициаров) принимаются без обязательного указания имени, телефона или email.',
      ]
    : [
        'Добро пожаловать на официальный сайт ОО «Чашмаи Ҳаёт». Использование данного ресурса означает согласие с настоящими правилами.',
        'Все методические пособия, публикации и правовые материалы являются интеллектуальной собственностью организации «Чашмаи Ҳаёт». Их использование в некоммерческих и образовательных целях разрешено при условии указания источника.',
        'Обращение за консультацией через веб-сайт или по горячей линии носит добровольный и конфиденциальный характер.',
      ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-xl p-6 sm:p-8 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 font-editorial">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          {paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

const ARCHITECT_STACK_TAGS = [
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Cloud Firestore',
  'AI Assistant',
  'WCAG 2.1 AA',
  'Zero-Latency Static',
];

export function ArchitectModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Language;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copy =
    lang === 'tj'
      ? {
          kicker: 'Корти меъмори портал',
          statusBadge: 'Ташаббуси рақамии Pro Bono • Саҳм дар рушди ҷомеаи шаҳрвандӣ',
          name: 'Абдуллоев Ҳасан Акпарович',
          role: 'IT-меъмор ва таҳиягари экосистемаи рақамии ТҶ «Чашмаи Ҳаёт», асосгузори Hasan Group.',
          description:
            'Дар доираи шарикии технологии Hasan Group тибқи стандартҳои байналмилалии башардӯстона таҳия ва ба ТҶ «Чашмаи Ҳаёт» супорида шудааст.',
          stackLabel: 'Стеки технологӣ ва меъморӣ',
          portfolioBtn: 'Портфолиои таҳиягар',
          closeBtn: 'Пӯшидан',
        }
      : lang === 'en'
        ? {
            kicker: 'Portal Architect Card',
            statusBadge: 'Pro Bono Digital Initiative • Tech for Social Impact',
            name: 'Hasan Akparovich Abdulloev',
            role: 'IT Architect & Digital Ecosystem Developer for PO «Chashmai Hayot», Founder of Hasan Group.',
            description:
              'Engineered and transferred to PO «Chashmai Hayot» within the Hasan Group technological partnership in compliance with international humanitarian standards.',
            stackLabel: 'Architecture & Technology Stack',
            portfolioBtn: 'Developer Portfolio',
            closeBtn: 'Close',
          }
        : {
            kicker: 'Карточка архитектора портала',
            statusBadge: 'Pro Bono Digital Initiative • Вклад в развитие гражданского общества',
            name: 'Абдуллоев Хасан Акпарович',
            role: 'IT-архитектор и разработчик цифровой экосистемы ОО «Чашмаи Ҳаёт», основатель Hasan Group.',
            description:
              'Разработано и передано ОО «Чашмаи Ҳаёт» в рамках технологического партнёрства Hasan Group по международным гуманитарным стандартам.',
            stackLabel: 'Технологический стек и стандарты',
            portfolioBtn: 'Портфолио разработчика',
            closeBtn: 'Закрыть',
          };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.kicker}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#090D16] text-slate-100 border border-emerald-500/30 shadow-[0_28px_90px_-16px_rgba(16,185,129,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Cyber-Editorial ambient gradient hairline top */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/75 to-emerald-400/75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative p-6 sm:p-8 space-y-6">
          {/* Top bar: status badge + close icon */}
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 via-emerald-500/15 to-teal-500/15 border border-amber-400/35 text-xs font-medium text-amber-200 tracking-wide">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{copy.statusBadge}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label={copy.closeBtn}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Architect Identity Header */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-emerald-400/90">
              <Cpu className="w-3.5 h-3.5" />
              <span>{copy.kicker}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-editorial tracking-tight text-white">
              {copy.name}
            </h3>
            <p className="text-sm sm:text-base font-medium !text-emerald-300 leading-relaxed">
              {copy.role}
            </p>
          </div>

          {/* Glass Description Card */}
          <div className="rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-4 sm:p-5">
            <p className="text-sm !text-slate-300 leading-relaxed">{copy.description}</p>
          </div>

          {/* Stack Tags */}
          <div className="space-y-2.5">
            <div className="text-xs font-mono tracking-wider uppercase text-slate-400">
              {copy.stackLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {ARCHITECT_STACK_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono tracking-wide shadow-[0_0_14px_-4px_rgba(16,185,129,0.35)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://hasangroup.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-semibold text-xs sm:text-sm shadow-[0_10px_28px_-6px_rgba(16,185,129,0.55)] transition-all cursor-pointer"
            >
              <span>{copy.portfolioBtn}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {copy.closeBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

