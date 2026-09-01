import { SITE_AUTHOR } from '@/lib/guides';
import Link from 'next/link';

export function ArticleByline({ updated }: { updated: string }) {
  return (
    <p className="text-sm text-ink-500">
      Por{' '}
      <Link href="/nosotros" className="font-semibold text-ink-800 hover:text-brand-500">
        {SITE_AUTHOR}
      </Link>
      {' · '}
      Actualizado {updated}
    </p>
  );
}
