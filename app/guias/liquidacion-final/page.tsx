import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Liquidación final en Argentina',
  description:
    'Qué debe incluir el recibo de egreso, plazos de pago, descuentos habituales, homologación y una lista para controlar que no falte un rubro.',
};

export default function LiquidacionFinalPage() {
  return (
    <GuideLayout
      slug="liquidacion-final"
      title="Liquidación final"
      highlight="el recibo de egreso, no solo el Art. 245"
      description="La liquidación final es el documento y el pago con el que se cierra la relación. Mezcla sueldo del mes, haberes no indemnizatorios e indemnizaciones. Esta página se centra en el control del recibo, no en repetir las fórmulas de cada rubro."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#que-es', label: 'Qué es' },
        { href: '#plazo', label: 'Plazo de pago' },
        { href: '#recibo', label: 'Qué mirar en el recibo' },
        { href: '#descuentos', label: 'Descuentos' },
        { href: '#firma', label: 'Firma y homologación' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="que-es" title="Liquidación final no es sinónimo de indemnización">
        <p>
          Aunque en el habla cotidiana se dice “me liquidaron”, el recibo de egreso suele tener
          dos familias de conceptos. De un lado, créditos que se pagan en cualquier distracto:
          días trabajados del mes, horas extras de ese mes, comisiones, SAC proporcional, vacaciones
          no gozadas. Del otro, las indemnizaciones del despido sin causa (245, preaviso,
          integración). Si renunciás, la primera familia sigue; la segunda no.
        </p>
        <p>
          Para armar los montos de indemnización usá la{' '}
          <Link href="/calculadora-indemnizacion" className="text-brand-600 font-semibold hover:underline">
            calculadora
          </Link>{' '}
          y las guías de cada rubro. Acá el problema es otro: que el PDF o el papel que te hacen
          firmar coincida con la realidad y no te deje un crédito sin reclamar.
        </p>
      </GuideSection>

      <GuideSection id="plazo" title="Cuándo tiene que estar el dinero">
        <p>
          El artículo 255 bis de la LCT y la práctica habitual marcan que los haberes del distracto
          se abonan dentro de los <strong>cuatro días hábiles</strong> de extinguido el contrato.
          El incumplimiento habilita interpelar (telegrama) e intereses. El “te pago cuando pueda”
          no es una prórroga legal.
        </p>
        <Callout variant="warning" title="Transferencia parcial">
          Un depósito de “algo” no cierra el débito si falta el recibo desglosado o si el total no
          cubre todos los rubros. Conservá el comprobante bancario y pedí el detalle.
        </Callout>
      </GuideSection>

      <GuideSection id="recibo" title="Lista de control del recibo">
        <ol className="list-decimal pl-5 space-y-2">
          <li>Datos de empleador, CUIT, convenio y categoría: que coincidan con tus recibos anteriores.</li>
          <li>Período: mes de egreso y días realmente trabajados (no un mes entero si saliste el día 10).</li>
          <li>SAC: semestre en curso, no “todo el año” ni un número redondo sin base.</li>
          <li>
            Vacaciones: días según escala y tramo del año. Si el número es 14 días de dinero con 12
            años de antigüedad, está mal la escala.
          </li>
          <li>Si hubo despido sin causa: línea de antigüedad y, si no te preavisaron, preaviso e integración.</li>
          <li>Neto a cobrar versus lo que cayó en la cuenta.</li>
        </ol>
        <p>
          Las fórmulas de vacaciones y SAC están en sus guías. No las copiamos acá a propósito: si
          el recibo no cierra, contrastá contra esas páginas y contra tu mejor sueldo.
        </p>
      </GuideSection>

      <GuideSection id="descuentos" title="Descuentos que aparecen (y los que no deberían)">
        <p>
          Es habitual ver aportes de jubilación, obra social y cuota sindical sobre los haberes
          remunerativos del mes y, con matices, sobre SAC. Las indemnizaciones del 245 y el
          preaviso indemnizatorio tienen otro tratamiento: no se les aplican los mismos descuentos
          de un sueldo ordinario. Si te descuentan 17% de “jubilación” sobre el Art. 245, cuestionalo.
        </p>
        <p>
          Anticipos, préstamos de la empresa o el famoso “faltante de caja” tienen que estar
          documentados. Un descuento sorpresa el día del egreso es una bandera roja.
        </p>
      </GuideSection>

      <GuideSection id="firma" title="Firmar no es lo mismo que homologar">
        <p>
          Firmar el recibo “en conformidad” en la oficina, sin Ministerio ni SECLO, se discute
          cuando el trabajador alega vicio o un pago miserable. La vía segura para un acuerdo que
          cierre el conflicto es la <strong>homologación</strong> (Ministerio / autoridad local o
          SECLO). Un PDF firmado en el estacionamiento no te da la misma cobertura.
        </p>
        <p>
          El procedimiento de reclamo —telegrama, conciliación, demanda— está en{' '}
          <Link href="/guias/como-reclamar" className="text-brand-600 font-semibold hover:underline">
            cómo reclamar la indemnización
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Puedo cobrar y reclamar la diferencia después?',
              a: 'A veces se cobra “a cuenta” y se deja constancia. Firmar “saldo de todo reclamo” sin homologación es más riesgoso. Un laboralista arma la reserva.',
            },
            {
              q: '¿El empleador puede retener el certificado de trabajo?',
              a: 'El certificado de trabajo y las constancias de aportes son obligaciones autónomas. Retenerlos para presionar la firma del finiquito es una mala práctica; se intimida por separado.',
            },
            {
              q: '¿Qué hago si el recibo dice “despido con causa” y yo no estoy de acuerdo?',
              a: 'No conviertas esa leyenda en un acuerdo. Conservá la carta de despido y leé la guía de despido con causa. El recibo no prueba la justa causa por sí solo.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
