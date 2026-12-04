import type { Locale } from '@/i18n/routing';
import { labels, places } from '@/data/topics/places';

export default function NearbyPlaces({ locale, index = false }: { locale: Locale; index?: boolean }) {
  const copy = labels[locale];
  return (
    <section id="nearby-places" className={index ? 'mb-12' : 'mx-auto max-w-6xl px-4 sm:px-6 py-12'}>
      <h2 className="font-display text-3xl font-semibold mb-3">{copy.nearby}</h2>
      <p className="mb-5" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
      {index ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {places.map((place) => (
            <li key={place.slug}>
              <a href={`/${locale}/${place.slug}`} className="block rounded-xl p-4 hover:underline"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
                {place.name[locale]}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <a className="font-medium underline underline-offset-4" style={{ color: 'var(--accent)' }}
          href={`/${locale}/in-apropiere#nearby-places`}>{copy.nearby}</a>
      )}
    </section>
  );
}
