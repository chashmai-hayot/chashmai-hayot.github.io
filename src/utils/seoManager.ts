import { FAQ_ITEMS } from '../data/ngoData';
import { TRANSLATIONS } from '../data/translations';
import type { Language, SiteConfigData } from '../types';

const CANONICAL_ORIGIN = 'https://chashmai-hayot.github.io';

interface SeoLocalePayload {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogLocale: string;
  twitterTitle: string;
  twitterDescription: string;
  ngoName: string;
  city: string;
  region: string;
  crumbHome: string;
}

const SEO_COPY: Record<Language, SeoLocalePayload> = {
  ru: {
    title: 'ОО «Чашмаи Ҳаёт» — Правовая защита, безопасная миграция и развитие сообществ (Худжанд)',
    description:
      'Официальный портал ОО «Чашмаи Ҳаёт» (Таджикистан, с 1998 г.): бесплатная юридическая и психологическая помощь, защита прав женщин и детей, безопасная миграция, PSEA и программы молодёжи.',
    keywords:
      'ОО Чашмаи Хаёт, Чашмаи Ҳаёт Худжанд, Chashmai Hayot NGO, НПО Согдийская область, гуманитарная помощь Таджикистан, защита прав женщин и детей Худжанд, безопасная миграция, бесплатная юридическая помощь, PSEA Tajikistan, МОМ, AKDN, FIDOKOR',
    ogTitle: 'ОО «Чашмаи Ҳаёт» — Защита прав женщин и устойчивое будущее в Таджикистане',
    ogDescription:
      'Неправительственная общественная организация в Худжанде с 1998 года. Правовая и психологическая помощь, безопасная миграция, образование молодёжи и международная прозрачность (85/10/5).',
    ogLocale: 'ru_RU',
    twitterTitle: 'ОО «Чашмаи Ҳаёт» · PO Chashmai Hayot (Худжанд, Таджикистан)',
    twitterDescription:
      'Защита прав женщин, безопасная миграция, противодействие торговле людьми и поддержка молодёжи в Согдийской области с 1998 года.',
    ngoName: 'ОО «Чашмаи Ҳаёт» (PO Chashmai Hayot)',
    city: 'Худжанд',
    region: 'Согдийская область',
    crumbHome: 'Главная',
  },
  tj: {
    title: 'ТҶ «Чашмаи Ҳаёт» — Ҳифзи ҳуқуқ, муҳоҷирати бехатар ва рушди ҷомеа (Хуҷанд)',
    description:
      'Сомонаи расмии ТҶ «Чашмаи Ҳаёт» (Тоҷикистон, аз соли 1998): ёрии ройгони ҳуқуқӣ ва равонӣ, ҳифзи ҳуқуқи занону кӯдакон, муҳоҷирати бехатар, PSEA ва барномаҳои ҷавонон.',
    keywords:
      'ТҶ Чашмаи Ҳаёт, Чашмаи Ҳаёт Хуҷанд, ОО Чашмаи Хаёт, Chashmai Hayot NGO, созмони ҷамъиятӣ вилояти Суғд, кумаки башардӯстона Тоҷикистон, ҳифзи ҳуқуқи занон Хуҷанд, муҳоҷирати бехатар, PSEA, МОМ, AKDN, FIDOKOR',
    ogTitle: 'ТҶ «Чашмаи Ҳаёт» — Ҳифзи ҳуқуқи занон ва ояндаи устувор дар Тоҷикистон',
    ogDescription:
      'Ташкилоти ҷамъиятии ғайридавлатӣ дар шаҳри Хуҷанд аз соли 1998. Кумаки ҳуқуқӣ ва равонӣ, муҳоҷирати бехатар, маорифи ҷавонон ва шаффофияти молиявӣ (85/10/5).',
    ogLocale: 'tg_TJ',
    twitterTitle: 'ТҶ «Чашмаи Ҳаёт» · PO Chashmai Hayot (Хуҷанд, Тоҷикистон)',
    twitterDescription:
      'Ҳифзи ҳуқуқи занону кӯдакон, муҳоҷирати бехатар ва рушди ҷавонон дар вилояти Суғд аз соли 1998.',
    ngoName: 'ТҶ «Чашмаи Ҳаёт» (PO Chashmai Hayot)',
    city: 'Хуҷанд',
    region: 'Вилояти Суғд',
    crumbHome: 'Асосӣ',
  },
  en: {
    title: 'PO Chashmai Hayot — Rights Protection, Safe Migration & Community Development (Khujand)',
    description:
      'Official portal of PO Chashmai Hayot (Tajikistan, est. 1998): free legal and psychosocial aid, women and children rights protection, safe migration, IOM-verified PSEA and youth scholarships.',
    keywords:
      'Chashmai Hayot NGO, PO Chashmai Hayot Khujand, ОО Чашмаи Хаёт, NGO Sughd Region Tajikistan, humanitarian aid Tajikistan, women and child rights Khujand, safe migration Central Asia, free legal clinic Tajikistan, PSEA Tajikistan, IOM, AKDN, FIDOKOR',
    ogTitle: 'PO Chashmai Hayot — Empowering Women & Protecting Vulnerable Communities Since 1998',
    ogDescription:
      'Civil society organization in Khujand, Tajikistan since 1998. Free legal & psychosocial support, safe migration reintegration, youth English Access scholarships and 85/10/5 transparency.',
    ogLocale: 'en_US',
    twitterTitle: 'PO Chashmai Hayot — Official Portal (Khujand, Tajikistan)',
    twitterDescription:
      'Women rights protection, anti-trafficking & safe migration assistance, PSEA compliance, and community resilience in Sughd Region since 1998.',
    ngoName: 'PO Chashmai Hayot (ОО «Чашмаи Ҳаёт»)',
    city: 'Khujand',
    region: 'Sughd Region',
    crumbHome: 'Home',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function syncSeoMetadata(lang: Language, siteConfig: SiteConfigData) {
  if (typeof document === 'undefined') return;

  const copy = SEO_COPY[lang];
  const t = TRANSLATIONS[lang];
  const canonicalUrl =
    lang === 'ru' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;

  document.title = copy.title;
  upsertMeta('name', 'description', copy.description);
  upsertMeta('name', 'keywords', copy.keywords);
  upsertLink('canonical', canonicalUrl);

  upsertMeta('property', 'og:title', copy.ogTitle);
  upsertMeta('property', 'og:description', copy.ogDescription);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', copy.ogLocale);

  upsertMeta('name', 'twitter:title', copy.twitterTitle);
  upsertMeta('name', 'twitter:description', copy.twitterDescription);

  const phone = siteConfig.contactPhone1 || '+992928253266';
  const email = siteConfig.contactEmail || 'ngo.chashmaihayot.tj@gmail.com';
  const street = siteConfig.contactAddress[lang] || t.contacts.addressValue;

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NGO',
        '@id': `${CANONICAL_ORIGIN}/#ngo`,
        name: copy.ngoName,
        alternateName: [
          'ОО «Чашмаи Ҳаёт»',
          'Ташкилоти ҷамъиятии «Чашмаи ҳаёт»',
          'PO Chashmai Hayot',
        ],
        url: `${CANONICAL_ORIGIN}/`,
        logo: `${CANONICAL_ORIGIN}/favicon.svg`,
        foundingDate: '1998-05-19',
        email,
        telephone: phone.replace(/\s+/g, ''),
        address: {
          '@type': 'PostalAddress',
          streetAddress: street,
          addressLocality: copy.city,
          addressRegion: copy.region,
          postalCode: '735700',
          addressCountry: 'TJ',
        },
        areaServed: ['Sughd Region', 'Khatlon Region', 'Tajikistan'],
        description: copy.description,
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${CANONICAL_ORIGIN}/#office`,
        name: copy.ngoName,
        url: `${CANONICAL_ORIGIN}/`,
        image: `${CANONICAL_ORIGIN}/src/assets/images/hero_community_meeting_1795893773186.jpg`,
        telephone: phone.replace(/\s+/g, ''),
        email,
        priceRange: 'Free Humanitarian & Legal Aid',
        address: {
          '@type': 'PostalAddress',
          streetAddress: street,
          addressLocality: copy.city,
          addressRegion: copy.region,
          postalCode: '735700',
          addressCountry: 'TJ',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 40.2826,
          longitude: 69.6222,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '16:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday'],
            opens: '09:00',
            closes: '13:00',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${CANONICAL_ORIGIN}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question[lang],
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer[lang],
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${CANONICAL_ORIGIN}/#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: copy.crumbHome,
            item: canonicalUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: t.nav.about,
            item: `${CANONICAL_ORIGIN}/#about`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: t.nav.projects,
            item: `${CANONICAL_ORIGIN}/#projects`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: t.nav.news,
            item: `${CANONICAL_ORIGIN}/#news`,
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: t.nav.documents,
            item: `${CANONICAL_ORIGIN}/#documents`,
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: t.nav.contacts,
            item: `${CANONICAL_ORIGIN}/#contacts`,
          },
        ],
      },
    ],
  };

  let ldScript = document.getElementById('chashmai-dynamic-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'chashmai-dynamic-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLdGraph);
}
