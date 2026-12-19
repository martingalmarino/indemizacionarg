import { SITE_AUTHOR } from '@/lib/guides';
import Link from 'next/link';

export function ArticleByline({ updated, editorialName }: { updated: string; editorialName?: string }) {
  return (
    <p className="text-sm text-ink-500">
      {!editorialName && 'Por '}
      <Link href="/nosotros" className="font-semibold text-ink-800 hover:text-brand-500">
        {editorialName ?? SITE_AUTHOR}
      </Link>
      {' · '}
      Actualizado {updated}
    </p>
  );
}
