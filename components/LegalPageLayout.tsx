import Link from 'next/link';
import { ArticleByline } from './ArticleByline';
import { CONTENT_UPDATED } from '@/lib/guides';

export function LegalPageLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="legal-page">
      <div className="bg-sand-100 border-b border-ink-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-ink-400 uppercase tracking-widest mb-4">
            <Link href="/" className="hover:text-brand-500 transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-ink-600">{title}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-black text-ink-900 tracking-tight mb-4">{title}</h1>
          <p className="text-lg text-ink-500 leading-relaxed mb-4">{description}</p>
          <ArticleByline updated={CONTENT_UPDATED} />
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <article className="space-y-8 text-ink-600 leading-relaxed">{children}</article>
      </div>
    </div>
  );
}
