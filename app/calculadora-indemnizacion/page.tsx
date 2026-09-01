import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorForm } from '@/components/CalculatorForm';
import { ArticleByline } from '@/components/ArticleByline';
import { LegalDisclaimer } from '@/components/LegalDisclaimer';
import { Callout } from '@/components/guide/Callout';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO, SITE_AUTHOR, SITE_URL } from '@/lib/guides';
import { EXAMPLE_SIN_CAUSA, EXAMPLE_SIN_CAUSA_REFORM, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Calculadora de indemnización por despido',
  description:
    'Calculá online la indemnización por despido en Argentina: Art. 245, preaviso, integración del mes, vacaciones y SAC. Ejemplo numérico y explicación de cada dato que pedimos.',
  openGraph: {
    title: 'Calculadora de indemnización por despido',
    description:
      'Herramienta gratuita con desglose de rubros según la LCT. Cálculo orientativo, sin registro.',
    url: `${SITE_URL}/calculadora-indemnizacion`,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Calculadora de indemnización laboral Argentina',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'ARS' },
  author: { '@type': 'Person', name: SITE_AUTHOR },
  dateModified: CONTENT_UPDATED_ISO,
  url: `${SITE_URL}/calculadora-indemnizacion`,
};

export default function CalculatorPage() {
  const tradicional = runExample(EXAMPLE_SIN_CAUSA);
  const reforma = runExample(EXAMPLE_SIN_CAUSA_REFORM);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-white">
        <div className="bg-sand-100 border-b border-ink-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <p className="text-xs font-bold text-ink-400 uppercase tracking-widest mb-3">
              Herramienta · LCT
            </p>
            <h1 className="text-3xl sm:text-4xl font-black text-ink-900 tracking-tight mb-4">
              Calculadora de indemnización por despido
            </h1>
            <p className="text-lg text-ink-500 leading-relaxed mb-3">
              Completá fechas, el mejor sueldo mensual bruto y el tipo de egreso. La herramienta
              estima antigüedad (Art. 245), preaviso, SAC sobre preaviso, integración del mes,
              vacaciones proporcionales y SAC del semestre. Es un número orientativo: no sustituye
              el recibo de liquidación ni el criterio de un abogado.
            </p>
            <ArticleByline updated={CONTENT_UPDATED} />
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <CalculatorForm />
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12">
          <article className="space-y-10">
            <section>
              <h2 className="text-2xl font-black text-ink-900 tracking-tight mb-4 pb-3 border-b border-ink-100">
                Qué datos pedimos y por qué
              </h2>
              <p className="text-ink-600 leading-relaxed mb-4">
                La fecha de inicio y la de egreso definen la antigüedad. La LCT redondea el último
                tramo: si la fracción supera tres meses, se cuenta un año más para el Art. 245. Un
                contrato del 15 de enero de 2020 al 15 de febrero de 2026 da seis años y un mes: la
                fracción no supera tres meses, así que la herramienta usa <strong>6 años</strong>.
              </p>
              <p className="text-ink-600 leading-relaxed mb-4">
                El “mejor salario mensual” no es el último recibo si hubo un mes más alto en el año.
                Es la remuneración mensual <em>normal y habitual</em> más elevada de los últimos
                doce meses. Incluí básico, extras que se reiteran, comisiones regulares y adicionales
                remunerativos. Dejá afuera viáticos con comprobante, reintegros y no remunerativos
                de convenio si tu caso los tiene. El detalle está en la guía del{' '}
                <Link href="/guias/mejor-sueldo-normal-habitual" className="text-brand-600 font-semibold hover:underline">
                  mejor sueldo normal y habitual
                </Link>
                .
              </p>
              <p className="text-ink-600 leading-relaxed">
                El tipo de egreso cambia el resultado de raíz. En despido <strong>sin causa</strong>{' '}
                entran Art. 245 y, si no hubo aviso, preaviso e integración. En{' '}
                <Link href="/guias/despido-con-causa" className="text-brand-600 font-semibold hover:underline">
                  despido con causa
                </Link>{' '}
                o{' '}
                <Link href="/guias/renuncia" className="text-brand-600 font-semibold hover:underline">
                  renuncia
                </Link>{' '}
                esos rubros quedan en cero; igual se estiman vacaciones y SAC proporcionales del
                período trabajado.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-ink-900 tracking-tight mb-4 pb-3 border-b border-ink-100">
                Ejemplo trabajado (mismo motor que el formulario)
              </h2>
              <p className="text-ink-600 leading-relaxed mb-4">
                Caso: ingreso el 15/01/2020, egreso el 15/02/2026, mejor sueldo bruto $1.500.000,
                despido sin causa, sin preaviso, régimen tradicional (casilla de reforma apagada).
              </p>
              <div className="border border-ink-100 rounded-card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-sand-100 text-left">
                    <tr>
                      <th className="px-4 py-3 font-bold text-ink-800">Rubro</th>
                      <th className="px-4 py-3 font-bold text-ink-800 text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {tradicional.breakdown.map((row) => (
                      <tr key={row.concept}>
                        <td className="px-4 py-3 text-ink-600">
                          {row.concept}
                          <span className="block text-xs text-ink-400">{row.description}</span>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-ink-900 whitespace-nowrap">
                          {formatCurrency(row.amount)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-brand-50">
                      <td className="px-4 py-3 font-black text-ink-900">Total estimado</td>
                      <td className="px-4 py-3 text-right font-black text-brand-600 whitespace-nowrap">
                        {formatCurrency(tradicional.total)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-ink-600 leading-relaxed mt-4">
                Si activás la simulación de la Ley 27.802, el mismo caso da{' '}
                <strong>{formatCurrency(reforma.total)}</strong> porque la herramienta reduce la base
                un 15% (modelo de conceptos variables). Ese porcentaje no está escrito así en la
                ley: es una aproximación del código. Además, el Art. 51 de la Ley 27.802 —que
                tocaba la base del Art. 245— fue suspendido por medida cautelar en marzo de 2026.
                Por eso el valor por defecto es el régimen tradicional. Más contexto en la{' '}
                <Link href="/guias/reforma-laboral-2026" className="text-brand-600 font-semibold hover:underline">
                  guía de la reforma
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-ink-900 tracking-tight mb-4 pb-3 border-b border-ink-100">
                Qué no incluye este cálculo
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-ink-600">
                <li>Horas extras, comisiones o plus del mes de egreso si no los metiste en el sueldo base.</li>
                <li>Multas por trabajo no registrado, diferencias salariales o daños morales.</li>
                <li>Topes de convenio o de la LCT cuando el sueldo supera el promedio de convenio.</li>
                <li>Embargos, cuotas alimentarias o descuentos de recibo (el resultado es bruto de rubros de egreso).</li>
                <li>Doble indemnización u otras normas especiales de un período puntual.</li>
              </ul>
              <Callout title="Trabajo en negro" variant="warning">
                Si no hubo alta en AFIP/ANSES, el reclamo no es “correr esta calculadora con un
                sueldo estimado y listo”. Hay rubros y pruebas distintas. Leé{' '}
                <Link href="/guias/trabajo-en-negro" className="font-semibold underline">
                  trabajo no registrado
                </Link>
                .
              </Callout>
            </section>

            <section>
              <h2 className="text-2xl font-black text-ink-900 tracking-tight mb-4 pb-3 border-b border-ink-100">
                Cómo leer el resultado
              </h2>
              <p className="text-ink-600 leading-relaxed mb-4">
                El total grande suma seis líneas. Si el preaviso figura en cero, o bien te avisaron
                con la anticipación legal, o el egreso no es un despido sin causa. La integración
                del mes solo aparece si te echaron antes del último día del mes calendario. Las
                vacaciones usan la escala de 14/21/28/35 días según antigüedad y el tramo del año
                hasta el egreso; el SAC usa los meses del semestre en curso.
              </p>
              <p className="text-ink-600 leading-relaxed">
                Después del número: controlá plazos (en principio, liquidación en cuatro días
                hábiles) y no firmes un acuerdo “en negro” sin homologación. El procedimiento está
                en{' '}
                <Link href="/guias/como-reclamar" className="text-brand-600 font-semibold hover:underline">
                  cómo reclamar
                </Link>{' '}
                y el mapa de rubros en la{' '}
                <Link href="/guias/indemnizacion-despido" className="text-brand-600 font-semibold hover:underline">
                  guía de indemnización
                </Link>
                .
              </p>
            </section>
          </article>
          <LegalDisclaimer extra="Los montos de ejemplo se generan con el mismo código que el formulario." />
        </div>
      </div>
    </>
  );
}
