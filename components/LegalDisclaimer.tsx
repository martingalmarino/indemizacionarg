export function LegalDisclaimer({ extra }: { extra?: string }) {
  return (
    <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-card p-4">
      <svg
        className="flex-shrink-0 text-amber-500 mt-0.5"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p className="text-xs text-ink-600 leading-relaxed">
        <strong className="text-ink-800">Aviso legal:</strong> Este contenido es informativo y
        orientativo. No es asesoramiento jurídico ni reemplaza a un abogado laboralista. Los
        cálculos son estimaciones según la LCT y las opciones que elijas en la herramienta.{' '}
        {extra} <span className="font-semibold">Última actualización: 1 de septiembre de 2026.</span>
      </p>
    </div>
  );
}
