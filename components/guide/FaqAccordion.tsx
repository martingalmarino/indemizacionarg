export function FaqAccordion({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-ink-100 border border-ink-100 rounded-card overflow-hidden">
      {items.map((item) => (
        <details key={item.q} className="group bg-white">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none hover:bg-sand-50 transition-colors">
            <span className="font-bold text-ink-900 text-sm leading-snug">{item.q}</span>
            <span className="flex-shrink-0 w-7 h-7 rounded-full border border-ink-200 group-open:bg-brand-500 group-open:border-brand-500 flex items-center justify-center transition-all">
              <svg
                className="group-open:rotate-45 transition-transform text-ink-500 group-open:text-white"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </span>
          </summary>
          <div className="px-6 pb-5 pt-1 text-sm text-ink-500 leading-relaxed">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
