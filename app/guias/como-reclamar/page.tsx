import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Cómo reclamar la indemnización por despido',
  description:
    'Telegrama laboral, plazos, SECLO o autoridad local, homologación y demanda. El procedimiento, no las fórmulas de cálculo.',
};

export default function ComoReclamarPage() {
  return (
    <GuideLayout
      slug="como-reclamar"
      title="Cómo reclamar la indemnización"
      highlight="telegrama, SECLO y juicio"
      description="Esta guía no recalcula el Art. 245. Ordena los pasos si el dinero no aparece o si el recibo no cierra, y avisa los plazos que suelen cortar el reclamo."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#plazo', label: 'Prescripción' },
        { href: '#telegrama', label: 'Telegrama' },
        { href: '#seclo', label: 'Conciliación' },
        { href: '#juicio', label: 'Demanda' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="plazo" title="El reloj de dos años">
        <p>
          El crédito laboral prescribe, en la regla general de la LCT, a los <strong>dos años</strong>.
          El despido no “congela” el tiempo. Esperar a que el empleador se apiade suele ser la
          forma más cara de perder el 245. Hay actos que interrumpen o suspenden; eso lo mira el
          abogado, no un artículo web.
        </p>
      </GuideSection>

      <GuideSection id="telegrama" title="Paso 1: intimar por escrito">
        <p>
          El telegrama laboral (gratuito para el trabajador en el correo, con DNI) deja constancia
          de la fecha y del reclamo. Se intima el pago de la liquidación, se impugna una causa si
          hace falta, se pide el certificado de trabajo. No hace falta pegar el total de esta
          calculadora; alcanza con reclamar los rubros y “lo que en derecho corresponda”.
        </p>
        <Callout title="No esperes la respuesta perfecta">
          El silencio o un “no te debo nada” ya habilitan el siguiente paso. No hace falta un
          debate por WhatsApp de tres meses.
        </Callout>
      </GuideSection>

      <GuideSection id="seclo" title="Paso 2: conciliación (CABA y el resto del país)">
        <p>
          En la Ciudad de Buenos Aires el paso previo clásico es el SECLO (Servicio de
          Conciliación Laboral Obligatoria). En provincias hay equivalentes o se va más directo a
          fuero. Ahí se puede homologar un acuerdo con efecto de cosa juzgada. Un arreglo “en el
          bar” no tiene ese efecto.
        </p>
        <p>
          Llevá recibos, telegramas y una estimación (esta web sirve de orden de magnitud). El
          conciliador no es tu abogado. En CABA el trabajador suele patrocinarse; en otras
          jurisdicciones las reglas cambian.
        </p>
      </GuideSection>

      <GuideSection id="juicio" title="Paso 3: demanda">
        <p>
          Si no hay acuerdo, se demanda. Los tiempos se miden en años, no en semanas. Hay
          intereses y actualización según el criterio del fuero (otro campo minado después de las
          reformas de 2024–2026). Nadie debería firmar un desistimiento total a cambio de un 20%
          del 245 sin entender qué está dejando.
        </p>
        <p>
          Para armar el número de negociación, volvé a la{' '}
          <Link href="/calculadora-indemnizacion" className="text-brand-600 font-semibold hover:underline">
            calculadora
          </Link>{' '}
          y a la{' '}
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
              q: '¿Necesito abogado para el telegrama?',
              a: 'No es obligatorio. Para el SECLO y el juicio, sí o casi sí. Un telegrama mal redactado (admitir una causa, firmar un saldo) duele más que no mandarlo.',
            },
            {
              q: '¿Puedo grabar la reunión con RR.HH.?',
              a: 'La prueba ilícita se discute. Lo seguro es no firmar bajo presión y documentar por escrito después.',
            },
            {
              q: '¿El Ministerio reemplaza al juez?',
              a: 'La inspección y la conciliación administrativa no son una sentencia. Útiles, no definitivas.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
