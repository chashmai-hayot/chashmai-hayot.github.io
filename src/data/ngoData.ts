import type {
  AnnualReportItem,
  CertificateItem,
  Language,
  NewsArticle,
  PartnerItem,
  PolicyDocument,
  ProjectItem,
  PseaStandardItem,
  PublicationItem,
  RegionalHubItem,
  SiteConfigData,
  TeamMemberItem,
} from '../types';

export const WORK_DIRECTIONS: Array<{
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  period: string;
}> = [
  {
    id: 'women_rights',
    period: '1998–2026',
    title: {
      ru: 'Права женщин',
      tj: 'Ҳуқуқи занон',
      en: "Women's Rights",
    },
    description: {
      ru: 'Повышение правовой грамотности, защита имущественных и земельных прав, содействие участию женщин в общественно-политической жизни и гендерному равенству.',
      tj: 'Баланд бардоштани маърифати ҳуқуқӣ, ҳифзи ҳуқуқҳои молумулкӣ ва замин, мусоидат ба иштироки занон дар ҳаёти ҷамъиятиву сиёсӣ.',
      en: 'Legal literacy, property and land rights protection, civic and political leadership, and advancing gender equality.',
    },
  },
  {
    id: 'safe_migration',
    period: '2002–2026',
    title: {
      ru: 'Безопасная миграция',
      tj: 'Муҳоҷирати бехатар',
      en: 'Safe Migration',
    },
    description: {
      ru: 'Информирование о правах трудовых мигрантов, работа «горячей линии», медиапроекты и реинтеграционная помощь уязвимым мигрантам и их семьям.',
      tj: 'Иттилоотонии муҳоҷирони меҳнатӣ оид ба ҳуқуқҳояшон, «хати доимӣ», барномаҳои расонаӣ ва кӯмаки реинтегратсионӣ ба оилаҳои онҳо.',
      en: 'Pre-departure legal orientation, migration hotlines, media campaigns, and reintegration support for vulnerable migrants and families.',
    },
  },
  {
    id: 'anti_trafficking',
    period: '2001–2026',
    title: {
      ru: 'Противодействие торговле людьми',
      tj: 'Мубориза бо хариду фурӯши одамон',
      en: 'Counter-Trafficking',
    },
    description: {
      ru: 'Профилактика торговли людьми, реабилитация пострадавших, выездные мобильные театры и молодёжные лагеря «Молодёжь против ТЛ!».',
      tj: 'Пешгирии хариду фурӯши одамон, дастгирии ҷабрдидагон, театрҳои сайёр ва лагерҳои «Ҷавонон зидди хариду фурӯши одамон!».',
      en: 'Prevention campaigns, survivor rehabilitation, mobile community theater, and youth anti-trafficking advocacy camps.',
    },
  },
  {
    id: 'health_hiv',
    period: '2005–2025',
    title: {
      ru: 'Здоровье и профилактика ВИЧ/СПИД',
      tj: 'Саломатӣ ва пешгирии ВНМО/БПНМ',
      en: 'Health & HIV Prevention',
    },
    description: {
      ru: 'Мобилизация общин в целях профилактики ВИЧ/СПИДа и туберкулёза среди трудовых мигрантов и их семей, просвещение по репродуктивному здоровью.',
      tj: 'Сафарбаркунии ҷомеаҳо барои пешгирии ВНМО ва сил дар байни муҳоҷирон ва оилаҳояшон, маърифати солимии репродуктивӣ.',
      en: 'Community mobilization for HIV/AIDS and TB prevention among labor migrants and reproductive health education.',
    },
  },
  {
    id: 'family_youth',
    period: '2001–2028',
    title: {
      ru: 'Семья, образование и молодёжь',
      tj: 'Оила, маориф ва ҷавонон',
      en: 'Family, Education & Youth',
    },
    description: {
      ru: 'Укрепление института семьи («Кошонаи саодат»), лидерские тренинги, летние школы «Изучаем демократию» и программа English Access (2026–2028).',
      tj: 'Таҳкими оила («Кошонаи саодат»), тренингҳои роҳбарӣ, мактабҳои «Демократияро меомӯзем» ва барномаи English Access (2026–2028).',
      en: 'Family resilience ("Koshonai Saodat"), civic youth camps, and the English Access Scholarship Program (2026–2028).',
    },
  },
  {
    id: 'legal_psych_aid',
    period: '1998–2026',
    title: {
      ru: 'Юридическая и психологическая помощь',
      tj: 'Кӯмаки ҳуқуқӣ ва равонӣ',
      en: 'Legal & Psychological Aid',
    },
    description: {
      ru: 'Бесплатные конфиденциальные консультации с 1998 года. Комплексная поддержка пострадавших от домашнего насилия и торговли людьми.',
      tj: 'Машваратҳои ройгони махфӣ аз соли 1998. Дастгирии ҳамаҷонибаи ҷабрдидагони зӯроварии хонаводагӣ ва хариду фурӯши одамон.',
      en: 'Free confidential legal and psychological counseling since 1998 for survivors of domestic violence and human trafficking.',
    },
  },
];

export const TIMELINE_MILESTONES: Array<{
  year: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
}> = [
  {
    year: '1998',
    title: {
      ru: 'Основание организации',
      tj: 'Таъсиси ташкилот',
      en: 'Foundation of the NGO',
    },
    description: {
      ru: '19 мая 1998 года зарегистрирована в Согдийской области. Первые региональные конференции о роли женщин при поддержке ТФ ИОО.',
      tj: '19 майи соли 1998 дар вилояти Суғд ба қайд гирифта шуд. Нахустин конфронсҳо оид ба нақши занон бо дастгирии ИҶК.',
      en: 'Registered on May 19, 1998 in Sughd Region. Launched regional forums on women’s civic leadership.',
    },
  },
  {
    year: '1999–2001',
    title: {
      ru: 'Партнёрство с ОБСЕ и ЮНИФЕМ',
      tj: 'Шарикӣ бо САҲА ва ЮНИФЕМ',
      en: 'OSCE & UNIFEM Partnership',
    },
    description: {
      ru: 'Проведено более 50 семинаров по правам женщин и зональные семинары о демократии в 17 городах и районах.',
      tj: 'Зиёда аз 50 семинар оид ба ҳуқуқи занон ва семинарҳои минтақавӣ дар 17 шаҳру ноҳия баргузор гардид.',
      en: 'Delivered over 50 workshops on women’s rights and democracy seminars across 17 cities and districts.',
    },
  },
  {
    year: '2002–2009',
    title: {
      ru: 'Горячая линия МОМ',
      tj: 'Хати доимии СБМ',
      en: 'IOM Counter-Trafficking Hotline',
    },
    description: {
      ru: 'Запуск службы «горячей линии» по профилактике торговли людьми совместно с МОМ и массовых акций «Стоп трафик!».',
      tj: 'Ифтитоҳи хадамоти «хати доимӣ» оид ба пешгирии хариду фурӯши одамон якҷо бо СБМ ва маъракаҳои «Стоп трафик!».',
      en: 'Operated a dedicated counter-trafficking hotline with IOM alongside nationwide "Stop Trafficking!" outreach.',
    },
  },
  {
    year: '2005–2014',
    title: {
      ru: 'Профилактика ВИЧ/СПИД',
      tj: 'Пешгирии ВНМО/БПНМ',
      en: 'Community Health & HIV Prevention',
    },
    description: {
      ru: 'Проект МОМ «Мобилизация общин в целях профилактики ВИЧ/СПИД» среди семей мигрантов в Б. Гафуровском и Айнинском районах.',
      tj: 'Лоиҳаи СБМ «Сафарбаркунии ҷомеаҳо барои пешгирии ВНМО» дар ноҳияҳои Б. Ғафуров ва Айнӣ.',
      en: 'Implemented IOM community mobilization for HIV prevention across B. Ghafurov and Ayni districts.',
    },
  },
  {
    year: '2008',
    title: {
      ru: 'Сети женщин-лидеров',
      tj: 'Шабакаҳои занони роҳбар',
      en: 'Women Leadership Networks',
    },
    description: {
      ru: 'При поддержке ПРООН учреждены три новые женские НПО в Согдийской области: «Гурдофарид», «Нахли умед» и «Фарахбахш».',
      tj: 'Бо дастгирии БРСММ се ташкилоти нави занона дар Суғд таъсис ёфтанд: «Гурдофарид», «Нахли умед» ва «Фараҳбахш».',
      en: 'Incubated three independent women’s NGOs in Sughd under UNDP capacity-building support.',
    },
  },
  {
    year: '2013–2021',
    title: {
      ru: 'Проект «Кошонаи саодат»',
      tj: 'Лоиҳаи «Кошонаи саодат»',
      en: 'Koshonai Saodat Family Program',
    },
    description: {
      ru: 'Многолетняя программа укрепления института семьи и правовой поддержки молодых семей совместно с Комитетом по делам женщин.',
      tj: 'Барномаи бисёрсолаи таҳкими оила ва дастгирии ҳуқуқии оилаҳои ҷавон якҷо бо Кумитаи кор бо занон.',
      en: 'Multi-year family resilience initiative in cooperation with the Committee on Women and Family Affairs.',
    },
  },
  {
    year: '2019–2024',
    title: {
      ru: 'Медиа и реинтеграция мигрантов',
      tj: 'Расонаҳо ва реинтегратсияи муҳоҷирон',
      en: 'Media & Migrant Reintegration',
    },
    description: {
      ru: 'ТВ и радиопередачи о безопасной миграции с ТРРК «Тироз» и ЕС; реинтеграционная помощь уязвимым мигрантам с МОМ.',
      tj: 'Барномаҳои ТВ ва радио бо ТРРК «Тироз» ва ИА; кӯмаки реинтегратсионӣ ба муҳоҷирони осебпазир бо СБМ.',
      en: 'Produced safe-migration broadcasts with Tiroz TV & EU and delivered direct IOM reintegration grants.',
    },
  },
  {
    year: '2023–2030',
    title: {
      ru: 'Шестисторонний план и Access 2026–2028',
      tj: 'Нақшаи шашҷониба ва Access 2026–2028',
      en: 'Six-Party Plan & Access 2026–2028',
    },
    description: {
      ru: 'Подписано межведомственное партнёрство, утверждена Стратегия 2026–2030 и запущена программа English Access в Кулябе и Ховалинге.',
      tj: 'Шарикии байниидоравӣ имзо шуд, Стратегияи 2026–2030 тасдиқ гардид ва барномаи English Access дар Кӯлоб ва Ховалинг оғоз ёфт.',
      en: 'Signed 6-party state partnership, adopted Strategy 2026–2030, and launched English Access in Kulob & Khovaling.',
    },
  },
];

export const INITIAL_TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'rakhimova-b',
    initials: 'БР',
    department: 'leadership',
    sortOrder: 1,
    photoUrl: '',
    contactEmail: 'ngo.chashmaihayot.tj@gmail.com',
    contactPhone: '+992 92 825 32 66',
    nameRu: 'Рахимова Биходжал Фатхитдиновна',
    nameTj: 'Раҳимова Биҳоҷал Фатҳитдиновна',
    nameEn: 'Bikhodzhal Rakhimova',
    roleRu: 'Председатель ОО «Чашмаи Ҳаёт» · Учредитель',
    roleTj: 'Раиси ТҶ «Чашмаи Ҳаёт» · Муассис',
    roleEn: 'Chair of PO Chashmai Hayot · Founder',
    bioRu:
      'Государственный деятель и эксперт с 60-летним стажем. Заместитель Премьер-министра СССР (1991). Номинант на Нобелевскую премию мира (2005). Лидер в области гендерного равенства, земельной реформы и прав сельских женщин. Национальный советник ООН-Женщины, UNIFEM и ПРООН.',
    bioTj:
      'Ходими давлатӣ ва коршиноси дорои собиқаи 60-сола. Муовини Сарвазири ИҶШС (1991). Номзад ба Ҷоизаи сулҳи Нобел (2005). Пешвои баробарии гендерӣ, ислоҳоти замин ва ҳуқуқи занони деҳот. Мушовири миллии СММ-Занон ва БРСММ.',
    bioEn:
      'Stateswoman and expert with 60 years of public service. Deputy Prime Minister of the USSR (1991). Nobel Peace Prize nominee (2005). Pioneer in gender equality, land reform, and rural women’s rights; National Advisor to UN Women, UNIFEM, and UNDP.',
    quoteRu:
      'Каждая женщина и каждая семья в Таджикистане заслуживает правовой защиты, достойного труда и уверенности в завтрашнем дне.',
    quoteTj:
      'Ҳар як зан ва ҳар як оила дар Тоҷикистон сазовори ҳифзи ҳуқуқӣ, меҳнати шоиста ва эътимод ба фардо аст.',
    quoteEn:
      'Every woman and every family in Tajikistan deserves legal protection, dignified livelihoods, and confidence in tomorrow.',
  },
  {
    id: 'boboeva-r',
    initials: 'РБ',
    department: 'leadership',
    sortOrder: 2,
    photoUrl: '',
    contactEmail: 'rboboeva@gmail.com',
    contactPhone: '+992 92 825 32 66',
    nameRu: 'Бобоева Рафоат Шарифовна',
    nameTj: 'Бобоева Рафоат Шарифовна',
    nameEn: 'Rafoat Boboeva',
    roleRu: 'Учредитель · Эксперт по защите прав человека',
    roleTj: 'Муассис · Коршиноси ҳифзи ҳуқуқи инсон',
    roleEn: 'Founder · Human Rights Advisor',
    bioRu:
      'Топ-менеджер и эксперт с многолетним опытом в защите прав человека, социальной реабилитации и управлении проектами (UNICEF, МОМ, APWLD). Специалист по координации гуманитарных программ, гендерному равенству и защите уязвимых групп. Автор методических пособий.',
    bioTj:
      'Менеҷери аршад ва коршиноси ботаҷриба дар ҳифзи ҳуқуқи инсон, барқарорсозии иҷтимоӣ ва идоракунии лоиҳаҳо (UNICEF, СБМ, APWLD). Муаллифи дастурҳои методӣ ва иштирокчии форумҳои ҷаҳонӣ.',
    bioEn:
      'Senior specialist in human rights advocacy, social rehabilitation, and humanitarian program governance (UNICEF, IOM, APWLD). Author of methodological manuals and participant in global civil society forums.',
    quoteRu:
      'Защита уязвимых людей начинается с уважения их достоинства и доступной правовой поддержки в каждом селе и городе.',
    quoteTj:
      'Ҳифзи гурӯҳҳои осебпазир аз эҳтироми шаъну шараф ва кӯмаки дастраси ҳуқуқӣ дар ҳар деҳаву шаҳр оғоз меёбад.',
    quoteEn:
      'Protecting vulnerable people starts with respecting their dignity and delivering accessible legal aid in every town and village.',
  },
  {
    id: 'rakhimova-m',
    initials: 'МР',
    department: 'projects',
    sortOrder: 3,
    photoUrl: '',
    contactEmail: 'marhabohon72@mail.ru',
    contactPhone: '+992 92 117 99 91',
    nameRu: 'Мархабо Рахимова',
    nameTj: 'Марҳабо Раҳимова',
    nameEn: 'Markhabo Rakhimova',
    roleRu: 'Исполнительный директор · Координатор проектов',
    roleTj: 'Директори иҷроия · Ҳамоҳангсози лоиҳаҳо',
    roleEn: 'Executive Director · Project Coordinator',
    bioRu:
      'Топ-менеджер с 25-летним опытом в государственном управлении, бизнесе и международных проектах (Всемирный банк, GIZ, USAID, МОМ). Эксперт по операционному управлению, финансовому контролю и соблюдению международных стандартов грантовой отчётности.',
    bioTj:
      'Роҳбари дорои таҷрибаи 25-сола дар идоракунии давлатӣ, соҳибкорӣ ва лоиҳаҳои байналмилалӣ (Бонки Ҷаҳонӣ, GIZ, USAID, СБМ). Коршиноси идоракунии амалиётӣ ва ҳисоботдиҳии грантӣ.',
    bioEn:
      'Executive with 25 years across public administration, enterprise, and international development (World Bank, GIZ, USAID, IOM). Leads operations, donor compliance, and 100% transparent grant reporting.',
    quoteRu:
      'Прозрачность управления и измеримый результат для людей — основа многолетнего доверия международных доноров и партнёров.',
    quoteTj:
      'Шаффофияти идоракунӣ ва натиҷаи воқеӣ барои мардум асоси эътимоди бисёрсолаи донорҳо ва шарикон аст.',
    quoteEn:
      'Transparent governance and measurable impact for communities form the bedrock of long-term donor and partner trust.',
  },
  {
    id: 'khomidova-m',
    initials: 'МХ',
    department: 'legal',
    sortOrder: 4,
    photoUrl: '',
    contactEmail: 'ngo.chashmaihayot.tj@gmail.com',
    contactPhone: '+992 92 825 32 66',
    nameRu: 'Хомидова Манзура',
    nameTj: 'Ҳомидова Манзура',
    nameEn: 'Manzura Khomidova',
    roleRu: 'Юрист-консультант · Эксперт по международному праву',
    roleTj: 'Ҳуқуқшинос-мушовир · Коршиноси ҳуқуқи байналмилалӣ',
    roleEn: 'Legal Counsel · International Law Expert',
    bioRu:
      'Признанный эксперт в области международного и гуманитарного права (образование СПбГУ), доцент ТГУПБП. Специалист по Римскому статуту МУС, координатор проектов МККК и ПРООН. Отличник образования и науки Республики Таджикистан (2023).',
    bioTj:
      'Коршиноси эътирофшудаи ҳуқуқи байналмилалӣ ва башардӯстона (хатмкардаи ДДС), дотсенти ДДҲБСТ. Ҳамоҳангсози лоиҳаҳои КБСС ва БРСММ. Аълочии маориф ва илми ҶТ (2023).',
    bioEn:
      'International & humanitarian law scholar (SPbU alumna), Associate Professor at TSULBP. Coordinator for ICRC and UNDP legal education programs; Honoree of Education & Science of Tajikistan (2023).',
    quoteRu:
      'Знание своих законных прав превращает уязвимость в силу и защищает семьи от трудовой эксплуатации и произвола.',
    quoteTj:
      'Донистани ҳуқуқҳои қонунии худ осебпазириро ба тавонмандӣ табдил дода, оилаҳоро аз истисмор ҳифз мекунад.',
    quoteEn:
      'Legal literacy turns vulnerability into agency and shields families from exploitation and abuse.',
  },
  {
    id: 'sadykova-n',
    initials: 'НС',
    department: 'finance',
    sortOrder: 5,
    photoUrl: '',
    contactEmail: 'ngo.chashmaihayot.tj@gmail.com',
    contactPhone: '',
    nameRu: 'Садыкова Наргиза Вайдуллаевна',
    nameTj: 'Содиқова Наргиза Вайдуллаевна',
    nameEn: 'Nargiza Sadykova',
    roleRu: 'Главный бухгалтер · Финансовый менеджер',
    roleTj: 'Сармуҳосиб · Менеҷери молия',
    roleEn: 'Chief Accountant · Finance Manager',
    bioRu:
      'Эксперт в бухгалтерском учёте и финансовом администрировании с 20+ годами опыта в госсекторе, образовании, банковской сфере и телекоммуникациях (Beeline). Специалист по аудиту, налоговому планированию и грантовому финменеджменту.',
    bioTj:
      'Мутахассиси ҳисобдории муҳосибӣ ва маъмурияти молия бо собиқаи зиёда аз 20-сола дар бахшҳои давлатӣ, бонкӣ, маориф ва телекоммуникатсия (Beeline).',
    bioEn:
      'Senior finance leader with 20+ years in public sector, education, banking, and telecoms (Beeline). Oversees grant financial integrity, audits, and compliance.',
    quoteRu:
      'Каждый грантовый сомони и доллар расходуется строго по целевому назначению с полной аудиторской прослеживаемостью.',
    quoteTj:
      'Ҳар як маблағи грантӣ қатъиян мувофиқи мақсад ва бо шаффофияти пурраи аудиторӣ истифода мешавад.',
    quoteEn:
      'Every grant dollar is allocated strictly to mission outcomes with complete audit traceability.',
  },
  {
    id: 'abdulloev-h',
    initials: 'ХА',
    department: 'it',
    sortOrder: 6,
    photoUrl: '',
    contactEmail: 'abdulloevhasan965@gmail.com',
    contactPhone: '',
    nameRu: 'Абдуллоев Хасан',
    nameTj: 'Абдуллоев Ҳасан',
    nameEn: 'Hasan Abdulloev',
    roleRu: 'IT-специалист · Full-stack разработчик',
    roleTj: 'Мутахассиси IT · Барномасози Full-stack',
    roleEn: 'IT Specialist · Full-Stack Engineer',
    bioRu:
      'Full-stack разработчик, основатель IT-холдинга «Hasan Group». Экспертиза в React, FastAPI и кибербезопасности. Куратор цифровой трансформации ОО «Чашмаи Ҳаёт», автор проектов ZED OS, Gemini Health AI и Vtor-TJ, участник Google Summer of Code и Generation Connect ITU.',
    bioTj:
      'Барномасози Full-stack, муассиси «Hasan Group». Мутахассиси React, FastAPI ва амнияти киберӣ. Масъули рақамикунонии ТҶ «Чашмаи Ҳаёт», иштирокчии Google Summer of Code ва Generation Connect ITU.',
    bioEn:
      'Full-stack engineer & founder of Hasan Group specializing in React, FastAPI, and cybersecurity. Leads digital systems at PO Chashmai Hayot; participant in Google Summer of Code and ITU Generation Connect.',
    quoteRu:
      'Современные веб-технологии и надёжная защита данных делают гуманитарную помощь быстрой, доступной и безопасной для каждого гражданина.',
    quoteTj:
      'Технологияҳои муосир ва ҳифзи боэътимоди маълумот дастрасӣ ба кӯмаки башардӯстонаро зудтар ва бехатартар месозанд.',
    quoteEn:
      'Modern digital tools and strong data security make humanitarian legal aid faster, accessible, and safe for everyone.',
  },
  {
    id: 'sharifova-n',
    initials: 'НШ',
    department: 'programs',
    sortOrder: 7,
    photoUrl: '',
    contactEmail: 'ngo.chashmaihayot.tj@gmail.com',
    contactPhone: '',
    nameRu: 'Шарифова Низоматмо Устосафаровна',
    nameTj: 'Шарифова Низоматмо Устосафаровна',
    nameEn: 'Nizomatmo Sharifova',
    roleRu: 'Координатор программ · Руководитель группы «Кухсор»',
    roleTj: 'Ҳамоҳангсози барномаҳо · Роҳбари гурӯҳи «Кӯҳсор»',
    roleEn: 'Program Coordinator · Cooperative Lead',
    bioRu:
      'Руководитель женской группы пчеловодов «Кухсор» (117 женщин). Эксперт по созданию добавленной стоимости и развитию бренда «Матчинский мёд» в горных районах Согдийской области. Награждена Грамотой Президента РТ (2023).',
    bioTj:
      'Роҳбари гурӯҳи занонаи занбӯрпарварони «Кӯҳсор» (117 зан). Муаллифи ташаббуси бренди «Асали Мастчоҳ». Бо Ифтихорномаи Президенти ҶТ (2023) сарфароз гардидааст.',
    bioEn:
      'Leader of the "Kuhsor" women’s beekeeping cooperative (117 women) developing the "Matcha Honey" rural enterprise brand. Awarded a Presidential Certificate of Honor (2023).',
    quoteRu:
      'Когда сельская женщина получает профессию и поддержку кооператива, меняется благополучие всей её семьи и кишлака.',
    quoteTj:
      'Вақте зани деҳот соҳиби касб ва дастгирии кооператив мешавад, зиндагии тамоми оила ва деҳа беҳтар мегардад.',
    quoteEn:
      'When rural women gain enterprise skills and cooperative support, the prosperity of entire villages rises.',
  },
  {
    id: 'legal-volunteers-hub',
    initials: 'ВК',
    department: 'volunteers',
    sortOrder: 8,
    photoUrl: '',
    contactEmail: 'ngo.chashmaihayot.tj@gmail.com',
    contactPhone: '+992 92 835 55 22',
    nameRu: 'Корпус юристов-консультантов и волонтёров',
    nameTj: 'Ҳайати ҳуқуқшиносон ва волонтёрон',
    nameEn: 'Legal Aid & Volunteer Corps',
    roleRu: 'Общественные приёмные · Молодёжные наставники Access',
    roleTj: 'Қабулгоҳҳои ҷамъиятӣ · Роҳбаладҳои барномаи Access',
    roleEn: 'Community Legal Clinics · Youth & Access Mentors',
    bioRu:
      'Мобильная сеть юристов, психологов, преподавателей English Access и обученных волонтёров, работающих в 18+ городах и районах Согдийской и Хатлонской областей. Проводят выездные правовые приёмные, школы демократии и тренинги по профилактике торговли людьми.',
    bioTj:
      'Шабакаи сайёри ҳуқуқшиносон, равоншиносон, омӯзгорони English Access ва волонтёрони омодашуда дар зиёда аз 18 шаҳру ноҳияи вилоятҳои Суғд ва Хатлон.',
    bioEn:
      'Field network of legal counselors, psychologists, English Access educators, and trained volunteers operating across 18+ cities and districts in Sughd and Khatlon regions.',
    quoteRu:
      'Волонтёрство и взаимопомощь — живая энергия, благодаря которой помощь доходит до самых отдалённых горных районов.',
    quoteTj:
      'Волонтёрӣ ва ҳамдастӣ нерӯи зиндаест, ки тавассути он кӯмак ба дурдасттарин навоҳии кӯҳистон мерасад.',
    quoteEn:
      'Volunteering and solidarity carry our legal and educational outreach into the most remote mountain communities.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'english-access-2026',
    status: 'active',
    direction: 'education',
    period: '2026–2028',
    imageUrl: './src/assets/images/project_youth_access_1795893774429.jpg',
    donor: {
      ru: 'Посольство США в Таджикистане',
      tj: 'Сафорати ИМА дар Тоҷикистон',
      en: 'U.S. Embassy in Tajikistan',
    },
    geography: {
      ru: 'г. Куляб и Ховалингский район',
      tj: 'ш. Кӯлоб ва ноҳияи Ховалинг',
      en: 'Kulob City & Khovaling District',
    },
    title: {
      ru: 'English Access Scholarship Program (2026–2028)',
      tj: 'Барномаи стипендиалии English Access (2026–2028)',
      en: 'English Access Scholarship Program (2026–2028)',
    },
    summary: {
      ru: 'Бесплатное двухгодичное обучение английскому языку, лидерству и критическому мышлению для талантливых школьников 9-х классов из регионов.',
      tj: 'Омӯзиши ройгони дусолаи забони англисӣ, роҳбарӣ ва тафаккури интиқодӣ барои хонандагони синфи 9 дар минтақаҳо.',
      en: 'Two-year full scholarship providing English fluency, leadership skills, and civic engagement training for 9th-grade students.',
    },
    goals: {
      ru: [
        'Обеспечить равный доступ к качественному изучению английского языка для учащихся 9-х классов Куляба и Ховалинга.',
        'Развить навыки командного лидерства, волонтёрства и межкультурного диалога.',
        'Привлечь и методически поддержать квалифицированных местных преподавателей.',
      ],
      tj: [
        'Таъмини дастрасии баробар ба омӯзиши босифати забони англисӣ барои хонандагони синфи 9.',
        'Рушди малакаҳои роҳбарӣ, волонтёрӣ ва муколамаи байнифарҳангӣ.',
        'Ҷалб ва дастгирии методии омӯзгорони маҳаллӣ.',
      ],
      en: [
        'Provide equitable access to communicative English instruction for 9th-grade students in Kulob and Khovaling.',
        'Cultivate civic leadership, volunteerism, and cross-cultural skills.',
        'Equip local English teachers with modern interactive pedagogy.',
      ],
    },
    results: {
      ru: [
        'Открыт осенний набор учащихся 9-х классов (до 2 ноября 2026 г.) и конкурс преподавателей (до 26 октября 2026 г.).',
        'Полное обеспечение учебными материалами, внеклассными клубами и летними интенсивами.',
      ],
      tj: [
        'Қабули хонандагони синфи 9 (то 2 ноябри 2026) ва озмуни омӯзгорон (то 26 октябри 2026) оғоз гардид.',
        'Таъмини пурра бо китобҳои дарсӣ, маҳфилҳо ва лагерҳои тобистона.',
      ],
      en: [
        'Active 2026 admissions open for 9th graders (until Nov 2, 2026) and instructors (until Oct 26, 2026).',
        'Full tuition coverage, textbooks, civic clubs, and summer immersion workshops.',
      ],
    },
  },
  {
    id: 'kuhsor-beekeeping',
    status: 'active',
    direction: 'community',
    period: '2022–2027',
    imageUrl: './src/assets/images/project_women_beekeeping_1795893773924.jpg',
    donor: {
      ru: 'ОО «Чашмаи Ҳаёт» · Программы развития сельского предпринимательства',
      tj: 'ТҶ «Чашмаи Ҳаёт» · Барномаҳои рушди соҳибкории деҳот',
      en: 'PO Chashmai Hayot · Rural Women Enterprise Initiative',
    },
    geography: {
      ru: 'Горная Матча и горные районы Согдийской области',
      tj: 'Мастчоҳи Кӯҳӣ ва ноҳияҳои кӯҳистони Суғд',
      en: 'Mountain Mastchoh & Sughd Highlands',
    },
    title: {
      ru: 'Женский кооператив «Кухсор» и бренд «Матчинский мёд»',
      tj: 'Кооперативи занонаи «Кӯҳсор» ва бренди «Асали Мастчоҳ»',
      en: 'Kuhsor Women Beekeepers & "Matcha Honey" Enterprise',
    },
    summary: {
      ru: 'Экономическое расширение прав сельских женщин через кооперативное пчеловодство и выпуск продукции с высокой добавленной стоимостью.',
      tj: 'Тавонмандсозии иқтисодии занони деҳот тавассути занбӯрпарварии кооперативӣ ва истеҳсоли маҳсулоти арзишманд.',
      en: 'Economic empowerment of 117 rural women through cooperative beekeeping and value-added natural honey products.',
    },
    goals: {
      ru: [
        'Создание устойчивых рабочих мест и самостоятельного дохода для 117 женщин горных сёл.',
        'Обучение производству лечебного мыла, восковых свечей, прополиса и маточного молочка.',
      ],
      tj: [
        'Таъсиси ҷойҳои кории устувор ва даромади мустақил барои 117 зани деҳот.',
        'Омӯзиши истеҳсоли собуни табобатӣ, шамъҳои мумӣ, прополис ва шири модар.',
      ],
      en: [
        'Generate sustainable independent income for 117 women in highland villages.',
        'Train producers in value-added goods: herbal honey soap, beeswax candles, propolis, and royal jelly.',
      ],
    },
    results: {
      ru: [
        'Объединены 117 женщин-пчеловодов под брендом «Матчинский мёд».',
        'Руководитель группы Н. Шарифова удостоена Грамоты Президента РТ (2023) за инновации в пчеловодстве.',
      ],
      tj: [
        '117 зани занбӯрпарвар таҳти бренди «Асали Мастчоҳ» муттаҳид шуданд.',
        'Роҳбари гурӯҳ Н. Шарифова бо Ифтихорномаи Президенти ҶТ (2023) сарфароз гашт.',
      ],
      en: [
        '117 women beekeepers organized under the regional "Matcha Honey" collective brand.',
        'Lead coordinator N. Sharifova awarded the 2023 Presidential Certificate of Honor.',
      ],
    },
  },
  {
    id: 'six-party-strategy',
    status: 'active',
    direction: 'protection',
    period: '2023–2030',
    imageUrl: './src/assets/images/hero_community_meeting_1795893773186.jpg',
    donor: {
      ru: 'Хукумат Согдийской области и 5 партнёрских ведомств',
      tj: 'Мақомоти иҷроияи ҳокимияти давлатии вилояти Суғд ва 5 ниҳоди шарик',
      en: 'Sughd Regional Administration & 5 Institutional Partners',
    },
    geography: {
      ru: '18 городов и районов Согдийской области',
      tj: '18 шаҳру ноҳияи вилояти Суғд',
      en: '18 Cities & Districts of Sughd Region',
    },
    title: {
      ru: 'Шестисторонний план и Стратегия профилактики (2026–2030)',
      tj: 'Нақшаи шашҷониба ва Стратегияи пешгирӣ (2026–2030)',
      en: 'Six-Party Joint Plan & Prevention Strategy (2026–2030)',
    },
    summary: {
      ru: 'Межсекторная координация государственных органов и НПО по противодействию торговле людьми, домашнему насилию и рискам нелегальной миграции.',
      tj: 'Ҳамоҳангсозии байнисоҳавии мақомоти давлатӣ ва ТҶ дар самти пешгирии хариду фурӯши одамон ва зӯроварии хонаводагӣ.',
      en: 'Multi-stakeholder framework uniting state authorities and NGOs to combat trafficking, domestic violence, and unsafe migration.',
    },
    goals: {
      ru: [
        'Объединение усилий миграционной службы, Комитета по делам женщин, АКН и гражданского общества.',
        'Внедрение утверждённого Стратегического плана на 2026–2030 годы.',
      ],
      tj: [
        'Муттаҳидсозии саъю кӯшиши хадамоти муҳоҷират, Кумитаи занон, АМН ва ҷомеаи шаҳрвандӣ.',
        'Татбиқи Нақшаи стратегии тасдиқшуда барои солҳои 2026–2030.',
      ],
      en: [
        'Coordinate referral mechanisms across migration, women’s affairs, law enforcement, and civil society.',
        'Execute the approved 2026–2030 Strategic Development Plan.',
      ],
    },
    results: {
      ru: [
        'Подписан официальный Шестисторонний план действий и утверждена дорожная карта 2026–2030.',
        'Ежегодно более 350 бенефициаров получают адресную правовую и психологическую помощь.',
      ],
      tj: [
        'Нақшаи расмии шашҷониба имзо гардида, харитаи роҳ барои 2026–2030 тасдиқ шуд.',
        'Ҳар сол беш аз 350 нафар баҳрагиранда кӯмаки мақсадноки ҳуқуқӣ ва равонӣ мегиранд.',
      ],
      en: [
        'Formalized the 6-party agreement and adopted the 2026–2030 regional roadmap.',
        '350+ direct legal & psychosocial aid beneficiaries served annually.',
      ],
    },
  },
  {
    id: 'legal-clinic-1998',
    status: 'active',
    direction: 'protection',
    period: '1998–2026',
    imageUrl: './src/assets/images/news_legal_clinic_1795893774849.jpg',
    donor: {
      ru: 'ОО «Чашмаи Ҳаёт» · Международные грантовые программы',
      tj: 'ТҶ «Чашмаи Ҳаёт» · Барномаҳои грантии байналмилалӣ',
      en: 'PO Chashmai Hayot · International Grant Support',
    },
    geography: {
      ru: 'г. Худжанд и районы Согдийской области',
      tj: 'ш. Хуҷанд ва ноҳияҳои вилояти Суғд',
      en: 'Khujand & Sughd Districts',
    },
    title: {
      ru: 'Общественная приёмная бесплатной юридической и психологической помощи',
      tj: 'Қабулгоҳи ҷамъиятии кӯмаки ройгони ҳуқуқӣ ва равонӣ',
      en: 'Free Legal & Psychological Aid Clinic',
    },
    summary: {
      ru: 'Постоянно действующий центр правовой защиты женщин, семей и пострадавших от насилия или трудовой эксплуатации.',
      tj: 'Маркази доимоамалкунандаи ҳифзи ҳуқуқии занон, оилаҳо ва ҷабрдидагони зӯроварӣ ё истисмори меҳнатӣ.',
      en: 'Year-round free counseling center defending women’s property rights, family protections, and survivor dignity.',
    },
    goals: {
      ru: [
        'Бесплатное составление исковых заявлений и правовое сопровождение в судах и органах ЗАГС.',
        'Кризисная психологическая поддержка пострадавших и перенаправление в шелтеры.',
      ],
      tj: [
        'Таҳияи ройгони аризаҳои даъвогӣ ва ҳамроҳии ҳуқуқӣ дар судҳо ва САҲШ.',
        'Дастгирии равонӣ дар ҳолатҳои бӯҳронӣ ва равонасозӣ ба марказҳои паноҳгоҳ.',
      ],
      en: [
        'Draft legal petitions free of charge and guide clients through civil and family courts.',
        'Provide trauma-informed psychological support and safe referral pathways.',
      ],
    },
    results: {
      ru: [
        'Более 28 лет бесперебойного приёма граждан в Худжанде и выездных консультаций.',
        'Тысячи восстановленных имущественных, алиментных и трудовых прав.',
      ],
      tj: [
        'Зиёда аз 28 соли қабули бетанаффуси шаҳрвандон дар Хуҷанд ва машваратҳои сайёр.',
        'Ҳазорон ҳуқуқҳои молумулкӣ, алимент ва меҳнатӣ барқарор карда шуданд.',
      ],
      en: [
        'Over 28 years of uninterrupted walk-in and hotline counseling.',
        'Thousands of property, alimony, documentation, and labor rights cases resolved.',
      ],
    },
  },
  {
    id: 'iom-migration-reintegration',
    status: 'completed',
    direction: 'family',
    period: '2017–2024',
    imageUrl: './src/assets/images/news_safe_migration_1795893775466.jpg',
    donor: {
      ru: 'Международная организация по миграции (МОМ) · Европейский союз',
      tj: 'Созмони байналмилалии муҳоҷират (СБМ) · Иттиҳоди Аврупо',
      en: 'International Organization for Migration (IOM) · European Union',
    },
    geography: {
      ru: 'Согдийская область (18 городов и районов)',
      tj: 'Вилояти Суғд (18 шаҳру ноҳия)',
      en: 'Sughd Region (18 Cities & Districts)',
    },
    title: {
      ru: 'Безопасная миграция и реинтеграционная помощь уязвимым мигрантам',
      tj: 'Муҳоҷирати бехатар ва кӯмаки реинтегратсионӣ ба муҳоҷирони осебпазир',
      en: 'Safe Migration & Vulnerable Migrant Reintegration',
    },
    summary: {
      ru: 'Комплексная программа информирования, теле- и радиовещания (совместно с ТРРК «Тироз») и прямой социально-экономической реинтеграции возвращающихся мигрантов.',
      tj: 'Барномаи маҷмӯии иттилоотонии расонаӣ (бо ТРРК «Тироз») ва реинтегратсияи иҷтимоию иқтисодии муҳоҷирони баргашта.',
      en: 'Media outreach with Tiroz TV & EU paired with direct socioeconomic reintegration grants for returning migrants.',
    },
    goals: {
      ru: [
        'Снижение уязвимости трудовых мигрантов перед нелегальным наймом и торговлей людьми.',
        'Помощь в запуске малого самозанятого бизнеса на родине.',
      ],
      tj: [
        'Коҳиши осебпазирии муҳоҷирони меҳнатӣ дар назди кирояи ғайриқонунӣ ва хариду фурӯши одамон.',
        'Кӯмак дар оғози шуғли хурд ва соҳибкорӣ дар ватан.',
      ],
      en: [
        'Reduce migrant vulnerability to exploitation and irregular employment.',
        'Support sustainable micro-enterprise reintegration upon return home.',
      ],
    },
    results: {
      ru: [
        'Проведены циклы ТВ- и радиопередач о правах мигрантов и здоровье.',
        'Десятки семей мигрантов получили грантовое оборудование и правовую реабилитацию.',
      ],
      tj: [
        'Силсилаи барномаҳои ТВ ва радио оид ба ҳуқуқ ва саломатии муҳоҷирон пахш шуд.',
        'Даҳҳо оилаи муҳоҷирон таҷҳизоти грантӣ ва ёрии ҳуқуқӣ гирифтанд.',
      ],
      en: [
        'Aired multi-episode TV and radio awareness series on migrant rights.',
        'Delivered livelihoods equipment and legal rehabilitation to dozens of returning families.',
      ],
    },
  },
  {
    id: 'koshonai-saodat',
    status: 'completed',
    direction: 'family',
    period: '2013–2021',
    donor: {
      ru: 'Комитет по делам женщин и семьи при Правительстве РТ · Партнёры',
      tj: 'Кумитаи кор бо занон ва оилаи назди Ҳукумати ҶТ · Шарикон',
      en: 'Committee on Women and Family Affairs of Tajikistan',
    },
    geography: {
      ru: 'Согдийская область',
      tj: 'Вилояти Суғд',
      en: 'Sughd Region',
    },
    title: {
      ru: 'Многолетняя программа укрепления семьи «Кошонаи саодат»',
      tj: 'Барномаи бисёрсолаи таҳкими оила «Кошонаи саодат»',
      en: 'Koshonai Saodat (Hearth of Happiness) Family Resilience Program',
    },
    summary: {
      ru: 'Профилактика семейных конфликтов, защита прав молодых жён и матерей, издание методического руководства «Кошонаи саодат» (2014).',
      tj: 'Пешгирии низоъҳои оилавӣ, ҳифзи ҳуқуқи занону модарони ҷавон ва нашри дастури методии «Кошонаи саодат» (2014).',
      en: 'Conflict mediation, legal protection for young mothers, and publication of the "Koshonai Saodat" handbook for local family committees.',
    },
    goals: {
      ru: [
        'Снижение уровня ранних браков, разводов и домашнего насилия.',
        'Повышение потенциала местных комитетов по делам женщин в джамоатах.',
      ],
      tj: [
        'Коҳиши никоҳҳои бармаҳал, пошхӯрии оилаҳо ва зӯроварӣ дар оила.',
        'Баланд бардоштани зарфияти кумитаҳои маҳаллии кор бо занон дар ҷамоатҳо.',
      ],
      en: [
        'Prevent early marriage, family breakdown, and domestic abuse.',
        'Build mediation capacity within community women’s committees.',
      ],
    },
    results: {
      ru: [
        'Издано практическое руководство «Кошонаи саодат» (Худжанд, 2014).',
        'Обучены сотни семейных медиаторов и активисток сельских джамоатов.',
      ],
      tj: [
        'Дастури амалии «Кошонаи саодат» (Хуҷанд, 2014) ба табъ расид.',
        'Садҳо миёнаравони оилавӣ ва фаъолзанони ҷамоатҳо омӯзонида шуданд.',
      ],
      en: [
        'Published the official "Koshonai Saodat" practitioner guide (Khujand, 2014).',
        'Trained hundreds of community mediators across rural jamoats.',
      ],
    },
  },
];

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'psea',
    code: 'POL-PSEA-2026',
    updated: '2026-01-15',
    title: {
      ru: 'Политика PSEA: Защита от сексуальной эксплуатации и насилия',
      tj: 'Сиёсати PSEA: Ҳифз аз истисмор ва зӯроварии шаҳвонӣ',
      en: 'PSEA Policy: Protection from Sexual Exploitation & Abuse',
    },
    summary: {
      ru: 'Политика нулевой терпимости (Zero Tolerance) в соответствии со стандартами IASC и ООН для всех сотрудников, волонтёров и партнёров.',
      tj: 'Сиёсати таҳаммулнопазирии сифр (Zero Tolerance) мутобиқи меъёрҳои СММ барои ҳамаи кормандон, волонтёрон ва шарикон.',
      en: 'Zero-tolerance safeguarding policy aligned with UN and IASC core principles covering all staff, volunteers, and partners.',
    },
    sections: {
      ru: [
        {
          heading: '1. Принцип нулевой терпимости',
          body: 'ОО «Чашмаи Ҳаёт» придерживается политики абсолютной нетерпимости к любым формам сексуальной эксплуатации, злоупотреблений, домогательств и злоупотребления властью в отношении бенефициаров, участников программ и сотрудников.',
        },
        {
          heading: '2. Обязательства персонала и партнёров',
          body: 'Любой обмен гуманитарной, юридической, образовательной или финансовой помощи на какие-либо действия личного характера строго запрещён. Все сотрудники и волонтёры подписывают Кодекс поведения PSEA при приёме на работу.',
        },
        {
          heading: '3. Безопасный и анонимный канал жалоб',
          body: 'Бенефициары могут сообщить о любом нарушении анонимно через форму обратной связи на сайте, по телефону доверия +992 92 825 32 66 или письменно на ngo.chashmaihayot.tj@gmail.com. Каждое обращение рассматривается конфиденциально в течение 48 часов.',
        },
      ],
      tj: [
        {
          heading: '1. Принсипи таҳаммулнопазирии сифр',
          body: 'ТҶ «Чашмаи Ҳаёт» нисбат ба ҳама гуна шаклҳои истисмори шаҳвонӣ, сӯиистифода ва зӯроварӣ нисбати баҳрагирандагон, иштирокчиёни барномаҳо ва кормандон сиёсати таҳаммулнопазирии пурраро риоя мекунад.',
        },
        {
          heading: '2. Уҳдадориҳои кормандон ва шарикон',
          body: 'Ҳар гуна шартгузории кӯмаки ҳуқуқӣ, башардӯстона ё таълимӣ ба амалҳои шахсӣ қатъиян манъ аст. Ҳамаи кормандон ва волонтёрон Кодекси рафтори PSEA-ро имзо мекунанд.',
        },
        {
          heading: '3. Канали бехатар ва беноми шикоятҳо',
          body: 'Баҳрагирандагон метавонанд дар бораи ҳама гуна қонуншиканӣ беном тавассути шакли алоқаи сомона, рақами +992 92 825 32 66 ё почтаи ngo.chashmaihayot.tj@gmail.com хабар диҳанд.',
        },
      ],
      en: [
        {
          heading: '1. Zero Tolerance Commitment',
          body: 'PO Chashmai Hayot enforces strict zero tolerance toward any form of sexual exploitation, abuse, harassment, or abuse of authority against beneficiaries, program participants, or personnel.',
        },
        {
          heading: '2. Staff & Partner Obligations',
          body: 'Exchanging humanitarian, legal, financial, or educational services for personal favors is strictly prohibited. All staff, instructors, and volunteers sign the PSEA Code of Conduct.',
        },
        {
          heading: '3. Safe & Anonymous Reporting',
          body: 'Anyone may submit a confidential or anonymous report via our website feedback channel, hotline +992 92 825 32 66, or ngo.chashmaihayot.tj@gmail.com. All reports are reviewed within 48 hours.',
        },
      ],
    },
  },
  {
    id: 'gep',
    code: 'POL-GEP-2026',
    updated: '2026-02-01',
    title: {
      ru: 'План гендерного равенства (GEP 2026–2030)',
      tj: 'Нақшаи баробарии гендерӣ (GEP 2026–2030)',
      en: 'Gender Equality Plan (GEP 2026–2030)',
    },
    summary: {
      ru: 'Институциональная рамка обеспечения равного представительства, инклюзивности и гендерного анализа во всех грантовых программах.',
      tj: 'Чаҳорчӯбаи институтсионалии таъмини намояндагии баробар, фарогирӣ ва таҳлили гендерӣ дар ҳамаи лоиҳаҳо.',
      en: 'Institutional framework ensuring equitable leadership, inclusive hiring, and gender-sensitive monitoring across all programs.',
    },
    sections: {
      ru: [
        {
          heading: '1. Миссия равенства',
          body: 'С момента основания в 1998 году ОО «Чашмаи Ҳаёт» интегрирует гендерный подход во все проекты: от земельных прав сельских женщин до стипендиальных программ для девушек и юношей.',
        },
        {
          heading: '2. Внутренние стандарты управления',
          body: 'В органах управления, экспертных группах и образовательных проектах поддерживается сбалансированное представительство, равная оплата труда и защита от дискриминации.',
        },
        {
          heading: '3. Мониторинг и показатели',
          body: 'Вся проектная статистика собирается с разбивкой по полу, возрасту и географии (город/село) для оценки реального охвата уязвимых групп.',
        },
      ],
      tj: [
        {
          heading: '1. Рисолати баробарӣ',
          body: 'Аз рӯзи таъсис дар соли 1998 ТҶ «Чашмаи Ҳаёт» муносибати гендериро дар ҳамаи лоиҳаҳо — аз ҳуқуқ ба замини занони деҳот то барномаҳои таълимӣ — татбиқ мекунад.',
        },
        {
          heading: '2. Меъёрҳои дохилии идоракунӣ',
          body: 'Дар сохторҳои роҳбарӣ ва лоиҳаҳои таълимӣ намояндагии мутавозин, музди баробари меҳнат ва ҳифз аз табъиз таъмин карда мешавад.',
        },
        {
          heading: '3. Мониторинг ва нишондиҳандаҳо',
          body: 'Ҳамаи маълумоти лоиҳавӣ бо тақсимот аз рӯи ҷинс, синну сол ва минтақа (шаҳр/деҳот) ҷамъоварӣ мегардад.',
        },
      ],
      en: [
        {
          heading: '1. Core Equality Mandate',
          body: 'Since 1998, PO Chashmai Hayot integrates gender-responsive analysis across every initiative—from rural women’s land rights to equitable youth scholarships.',
        },
        {
          heading: '2. Internal Governance',
          body: 'Equal pay, inclusive recruitment, anti-discrimination safeguards, and balanced leadership participation are embedded in our bylaws.',
        },
        {
          heading: '3. Disaggregated Impact Tracking',
          body: 'Program indicators are tracked by gender, age, and urban/rural geography to verify equitable outreach.',
        },
      ],
    },
  },
  {
    id: 'charter',
    code: 'STAT-004-2075A',
    updated: '2007-10-30',
    title: {
      ru: 'Устав ОО «Чашмаи Ҳаёт» и Свидетельство № 004-2075 «А»',
      tj: 'Оинномаи ТҶ «Чашмаи Ҳаёт» ва Шаҳодатномаи № 004-2075 «А»',
      en: 'Organizational Charter & State Registration No. 004-2075 "A"',
    },
    summary: {
      ru: 'Официальные учредительные документы и выписка о государственной регистрации некоммерческой общественной организации.',
      tj: 'Ҳуҷҷатҳои расмии таъсисӣ ва иқтибос оид ба бақайдгирии давлатии ташкилоти ҷамъиятии ғайритиҷоратӣ.',
      en: 'Founding statutory charter and official Ministry of Justice registration details confirming non-profit status.',
    },
    sections: {
      ru: [
        {
          heading: '1. Регистрационные реквизиты',
          body: 'Образована 19 мая 1998 года (первоначальная регистрация № 80). Перерегистрирована 30 октября 2007 года Управлением юстиции Согдийской области Министерства юстиции РТ за № 004-2075 «А». Юридический адрес: г. Худжанд, ул. Фирдоуси, 120/218.',
        },
        {
          heading: '2. Некоммерческий статус',
          body: 'Организация является некоммерческим, независимым общественным объединением. Все грантовые и пожертвованные средства направляются исключительно на реализацию уставных гуманитарных и правозащитных целей.',
        },
        {
          heading: '3. Органы управления',
          body: 'Высшим органом является Общее собрание членов, исполнительное руководство осуществляют Председатель Правления (Б. Ф. Рахимова) и Исполнительный директор (М. Рахимова).',
        },
      ],
      tj: [
        {
          heading: '1. Маълумоти бақайдгирӣ',
          body: '19 майи соли 1998 таъсис ёфта (№ 80), 30 октябри соли 2007 аз ҷониби Раёсати адлияи вилояти Суғди Вазорати адлияи ҶТ таҳти № 004-2075 «А» аз нав ба қайд гирифта шудааст. Суроға: ш. Хуҷанд, кӯч. Фирдавсӣ, 120/218.',
        },
        {
          heading: '2. Мақоми ғайритиҷоратӣ',
          body: 'Ташкилот иттиҳодияи ҷамъиятии ғайритиҷоратӣ мебошад. Ҳамаи маблағҳои грантӣ танҳо барои татбиқи мақсадҳои оинномавии башардӯстона ва ҳифзи ҳуқуқ равона карда мешаванд.',
        },
        {
          heading: '3. Мақомоти идоракунӣ',
          body: 'Мақоми олӣ Маҷлиси умумии аъзоён буда, роҳбарии иҷроияро Раиси Раёсат (Б. Ф. Раҳимова) ва Директори иҷроия (М. Раҳимова) анҷом медиҳанд.',
        },
      ],
      en: [
        {
          heading: '1. Registration Particulars',
          body: 'Founded May 19, 1998 (Reg. No. 80); re-registered October 30, 2007 under Certificate No. 004-2075 "A" by the Sughd Justice Department, Ministry of Justice of Tajikistan. Registered address: 120/218 Firdousi St., Khujand.',
        },
        {
          heading: '2. Non-Profit Mandate',
          body: 'Operates strictly on a non-profit basis; 100% of grant and donor resources are dedicated to statutory humanitarian, legal, and educational objectives.',
        },
        {
          heading: '3. Governance Structure',
          body: 'Governed by the General Assembly, Board of Directors (Chair B. Rakhimova), and Executive Management (Executive Director M. Rakhimova).',
        },
      ],
    },
  },
  {
    id: 'annual-reports',
    code: 'FIN-REP-2023-2025',
    updated: '2026-03-01',
    title: {
      ru: 'Годовые отчёты и финансовая прозрачность (2023–2025)',
      tj: 'Ҳисоботҳои солона ва шаффофияти молиявӣ (2023–2025)',
      en: 'Annual Program & Financial Transparency Reports (2023–2025)',
    },
    summary: {
      ru: 'Сводные показатели охвата бенефициаров, исполнения грантов и стандарты финансового аудита организации.',
      tj: 'Нишондиҳандаҳои ҷамъбастии фарогирии баҳрагирандагон, иҷрои грантҳо ва меъёрҳои аудити молиявӣ.',
      en: 'Consolidated beneficiary reach, grant compliance records, and financial governance summary for donors.',
    },
    sections: {
      ru: [
        {
          heading: '1. Ключевые показатели за период 2023–2025',
          body: 'Ежегодно бесплатную юридическую и психологическую помощь получали более 350 бенефициаров. Проведены десятки выездных консультаций в 18 городах и районах Согдийской области совместно с 5 государственными структурами в рамках Шестистороннего плана.',
        },
        {
          heading: '2. Финансовый контроль и аудит',
          body: 'Учёт ведётся главным бухгалтером с 20+ летним стажем (Н. В. Садыкова) по международным стандартам грантового учёта (раздельный учёт по донорам, 100% своевременная финансовая отчётность перед МОМ, ЕС, ОБСЕ, Посольством США и налоговыми органами РТ).',
        },
        {
          heading: '3. Запрос полного аудиторского пакета',
          body: 'Международные доноры и партнёры могут запросить заверенные копии финансовых отчётов и сертификата Фонда Ага Хана (2009) по адресу ngo.chashmaihayot.tj@gmail.com.',
        },
      ],
      tj: [
        {
          heading: '1. Нишондиҳандаҳои асосӣ барои солҳои 2023–2025',
          body: 'Ҳар сол зиёда аз 350 баҳрагиранда кӯмаки ройгони ҳуқуқӣ ва равонӣ гирифтанд. Дар 18 шаҳру ноҳияи вилояти Суғд дар доираи Нақшаи шашҷониба машваратҳои сайёр гузаронида шуданд.',
        },
        {
          heading: '2. Назорати молиявӣ ва аудит',
          body: 'Ҳисобдории молиявӣ аз ҷониби сармуҳосиби дорои таҷрибаи 20+ сола (Н. В. Содиқова) мутобиқи меъёрҳои байналмилалии ҳисоботдиҳии грантӣ (СБМ, ИА, САҲА, Сафорати ИМА) пеш бурда мешавад.',
        },
        {
          heading: '3. Дархости бастаи пурраи аудиторӣ',
          body: 'Донорҳо ва шарикон метавонанд нусхаҳои тасдиқшудаи ҳисоботҳои молиявиро тавассути ngo.chashmaihayot.tj@gmail.com дархост намоянд.',
        },
      ],
      en: [
        {
          heading: '1. 2023–2025 Program Highlights',
          body: 'Over 350 direct legal and psychosocial beneficiaries supported each year across 18 cities and districts of Sughd Region under the Six-Party Interagency Action Plan.',
        },
        {
          heading: '2. Financial Controls',
          body: 'Managed by Chief Accountant N. Sadykova (20+ years experience) using donor-segregated ledgers and 100% on-time compliance reporting for IOM, EU, OSCE, and U.S. Embassy grants.',
        },
        {
          heading: '3. Donor Verification',
          body: 'Certified audit packs and Aga Khan Foundation certification records are available to institutional donors upon request at ngo.chashmaihayot.tj@gmail.com.',
        },
      ],
    },
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-2000',
    year: '2000',
    city: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
    type: { ru: 'Сборник материалов', tj: 'Маҷмӯаи маводҳо', en: 'Proceedings' },
    title: {
      ru: 'Женщины Центральной Азии за мир и стабильность',
      tj: 'Занони Осиёи Марказӣ барои сулҳ ва субот',
      en: 'Women of Central Asia for Peace and Stability',
    },
    description: {
      ru: 'Сборник материалов регионального форума женских НПО стран Центральной Азии.',
      tj: 'Маҷмӯаи маводҳои форуми минтақавии ташкилотҳои занонаи кишварҳои Осиёи Марказӣ.',
      en: 'Collected papers from the regional forum of women’s NGOs across Central Asia.',
    },
  },
  {
    id: 'pub-2001',
    year: '2001',
    city: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
    type: { ru: 'Методическое пособие', tj: 'Дастури методӣ', en: 'Training Manual' },
    title: {
      ru: 'Семья в новом тысячелетии',
      tj: 'Оила дар ҳазорсолаи нав',
      en: 'The Family in the New Millennium',
    },
    description: {
      ru: 'Материалы тренингов по укреплению семейных ценностей и защите прав женщин.',
      tj: 'Маводҳои тренингҳо оид ба таҳкими арзишҳои оилавӣ ва ҳифзи ҳуқуқи занон.',
      en: 'Training curriculum on family resilience and women’s rights protection.',
    },
  },
  {
    id: 'pub-2002-rt',
    year: '2002',
    city: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
    type: { ru: 'Правовой справочник', tj: 'Маълумотномаи ҳуқуқӣ', en: 'Legal Reference' },
    title: {
      ru: 'Права женщин и семьи в Республике Таджикистан',
      tj: 'Ҳуқуқи занон ва оила дар Ҷумҳурии Тоҷикистон',
      en: 'Rights of Women and Families in Tajikistan',
    },
    description: {
      ru: 'Систематизированный обзор правовых норм национального законодательства по защите женщины и семьи.',
      tj: 'Шарҳи муназзами меъёрҳои қонунгузории миллӣ оид ба ҳифзи зан ва оила.',
      en: 'Structured guide to national legal protections for women and families.',
    },
  },
  {
    id: 'pub-2002-intl',
    year: '2002',
    city: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
    type: { ru: 'Справочник', tj: 'Маълумотнома', en: 'Compendium' },
    title: {
      ru: 'Права женщин в международных законодательных документах',
      tj: 'Ҳуқуқи занон дар санадҳои қонунгузории байналмилалӣ',
      en: "Women's Rights in International Legal Instruments",
    },
    description: {
      ru: 'Обзор ключевых конвенций ООН и международных стандартов в области прав женщин.',
      tj: 'Баррасии конвенсияҳои калидии СММ ва меъёрҳои байналмилалӣ дар соҳаи ҳуқуқи занон.',
      en: 'Overview of UN conventions and global human rights standards for women.',
    },
  },
  {
    id: 'pub-2003',
    year: '2003',
    city: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
    type: { ru: 'Правовое руководство', tj: 'Роҳнамои ҳуқуқӣ', en: 'Legal Guide' },
    title: {
      ru: 'Проблемы торговли людьми и закон',
      tj: 'Мушкилоти хариду фурӯши одамон ва қонун',
      en: 'Human Trafficking and the Law',
    },
    description: {
      ru: 'Правовые механизмы предупреждения торговли людьми и защиты потерпевших.',
      tj: 'Механизмҳои ҳуқуқии пешгирии хариду фурӯши одамон ва ҳифзи ҷабрдидагон.',
      en: 'Legal frameworks for trafficking prevention and victim protection.',
    },
  },
  {
    id: 'pub-2014',
    year: '2014',
    city: { ru: 'Худжанд', tj: 'Хуҷанд', en: 'Khujand' },
    type: { ru: 'Практическое руководство', tj: 'Дастури амалӣ', en: 'Practice Guide' },
    title: {
      ru: 'Кошонаи саодат (Очаг счастья)',
      tj: 'Кошонаи саодат',
      en: 'Koshonai Saodat (Hearth of Happiness)',
    },
    description: {
      ru: 'Руководство для комитетов по делам женщин и специалистов по работе с молодыми семьями.',
      tj: 'Дастур барои кумитаҳои кор бо занон ва мутахассисони кор бо оилаҳои ҷавон.',
      en: 'Operational manual for women’s committees and young family support centers.',
    },
  },
];

export const PARTNERS_LIST = [
  'ООН Женщины / UN Women',
  'МОМ / IOM Tajikistan',
  'ОБСЕ / OSCE',
  'ПРООН / UNDP',
  'Европейский союз / EU',
  'Посольство США в РТ',
  'Фонд Ага Хана (AKF)',
  'ЮНИФЕМ / UNIFEM',
  'Хукумат Согдийской области',
  'Комитет по делам женщин и семьи РТ',
  'Управление миграционной службы РТ',
  'Агентство по контролю за наркотиками при Президенте РТ',
  'ОО «Фонд развития общества»',
  'ТРРК «Тироз» · МО «Фидокор»',
];

export const INITIAL_PARTNERS: PartnerItem[] = [
  {
    id: 'partner-un-women',
    shortCode: 'UN WOMEN',
    category: 'international',
    emblemKey: 'un',
    logoUrl: '',
    websiteUrl: 'https://www.unwomen.org',
    sortOrder: 1,
    nameRu: 'ООН-Женщины · Структура ООН',
    nameTj: 'СММ-Занон · Сохтори СММ',
    nameEn: 'UN Women · United Nations',
  },
  {
    id: 'partner-iom',
    shortCode: 'IOM · UN',
    category: 'international',
    emblemKey: 'iom',
    logoUrl: '',
    websiteUrl: 'https://tajikistan.iom.int',
    sortOrder: 2,
    nameRu: 'МОМ · Международная организация по миграции',
    nameTj: 'СБМ · Созмони байналмилалии муҳоҷират',
    nameEn: 'IOM · International Organization for Migration',
  },
  {
    id: 'partner-osce',
    shortCode: 'OSCE · ОБСЕ',
    category: 'international',
    emblemKey: 'osce',
    logoUrl: '',
    websiteUrl: 'https://www.osce.org/programme-office-in-dushanbe',
    sortOrder: 3,
    nameRu: 'ОБСЕ · Программный офис в Душанбе',
    nameTj: 'САҲА · Дафтари барномавӣ дар Душанбе',
    nameEn: 'OSCE · Programme Office in Dushanbe',
  },
  {
    id: 'partner-eu',
    shortCode: 'EUROPEAN UNION',
    category: 'donor',
    emblemKey: 'eu',
    logoUrl: '',
    websiteUrl: 'https://www.eeas.europa.eu/delegations/tajikistan_en',
    sortOrder: 4,
    nameRu: 'Европейский союз · Программы развития',
    nameTj: 'Иттиҳоди Аврупо · Барномаҳои рушд',
    nameEn: 'European Union · Development Cooperation',
  },
  {
    id: 'partner-usaid-embassy',
    shortCode: 'U.S. EMBASSY · USAID',
    category: 'donor',
    emblemKey: 'usaid',
    logoUrl: '',
    websiteUrl: 'https://tj.usembassy.gov',
    sortOrder: 5,
    nameRu: 'Посольство США и программы USAID в РТ',
    nameTj: 'Сафорати ИМА ва барномаҳои USAID дар ҶТ',
    nameEn: 'U.S. Embassy & USAID Programs',
  },
  {
    id: 'partner-undp',
    shortCode: 'UNDP · ПРООН',
    category: 'international',
    emblemKey: 'undp',
    logoUrl: '',
    websiteUrl: 'https://www.undp.org/tajikistan',
    sortOrder: 6,
    nameRu: 'ПРООН · Программа развития ООН',
    nameTj: 'БРСММ · Барномаи рушди СММ',
    nameEn: 'UNDP · UN Development Programme',
  },
  {
    id: 'partner-akf',
    shortCode: 'AKF · AKDN',
    category: 'donor',
    emblemKey: 'akf',
    logoUrl: '',
    websiteUrl: 'https://the.akdn',
    sortOrder: 7,
    nameRu: 'Фонд Ага Хана · Сеть развития (AKDN)',
    nameTj: 'Бунёди Оғохон · Шабакаи рушд (AKDN)',
    nameEn: 'Aga Khan Foundation (AKDN)',
  },
  {
    id: 'partner-unifem',
    shortCode: 'UNIFEM · UN',
    category: 'international',
    emblemKey: 'unifem',
    logoUrl: '',
    websiteUrl: 'https://www.unwomen.org',
    sortOrder: 8,
    nameRu: 'ЮНИФЕМ · Фонд ООН для развития женщин',
    nameTj: 'ЮНИФЕМ · Хазинаи СММ барои рушди занон',
    nameEn: 'UNIFEM · UN Development Fund for Women',
  },
  {
    id: 'partner-sughd-gov',
    shortCode: 'SUGHD ADMIN',
    category: 'state',
    emblemKey: 'sughd_gov',
    logoUrl: '',
    websiteUrl: 'https://sugd.tj',
    sortOrder: 9,
    nameRu: 'Хукумат Согдийской области',
    nameTj: 'Мақомоти иҷроияи вилояти Суғд',
    nameEn: 'Executive Authority of Sughd Region',
  },
  {
    id: 'partner-women-committee',
    shortCode: 'CWFA RT',
    category: 'state',
    emblemKey: 'women_committee',
    logoUrl: '',
    websiteUrl: 'https://comwom.tj',
    sortOrder: 10,
    nameRu: 'Комитет по делам женщин и семьи РТ',
    nameTj: 'Кумитаи кор бо занон ва оилаи ҶТ',
    nameEn: 'Committee on Women & Family Affairs',
  },
  {
    id: 'partner-migration-service',
    shortCode: 'MIGRATION RT',
    category: 'state',
    emblemKey: 'migration_service',
    logoUrl: '',
    websiteUrl: 'https://mehnat.tj',
    sortOrder: 11,
    nameRu: 'Управление миграционной службы РТ',
    nameTj: 'Раёсати хадамоти муҳоҷирати ҶТ',
    nameEn: 'Migration Service Department of RT',
  },
  {
    id: 'partner-dca',
    shortCode: 'DCA · АКН РТ',
    category: 'state',
    emblemKey: 'dca',
    logoUrl: '',
    websiteUrl: 'https://akn.tj',
    sortOrder: 12,
    nameRu: 'Агентство по контролю за наркотиками РТ',
    nameTj: 'Агентии назорати маводи нашъаовар',
    nameEn: 'Drug Control Agency of Tajikistan',
  },
  {
    id: 'partner-sdf',
    shortCode: 'SDF · NGO',
    category: 'civil_society',
    emblemKey: 'sdf',
    logoUrl: '',
    websiteUrl: '',
    sortOrder: 13,
    nameRu: 'ОО «Фонд развития общества»',
    nameTj: 'ТҶ «Бунёди рушди ҷомеа»',
    nameEn: 'Society Development Foundation',
  },
  {
    id: 'partner-tiroz-fidokor',
    shortCode: 'TIROZ · FIDOKOR',
    category: 'civil_society',
    emblemKey: 'tiroz_fidokor',
    logoUrl: '',
    websiteUrl: '',
    sortOrder: 14,
    nameRu: 'ТРРК «Тироз» · МО «Фидокор»',
    nameTj: 'ТРРК «Тироз» · СҶ «Фидокор»',
    nameEn: 'Tiroz Media & NGO Fidokor',
  },
];

export const NETWORKS_LIST: Record<Language, string[]> = {
  ru: [
    'Соучредитель Международного фонда «Шарк аёли» (с 2004)',
    'Соучредитель ассоциации «Хамкории боздошти сил» (с 2018)',
    'Соучредитель ассоциации «Миграция и туберкулёз» (с 2019)',
    'Член республиканской сети «Умед» против торговли людьми (с 2004)',
    'Участник Стипендиального фонда «Орзу» (2016–2021)',
  ],
  tj: [
    'Ҳаммуассиси Бунёди байналмилалии «Шарқ аёли» (аз 2004)',
    'Ҳаммуассиси ассотсиатсияи «Ҳамкории боздошти сил» (аз 2018)',
    'Ҳаммуассиси ассотсиатсияи «Муҳоҷират ва сил» (аз 2019)',
    'Узви шабакаи ҷумҳуриявии «Умед» зидди хариду фурӯши одамон (аз 2004)',
    'Иштирокчии Хазинаи стипендиалии «Орзу» (2016–2021)',
  ],
  en: [
    'Co-founder, International Foundation "Shark Ayoli" (since 2004)',
    'Co-founder, "Stop TB Partnership" Association (since 2018)',
    'Co-founder, "Migration & Tuberculosis" Association (since 2019)',
    'Member, National "Umed" Anti-Trafficking Network (since 2004)',
    'Partner, "Orzu" Scholarship Fund (2016–2021)',
  ],
};

export const SIX_PARTY_SIGNATORIES: Record<Language, string[]> = {
  ru: [
    'Административно-хозяйственный отдел аппарата Главы Согдийской области',
    'Управление службы миграции Министерства труда, миграции и занятости РТ',
    'Управление по делам женщин и семьи Согдийской области',
    'Агентство по контролю за наркотиками при Президенте РТ',
    'Общественная организация «Чашмаи Ҳаёт»',
    'Общественная организация «Фонд развития общества»',
  ],
  tj: [
    'Шуъбаи маъмурию хоҷагии дастгоҳи Раиси вилояти Суғд',
    'Раёсати хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ',
    'Раёсати кор бо занон ва оилаи вилояти Суғд',
    'Агентии назорати маводи нашъаовари назди Президенти ҶТ',
    'Ташкилоти ҷамъиятии «Чашмаи Ҳаёт»',
    'Ташкилоти ҷамъиятии «Бунёди рушди ҷомеа»',
  ],
  en: [
    'Administrative Department of the Office of the Governor of Sughd Region',
    'Migration Service Department, Ministry of Labor, Migration & Employment of RT',
    'Sughd Regional Department for Women and Family Affairs',
    'Drug Control Agency under the President of the Republic of Tajikistan',
    'Public Organization "Chashmai Hayot"',
    'Public Organization "Society Development Foundation"',
  ],
};

export const FAQ_ITEMS: Array<{
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}> = [
  {
    id: 'faq-legal',
    question: {
      ru: 'Как получить бесплатную юридическую или психологическую помощь?',
      tj: 'Чӣ тавр кӯмаки ройгони ҳуқуқӣ ё равонӣ гирифтан мумкин аст?',
      en: 'How can I access free legal or psychological assistance?',
    },
    answer: {
      ru: 'Обратитесь в наш офис в Худжанде (ул. Фирдоуси, 120/218, Пн–Пт 9:00–16:00, Сб 9:00–13:00), позвоните по телефонам +992 92 825 32 66 или +992 92 117 99 91, либо оставьте заявку через форму обратной связи. Все консультации бесплатны и конфиденциальны.',
      tj: 'Ба дафтари мо дар ш. Хуҷанд (кӯч. Фирдавсӣ, 120/218, Дш–Ҷм 9:00–16:00, Шб 9:00–13:00) муроҷиат кунед, бо рақамҳои +992 92 825 32 66 ё +992 92 117 99 91 занг занед ё тавассути шакли алоқа паём фиристед. Ҳамаи машваратҳо ройгон ва махфӣ мебошанд.',
      en: 'Visit our Khujand office (120/218 Firdousi St., Mon–Fri 9:00–16:00, Sat 9:00–13:00), call +992 92 825 32 66 / +992 92 117 99 91, or submit the contact form below. All services are free and confidential.',
    },
  },
  {
    id: 'faq-volunteer',
    question: {
      ru: 'Как стать волонтёром организации?',
      tj: 'Чӣ тавр волонтёри ташкилот шудан мумкин аст?',
      en: 'How do I become a volunteer with Chashmai Hayot?',
    },
    answer: {
      ru: 'Выберите вкладку «Стать волонтёром» в форме обратной связи внизу страницы, укажите ваши навыки (право, психология, преподавание, медиа, IT) и контакты. Координатор пригласит вас на ориентационную встречу.',
      tj: 'Дар шакли тамос бахши «Волонтёр шудан»-ро интихоб намуда, малакаҳо ва маълумоти тамоси худро ирсол намоед. Ҳамоҳангсози мо шуморо ба мулоқоти шиносоӣ даъват мекунад.',
      en: 'Select the "Volunteer" tab in our contact form, share your background (law, psychology, teaching, communications, IT), and our coordinator will invite you for an orientation session.',
    },
  },
  {
    id: 'faq-geography',
    question: {
      ru: 'Какие города и районы вы охватываете?',
      tj: 'Шумо кадом шаҳру ноҳияҳоро фаро мегиред?',
      en: 'Which cities and districts do your programs cover?',
    },
    answer: {
      ru: 'Наша штаб-квартира находится в Худжанде, мы работаем во всех 18 городах и районах Согдийской области (включая Б. Гафуров, Айни, Горную Матчу, Исфару, Пенджикент, Канибадам), а в рамках образовательных программ 2026–2028 также охватываем Куляб и Ховалинг.',
      tj: 'Дафтари марказии мо дар Хуҷанд ҷойгир аст ва мо дар 18 шаҳру ноҳияи вилояти Суғд фаъолият дорем. Дар доираи барномаҳои маорифии солҳои 2026–2028 инчунин Кӯлоб ва Ховалинг фаро гирифта шудаанд.',
      en: 'Headquartered in Khujand, we serve 18 cities and districts across Sughd Region, and operate the 2026–2028 English Access Program in Kulob and Khovaling.',
    },
  },
  {
    id: 'faq-funding',
    question: {
      ru: 'Как финансируется организация и как обеспечивается прозрачность?',
      tj: 'Ташкилот чӣ гуна маблағгузорӣ мешавад ва шаффофият чӣ тавр таъмин мегардад?',
      en: 'How is the organization funded and audited?',
    },
    answer: {
      ru: 'Деятельность финансируется за счёт открытых международных и национальных грантов (ООН-Женщины, МОМ, ОБСЕ, ПРООН, ЕС, Посольство США, Фонд Ага Хана), а также партнёрских программ. Организация сертифицирована и публикует ключевые политики (PSEA, GEP) и отчётность в разделе «Документы».',
      tj: 'Фаъолияти мо аз ҳисоби грантҳои озоди байналмилалӣ ва миллӣ (СММ-Занон, СБМ, САҲА, БРСММ, ИА, Сафорати ИМА, Хазинаи Оғо Хон) маблағгузорӣ мешавад. Сиёсатҳои шаффофият дар бахши «Ҳуҷҷатҳо» дастрасанд.',
      en: 'Our programs are funded through competitive grants from UN agencies, IOM, OSCE, EU, the U.S. Embassy, and the Aga Khan Foundation, governed by strict donor audit and safeguarding policies.',
    },
  },
  {
    id: 'faq-trafficking',
    question: {
      ru: 'Как сообщить о случае торговли людьми или трудовой эксплуатации?',
      tj: 'Дар бораи ҳолати хариду фурӯши одамон ё истисмори меҳнатӣ чӣ тавр хабар додан мумкин аст?',
      en: 'How can I report suspected human trafficking or labor exploitation?',
    },
    answer: {
      ru: 'Немедленно позвоните на нашу линию поддержки +992 92 825 32 66 или +992 92 117 99 91, либо воспользуйтесь режимом «Анонимная жалоба (PSEA)» в форме на сайте. Мы обеспечим конфиденциальное перенаправление к юристам и партнёрским службам защиты.',
      tj: 'Фавран ба рақамҳои +992 92 825 32 66 ё +992 92 117 99 91 занг занед ё аз бахши «Шикояти беном (PSEA)» дар сомона истифода баред. Мо равонасозии махфиро ба ҳуқуқшиносон таъмин мекунем.',
      en: 'Call our hotline at +992 92 825 32 66 or +992 92 117 99 91 immediately, or submit an Anonymous Report in the feedback form below for confidential protection and legal referral.',
    },
  },
  {
    id: 'faq-grants',
    question: {
      ru: 'Можно ли предложить совместный грантовый проект или партнёрство?',
      tj: 'Оё метавонем лоиҳаи муштараки грантӣ ё шарикӣ пешниҳод намоем?',
      en: 'Can organizations propose joint grant projects or partnerships?',
    },
    answer: {
      ru: 'Да. Направьте концепцию сотрудничества на ngo.chashmaihayot.tj@gmail.com или rboboeva@gmail.com с указанием целей, целевой группы и сроков. Правление рассмотрит предложение в течение нескольких рабочих дней.',
      tj: 'Бале. Консепсияи ҳамкориро ба почтаи ngo.chashmaihayot.tj@gmail.com ё rboboeva@gmail.com ирсол намоед. Раёсати ташкилот пешниҳодро дар муддати кӯтоҳ баррасӣ мекунад.',
      en: 'Yes. Send your concept note to ngo.chashmaihayot.tj@gmail.com or rboboeva@gmail.com detailing project scope, beneficiaries, and timeline.',
    },
  },
];

export const INITIAL_SEED_NEWS: NewsArticle[] = [
  {
    id: 'news-access-2026',
    titleRu: 'Открыт набор учащихся 9-х классов и преподавателей на программу English Access (2026–2028)',
    titleTj: 'Қабули хонандагони синфи 9 ва омӯзгорон ба барномаи English Access (2026–2028) оғоз ёфт',
    titleEn: 'Admissions Open for English Access Scholarship Program (2026–2028) in Kulob and Khovaling',
    excerptRu:
      'ОО «Чашмаи Ҳаёт» при поддержке Посольства США в Таджикистане объявляет конкурс на бесплатные двухгодичные курсы английского языка и лидерства для школьников Куляба и Ховалинга.',
    excerptTj:
      'ТҶ «Чашмаи Ҳаёт» бо дастгирии Сафорати ИМА дар Тоҷикистон озмунро барои курсҳои ройгони дусолаи забони англисӣ дар Кӯлоб ва Ховалинг эълон мекунад.',
    excerptEn:
      'PO Chashmai Hayot, supported by the U.S. Embassy in Tajikistan, opens applications for free two-year English and leadership scholarships for 9th-grade students.',
    contentRu:
      'Общественная организация «Чашмаи Ҳаёт» объявляет набор школьников 9-х классов из Куляба и Ховалинга в программу English Access Scholarship Program на 2026–2028 годы. Участники получат возможность бесплатно изучать английский язык по современным методикам, участвовать в лидерских клубах и знакомиться с культурой США.\n\nДля участия школьникам необходимо подготовить: свидетельство о рождении, фотографию 3×4, справку из школы и 2 рекомендации. Крайний срок подачи анкеты для учеников — 2 ноября 2026 года.\n\nОдновременно продолжается конкурс среди опытных преподавателей английского языка (стаж от 3 лет, высшее образование, владение современными коммуникативными методиками) со сроком подачи документов до 26 октября 2026 года. Телефоны для справок: +992 92 117 99 91, +992 92 835 55 22, +992 90 780 90 45.',
    contentTj:
      'Ташкилоти ҷамъиятии «Чашмаи Ҳаёт» қабули хонандагони синфҳои 9-уми шаҳри Кӯлоб ва ноҳияи Ховалингро ба барномаи English Access барои солҳои 2026–2028 эълон менамояд. Иштирокчиён имкони омӯзиши ройгони забони англисӣ ва малакаҳои роҳбариро ба даст меоранд.\n\nҲуҷҷатҳои зарурӣ барои хонандагон: шаҳодатномаи таваллуд, расми 3×4, маълумотнома аз мактаб ва 2 тавсиянома то 2 ноябри соли 2026. Ҳамзамон озмун барои омӯзгорони забони англисӣ (собиқаи кор аз 3 сол) то 26 октябри соли 2026 идома дорад. Телефонҳо: +992 92 117 99 91, +992 92 835 55 22.',
    contentEn:
      'PO Chashmai Hayot invites 9th-grade students across Kulob and Khovaling to apply for the 2026–2028 English Access Scholarship Program supported by the U.S. Embassy in Tajikistan. Selected students receive full tuition coverage, modern textbooks, leadership workshops, and cultural exchange clubs.\n\nStudent applications (requiring a birth certificate, 3×4 photo, school enrollment confirmation, and two recommendation letters) are open until November 2, 2026. Experienced English instructors (minimum 3 years of teaching experience) may apply until October 26, 2026. For guidance, call +992 92 117 99 91 or +992 92 835 55 22.',
    category: 'education',
    date: '2026-10-10',
    imageUrl: './src/assets/images/project_youth_access_1795893774429.jpg',
    authorUid: 'seed',
    authorName: 'ОО «Чашмаи Ҳаёт»',
    published: true,
  },
  {
    id: 'news-strategy-2026-2030',
    titleRu: 'Утверждён Стратегический план партнёрства Согдийской области на 2026–2030 годы',
    titleTj: 'Нақшаи стратегии шарикии вилояти Суғд барои солҳои 2026–2030 тасдиқ гардид',
    titleEn: 'Sughd Six-Party Strategic Action Plan Approved for 2026–2030',
    excerptRu:
      'На совместном заседании в Худжанде подведены итоги Шестистороннего плана 2023–2025 и утверждены приоритеты защиты прав женщин и безопасной миграции до 2030 года.',
    excerptTj:
      'Дар ҷаласаи муштарак дар Хуҷанд натиҷаҳои Нақшаи шашҷониба (2023–2025) ҷамъбаст ва афзалиятҳои то соли 2030 тасдиқ шуданд.',
    excerptEn:
      'Partners in Khujand reviewed 2023–2025 outcomes and adopted the 2026–2030 roadmap for women’s protection and safe migration.',
    contentRu:
      'В Худжанде прошла итоговая координационная встреча участников Шестистороннего плана согласованных мероприятий — Административно-хозяйственного отдела аппарата Главы Согдийской области, Управления службы миграции, Управления по делам женщин и семьи, Агентства по контролю за наркотиками при Президенте РТ, ОО «Чашмаи Ҳаёт» и ОО «Фонд развития общества».\n\nПо итогам 2023–2025 годов более 1000 граждан получили правовую и консультационную поддержку, проведены десятки профилактических встреч в 18 городах и районах области. Участники утвердили обновлённый Стратегический план развития на 2026–2030 годы, предусматривающий усиление цифровой грамотности мигрантов и расширение превентивных программ среди молодёжи.',
    contentTj:
      'Дар шаҳри Хуҷанд ҷаласаи ҷамъбастии иштирокчиёни Нақшаи шашҷонибаи чорабиниҳои мувофиқашуда бо иштироки мақомоти давлатӣ ва ТҶ «Чашмаи Ҳаёт» баргузор шуд. Дар давраи солҳои 2023–2025 беш аз 1000 нафар шаҳрвандон машварати ҳуқуқӣ гирифтанд.\n\nИштирокчиён Нақшаи стратегии нави рушдро барои солҳои 2026–2030 тасдиқ карданд, ки ба тавсеаи барномаҳои пешгирикунанда байни ҷавонон ва маърифати ҳуқуқии муҳоҷирон равона шудааст.',
    contentEn:
      'Representatives of the Sughd Regional Administration, Migration Service, Department for Women and Family Affairs, Drug Control Agency, PO Chashmai Hayot, and Society Development Foundation met in Khujand to evaluate the 2023–2025 joint plan.\n\nOver three years, coordinated outreach reached 18 cities and districts across Sughd. The coalition formally approved the 2026–2030 Strategic Plan focusing on legal literacy, family support, and community-based trafficking prevention.',
    category: 'projects',
    date: '2026-09-18',
    imageUrl: './src/assets/images/hero_community_meeting_1795893773186.jpg',
    authorUid: 'seed',
    authorName: 'Мархабо Рахимова',
    published: true,
  },
  {
    id: 'news-kuhsor-honey-2026',
    titleRu: 'Женский кооператив «Кухсор» представил линейку продукции под брендом «Матчинский мёд»',
    titleTj: 'Кооперативи занонаи «Кӯҳсор» маҳсулоти нави бренди «Асали Мастчоҳ»-ро муаррифӣ кард',
    titleEn: 'Kuhsor Women’s Cooperative Expands "Matcha Honey" Value-Added Product Line',
    excerptRu:
      '117 женщин-пчеловодов из горных районов Согдийской области освоили выпуск лечебного мыла, прополиса и восковых свечей с высокой добавленной стоимостью.',
    excerptTj:
      '117 зани занбӯрпарвари ноҳияҳои кӯҳистони вилояти Суғд истеҳсоли собуни табобатӣ, прополис ва шамъҳои мумиро ба роҳ монданд.',
    excerptEn:
      '117 rural women beekeepers in Sughd highlands launched herbal honey soaps, propolis extracts, and beeswax products for regional markets.',
    contentRu:
      'Женская группа пчеловодов «Кухсор» под руководством эксперта ОО «Чашмаи Ҳаёт» Низоматмо Шарифовой объединяет уже 117 женщин из горных сёл Согдийской области. В новом сезоне участницы прошли серию практических тренингов по переработке пчелопродуктов и контролю качества упаковки.\n\nПомимо натурального горного мёда, кооператив выпускает лечебное медовое мыло, натуральные восковые свечи, настойки прополиса и маточное молочко под региональным брендом «Матчинский мёд», обеспечивая семьям устойчивый круглогодичный доход.',
    contentTj:
      'Гурӯҳи занонаи занбӯрпарварони «Кӯҳсор» таҳти роҳбарии коршинос Низоматмо Шарифова имрӯз 117 занро аз деҳоти кӯҳистон муттаҳид месозад. Дар мавсими нав занон нозукиҳои коркарди маҳсулоти занбӯрпарварӣ ва бастабандии муосирро омӯхтанд.\n\nҒайр аз асали тозаи кӯҳӣ, кооператив таҳти бренди «Асали Мастчоҳ» собуни табобатӣ, шамъҳои мумӣ ва прополис истеҳсол намуда, даромади устувори оилаҳоро таъмин мекунад.',
    contentEn:
      'Guided by cooperative lead Nizomatmo Sharifova, the Kuhsor women’s beekeeping group now empowers 117 women in Sughd’s highland communities. Recent training workshops focused on hygienic packaging, product diversification, and cooperative marketing.\n\nAlongside organic highland honey, members now produce honey-based medicinal soaps, beeswax candles, propolis, and royal jelly under the "Matcha Honey" label.',
    category: 'women_rights',
    date: '2026-08-24',
    imageUrl: './src/assets/images/project_women_beekeeping_1795893773924.jpg',
    authorUid: 'seed',
    authorName: 'Низоматмо Шарифова',
    published: true,
  },
  {
    id: 'news-legal-clinic-stats',
    titleRu: 'Более 350 жителей Согдийской области получили бесплатную правовую помощь в 2025–2026 гг.',
    titleTj: 'Беш аз 350 сокини вилояти Суғд дар солҳои 2025–2026 кӯмаки ройгони ҳуқуқӣ гирифтанд',
    titleEn: 'Over 350 Sughd Residents Receive Free Legal and Psychological Support in 2025–2026',
    excerptRu:
      'Юристы и психологи общественной приёмной в Худжанде подвели итоги очных консультаций и выездных встреч по защите имущественных прав и безопасной миграции.',
    excerptTj:
      'Ҳуқуқшиносон ва равоншиносони қабулгоҳи ҷамъиятии Хуҷанд натиҷаҳои машваратҳои ройгонро оид ба ҳуқуқи занон ва муҳоҷират ҷамъбаст намуданд.',
    excerptEn:
      'Legal and counseling teams in Khujand reported more than 350 direct cases covering family property rights, documentation, and safe migration.',
    contentRu:
      'Общественная приёмная ОО «Чашмаи Ҳаёт» в Худжанде продолжает ежедневный приём граждан по вопросам семейного, жилищного и трудового права. За последний отчётный период специалисты организации оказали более 350 адресных юридических и психологических консультаций.\n\nОсновная часть обращений касалась восстановления правоустанавливающих документов, защиты имущественных прав женщин при расторжении брака, взыскания алиментов и правовой подготовки трудовых мигрантов перед выездом за рубеж. Напоминаем, что приём ведётся бесплатно с понедельника по субботу по адресу: г. Худжанд, ул. Фирдоуси, 120/218.',
    contentTj:
      'Қабулгоҳи ҷамъиятии ТҶ «Чашмаи Ҳаёт» дар шаҳри Хуҷанд қабули ҳаррӯзаи шаҳрвандонро оид ба масъалаҳои ҳуқуқи оилавӣ, манзил ва меҳнат идома медиҳад. Дар давраи ҳисоботӣ ба зиёда аз 350 шаҳрванд машварати ройгони ҳуқуқӣ ва равонӣ расонида шуд.\n\nАксари муроҷиатҳо ба барқарорсозии ҳуҷҷатҳо, ҳифзи ҳуқуқи молумулкии занон ва омодагии ҳуқуқии муҳоҷирони меҳнатӣ бахшида шудаанд.',
    contentEn:
      'PO Chashmai Hayot’s walk-in clinic in Khujand continues providing free daily legal and psychological counseling on family, property, and labor law, assisting more than 350 individuals over the past reporting year.\n\nCommon cases included civil documentation recovery, protection of women’s marital property rights, child support enforcement, and pre-departure orientation for labor migrants.',
    category: 'migration',
    date: '2026-07-12',
    imageUrl: './src/assets/images/news_legal_clinic_1795893774849.jpg',
    authorUid: 'seed',
    authorName: 'Бобоева Рафоат',
    published: true,
  },
];

export const BUDGET_ALLOCATION: Array<{
  id: string;
  percent: number;
  barClass: string;
  dotClass: string;
  label: Record<Language, string>;
  description: Record<Language, string>;
}> = [
  {
    id: 'direct-programs',
    percent: 85,
    barClass: 'bg-[#0D5C54]',
    dotClass: 'bg-[#0D5C54]',
    label: {
      ru: 'Прямые программы помощи бенефициарам',
      tj: 'Барномаҳои мустақими кӯмак ба баҳрагирандагон',
      en: 'Direct Beneficiary & Aid Programs',
    },
    description: {
      ru: 'Бесплатные юридические и психологические консультации, правовое сопровождение в судах, профилактика торговли людьми, стипендии English Access и реинтеграция мигрантов.',
      tj: 'Машваратҳои ройгони ҳуқуқӣ ва равонӣ, ҳамроҳӣ дар судҳо, пешгирии хариду фурӯши одамон, барномаи English Access ва кӯмаки реинтегратсионӣ.',
      en: 'Free legal & psychological clinics, court advocacy, counter-trafficking outreach, English Access scholarships, and migrant reintegration.',
    },
  },
  {
    id: 'community-dev',
    percent: 10,
    barClass: 'bg-[#C48422]',
    dotClass: 'bg-[#C48422]',
    label: {
      ru: 'Развитие сообществ и партнёрских сетей',
      tj: 'Рушди ҷомеаҳо ва шабакаҳои шарикӣ',
      en: 'Community & Coalition Development',
    },
    description: {
      ru: 'Обучение женских кооперативов («Кухсор»), тренинги в сельских джамоатах, межведомственные форумы Шестистороннего плана и издание методических пособий.',
      tj: 'Омӯзиши кооперативҳои занона («Кӯҳсор»), тренингҳо дар ҷамоатҳои деҳот, форумҳои Нақшаи шашҷониба ва нашри дастурҳо.',
      en: 'Capacity building for rural cooperatives ("Kuhsor"), jamoat workshops, Six-Party coalition forums, and training publications.',
    },
  },
  {
    id: 'admin-audit',
    percent: 5,
    barClass: 'bg-[#1D3E6E]',
    dotClass: 'bg-[#1D3E6E]',
    label: {
      ru: 'Административные расходы, комплаенс и аудит',
      tj: 'Хароҷоти маъмурӣ, комплаенс ва аудит',
      en: 'Administration, Compliance & Audit',
    },
    description: {
      ru: 'Содержание общественной приёмной в Худжанде, независимый финансовый аудит, налоговая и донорская отчётность, сопровождение политики PSEA.',
      tj: 'Нигоҳдории қабулгоҳи ҷамъиятӣ дар Хуҷанд, аудити мустақили молиявӣ, ҳисоботдиҳии андоз ва донорӣ, назорати сиёсати PSEA.',
      en: 'Khujand clinic operations, independent financial audit, statutory compliance, and PSEA safeguarding oversight.',
    },
  },
];

export const ANNUAL_REPORTS: AnnualReportItem[] = [
  {
    year: '2026',
    code: 'AR-2026-PLAN',
    beneficiaries: '420+',
    programsCount: '4',
    auditStatus: {
      ru: 'Текущий отчётный цикл · Мониторинг Q1–Q4',
      tj: 'Давраи ҷории ҳисоботӣ · Мониторинги Q1–Q4',
      en: 'Active Reporting Cycle · Q1–Q4 Monitoring',
    },
    title: {
      ru: 'Промежуточный отчёт и план реализации 2026',
      tj: 'Ҳисоботи фосилавӣ ва нақшаи татбиқи 2026',
      en: '2026 Mid-Year Implementation & Budget Report',
    },
    summary: {
      ru: 'Запуск Стратегического плана 2026–2030 в Согдийской области, открытие набора English Access (2026–2028) в Кулябе и Ховалинге, работа приёмной в Худжанде.',
      tj: 'Оғози Нақшаи стратегии 2026–2030 дар Суғд, қабули барномаи English Access (2026–2028) дар Кӯлоб ва Ховалинг.',
      en: 'Launch of the 2026–2030 Sughd Strategic Plan, English Access 2026–2028 admissions in Kulob & Khovaling, and Khujand legal clinic expansion.',
    },
    highlights: {
      ru: [
        '85% грантовых ресурсов направлено на прямую помощь бенефициарам и стипендии молодёжи.',
        'Внедрена цифровая система конфиденциальных обращений PSEA и двуязычного информирования.',
        'Охвачено 18 городов и районов Согдийской области плюс 2 целевых района Хатлонской области.',
      ],
      tj: [
        '85% захираҳои грантӣ мустақиман ба кӯмаки баҳрагирандагон ва стипендияҳои ҷавонон равона шуд.',
        'Низоми рақамии муроҷиатҳои махфии PSEA ва машваратҳои онлайнӣ роҳандозӣ гардид.',
        '18 шаҳру ноҳияи вилояти Суғд ва 2 минтақаи Хатлон фаро гирифта шуданд.',
      ],
      en: [
        '85% of grant funds allocated directly to beneficiary legal aid, counseling, and youth scholarships.',
        'Deployed confidential digital PSEA reporting and multilingual beneficiary outreach.',
        'Active field presence across 18 Sughd districts plus Kulob & Khovaling.',
      ],
    },
    donors: ['Посольство США', 'ООН-Женщины', 'Хукумат Согдийской области'],
  },
  {
    year: '2025',
    code: 'AR-2025-AUD',
    beneficiaries: '390+',
    programsCount: '5',
    auditStatus: {
      ru: 'Проверено · Финансовая отчётность принята донорами',
      tj: 'Санҷидашуда · Ҳисоботи молиявӣ аз донорҳо пазируфта шуд',
      en: 'Verified · Full Donor Compliance Accepted',
    },
    title: {
      ru: 'Годовой программный и финансовый отчёт за 2025 год',
      tj: 'Ҳисоботи солонаи барномавӣ ва молиявӣ барои соли 2025',
      en: '2025 Annual Program & Financial Report',
    },
    summary: {
      ru: 'Итоги завершения первого этапа Шестистороннего плана (2023–2025), 390+ очных юридических и психологических консультаций и расширение женского кооператива «Кухсор».',
      tj: 'Натиҷаҳои анҷоми марҳилаи аввали Нақшаи шашҷониба (2023–2025), 390+ машварати ройгони ҳуқуқӣ ва рушди кооперативи «Кӯҳсор».',
      en: 'Culmination of the 2023–2025 Six-Party Action Plan, 390+ free legal/psychosocial cases, and expansion of the Kuhsor women’s cooperative.',
    },
    highlights: {
      ru: [
        '100% своевременная сдача финансовых и налоговых отчётов без замечаний аудита.',
        'Проведены 24 выездные правовые приёмные в сельских джамоатах Согдийской области.',
        'Утверждена пятилетняя дорожная карта сотрудничества с госорганами на 2026–2030 годы.',
      ],
      tj: [
        '100% сари вақт супоридани ҳисоботҳои молиявӣ ва андозӣ бе ягон эрод.',
        'Дар ҷамоатҳои деҳоти вилояти Суғд 24 қабулгоҳи сайёри ҳуқуқӣ баргузор шуд.',
        'Харитаи роҳи панҷсолаи ҳамкорӣ бо мақомот барои 2026–2030 тасдиқ гардид.',
      ],
      en: [
        '100% on-time statutory tax and donor financial reporting with zero audit findings.',
        'Delivered 24 mobile legal clinics across rural Sughd jamoats.',
        'Co-authored and ratified the 2026–2030 regional interagency roadmap.',
      ],
    },
    donors: ['ОБСЕ', 'МОМ / IOM', 'Хукумат Согдийской области', 'АКН РТ'],
  },
  {
    year: '2024',
    code: 'AR-2024-AUD',
    beneficiaries: '375+',
    programsCount: '6',
    auditStatus: {
      ru: 'Проверено · Аудит грантов МОМ и ЕС завершён',
      tj: 'Санҷидашуда · Аудити грантҳои СБМ ва ИА анҷом ёфт',
      en: 'Audited · IOM & EU Grant Audit Cleared',
    },
    title: {
      ru: 'Годовой отчёт о деятельности и прозрачности за 2024 год',
      tj: 'Ҳисоботи солонаи фаъолият ва шаффофият барои соли 2024',
      en: '2024 Annual Activity & Transparency Report',
    },
    summary: {
      ru: 'Завершение цикла реинтеграционной помощи уязвимым мигрантам (МОМ/ЕС), эфиры на ТРРК «Тироз», помощь семьям и профилактика торговли людьми.',
      tj: 'Анҷоми давраи кӯмаки реинтегратсионӣ ба муҳоҷирони осебпазир (СБМ/ИА), барномаҳои ТРРК «Тироз» ва дастгирии оилаҳо.',
      en: 'Completion of IOM/EU migrant reintegration grants, broadcast outreach with Tiroz TV, and year-round survivor legal advocacy.',
    },
    highlights: {
      ru: [
        'Десятки возвратившихся трудовых мигрантов получили оборудование для малого бизнеса и правовую реабилитацию.',
        '117 женщин горных районов обучены переработке пчелопродуктов под брендом «Матчинский мёд».',
        '375+ граждан получили бесплатную помощь в общественной приёмной в Худжанде.',
      ],
      tj: [
        'Даҳҳо муҳоҷирони баргашта таҷҳизоти тиҷорати хурд ва ёрии ҳуқуқӣ гирифтанд.',
        '117 зани ноҳияҳои кӯҳистон истеҳсоли маҳсулоти бренди «Асали Мастчоҳ»-ро омӯхтанд.',
        '375+ шаҳрванд дар қабулгоҳи Хуҷанд кӯмаки ройгон гирифтанд.',
      ],
      en: [
        'Equipped dozens of returning migrant households with micro-enterprise livelihoods and legal documentation.',
        'Trained 117 highland women in value-added honey production under the Matcha Honey brand.',
        'Served 375+ walk-in and hotline beneficiaries at the Khujand clinic.',
      ],
    },
    donors: ['МОМ / IOM', 'Европейский союз', 'Комитет по делам женщин РТ'],
  },
  {
    year: '2023',
    code: 'AR-2023-AUD',
    beneficiaries: '350+',
    programsCount: '5',
    auditStatus: {
      ru: 'Проверено · Принято правлением и донорами',
      tj: 'Санҷидашуда · Аз ҷониби раёсат ва донорҳо тасдиқ шуд',
      en: 'Audited · Board & Donor Approved',
    },
    title: {
      ru: 'Годовой отчёт и сводный аудит за 2023 год',
      tj: 'Ҳисоботи солона ва аудити ҷамъбастии соли 2023',
      en: '2023 Annual Impact & Financial Audit Report',
    },
    summary: {
      ru: 'Подписание Шестистороннего плана действий в Согдийской области, признание женского кооператива «Кухсор» на республиканском уровне и работа горячей линии.',
      tj: 'Имзои Нақшаи шашҷониба дар вилояти Суғд, эътирофи дастовардҳои кооперативи «Кӯҳсор» ва фаъолияти хати доимӣ.',
      en: 'Signing of the Six-Party Sughd Action Plan, national recognition for the Kuhsor cooperative, and continuous hotline legal protection.',
    },
    highlights: {
      ru: [
        'Подписан Шестисторонний план между 4 госструктурами и 2 общественными организациями.',
        'Лидер кооператива Н. Шарифова удостоена Грамоты Президента РТ (2023) за развитие женского предпринимательства.',
        'Более 350 консультаций по семейному праву, алиментам и безопасной миграции.',
      ],
      tj: [
        'Нақшаи шашҷониба байни 4 ниҳоди давлатӣ ва 2 ТҶ ба имзо расид.',
        'Роҳбари кооператив Н. Шарифова бо Ифтихорномаи Президенти ҶТ (2023) сарфароз шуд.',
        'Зиёда аз 350 машварат оид ба ҳуқуқи оилавӣ, алимент ва муҳоҷирати бехатар.',
      ],
      en: [
        'Signed the historic 6-party coalition agreement uniting 4 state bodies and 2 NGOs.',
        'Cooperative lead N. Sharifova awarded the 2023 Presidential Certificate of Honor.',
        'Delivered 350+ legal and family mediation consultations.',
      ],
    },
    donors: ['МОМ / IOM', 'ОБСЕ', 'Фонд Ага Хана (метод. база)'],
  },
];

export const REGIONAL_HUBS: RegionalHubItem[] = [
  {
    id: 'khujand-hq',
    isHeadquarters: true,
    mapX: 44,
    mapY: 22,
    region: 'sughd',
    name: {
      ru: 'г. Худжанд (Головной офис)',
      tj: 'ш. Хуҷанд (Дафтари марказӣ)',
      en: 'Khujand (Headquarters)',
    },
    role: {
      ru: 'Общественная приёмная и координационный центр',
      tj: 'Қабулгоҳи ҷамъиятӣ ва маркази ҳамоҳангсозӣ',
      en: 'Central Legal Clinic & Coordination HQ',
    },
    focus: {
      ru: 'Ежедневный бесплатный приём юристов и психологов, горячая линия PSEA, координация Шестистороннего плана.',
      tj: 'Қабули ройгони ҳаррӯзаи ҳуқуқшиносон ва равоншиносон, хати доимии PSEA.',
      en: 'Daily free legal & psychological walk-in clinic, PSEA hotline, and Six-Party coalition HQ.',
    },
    addressOrDesk: {
      ru: 'ул. Фирдоуси, 120/218 · Пн–Пт 9:00–16:00, Сб 9:00–13:00',
      tj: 'кӯч. Фирдавсӣ, 120/218 · Дш–Ҷм 9:00–16:00, Шб 9:00–13:00',
      en: '120/218 Firdousi St. · Mon–Fri 9:00–16:00, Sat 9:00–13:00',
    },
    hotline: '+992 92 825 32 66',
  },
  {
    id: 'b-ghafurov',
    mapX: 48,
    mapY: 26,
    region: 'sughd',
    name: {
      ru: 'Б. Гафуровский район',
      tj: 'Ноҳияи Б. Ғафуров',
      en: 'B. Ghafurov District',
    },
    role: {
      ru: 'Общественная приёмная и партнёрский пункт',
      tj: 'Қабулгоҳи ҷамъиятӣ ва нуқтаи шарикӣ',
      en: 'Community Reception & Outreach Desk',
    },
    focus: {
      ru: 'Поддержка семей трудовых мигрантов, профилактика ВИЧ/ТБ и правовое сопровождение в сельских джамоатах.',
      tj: 'Дастгирии оилаҳои муҳоҷирон, пешгирии ВНМО/сил ва кӯмаки ҳуқуқӣ дар ҷамоатҳо.',
      en: 'Migrant family support, HIV/TB community mobilization, and rural legal outreach.',
    },
    addressOrDesk: {
      ru: 'Выездная приёмная в джамоатах района',
      tj: 'Қабулгоҳи сайёр дар ҷамоатҳои ноҳия',
      en: 'Scheduled Jamoat Outreach Desk',
    },
    hotline: '+992 92 117 99 91',
  },
  {
    id: 'istaravshan',
    mapX: 35,
    mapY: 36,
    region: 'sughd',
    name: {
      ru: 'г. Истаравшан',
      tj: 'ш. Истаравшан',
      en: 'Istaravshan City',
    },
    role: {
      ru: 'Выездной консультативный пункт',
      tj: 'Нуқтаи сайёри машваратӣ',
      en: 'Mobile Legal & Family Support Desk',
    },
    focus: {
      ru: 'Защита имущественных прав женщин, профилактика домашнего насилия и реинтеграция возвращающихся мигрантов.',
      tj: 'Ҳифзи ҳуқуқи молумулкии занон, пешгирии зӯроварӣ дар оила ва реинтегратсия.',
      en: 'Women’s property rights, domestic violence mediation, and migrant reintegration.',
    },
    addressOrDesk: {
      ru: 'Координация с отделом по делам женщин Истаравшана',
      tj: 'Ҳамоҳангӣ бо бахши кор бо занони Истаравшан',
      en: 'Partnered with District Women’s Affairs Desk',
    },
    hotline: '+992 92 825 32 66',
  },
  {
    id: 'isfara',
    mapX: 66,
    mapY: 28,
    region: 'sughd',
    name: {
      ru: 'г. Исфара',
      tj: 'ш. Исфара',
      en: 'Isfara City',
    },
    role: {
      ru: 'Общественная приёмная приграничных общин',
      tj: 'Қабулгоҳи ҷамъиятии минтақаҳои наздисарҳадӣ',
      en: 'Border-Area Community Support Desk',
    },
    focus: {
      ru: 'Правовая грамотность молодёжи, безопасная миграция, гражданское документирование и медиация.',
      tj: 'Маърифати ҳуқуқии ҷавонон, муҳоҷирати бехатар ва миёнаравӣ.',
      en: 'Youth civic literacy, safe migration guidance, and documentation support.',
    },
    addressOrDesk: {
      ru: 'Выездные сессии и приём по горячей линии',
      tj: 'Ҷаласаҳои сайёр ва қабул тавассути хати доимӣ',
      en: 'Field sessions & direct hotline referral',
    },
    hotline: '+992 92 117 99 91',
  },
  {
    id: 'kanibadam',
    mapX: 59,
    mapY: 23,
    region: 'sughd',
    name: {
      ru: 'г. Канибадам',
      tj: 'ш. Конибодом',
      en: 'Kanibadam City',
    },
    role: {
      ru: 'Опорный пункт профилактики и помощи семьям',
      tj: 'Нуқтаи такягоҳи пешгирӣ ва кӯмак ба оилаҳо',
      en: 'Family Resilience & Prevention Point',
    },
    focus: {
      ru: 'Консультации по алиментам, правовая защита молодых жён и профилактика ранних браков («Кошонаи саодат»).',
      tj: 'Машварат оид ба алимент, ҳифзи ҳуқуқи оилаҳои ҷавон («Кошонаи саодат»).',
      en: 'Child support advocacy, young family protection, and early-marriage prevention.',
    },
    addressOrDesk: {
      ru: 'Выездные правовые приёмные и партнёрская сеть',
      tj: 'Қабулгоҳҳои сайёр ва шабакаи шарикон',
      en: 'Regional partner reception & hotline',
    },
    hotline: '+992 92 825 32 66',
  },
  {
    id: 'panjakent',
    mapX: 18,
    mapY: 46,
    region: 'sughd',
    name: {
      ru: 'г. Пенджикент',
      tj: 'ш. Панҷакент',
      en: 'Panjakent City',
    },
    role: {
      ru: 'Западный опорный пункт Зеравшанской долины',
      tj: 'Нуқтаи такягоҳи водии Зарафшон',
      en: 'Zeravshan Valley Regional Desk',
    },
    focus: {
      ru: 'Противодействие торговле людьми, права сельских женщин на землю и защита трудовых мигрантов.',
      tj: 'Пешгирии хариду фурӯши одамон, ҳуқуқи занон ба замин ва ҳифзи муҳоҷирон.',
      en: 'Counter-trafficking, rural women’s land rights, and migrant legal guidance.',
    },
    addressOrDesk: {
      ru: 'Зеравшанские выездные консультации и линия доверия',
      tj: 'Машваратҳои сайёри Зарафшон ва хати боварӣ',
      en: 'Zeravshan outreach team & helpline',
    },
    hotline: '+992 92 117 99 91',
  },
  {
    id: 'jabbor-rasulov',
    mapX: 40,
    mapY: 31,
    region: 'sughd',
    name: {
      ru: 'р-н Джаббор Расулова',
      tj: 'Ноҳияи Ҷаббор Расулов',
      en: 'Jabbor Rasulov District',
    },
    role: {
      ru: 'Центр защиты женщин-мигрантов и PSEA',
      tj: 'Маркази ҳифзи занони муҳоҷир ва PSEA',
      en: 'Migrant Women Protection & PSEA Point',
    },
    focus: {
      ru: 'Защита уязвимых мигрантов с акцентом на расширение прав и возможностей женщин (совместно с МОМ) и бесплатные юридические консультации.',
      tj: 'Ҳифзи муҳоҷирони осебпазир бо таваҷҷуҳ ба тавонмандсозии занон (бо СБМ) ва машваратҳои ройгони ҳуқуқӣ.',
      en: 'Empowering vulnerable migrant women (IOM partner zone), civil documentation recovery, and free family legal aid.',
    },
    addressOrDesk: {
      ru: 'Партнёрские джамоаты района Дж. Расулова',
      tj: 'Ҷамоатҳои шарики ноҳияи Ҷ. Расулов',
      en: 'District Partner Jamoat Reception',
    },
    hotline: '+992 92 825 32 66',
  },
  {
    id: 'spitamen',
    mapX: 30,
    mapY: 28,
    region: 'sughd',
    name: {
      ru: 'Спитаменский район',
      tj: 'Ноҳияи Спитамен',
      en: 'Spitamen District',
    },
    role: {
      ru: 'Мобильная приёмная поддержки семей',
      tj: 'Қабулгоҳи сайёри дастгирии оилаҳо',
      en: 'Mobile Family & Legal Aid Clinic',
    },
    focus: {
      ru: 'Правовая помощь семьям трудовых мигрантов, медиация семейных споров и тренинги по безопасной миграции.',
      tj: 'Кӯмаки ҳуқуқӣ ба оилаҳои муҳоҷирон, миёнаравии баҳсҳои оилавӣ ва тренингҳои муҳоҷирати бехатар.',
      en: 'Legal clinics for migrant households, family mediation, and pre-departure safe migration sessions.',
    },
    addressOrDesk: {
      ru: 'Выездная группа в джамоатах Спитамена',
      tj: 'Гурӯҳи сайёр дар ҷамоатҳои Спитамен',
      en: 'Mobile Legal Team in Spitamen Jamoats',
    },
    hotline: '+992 92 117 99 91',
  },
  {
    id: 'asht',
    mapX: 54,
    mapY: 13,
    region: 'sughd',
    name: {
      ru: 'Аштский район',
      tj: 'Ноҳияи Ашт',
      en: 'Asht District',
    },
    role: {
      ru: 'Северный пункт безопасной миграции',
      tj: 'Нуқтаи шимолии муҳоҷирати бехатар',
      en: 'Northern Safe Migration Outreach',
    },
    focus: {
      ru: 'Предвыездное информирование мигрантов, помощь семьям с низким доходом и тренинги для молодёжи.',
      tj: 'Иттилоотонии пеш аз сафар барои муҳоҷирон ва тренингҳои ҷавонон.',
      en: 'Pre-departure migration briefings, vulnerable household aid, and youth workshops.',
    },
    addressOrDesk: {
      ru: 'Сельские сходы и координация с джамоатами',
      tj: 'Вохӯриҳои деҳотӣ ва ҳамоҳангӣ бо ҷамоатҳо',
      en: 'Jamoat community briefings & hotline',
    },
    hotline: '+992 92 825 32 66',
  },
  {
    id: 'mastchoh-mountain',
    mapX: 50,
    mapY: 42,
    region: 'sughd',
    name: {
      ru: 'Горная Матча',
      tj: 'Мастчоҳи Кӯҳӣ',
      en: 'Mountain Mastchoh',
    },
    role: {
      ru: 'Кооперативный центр «Кухсор»',
      tj: 'Маркази кооперативии «Кӯҳсор»',
      en: '"Kuhsor" Women’s Enterprise Hub',
    },
    focus: {
      ru: 'Женский кооператив пчеловодов (117 участниц), бренд «Матчинский мёд» и экономическая независимость женщин.',
      tj: 'Кооперативи занбӯрпарварон (117 зан), бренди «Асали Мастчоҳ» ва шуғли устувор.',
      en: '117-member women beekeepers cooperative ("Matcha Honey") and rural livelihoods.',
    },
    addressOrDesk: {
      ru: 'Координационный пункт кооператива «Кухсор»',
      tj: 'Нуқтаи ҳамоҳангсозии кооперативи «Кӯҳсор»',
      en: 'Kuhsor Cooperative Production Desk',
    },
    hotline: '+992 92 825 32 66',
  },
  {
    id: 'ayni',
    mapX: 34,
    mapY: 48,
    region: 'sughd',
    name: {
      ru: 'Айнинский район',
      tj: 'Ноҳияи Айнӣ',
      en: 'Ayni District',
    },
    role: {
      ru: 'Пункт здравоохранения общин и правовой защиты',
      tj: 'Нуқтаи тандурустии ҷомеа ва ҳифзи ҳуқуқ',
      en: 'Community Health & Legal Outreach',
    },
    focus: {
      ru: 'Профилактика ВИЧ/ТБ среди семей мигрантов и правовое просвещение в высокогорных кишлаках.',
      tj: 'Пешгирии ВНМО/сил дар оилаҳои муҳоҷирон ва маърифати ҳуқуқӣ дар деҳаҳои кӯҳӣ.',
      en: 'HIV/TB community prevention for migrant households and highland legal clinics.',
    },
    addressOrDesk: {
      ru: 'Выездная медицинско-правовая группа',
      tj: 'Гурӯҳи сайёри тиббӣ-ҳуқуқӣ',
      en: 'Mobile health & legal referral team',
    },
    hotline: '+992 92 117 99 91',
  },
  {
    id: 'kulob-khovaling',
    mapX: 52,
    mapY: 79,
    region: 'khatlon',
    name: {
      ru: 'г. Куляб и Ховалингский район',
      tj: 'ш. Кӯлоб ва ноҳияи Ховалинг',
      en: 'Kulob City & Khovaling District',
    },
    role: {
      ru: 'Образовательный кластер English Access (2026–2028)',
      tj: 'Маркази таълимии English Access (2026–2028)',
      en: 'English Access Scholarship Hub (2026–2028)',
    },
    focus: {
      ru: 'Двухгодичные стипендиальные курсы английского языка и лидерства для школьников 9-х классов и учителей.',
      tj: 'Курсҳои стипендиалии дусолаи забони англисӣ ва роҳбарӣ барои хонандагони синфи 9.',
      en: 'Two-year English & leadership scholarship program for 9th-grade youth and educators.',
    },
    addressOrDesk: {
      ru: 'Приёмная программы Access · Пн–Сб 9:00–17:00',
      tj: 'Қабулгоҳи барномаи Access · Дш–Шб 9:00–17:00',
      en: 'Access Program Desk · Mon–Sat 9:00–17:00',
    },
    hotline: '+992 92 835 55 22',
  },
];

export const IOM_PSEA_PDF_URL =
  './assets/aistudio/___________IP_PSEA_Assesment_Chashmai_Hayot_Rus_Final_1b3586b3.pdf';

export const IOM_PSEA_STANDARDS: PseaStandardItem[] = [
  {
    id: 'std-1',
    number: 1,
    verified: true,
    title: {
      ru: 'Организационная политика ПСЭН и Кодекс поведения',
      tj: 'Сиёсати ташкилотии ПСЭН ва Кодекси рафтор',
      en: 'Organizational PSEA Policy & Ethical Code of Conduct',
    },
    finding: {
      ru: 'Утверждены Общим собранием в феврале 2025 года и соответствуют стандартам ООН/МОМ.',
      tj: 'Моҳи феврали соли 2025 аз ҷониби Маҷлиси умумӣ тасдиқ гардида, ба меъёрҳои СММ/СБМ мутобиқ аст.',
      en: 'Adopted by the General Assembly in Feb 2025 in full compliance with UN/IOM standards.',
    },
  },
  {
    id: 'std-2',
    number: 2,
    verified: true,
    title: {
      ru: 'Управление контрактами и субподрядчиками',
      tj: 'Идоракунии шартномаҳо ва пудратчиён',
      en: 'Contractual Governance & Sub-Partner Clauses',
    },
    finding: {
      ru: 'Форма контрактов включает обязательные статьи по предотвращению СЭН и реагированию.',
      tj: 'Шакли шартномаҳо бандҳои ҳатмии пешгирии СЭН ва вокунишро дар бар мегирад.',
      en: 'Standard contracts embed mandatory PSEA prevention and reporting obligations.',
    },
  },
  {
    id: 'std-3',
    number: 3,
    verified: true,
    title: {
      ru: 'Кадровая проверка и трудовые обязательства',
      tj: 'Санҷиши кадрҳо ва уҳдадориҳои меҳнатӣ',
      en: 'Human Resources Vetting & Employment Standards',
    },
    finding: {
      ru: 'Положение о кадровой политике чётко регламентирует отбор кандидатов и запрет домогательств.',
      tj: 'Низомномаи сиёсати кадрӣ интихоби номзадҳо ва манъи озорро қатъиян танзим мекунад.',
      en: 'HR policy governs background checks, zero-harassment rules, and staff PSEA duties.',
    },
  },
  {
    id: 'std-4',
    number: 4,
    verified: true,
    title: {
      ru: 'Обязательные тренинги персонала (МОМ / ЮНИСЕФ)',
      tj: 'Омӯзиши ҳатмии кормандон (СБМ / ЮНИСЕФ)',
      en: 'Mandatory Staff PSEA Training (IOM / UNICEF)',
    },
    finding: {
      ru: 'Все сотрудники прошли онлайн-курс (с сертификатами МОМ/ЮНИСЕФ) и очный тренинг МОМ (февраль 2025).',
      tj: 'Ҳамаи кормандон курси онлайнии СММ/СБМ ва тренинги февр. 2025-ро бо шаҳодатнома хатм карданд.',
      en: '100% of staff hold IOM/UNICEF PSEA certificates and completed the Feb 2025 IOM training.',
    },
  },
  {
    id: 'std-5',
    number: 5,
    verified: true,
    title: {
      ru: 'Механизм отчётности и защиты осведомителей',
      tj: 'Механизми ҳисоботдиҳӣ ва ҳифзи хабардиҳандагон',
      en: 'Confidential Reporting & Whistleblower Protection',
    },
    finding: {
      ru: 'Внедрены Политика информирования о нарушениях, ящик для жалоб в Худжанде и анонимная веб-форма.',
      tj: 'Сиёсати хабардорӣ, қуттии шикоятҳо дар Хуҷанд ва шакли беноми сомона амал мекунанд.',
      en: 'Active Whistleblowing Policy, physical lockbox in Khujand office, and anonymous web portal.',
    },
  },
  {
    id: 'std-6',
    number: 6,
    verified: true,
    title: {
      ru: 'Перенаправление и помощь пострадавшим',
      tj: 'Равонасозӣ ва кӯмак ба ҷабрдидагон',
      en: 'Victim Assistance & GBV Referral System',
    },
    finding: {
      ru: 'Активный реестр проверенных служб помощи для своевременного перенаправления пострадавших.',
      tj: 'Феҳристи фаъоли хизматрасониҳои санҷидашуда барои равонасозии фаврии ҷабрдидагон.',
      en: 'Verified directory of medical, shelter, psychosocial, and legal support providers.',
    },
  },
  {
    id: 'std-7',
    number: 7,
    verified: true,
    title: {
      ru: 'Процедуры конфиденциальных расследований',
      tj: 'Тартиби тафтишоти махфӣ',
      en: 'Investigation Protocols & Case Handling',
    },
    finding: {
      ru: 'Политика включает отдельный регламент разрешения споров, хранения тайн и расследований.',
      tj: 'Сиёсат бахши махсуси ҳалли баҳсҳо, ҳифзи сир ва гузаронидани тафтишотро дорад.',
      en: 'Documented investigation and ethics resolution workflow led by designated safeguarding officers.',
    },
  },
  {
    id: 'std-8',
    number: 8,
    verified: true,
    title: {
      ru: 'Корректирующие меры и мониторинг',
      tj: 'Чораҳои ислоҳӣ ва мониторинг',
      en: 'Corrective Action & Governance Review',
    },
    finding: {
      ru: 'Регламентированы превентивные и корректирующие меры по итогам каждого рассмотрения (итоговая оценка МОМ: 7/8 — высокий потенциал).',
      tj: 'Чораҳои ислоҳӣ муайян гардидаанд (баҳои ниҳоии СБМ: 7/8 — иқтидори баланд).',
      en: 'Corrective governance measures established; rated High Capacity (7/8) by IOM on 28 July 2025.',
    },
  },
];

export const INSTITUTIONAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-akdn-2009',
    year: '2009',
    imageUrl: './assets/aistudio/5193063946104017552_121_e72c5db7.jpg',
    rotation: 180,
    sortOrder: 1,
    issuer: {
      ru: 'Сеть развития Ага Хана (AKDN) · Программа гражданского общества',
      tj: 'Шабакаи рушди Оғохон (AKDN) · Барномаи ҷомеаи шаҳрвандӣ',
      en: 'Aga Khan Development Network (AKDN) · Civil Society Programme',
    },
    title: {
      ru: 'Сертификат институциональной общественной сертификации (г. Душанбе)',
      tj: 'Сертификати тасдиқи гузаштан аз сертификатсияи ҷамъиятӣ (ш. Душанбе)',
      en: 'Institutional Civil Society Certification (Dushanbe)',
    },
    description: {
      ru: 'Выдан ТҶ «Чашмаи Ҳаёт» 26 сентября 2009 года Консультационно-сертификационной комиссией с участием советников Президента РТ, депутатов Маджлиси намояндагон, Минюста и AKDN.',
      tj: '26 сентябри соли 2009 ба ТҶ «Чашмаи Ҳаёт» аз ҷониби Комиссияи сертификатсионӣ бо иштироки намояндагони Дастгоҳи Президент, Маҷлиси намояндагон, Вазорати адлия ва AKDN дода шудааст.',
      en: 'Awarded September 26, 2009 in Dushanbe by the Civil Society Certification Commission comprising representatives of the Presidential Administration, Parliament, Ministry of Justice, and AKDN.',
    },
  },
  {
    id: 'cert-iom-2004',
    year: '2004',
    imageUrl: './assets/aistudio/5193063946104017550_121_af100f16.jpg',
    rotation: 90,
    sortOrder: 2,
    issuer: {
      ru: 'Миссия Международной организации по миграции (МОМ / IOM) в Таджикистане',
      tj: 'Намояндагии Созмони байналмилалии муҳоҷират (СБМ / IOM) дар Тоҷикистон',
      en: 'International Organization for Migration (IOM) · Mission in Tajikistan',
    },
    title: {
      ru: 'Благодарственное письмо за вклад в предотвращение торговли людьми',
      tj: 'Сипоснома барои ҳамкории пурсамар дар пешгирии хариду фурӯши одамон',
      en: 'Letter of Appreciation for Counter-Trafficking Cooperation',
    },
    description: {
      ru: 'Подписано Главой Миссии МОМ в Таджикистане Махмудом Надери 18 декабря 2004 года в знак признания активного партнёрства ОО «Чашмаи Ҳаёт» в программах по противодействию торговле людьми.',
      tj: '18 декабри соли 2004 аз ҷониби Роҳбари намояндагии СБМ дар Тоҷикистон Маҳмуд Нодирӣ барои саҳми фаъол дар барномаҳои пешгирии хариду фурӯши одамон имзо шудааст.',
      en: 'Signed by IOM Head of Mission Mahmood Naderi on December 18, 2004 honoring PO Chashmai Hayot’s pioneering work in counter-trafficking across Tajikistan.',
    },
  },
  {
    id: 'cert-fidokor-istanbul',
    year: '2012',
    imageUrl: './assets/aistudio/5193063946104017551_121_1cee29e8.jpg',
    rotation: 90,
    sortOrder: 3,
    issuer: {
      ru: 'Международный технический семинар (Стамбул, Турция) · МОО «Фидокор»',
      tj: 'Семинари байналмилалии техникӣ (Истанбул, Туркия) · ТҶ «Фидокор»',
      en: 'Technical Seminar for Civil Society Development (Istanbul, Turkey) · NGO Fidokor',
    },
    title: {
      ru: 'Международный сертификат: Расширение прав и возможностей женщин',
      tj: 'Шаҳодатномаи байналмилалӣ: Тавонмандсозии занон (Women’s Empowerment)',
      en: 'Certificate: Women’s Empowerment in Civil Society Development',
    },
    description: {
      ru: 'Выдан учредителю и эксперту организации Рафоат Бобоевой по итогам международного технического семинара «Women’s Empowerment» по развитию гражданского общества в Стамбуле.',
      tj: 'Ба муассис ва коршиноси ташкилот Рафоат Бобоева аз рӯи натиҷаҳои семинари байналмилалии техникӣ оид ба тавонмандсозии занон дар Истанбул тақдим шудааст.',
      en: 'Awarded to founder and human rights specialist Rafoat Boboeva upon completing the Technical Seminar on Women’s Empowerment for Civil Society Development in Istanbul.',
    },
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  id: 'main',
  beneficiariesCount: '2 500+',
  yearlyReach: [
    { year: '2021', count: 1240 },
    { year: '2022', count: 1520 },
    { year: '2023', count: 1780 },
    { year: '2024', count: 2110 },
    { year: '2025', count: 2380 },
    { year: '2026', count: 2560 },
  ],
  aidCategories: [
    {
      id: 'legal-aid',
      percent: 36,
      count: 920,
      color: '#0D5C54',
      label: {
        ru: 'Юридическая помощь',
        tj: 'Кӯмаки ҳуқуқӣ',
        en: 'Legal Aid',
      },
    },
    {
      id: 'psych-support',
      percent: 24,
      count: 615,
      color: '#C48422',
      label: {
        ru: 'Психологическая поддержка',
        tj: 'Дастгирии равонӣ',
        en: 'Psychological Support',
      },
    },
    {
      id: 'education-training',
      percent: 22,
      count: 565,
      color: '#1D3E6E',
      label: {
        ru: 'Обучение и образование',
        tj: 'Таълим ва маориф',
        en: 'Training & Education',
      },
    },
    {
      id: 'humanitarian-reintegration',
      percent: 18,
      count: 460,
      color: '#9E2A2B',
      label: {
        ru: 'Гуманитарная и реинтеграционная помощь',
        tj: 'Кӯмаки башардӯстона ва реинтегратсия',
        en: 'Humanitarian & Reintegration Aid',
      },
    },
  ],
  districtDistribution: [
    {
      id: 'khujand-hq',
      count: 450,
      color: '#0D5C54',
      label: {
        ru: 'г. Худжанд (Центр)',
        tj: 'ш. Хуҷанд (Марказ)',
        en: 'Khujand City (HQ)',
      },
      program: {
        ru: 'Общественная приёмная, бесплатные юристы и психологи, горячая линия PSEA и центр Шестистороннего плана.',
        tj: 'Қабулгоҳи ҷамъиятӣ, ҳуқуқшиносону равоншиносони ройгон, хати PSEA ва маркази Нақшаи шашҷониба.',
        en: 'Walk-in legal & psychosocial clinic, PSEA hotline, and Six-Party coalition headquarters.',
      },
    },
    {
      id: 'b-ghafurov',
      count: 310,
      color: '#0F766E',
      label: {
        ru: 'Б. Гафуровский р-н',
        tj: 'Ноҳияи Б. Ғафуров',
        en: 'B. Ghafurov District',
      },
      program: {
        ru: 'Поддержка семей мигрантов, защита прав женщин и профилактика ВИЧ/ТБ в сельских джамоатах.',
        tj: 'Дастгирии оилаҳои муҳоҷирон, ҳифзи ҳуқуқи занон ва пешгирии ВНМО/сил дар ҷамоатҳо.',
        en: 'Migrant family support, women’s legal aid, and HIV/TB mobilization across rural jamoats.',
      },
    },
    {
      id: 'istaravshan',
      count: 240,
      color: '#C48422',
      label: {
        ru: 'г. Истаравшан',
        tj: 'ш. Истаравшан',
        en: 'Istaravshan City',
      },
      program: {
        ru: 'Защита имущественных прав женщин, семейная медиация и реинтеграция возвращающихся мигрантов.',
        tj: 'Ҳифзи ҳуқуқи молумулкии занон, миёнаравии оилавӣ ва реинтегратсияи муҳоҷирон.',
        en: 'Women’s property advocacy, domestic mediation, and returning migrant reintegration.',
      },
    },
    {
      id: 'kulob-khovaling',
      count: 230,
      color: '#1D3E6E',
      label: {
        ru: 'Куляб и Ховалинг (Хатлон)',
        tj: 'Кӯлоб ва Ховалинг (Хатлон)',
        en: 'Kulob & Khovaling (Khatlon)',
      },
      program: {
        ru: 'Стипендиальная программа English Access (2026–2028) и лидерские клубы для школьников и педагогов.',
        tj: 'Барномаи стипендиалии English Access (2026–2028) ва маҳфилҳои роҳбарӣ барои хонандагон.',
        en: 'English Access Scholarship Program (2026–2028) and youth leadership clubs.',
      },
    },
    {
      id: 'isfara',
      count: 210,
      color: '#147A70',
      label: {
        ru: 'г. Исфара',
        tj: 'ш. Исфара',
        en: 'Isfara City',
      },
      program: {
        ru: 'Правовая грамотность молодёжи, безопасная миграция и документирование приграничных общин.',
        tj: 'Маърифати ҳуқуқии ҷавонон, муҳоҷирати бехатар ва барқарории ҳуҷҷатҳо дар манотиқи наздисарҳадӣ.',
        en: 'Youth civic literacy, safe migration guidance, and border-community documentation aid.',
      },
    },
    {
      id: 'panjakent',
      count: 210,
      color: '#D97706',
      label: {
        ru: 'г. Пенджикент',
        tj: 'ш. Панҷакент',
        en: 'Panjakent City',
      },
      program: {
        ru: 'Опорный пункт Зеравшанской долины: противодействие торговле людьми и земельные права сельских женщин.',
        tj: 'Нуқтаи такягоҳи Зарафшон: пешгирии хариду фурӯши одамон ва ҳуқуқи занон ба замин.',
        en: 'Zeravshan Valley desk: counter-trafficking outreach and rural women’s land rights.',
      },
    },
    {
      id: 'kanibadam',
      count: 190,
      color: '#2563EB',
      label: {
        ru: 'г. Канибадам',
        tj: 'ш. Конибодом',
        en: 'Kanibadam City',
      },
      program: {
        ru: 'Консультации по алиментам и программа укрепления молодых семей «Кошонаи саодат».',
        tj: 'Машварат оид ба алимент ва барномаи таҳкими оилаҳои ҷавон «Кошонаи саодат».',
        en: 'Child support legal aid and Koshonai Saodat young family protection workshops.',
      },
    },
    {
      id: 'mastchoh-mountain',
      count: 180,
      color: '#B45309',
      label: {
        ru: 'Горная Матча',
        tj: 'Мастчоҳи Кӯҳӣ',
        en: 'Mountain Mastchoh',
      },
      program: {
        ru: 'Женский кооператив пчеловодов «Кухсор» (117 участниц) и развитие бренда «Матчинский мёд».',
        tj: 'Кооперативи занонаи «Кӯҳсор» (117 зан) ва рушди бренди «Асали Мастчоҳ».',
        en: '117-woman Kuhsor beekeeping cooperative and "Matcha Honey" rural enterprise.',
      },
    },
    {
      id: 'jabbor-rasulov',
      count: 160,
      color: '#0D9488',
      label: {
        ru: 'р-н Дж. Расулова',
        tj: 'Н. Ҷаббор Расулов',
        en: 'Jabbor Rasulov District',
      },
      program: {
        ru: 'Партнёрская зона МОМ по защите прав женщин-мигрантов, PSEA-информированию и правовой помощи.',
        tj: 'Минтақаи шарикии СБМ оид ба ҳифзи занони муҳоҷир, иттилоотонии PSEA ва кӯмаки ҳуқуқӣ.',
        en: 'IOM-partnered safe migration, women’s empowerment, and PSEA safeguarding outreach.',
      },
    },
    {
      id: 'spitamen',
      count: 140,
      color: '#7C2D12',
      label: {
        ru: 'Спитаменский р-н',
        tj: 'Ноҳияи Спитамен',
        en: 'Spitamen District',
      },
      program: {
        ru: 'Мобильные консультации для семей мигрантов, семейная медиация и предвыездная правовая подготовка.',
        tj: 'Машваратҳои сайёр барои оилаҳои муҳоҷирон ва омодагии ҳуқуқии пеш аз сафар.',
        en: 'Mobile clinics for migrant families, mediation, and pre-departure legal briefings.',
      },
    },
    {
      id: 'asht',
      count: 130,
      color: '#3730A3',
      label: {
        ru: 'Аштский р-н',
        tj: 'Ноҳияи Ашт',
        en: 'Asht District',
      },
      program: {
        ru: 'Сельские сходы по безопасной миграции, адресная поддержка уязвимых домохозяйств и молодёжи.',
        tj: 'Мулоқотҳои деҳотӣ оид ба муҳоҷирати бехатар ва дастгирии оилаҳои осебпазир.',
        en: 'Village safe-migration briefings, vulnerable household aid, and youth trainings.',
      },
    },
    {
      id: 'ayni',
      count: 110,
      color: '#9E2A2B',
      label: {
        ru: 'Айнинский р-н',
        tj: 'Ноҳияи Айнӣ',
        en: 'Ayni District',
      },
      program: {
        ru: 'Выездная медицинско-правовая поддержка, профилактика ВИЧ/ТБ и консультации в горных кишлаках.',
        tj: 'Дастгирии тиббӣ-ҳуқуқӣ, пешгирии ВНМО/сил ва машварат дар деҳаҳои кӯҳӣ.',
        en: 'Highland medical-legal clinics, HIV/TB prevention, and village advocacy.',
      },
    },
  ],
  pseaOfficers: {
    ru: 'Хомидова Манзура, Бобоева Рафоат',
    tj: 'Ҳомидова Манзура, Бобоева Рафоат',
    en: 'Manzura Khomidova, Rafoat Boboeva',
  },
  pseaEmail: 'chashmaihayottj@gmail.com',
  pseaDropbox: {
    ru: 'г. Худжанд, ул. Фирдавси 120, 2 этаж',
    tj: 'ш. Хуҷанд, кӯч. Фирдавсӣ 120, ошёнаи 2',
    en: '120 Firdousi St., 2nd floor, Khujand',
  },
  contactPhone1: '+992 92 825 32 66',
  contactPhone2: '+992 92 117 99 91',
  contactEmail: 'ngo.chashmaihayot.tj@gmail.com',
  contactAddress: {
    ru: 'г. Худжанд, ул. Фирдоуси, 120/218, Согдийская область, Таджикистан',
    tj: 'ш. Хуҷанд, кӯч. Фирдавсӣ, 120/218, вилояти Суғд, Тоҷикистон',
    en: '120/218 Firdousi St., Khujand, Sughd Region, Tajikistan',
  },
  workingHours: {
    ru: 'Пн–Пт: 9:00–16:00 · Сб: 9:00–13:00',
    tj: 'Дш–Ҷм: 9:00–16:00 · Шб: 9:00–13:00',
    en: 'Mon–Fri: 9:00–16:00 · Sat: 9:00–13:00',
  },
  heroTitle: {
    ru: 'Источник жизни — защита прав, поддержка женщин и устойчивое будущее',
    tj: 'Чашмаи Ҳаёт — ҳифзи ҳуқуқ, дастгирии занон ва ояндаи устувор',
    en: 'Spring of Life — protecting rights, empowering women, building a fair future',
  },
  heroSubtitle: {
    ru: 'Общественная организация «Чашмаи Ҳаёт» более 28 лет объединяет граждан и партнёров ради правовой защищённости женщин, безопасной миграции, противодействия торговле людьми и развития молодёжи в Таджикистане.',
    tj: 'Ташкилоти ҷамъиятии «Чашмаи Ҳаёт» зиёда аз 28 сол аст, ки барои баланд бардоштани мақоми занон, муҳоҷирати бехатар, пешгирии хариду фурӯши одамон ва рушди ҷавонон дар Тоҷикистон фаъолият мебарад.',
    en: 'Public Organization "Chashmai Hayot" has united citizens and international partners for over 28 years to advance women’s rights, safe migration, counter-trafficking, and youth leadership across Tajikistan.',
  },
  aboutLead: {
    ru: 'ОО «Чашмаи Ҳаёт» — неправительственная общественная организация, объединяющая женщин для повышения их роли в социальной, экономической и политической жизни Таджикистана.',
    tj: 'ТҶ «Чашмаи Ҳаёт» ташкилоти ҷамъиятии ғайридавлатӣ буда, занонро барои баланд бардоштани нақши онҳо дар ҳаёти иҷтимоӣ, иқтисодӣ ва сиёсии Тоҷикистон муттаҳид месозад.',
    en: 'PO "Chashmai Hayot" is a non-governmental public organization uniting women to strengthen their social, economic, and civic leadership in Tajikistan.',
  },
  botGreeting: {
    ru: 'Ассалому алайкум! Я умный помощник ОО «Чашмаи Ҳаёт». Подскажу о наших программах, районах Согдийской области, оценке МОМ (7/8), бесплатной юридической помощи и помогу конфиденциально подать обращение PSEA на таджикском, русском или английском языке.',
    tj: 'Ассалому алайкум! Ман ёвари ҳушманди ТҶ «Чашмаи Ҳаёт» ҳастам. Дар бораи барномаҳо, ноҳияҳои вилояти Суғд, арзёбии СБМ (7/8), кӯмаки ройгони ҳуқуқӣ ва ирсоли шикояти махфии PSEA бо забонҳои тоҷикӣ (кириллӣ ё лотинӣ), русӣ ва англисӣ маълумот медиҳам.',
    en: 'Assalomu alaykum! I am the smart assistant of PO "Chashmai Hayot". Ask me about our mission, Sughd district programs, IOM PSEA assessment (7/8), certificates, free legal clinics, or submit a confidential PSEA report in Tajik, Russian, or English.',
  },
  botFaq: [
    {
      id: 'faq-free-help',
      keywords: 'сколько стоит, платно, бесплатно, цена, нарх, ройгон, пулаки, cost, free, fee, price',
      question: {
        ru: 'Сколько стоят юридические и психологические консультации?',
        tj: 'Машваратҳои ҳуқуқӣ ва равонӣ чӣ қадар арзиш доранд?',
        en: 'Do legal and psychological consultations cost anything?',
      },
      answer: {
        ru: 'Все базовые консультации юристов, психологов и приём обращений по вопросам защиты прав в ОО «Чашмаи Ҳаёт» предоставляются полностью бесплатно и строго конфиденциально.',
        tj: 'Ҳамаи машваратҳои асосии ҳуқуқшиносон, равоншиносон ва қабули муроҷиатҳо дар ТҶ «Чашмаи Ҳаёт» пурра ройгон ва ба таври махфӣ пешниҳод мегарданд.',
        en: 'All core legal consultations, psychosocial sessions, and rights-protection inquiries at PO Chashmai Hayot are provided completely free of charge and strictly confidentially.',
      },
    },
    {
      id: 'faq-office-hours',
      keywords: 'часы работы, график, когда открыт, соатхои кори, вакти кори, hours, schedule, open',
      question: {
        ru: 'Какой график работы общественной приёмной в Худжанде?',
        tj: 'Реҷаи кории қабулгоҳи ҷамъиятӣ дар ш. Хуҷанд чӣ гуна аст?',
        en: 'What are the reception desk hours in Khujand?',
      },
      answer: {
        ru: 'Головной офис (г. Худжанд, ул. Фирдоуси, 120/218) принимает посетителей с понедельника по пятницу с 09:00 до 16:00 и в субботу с 09:00 до 13:00. Записаться можно по телефону +992 92 825 32 66.',
        tj: 'Дафтари марказӣ (ш. Хуҷанд, кӯч. Фирдавсӣ, 120/218) аз душанбе то ҷумъа аз соати 09:00 то 16:00 ва рӯзи шанбе аз 09:00 то 13:00 кор мекунад. Рақами тамос: +992 92 825 32 66.',
        en: 'Our Khujand headquarters (120/218 Firdousi St.) is open Mon–Fri from 09:00 to 16:00 and Saturday from 09:00 to 13:00. Call +992 92 825 32 66 to book an appointment.',
      },
    },
    {
      id: 'faq-mission-years',
      keywords: 'когда создан, год основания, устав, регистрац, таъсис, оиннома, founded, registration',
      question: {
        ru: 'С какого года работает организация и где она зарегистрирована?',
        tj: 'Ташкилот аз кадом сол фаъолият дорад ва дар куҷо сабт шудааст?',
        en: 'When was the organization founded and how is it registered?',
      },
      answer: {
        ru: 'ОО «Чашмаи Ҳаёт» основана 19 мая 1998 года в г. Худжанде (свидетельство о перерегистрации № 004-2075 «А» от 30.10.2007 г. Управления юстиции Согдийской области).',
        tj: 'ТҶ «Чашмаи Ҳаёт» 19 майи соли 1998 дар шаҳри Хуҷанд таъсис ёфтааст (шаҳодатномаи бақайдгирии № 004-2075 «А» аз 30.10.2007).',
        en: 'PO Chashmai Hayot was founded on May 19, 1998 in Khujand (re-registered Oct 30, 2007 under Certificate No. 004-2075 "A", Sughd Justice Department).',
      },
    },
  ],
};

