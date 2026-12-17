import {
  FAQ_ITEMS,
  PROJECTS,
  PUBLICATIONS,
  REGIONAL_HUBS,
  WORK_DIRECTIONS,
} from '../data/ngoData';
import type {
  CertificateItem,
  ChatActionLink,
  Language,
  NewsArticle,
  PartnerItem,
  SiteConfigData,
  TeamMemberItem,
} from '../types';

export interface AssistantContextData {
  siteConfig: SiteConfigData;
  partnersList: PartnerItem[];
  teamList: TeamMemberItem[];
  certificatesList: CertificateItem[];
  newsList: NewsArticle[];
}

export interface AssistantResponse {
  reply: string;
  actionLinks?: ChatActionLink[];
  detectedLang: Language;
  isUrgentPsea?: boolean;
}

const TAJIK_LATIN_MARKERS = new Set([
  'assalom',
  'salom',
  'tashakkur',
  'rahmat',
  'kumak',
  'yori',
  'yoram',
  'muhojirat',
  'muhojir',
  'khujand',
  'xujand',
  'sughd',
  'sugd',
  'shikoyat',
  'huquq',
  'huquqi',
  'oila',
  'zanon',
  'javonon',
  'oinnoma',
  'hisobot',
  'chashmai',
  'hayot',
  'baroi',
  'kujo',
  'chand',
  'shumo',
  'malumot',
  'firdavsi',
  'roigon',
  'roygon',
  'maxfi',
  'makhfi',
  'zurovari',
  'dastgiri',
  'loiha',
  'loihaho',
  'darkor',
  'murojiat',
  'metavonam',
  'kudakon',
  'safar',
  'hamkori',
  'sharik',
  'nohiya',
  'nohia',
  'viloyati',
  'viloyat',
  'bobo',
  'rahimova',
  'boboeva',
  'khomidova',
]);

/**
 * Detects user language across Tajik Cyrillic, Tajik Latin transliteration, Russian, and English.
 */
export function detectQueryLanguage(text: string, fallback: Language): Language {
  const trimmed = text.trim();
  if (!trimmed) return fallback;

  // 1. Explicit Tajik Cyrillic alphabet characters: ғ, ӣ, қ, ӯ, ҳ, ҷ
  if (/[ғӣқӯҳҷҒӢҚӮҲҶ]/.test(trimmed)) {
    return 'tj';
  }

  const lower = trimmed.toLowerCase();
  const tokens = lower.replace(/[^\p{L}\p{N}\s-]/gu, ' ').split(/\s+/).filter(Boolean);

  // 2. Common Tajik Cyrillic words typed on Russian keyboards without special letters
  if (
    tokens.some((w) =>
      /^(салом|ассалом|ташаккур|рахмат|кумак|ери|мухочират|мухочир|хучанд|сугд|шикоят|хукук|оила|занон|чавонон|оиннома|хисобот|барои|дар|кучо|чанд|чи|шумо|фирдавси|ройгон|махфи|зуровари|дастгири|лоиха|мурочиат|даркор)$/i.test(
        w
      )
    )
  ) {
    return 'tj';
  }

  // 3. Tajik written in Latin script (e.g., "Salom, kumak darkor", "Shikoyat baroi PSEA")
  const latinTajikHits = tokens.filter((w) => TAJIK_LATIN_MARKERS.has(w)).length;
  if (latinTajikHits >= 1) {
    return 'tj';
  }

  const hasCyrillic = /[а-яА-ЯёЁ]/.test(trimmed);
  const hasLatin = /[a-zA-Z]/.test(trimmed);

  // Pure acronyms/numbers like "PSEA", "AKDN", "2025", "IOM" keep current UI language
  const strippedAcronyms = lower
    .replace(/\b(psea|iom|akdn|fidokor|osce|undp|usaid|eu|un|gep|hiv|tb|faq)\b/g, '')
    .trim();
  if (!strippedAcronyms) {
    return fallback;
  }

  if (hasLatin && !hasCyrillic) {
    return 'en';
  }
  if (hasCyrillic) {
    return 'ru';
  }
  return fallback;
}

function includesAny(text: string, needles: string[]): boolean {
  return needles.some((k) => text.includes(k));
}

function tokenizeQuery(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

export function queryKnowledgeAssistant(
  userQuery: string,
  uiLang: Language,
  context: AssistantContextData
): AssistantResponse {
  const lang = detectQueryLanguage(userQuery, uiLang);
  const normalized = userQuery.toLowerCase().trim();
  const tokens = tokenizeQuery(userQuery);
  const { siteConfig, certificatesList, partnersList, teamList, newsList } = context;

  const phone1 = siteConfig.contactPhone1 || '+992 92 825 32 66';
  const phone2 = siteConfig.contactPhone2 || '+992 92 117 99 91';
  const pseaEmail = siteConfig.pseaEmail || 'chashmaihayottj@gmail.com';
  const mainEmail = siteConfig.contactEmail || 'ngo.chashmaihayot.tj@gmail.com';
  const officeAddress = siteConfig.contactAddress[lang] || 'г. Худжанд, ул. Фирдавси, 120/218';
  const workingHours = siteConfig.workingHours[lang] || 'Пн–Пт 9:00–16:00, Сб 9:00–13:00';
  const pseaOfficers =
    siteConfig.pseaOfficers[lang] || 'Хомидова Манзура, Бобоева Рафоат';
  const pseaDropbox =
    siteConfig.pseaDropbox[lang] || 'г. Худжанд, ул. Фирдавси 120, 2 этаж';

  const beneficiariesHero =
    siteConfig.beneficiariesCount === '2 500+' && lang === 'en'
      ? '2,500+'
      : siteConfig.beneficiariesCount || '2 500+';
  const districtSum = (siteConfig.districtDistribution || []).reduce(
    (sum, item) => sum + (Number(item.count) || 0),
    0
  );

  // 1. PRIORITY SAFEGUARDING / PSEA / COMPLAINT / PROBLEM / URGENT HELP CHECK
  const pseaAndUrgentKeywords = [
    'psea',
    'псэн',
    'жалоб',
    'проблем',
    'беда',
    'обид',
    'угроз',
    'насил',
    'домога',
    'эксплуатац',
    'вымога',
    'нарушен',
    'коррупц',
    'торговл',
    'трафик',
    'конфиденц',
    'аноним',
    'помогите',
    'спасите',
    'страшно',
    'шикоят',
    'мушкил',
    'зӯровар',
    'зуровар',
    'таҳдид',
    'тахдид',
    'истисмор',
    'хариду',
    'фурӯш',
    'беном',
    'махф',
    'ёрӣ диҳед',
    'кумак кунед',
    'shikoyat',
    'muammo',
    'zurovari',
    'tahdid',
    'kumak',
    'makhfi',
    'maxfi',
    'complaint',
    'whistleblow',
    'abuse',
    'harass',
    'exploit',
    'traffick',
    'threat',
    'unsafe',
    'urgent',
    'victim',
    'survivor',
    'problem',
    'please help',
  ];

  // Exclude pure "legal aid" quick prompt unless complaint/problem/psea explicitly present
  const isPureLegalQuestion =
    includesAny(normalized, ['юридическ', 'адвокат', 'алимент', 'ҳуқуқ', 'huquq', 'legal aid']) &&
    !includesAny(normalized, ['жалоб', 'psea', 'псэн', 'шикоят', 'shikoyat', 'проблем', 'наруш', 'complaint', 'abuse']);

  if (!isPureLegalQuestion && includesAny(normalized, pseaAndUrgentKeywords)) {
    const reply =
      lang === 'tj'
        ? 'Шумо танҳо нестед. Муроҷиати шумо ба ОО «Чашмаи Ҳаёт» комилан махфӣ (анонимӣ) аст ва мо принсипи таҳаммулнопазирии сифрро нисбат ба ҳама гуна зӯроварӣ, истисмор ё сӯиистифода (PSEA / ПСЭН) риоя мекунем.\n\n' +
          `• Ирсоли шикояти махфӣ: тугмаи зеринро пахш кунед — ворид кардани ном ё рақам шарт нест.\n` +
          `• Хати таъҷилии боварӣ: ${phone1} ё ${phone2}\n` +
          `• Почтаи махфии ПСЭН: ${pseaEmail}\n` +
          `• Шахсони масъули PSEA: ${pseaOfficers}\n` +
          `• Қуттии махфии шикоятҳо: ${pseaDropbox}\n\n` +
          'Ҳамаи муроҷиатҳо дар давоми 48 соат бо эҳтироми пурра ва бехатарӣ баррасӣ мешаванд.'
        : lang === 'en'
          ? 'You are safe here, and your privacy is strictly protected. PO "Chashmai Hayot" upholds a strict Zero-Tolerance Policy against any abuse, harassment, exploitation, or misconduct (PSEA).\n\n' +
            '• Confidential / Anonymous Report: Use the button below — no name, phone number, or email is required.\n' +
            `• Urgent Safeguarding Hotline: ${phone1} or ${phone2}\n` +
            `• Confidential PSEA Email: ${pseaEmail}\n` +
            `• Designated PSEA Focal Points: ${pseaOfficers}\n` +
            `• Physical Confidential Box: ${pseaDropbox}\n\n` +
            'Every report is handled respectfully and confidentially within 48 hours.'
          : 'Вы в безопасности, и мы относимся к каждому обращению бережно и строго конфиденциально. В ОО «Чашмаи Ҳаёт» действует принцип нулевой терпимости к любым формам насилия, давления, эксплуатации и нарушений этики (ПСЭН / PSEA).\n\n' +
            '• Подать анонимную жалобу: нажмите кнопку ниже — имя, телефон и почта не обязательны.\n' +
            `• Экстренная линия доверия: ${phone1} или ${phone2}\n` +
            `• Конфиденциальная почта ПСЭН: ${pseaEmail}\n` +
            `• Ответственные за ПСЭН: ${pseaOfficers}\n` +
            `• Физический ящик доверия: ${pseaDropbox}\n\n` +
            'Каждое сообщение передаётся напрямую комиссии по защите и рассматривается в течение 48 часов.';

    return {
      reply,
      detectedLang: lang,
      isUrgentPsea: true,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Фиристодани шикояти махфӣ (PSEA)'
              : lang === 'en'
                ? 'Open Confidential PSEA Report Form'
                : 'Открыть форму жалобы ПСЭН / PSEA',
          action: 'open-whistleblowing',
        },
        {
          label:
            lang === 'tj'
              ? 'Тамоси фаврӣ ва суроға'
              : lang === 'en'
                ? 'Emergency Contacts & Office'
                : 'Контакты для экстренной связи',
          action: 'scroll-contacts',
        },
      ],
    };
  }

  // 2. POLITE GREETINGS / SMALLTALK
  if (
    tokens.length <= 3 &&
    includesAny(normalized, [
      'привет',
      'здравств',
      'добрый',
      'салом',
      'ассалом',
      'salom',
      'assalom',
      'hello',
      'hi',
      'hey',
      'спасибо',
      'благодар',
      'раҳмат',
      'рахмат',
      'ташаккур',
      'rahmat',
      'tashakkur',
      'thanks',
      'thank you',
    ])
  ) {
    const isThanks = includesAny(normalized, [
      'спасибо',
      'благодар',
      'раҳмат',
      'рахмат',
      'ташаккур',
      'rahmat',
      'tashakkur',
      'thank',
    ]);

    const reply = isThanks
      ? lang === 'tj'
        ? `Ба шумо низ ташаккур! Агар саволи иловагӣ оид ба кӯмаки ҳуқуқӣ, лоиҳаҳо ё PSEA дошта бошед, ман ҳамеша омодаам. Хати доимии мо: ${phone1}.`
        : lang === 'en'
          ? `You are very welcome! Feel free to ask anytime about our legal clinic, district programs, IOM assessment, or confidential support. Hotline: ${phone1}.`
          : `Всегда рад помочь! Если появятся вопросы о проектах в Согдийской области, отчётах или получении бесплатной помощи, обращайтесь в любое время. Горячая линия: ${phone1}.`
      : lang === 'tj'
        ? `Ассалому алайкум! Ба сомонаи ТҶ «Чашмаи Ҳаёт» хуш омадед. Ман метавонам дар бораи лоиҳаҳо, ${beneficiariesHero} баҳрагиранда дар 12 минтақа, арзёбии СБМ (7/8), сертификатҳо ва кӯмаки ройгони ҳуқуқӣ маълумот диҳам. Чӣ гуна метавонам ба шумо ёрӣ расонам?`
        : lang === 'en'
          ? `Assalomu alaykum and welcome to PO "Chashmai Hayot"! I can share details on our programs across Sughd Region (${beneficiariesHero} beneficiaries), IOM PSEA score (7/8), certificates, free legal clinic, or confidential PSEA reporting. How can I assist you today?`
          : `Ассалому алайкум! Добро пожаловать в ОО «Чашмаи Ҳаёт». Я помогу узнать о нашей миссии с 1998 года, программах в районах Согдийской области (${beneficiariesHero} бенефициаров), оценке МОМ (7/8), сертификатах и контактах. Чем могу быть полезен?`;

    return { reply, detectedLang: lang };
  }

  // 3. SUPER-ADMIN EDITABLE BASE & CUSTOM FAQ CHECK
  const customFaqs = siteConfig.botFaq || [];
  let bestFaqScore = 0;
  let bestFaq = null;
  for (const item of customFaqs) {
    const kws = item.keywords
      .toLowerCase()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const qWords = tokenizeQuery(`${item.question.ru} ${item.question.tj} ${item.question.en}`);
    let score = 0;
    for (const kw of kws) {
      if (kw && normalized.includes(kw)) score += 3;
    }
    for (const qw of qWords) {
      if (normalized.includes(qw)) score += 1;
    }
    if (score > bestFaqScore) {
      bestFaqScore = score;
      bestFaq = item;
    }
  }

  if (bestFaq && bestFaqScore >= 3) {
    return {
      reply: `${bestFaq.question[lang]}\n\n${bestFaq.answer[lang]}`,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Тамос ва қабулгоҳ'
              : lang === 'en'
                ? 'Contacts & Inquiry Form'
                : 'Перейти к контактам',
          action: 'scroll-contacts',
        },
      ],
    };
  }

  // 4. IOM PSEA ASSESSMENT (7/8 JULY 28, 2025) & FINANCIAL TRANSPARENCY REPORTS
  if (
    includesAny(normalized, [
      'мом',
      'сбм',
      'iom',
      'оценк',
      'арзёб',
      'бал',
      'июл',
      '2025',
      'отчёт',
      'отчет',
      'ҳисобот',
      'hisobot',
      'report',
      'audit',
      'аудит',
      'прозрач',
      'шаффоф',
      '85%',
      'annex',
      'бабаев',
    ])
  ) {
    const reply =
      lang === 'tj'
        ? `Арзёбии байналмилалии СБМ (IOM) ва шаффофияти ТҶ «Чашмаи Ҳаёт»:\n\n` +
          `• Баҳои МОМ / ООН (Annex X PSEA Assessment): 7 аз 8 хол — «Иқтидори баланд» (High Capacity), тасдиқшуда 28 июли соли 2025 аз ҷониби мутахассиси СБМ Наргис Бабаева.\n` +
          `• Тақсимоти буҷет: 85% мустақиман ба барномаҳои кӯмак, 10% ба рушди ҷомеаҳо, 5% ба хароҷоти маъмурӣ.\n` +
          `• Ҳамаи ҳисоботҳои солона (2023–2026), сиёсати PSEA ва Нақшаи баробарии гендерӣ (GEP) дар бахши ҳуҷҷатҳо дастрасанд.`
        : lang === 'en'
          ? `IOM Assessment & Institutional Transparency of PO "Chashmai Hayot":\n\n` +
            `• IOM UN Annex X PSEA Partner Assessment: 7 out of 8 points — "High Capacity", certified July 28, 2025 by IOM PSEA Specialist Nargis Babaeva across core safeguarding standards.\n` +
            `• Financial Allocation Model: 85% direct beneficiary programs, 10% community capacity building, 5% administration & audit.\n` +
            `• 2023–2026 Annual Reports, PSEA Policy, GEP, and the full signed Annex X PDF are available in Documents & Transparency.`
          : `Оценка МОМ и финансовая прозрачность ОО «Чашмаи Ҳаёт»:\n\n` +
            `• Официальная оценка МОМ (IOM UN Annex X PSEA Assessment): 7 из 8 баллов — «Высокий потенциал» (High Capacity), подтверждена 28 июля 2025 года специалистом МОМ Наргис Бабаевой по 8 базовым стандартам защиты.\n` +
            `• Модель распределения бюджета: 85% — прямая помощь бенефициарам, 10% — развитие сообществ, 5% — администрирование и аудит.\n` +
            `• В разделе прозрачности доступны годовые отчёты за 2023–2026 гг. и оригинал PDF-заключения МОМ.`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Кушодани ҳисоботҳо ва PDF МОМ'
              : lang === 'en'
                ? 'Open Reports & IOM Assessment'
                : 'Открыть отчёты и оценку МОМ',
          action: 'scroll-documents',
        },
        {
          label:
            lang === 'tj'
              ? 'Шарик шудан'
              : lang === 'en'
                ? 'Partner With Us'
                : 'Стать партнёром',
          action: 'open-partner',
        },
      ],
    };
  }

  // 5. CERTIFICATES (AKDN, IOM 2004, FIDOKOR + DYNAMIC CERTIFICATES)
  if (
    includesAny(normalized, [
      'сертификат',
      'наград',
      'акдн',
      'akdn',
      'фидокор',
      'fidokor',
      'ага хан',
      'оғохон',
      'благодарств',
      'сипоснома',
      'грамот',
      'certificate',
      'award',
      'accredit',
    ])
  ) {
    const certLines = (certificatesList || [])
      .slice(0, 6)
      .map((c) => `• ${c.year} — ${c.title[lang] || c.title.ru} (${c.issuer[lang] || c.issuer.ru})`)
      .join('\n');

    const reply =
      lang === 'tj'
        ? `Сертификатҳо ва эътирофи байналмилалии ТҶ «Чашмаи Ҳаёт»:\n\n${certLines}\n\nНусхаҳои аслии ҳамаи сертификатҳо дар галереяи бахши «Шаффофият ва ҳуҷҷатҳо» ҷойгир шудаанд.`
        : lang === 'en'
          ? `Accredited Certificates & Honors of PO "Chashmai Hayot":\n\n${certLines}\n\nHigh-resolution scans (AKDN 2009, IOM 2004, FIDOKOR Istanbul, and verified awards) can be inspected in full in the Transparency section.`
          : `Исторические и международные сертификаты ОО «Чашмаи Ҳаёт»:\n\n${certLines}\n\nПолные оригиналы и описания можно увеличить в разделе «Прозрачность и документы».`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Дидани галереяи сертификатҳо'
              : lang === 'en'
                ? 'Inspect Certificates Gallery'
                : 'Смотреть сертификаты на сайте',
          action: 'scroll-documents',
        },
      ],
    };
  }

  // 6. SPECIFIC SUGHD OR KHATLON DISTRICT MATCH (WITH LIVE FIRESTORE COUNT & EDITABLE PROGRAM)
  const matchedDistrictConfig = (siteConfig.districtDistribution || []).find((d) => {
    const idTokens = d.id.split('-').filter((x) => x.length >= 3);
    const hay = `${d.label.ru} ${d.label.tj} ${d.label.en}`.toLowerCase();
    return (
      idTokens.some((tok) => normalized.includes(tok)) ||
      tokens.some((w) => w.length >= 4 && hay.includes(w))
    );
  });

  if (matchedDistrictConfig) {
    const matchingHub = REGIONAL_HUBS.find((h) => h.id === matchedDistrictConfig.id);
    const distProgram =
      matchedDistrictConfig.program?.[lang] ||
      matchingHub?.focus[lang] ||
      (lang === 'tj'
        ? 'Кӯмаки ҳуқуқӣ, равонӣ ва иттилоотӣ.'
        : lang === 'en'
          ? 'Legal, psychosocial, and community outreach support.'
          : 'Правовая, психологическая и общественная поддержка.');
    const distHotline = matchingHub?.hotline || phone1;

    const reply =
      lang === 'tj'
        ? `${matchedDistrictConfig.label[lang]} — минтақаи фаъоли барномавии ТҶ «Чашмаи Ҳаёт»:\n\n` +
          `• Фарогирии ҷорӣ: ${matchedDistrictConfig.count} нафар баҳрагиранда\n` +
          `• Барномаи асосӣ: ${distProgram}\n` +
          `• Хати тамос: ${distHotline}`
        : lang === 'en'
          ? `${matchedDistrictConfig.label[lang]} — Active Program Territory:\n\n` +
            `• Current Reach: ${matchedDistrictConfig.count} beneficiaries\n` +
            `• Core Programs: ${distProgram}\n` +
            `• Hotline: ${distHotline}`
          : `${matchedDistrictConfig.label[lang]} — территория активных программ ОО «Чашмаи Ҳаёт»:\n\n` +
            `• Актуальный охват: ${matchedDistrictConfig.count} бенефициаров\n` +
            `• Основные программы: ${distProgram}\n` +
            `• Телефон связи: ${distHotline}`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Тамос бо ҳамоҳангсоз'
              : lang === 'en'
                ? 'Contact Regional Desk'
                : 'Связаться с офисом',
          action: 'scroll-contacts',
        },
      ],
    };
  }

  // 7. GEOGRAPHY SUMMARY & LIVE BENEFICIARY METRICS
  if (
    includesAny(normalized, [
      'бенефициар',
      'охват',
      'статистик',
      'сколько чел',
      'график',
      'согд',
      'район',
      'географ',
      'карта',
      'суғд',
      'сугд',
      'ноҳия',
      'нохия',
      'баҳрагир',
      'бахрагир',
      'sughd',
      'beneficiar',
      'district',
      'map',
      'reach',
      'region',
      'stats',
    ])
  ) {
    const topDistricts = (siteConfig.districtDistribution || [])
      .slice(0, 6)
      .map((d) => `• ${d.label[lang]}: ${d.count}`)
      .join('\n');

    const reply =
      lang === 'tj'
        ? `Фарогирии ҷорӣ ва ҷуғрофияи фаъолияти ТҶ «Чашмаи Ҳаёт»:\n\n` +
          `• Шумораи умумии баҳрагирандагон: ${beneficiariesHero} нафар (ҳудуди воқеии солона 1 000–3 000 нафар; ҷамъ дар ноҳияҳо: ${districtSum}).\n` +
          `• Минтақаҳои калидии вилояти Суғд ва Хатлон:\n${topDistricts}\n\n` +
          `Дар харитаи интерактивии сомона шумо метавонед ба ҳар як шаҳру ноҳия пахш карда, маълумоти муфассалро бинед.`
        : lang === 'en'
          ? `Live Beneficiary Reach & Regional Coverage of PO "Chashmai Hayot":\n\n` +
            `• Current Total Reach: ${beneficiariesHero} beneficiaries (verified annual range 1,000–3,000; district breakdown total: ${districtSum}).\n` +
            `• Top Active Districts (Sughd & Khatlon):\n${topDistricts}\n\n` +
            `Explore every district interactively on the Sughd Region SVG Map on our portal.`
          : `Актуальный охват и география программ ОО «Чашмаи Ҳаёт»:\n\n` +
            `• Текущее число бенефициаров: ${beneficiariesHero} человек (реалистичный годовой охват 1 000–3 000; сумма по районам: ${districtSum}).\n` +
            `• Основные города и районы Согдийской области и Хатлона:\n${topDistricts}\n\n` +
            `На интерактивной карте Согдийской области на сайте можно выбрать любой район и посмотреть детальную программу.`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Диаграммаҳо ва омор'
              : lang === 'en'
                ? 'View Transparency Charts'
                : 'Смотреть графики и прозрачность',
          action: 'scroll-documents',
        },
      ],
    };
  }

  // 8. ABOUT THE ORGANIZATION, MISSION, FOUNDERS & TEAM ("О фонде" / "Дар бораи фонд" / "About Us")
  if (
    includesAny(normalized, [
      'о фонде',
      'об орг',
      'о вас',
      'мисси',
      'истор',
      'создан',
      'руковод',
      'команд',
      'директор',
      'сотрудник',
      'бобоев',
      'рахимов',
      'хомидов',
      'фонд',
      'ташкилот',
      'рисолат',
      'даста',
      'роҳбар',
      'муассис',
      'dar borai',
      'tashkilot',
      'about us',
      'mission',
      'team',
      'founder',
      'leadership',
      'history',
      'who are you',
    ])
  ) {
    const teamLeaders = (teamList || [])
      .slice(0, 3)
      .map((m) => {
        const name = lang === 'tj' ? m.nameTj : lang === 'en' ? m.nameEn : m.nameRu;
        const role = lang === 'tj' ? m.roleTj : lang === 'en' ? m.roleEn : m.roleRu;
        return `• ${name} — ${role}`;
      })
      .join('\n');

    const reply =
      lang === 'tj'
        ? `Дар бораи ТҶ «Чашмаи Ҳаёт» (аз 19 майи соли 1998, Рег. № 004-2075 «А»):\n\n` +
          `${siteConfig.aboutLead.tj}\n\n` +
          `• Фарогирии солона: ${beneficiariesHero} нафар баҳрагиранда дар 18 шаҳру ноҳияи вилояти Суғд ва барномаҳои Хатлон.\n` +
          `• Эътироф: баҳои СБМ/IOM 7 аз 8 (2025), сертификати AKDN (2009), Сипосномаи СБМ (2004), FIDOKOR.\n` +
          (teamLeaders ? `\nРоҳбарият ва коршиносон:\n${teamLeaders}` : '')
        : lang === 'en'
          ? `About PO "Chashmai Hayot" (Founded May 19, 1998 · Reg. No. 004-2075 "A"):\n\n` +
            `${siteConfig.aboutLead.en}\n\n` +
            `• Annual Impact: ${beneficiariesHero} beneficiaries across Sughd Region and Khatlon youth programs.\n` +
            `• Recognition: IOM PSEA 7/8 High Capacity (2025), AKDN Certification (2009), IOM Appreciation (2004), FIDOKOR.\n` +
            (teamLeaders ? `\nLeadership:\n${teamLeaders}` : '')
          : `Об ОО «Чашмаи Ҳаёт» (основана 19 мая 1998 года · Рег. № 004-2075 «А»):\n\n` +
            `${siteConfig.aboutLead.ru}\n\n` +
            `• Текущий охват: ${beneficiariesHero} бенефициаров в год в Согдийской области и программах Хатлона.\n` +
            `• Признание: оценка МОМ 7 из 8 баллов (2025), сертификат AKDN (2009), МОМ (2004), FIDOKOR.\n` +
            (teamLeaders ? `\nКлючевое руководство:\n${teamLeaders}` : '');

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Дидани лоиҳаҳо'
              : lang === 'en'
                ? 'Explore Active Projects'
                : 'Смотреть проекты организации',
          action: 'scroll-projects',
        },
        {
          label:
            lang === 'tj'
              ? 'Ҳуҷҷатҳо ва арзёбии СБМ'
              : lang === 'en'
                ? 'Reports & Certificates'
                : 'Отчёты и сертификаты',
          action: 'scroll-documents',
        },
      ],
    };
  }

  // 9. OUR PROJECTS ("Наши проекты" / "Лоиҳаҳои мо" / "Our Projects")
  if (
    includesAny(normalized, [
      'наши проект',
      'проекты',
      'программ',
      'инициатив',
      'кухсор',
      'пчеловод',
      'кошонаи',
      'шестисторон',
      'лоиҳа',
      'барнома',
      'кӯҳсор',
      'loiha',
      'projects',
      'programs',
      'kuhsor',
      'beekeep',
      'koshonai',
      'six-party',
    ])
  ) {
    const activeLines = PROJECTS.map(
      (p) =>
        `• ${p.title[lang]} (${p.period}) — ${p.geography[lang]}`
    ).join('\n');

    const reply =
      lang === 'tj'
        ? `Лоиҳаҳо ва барномаҳои асосии ТҶ «Чашмаи Ҳаёт»:\n\n${activeLines}\n\nМаълумоти муфассалро дар бахши «Лоиҳаҳо» бо филтрҳои самтҳо метавонед бинед.`
        : lang === 'en'
          ? `Key Active & Historical Programs of PO "Chashmai Hayot":\n\n${activeLines}\n\nUse the animated direction filters in the Projects section to explore full goals, donors, and outcomes.`
          : `Ключевые проекты и программы ОО «Чашмаи Ҳаёт»:\n\n${activeLines}\n\nВ разделе проектов можно отфильтровать инициативы по направлениям (Защита и PSEA, Образование, Поддержка семей, Сообщество).`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Кушодани бахши лоиҳаҳо'
              : lang === 'en'
                ? 'Go to Projects Section'
                : 'Перейти к проектам',
          action: 'scroll-projects',
        },
      ],
    };
  }

  // 10. LEGAL AID & PSYCHOSOCIAL SUPPORT
  if (
    includesAny(normalized, [
      'юрид',
      'право',
      'адвокат',
      'консультац',
      'суд',
      'алимент',
      'имущ',
      'домашн',
      'психолог',
      'бесплатн',
      'ҳуқуқ',
      'хукук',
      'ройгон',
      'машварат',
      'равон',
      'оила',
      'huquq',
      'roigon',
      'roygon',
      'legal',
      'lawyer',
      'free',
      'aid',
      'domestic',
      'counsel',
      'property',
    ])
  ) {
    const reply =
      lang === 'tj'
        ? 'Кӯмаки ройгони ҳуқуқӣ ва равонии ТҶ «Чашмаи Ҳаёт» аз соли 1998 махфӣ ва ройгон фаъолият мекунад:\n\n' +
          `1. Ба хати доимӣ занг занед: ${phone1} ё ${phone2} (${workingHours}).\n` +
          `2. Ба қабулгоҳи ҷамъиятӣ муроҷиат кунед: ${officeAddress}.\n` +
          `3. Ё дар шакли тамоси сомона дархост гузоред — ҳуқуқшинос дар 1–2 рӯзи корӣ бо шумо тамос мегирад.\n\n` +
          'Мо оид ба ҳуқуқи занон, баҳсҳои молумулкиву замин, алимент, барқароркунии ҳуҷҷатҳо ва ҳифз аз зӯроварӣ ёрӣ мерасонем.'
        : lang === 'en'
          ? 'PO Chashmai Hayot provides free, confidential legal and psychological aid since 1998:\n\n' +
            `1. Call our hotline: ${phone1} or ${phone2} (${workingHours}).\n` +
            `2. Visit our Khujand reception desk: ${officeAddress}.\n` +
            `3. Or submit an online inquiry — a lawyer responds within 1–2 business days.\n\n` +
            'We help with women’s rights, property and land disputes, alimony, civil documents, and domestic violence protection.'
          : 'Бесплатная юридическая и психологическая помощь ОО «Чашмаи Ҳаёт» работает с 1998 года конфиденциально и без оплаты:\n\n' +
            `1. Позвоните на горячую линию: ${phone1} или ${phone2} (${workingHours}).\n` +
            `2. Обратитесь в общественную приёмную: ${officeAddress}.\n` +
            `3. Или оставьте заявку в форме обратной связи на сайте — юрист ответит в течение 1–2 рабочих дней.\n\n` +
            'Мы помогаем по вопросам прав женщин, алиментов, имущественных и земельных споров, восстановления документов и защиты от насилия.';

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Гузаштан ба шакли тамос'
              : lang === 'en'
                ? 'Open Contact & Legal Request Form'
                : 'Перейти к форме записи и контактам',
          action: 'scroll-contacts',
        },
      ],
    };
  }

  // 11. SAFE LABOR MIGRATION & REINTEGRATION
  if (
    includesAny(normalized, [
      'миграц',
      'памятк',
      'трудов',
      'патент',
      'билет',
      'договор',
      'границ',
      'выезд',
      'росси',
      'реинтеграц',
      'муҳоҷир',
      'мухочир',
      'сафар',
      'шартнома',
      'коргар',
      'muhojir',
      'safar',
      'migration',
      'migrant',
      'travel',
      'contract',
      'abroad',
      'reintegration',
    ])
  ) {
    const reply =
      lang === 'tj'
        ? 'Ёддошти муҳоҷирати бехатари меҳнатӣ аз ТҶ «Чашмаи Ҳаёт»:\n\n' +
          '1. Пеш аз сафар мӯҳлати шиносномаи хориҷӣ ва набудани манъи вурудро санҷед.\n' +
          '2. Ҳеҷ гоҳ шиносномаи аслии худро ба корфармо ё миёнарав надиҳед.\n' +
          '3. Шартномаи меҳнатиро расман дар шакли хаттӣ баста, сари вақт ба қайд гузаред.\n' +
          `4. Рақамҳои наздикон, сафорат ва хати доимии моро захира кунед: ${phone1}.\n\n` +
          'Дар ҳолати напардохтани музд ё гирифтани ҳуҷҷатҳо фавран ба мо муроҷиат намоед.'
        : lang === 'en'
          ? 'Safe Labor Migration Checklist from PO Chashmai Hayot:\n\n' +
            '1. Verify passport validity and entry status before departure.\n' +
            '2. Never surrender your original passport to any employer or broker.\n' +
            '3. Sign a written employment contract and complete legal registration promptly.\n' +
            `4. Keep emergency contacts saved, including our hotline: ${phone1}.\n\n` +
            'If you experience wage theft or document confiscation, reach out immediately for free legal support.'
          : 'Памятка по безопасной трудовой миграции от ОО «Чашмаи Ҳаёт»:\n\n' +
            '1. Перед выездом проверьте срок загранпаспорта и отсутствие запрета на въезд.\n' +
            '2. Никогда не отдавайте оригинал паспорта работодателю или посреднику.\n' +
            '3. Заключайте письменный трудовой договор и вовремя оформляйте регистрацию.\n' +
            `4. Сохраните контакты близких, консульства и нашей горячей линии: ${phone1}.\n\n` +
            'При невыплате зарплаты или давлении сразу обращайтесь за бесплатной правовой защитой.';

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Тамос оид ба муҳоҷират'
              : lang === 'en'
                ? 'Contact Migration Support Desk'
                : 'Связаться по вопросам миграции',
          action: 'scroll-contacts',
        },
      ],
    };
  }

  // 12. ENGLISH ACCESS YOUTH SCHOLARSHIP
  if (
    includesAny(normalized, [
      'access',
      'английск',
      'школ',
      '9 класс',
      'ученик',
      'преподавател',
      'учител',
      'ваканс',
      'куляб',
      'ховалинг',
      'молодёж',
      'стипенд',
      'синфи 9',
      'омӯзгор',
      'кӯлоб',
      'ҷавонон',
      'англис',
      'english',
      'scholarship',
      'student',
      'teacher',
      'kulob',
      'khovaling',
      'youth',
    ])
  ) {
    const reply =
      lang === 'tj'
        ? 'Барномаи English Access Scholarship Program (2026–2028) бо дастгирии Сафорати ИМА дар Тоҷикистон (Кӯлоб ва Ховалинг):\n\n' +
          '• Барои хонандагони синфи 9 (курсҳои ройгони 2-сола): қабул то 2 ноябри 2026. Ҳуҷҷатҳо: шаҳодатномаи таваллуд, расми 3×4, маълумотнома аз мактаб, 2 тавсиянома.\n' +
          '• Озмуни омӯзгорони забони англисӣ (собиқаи кор аз 3 сол): қабул то 26 октябри 2026.\n' +
          '• Телефонҳои барнома: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.'
        : lang === 'en'
          ? 'English Access Scholarship Program (2026–2028), supported by the U.S. Embassy in Tajikistan (Kulob & Khovaling):\n\n' +
            '• For 9th-grade students (free 2-year scholarship): apply by Nov 2, 2026 with birth certificate, 3×4 photo, school letter, and 2 recommendations.\n' +
            '• For English instructors (3+ years experience): apply by Oct 26, 2026.\n' +
            '• Program hotlines: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.'
          : 'Программа English Access Scholarship Program (2026–2028) при поддержке Посольства США в Таджикистане (г. Куляб и Ховалингский район):\n\n' +
            '• Для учащихся 9-х классов (бесплатные 2-годичные курсы): приём заявок до 2 ноября 2026 г. (свидетельство о рождении, фото 3×4, справка из школы, 2 рекомендации).\n' +
            '• Для преподавателей английского языка (стаж от 3 лет): приём документов до 26 октября 2026 г.\n' +
            '• Координаторы программы: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.';

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Шартҳои барнома дар бахши лоиҳаҳо'
              : lang === 'en'
                ? 'View Access Program Details'
                : 'Смотреть условия программы',
          action: 'scroll-projects',
        },
      ],
    };
  }

  // 13. CONTACTS, HOTLINE & KHUJAND HEADQUARTERS
  if (
    includesAny(normalized, [
      'контакт',
      'горяч',
      'лини',
      'телефон',
      'номер',
      'адрес',
      'фирдоус',
      'фирдавс',
      'график',
      'почт',
      'email',
      'офис',
      'тамос',
      'рақам',
      'ракам',
      'суроға',
      'сурога',
      'хати',
      'занг',
      'hotline',
      'phone',
      'address',
      'hours',
      'contact',
      'office',
      'chashmaihayottj',
    ])
  ) {
    const reply =
      lang === 'tj'
        ? 'Тамос, суроға ва шахсони масъули ТҶ «Чашмаи Ҳаёт»:\n\n' +
          `• Суроғаи дафтар: ${officeAddress}\n` +
          `• Хати доимӣ: ${phone1}${phone2 ? `, ${phone2}` : ''}\n` +
          `• Почтаи ПСЭН/PSEA: ${pseaEmail}\n` +
          `• Почтаи расмӣ: ${mainEmail} | rboboeva@gmail.com\n` +
          `• Шахсони масъули ПСЭН: ${pseaOfficers}\n` +
          `• Соатҳои корӣ: ${workingHours}`
        : lang === 'en'
          ? 'Official Contacts & Headquarters of PO "Chashmai Hayot":\n\n' +
            `• Office Address: ${officeAddress}\n` +
            `• Hotlines: ${phone1}${phone2 ? `, ${phone2}` : ''}\n` +
            `• Dedicated PSEA Email: ${pseaEmail}\n` +
            `• General & Donor Email: ${mainEmail} | rboboeva@gmail.com\n` +
            `• PSEA Focal Points: ${pseaOfficers}\n` +
            `• Working Hours: ${workingHours}`
          : 'Контакты и адрес ОО «Чашмаи Ҳаёт»:\n\n' +
            `• Головной офис: ${officeAddress}\n` +
            `• Горячая линия: ${phone1}${phone2 ? `, ${phone2}` : ''}\n` +
            `• Конфиденциальная почта ПСЭН: ${pseaEmail}\n` +
            `• Общая почта: ${mainEmail} | rboboeva@gmail.com\n` +
            `• Ответственные за ПСЭН: ${pseaOfficers}\n` +
            `• График работы: ${workingHours}`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Кушодани бахши тамос'
              : lang === 'en'
                ? 'Go to Contacts & Form'
                : 'Перейти к разделу контактов',
          action: 'scroll-contacts',
        },
        {
          label:
            lang === 'tj'
              ? 'Шикояти махфӣ (PSEA)'
              : lang === 'en'
                ? 'Confidential PSEA Report'
                : 'Подать обращение PSEA',
          action: 'open-whistleblowing',
        },
      ],
    };
  }

  // 14. DONORS, PARTNERS, NEWS & HEALTH FALLBACKS
  if (
    includesAny(normalized, [
      'партн',
      'донор',
      'грант',
      'волонт',
      'шарик',
      'partner',
      'donor',
      'grant',
      'volunteer',
    ])
  ) {
    const partnerNames = (partnersList || [])
      .slice(0, 6)
      .map((p) => (lang === 'tj' ? p.nameTj : lang === 'en' ? p.nameEn : p.nameRu))
      .join(', ');

    const reply =
      lang === 'tj'
        ? `Шарикон ва ҳамкории байналмилалии ТҶ «Чашмаи Ҳаёт»:\n\nМо бо ${partnerNames} ва сохторҳои давлатӣ ҳамкорӣ дорем. Барои пешниҳоди шарикӣ ё волонтёрӣ тугмаи зеринро истифода баред ё ба ${mainEmail} нависед.`
        : lang === 'en'
          ? `Partnerships & Donors at PO "Chashmai Hayot":\n\nWe partner with ${partnerNames} and state institutions under 85/10/5 financial transparency. Use the button below or email ${mainEmail} to propose a partnership or grant collaboration.`
          : `Партнёры и сотрудничество ОО «Чашмаи Ҳаёт»:\n\nМы работаем с ${partnerNames} и государственными структурами по модели прозрачности 85/10/5. Чтобы обсудить грант, проект или волонтёрство, откройте форму партнёрства или напишите на ${mainEmail}.`;

    return {
      reply,
      detectedLang: lang,
      actionLinks: [
        {
          label:
            lang === 'tj'
              ? 'Шарик шудан / Дастгирӣ'
              : lang === 'en'
                ? 'Become a Partner'
                : 'Стать партнёром',
          action: 'open-partner',
        },
      ],
    };
  }

  if (
    includesAny(normalized, ['вич', 'спид', 'туберкул', 'сил', 'здоров', 'саломат', 'hiv', 'tb', 'health'])
  ) {
    const reply =
      lang === 'tj'
        ? `Самти «Саломатӣ ва пешгирии ВНМО/БПНМ ва сил»:\n\nТҶ «Чашмаи Ҳаёт» аз соли 2005 бо СБМ (IOM) ва ассотсиатсияи «Муҳоҷират ва сил» ба муҳоҷирон ва оилаҳояшон кӯмаки махфии тиббӣ-иҷтимоӣ мерасонад. Телефон: ${phone1}.`
        : lang === 'en'
          ? `Health, HIV/AIDS & TB Prevention:\n\nSince 2005, PO Chashmai Hayot mobilizes communities with IOM and the "Migration & Tuberculosis" Association for confidential health referrals. Call ${phone1}.`
          : `Направление «Здоровье, профилактика ВИЧ/СПИД и туберкулёза»:\n\nС 2005 года мы реализуем программы с МОМ и ассоциацией «Миграция и туберкулёз» для мигрантов и их семей. За конфиденциальным перенаправлением звоните ${phone1}.`;
    return { reply, detectedLang: lang };
  }

  // Dynamic Search across FAQ_ITEMS, NEWS, PROJECTS
  const matchedStaticFaq = FAQ_ITEMS.find((f) => {
    const hay = `${f.question[lang]} ${f.answer[lang]}`.toLowerCase();
    return tokens.some((w) => w.length >= 4 && hay.includes(w));
  });
  if (matchedStaticFaq) {
    return {
      reply: `${matchedStaticFaq.question[lang]}\n\n${matchedStaticFaq.answer[lang]}`,
      detectedLang: lang,
    };
  }

  const matchedNews = (newsList || []).find((n) => {
    if (n.published === false) return false;
    const hay = `${n.titleRu} ${n.titleTj} ${n.titleEn} ${n.excerptRu}`.toLowerCase();
    return tokens.some((w) => w.length >= 4 && hay.includes(w));
  });
  if (matchedNews) {
    const title = lang === 'tj' ? matchedNews.titleTj : lang === 'en' ? matchedNews.titleEn : matchedNews.titleRu;
    const excerpt =
      lang === 'tj' ? matchedNews.excerptTj : lang === 'en' ? matchedNews.excerptEn : matchedNews.excerptRu;
    return {
      reply: `${title} (${matchedNews.date})\n\n${excerpt}`,
      detectedLang: lang,
    };
  }

  // 15. HELPFUL SMART OVERVIEW FALLBACK
  const directionsSummary = WORK_DIRECTIONS.map((d) => `• ${d.title[lang]}`).join('\n');
  const pubCount = PUBLICATIONS.length;

  if (lang === 'tj') {
    return {
      detectedLang: lang,
      reply:
        `ТҶ «Чашмаи Ҳаёт» аз соли 1998 дар Тоҷикистон фаъолият дорад (${beneficiariesHero} баҳрагиранда, ${pubCount}+ нашрия, 60+ лоиҳа):\n\n` +
        `${directionsSummary}\n\n` +
        `Шумо метавонед дар бораи ягон ноҳияи Суғд, баҳои СБМ (7/8), сертификатҳои AKDN/МОМ/FIDOKOR ё шикояти махфӣ пурсед, ё ба ${phone1} занг занед.`,
      actionLinks: [
        { label: 'Тамос ва муроҷиат', action: 'scroll-contacts' },
        { label: 'Шикояти махфӣ (PSEA)', action: 'open-whistleblowing' },
      ],
    };
  }

  if (lang === 'en') {
    return {
      detectedLang: lang,
      reply:
        `PO "Chashmai Hayot" has served communities since 1998 (${beneficiariesHero} beneficiaries, ${pubCount}+ publications, 60+ projects):\n\n` +
        `${directionsSummary}\n\n` +
        `Ask me about any Sughd district, our IOM 7/8 PSEA assessment, AKDN/IOM/FIDOKOR certificates, or call ${phone1}.`,
      actionLinks: [
        { label: 'Contacts & Inquiry Form', action: 'scroll-contacts' },
        { label: 'Confidential Report (PSEA)', action: 'open-whistleblowing' },
      ],
    };
  }

  return {
    detectedLang: lang,
    reply:
      `ОО «Чашмаи Ҳаёт» работает в Таджикистане с 1998 года (${beneficiariesHero} бенефициаров в год, ${pubCount}+ изданий, 60+ проектов):\n\n` +
      `${directionsSummary}\n\n` +
      `Вы можете спросить о любом районе Согдийской области, оценке МОМ (7/8), сертификатах AKDN / МОМ / FIDOKOR, бесплатной помощи или подать анонимное сообщение PSEA. Горячая линия: ${phone1}.`,
    actionLinks: [
      { label: 'Перейти к контактам', action: 'scroll-contacts' },
      { label: 'Подать жалобу / PSEA конфиденциально', action: 'open-whistleblowing' },
    ],
  };
}
