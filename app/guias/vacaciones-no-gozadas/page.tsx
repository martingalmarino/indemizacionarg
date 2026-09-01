import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_CORTA_ANTIGUEDAD, EXAMPLE_SIN_CAUSA, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Vacaciones no gozadas en la liquidación',
  description:
    'Escala de 14, 21, 28 y 35 días, proporcional del año de egreso y cómo la calculadora convierte esos días a pesos.',
};

export default function VacacionesPage() {
  const seisAnios = runExample(EXAMPLE_SIN_CAUSA);
  const cuatroAnios = runExample(EXAMPLE_CORTA_ANTIGUEDAD);

  return (
    <GuideLayout
      slug="vacaciones-no-gozadas"
      title="Vacaciones no gozadas"
      highlight="escala, proporcional y plata"
      description="Al egreso se pagan los días de vacaciones del año en curso que no llegaste a tomar, según la escala del Art. 150 LCT. No es lo mismo 14 días con dos años de casa que 35 con veinticinco."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#escala', label: 'Escala' },
        { href: '#proporcional', label: 'Proporcional' },
        { href: '#pesos', label: 'De días a pesos' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="escala" title="Días por año de antigüedad">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { ant: 'Hasta 5 años', dias: '14' },
            { ant: '5 a 10', dias: '21' },
            { ant: '10 a 20', dias: '28' },
            { ant: '20 o más', dias: '35' },
          ].map((r) => (
            <div key={r.ant} className="bg-sand-100 rounded-btn px-3 py-3 text-center">
              <p className="text-xs text-ink-500 font-semibold mb-1">{r.ant}</p>
              <p className="text-xl font-black text-brand-600">{r.dias} días</p>
            </div>
          ))}
        </div>
        <p>
          La escala mira la antigüedad al 31 de diciembre del año que genera el crédito, con
          matices jurisprudenciales en el año del distracto. Esta herramienta usa los años
          computados al egreso para elegir 14/21/28/35. Un CCT puede mejorar la escala, no
          empeorarla.
        </p>
      </GuideSection>

      <GuideSection id="proporcional" title="El año que se corta">
        <p>
          Si salís en agosto, no cobrás el paquete entero de vacaciones de ese año: cobrás la
          parte proporcional a los meses trabajados. El motor hace (días de escala × meses del
          año transcurridos) / 12. Enero a agosto cuenta 8 meses. Un egreso el 15 de febrero
          cuenta 2 meses, no 1,5: es un modelo mensual, no diario.
        </p>
        <Callout title="Vacaciones vencidas de años anteriores">
          Si te adeudan un período anterior no gozado, eso es un crédito aparte (a veces con
          recargos). La calculadora no suma “vacaciones viejas”: solo el proporcional del año de
          egreso. Revisá recibos de años previos.
        </Callout>
      </GuideSection>

      <GuideSection id="pesos" title="Cómo se pasa a dinero acá">
        <p>
          Se usa (sueldo / 25) × días proporcionales, una convención habitual de “días hábiles
          del mes” para vacaciones. No es la única fórmula que existe en liquidaciones
          profesionales (hay quien usa 30). Por eso el número puede diferir unos pesos del recibo
          de un estudio.
        </p>
        <p>
          Ejemplo 6 años, egreso febrero, $1.500.000: escala 21 días, 2 meses →{' '}
          {formatCurrency(seisAnios.proportionalVacation)}. Ejemplo 4 años, egreso agosto,
          $800.000: escala 14 días, 8 meses → {formatCurrency(cuatroAnios.proportionalVacation)}.
        </p>
        <p>
          El recibo de egreso se controla en{' '}
          <Link href="/guias/liquidacion-final" className="text-brand-600 font-semibold hover:underline">
            liquidación final
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Puedo tomarme las vacaciones en vez de cobrarlas?',
              a: 'Al distracto lo usual es pagarlas. Un acuerdo para “tomártelas” después de extinguido el contrato es raro y frágil. El crédito se vuelve dinero.',
            },
            {
              q: '¿El plus vacacional de convenio está incluido?',
              a: 'No. Si tu CCT tiene un plus porcentual sobre vacaciones, sumalo a mano o pedí que figure en el recibo.',
            },
            {
              q: '¿Las vacaciones pagan aportes?',
              a: 'El rubro de vacaciones no gozadas en el egreso suele tratarse como remuneratorio. Mirá el descuento en el recibo; no es el mismo paquete que el 245.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
