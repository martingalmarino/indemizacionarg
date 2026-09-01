import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_RENUNCIA, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Renuncia laboral: qué se cobra en la liquidación',
  description:
    'Cómo notificar la renuncia, qué rubros se pagan sí o sí y por qué no corresponde el Art. 245 ni el preaviso del empleador.',
};

export default function RenunciaPage() {
  const ex = runExample(EXAMPLE_RENUNCIA);

  return (
    <GuideLayout
      slug="renuncia"
      title="Renuncia y liquidación"
      highlight="lo que sí se cobra cuando te vas vos"
      description="Renunciar no es “irse con las manos vacías”. Vacías quedan las indemnizaciones del despido. El mes, el SAC y las vacaciones se pagan igual."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#notificar', label: 'Cómo notificar' },
        { href: '#rubros', label: 'Qué se cobra' },
        { href: '#ejemplo', label: 'Ejemplo' },
        { href: '#presion', label: 'Renuncia presionada' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="notificar" title="Telegrama, no un audio">
        <p>
          La renuncia se comunica de forma fehaciente. El canal clásico es el telegrama laboral
          gratuito en Correo Argentino. Un “el viernes no vengo más” por WhatsApp genera pelea
          sobre la fecha y sobre si hubo abandono. Indicá el último día de trabajo y pedí la
          liquidación y los certificados.
        </p>
        <p>
          El trabajador también debe preavisar (plazos de la LCT, más cortos que los del empleador).
          Si no lo hacés, pueden descontar de tu liquidación el equivalente. No te descuentan el
          245 porque el 245 no existía en este distracto.
        </p>
      </GuideSection>

      <GuideSection id="rubros" title="Qué entra y qué no">
        <p>
          Entra: días del mes, adicionales devengados, SAC proporcional, vacaciones no gozadas. No
          entra: Art. 245, preaviso a cargo de la empresa, integración del mes por despido. Si el
          empleador te ofrece “una compensación extra” para que te vayas, eso es un acuerdo: que
          quede escrito y, si cierra el conflicto, homologado. Ver{' '}
          <Link href="/guias/como-reclamar" className="text-brand-600 font-semibold hover:underline">
            cómo reclamar
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="ejemplo" title="Ejemplo en el motor">
        <p>
          Ingreso 10/04/2019, egreso 30/06/2026, $950.000, tipo “renuncia”. Total estimado:{' '}
          <strong>{formatCurrency(ex.total)}</strong>, compuesto solo por vacaciones y SAC (el 30
          de junio no deja días de integración y no hay 245). Cambiá el tipo a “sin causa” en la
          calculadora y vas a ver el salto del 245: esa es la diferencia económica entre irte y que
          te echen.
        </p>
      </GuideSection>

      <GuideSection id="presion" title="“Renunciá o te despido con causa”">
        <p>
          Si la renuncia es el resultado de una amenaza, se puede discutir la nulidad y reclamar
          como despido. Es un caso de prueba (mensajes, testigos, timing). No uses esta web como
          prueba; usala para saber cuánto estaba en juego.
        </p>
        <Callout title="Acuerdo de partes">
          Un distracto por mutuo acuerdo no es una renuncia silenciosa. Tiene forma y, para
          tranquilidad de ambos, homologación. Si te hacen firmar “renuncia” con un cheque extra
          en negro, el riesgo es tuyo.
        </Callout>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Puedo retractarme?',
              a: 'Una vez comunicada en forma, la retractación necesita acuerdo del empleador. No asumas que un segundo telegrama borra el primero.',
            },
            {
              q: '¿Cobro seguro de desempleo?',
              a: 'El Fondo Nacional de Empleo está pensado para despido sin causa, no para renuncia voluntaria. Confirmá requisitos vigentes en ANSES.',
            },
            {
              q: '¿Me pueden hacer devolver capacitación?',
              a: 'Solo si hay un pacto válido y proporcional. Un descuento sorpresa el día del egreso se cuestiona en el recibo.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
