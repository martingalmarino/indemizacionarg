import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_CON_CAUSA, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Despido con causa: qué se cobra igual',
  description:
    'Justa causa del Art. 242 LCT, carta de despido, qué rubros se pagan de todos modos y por qué el 245 queda en cero si la causa se sostiene.',
};

export default function DespidoConCausaPage() {
  const ex = runExample(EXAMPLE_CON_CAUSA);

  return (
    <GuideLayout
      slug="despido-con-causa"
      title="Despido con causa"
      highlight="qué se pierde y qué se cobra igual"
      description="La justa causa no borra todo el crédito laboral. Borra, si se prueba, la indemnización por antigüedad y el preaviso a cargo del empleador. El sueldo, el SAC y las vacaciones del tiempo trabajado siguen."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#causa', label: 'Qué es justa causa' },
        { href: '#carta', label: 'La carta de despido' },
        { href: '#que-se-paga', label: 'Qué se paga igual' },
        { href: '#ejemplo', label: 'Ejemplo en la calculadora' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="causa" title="Justa causa no es “no me caés bien”">
        <p>
          El Art. 242 LCT exige una injuria que haga imposible continuar el vínculo. Tiene que ser
          grave, contemporánea y proporcionada. Llegar tarde una vez no alcanza; un hurto
          comprobado o agresiones graves suelen alcanzar. Entre los extremos hay una zona gris
          (uso del celular, “pérdida de confianza”, discusiones) que termina en conciliación o en
          juicio.
        </p>
        <p>
          El empleador tiene la carga de probar los hechos. Si no los prueba, el despido se trata
          como sin causa y reaparecen el 245 y el preaviso.
        </p>
      </GuideSection>

      <GuideSection id="carta" title="Leé la carta como si fuera una demanda">
        <p>
          La comunicación debe describir los hechos con un mínimo de precisión. Un telegrama que
          dice “incumplimiento de deberes” sin fecha ni episodio concreto es débil. Guardá el sobre,
          el texto y los recibos de ese mes. No firmes un descargo que te haga admitir lo que no
          pasó.
        </p>
        <Callout variant="warning" title="Abandono de trabajo">
          El “abandono” exige intimación previa a retomar y un plazo razonable. Si te enfermaste y
          no te tomaron el certificado, no asumas que perdiste el 245.
        </Callout>
      </GuideSection>

      <GuideSection id="que-se-paga" title="Qué entra en la liquidación aunque la causa se sostenga">
        <ul className="list-disc pl-5 space-y-2">
          <li>Días trabajados del mes de egreso y adicionales de ese período.</li>
          <li>SAC proporcional del semestre.</li>
          <li>Vacaciones no gozadas (proporcional del año).</li>
          <li>Horas extras o comisiones ya devengadas.</li>
        </ul>
        <p>
          No entra el Art. 245 ni la sustitutiva de preaviso del empleador. El recibo de egreso
          sigue existiendo: ver{' '}
          <Link href="/guias/liquidacion-final" className="text-brand-600 font-semibold hover:underline">
            liquidación final
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="ejemplo" title="Cómo lo modela esta calculadora">
        <p>
          Caso: 01/09/2021–10/03/2026, $1.100.000, tipo “despido con causa”. El motor pone en cero
          antigüedad, preaviso, SAC sobre preaviso e integración. Deja vacaciones y SAC. Total:{' '}
          <strong>{formatCurrency(ex.total)}</strong>. Si en el mismo formulario cambiás a “sin
          causa”, el total salta porque reaparecen 245 y aviso. Esa diferencia es, groso modo, lo
          que está en disputa cuando impugnás la causa.
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Me pueden despedir con causa por un grupo de WhatsApp?',
              a: 'Depende del contenido, de si era un canal laboral y de la proporcionalidad. No hay una regla mágica. Un laboralista mira los mensajes y el historial disciplinario.',
            },
            {
              q: '¿Si acepto la causa cobro más rápido?',
              a: 'Cobrás antes los rubros no indemnizatorios, a costa de cerrar el 245. Eso solo tiene sentido si la causa es sólida o si el acuerdo homologado te compensa.',
            },
            {
              q: '¿El período de prueba es “con causa”?',
              a: 'No. Es otro instituto: se extingue sin 245 por la prueba misma, no porque haya injuria. Ver la guía de período de prueba.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
