import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Trabajo no registrado e indemnización',
  description:
    'Cómo estimar una base salarial sin recibos, qué no puede calcular este sitio y por qué el reclamo por trabajo en negro es más amplio que el Art. 245.',
};

export default function TrabajoEnNegroPage() {
  return (
    <GuideLayout
      slug="trabajo-en-negro"
      title="Trabajo no registrado"
      highlight="la calculadora no cierra el caso"
      description="Si no hubo alta, el problema no es solo “correr el 245 con un sueldo inventado”. Hay prueba de la relación, diferencias de aportes y, según el tramo normativo, sanciones específicas."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#prueba', label: 'Probar la relación' },
        { href: '#base', label: 'Estimar el sueldo' },
        { href: '#limites', label: 'Límites de este sitio' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="prueba" title="Primero existe el contrato, después la plata">
        <p>
          Sin recibo, la relación se prueba con testimonios, mensajes, fotos del lugar, horarios,
          pagos por transferencia a nombre de un tercero, uniformes, viajes. El juez tiene
          facultades amplias. Un número de esta web, solo, no acredita que trabajaste.
        </p>
        <p>
          La Ley 24.013 y normas complementarias preverían agravantes por falta de registración.
          La Ley de Bases 27.742 derogó o reformuló varias de esas multas. El escenario 2026 es
          mixto: hay juicios viejos, hay cautelares, hay CCT. No prometemos un “plus del 25%”
          automático.
        </p>
      </GuideSection>

      <GuideSection id="base" title="Cómo imaginar un sueldo para la calculadora">
        <p>
          Si cobrabas en efectivo, usá un promedio conservador de lo que realmente percibías en
          los últimos meses, no el sueldo de convenio más alto “por las dudas”. Si había una parte
          en blanco y otra en negro, el 245 se discute sobre la remuneración real, no solo sobre
          el recibo. La guía del{' '}
          <Link href="/guias/mejor-sueldo-normal-habitual" className="text-brand-600 font-semibold hover:underline">
            mejor sueldo
          </Link>{' '}
          explica qué es normal y habitual.
        </p>
        <Callout variant="warning" title="No subas un sueldo de fantasía">
          Inflar la base para “asustar” al empleador se vuelve en contra en una conciliación
          cuando no hay un solo testigo que respalde ese número.
        </Callout>
      </GuideSection>

      <GuideSection id="limites" title="Qué no va a devolver el formulario">
        <ul className="list-disc pl-5 space-y-2">
          <li>Multas de la 24.013 u otras normas de registración.</li>
          <li>Aportes jubilatorios retroactivos ni obra social.</li>
          <li>Horas extras sistemáticas no pagadas.</li>
          <li>Diferencias de categoría o de convenio.</li>
        </ul>
        <p>
          El resultado sirve como piso de 245 + rubros de egreso <em>como si</em> hubieras estado
          registrado con ese sueldo. El reclamo real se arma en{' '}
          <Link href="/guias/como-reclamar" className="text-brand-600 font-semibold hover:underline">
            cómo reclamar
          </Link>{' '}
          con un laboralista.
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Me pueden echar “porque estabas en negro” sin pagar nada?',
              a: 'La falta de registración es un problema del empleador, no una licencia para no indemnizar. El encuadre exacto depende de cómo se extinguió el vínculo y de la prueba.',
            },
            {
              q: '¿Sirve un acuerdo en efectivo sin recibo?',
              a: 'Es el peor de los mundos: no hay constancia y igual podés haber firmado una renuncia. Homologá o no firmes.',
            },
            {
              q: '¿La calculadora pide CUIL?',
              a: 'No. No hay que subir documentos. Todo corre en el navegador.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
