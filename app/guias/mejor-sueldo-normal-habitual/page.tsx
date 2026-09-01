import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Mejor sueldo normal y habitual para el Art. 245',
  description:
    'Qué remuneraciones entran en la base de la indemnización por despido, cuáles se discuten y cómo cargar el campo de la calculadora.',
};

export default function MejorSueldoPage() {
  return (
    <GuideLayout
      slug="mejor-sueldo-normal-habitual"
      title="Mejor sueldo normal y habitual"
      highlight="la base del Art. 245"
      description="La indemnización por año de servicio no se calcula sobre un sueldo inventado ni sobre el más bajo del año. Se calcula sobre la mejor remuneración mensual que sea normal y habitual. Esta página es el manual del campo más importante del formulario."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#normal', label: 'Normal y habitual' },
        { href: '#entra', label: 'Qué suele entrar' },
        { href: '#no-entra', label: 'Qué suele quedar afuera' },
        { href: '#carga', label: 'Cómo cargarlo' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="normal" title="Mejor, mensual, normal y habitual">
        <p>
          Cuatro adjetivos. <strong>Mejor</strong>: no el último mes si hubo uno más alto en los
          últimos doce. <strong>Mensual</strong>: se mensúa lo que se paga por quincena o por
          comisión. <strong>Normal y habitual</strong>: se reitera en el tiempo, no es un premio
          único de aniversario. Un bono de productividad que cobraste 11 de 12 meses pesa; uno
          solo de “cierre de un proyecto” se discute.
        </p>
        <p>
          La jurisprudencia llena bibliotecas con cada adicional de convenio. Esta guía no
          reemplaza el CCT de tu actividad.
        </p>
      </GuideSection>

      <GuideSection id="entra" title="Conceptos que habitualmente suman">
        <ul className="list-disc pl-5 space-y-2">
          <li>Sueldo básico de convenio o el pactado si es mayor.</li>
          <li>Horas extras si son reiteradas, no una guardia aislada.</li>
          <li>Comisiones de vendedores con continuidad.</li>
          <li>Adicionales remunerativos (título, zona, refrigerio sin rendición cuando se trata como salario).</li>
        </ul>
      </GuideSection>

      <GuideSection id="no-entra" title="Conceptos que suelen quedar afuera">
        <ul className="list-disc pl-5 space-y-2">
          <li>Viáticos con comprobante y reintegros de gasto real.</li>
          <li>Asignaciones familiares.</li>
          <li>Beneficios de salud o de comedor si no son remunerativos.</li>
          <li>Premios claramente ocasionales.</li>
        </ul>
        <Callout variant="warning" title="No remunerativo de recibo">
          Que el empleador imprima “no remunerativo” no cierra el debate. Muchos adicionales así
          etiquetados se consideran salario para el 245. No los borres del promedio sin mirar.
        </Callout>
      </GuideSection>

      <GuideSection id="carga" title="Qué número poner en la calculadora">
        <p>
          Agarrá los últimos doce recibos. Identificá el mes de mayor remuneración habitual (no el
          mes de vacaciones si distorsiona, salvo que ese sea tu patrón). Sumá los ítems
          remunerativos de ese mes. Ese es el input. Si tus comisiones varían, un promedio de los
          meses típicos es más honesto que el pico irrepetible.
        </p>
        <p>
          El modo “simular 27.802” recorta 15% de esa base. Es un modelo, no una lista de ítems.
          Contexto en la{' '}
          <Link href="/guias/reforma-laboral-2026" className="text-brand-600 font-semibold hover:underline">
            guía de reforma
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Uso el neto o el bruto?',
              a: 'Bruto. El neto ya tiene descuentos. El 245 se discute sobre remuneración, no sobre lo que te cayó en la cuenta después de la obra social.',
            },
            {
              q: '¿El SAC mensualizado se suma al sueldo de cada mes?',
              a: 'El SAC tiene su propio rubro al egreso. No dupliques el aguinaldo metiéndolo otra vez en la base mensual salvo que tu liquidador lo trate así por una razón concreta.',
            },
            {
              q: '¿Y si cobraba parte en negro?',
              a: 'La base real es lo que percibías. Probarlo es el tema de la guía de trabajo no registrado.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
