import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { RubrosDiagram } from '@/components/guide/RubrosDiagram';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_SIN_CAUSA, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Indemnización por despido sin causa en Argentina',
  description:
    'Guía del Art. 245 LCT: cómo se cuentan los años, qué se suma además de la antigüedad y un ejemplo con el motor de la calculadora.',
};

export default function GuiaIndemnizacionPage() {
  const ex = runExample(EXAMPLE_SIN_CAUSA);

  return (
    <GuideLayout
      slug="indemnizacion-despido"
      title="Indemnización por despido sin causa"
      highlight="cómo se arma el Art. 245"
      description="El despido sin justa causa es legal en Argentina, pero no es gratis para el empleador. Esta guía cubre la indemnización por antigüedad y cómo encaja con el resto de la liquidación, sin repetir las páginas de preaviso o vacaciones."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#que-es', label: 'Qué es' },
        { href: '#antiguedad', label: 'Art. 245 y redondeo' },
        { href: '#mapa', label: 'Mapa de rubros' },
        { href: '#ejemplo', label: 'Ejemplo' },
        { href: '#no-corresponde', label: 'Cuándo no aplica' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="que-es" title="Qué es (y qué no es) esta indemnización">
        <p>
          El artículo 245 de la Ley de Contrato de Trabajo obliga al empleador que extingue el
          contrato sin justa causa a pagar una indemnización equivalente a un mes de sueldo por
          cada año de servicio o fracción mayor a tres meses. La base es la mejor remuneración
          mensual, normal y habitual. No es un “daño moral” ni un premio: es la consecuencia legal
          de despedir sin invocar (o sin probar) una causa.
        </p>
        <p>
          En la liquidación de egreso esa línea convive con otros créditos que existen aunque no
          haya despido: sueldo del mes, SAC y vacaciones. El mapa está más abajo; el detalle de
          cada rubro accesorio está en su guía.
        </p>
      </GuideSection>

      <GuideSection id="antiguedad" title="Cómo se cuentan los años (Art. 245)">
        <p>
          Se toma el tiempo corrido desde el inicio real de la relación —aunque el alta sea
          posterior— hasta el día del distracto. La fracción del último año: más de tres meses se
          redondea hacia arriba; tres meses o menos, no. Ejemplo de esta herramienta: 15/01/2020 a
          15/02/2026 = 6 años y 1 mes → <strong>6 años</strong> para el 245.
        </p>
        <p>
          El piso histórico de un mes de sueldo cuando hay derecho a indemnización se discute en
          doctrina si la antigüedad computable queda en cero; en la práctica, superado el período
          de prueba, casi siempre hay al menos un año computable o una fracción que redondea. El
          período de prueba es otro régimen:{' '}
          <Link href="/guias/periodo-de-prueba" className="text-brand-600 font-semibold hover:underline">
            ver esa guía
          </Link>
          .
        </p>
        <Callout title="Tope y convenio">
          El Art. 245 contempla un tope ligado al promedio de las remuneraciones de convenio. Esta
          calculadora no aplica topes ni CCT: si tu sueldo está muy por encima del promedio de
          actividad, el número de acá puede quedar alto respecto de lo que un juez o un acuerdo
          homologado terminen reconociendo.
        </Callout>
      </GuideSection>

      <GuideSection id="mapa" title="Cómo se relaciona con el resto de la liquidación">
        <RubrosDiagram />
        <p>
          Preaviso e integración se explican en{' '}
          <Link href="/guias/preaviso" className="text-brand-600 font-semibold hover:underline">
            preaviso laboral
          </Link>
          . Vacaciones, en{' '}
          <Link href="/guias/vacaciones-no-gozadas" className="text-brand-600 font-semibold hover:underline">
            vacaciones no gozadas
          </Link>
          . SAC, en{' '}
          <Link href="/guias/sac-aguinaldo" className="text-brand-600 font-semibold hover:underline">
            aguinaldo proporcional
          </Link>
          . La base salarial, en{' '}
          <Link href="/guias/mejor-sueldo-normal-habitual" className="text-brand-600 font-semibold hover:underline">
            mejor sueldo
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="ejemplo" title="Ejemplo con el motor de la calculadora">
        <p>
          Ingreso 15/01/2020, egreso 15/02/2026, mejor sueldo $1.500.000, sin causa y sin preaviso.
          Antigüedad computable: {ex.seniorityYearsComputed} años. Total estimado:{' '}
          <strong>{formatCurrency(ex.total)}</strong>. De ese total, el Art. 245 es{' '}
          {formatCurrency(ex.antiguedadCompensation)} (6 × $1.500.000). El resto son preaviso, SAC
          sobre preaviso, integración, vacaciones y SAC del semestre.
        </p>
        <p>
          Reproducilo en la{' '}
          <Link href="/calculadora-indemnizacion" className="text-brand-600 font-semibold hover:underline">
            calculadora
          </Link>{' '}
          con esos mismos datos.
        </p>
      </GuideSection>

      <GuideSection id="no-corresponde" title="Cuándo el 245 no corre">
        <ul className="list-disc pl-5 space-y-2">
          <li>Renuncia del trabajador (salvo simulación o acuerdo mal armado).</li>
          <li>Despido con justa causa que se sostiene (Art. 242).</li>
          <li>Período de prueba, con los matices de duración de la Ley 27.742.</li>
          <li>Algunos vencimientos de plazo fijo, si no hubo fraude de contratación sucesiva.</li>
        </ul>
        <p>
          Si el empleador invocó causa y vos no la compartís, el reclamo típico es la{' '}
          <em>conversión</em> a despido sin causa. Eso no lo resuelve una calculadora.
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿El 245 paga Ganancias?',
              a: 'Las indemnizaciones por despido suelen estar exentas de Impuesto a las Ganancias hasta los parámetros de AFIP. El SAC y las vacaciones del egreso pueden tener otro tratamiento. Confirmalo con el contador o el liquidador; esta web no hace liquidación impositiva.',
            },
            {
              q: '¿Me pueden pagar el 245 en cuotas?',
              a: 'El crédito es exigible. Acuerdos en cuotas aparecen en homologaciones, no como regla legal del artículo 245. Si te proponen firmar “el lunes te paso”, pedí asesoramiento antes de firmar el finiquito.',
            },
            {
              q: '¿Sirve el resultado para un telegrama?',
              a: 'Sirve como piso de conversación. El telegrama y el SECLO se tratan en la guía de reclamo. No copies el total de la web como si fuera una pericia.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
