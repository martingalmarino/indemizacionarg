import { CalculatorCta } from '@/components/CalculatorCta';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes sobre indemnización laboral',
  description:
    'Plazos para reclamar, impuestos, antigüedad, trabajo en negro, período de prueba y estado de la Ley 27.802.',
};

const categories = [
  {
    id: 'generales',
    label: 'Preguntas Generales',
    items: [
      {
        q: '¿Cuánto tiempo tengo para reclamar mi indemnización?',
        a: 'El plazo de prescripción para reclamar indemnización por despido es de 2 años desde la fecha de finalización de la relación laboral. Sin embargo, es recomendable actuar de inmediato para no perder derechos y evitar complicaciones.',
      },
      {
        q: '¿Qué hago si mi empleador no me paga la indemnización?',
        a: null,
        list: {
          type: 'ol' as const,
          items: [
            'Enviá un telegrama laboral intimando el pago',
            'Iniciá un reclamo en el Ministerio de Trabajo (gratuito)',
            'Si no se resuelve, considerá una demanda judicial con abogado',
          ],
          prefix: 'Si tu empleador no te paga en el plazo de 4 días hábiles, seguí estos pasos:',
        },
      },
      {
        q: '¿Puedo cobrar el seguro de desempleo?',
        a: 'Sí, si fuiste despedido sin causa y tenés al menos 6 meses de aportes en el último año (o 12 meses en los últimos 3 años). El monto depende de tu salario y se paga mensualmente durante varios meses.',
      },
      {
        q: '¿La indemnización paga impuestos?',
        a: 'Las indemnizaciones por despido están exentas del Impuesto a las Ganancias hasta ciertos límites establecidos por AFIP. En la mayoría de los casos, no pagás impuestos sobre la indemnización normal.',
      },
    ],
  },
  {
    id: 'calculo',
    label: 'Sobre el Cálculo',
    items: [
      {
        q: '¿Cómo se calcula la antigüedad?',
        a: null,
        list: {
          type: 'ul' as const,
          items: [
            'Si la fracción es mayor a 3 meses, se cuenta un año más',
            'Si es menor o igual a 3 meses, no se cuenta',
            'Ejemplo: 5 años y 4 meses = 6 años. 5 años y 2 meses = 5 años.',
          ],
          prefix: 'La antigüedad se calcula desde la fecha de inicio hasta la fecha de finalización. Reglas de redondeo:',
        },
      },
      {
        q: '¿Qué es el "mejor salario mensual"?',
        a: 'Es la remuneración mensual más alta habitual de los últimos 12 meses: básico, extras reiteradas, comisiones regulares. El detalle está en la guía del mejor sueldo. La simulación de reforma recorta un 15% de esa base; no es el régimen por defecto.',
      },
      {
        q: '¿Qué pasa si estaba "en negro" (no registrado)?',
        a: null,
        list: {
          type: 'ul' as const,
          items: [
            'Todas las indemnizaciones como si hubieras estado registrado',
            'Indemnización por falta de registración (equivale a 1/4 de la indemnización por antigüedad)',
            'Sanciones adicionales para el empleador',
            'Aportes jubilatorios y obra social retroactivos',
          ],
          prefix: 'Si trabajabas sin estar registrado, tenés derecho a:',
        },
      },
      {
        q: '¿Cómo afecta el período de prueba?',
        a: 'Durante el período de prueba (plazos según tamaño de empresa, Ley 27.742; ya no es siempre “3 meses”), el empleador puede extinguir sin Art. 245. Igual se liquidan días, SAC y vacaciones. Después de vencida la prueba, el 245 sí corre.',
      },
    ],
  },
  {
    id: 'reforma',
    label: 'Sobre la Ley 27.802 (reforma 2026)',
    items: [
      {
        q: '¿Me afecta la Reforma Laboral 2026?',
        a: 'La Ley 27.802 sancionó cambios a la base del Art. 245, entre otros. En marzo de 2026 una cautelar del fuero del trabajo suspendió muchos de esos artículos. Esta calculadora usa por defecto la LCT clásica. Si tu despido cayó en una ventana dudosa, consultá un abogado.',
      },
      {
        q: '¿Cuánto menos cobro con la simulación de reforma?',
        a: 'El modo opcional recorta un 15% de la base como modelo de “sacar variables”. No es un porcentaje escrito así en la ley. Usá el modo comparación para ver tu caso y leé la guía de la reforma.',
      },
    ],
  },
  {
    id: 'tramites',
    label: 'Trámites y Procedimientos',
    items: [
      {
        q: '¿Necesito un abogado para cobrar mi indemnización?',
        a: 'No es obligatorio si tu empleador paga voluntariamente. Sin embargo, es recomendable consultar con un abogado laboralista si: el empleador se niega a pagar, hay conflictos sobre el monto, querés homologar un acuerdo, o fuiste despedido con causa injustamente.',
      },
      {
        q: '¿Puedo negociar un acuerdo con mi empleador?',
        a: 'Sí, es común llegar a acuerdos. Cualquier acuerdo debe ser homologado por el Ministerio de Trabajo o ratificado ante escribano para que sea válido y no pierdas derechos.',
      },
      {
        q: '¿Cuánto tarda un juicio laboral?',
        a: 'Un juicio laboral puede durar entre 1 y 3 años, dependiendo de la complejidad del caso y la jurisdicción. Durante el proceso, pueden llegar a acuerdos conciliatorios que aceleren la resolución.',
      },
    ],
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: categories.flatMap((cat) =>
    cat.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          item.a ??
          [item.list?.prefix, ...(item.list?.items ?? [])].filter(Boolean).join(' '),
      },
    }))
  ),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-white">

        {/* ── Hero ── */}
        <div className="bg-sand-100 border-b border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex items-center gap-2 text-xs font-bold text-ink-400 uppercase tracking-widest mb-4">
              <Link href="/" className="hover:text-brand-500 transition-colors">Inicio</Link>
              <span>/</span>
              <span className="text-ink-600">Preguntas Frecuentes</span>
            </div>

            

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink-900 leading-tight tracking-tight mb-4">
              Preguntas frecuentes
            </h1>
            <p className="text-lg text-ink-500 leading-relaxed max-w-2xl">
              Resolvé tus dudas sobre indemnización y liquidación final en Argentina.
            </p>
            <nav className="jump" aria-label="Temas">{categories.map(c=><a key={c.id} href={'#'+c.id}>{c.label}</a>)}</nav>
          </div>
        </div>

        {/* ── Contenido ── */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="space-y-12">

            {categories.map((cat, catIdx) => (
              <section key={cat.id} id={cat.id}>
                {/* Encabezado de categoría */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 flex-shrink-0 bg-brand-500 text-white rounded-lg flex items-center justify-center font-black text-sm">
                    {catIdx + 1}
                  </span>
                  <h2 className="text-xl font-black text-ink-900 tracking-tight">{cat.label}</h2>
                </div>

                {/* Accordions */}
                <div className="divide-y divide-ink-100 border border-ink-100 rounded-card overflow-hidden">
                  {cat.items.map((item, idx) => (
                    <details key={idx} id={cat.id+"-"+idx} className="group bg-white">
                      <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none hover:bg-sand-50 transition-colors">
                        <span className="font-bold text-ink-900 text-sm leading-snug">{item.q}</span>
                        <span className="flex-shrink-0 w-7 h-7 rounded-full border border-ink-200 group-open:bg-brand-500 group-open:border-brand-500 flex items-center justify-center transition-all">
                          <svg
                            className="group-open:rotate-45 transition-transform text-ink-500 group-open:text-white"
                            width="12" height="12" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                          >
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                          </svg>
                        </span>
                      </summary>
                      <div className="px-6 pb-5 pt-1">
                        {item.a ? (
                          <p className="text-sm text-ink-500 leading-relaxed">{item.a}</p>
                        ) : item.list ? (
                          <>
                            <p className="text-sm text-ink-500 leading-relaxed mb-3">{item.list.prefix}</p>
                            {item.list.type === 'ol' ? (
                              <ol className="space-y-2">
                                {item.list.items.map((li, i) => (
                                  <li key={i} className="flex items-start gap-3">
                                    <span className="flex-shrink-0 w-5 h-5 bg-ink-100 text-ink-700 rounded-full flex items-center justify-center font-black text-xs mt-0.5">
                                      {i + 1}
                                    </span>
                                    <span className="text-sm text-ink-500 leading-relaxed">{li}</span>
                                  </li>
                                ))}
                              </ol>
                            ) : (
                              <ul className="space-y-2">
                                {item.list.items.map((li, i) => (
                                  <li key={i} className="flex items-start gap-2.5">
                                    <svg className="flex-shrink-0 mt-0.5 text-brand-500" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                      <polyline points="20,6 9,17 4,12" />
                                    </svg>
                                    <span className="text-sm text-ink-500 leading-relaxed">{li}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </>
                        ) : null}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}

            <CalculatorCta />

            {/* ── Aviso legal ── */}
            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-card p-4">
              <svg className="flex-shrink-0 text-amber-500 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-xs text-ink-600 leading-relaxed">
                <strong className="text-ink-800">Aviso Legal:</strong> Las respuestas son informativas y basadas en la
                legislación vigente. Para casos específicos, consultá con un abogado laboralista.{' '}
                
              </p>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
