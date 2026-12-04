import NearbyPlaces from './NearbyPlaces';
import { getPlaceInformation, guideCopy, labels, placesBySlug, visitCopy } from '@/data/topics/places';
import type { Locale, Topic, TopicContent } from '@/data/topics/types';
import { RELATED, topicLabel, getTopic } from '@/data/topics';

const BASE_URL = 'https://www.thetriumphalarchchisinau.com';
const ATTRACTION_ID = `${BASE_URL}/#attraction`;

function localeUrl(locale: Locale): string {
  return `${BASE_URL}/${locale}`;
}

export default function TopicPage({
  locale,
  topic,
  content,
}: {
  locale: Locale;
  topic: Topic;
  content: TopicContent;
}) {
  const l = locale;
  const copy = labels[locale];
  const visit = visitCopy[locale];
  const guide = guideCopy[locale];
  const place = placesBySlug.get(topic.slug);
  const info = place && getPlaceInformation(place, locale);
  const selfUrl = `${localeUrl(locale)}/${topic.slug}`;
  const homeUrl = localeUrl(locale);
  const related = RELATED[topic.slug] || [];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Chișinău', item: homeUrl },
      { '@type': 'ListItem', position: 2, name: content.h1, item: selfUrl },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${selfUrl}#webpage`,
    url: selfUrl,
    name: content.title,
    description: content.description,
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
    about: place && info ? {
      '@type': 'TouristAttraction',
      name: place.name[locale],
      hasMap: info.map,
      ...(place.image && { image: BASE_URL + place.image }),
      ...(place.geo && { geo: { '@type': 'GeoCoordinates', latitude: place.geo[0], longitude: place.geo[1] } }),
      address: { '@type': 'PostalAddress', ...(info.address && { streetAddress: info.address }), addressLocality: 'Chișinău', addressCountry: 'MD' },
    } : { '@id': ATTRACTION_ID },
    isPartOf: { '@type': 'WebSite', name: 'The Triumphal Arch', url: homeUrl },
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <nav aria-label="breadcrumb" className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
        <a href={homeUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
          {l === 'zh' ? '首页' : l === 'ro' ? 'Acasă' : 'Home'}
        </a>
        <span className="mx-2">/</span>
        <span>{content.h1}</span>
      </nav>

      <h1
        className="font-display text-3xl sm:text-4xl font-semibold mb-4"
        style={{ color: 'var(--text-primary)' }}
      >
        {content.h1}
      </h1>

      {place && info && (
        <div className="mb-6 space-y-2" style={{ color: 'var(--text-secondary)' }}>
          <p>{info.kind} · {copy.city}</p>
          <p><strong>{copy.access}</strong> · {info.access}</p>
          <div className="flex flex-wrap gap-4" style={{ color: 'var(--accent)' }}>
            <a href={info.map} className="underline">{copy.map}</a>
            <a href={info.map} className="underline">{copy.readReviews}</a>
          </div>
        </div>
      )}

      {place && info && (
        <>
          {place.image && (
            <figure className="mb-8">
              {/* Local attraction photography does not require a runtime image optimizer. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={place.image} alt={place.name[locale]} width={place.imageSize?.[0]} height={place.imageSize?.[1]} className="h-auto w-full rounded-2xl" decoding="async" />
              <figcaption className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
                <a href={place.imageSource ?? place.source} className="underline">{place.imageCredit ?? copy.source}</a>
              </figcaption>
            </figure>
          )}
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.explore}</h2>
            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: content.intro }} />
          </section>
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.tips}</h2>
            <p className="leading-relaxed">{info.tip}</p>
          </section>
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.highlights}</h2>
            <p className="leading-relaxed">{place.existing ? place.summary[locale] : info.photo}</p>
          </section>
          <section id="about-attraction" className="rounded-xl p-5 mb-8" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display text-xl font-semibold mb-2">{visit.about(place.name[locale])}</h2>
            {info.manager && <p className="font-medium mb-2">{visit.manager(info.manager)}</p>}
            <p className="mb-3">{place.history[locale].split(/(?<=[。.!?])(?=\s|[\p{Script=Han}])/u)[0]}</p>
            <a href={info.visitorInfo} className="underline" style={{ color: 'var(--accent)' }}>{copy.info}</a>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold mb-3">{copy.basics}</h2>
            <table className="w-full text-left text-sm">
              <tbody className="[&_th]:align-top [&_th]:pr-4 [&_th]:py-2 [&_td]:py-2">
                <tr><th scope="row">{copy.name}</th><td>{place.name.ro}</td></tr>
                <tr><th scope="row">{guide.kind}</th><td>{info.kind}</td></tr>
                <tr><th scope="row">{guide.location}</th><td>{info.address ? `${info.address}, ` : ''}{copy.city}{!info.address && place.geo ? ` · ${place.geo.join(', ')}` : ''}</td></tr>
                {info.manager && <tr><th scope="row">{guide.operator}</th><td>{info.manager}</td></tr>}
              </tbody>
            </table>
          </section>
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{copy.access}</h2>
            <p>{info.access}</p>
          </section>
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{copy.tickets}</h2>
            <p>{info.tickets}</p>
          </section>
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{copy.directions}</h2>
            <a href={info.transit} className="underline" style={{ color: 'var(--accent)' }}>{visit.transit}</a>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.history}</h2>
            <p className="leading-relaxed">{place.history[locale]}</p>
          </section>
        </>
      )}

      {!place && <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: content.intro }} />}

      {topic.slug === 'in-apropiere' && <NearbyPlaces locale={locale} index />}

      <div className="space-y-10">
        {content.sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2
              className="font-display text-2xl font-semibold mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {section.title}
            </h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}
              dangerouslySetInnerHTML={{ __html: section.content }}
            />
          </section>
        ))}
      </div>

      {!place && content.updated && (
        <p className="text-xs mt-8" style={{ color: 'var(--text-muted)' }}>
          {content.updated}
          {content.source ? ` · ${content.source}` : ''}
        </p>
      )}

      {place && info && (
        <div className="mt-10 space-y-8">
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{visit.walk}</h2>
            <ol className="list-decimal pl-6 space-y-2" style={{ color: 'var(--text-secondary)' }}>
              <li>{visit.start} <a href={info.directions} className="underline" style={{ color: 'var(--accent)' }}>{copy.route}</a></li>
              <li>{info.tip}</li>
              <li>{visit.onward} <a href={`/${locale}/${info.nextStop.slug}`} className="underline" style={{ color: 'var(--accent)' }}>{info.nextStop.name[locale]}</a>
                {' · '}<a href={info.onward} className="underline" style={{ color: 'var(--accent)' }}>{visit.onwardRoute}</a>
              </li>
            </ol>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.notice}</h2>
            <p>{info.access}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{copy.photo}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{info.photo}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.stay}</h2>
            <p>{guide.stayTip}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{copy.reviews}</h2>
            <a href={info.map} className="underline" style={{ color: 'var(--accent)' }}>{copy.readReviews}</a>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.location}</h2>
            <p>{info.address ?? place.name.ro} · {copy.city}</p>
            <a href={info.map} className="underline" style={{ color: 'var(--accent)' }}>{copy.map}</a>
          </section>
          <a href={`/${locale}/in-apropiere#nearby-places`} className="underline" style={{ color: 'var(--accent)' }}>{copy.nearby}</a>
        </div>
      )}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
          {l === 'zh' ? '常见问题' : l === 'ro' ? 'Întrebări frecvente' : 'Frequently asked questions'}
        </h2>
        <div className="space-y-3">
          {content.faq.map((item, i) => (
            <details
              key={i}
              className="rounded-xl p-4"
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
            >
              <summary className="cursor-pointer font-medium" style={{ color: 'var(--text-primary)' }}>
                {item.question}
              </summary>
              <p className="mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            {l === 'zh' ? '相关页面' : l === 'ro' ? 'Pagini conexe' : 'Related pages'}
          </h2>
          <div className="flex flex-wrap gap-3">
            {related
              .map((slug) => getTopic(slug))
              .filter(Boolean)
              .map((t) => (
                <a
                  key={t!.slug}
                  href={`/${locale}/${t!.slug}`}
                  className="px-4 py-2 rounded-full text-sm transition-colors"
                  style={{
                    background: 'var(--tag-bg)',
                    color: 'var(--tag-text)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {topicLabel(t!.slug, locale)}
                </a>
              ))}
          </div>
        </section>
      )}
    </article>
  );
}
