export function Callout({
  variant = 'info',
  title,
  children,
}: {
  variant?: 'info' | 'warning';
  title: string;
  children: React.ReactNode;
}) {
  const styles =
    variant === 'warning'
      ? 'bg-amber-50 border-amber-200 text-amber-800'
      : 'bg-brand-50 border-brand-100 text-ink-700';
  const titleClass = variant === 'warning' ? 'text-amber-900' : 'text-ink-900';

  return (
    <div className={`border rounded-card p-4 ${styles}`}>
      <p className={`text-sm font-bold mb-1 ${titleClass}`}>{title}</p>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}
