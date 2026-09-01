import type { Metadata } from 'next';
import Link from 'next/link';
import { GUIDES, CONTENT_UPDATED, guidePath } from '@/lib/guides';
import { ArticleByline } from '@/components/ArticleByline';
import { CalculatorCta } from '@/components/CalculatorCta';

export const metadata: Metadata = {
  title: 'Guías de indemnización laboral',
  description:
    'Índice de guías sobre despido, liquidación, preaviso, SAC, vacaciones, período de prueba y cómo reclamar en Argentina.',
};

export default function GuiasHubPage() {
  return (
    <div className="bg-white">
      <div className="bg-sand-100 border-b border-ink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-bold text-ink-400 uppercase tracking-widest mb-3">Biblioteca</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink-900 tracking-tight mb-4">
            Guías de <span className="text-brand-500">indemnización laboral</span>
          </h1>
          <p className="text-lg text-ink-500 leading-relaxed max-w-2xl mb-4">
            Doce artículos sobre la LCT, pensados para leerse junto a la calculadora. Cada uno
            cubre un tema: no repetimos el mismo bloque de preaviso o vacaciones en todas las
            páginas.
          </p>
          <ArticleByline updated={CONTENT_UPDATED} />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={guidePath(g.slug)}
                className="block h-full border border-ink-100 rounded-card p-5 hover:border-brand-300 hover:shadow-card transition-all bg-white"
              >
                <p className="text-xs font-bold text-brand-500 uppercase tracking-widest mb-2">
                  {g.updated}
                </p>
                <h2 className="text-lg font-black text-ink-900 mb-2">{g.title}</h2>
                <p className="text-sm text-ink-500 leading-relaxed">{g.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
        <CalculatorCta title="Pasá de la guía a los números" />
      </div>
    </div>
  );
}
