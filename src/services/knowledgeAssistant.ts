import {
  FAQ_ITEMS,
  POLICY_DOCUMENTS,
  PROJECTS,
  PUBLICATIONS,
  REGIONAL_HUBS,
  WORK_DIRECTIONS,
} from '../data/ngoData';
import type { ChatActionLink, Language } from '../types';

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  answer: Record<Language, string>;
  actions?: Record<Language, ChatActionLink[]>;
}

const KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'legal-aid',
    keywords: [
      'юрид',
      'право',
      'адвокат',
      'консультац',
      'суд',
      'алимент',
      'имущ',
      'домашн',
      'насил',
      'психолог',
      'бесплатн',
      'ҳуқуқ',
      'ройгон',
      'машварат',
      'равон',
      'зӯровар',
      'оила',
      'legal',
      'lawyer',
      'free',
      'aid',
      'domestic',
      'violence',
      'counsel',
      'property',
    ],
    answer: {
      ru:
        'Бесплатная юридическая и психологическая помощь ОО «Чашмаи Ҳаёт» работает с 1998 года конфиденциально и бесплатно:\n\n' +
        '1. Позвоните на горячую линию: +992 92 825 32 66 или +992 92 117 99 91 (Пн–Пт 9:00–16:00, Сб 9:00–13:00).\n' +
        '2. Приходите в общественную приёмную в Худжанде: ул. Фирдоуси, 120/218.\n' +
        '3. Или оставьте заявку онлайн через форму обратной связи — юрист свяжется с вами в течение 1–2 рабочих дней.\n\n' +
        'Мы помогаем в вопросах защиты прав женщин, имущественных и земельных споров, алиментов, восстановления документов и поддержки при домашнем насилии.',
      tj:
        'Кӯмаки ройгони ҳуқуқӣ ва равонии ТҶ «Чашмаи Ҳаёт» аз соли 1998 махфӣ ва ройгон фаъолият мекунад:\n\n' +
        '1. Ба хати доимӣ занг занед: +992 92 825 32 66 ё +992 92 117 99 91 (Дш–Ҷм 9:00–16:00, Шб 9:00–13:00).\n' +
        '2. Ба қабулгоҳи ҷамъиятӣ дар ш. Хуҷанд муроҷиат кунед: кӯч. Фирдавсӣ, 120/218.\n' +
        '3. Ё дар шакли тамоси сомона дархост гузоред — ҳуқуқшинос дар 1–2 рӯзи корӣ бо шумо тамос мегирад.\n\n' +
        'Мо оид ба ҳуқуқи занон, баҳсҳои молумулкиву замин, алимент, барқароркунии ҳуҷҷатҳо ва ҳифз аз зӯроварии хонаводагӣ ёрӣ мерасонем.',
      en:
        'PO Chashmai Hayot provides free, confidential legal and psychological aid since 1998:\n\n' +
        '1. Call our hotline: +992 92 825 32 66 or +992 92 117 99 91 (Mon–Fri 9:00–16:00, Sat 9:00–13:00).\n' +
        '2. Visit our Khujand reception desk: 120/218 Firdousi St., Khujand.\n' +
        '3. Or submit an online request via our contact form — a specialist responds within 1–2 business days.\n\n' +
        'We assist with women’s rights, property and land disputes, alimony, civil documents, and domestic violence protection.',
    },
    actions: {
      ru: [{ label: 'Перейти к форме записи и контактам', action: 'scroll-contacts' }],
      tj: [{ label: 'Гузаштан ба шакли тамос', action: 'scroll-contacts' }],
      en: [{ label: 'Open Contact & Legal Request Form', action: 'scroll-contacts' }],
    },
  },
  {
    id: 'safe-migration',
    keywords: [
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
      'сафар',
      'шартнома',
      'коргар',
      'migration',
      'migrant',
      'travel',
      'contract',
      'abroad',
      'reintegration',
    ],
    answer: {
      ru:
        'Памятка по безопасной трудовой миграции от ОО «Чашмаи Ҳаёт»:\n\n' +
        '1. Перед выездом проверьте действительность загранпаспорта и отсутствие запрета на въезд.\n' +
        '2. Никогда и никому не отдавайте свой оригинал паспорта на хранение (даже работодателю или посреднику).\n' +
        '3. Оформляйте официальный трудовой договор в письменном виде и регистрируйтесь по месту пребывания в установленные законом сроки.\n' +
        '4. Сохраните контакты близких, посольства/консульства РТ и горячей линии ОО «Чашмаи Ҳаёт»: +992 92 825 32 66.\n\n' +
        'Если вы или ваши близкие столкнулись с невыплатой зарплаты, изъятием документов или риском эксплуатации — обратитесь к нам за бесплатной правовой поддержкой.',
      tj:
        'Ёддошти муҳоҷирати бехатари меҳнатӣ аз ТҶ «Чашмаи Ҳаёт»:\n\n' +
        '1. Пеш аз сафар мӯҳлати шиносномаи хориҷӣ ва набудани манъи вурудро санҷед.\n' +
        '2. Ҳеҷ гоҳ шиносномаи аслии худро ба корфармо ё миёнарав надиҳед.\n' +
        '3. Шартномаи меҳнатиро расман дар шакли хаттӣ баста, сари вақт ба қайди муҳоҷиратӣ гузаред.\n' +
        '4. Рақамҳои наздикон, сафорати ҶТ ва хати доимии моро захира кунед: +992 92 825 32 66.\n\n' +
        'Дар ҳолати напардохтани музд ё гирифтани ҳуҷҷатҳо фавран ба мо муроҷиат намоед.',
      en:
        'Safe Labor Migration Checklist from PO Chashmai Hayot:\n\n' +
        '1. Verify passport validity and entry status before departure.\n' +
        '2. Never surrender your original passport to any employer or broker.\n' +
        '3. Sign a written employment contract and complete timely legal registration at your destination.\n' +
        '4. Keep emergency contacts saved, including your nearest Tajik consulate and our hotline: +992 92 825 32 66.\n\n' +
        'If you face wage theft, document confiscation, or exploitation, contact our team for free legal assistance.',
    },
    actions: {
      ru: [{ label: 'Связаться по вопросам миграции', action: 'scroll-contacts' }],
      tj: [{ label: 'Тамос оид ба масъалаи муҳоҷират', action: 'scroll-contacts' }],
      en: [{ label: 'Contact Migration Support Desk', action: 'scroll-contacts' }],
    },
  },
  {
    id: 'hotline-contacts',
    keywords: [
      'горяч',
      'лини',
      'телефон',
      'номер',
      'адрес',
      'худжанд',
      'фирдоус',
      'график',
      'час',
      'почт',
      'email',
      'рақам',
      'суроға',
      'хуҷанд',
      'фирдавс',
      'хати',
      'занг',
      'hotline',
      'phone',
      'address',
      'khujand',
      'hours',
      'contact',
      'office',
    ],
    answer: {
      ru:
        'Контакты и горячая линия ОО «Чашмаи Ҳаёт»:\n\n' +
        '• Горячая линия и приёмная: +992 92 825 32 66, +992 92 117 99 91\n' +
        '• Адрес головного офиса: г. Худжанд, ул. Фирдоуси, 120/218, Согдийская область\n' +
        '• Часы работы: Пн–Пт 9:00–16:00, Сб 9:00–13:00\n' +
        '• Email: ngo.chashmaihayot.tj@gmail.com | rboboeva@gmail.com | marhabohon72@mail.ru\n' +
        '• Справки по программе English Access (Куляб, Ховалинг): +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45',
      tj:
        'Тамос ва хати доимии ТҶ «Чашмаи Ҳаёт»:\n\n' +
        '• Хати доимӣ ва қабулгоҳ: +992 92 825 32 66, +992 92 117 99 91\n' +
        '• Суроғаи дафтари марказӣ: ш. Хуҷанд, кӯч. Фирдавсӣ, 120/218, вилояти Суғд\n' +
        '• Соатҳои корӣ: Дш–Ҷм 9:00–16:00, Шб 9:00–13:00\n' +
        '• Почтаи электронӣ: ngo.chashmaihayot.tj@gmail.com | rboboeva@gmail.com\n' +
        '• Маълумот оид ба барномаи English Access (Кӯлоб, Ховалинг): +992 92 117 99 91, +992 92 835 55 22',
      en:
        'PO Chashmai Hayot Hotlines & Office Contacts:\n\n' +
        '• Hotline & Legal Aid Desk: +992 92 825 32 66, +992 92 117 99 91\n' +
        '• Headquarters: 120/218 Firdousi St., Khujand, Sughd Region, Tajikistan\n' +
        '• Working Hours: Mon–Fri 9:00–16:00, Sat 9:00–13:00\n' +
        '• Email: ngo.chashmaihayot.tj@gmail.com | rboboeva@gmail.com | marhabohon72@mail.ru\n' +
        '• English Access Inquiries (Kulob & Khovaling): +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45',
    },
    actions: {
      ru: [{ label: 'Открыть раздел контактов', action: 'scroll-contacts' }],
      tj: [{ label: 'Кушодани бахши тамос', action: 'scroll-contacts' }],
      en: [{ label: 'Go to Contacts Section', action: 'scroll-contacts' }],
    },
  },
  {
    id: 'trafficking-psea',
    keywords: [
      'торговл',
      'эксплуатац',
      'трафик',
      'жалоб',
      'аноним',
      'psea',
      'домогател',
      'злоупотреб',
      'нарушен',
      'хариду',
      'фурӯш',
      'шикоят',
      'беном',
      'истисмор',
      'trafficking',
      'exploitation',
      'abuse',
      'complaint',
      'whistleblow',
      'anonymous',
      'report',
    ],
    answer: {
      ru:
        'ОО «Чашмаи Ҳаёт» действует по международному стандарту нулевой терпимости (PSEA) и помогает пострадавшим от торговли людьми:\n\n' +
        '1. Экстренная помощь при угрозе торговли людьми или трудовой эксплуатации: звоните +992 92 825 32 66 или +992 92 117 99 91.\n' +
        '2. Конфиденциальная или анонимная жалоба (PSEA / качество помощи): используйте специальную форму «Подать обращение или жалобу (Конфиденциально)» — имя, телефон и email не требуются.\n' +
        '3. Обращение напрямую сохраняется в защищённый раздел панели комиссии по этике организации.',
      tj:
        'ТҶ «Чашмаи Ҳаёт» тибқи меъёри байналмилалии PSEA (таҳаммулнопазирии сифр) фаъолият намуда, ба ҷабрдидагони хариду фурӯши одамон кӯмак мерасонад:\n\n' +
        '1. Кӯмаки фаврӣ: +992 92 825 32 66 ё +992 92 117 99 91.\n' +
        '2. Шикояти махфӣ ё беном (PSEA): тугмаи «Фиристодани муроҷиат ё шикоят (Махфӣ)»-ро истифода баред — ном ва рақам талаб карда намешаванд.\n' +
        '3. Паём мустақиман ба бахши махфии комиссияи ахлоқ ворид мешавад.',
      en:
        'PO Chashmai Hayot enforces international Zero-Tolerance PSEA safeguarding and supports trafficking survivors:\n\n' +
        '1. Urgent counter-trafficking assistance: call +992 92 825 32 66 or +992 92 117 99 91.\n' +
        '2. Submit a Confidential or Anonymous Complaint (PSEA / safeguarding / service quality): use our dedicated Whistleblowing modal — no name, phone, or email required.\n' +
        '3. All reports go directly to our secure, restricted Ethics & Safeguarding review queue.',
    },
    actions: {
      ru: [{ label: 'Подать конфиденциальную жалобу сейчас', action: 'open-whistleblowing' }],
      tj: [{ label: 'Фиристодани шикояти махфӣ', action: 'open-whistleblowing' }],
      en: [{ label: 'Submit Confidential Report Now', action: 'open-whistleblowing' }],
    },
  },
  {
    id: 'youth-access',
    keywords: [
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
    ],
    answer: {
      ru:
        'Программа English Access Scholarship Program (2026–2028) при поддержке Посольства США в Таджикистане (г. Куляб и Ховалингский район):\n\n' +
        '• Для учащихся 9-х классов (бесплатные 2-годичные курсы): приём заявок до 2 ноября 2026 г. Нужны свидетельство о рождении, фото 3×4, справка из школы и 2 рекомендации.\n' +
        '• Вакансия для преподавателей английского языка (стаж от 3 лет, свободный английский): приём документов до 26 октября 2026 г.\n' +
        '• Телефоны координаторов программы: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.',
      tj:
        'Барномаи English Access Scholarship Program (2026–2028) бо дастгирии Сафорати ИМА дар Тоҷикистон (Кӯлоб ва Ховалинг):\n\n' +
        '• Барои хонандагони синфи 9 (курсҳои ройгони 2-сола): қабул то 2 ноябри 2026. Ҳуҷҷатҳо: шаҳодатномаи таваллуд, расми 3×4, маълумотнома аз мактаб, 2 тавсиянома.\n' +
        '• Озмуни омӯзгорони забони англисӣ (собиқаи кор аз 3 сол): қабул то 26 октябри 2026.\n' +
        '• Телефонҳо: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.',
      en:
        'English Access Scholarship Program (2026–2028), supported by the U.S. Embassy in Tajikistan (Kulob & Khovaling):\n\n' +
        '• For 9th-grade students (free 2-year scholarship): apply by November 2, 2026 with birth certificate, 3×4 photo, school confirmation, and 2 recommendations.\n' +
        '• For English instructors (3+ years experience): apply by October 26, 2026.\n' +
        '• Program inquiry hotlines: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.',
    },
    actions: {
      ru: [{ label: 'Смотреть проекты и условия набора', action: 'scroll-projects' }],
      tj: [{ label: 'Дидани лоиҳаҳо ва шартҳои қабул', action: 'scroll-projects' }],
      en: [{ label: 'View Active Projects & Access Program', action: 'scroll-projects' }],
    },
  },
  {
    id: 'hiv-health',
    keywords: [
      'вич',
      'спид',
      'здоров',
      'туберкулез',
      'туберкул',
      'репродуктив',
      'внмо',
      'бпнм',
      'сил',
      'саломат',
      'hiv',
      'aids',
      'health',
      'tb',
      'tuberculosis',
    ],
    answer: {
      ru:
        'Направление «Здоровье и профилактика ВИЧ/СПИД»:\n\n' +
        'ОО «Чашмаи Ҳаёт» с 2005 года реализует программы мобилизации общин по профилактике ВИЧ/СПИДа и туберкулёза среди трудовых мигрантов и их семей (совместно с МОМ, ассоциациями «Хамкории боздошти сил» и «Миграция и туберкулёз»), а также информирование по репродуктивному здоровью. Консультации и перенаправление в профильные медцентры можно получить по телефону +992 92 825 32 66.',
      tj:
        'Самти «Саломатӣ ва пешгирии ВНМО/БПНМ»:\n\n' +
        'ТҶ «Чашмаи Ҳаёт» аз соли 2005 барномаҳои пешгирии ВНМО ва силро дар байни муҳоҷирони меҳнатӣ ва оилаҳояшон (якҷо бо СБМ ва ассотсиатсияҳои «Ҳамкории боздошти сил» ва «Муҳоҷират ва сил») амалӣ мекунад. Барои машварати махфӣ ба +992 92 825 32 66 муроҷиат намоед.',
      en:
        'Health, HIV/AIDS & TB Prevention:\n\n' +
        'Since 2005, PO Chashmai Hayot leads community mobilization for HIV/AIDS and tuberculosis prevention among labor migrants and families (with IOM and the "Migration & Tuberculosis" Association) alongside reproductive health awareness. Call +992 92 825 32 66 for confidential guidance.',
    },
  },
  {
    id: 'partner-donor-reports',
    keywords: [
      'партн',
      'донор',
      'грант',
      'поддерж',
      'волонт',
      'отчёт',
      'отчет',
      'бюджет',
      'аудит',
      'устав',
      'документ',
      'шарик',
      'ҳисобот',
      'ҳуҷҷат',
      'оиннома',
      'молия',
      'partner',
      'donor',
      'grant',
      'support',
      'volunteer',
      'report',
      'audit',
      'transparency',
      'budget',
      'charter',
    ],
    answer: {
      ru:
        'Прозрачность, отчётность и партнёрство с ОО «Чашмаи Ҳаёт»:\n\n' +
        '• Распределение средств: 85% направляется напрямую на программы помощи бенефициарам, 10% — на развитие сообществ, 5% — административные расходы и аудит.\n' +
        '• В разделе «Прозрачность и документы» доступны годовые отчёты за 2023–2026 гг., политики PSEA, GEP и Устав (Рег. № 004-2075 «А»).\n' +
        '• Для обсуждения гранта, партнёрства или волонтёрства нажмите кнопку «Стать партнёром / Поддержать инициативу» или напишите на ngo.chashmaihayot.tj@gmail.com.',
      tj:
        'Шаффофият, ҳисоботдиҳӣ ва шарикӣ бо ТҶ «Чашмаи Ҳаёт»:\n\n' +
        '• Тақсимоти маблағҳо: 85% мустақиман ба барномаҳои кӯмак, 10% ба рушди ҷомеаҳо, 5% ба хароҷоти маъмурӣ ва аудит.\n' +
        '• Дар бахши «Ҳуҷҷатҳо» ҳисоботҳои солонаи 2023–2026, сиёсатҳои PSEA, GEP ва Оиннома дастрасанд.\n' +
        '• Барои шарикӣ ё волонтёрӣ тугмаи «Шарик шудан / Дастгирии ташаббус»-ро пахш кунед.',
      en:
        'Transparency, Reporting & Partnerships at PO Chashmai Hayot:\n\n' +
        '• Fund Allocation: 85% direct beneficiary aid & programs, 10% community capacity building, 5% administration & audit.\n' +
        '• Annual Reports (2023–2026), PSEA Policy, Gender Equality Plan (GEP), and Registration Charter (No. 004-2075 "A") are published in our Documents & Transparency section.\n' +
        '• Donors, partners, and volunteers can connect directly via the "Partner / Support Initiative" modal or ngo.chashmaihayot.tj@gmail.com.',
    },
    actions: {
      ru: [
        { label: 'Стать партнёром / Поддержать', action: 'open-partner' },
        { label: 'Открыть отчёты и политики', action: 'scroll-documents' },
      ],
      tj: [
        { label: 'Шарик шудан / Дастгирӣ', action: 'open-partner' },
        { label: 'Кушодани ҳисоботҳо ва сиёсатҳо', action: 'scroll-documents' },
      ],
      en: [
        { label: 'Partner / Support Initiative', action: 'open-partner' },
        { label: 'View Reports & Policies', action: 'scroll-documents' },
      ],
    },
  },
];

export function detectQueryLanguage(text: string, fallback: Language): Language {
  const trimmed = text.trim();
  if (!trimmed) return fallback;

  // Tajik-specific Cyrillic letters: ғ, ӣ, қ, ӯ, ҳ, ҷ
  if (/[ғӣқӯҳҷҒӢҚӮҲҶ]/.test(trimmed)) {
    return 'tj';
  }
  // Check common Tajik words written without special letters or Latin-heavy English
  const lower = trimmed.toLowerCase();
  if (/\b(салом|ташаккур|кӯмак|муҳоҷират|хуҷанд|ҳуқуқ|барои|дар|бо|шумо|чӣ)\b/i.test(lower)) {
    return 'tj';
  }
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(trimmed);
  const hasLatin = /[a-zA-Z]/.test(trimmed);

  if (hasLatin && !hasCyrillic) {
    return 'en';
  }
  if (hasCyrillic) {
    return fallback === 'tj' ? 'tj' : 'ru';
  }
  return fallback;
}

export function queryKnowledgeAssistant(
  userQuery: string,
  uiLang: Language
): { reply: string; actionLinks?: ChatActionLink[] } {
  const detectedLang = detectQueryLanguage(userQuery, uiLang);
  const normalized = userQuery.toLowerCase();

  let bestScore = 0;
  let bestEntry: KnowledgeEntry | null = null;

  for (const entry of KNOWLEDGE_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length >= 6 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return {
      reply: bestEntry.answer[detectedLang],
      actionLinks: bestEntry.actions?.[detectedLang],
    };
  }

  // Fallback search across Projects, Regional Hubs, FAQ, and Publications
  const matchedProjects = PROJECTS.filter((p) => {
    const hay = `${p.title[detectedLang]} ${p.summary[detectedLang]} ${p.geography[detectedLang]}`.toLowerCase();
    return normalized.split(/\s+/).some((w) => w.length > 3 && hay.includes(w));
  });

  if (matchedProjects.length > 0) {
    const p = matchedProjects[0];
    return {
      reply: `${p.title[detectedLang]} (${p.period})\n\n${p.summary[detectedLang]}\n\n• ${p.donor[detectedLang]}\n• ${p.geography[detectedLang]}`,
      actionLinks: [
        {
          label:
            detectedLang === 'tj'
              ? 'Гузаштан ба бахши лоиҳаҳо'
              : detectedLang === 'en'
                ? 'View in Projects Section'
                : 'Открыть раздел проектов',
          action: 'scroll-projects',
        },
      ],
    };
  }

  const matchedHub = REGIONAL_HUBS.find((h) => {
    const hay = `${h.name[detectedLang]} ${h.focus[detectedLang]}`.toLowerCase();
    return normalized.split(/\s+/).some((w) => w.length > 3 && hay.includes(w));
  });

  if (matchedHub) {
    return {
      reply: `${matchedHub.name[detectedLang]} — ${matchedHub.role[detectedLang]}\n\n${matchedHub.focus[detectedLang]}\n${matchedHub.addressOrDesk[detectedLang]}\nТел: ${matchedHub.hotline}`,
      actionLinks: [
        {
          label:
            detectedLang === 'tj'
              ? 'Маълумоти тамос'
              : detectedLang === 'en'
                ? 'Contacts & Map'
                : 'Контакты и филиалы',
          action: 'scroll-contacts',
        },
      ],
    };
  }

  const matchedFaq = FAQ_ITEMS.find((f) => {
    const hay = `${f.question[detectedLang]} ${f.answer[detectedLang]}`.toLowerCase();
    return normalized.split(/\s+/).some((w) => w.length > 4 && hay.includes(w));
  });

  if (matchedFaq) {
    return {
      reply: `${matchedFaq.question[detectedLang]}\n\n${matchedFaq.answer[detectedLang]}`,
    };
  }

  // Helpful general overview matching active or detected language
  const directionsSummary = WORK_DIRECTIONS.map((d) => `• ${d.title[detectedLang]}`).join('\n');
  const pubCount = PUBLICATIONS.length;

  if (detectedLang === 'tj') {
    return {
      reply:
        `ТҶ «Чашмаи Ҳаёт» аз соли 1998 дар Тоҷикистон фаъолият мекунад (${pubCount}+ нашрия, 60+ лоиҳа):\n\n` +
        `${directionsSummary}\n\n` +
        'Барои машварати ройгони ҳуқуқӣ ё равонӣ ба хати доимӣ занг занед: +992 92 825 32 66 / +992 92 117 99 91, ё саволи мушаххастар диҳед (масалан: «муҳоҷират», «кӯмаки ҳуқуқӣ», «English Access»).',
      actionLinks: [
        { label: 'Тамос ва муроҷиат', action: 'scroll-contacts' },
        { label: 'Шикояти махфӣ (PSEA)', action: 'open-whistleblowing' },
      ],
    };
  }

  if (detectedLang === 'en') {
    return {
      reply:
        `PO "Chashmai Hayot" has served communities in Tajikistan since 1998 (${pubCount}+ publications, 60+ projects):\n\n` +
        `${directionsSummary}\n\n` +
        'For free legal or psychological aid, call +992 92 825 32 66 or +992 92 117 99 91, or ask a specific question about legal aid, safe migration, PSEA reporting, or English Access.',
      actionLinks: [
        { label: 'Contacts & Inquiry Form', action: 'scroll-contacts' },
        { label: 'Confidential Report (PSEA)', action: 'open-whistleblowing' },
      ],
    };
  }

  return {
    reply:
      `ОО «Чашмаи Ҳаёт» работает в Таджикистане с 1998 года (${pubCount}+ изданий, 60+ проектов):\n\n` +
      `${directionsSummary}\n\n` +
      'Для бесплатной юридической или психологической помощи позвоните на горячую линию +992 92 825 32 66 / +992 92 117 99 91 или уточните вопрос (например: «юридическая помощь», «безопасная миграция», «English Access», «подать жалобу»).',
    actionLinks: [
      { label: 'Перейти к контактам', action: 'scroll-contacts' },
      { label: 'Подать жалобу конфиденциально', action: 'open-whistleblowing' },
    ],
  };
}
