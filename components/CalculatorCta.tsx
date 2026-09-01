import Link from 'next/link';

export function CalculatorCta({
  title = 'Calculá tu indemnización ahora',
  description = 'Ingresá fechas, salario y tipo de egreso. El desglose sale en menos de dos minutos, sin registro.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-brand-500 rounded-card p-8 sm:p-10 text-center relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-400 rounded-full opacity-30 pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-brand-600 rounded-full opacity-25 pointer-events-none" />
      <div className="relative z-10">
        <h3 className="text-2xl font-black text-white mb-2 tracking-tight">{title}</h3>
        <p className="text-brand-100 mb-6 text-sm leading-relaxed max-w-lg mx-auto">{description}</p>
        <Link
          href="/calculadora-indemnizacion"
          className="inline-flex items-center gap-2 bg-white hover:bg-brand-50 text-brand-600 font-black px-7 py-3.5 rounded-btn text-sm transition-colors shadow-xl"
        >
          Ir a la calculadora
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
