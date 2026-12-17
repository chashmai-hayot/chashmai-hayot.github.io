import type { Language, NewsCategory, ThematicDirection } from '../types';

export interface Translations {
  brandName: string;
  nav: {
    about: string;
    projects: string;
    news: string;
    documents: string;
    contacts: string;
    contactBtn: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    kpis: Array<{ value: string; label: string; detail: string }>;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    regBadge: string;
    directionsTitle: string;
    directionsSubtitle: string;
    timelineTitle: string;
    teamTitle: string;
    teamSubtitle: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterActive: string;
    filterCompleted: string;
    statusActive: string;
    statusCompleted: string;
    detailsBtn: string;
    goalsTitle: string;
    resultsTitle: string;
    donorLabel: string;
    geographyLabel: string;
    periodLabel: string;
    accessTitle: string;
    accessSubtitle: string;
    accessStudentRole: string;
    accessStudentDesc: string;
    accessStudentDocs: string;
    accessStudentDeadline: string;
    accessTeacherRole: string;
    accessTeacherDesc: string;
    accessTeacherReqs: string;
    accessTeacherDeadline: string;
    accessHotline: string;
  };
  news: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    readMore: string;
    emptyState: string;
    categories: Record<NewsCategory, string>;
  };
  documents: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewDoc: string;
    printDoc: string;
    publicationsTitle: string;
    publicationsSubtitle: string;
  };
  partners: {
    eyebrow: string;
    title: string;
    subtitle: string;
    networksTitle: string;
    stateTitle: string;
    stateSubtitle: string;
    statePlanBadge: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    urgentTitle: string;
    urgentDesc: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    statusTitle: string;
    statusText: string;
    formTitle: string;
    formSubtitle: string;
    modeContact: string;
    modeVolunteer: string;
    modeAnonymous: string;
    anonymousNote: string;
    nameLabel: string;
    phoneInputLabel: string;
    emailInputLabel: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
    consentNote: string;
    signInPrompt: string;
    signedInAs: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    directionsTitle: string;
    legalTitle: string;
    privacy: string;
    terms: string;
    copyright: string;
    editorBtn: string;
  };
  assistant: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    sourcesLabel: string;
    suggestions: string[];
    greeting: string;
  };
  admin: {
    title: string;
    subtitle: string;
    close: string;
    googleSignIn: string;
    googleSignOut: string;
    passcodeTab: string;
    googleTab: string;
    setupTitle: string;
    setupDesc: string;
    passcodeLabel: string;
    loginBtn: string;
    setupBtn: string;
    addNewsBtn: string;
    editNewsTitle: string;
    newNewsTitle: string;
    autoTranslateBtn: string;
    translating: string;
    saveBtn: string;
    cancelBtn: string;
    exportJson: string;
    importJson: string;
    seedCloudBtn: string;
    tabNews: string;
    tabFeedback: string;
    tabPartners: string;
    tabTeam: string;
    tabMetrics: string;
    tabCertificates: string;
    tabSettings: string;
    roleEditorLabel: string;
    roleEditorDesc: string;
    roleAdminLabel: string;
    roleAdminDesc: string;
    modeCloud: string;
    modeDemo: string;
    copyRuBtn: string;
    localModeHint: string;
  };
  transparency: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allocationTitle: string;
    allocationNote: string;
    chartsEyebrow: string;
    chartsTitle: string;
    chartsSubtitle: string;
    chartYearlyTitle: string;
    chartYearlySubtitle: string;
    chartCategoriesTitle: string;
    chartCategoriesSubtitle: string;
    chartDistrictsTitle: string;
    chartDistrictsSubtitle: string;
    chartPeopleUnit: string;
    reportsTitle: string;
    reportsSubtitle: string;
    viewReportBtn: string;
    downloadReportBtn: string;
    beneficiariesLabel: string;
    programsLabel: string;
  };
  whistleblowing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaButton: string;
    leafletBtn: string;
    guarantee1: string;
    guarantee2: string;
    guarantee3: string;
    modalTitle: string;
    modalSubtitle: string;
    zeroToleranceNotice: string;
    roleLabel: string;
    roleVictim: string;
    roleWitness: string;
    officersNotice: string;
    categoryLabel: string;
    categories: string[];
    anonymousToggle: string;
    optionalContact: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
  };
  pseaVerification: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scoreBadge: string;
    assessedBy: string;
    openPdfBtn: string;
  };
  certificates: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inspectBtn: string;
  };
  directionsFilter: {
    all: string;
    items: Record<ThematicDirection, string>;
  };
  geography: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mapTitle: string;
    mapLegendHq: string;
    mapLegendSughd: string;
    mapLegendKhatlon: string;
    selectedHubLabel: string;
    hotlineLabel: string;
    allDistrictsTitle: string;
    beneficiariesUnit: string;
    hoverHint: string;
  };
  a11y: {
    menuButton: string;
    highContrastLabel: string;
    highContrastDesc: string;
    dataSaverLabel: string;
    dataSaverDesc: string;
    footerLabel: string;
  };
  partnerModal: {
    ctaBtn: string;
    title: string;
    subtitle: string;
    detailsHeading: string;
    copyBtn: string;
    copiedBtn: string;
    orgNameLabel: string;
    regLabel: string;
    addressLabel: string;
    emailLabel: string;
    formHeading: string;
    partnerTypeLabel: string;
    partnerTypes: string[];
    orgOrNameLabel: string;
    contactInfoLabel: string;
    proposalLabel: string;
    submitBtn: string;
    successMsg: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ru: {
    brandName: 'Чашмаи Ҳаёт',
    nav: {
      about: 'О нас',
      projects: 'Проекты',
      news: 'Новости',
      documents: 'Документы',
      contacts: 'Контакты',
      contactBtn: 'Связаться',
    },
    hero: {
      kicker: 'С 1998 года · Худжанд, Таджикистан · Рег. № 004-2075 «А»',
      title: 'Источник жизни — защита прав, поддержка женщин и устойчивое будущее',
      subtitle:
        'Общественная организация «Чашмаи Ҳаёт» более 28 лет объединяет граждан и партнёров ради правовой защищённости женщин, безопасной миграции, противодействия торговле людьми и развития молодёжи в Таджикистане.',
      primaryCta: 'Наши проекты',
      secondaryCta: 'Последние новости',
      imageCaption: 'Худжанд и 18+ городов и районов · Правовые семинары и общественные программы',
      kpis: [
        { value: '28 лет', label: 'Непрерывной работы', detail: 'Основана 19 мая 1998 года' },
        { value: '2 500+', label: 'Бенефициаров', detail: 'Женщины, семьи и молодёжь' },
        { value: '60+', label: 'Проектов и программ', detail: 'В 18+ городах и районах' },
        { value: '20+', label: 'Партнёров и доноров', detail: 'ООН, МОМ, ОБСЕ, ЕС, госорганы' },
      ],
    },
    about: {
      eyebrow: 'О нас и миссия',
      title: 'Кто мы и ради чего работаем с 1998 года',
      lead: 'ОО «Чашмаи Ҳаёт» — неправительственная общественная организация, объединяющая женщин для повышения их роли в социальной, экономической и политической жизни Таджикистана.',
      paragraphs: [
        'Организация образована 19 мая 1998 года и зарегистрирована в Управлении юстиции Согдийской области под № 80 (перерегистрирована 30 октября 2007 года под № 004-2075 «А»). В 2009 году прошла институциональную сертификацию Фонда Ага Хана.',
        'Мы разрабатываем и внедряем программы, основанные на принципах Пекинской платформы действий, национального законодательства и международных стандартов прав человека, обеспечивая бесплатную юридическую и психологическую помощь уязвимым группам населения.',
      ],
      regBadge: 'Свидетельство о гос. регистрации № 004-2075 «А» · Управление юстиции Согдийской области',
      directionsTitle: 'Ключевые направления деятельности',
      directionsSubtitle: 'Шесть системных направлений, влияющих на качество жизни женщин, семей, мигрантов и молодёжи.',
      timelineTitle: 'Хронология развития (1998–2030)',
      teamTitle: 'Руководство и команда экспертов',
      teamSubtitle: 'Учредители, юристы, менеджеры проектов, специалисты по финансам, предпринимательству и технологиям.',
    },
    projects: {
      eyebrow: 'Проекты и программы',
      title: 'Инициативы, меняющие жизнь сообществ',
      subtitle: 'Активные и завершённые программы при поддержке международных доноров и государственных партнёров.',
      filterAll: 'Все программы',
      filterActive: 'Активные',
      filterCompleted: 'Завершённые',
      statusActive: 'Активный проект',
      statusCompleted: 'Завершён',
      detailsBtn: 'Подробнее о проекте',
      goalsTitle: 'Цели и задачи',
      resultsTitle: 'Ключевые результаты',
      donorLabel: 'Партнёр / Донор',
      geographyLabel: 'География',
      periodLabel: 'Период',
      accessTitle: 'Актуальный набор: English Access Scholarship Program (2026–2028)',
      accessSubtitle: 'Программа при поддержке Посольства США в Таджикистане · Куляб и Ховалинг',
      accessStudentRole: 'Для учащихся 9-х классов',
      accessStudentDesc: 'Бесплатные двухгодичные курсы английского языка, лидерские тренинги и знакомство с культурой США для школьников Куляба и Ховалинга.',
      accessStudentDocs: 'Документы: свидетельство о рождении, фото 3×4, справка из школы, 2 рекомендации.',
      accessStudentDeadline: 'Срок подачи: до 2 ноября 2026 года',
      accessTeacherRole: 'Вакансия: преподаватель английского языка',
      accessTeacherDesc: 'Приглашаем опытных преподавателей английского языка (стаж от 3 лет) для преподавания в рамках программы Access в Кулябе и Ховалинге.',
      accessTeacherReqs: 'Требования: высшее образование, свободный английский, современные интерактивные методики.',
      accessTeacherDeadline: 'Срок подачи: до 26 октября 2026 года',
      accessHotline: 'Справки по приёму: +992 92 117 99 91 · +992 92 835 55 22 · +992 90 780 90 45',
    },
    news: {
      eyebrow: 'Лента новостей',
      title: 'События, отчёты и объявления',
      subtitle: 'Актуальные новости организации, публикуемые сотрудниками в режиме реального времени.',
      searchPlaceholder: 'Поиск по новостям...',
      allCategories: 'Все рубрики',
      readMore: 'Читать полностью',
      emptyState: 'По вашему запросу новостей пока не найдено.',
      categories: {
        projects: 'Проекты',
        women_rights: 'Права женщин',
        migration: 'Миграция',
        education: 'Образование',
        events: 'Мероприятия',
      },
    },
    documents: {
      eyebrow: 'Прозрачность и комплаенс',
      title: 'Политики, отчётность и уставные документы',
      subtitle: 'Институциональные политики соответствия международным стандартам доноров и наши методические издания.',
      viewDoc: 'Открыть документ',
      printDoc: 'Печать / Сохранить PDF',
      publicationsTitle: 'Методические издания и правовые справочники (2000–2014)',
      publicationsSubtitle: 'Практические пособия, разработанные экспертами ОО «Чашмаи Ҳаёт».',
    },
    partners: {
      eyebrow: 'Партнёры и сети',
      title: 'Доноры, международные организации и госпартнёрство',
      subtitle: 'Устойчивое сотрудничество с агентствами ООН, международными фондами и государственными структурами Республики Таджикистан.',
      networksTitle: 'Членство в ассоциациях и сетях',
      stateTitle: 'Шестисторонний план согласованных мероприятий (2023–2025) и Стратегия 2026–2030',
      stateSubtitle: 'Профилактика торговли людьми, домашнего насилия и содействие безопасной миграции в Согдийской области.',
      statePlanBadge: 'Утверждённый стратегический план развития на 2026–2030 годы',
    },
    faq: {
      eyebrow: 'Частые вопросы',
      title: 'Помощь, гранты и волонтёрство',
      urgentTitle: 'Нужна бесплатная помощь прямо сейчас?',
      urgentDesc: 'Наши юристы и психологи готовы проконсультировать вас конфиденциально по вопросам прав женщин, домашнего насилия и безопасной миграции.',
    },
    contacts: {
      eyebrow: 'Контакты и обратная связь',
      title: 'Свяжитесь с нами или отправьте обращение',
      subtitle: 'Приём граждан, партнёрские предложения, запись в волонтёры и конфиденциальный канал обратной связи бенефициаров.',
      addressLabel: 'Офис в Худжанде',
      addressValue: 'г. Худжанд, ул. Фирдоуси, 120/218, Согдийская область, Таджикистан',
      phoneLabel: 'Телефоны и горячая линия',
      emailLabel: 'Электронная почта',
      hoursLabel: 'Часы работы',
      hoursValue: 'Пн–Пт: 9:00–16:00 · Сб: 9:00–13:00',
      statusTitle: 'Официальный статус НПО',
      statusText: 'Ташкилоти ҷамъиятии «Чашмаи ҳаёт»-и вилояти Суғд. Действует с 1998 года на основании Свидетельства № 004-2075 «А» Министерства юстиции РТ.',
      formTitle: 'Форма обращения и обратной связи',
      formSubtitle: 'Ответим на обращение в течение 1–2 рабочих дней.',
      modeContact: 'Обращение / Вопрос',
      modeVolunteer: 'Стать волонтёром',
      modeAnonymous: 'Анонимная жалоба (PSEA)',
      anonymousNote: 'Анонимный режим включён: ваши имя, телефон и email не требуются и не сохраняются. Сообщение поступает напрямую в комиссию по этике и защите бенефициаров.',
      nameLabel: 'Ваше имя',
      phoneInputLabel: 'Телефон',
      emailInputLabel: 'Email',
      topicLabel: 'Тема обращения',
      topics: [
        'Бесплатная юридическая консультация',
        'Вопросы безопасной миграции',
        'Волонтёрство и стажировка',
        'Партнёрство и гранты',
        'Программа English Access',
        'Отзыв или жалоба бенефициара',
      ],
      messageLabel: 'Сообщение',
      submitBtn: 'Отправить сообщение',
      submittingBtn: 'Отправка...',
      successMsg: 'Спасибо! Ваше обращение успешно принято и зарегистрировано.',
      consentNote: 'Отправляя форму, вы соглашаетесь с Политикой конфиденциальности организации.',
      signInPrompt: 'Войти через Google для сохранения истории обращений в вашем профиле',
      signedInAs: 'Вы вошли как',
    },
    footer: {
      tagline: 'Общественная организация, работающая ради равных прав, достоинства и справедливого общества в Таджикистане с 1998 года.',
      navTitle: 'Навигация',
      directionsTitle: 'Направления',
      legalTitle: 'Правовая информация',
      privacy: 'Политика конфиденциальности',
      terms: 'Пользовательское соглашение',
      copyright: '© 1998–2026 ОО «Чашмаи Ҳаёт». Все права защищены.',
      editorBtn: 'Панель редактора',
    },
    assistant: {
      buttonLabel: 'Правовой помощник',
      title: 'Информационный помощник «Чашмаи Ҳаёт»',
      subtitle: 'Мгновенные консультации по миссии, правам женщин, миграции и программам на 3 языках',
      placeholder: 'Задайте вопрос на таджикском, русском или английском...',
      send: 'Отправить',
      sourcesLabel: 'Быстрые переходы:',
      suggestions: [
        'Куда обратиться за бесплатной юридической помощью?',
        'Памятка для безопасной миграции',
        'Контакты горячей линии в Худжанде',
      ],
      greeting: 'Ассалому алайкум! Я информационный помощник ОО «Чашмаи Ҳаёт». Отвечаю мгновенно на русском, таджикском и английском языках: подскажу пошагово, как получить бесплатную юридическую помощь, подготовиться к безопасной миграции, подать конфиденциальную жалобу PSEA или вступить в программу English Access.',
    },
    admin: {
      title: 'Панель редактора новостей и обращений',
      subtitle: 'Удобное управление публикациями сайта без программирования',
      close: 'Закрыть',
      googleSignIn: 'Войти через Google (Firebase Auth)',
      googleSignOut: 'Выйти',
      passcodeTab: 'Командный пароль',
      googleTab: 'Google-аккаунт (Админ)',
      setupTitle: 'Первичная настройка командного пароля',
      setupDesc: 'Задайте общий командный пароль редакции (от 6 символов). Сотрудники смогут входить только по этому паролю без Google-аккаунта с полной синхронизацией через облако Firestore.',
      passcodeLabel: 'Командный пароль (от 6 символов)',
      loginBtn: 'Войти в панель редактора',
      setupBtn: 'Сохранить командный пароль и войти',
      addNewsBtn: 'Добавить новость',
      editNewsTitle: 'Редактировать новость',
      newNewsTitle: 'Новая публикация',
      autoTranslateBtn: 'Скопировать RU → TJ / EN',
      translating: 'Копируем...',
      saveBtn: 'Опубликовать новость',
      cancelBtn: 'Отмена',
      exportJson: 'Экспорт JSON',
      importJson: 'Импорт JSON',
      seedCloudBtn: 'Загрузить стартовые новости в облако',
      tabNews: 'Новости',
      tabFeedback: 'Обращения и жалобы',
      tabPartners: 'Партнёры',
      tabTeam: 'Команда / Сотрудники',
      tabMetrics: 'Показатели и графики',
      tabCertificates: 'Сертификаты',
      tabSettings: 'ПСЭН, контакты и тексты',
      roleEditorLabel: 'Редактор',
      roleEditorDesc: 'Простой режим: публикация новостей и просмотр обращений',
      roleAdminLabel: 'Администратор',
      roleAdminDesc: 'Полное управление: метрики, графики, сертификаты, команда, контакты и ПСЭН',
      modeCloud: 'Синхронизация с облаком Firestore активна',
      modeDemo: 'Локальный режим (localStorage) — включите анонимный вход в Firebase Auth для облака',
      copyRuBtn: 'Заполнить пустые поля TJ / EN из RU',
      localModeHint: 'Введите командный пароль редакции — вход в защищённое облако Firebase Firestore выполнится автоматически без Google-аккаунта.',
    },
    transparency: {
      eyebrow: 'Финансовая прозрачность',
      title: 'Распределение средств и годовые отчёты (2023–2026)',
      subtitle: 'Подотчётность перед гражданами и международными донорами: каждый доллар гранта направлен на максимальный социальный результат.',
      allocationTitle: 'Структура распределения бюджета организации',
      allocationNote: 'Консолидированная структура расходов по грантовым программам и аудитам 2023–2026 гг. (подтверждено финансовыми отчётами донорам).',
      chartsEyebrow: 'Интерактивная аналитика охвата',
      chartsTitle: 'Динамика помощи, направления и география по районам',
      chartsSubtitle: 'Нажмите или наведите на любой год, сектор диаграммы или район, чтобы увидеть детальную статистику.',
      chartYearlyTitle: 'Охват бенефициаров по годам',
      chartYearlySubtitle: 'Ежегодный охват правовой, психологической и образовательной поддержкой',
      chartCategoriesTitle: 'Распределение по направлениям помощи',
      chartCategoriesSubtitle: 'Доля обращений и участников по ключевым программам',
      chartDistrictsTitle: 'География помощи по целевым районам',
      chartDistrictsSubtitle: 'Распределение поддержки между районами Согда и Хатлона',
      chartPeopleUnit: 'чел.',
      reportsTitle: 'Годовые отчёты и аудиторские заключения',
      reportsSubtitle: 'Выберите отчётный год для просмотра ключевых показателей или скачайте текстовую справку.',
      viewReportBtn: 'Открыть отчёт',
      downloadReportBtn: 'Скачать отчёт (.txt)',
      beneficiariesLabel: 'Бенефициаров',
      programsLabel: 'Активных программ',
    },
    whistleblowing: {
      eyebrow: 'Стандарт защиты и подотчётности (ПСЭН / PSEA · Оценка МОМ 7/8)',
      title: 'Сообщение о сексуальной эксплуатации, домогательствах или нарушении прав',
      subtitle: 'Защита сотрудников и людей, с которыми взаимодействует ОО «Чашмаи хаёт», напрямую связана с миссией организации. Мы не приемлем сексуальные домогательства, эксплуатацию или злоупотребления (Кодекс поведения и Кадровая политика, утв. 2025).',
      ctaButton: 'Заполнить интерактивную форму ПСЭН',
      leafletBtn: 'Открыть / распечатать листовку ПСЭН',
      guarantee1: 'Вы не обязаны указывать своё имя и адрес электронной почты (100% анонимно)',
      guarantee2: 'Прямая передача ответственным сотрудникам: Хомидова Манзура, Бобоева Рафоат',
      guarantee3: 'Ящик для жалоб: г. Худжанд, ул. Фирдавси 120, 2 этаж · chashmaihayottj@gmail.com',
      modalTitle: 'Форма сообщения о нарушениях ПСЭН (PSEA)',
      modalSubtitle: 'Ваше сообщение получит ответственный сотрудник, обязанный сохранять конфиденциальность и защищать тайну поступившей информации.',
      zeroToleranceNotice: 'Если вы стали жертвой или свидетелем сексуальных домогательств или сексуальной эксплуатации и надругательств со стороны сотрудника ОО «Чашмаи хаёт» или на организованных нами мероприятиях, сообщите об этом конфиденциально. Вы также можете написать на chashmaihayottj@gmail.com или позвонить на +992 92 825 32 66.',
      roleLabel: 'Вы подаёте жалобу, как:',
      roleVictim: 'Пострадавший / Пострадавшая',
      roleWitness: 'Свидетель',
      officersNotice: 'Ответственные сотрудники: Хомидова Манзура, Бобоева Рафоат · Физический ящик для жалоб: г. Худжанд, ул. Фирдавси 120, 2 этаж (доступ только у ответственного лица).',
      categoryLabel: 'Категория обращения',
      categories: [
        'Сексуальные домогательства / эксплуатация (ПСЭН)',
        'Жалоба на качество или отказ в помощи бенефициару',
        'Защита прав при угрозе торговли людьми / насилия',
        'Финансовое нарушение или конфликт интересов',
        'Благодарность или предложение по улучшению сервиса',
      ],
      anonymousToggle: 'Сообщить полностью анонимно (имя и контакты не требуются)',
      optionalContact: 'Email или телефон для обратной связи (если вам комфортно)',
      submitBtn: 'Отправить конфиденциально',
      successTitle: 'Обращение безопасно зарегистрировано',
      successBody: 'Ваше сообщение передано ответственному сотруднику ОО «Чашмаи Ҳаёт» с соблюдением полной конфиденциальности. Горячая линия: +992 92 825 32 66 · chashmaihayottj@gmail.com.',
    },
    pseaVerification: {
      eyebrow: 'Независимая верификация ООН / МОМ (Annex X)',
      title: 'Оценка потенциала по вопросам ПСЭН (28 июля 2025)',
      subtitle: 'Международная организация по миграции (МОМ) провела комплексную оценку внедрения стандартов предотвращения сексуальной эксплуатации и надругательств в ОО «Чашмаи Ҳаёт».',
      scoreBadge: '7 из 8 баллов · Высокий потенциал',
      assessedBy: 'Проверено: Наргис Бабаева, Специалист по вопросам ПСЭН (МОМ в Таджикистане) · 28.07.2025',
      openPdfBtn: 'Открыть оригинал оценки МОМ (PDF)',
    },
    certificates: {
      eyebrow: 'Институциональное признание и сертификация',
      title: 'Архив сертификатов и международных наград',
      subtitle: 'Подлинные свидетельства общественного доверия и многолетнего партнёрства с Сетью развития Ага Хана (AKDN), МОМ и гражданским обществом.',
      inspectBtn: 'Увеличить документ',
    },
    directionsFilter: {
      all: 'Все',
      items: {
        protection: 'Защита и PSEA',
        education: 'Образование',
        family: 'Поддержка семей',
        community: 'Сообщество',
      },
    },
    geography: {
      eyebrow: 'География охвата',
      title: 'Интерактивная карта Согдийской области и присутствие в Таджикистане',
      subtitle: 'Головной офис в Худжанде, выездные приёмные в ключевых районах Согдийской области и образовательные программы в Хатлонской области.',
      mapTitle: 'Интерактивная карта районов Согдийской области и программ охвата',
      mapLegendHq: 'Головной офис (Худжанд)',
      mapLegendSughd: 'Районы Согдийской области',
      mapLegendKhatlon: 'Программы в Хатлоне (Куляб / Ховалинг)',
      selectedHubLabel: 'Выбранный район',
      hotlineLabel: 'Горячая линия пункта:',
      allDistrictsTitle: 'Офисы, приёмные и контактные пункты',
      beneficiariesUnit: 'бенефициаров',
      hoverHint: 'Наведите или нажмите на район на карте для просмотра охвата и программ',
    },
    a11y: {
      menuButton: 'Доступность',
      highContrastLabel: 'Версия для слабовидящих',
      highContrastDesc: 'Увеличенный шрифт и высокий контраст (WCAG 2.1 AA)',
      dataSaverLabel: 'Экономия трафика',
      dataSaverDesc: 'Отключение анимаций для слабого интернета',
      footerLabel: 'Доступность и трафик:',
    },
    partnerModal: {
      ctaBtn: 'Стать партнёром / Поддержать инициативу',
      title: 'Стать партнёром или поддержать инициативу',
      subtitle: 'Приглашаем международные донорские фонды, государственные структуры, бизнес и волонтёров к совместным программам в Таджикистане.',
      detailsHeading: 'Официальные реквизиты организации',
      copyBtn: 'Скопировать реквизиты',
      copiedBtn: 'Реквизиты скопированы',
      orgNameLabel: 'Организация',
      regLabel: 'Гос. регистрация',
      addressLabel: 'Юридический адрес',
      emailLabel: 'Официальный email и телефон',
      formHeading: 'Направить предложение о сотрудничестве',
      partnerTypeLabel: 'Формат участия',
      partnerTypes: [
        'Международный донор / Грантовое партнёрство',
        'Корпоративная социальная ответственность (CSR)',
        'Информационное / экспертное партнёрство',
        'Волонтёрство / Pro bono помощь',
      ],
      orgOrNameLabel: 'Имя и организация *',
      contactInfoLabel: 'Email или телефон для связи *',
      proposalLabel: 'Суть инициативы или предложения *',
      submitBtn: 'Отправить предложение',
      successMsg: 'Спасибо! Ваше партнёрское предложение зарегистрировано. Исполнительный директор свяжется с вами в ближайшее время.',
    },
  },
  tj: {
    brandName: 'Чашмаи Ҳаёт',
    nav: {
      about: 'Дар бораи мо',
      projects: 'Лоиҳаҳо',
      news: 'Ахбор',
      documents: 'Ҳуҷҷатҳо',
      contacts: 'Тамос',
      contactBtn: 'Тамос гирифтан',
    },
    hero: {
      kicker: 'Аз соли 1998 · Хуҷанд, Тоҷикистон · Бақайдгирӣ № 004-2075 «А»',
      title: 'Чашмаи Ҳаёт — ҳифзи ҳуқуқ, дастгирии занон ва ояндаи устувор',
      subtitle:
        'Ташкилоти ҷамъиятии «Чашмаи Ҳаёт» зиёда аз 28 сол аст, ки барои баланд бардоштани мақоми занон, муҳоҷирати бехатар, пешгирии хариду фурӯши одамон ва рушди ҷавонон дар Тоҷикистон фаъолият мебарад.',
      primaryCta: 'Лоиҳаҳои мо',
      secondaryCta: 'Ахбори охирин',
      imageCaption: 'Хуҷанд ва 18+ шаҳру ноҳия · Семинарҳои ҳуқуқӣ ва барномаҳои ҷамъиятӣ',
      kpis: [
        { value: '28 сол', label: 'Таҷрибаи корӣ', detail: 'Таъсис 19 майи соли 1998' },
        { value: '2 500+', label: 'Баҳрагирандагон', detail: 'Занон, оилаҳо ва ҷавонон' },
        { value: '60+', label: 'Лоиҳа ва барномаҳо', detail: 'Дар 18+ шаҳру ноҳияҳо' },
        { value: '20+', label: 'Шарикон ва донорҳо', detail: 'СММ, СБМ, САҲА, ИА, мақомот' },
      ],
    },
    about: {
      eyebrow: 'Дар бораи мо ва рисолат',
      title: 'Мо кистем ва барои чӣ фаъолият мекунем',
      lead: 'ТҶ «Чашмаи Ҳаёт» ташкилоти ҷамъиятии ғайридавлатӣ буда, занонро барои баланд бардоштани нақши онҳо дар ҳаёти иҷтимоӣ, иқтисодӣ ва сиёсии Тоҷикистон муттаҳид месозад.',
      paragraphs: [
        'Ташкилот 19 майи соли 1998 таъсис ёфта, дар Раёсати адлияи вилояти Суғд таҳти № 80 ба қайд гирифта шудааст (азнавбақайдгирӣ 30 октябри 2007, № 004-2075 «А»). Соли 2009 аз сертификатсияи Хазинаи Оғо Хон гузашт.',
        'Мо барномаҳоро дар асоси қарорҳои Конфронси умумиҷаҳонии Пекин оид ба вазъи занон таҳия намуда, ба гурӯҳҳои осебпазири аҳолӣ ёрии ройгони ҳуқуқӣ ва равонӣ мерасонем.',
      ],
      regBadge: 'Шаҳодатномаи бақайдгирии давлатӣ № 004-2075 «А» · Раёсати адлияи вилояти Суғд',
      directionsTitle: 'Самтҳои асосии фаъолият',
      directionsSubtitle: 'Шаш самти калидӣ, ки ба ҳаёти занон, оилаҳо, муҳоҷирон ва ҷавонон таъсири мусбат мерасонанд.',
      timelineTitle: 'Таърихи рушд (1998–2030)',
      teamTitle: 'Роҳбарият ва дастаи коршиносон',
      teamSubtitle: 'Муассисон, ҳуқуқшиносон, роҳбарони лоиҳаҳо, мутахассисони молия, соҳибкорӣ ва технология.',
    },
    projects: {
      eyebrow: 'Лоиҳаҳо ва барномаҳо',
      title: 'Ташаббусҳое, ки ҳаёти ҷомеаро тағйир медиҳанд',
      subtitle: 'Барномаҳои фаъол ва анҷомёфта бо дастгирии шарикони байналмилалӣ ва мақомоти давлатӣ.',
      filterAll: 'Ҳамаи барномаҳо',
      filterActive: 'Фаъол',
      filterCompleted: 'Анҷомёфта',
      statusActive: 'Лоиҳаи фаъол',
      statusCompleted: 'Анҷомёфта',
      detailsBtn: 'Муфассал дар бораи лоиҳа',
      goalsTitle: 'Мақсад ва вазифаҳо',
      resultsTitle: 'Натиҷаҳои калидӣ',
      donorLabel: 'Шарик / Донор',
      geographyLabel: 'Ҷуғрофия',
      periodLabel: 'Давра',
      accessTitle: 'Қабули довталабон: English Access Scholarship Program (2026–2028)',
      accessSubtitle: 'Бо дастгирии Сафорати ИМА дар Тоҷикистон · Кӯлоб ва Ховалинг',
      accessStudentRole: 'Барои хонандагони синфи 9',
      accessStudentDesc: 'Курсҳои ройгони дусолаи забони англисӣ, малакаҳои роҳбарӣ ва шиносоӣ бо фарҳанги ИМА барои хонандагони Кӯлоб ва Ховалинг.',
      accessStudentDocs: 'Ҳуҷҷатҳо: шаҳодатномаи таваллуд, расми 3×4, маълумотнома аз мактаб, 2 тавсиянома.',
      accessStudentDeadline: 'Муҳлати пешниҳод: то 2 ноябри соли 2026',
      accessTeacherRole: 'Ҷойи корӣ: Омӯзгори забони англисӣ',
      accessTeacherDesc: 'Омӯзгорони ботаҷрибаи забони англисӣ (собиқаи кор аз 3 сол) барои таълим дар барномаи Access дар Кӯлоб ва Ховалинг даъват мешаванд.',
      accessTeacherReqs: 'Талабот: маълумоти олӣ, донистани озоди забони англисӣ, усулҳои муосири таълим.',
      accessTeacherDeadline: 'Муҳлати пешниҳод: то 26 октябри соли 2026',
      accessHotline: 'Телефонҳо барои маълумот: +992 92 117 99 91 · +992 92 835 55 22 · +992 90 780 90 45',
    },
    news: {
      eyebrow: 'Навори ахбор',
      title: 'Рӯйдодҳо, гузоришҳо ва эълонҳо',
      subtitle: 'Хабарҳои навтарини ташкилот, ки аз ҷониби кормандон дар вақти воқеӣ нашр мешаванд.',
      searchPlaceholder: 'Ҷустуҷӯи ахбор...',
      allCategories: 'Ҳамаи бахшҳо',
      readMore: 'Муфассал хондан',
      emptyState: 'Аз рӯи дархости шумо хабаре ёфт нашуд.',
      categories: {
        projects: 'Лоиҳаҳо',
        women_rights: 'Ҳуқуқи занон',
        migration: 'Муҳоҷират',
        education: 'Маориф',
        events: 'Чорабиниҳо',
      },
    },
    documents: {
      eyebrow: 'Шаффофият ва сиёсатҳо',
      title: 'Сиёсатҳо, ҳисоботдиҳӣ ва ҳуҷҷатҳои оинномавӣ',
      subtitle: 'Сиёсатҳои институтсионалии мутобиқ ба меъёрҳои байналмилалии донорҳо ва нашрияҳои методии мо.',
      viewDoc: 'Кушодани ҳуҷҷат',
      printDoc: 'Чоп / Захираи PDF',
      publicationsTitle: 'Нашрияҳои методӣ ва дастурҳои ҳуқуқӣ (2000–2014)',
      publicationsSubtitle: 'Дастурҳои амалӣ, ки аз ҷониби коршиносони ТҶ «Чашмаи Ҳаёт» таҳия шудаанд.',
    },
    partners: {
      eyebrow: 'Шарикон ва шабакаҳо',
      title: 'Донорҳо, созмонҳои байналмилалӣ ва шарикии давлатӣ',
      subtitle: 'Ҳамкории устувор бо агентиҳои СММ, бунёдҳои байналмилалӣ ва сохторҳои давлатии Ҷумҳурии Тоҷикистон.',
      networksTitle: 'Узвият дар ассотсиатсияҳо ва шабакаҳо',
      stateTitle: 'Нақшаи шашҷонибаи чорабиниҳои мувофиқашуда (2023–2025) ва Стратегияи 2026–2030',
      stateSubtitle: 'Пешгирии хариду фурӯши одамон, зӯроварии хонаводагӣ ва мусоидат ба муҳоҷирати бехатар дар вилояти Суғд.',
      statePlanBadge: 'Нақшаи стратегии рушд барои солҳои 2026–2030 тасдиқ шуд',
    },
    faq: {
      eyebrow: 'Саволҳои маъмул',
      title: 'Кӯмак, грантҳо ва волонтёрӣ',
      urgentTitle: 'Оё ба шумо ҳоло кӯмаки ройгон лозим аст?',
      urgentDesc: 'Ҳуқуқшиносон ва равоншиносони мо омодаанд оид ба ҳуқуқи занон, хушунати хонаводагӣ ва муҳоҷирати бехатар машварати махфӣ диҳанд.',
    },
    contacts: {
      eyebrow: 'Тамос ва робитаи мутақобила',
      title: 'Бо мо тамос гиред ё муроҷиат фиристед',
      subtitle: 'Қабули шаҳрвандон, пешниҳодҳои шарикӣ, сабти волонтёрон ва канали махфии шикоятҳои баҳрагирандагон.',
      addressLabel: 'Дафтари корӣ дар Хуҷанд',
      addressValue: 'ш. Хуҷанд, кӯч. Фирдавсӣ, 120/218, вилояти Суғд, Тоҷикистан',
      phoneLabel: 'Телефонҳо ва хати доимӣ',
      emailLabel: 'Почтаи электронӣ',
      hoursLabel: 'Соатҳои корӣ',
      hoursValue: 'Дш–Ҷм: 9:00–16:00 · Шб: 9:00–13:00',
      statusTitle: 'Мақоми расмии ТҶ',
      statusText: 'Ташкилоти ҷамъиятии «Чашмаи ҳаёт»-и вилояти Суғд. Аз соли 1998 дар асоси Шаҳодатномаи № 004-2075 «А»-и Вазорати адлияи ҶТ фаъолият мекунад.',
      formTitle: 'Шакли муроҷиат ва алоқа',
      formSubtitle: 'Мо дар давоми 1–2 рӯзи корӣ ҷавоб медиҳем.',
      modeContact: 'Муроҷиат / Савол',
      modeVolunteer: 'Волонтёр шудан',
      modeAnonymous: 'Шикояти беном (PSEA)',
      anonymousNote: 'Реҷаи беном фаъол аст: ном, телефон ва email-и шумо талаб карда намешаванд. Паём мустақиман ба комиссияи ахлоқ ва ҳифзи баҳрагирандагон мерасад.',
      nameLabel: 'Номи шумо',
      phoneInputLabel: 'Телефон',
      emailInputLabel: 'Email',
      topicLabel: 'Мавзӯи муроҷиат',
      topics: [
        'Машварати ройгони ҳуқуқӣ',
        'Масъалаҳои муҳоҷирати бехатар',
        'Волонтёрӣ ва таҷрибаомӯзӣ',
        'Шарикӣ ва грантҳо',
        'Барномаи English Access',
        'Фикру мулоҳиза ё шикоят',
      ],
      messageLabel: 'Паём',
      submitBtn: 'Фиристодани паём',
      submittingBtn: 'Фиристода истодааст...',
      successMsg: 'Ташаккур! Муроҷиати шумо бомуваффақият қабул карда шуд.',
      consentNote: 'Бо пахши тугма шумо ба Сиёсати махфияти ташкилот розигӣ медиҳед.',
      signInPrompt: 'Барои нигоҳ доштани таърихи муроҷиатҳо тавассути Google ворид шавед',
      signedInAs: 'Шумо ворид шудед ҳамчун',
    },
    footer: {
      tagline: 'Ташкилоти ҷамъиятӣ, ки аз соли 1998 барои ҳуқуқҳои баробар, шаъну шараф ва ҷомеаи одилона дар Тоҷикистон фаъолият мекунад.',
      navTitle: 'Навигатсия',
      directionsTitle: 'Самтҳо',
      legalTitle: 'Маълумоти ҳуқуқӣ',
      privacy: 'Сиёсати махфият',
      terms: 'Шартномаи истифодабарӣ',
      copyright: '© 1998–2026 ТҶ «Чашмаи Ҳаёт». Ҳамаи ҳуқуқҳо ҳифз шудаанд.',
      editorBtn: 'Панели муҳаррир',
    },
    assistant: {
      buttonLabel: 'Ёвари ҳуқуқӣ',
      title: 'Ёвари иттилоотии «Чашмаи Ҳаёт»',
      subtitle: 'Маслиҳати фаврӣ оид ба кӯмаки ҳуқуқӣ, муҳоҷират ва барномаҳо бо 3 забон',
      placeholder: 'Саволи худро бо забони тоҷикӣ, русӣ ё англисӣ нависед...',
      send: 'Фиристодан',
      sourcesLabel: 'Гузаришҳои фаврӣ:',
      suggestions: [
        'Барои кӯмаки ройгони ҳуқуқӣ ба куҷо муроҷиат кунам?',
        'Ёддошт барои муҳоҷирати бехатар',
        'Тамос ва хати доимии дафтари Хуҷанд',
      ],
      greeting: 'Ассалому алайкум! Ман ёвари иттилоотии ТҶ «Чашмаи Ҳаёт» ҳастам. Дарҳол бо забонҳои тоҷикӣ, русӣ ва англисӣ дар бораи кӯмаки ройгони ҳуқуқӣ, муҳоҷирати бехатар, шикояти махфии PSEA ва барномаи English Access маълумот медиҳам.',
    },
    admin: {
      title: 'Панели муҳаррири ахбор ва муроҷиатҳо',
      subtitle: 'Идоракунии осони хабарҳои сомона бе барномасозӣ',
      close: 'Пӯшидан',
      googleSignIn: 'Воридшавӣ тавассути Google (Firebase Auth)',
      googleSignOut: 'Баромадан',
      passcodeTab: 'Рамзи даста',
      googleTab: 'Ҳисоби Google (Админ)',
      setupTitle: 'Танзими аввалияи рамзи даста',
      setupDesc: 'Рамзи умумии муҳарриронро (аз 6 аломат) муайян кунед. Кормандон танҳо бо ҳамин рамз бе ҳисоби Google ворид шуда, хабарҳоро ба абри Firestore нашр мекунанд.',
      passcodeLabel: 'Рамзи даста (аз 6 аломат)',
      loginBtn: 'Ворид шудан ба панел',
      setupBtn: 'Захираи рамз ва вуруд',
      addNewsBtn: 'Иловаи хабар',
      editNewsTitle: 'Таҳрири хабар',
      newNewsTitle: 'Хабари нав',
      autoTranslateBtn: 'Нусхабардории RU → TJ / EN',
      translating: 'Нусхабардорӣ...',
      saveBtn: 'Нашри хабар',
      cancelBtn: 'Бекор кардан',
      exportJson: 'Экспорти JSON',
      importJson: 'Импорти JSON',
      seedCloudBtn: 'Боргузории хабарҳои аввала ба абр',
      tabNews: 'Ахбор',
      tabFeedback: 'Муроҷиат ва шикоятҳо',
      tabPartners: 'Шарикон',
      tabTeam: 'Даста / Кормандон',
      tabMetrics: 'Нишондиҳандаҳо ва графикҳо',
      tabCertificates: 'Сертификатҳо',
      tabSettings: 'ПСЭН, тамос ва матнҳо',
      roleEditorLabel: 'Муҳаррир',
      roleEditorDesc: 'Реҷаи сода: нашри ахбор ва дидани муроҷиатҳо',
      roleAdminLabel: 'Маъмур (Админ)',
      roleAdminDesc: 'Идоракунии пурра: омор, графикҳо, сертификатҳо, даста, тамос ва ПСЭН',
      modeCloud: 'Ҳамоҳангсозӣ бо абри Firestore фаъол аст',
      modeDemo: 'Реҷаи маҳаллӣ (localStorage) — барои абр вуруди номаълумро дар Firebase фаъол созед',
      copyRuBtn: 'Пур кардани майдонҳои холии TJ / EN аз RU',
      localModeHint: 'Рамзи дастаро ворид намоед — пайвастшавӣ ба абри Firebase Firestore худкор ва бе ҳисоби Google иҷро мешавад.',
    },
    transparency: {
      eyebrow: 'Шаффофияти молиявӣ',
      title: 'Тақсимоти маблағҳо ва ҳисоботҳои солона (2023–2026)',
      subtitle: 'Ҳисоботдиҳӣ дар назди шаҳрвандон ва донорҳои байналмилалӣ: ҳар як маблағ барои натиҷаи воқеии иҷтимоӣ равона мегардад.',
      allocationTitle: 'Сохтори тақсимоти буҷети ташкилот',
      allocationNote: 'Сохтори ҷамъбастии хароҷот дар солҳои 2023–2026 (мутобиқи ҳисоботҳои молиявӣ ба донорҳо).',
      chartsEyebrow: 'Таҳлили интерактивии фарогирӣ',
      chartsTitle: 'Динамикаи кӯмак, самтҳо ва ҷуғрофияи ноҳияҳо',
      chartsSubtitle: 'Барои дидани омори муфассал ба ҳар як сол, бахши диаграмма ё ноҳия пахш кунед.',
      chartYearlyTitle: 'Фарогирии баҳрагирандагон аз рӯи солҳо',
      chartYearlySubtitle: 'Шумораи солонаи гирандагони кӯмаки ҳуқуқӣ, равонӣ ва таълимӣ',
      chartCategoriesTitle: 'Тақсимот аз рӯи самтҳои кӯмак',
      chartCategoriesSubtitle: 'Ҳиссаи муроҷиатҳо ва иштирокчиён дар барномаҳои калидӣ',
      chartDistrictsTitle: 'Ҷуғрофияи кӯмак дар ноҳияҳои мақсаднок',
      chartDistrictsSubtitle: 'Тақсимоти дастгирӣ дар ноҳияҳои вилоятҳои Суғд ва Хатлон',
      chartPeopleUnit: 'нафар',
      reportsTitle: 'Ҳисоботҳои солона ва хулосаҳои аудиторӣ',
      reportsSubtitle: 'Соли ҳисоботиро интихоб намоед ё нусхаи матниро зеркашӣ кунед.',
      viewReportBtn: 'Кушодани ҳисобот',
      downloadReportBtn: 'Зеркашии ҳисобот (.txt)',
      beneficiariesLabel: 'Баҳрагирандагон',
      programsLabel: 'Барномаҳои фаъол',
    },
    whistleblowing: {
      eyebrow: 'Меъёри ҳифз ва масъулиятшиносӣ (ПСЭН / PSEA · Баҳои СБМ 7/8)',
      title: 'Паём дар бораи истисмори шаҳвонӣ, озор ё вайронкунии ҳуқуқ',
      subtitle: 'Ҳифзи кормандон ва одамоне, ки бо ТҶ «Чашмаи ҳаёт» ҳамкорӣ мекунанд, бо рисолати ташкилот робитаи мустақим дорад. Мо нисбат ба озор ва истисмори шаҳвонӣ сиёсати таҳаммулнопазирии пурра дорем.',
      ctaButton: 'Пур кардани шакли интерактивии ПСЭН',
      leafletBtn: 'Кушодан / чопи варақаи иттилоотии ПСЭН',
      guarantee1: 'Шумо уҳдадор нестед ном ва почтаи худро нишон диҳед (100% беном)',
      guarantee2: 'Равонасозии мустақим ба кормандони масъул: Ҳомидова Манзура, Бобоева Рафоат',
      guarantee3: 'Қуттии шикоятҳо: ш. Хуҷанд, кӯч. Фирдавсӣ 120, ошёнаи 2 · chashmaihayottj@gmail.com',
      modalTitle: 'Шакли муроҷиати махфӣ оид ба ПСЭН (PSEA)',
      modalSubtitle: 'Паёми шуморо корманди масъул мегирад, ки уҳдадор аст махфият ва сирри маълумотро пурра ҳифз намояд.',
      zeroToleranceNotice: 'Агар шумо қурбонӣ ё шоҳиди озори шаҳвонӣ ё истисмори шаҳвонӣ аз ҷониби корманди ТҶ «Чашмаи ҳаёт» шуда бошед, ба таври махфӣ хабар диҳед. Почтаи махсус: chashmaihayottj@gmail.com · +992 92 825 32 66.',
      roleLabel: 'Шумо шикоятро ҳамчун кӣ пешниҳод мекунед:',
      roleVictim: 'Ҷабрдида',
      roleWitness: 'Шоҳид',
      officersNotice: 'Кормандони масъул: Ҳомидова Манзура, Бобоева Рафоат · Қуттии шикоятҳо: ш. Хуҷанд, кӯч. Фирдавсӣ 120, ошёнаи 2.',
      categoryLabel: 'Навъи муроҷиат',
      categories: [
        'Озор ё истисмори шаҳвонӣ (ПСЭН)',
        'Шикоят аз сифати хизматрасонӣ ё кӯмак',
        'Хатари хариду фурӯши одамон / зӯроварӣ',
        'Вайронкунии молиявӣ ё бархӯрди манфиатҳо',
        'Ташаккур ё пешниҳод оид ба беҳтаркунии кор',
      ],
      anonymousToggle: 'Фиристодани пурра беном (ном ва тамос ҳатмӣ нест)',
      optionalContact: 'Email ё телефон барои тамос (агар бароятон роҳат бошад)',
      submitBtn: 'Фиристодан ба корманди масъул',
      successTitle: 'Муроҷиат бехатар ба қайд гирифта шуд',
      successBody: 'Паёми шумо бо риояи пурраи махфият ба корманди масъули ТҶ «Чашмаи Ҳаёт» фиристода шуд. Хати доимӣ: +992 92 825 32 66 · chashmaihayottj@gmail.com.',
    },
    pseaVerification: {
      eyebrow: 'Арзёбии мустақили СММ / СБМ (Annex X)',
      title: 'Арзёбии иқтидори ташкилот оид ба ПСЭН (28 июли 2025)',
      subtitle: 'Созмони байналмилалии муҳоҷират (СБМ / IOM) мутобиқати сиёсатҳо ва механизмҳои ҳифзи ТҶ «Чашмаи Ҳаёт»-ро санҷида тасдиқ намуд.',
      scoreBadge: '7 аз 8 хол · Иқтидори баланд',
      assessedBy: 'Тасдиқкунанда: Наргис Бобоева, Мутахассиси ПСЭН (СБМ дар Тоҷикистон) · 28.07.2025',
      openPdfBtn: 'Кушодани ҳуҷҷати аслии СБМ (PDF)',
    },
    certificates: {
      eyebrow: 'Эътирофи расмӣ ва сертификатсия',
      title: 'Бойгонии шаҳодатномаҳо ва сипосномаҳо',
      subtitle: 'Ҳуҷҷатҳои аслии эътимоди ҷамъиятӣ ва шарикии бисёрсола бо Шабакаи рушди Оғохон (AKDN), СБМ ва ҷомеаи шаҳрвандӣ.',
      inspectBtn: 'Дидани ҳуҷҷат',
    },
    directionsFilter: {
      all: 'Ҳама',
      items: {
        protection: 'Ҳифз ва PSEA',
        education: 'Маориф',
        family: 'Дастгирии оилаҳо',
        community: 'Ҷомеа',
      },
    },
    geography: {
      eyebrow: 'Ҷуғрофияи фаъолият',
      title: 'Харитаи интерактивии вилояти Суғд ва фаъолият дар Тоҷикистон',
      subtitle: 'Дафтари марказӣ дар Хуҷанд, қабулгоҳҳои сайёр дар ноҳияҳои Суғд ва барномаҳои маорифӣ дар вилояти Хатлон.',
      mapTitle: 'Харитаи интерактивии ноҳияҳои вилояти Суғд ва барномаҳо',
      mapLegendHq: 'Дафтари марказӣ (Хуҷанд)',
      mapLegendSughd: 'Ноҳияҳои вилояти Суғд',
      mapLegendKhatlon: 'Барномаҳо дар Хатлон (Кӯлоб / Ховалинг)',
      selectedHubLabel: 'Минтақаи интихобшуда',
      hotlineLabel: 'Хати доимии нуқта:',
      allDistrictsTitle: 'Дафтарҳо, қабулгоҳҳо ва нуқтаҳои алоқа',
      beneficiariesUnit: 'баҳрагиранда',
      hoverHint: 'Барои дидани фарогирӣ ва барномаҳо ба ноҳия пахш кунед',
    },
    a11y: {
      menuButton: 'Дастрасӣ',
      highContrastLabel: 'Барои сустбинон',
      highContrastDesc: 'Ҳарфи калон ва контрасти баланд (WCAG 2.1 AA)',
      dataSaverLabel: 'Сарфаи трафик',
      dataSaverDesc: 'Хомӯш кардани аниматсия барои интернети суст',
      footerLabel: 'Дастрасӣ ва трафик:',
    },
    partnerModal: {
      ctaBtn: 'Шарик шудан / Дастгирии ташаббус',
      title: 'Шарик шудан ё дастгирии ташаббус',
      subtitle: 'Мо бунёдҳои байналмилалӣ, ниҳодҳои давлатӣ, соҳибкорон ва волонтёронро ба ҳамкории муштарак даъват мекунем.',
      detailsHeading: 'Реквизитҳои расмии ташкилот',
      copyBtn: 'Нусхабардории реквизитҳо',
      copiedBtn: 'Реквизитҳо нусха шуданд',
      orgNameLabel: 'Ташкилот',
      regLabel: 'Бақайдгирии давлатӣ',
      addressLabel: 'Суроғаи ҳуқуқӣ',
      emailLabel: 'Email ва телефони расмӣ',
      formHeading: 'Пешниҳоди ҳамкорӣ фиристед',
      partnerTypeLabel: 'Шакли иштирок',
      partnerTypes: [
        'Донори байналмилалӣ / Шарикии грантӣ',
        'Масъулияти иҷтимоии корпоративӣ (CSR)',
        'Шарикии иттилоотӣ ва коршиносӣ',
        'Волонтёрӣ / Кӯмаки Pro bono',
      ],
      orgOrNameLabel: 'Ном ва ташкилот *',
      contactInfoLabel: 'Email ё телефон барои тамос *',
      proposalLabel: 'Мазмуни ташаббус ё пешниҳод *',
      submitBtn: 'Фиристодани пешниҳод',
      successMsg: 'Ташаккур! Пешниҳоди шарикии шумо сабт гардид. Директори иҷроия ба наздикӣ бо шумо тамос мегирад.',
    },
  },
  en: {
    brandName: 'Chashmai Hayot',
    nav: {
      about: 'About',
      projects: 'Projects',
      news: 'News',
      documents: 'Documents',
      contacts: 'Contacts',
      contactBtn: 'Contact Us',
    },
    hero: {
      kicker: 'Since 1998 · Khujand, Tajikistan · Reg. No. 004-2075 "A"',
      title: 'Spring of Life — protecting rights, empowering women, building a fair future',
      subtitle:
        'Public Organization "Chashmai Hayot" has united citizens and international partners for over 28 years to advance women’s rights, safe migration, counter-trafficking, and youth leadership across Tajikistan.',
      primaryCta: 'Our Projects',
      secondaryCta: 'Latest News',
      imageCaption: 'Khujand & 18+ cities and districts · Legal clinics and community programs',
      kpis: [
        { value: '28 yrs', label: 'Continuous Impact', detail: 'Founded May 19, 1998' },
        { value: '2,500+', label: 'Beneficiaries Reached', detail: 'Women, families & youth' },
        { value: '60+', label: 'Projects Delivered', detail: 'Across 18+ cities & districts' },
        { value: '20+', label: 'Global & State Partners', detail: 'UN, IOM, OSCE, EU, Gov.' },
      ],
    },
    about: {
      eyebrow: 'About & Mission',
      title: 'Who we are and why we serve since 1998',
      lead: 'PO "Chashmai Hayot" is a non-governmental public organization uniting women to strengthen their social, economic, and civic leadership in Tajikistan.',
      paragraphs: [
        'Established on May 19, 1998 and registered with the Justice Department of Sughd Region under No. 80 (re-registered on October 30, 2007 under No. 004-2075 "A"). Certified by the Aga Khan Foundation in 2009.',
        'Guided by the Beijing Platform for Action, national legislation, and international human rights standards, our team provides free legal and psychological assistance to vulnerable communities.',
      ],
      regBadge: 'State Registration Certificate No. 004-2075 "A" · Sughd Region Justice Department',
      directionsTitle: 'Core Areas of Work',
      directionsSubtitle: 'Six interconnected pillars advancing women’s rights, family resilience, safe migration, and youth opportunity.',
      timelineTitle: 'Institutional Milestones (1998–2030)',
      teamTitle: 'Leadership & Expert Team',
      teamSubtitle: 'Founders, legal scholars, program directors, finance specialists, enterprise mentors, and technologists.',
    },
    projects: {
      eyebrow: 'Projects & Programs',
      title: 'Initiatives creating lasting community change',
      subtitle: 'Active and completed programs delivered with international donors and national partners.',
      filterAll: 'All Programs',
      filterActive: 'Active',
      filterCompleted: 'Completed',
      statusActive: 'Active Program',
      statusCompleted: 'Completed',
      detailsBtn: 'Program Details',
      goalsTitle: 'Objectives',
      resultsTitle: 'Key Outcomes',
      donorLabel: 'Partner / Donor',
      geographyLabel: 'Geography',
      periodLabel: 'Period',
      accessTitle: 'Open Call: English Access Scholarship Program (2026–2028)',
      accessSubtitle: 'Supported by the U.S. Embassy in Tajikistan · Kulob & Khovaling',
      accessStudentRole: 'For 9th Grade Students',
      accessStudentDesc: 'Free two-year English language courses, civic leadership workshops, and U.S. cultural exchange for 9th-grade students in Kulob and Khovaling.',
      accessStudentDocs: 'Required documents: birth certificate, 3×4 photo, school confirmation, 2 recommendation letters.',
      accessStudentDeadline: 'Application deadline: November 2, 2026',
      accessTeacherRole: 'Vacancy: English Language Instructor',
      accessTeacherDesc: 'Inviting experienced English instructors (3+ years teaching experience) to join the Access Program in Kulob and Khovaling.',
      accessTeacherReqs: 'Requirements: university degree, fluent English, modern communicative teaching methodology.',
      accessTeacherDeadline: 'Application deadline: October 26, 2026',
      accessHotline: 'Inquiries: +992 92 117 99 91 · +992 92 835 55 22 · +992 90 780 90 45',
    },
    news: {
      eyebrow: 'Newsroom',
      title: 'Field Updates, Reports & Announcements',
      subtitle: 'Real-time updates published directly by our program coordinators.',
      searchPlaceholder: 'Search news...',
      allCategories: 'All Categories',
      readMore: 'Read full story',
      emptyState: 'No news articles match your current filter.',
      categories: {
        projects: 'Projects',
        women_rights: "Women's Rights",
        migration: 'Safe Migration',
        education: 'Education',
        events: 'Events',
      },
    },
    documents: {
      eyebrow: 'Governance & Compliance',
      title: 'Policies, Reporting & Statutory Documents',
      subtitle: 'Donor-ready safeguarding, gender equality, and financial transparency policies alongside published handbooks.',
      viewDoc: 'View Document',
      printDoc: 'Print / Save PDF',
      publicationsTitle: 'Publications & Legal Handbooks (2000–2014)',
      publicationsSubtitle: 'Practical manuals and legal guides authored by PO Chashmai Hayot.',
    },
    partners: {
      eyebrow: 'Partners & Coalitions',
      title: 'International Donors & State Collaboration',
      subtitle: 'Longstanding partnerships with UN agencies, international foundations, media outlets, and Tajik state institutions.',
      networksTitle: 'Coalitions & Networks',
      stateTitle: 'Six-Party Joint Action Plan (2023–2025) & Strategy 2026–2030',
      stateSubtitle: 'Coordinated prevention of human trafficking, domestic violence, and unsafe labor migration in Sughd Region.',
      statePlanBadge: '2026–2030 Strategic Development Plan Approved',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Legal Aid, Grants & Volunteering',
      urgentTitle: 'Need confidential support right now?',
      urgentDesc: 'Our legal counsel and psychologists provide free, confidential assistance on women’s rights, domestic violence, and safe migration.',
    },
    contacts: {
      eyebrow: 'Contacts & Feedback',
      title: 'Reach Our Team or Submit Feedback',
      subtitle: 'Public inquiries, partnership proposals, volunteer applications, and a confidential beneficiary complaint channel.',
      addressLabel: 'Khujand Office',
      addressValue: '120/218 Firdousi St., Khujand, Sughd Region, Tajikistan',
      phoneLabel: 'Phone & Hotlines',
      emailLabel: 'Email',
      hoursLabel: 'Working Hours',
      hoursValue: 'Mon–Fri: 9:00–16:00 · Sat: 9:00–13:00',
      statusTitle: 'Official NGO Registration',
      statusText: 'PO "Chashmai Hayot" of Sughd Region operates since 1998 under State Registration Certificate No. 004-2075 "A" issued by the Ministry of Justice of Tajikistan.',
      formTitle: 'Contact & Beneficiary Feedback Form',
      formSubtitle: 'We respond within 1–2 business days.',
      modeContact: 'General Inquiry',
      modeVolunteer: 'Volunteer',
      modeAnonymous: 'Anonymous Report (PSEA)',
      anonymousNote: 'Anonymous mode enabled: your name, phone, and email are optional and not stored. Reports go directly to our safeguarding & ethics review desk.',
      nameLabel: 'Your Name',
      phoneInputLabel: 'Phone',
      emailInputLabel: 'Email',
      topicLabel: 'Topic',
      topics: [
        'Free Legal Consultation',
        'Safe Migration Guidance',
        'Volunteering & Internships',
        'Grants & Partnerships',
        'English Access Program',
        'Beneficiary Feedback or Complaint',
      ],
      messageLabel: 'Message',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      successMsg: 'Thank you! Your submission has been received and logged.',
      consentNote: 'By submitting, you agree to our Privacy Policy.',
      signInPrompt: 'Sign in with Google to save inquiry status in your profile',
      signedInAs: 'Signed in as',
    },
    footer: {
      tagline: 'A non-governmental organization working for equal rights, human dignity, and a fair society in Tajikistan since 1998.',
      navTitle: 'Navigation',
      directionsTitle: 'Programs',
      legalTitle: 'Legal & Governance',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      copyright: '© 1998–2026 PO "Chashmai Hayot". All rights reserved.',
      editorBtn: 'Editor Panel',
    },
    assistant: {
      buttonLabel: 'Legal Assistant',
      title: 'Chashmai Hayot Information Assistant',
      subtitle: 'Instant step-by-step guidance on NGO services, women’s rights, and migration in 3 languages',
      placeholder: 'Ask in Tajik, Russian, or English...',
      send: 'Send',
      sourcesLabel: 'Quick actions:',
      suggestions: [
        'Where can I get free legal aid?',
        'Safe labor migration checklist',
        'Khujand hotline and office contacts',
      ],
      greeting: 'Assalomu alaykum! I am the PO "Chashmai Hayot" Information Assistant. I respond immediately in English, Russian, and Tajik—ask for step-by-step help with free legal clinics, safe migration checklists, confidential PSEA reporting, or English Access.',
    },
    admin: {
      title: 'Newsroom & Feedback Editor Panel',
      subtitle: 'No-code publishing and inquiry management for NGO staff',
      close: 'Close',
      googleSignIn: 'Sign in with Google (Firebase Auth)',
      googleSignOut: 'Sign Out',
      passcodeTab: 'Team Passcode',
      googleTab: 'Google Account (Admin)',
      setupTitle: 'Initialize Shared Team Passcode',
      setupDesc: 'Set a shared editorial team passcode (6+ characters). Staff can sign in with this passcode alone—no Google account needed—with full Firebase Firestore cloud sync.',
      passcodeLabel: 'Team Passcode (6+ chars)',
      loginBtn: 'Enter Editor Panel',
      setupBtn: 'Save Team Passcode & Enter',
      addNewsBtn: 'Add News Story',
      editNewsTitle: 'Edit News Story',
      newNewsTitle: 'Publish New Story',
      autoTranslateBtn: 'Copy RU → TJ / EN',
      translating: 'Copying...',
      saveBtn: 'Publish Story',
      cancelBtn: 'Cancel',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      seedCloudBtn: 'Sync Starter Stories to Cloud',
      tabNews: 'News Stories',
      tabFeedback: 'Inquiries & Reports',
      tabPartners: 'Partners',
      tabTeam: 'Team & Staff',
      tabMetrics: 'Metrics & Charts',
      tabCertificates: 'Certificates',
      tabSettings: 'PSEA, Contacts & Copy',
      roleEditorLabel: 'Editor',
      roleEditorDesc: 'Focused workspace: publish news stories and review inquiries',
      roleAdminLabel: 'Administrator',
      roleAdminDesc: 'Full control: KPIs, charts, certificates, team, contacts & PSEA settings',
      modeCloud: 'Firestore cloud synchronization active',
      modeDemo: 'Local mode (localStorage) — enable Anonymous Auth in Firebase Console for cloud sync',
      copyRuBtn: 'Fill empty TJ / EN fields from RU',
      localModeHint: 'Enter your shared team passcode to unlock Firebase Firestore cloud publishing automatically without a Google account.',
    },
    transparency: {
      eyebrow: 'Financial Transparency',
      title: 'Fund Allocation & Annual Reports (2023–2026)',
      subtitle: 'Accountable to communities and international donors: maximizing direct program impact across every grant.',
      allocationTitle: 'Annual Budget Allocation Breakdown',
      allocationNote: 'Consolidated expenditure ratios across 2023–2026 grant portfolios and donor audits.',
      chartsEyebrow: 'Interactive Impact Analytics',
      chartsTitle: 'Annual Reach, Aid Categories & District Geography',
      chartsSubtitle: 'Tap or hover any year, donut segment, or target district to explore verified outreach statistics.',
      chartYearlyTitle: 'Beneficiaries Reached by Year',
      chartYearlySubtitle: 'Annual individuals supported via legal, psychological, and education programs',
      chartCategoriesTitle: 'Distribution by Support Direction',
      chartCategoriesSubtitle: 'Share of consultations and participants across core programs',
      chartDistrictsTitle: 'Target District Coverage',
      chartDistrictsSubtitle: 'Direct and mobile outreach across Sughd and Khatlon districts',
      chartPeopleUnit: 'people',
      reportsTitle: 'Annual Reports & Audit Summaries',
      reportsSubtitle: 'Select any reporting year to inspect verified indicators or download a summary file.',
      viewReportBtn: 'Inspect Report',
      downloadReportBtn: 'Download Summary (.txt)',
      beneficiariesLabel: 'Beneficiaries',
      programsLabel: 'Active Programs',
    },
    whistleblowing: {
      eyebrow: 'Safeguarding & Accountability (PSEA · IOM Score 7/8)',
      title: 'Confidential Sexual Exploitation, Abuse & Harassment Reporting',
      subtitle: 'Protecting staff and everyone who interacts with PO "Chashmai Hayot" is central to our mission. We enforce zero tolerance toward sexual harassment, exploitation, or abuse under our Code of Conduct and HR Policy.',
      ctaButton: 'Open Interactive PSEA Report Form',
      leafletBtn: 'View / Print Official PSEA Leaflet',
      guarantee1: 'You are never required to share your name or email (100% anonymous option)',
      guarantee2: 'Handled confidentially by designated officers: Manzura Khomidova, Rafoat Boboeva',
      guarantee3: 'Complaint box: 120 Firdousi St., 2nd floor, Khujand · chashmaihayottj@gmail.com',
      modalTitle: 'Confidential PSEA Report Form',
      modalSubtitle: 'Reports are routed strictly to our designated PSEA Safeguarding Officers obligated to protect confidentiality.',
      zeroToleranceNotice: 'If you have experienced or witnessed sexual harassment, exploitation, or abuse involving PO Chashmai Hayot staff or events, please report confidentially via this form, email chashmaihayottj@gmail.com, or call +992 92 825 32 66.',
      roleLabel: 'You are submitting this report as:',
      roleVictim: 'Affected person / Victim',
      roleWitness: 'Witness',
      officersNotice: 'Designated Officers: Manzura Khomidova, Rafoat Boboeva · Physical lockbox: 120 Firdousi St., 2nd floor, Khujand (accessible strictly to designated officer).',
      categoryLabel: 'Report Category',
      categories: [
        'PSEA Violation (Sexual Exploitation / Harassment)',
        'Program Aid Quality or Service Complaint',
        'Trafficking / Exploitation / Domestic Abuse Threat',
        'Financial Misconduct or Conflict of Interest',
        'Service Feedback or Suggestion',
      ],
      anonymousToggle: 'Submit completely anonymously (no name or email required)',
      optionalContact: 'Optional follow-up email or phone (only if comfortable sharing)',
      submitBtn: 'Submit Confidential Report',
      successTitle: 'Report Logged Confidentially',
      successBody: 'Your report has been securely transmitted to PO Chashmai Hayot’s designated Safeguarding Officer. Hotline: +992 92 825 32 66 · chashmaihayottj@gmail.com.',
    },
    pseaVerification: {
      eyebrow: 'UN / IOM Independent Verification (Annex X)',
      title: 'IOM Partner PSEA Capacity Assessment (July 28, 2025)',
      subtitle: 'The International Organization for Migration (IOM) independently audited PO Chashmai Hayot’s institutional policies, staff training, and survivor safeguarding procedures.',
      scoreBadge: '7 out of 8 · High Capacity',
      assessedBy: 'Assessed by: Nargis Babaeva, PSEA Specialist (IOM Tajikistan) · 28 July 2025',
      openPdfBtn: 'Open Original IOM Assessment (PDF)',
    },
    certificates: {
      eyebrow: 'Institutional Recognition & Accreditation',
      title: 'Official Certificates & Letters of Appreciation',
      subtitle: 'Verified historical documentation of public certification and partnership with AKDN, IOM Tajikistan, and international civil society networks.',
      inspectBtn: 'Inspect Document',
    },
    directionsFilter: {
      all: 'All',
      items: {
        protection: 'Protection & PSEA',
        education: 'Education',
        family: 'Family Support',
        community: 'Community',
      },
    },
    geography: {
      eyebrow: 'Geographic Reach',
      title: 'Interactive Sughd Region Map & Outreach Across Tajikistan',
      subtitle: 'Headquartered in Khujand with mobile legal clinics across Sughd districts and youth scholarship programs in Khatlon.',
      mapTitle: 'Interactive Sughd Region Districts & Program Coverage Map',
      mapLegendHq: 'Headquarters (Khujand)',
      mapLegendSughd: 'Sughd Outreach Districts',
      mapLegendKhatlon: 'Khatlon Programs (Kulob / Khovaling)',
      selectedHubLabel: 'Selected Location',
      hotlineLabel: 'Desk Hotline:',
      allDistrictsTitle: 'Field Offices, Reception Desks & Hotlines',
      beneficiariesUnit: 'beneficiaries',
      hoverHint: 'Hover or click any district on the map to view live beneficiary reach and programs',
    },
    a11y: {
      menuButton: 'Accessibility',
      highContrastLabel: 'Vision Accessibility',
      highContrastDesc: 'Larger font & high contrast (WCAG 2.1 AA)',
      dataSaverLabel: 'Data Saver Mode',
      dataSaverDesc: 'Disable animations for slow connections',
      footerLabel: 'Accessibility & Bandwidth:',
    },
    partnerModal: {
      ctaBtn: 'Become a Partner / Support Initiative',
      title: 'Partner With Us or Support an Initiative',
      subtitle: 'We welcome international donor agencies, institutional partners, CSR sponsors, and pro bono volunteers across Tajikistan.',
      detailsHeading: 'Official NGO Registration Details',
      copyBtn: 'Copy NGO Details',
      copiedBtn: 'Details Copied',
      orgNameLabel: 'Organization',
      regLabel: 'Registration',
      addressLabel: 'Legal Address',
      emailLabel: 'Official Email & Hotline',
      formHeading: 'Submit a Partnership or Support Inquiry',
      partnerTypeLabel: 'Partnership Track',
      partnerTypes: [
        'International Donor / Grant Partnership',
        'Corporate Social Responsibility (CSR)',
        'Technical / Academic / Legal Partnership',
        'Volunteering / Pro Bono Support',
      ],
      orgOrNameLabel: 'Name & Organization *',
      contactInfoLabel: 'Email or Phone *',
      proposalLabel: 'Initiative Scope or Support Inquiry *',
      submitBtn: 'Submit Inquiry',
      successMsg: 'Thank you! Your partnership inquiry has been logged. Our Executive Director will follow up shortly.',
    },
  },
};
