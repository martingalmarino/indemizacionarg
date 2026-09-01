import Link from 'next/link';
import { ArticleByline } from './ArticleByline';
import { CalculatorCta } from './CalculatorCta';
import { LegalDisclaimer } from './LegalDisclaimer';
import { getRelatedGuides, guidePath, SITE_AUTHOR, SITE_URL } from '@/lib/guides';

export type TocItem = { href: string; label: string };

type GuideLayoutProps = {
  slug: string;
  title: string;
  highlight?: string;
  description: string;
  updated: string;
  updatedIso: string;
  badge?: string;
  toc: TocItem[];
  children: React.ReactNode;
  disclaimerExtra?: string;
};

export function GuideLayout({
  slug,
  title,
  highlight,
  description,
  updated,
  updatedIso,
  badge = 'Guía práctica',
  toc,
  children,
  disclaimerExtra,
}: GuideLayoutProps) {
  const related = getRelatedGuides(slug, 4);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: highlight ? `${title} ${highlight}` : title,
    description,
    dateModified: updatedIso,
    datePublished: updatedIso,
    inLanguage: 'es-AR',
    author: { '@type': 'Person', name: SITE_AUTHOR, url: `${SITE_URL}/nosotros` },
    publisher: {
      '@type': 'Organization',
      name: 'Calculadora Indemnización Argentina',
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}${guidePath(slug)}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-white">
        <div className="bg-sand-100 border-b border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-ink-400 uppercase tracking-widest mb-4">
              <Link href="/" className="hover:text-brand-500 transition-colors">
                Inicio
              </Link>
              <span>/</span>
              <Link href="/guias" className="hover:text-brand-500 transition-colors">
                Guías
              </Link>
              <span>/</span>
              <span className="text-ink-600">{title}</span>
            </nav>
            <span className="inline-block bg-brand-50 text-brand-600 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-pill mb-5">
              {badge} · {updated}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink-900 leading-tight tracking-tight mb-5">
              {highlight ? (
                <>
                  {title}: <span className="text-brand-500">{highlight}</span>
                </>
              ) : (
                title
              )}
            </h1>
            <p className="text-lg text-ink-500 leading-relaxed max-w-2xl mb-4">{description}</p>
            <ArticleByline updated={updated} />
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-12 items-start">
            <article className="space-y-12 min-w-0">
              {children}
              <CalculatorCta />
              <LegalDisclaimer extra={disclaimerExtra} />
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-5">
                <div className="bg-white border border-ink-100 rounded-card p-5 shadow-card">
                  <p className="text-xs font-black text-ink-400 uppercase tracking-widest mb-4">
                    En esta guía
                  </p>
                  <nav className="space-y-0.5">
                    {toc.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="block text-sm text-ink-500 hover:text-brand-500 font-medium px-3 py-2 rounded-btn transition-colors hover:bg-brand-50"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                  <div className="mt-5 pt-5 border-t border-ink-100">
                    <Link
                      href="/calculadora-indemnizacion"
                      className="flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold px-4 py-3 rounded-btn text-sm transition-colors shadow-btn w-full"
                    >
                      Ir a la calculadora
                    </Link>
                  </div>
                </div>
                <div className="border border-ink-100 rounded-card p-5">
                  <p className="text-xs font-bold text-ink-400 uppercase tracking-wider mb-3">
                    Guías relacionadas
                  </p>
                  <ul className="space-y-2">
                    {related.map((g) => (
                      <li key={g.slug}>
                        <Link
                          href={guidePath(g.slug)}
                          className="text-sm text-ink-600 hover:text-brand-500 transition-colors"
                        >
                          {g.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

export function GuideSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id}>
      <h2 className="text-2xl font-black text-ink-900 tracking-tight mb-4 pb-3 border-b border-ink-100">
        {title}
      </h2>
      <div className="space-y-4 text-ink-600 leading-relaxed">{children}</div>
    </section>
  );
}
