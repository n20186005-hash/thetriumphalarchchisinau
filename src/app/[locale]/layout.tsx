import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import type { Metadata } from 'next';

const DOMAIN = 'thetriumphalarchchisinau.com';
const BASE_URL = `https://www.${DOMAIN}`;
const HERO_IMAGE = `${BASE_URL}/gallery/the-triumphal-arch-1.jpg`;
const MAPS_SHARE_URL = 'https://maps.app.goo.gl/5fERqY3q8DvdoLFL6';
const GOVT_TOURISM_URL = 'https://turism.gov.md/';
const ATTRACTION_ID = `${BASE_URL}/#attraction`;

// Canonical base URL per locale (always-prefix mode).
function localeUrl(locale: Locale): string {
  return `${BASE_URL}/${locale}`;
}

const SEO_ENTITIES: Record<Locale, {
  name: string;
  alternateName: string[];
  description: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  latitude: number;
  longitude: number;
  imageAlt: string;
  ogTitle: string;
  ogDescription: string;
}> = {
  en: {
    name: 'The Triumphal Arch',
    alternateName: ['The Triumphal Arch', 'Chișinău Triumphal Arch'],
    description: 'Independent travel guide to The Triumphal Arch in Chișinău, Chișinău Municipality, Republic of Moldova.',
    streetAddress: 'Great National Assembly Square',
    addressLocality: 'Chișinău',
    addressRegion: 'Chișinău Municipality',
    postalCode: 'MD-2000',
    addressCountry: 'MD',
    latitude: 47.024783,
    longitude: 28.8326026,
    imageAlt: 'The Triumphal Arch - Main view in Chișinău, Republic of Moldova',
    ogTitle: 'The Triumphal Arch, Chișinău – History & Visitor Guide',
    ogDescription: 'Independent travel guide to The Triumphal Arch in Chișinău: history, how to get there, photo spots and nearby attractions.',
  },
  ro: {
    name: 'Arcul de Triumf',
    alternateName: ['Arcul de Triumf', 'Chișinău Arcul de Triumf', 'Porțile Sfinte', 'The Triumphal Arch'],
    description: 'Ghid independent de vizitare pentru Arcul de Triumf din Chișinău, monument istoric în Piața Marii Adunări Naționale, Republica Moldova.',
    streetAddress: 'Piața Marii Adunări Naționale',
    addressLocality: 'Chișinău',
    addressRegion: 'Municipiul Chișinău',
    postalCode: 'MD-2000',
    addressCountry: 'MD',
    latitude: 47.024783,
    longitude: 28.8326026,
    imageAlt: 'Arcul de Triumf - Vedere principală în Chișinău, Republica Moldova',
    ogTitle: 'Arcul de Triumf din Chișinău – Istorie, Locație & Ghid de Vizitare',
    ogDescription: 'Ghid independent de vizitare a Arcului de Triumf din Chișinău: istorie, cum ajungi, fotografii și atracții din apropiere.',
  },
  zh: {
    name: '凯旋门 The Triumphal Arch',
    alternateName: ['凯旋门', '基希讷乌凯旋门'],
    description: '摩尔多瓦共和国基希讷乌直辖市基希讷乌市凯旋门独立第三方旅游指南。',
    streetAddress: '大国民议会广场',
    addressLocality: '基希讷乌',
    addressRegion: '基希讷乌直辖市',
    postalCode: 'MD-2000',
    addressCountry: 'MD',
    latitude: 47.024783,
    longitude: 28.8326026,
    imageAlt: '凯旋门 - 摩尔多瓦共和国基希讷乌市主景',
    ogTitle: '基希讷乌凯旋门 - 历史与参观指南',
    ogDescription: '基希讷乌凯旋门独立第三方旅游指南：历史、交通、拍照机位与周边景点。',
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = (['zh', 'ro', 'en'].includes(locale) ? locale : 'en') as Locale;
  setRequestLocale(l);
  const messages = await getMessages();
  const entity = SEO_ENTITIES[l];
  const selfUrl = localeUrl(l);

  const languages: Record<string, string> = {
    'ro-MD': localeUrl('ro'),
    'en': localeUrl('en'),
    'zh-CN': localeUrl('zh'),
    'x-default': localeUrl('ro'),
  };

  const ogLocale = l === 'zh' ? 'zh_CN' : l === 'ro' ? 'ro_MD' : 'en_US';

  return {
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: entity.ogTitle,
      description: entity.ogDescription,
      url: selfUrl,
      siteName: 'The Triumphal Arch',
      locale: ogLocale,
      type: 'website',
      images: [
        {
          url: HERO_IMAGE,
          width: 1200,
          height: 630,
          alt: entity.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: entity.ogTitle,
      description: entity.ogDescription,
      images: [HERO_IMAGE],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const l = (['zh', 'ro', 'en'].includes(locale) ? locale : 'en') as Locale;
  setRequestLocale(l);
  const messages = await getMessages();
  const entity = SEO_ENTITIES[l];
  const selfUrl = localeUrl(l);

  const touristAttractionSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': ATTRACTION_ID,
    name: entity.name,
    alternateName: entity.alternateName,
    description: entity.description,
    url: selfUrl,
    image: [HERO_IMAGE],
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: entity.streetAddress,
      addressLocality: entity.addressLocality,
      addressRegion: entity.addressRegion,
      postalCode: entity.postalCode,
      addressCountry: entity.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: entity.latitude,
      longitude: entity.longitude,
    },
    hasMap: MAPS_SHARE_URL,
    sameAs: [MAPS_SHARE_URL, GOVT_TOURISM_URL],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Chișinău', item: selfUrl },
      { '@type': 'ListItem', position: 2, name: entity.name, item: selfUrl },
    ],
  };

  return (
    <html lang={l === 'zh' ? 'zh-CN' : l} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" />
        <meta name="google-adsense-account" content="ca-pub-XXXXXXXXXX" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
