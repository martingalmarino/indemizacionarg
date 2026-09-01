import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_CON_PREAVISO, EXAMPLE_SIN_CAUSA, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Preaviso laboral en Argentina',
  description:
    'Artículos 231 a 233 LCT: plazos de 1 y 2 meses, indemnización sustitutiva, integración del mes, licencia para buscar empleo y preaviso del trabajador.',
};

export default function PreavisoPage() {
  const sinAviso = runExample(EXAMPLE_SIN_CAUSA);
  const conAviso = runExample(EXAMPLE_CON_PREAVISO);

  return (
    <GuideLayout
      slug="preaviso"
      title="Preaviso laboral"
      highlight="plazos, sustitutiva e integración"
      description="El preaviso es tiempo de aviso, no un extra caprichoso. Si el empleador no lo otorga en un despido sin causa, se paga en dinero. Esta guía no vuelve a explicar el Art. 245."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#que-es', label: 'Qué es' },
        { href: '#plazos', label: 'Plazos Art. 231' },
        { href: '#sustitutiva', label: 'Sustitutiva' },
        { href: '#integracion', label: 'Integración del mes' },
        { href: '#trabajador', label: 'Si avisás vos' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="que-es" title="Para qué existe el preaviso">
        <p>
          El preaviso (Arts. 231 y ss. LCT) obliga a avisar la extinción con anticipación para que
          la otra parte se reorganice. En el despido, el trabajador busca empleo; en la renuncia, el
          empleador cubre el puesto. No se confunde con la indemnización por antigüedad: podés tener
          245 alto y preaviso en cero si te notificaron en tiempo y forma.
        </p>
      </GuideSection>

      <GuideSection id="plazos" title="Plazos cuando avisa el empleador">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-sand-100 rounded-btn px-4 py-4">
            <p className="text-sm font-semibold text-ink-700">Menos de 5 años de antigüedad</p>
            <p className="text-2xl font-black text-brand-600">1 mes</p>
          </div>
          <div className="bg-sand-100 rounded-btn px-4 py-4">
            <p className="text-sm font-semibold text-ink-700">5 años o más</p>
            <p className="text-2xl font-black text-brand-600">2 meses</p>
          </div>
        </div>
        <p>
          El cómputo corre desde el día siguiente al de la notificación. Un telegrama del 3 de marzo
          con un mes de preaviso no vence el 3 de abril a las 00:01 de forma mágica: hay que mirar
          el día correlativo y si cae hábil según la práctica del caso. Durante el preaviso
          trabajado, el Art. 183 LCT reconoce{' '}
          <strong>dos horas diarias</strong> (o un día semanal, según cómo se acuerde) para buscar
          trabajo, a cargo del empleador.
        </p>
        <Callout title="Período de prueba">
          La Ley 27.742 y idas y vueltas posteriores tocaron el preaviso en la prueba. No asumas
          “cero aviso” ni “un mes” sin mirar el texto vigente y tu fecha de ingreso. La guía de{' '}
          <Link href="/guias/periodo-de-prueba" className="font-semibold underline">
            período de prueba
          </Link>{' '}
          resume el escenario.
        </Callout>
      </GuideSection>

      <GuideSection id="sustitutiva" title="Indemnización sustitutiva (no te hicieron trabajar el aviso)">
        <p>
          Si el despido es sin causa y el empleador te corta el vínculo el mismo día, debe pagar el
          salario del período de preaviso omitido: un mes o dos, según antigüedad. Encima corre el
          SAC sobre ese preaviso (1/12). En el ejemplo de $1.500.000 y 6 años sin aviso, el preaviso
          de la calculadora es {formatCurrency(sinAviso.preaviso)} y el SAC sobre preaviso{' '}
          {formatCurrency(sinAviso.sacSobrePreaviso)}.
        </p>
        <p>
          Contraste: mismo espíritu pero con preaviso otorgado (ejemplo 01/06/2018–30/04/2026,
          $1.200.000). Preaviso e integración van a cero; el total baja a{' '}
          {formatCurrency(conAviso.total)} porque no se indemniza el aviso que sí se cumplió. El 245
          sigue.
        </p>
      </GuideSection>

      <GuideSection id="integracion" title="Integración del mes (Art. 233)">
        <p>
          Si el despido sin causa (y sin preaviso trabajado hasta fin de mes) cae a mitad de mes, se
          pagan los días que faltan hasta el último día del mes calendario, más el impacto en SAC
          cuando corresponde. La herramienta usa sueldo / 30 × días restantes. En el ejemplo del 15
          de febrero de 2026, febrero tiene 28 días: 13 días × ($1.500.000 / 30) ={' '}
          {formatCurrency(sinAviso.integrationMonth)}.
        </p>
        <p>
          No es “un mes extra” entero. Si te despiden el último día del mes, la integración es cero.
        </p>
      </GuideSection>

      <GuideSection id="trabajador" title="Cuando el preaviso lo da el trabajador">
        <p>
          En la renuncia también hay plazos de aviso (más cortos en la LCT para el trabajador). Si
          no los cumplís, el empleador puede descontar de la liquidación el equivalente. Eso no te
          hace perder vacaciones ni SAC ya ganados. Detalle del egreso voluntario:{' '}
          <Link href="/guias/renuncia" className="text-brand-600 font-semibold hover:underline">
            guía de renuncia
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Un WhatsApp cuenta como preaviso?',
              a: 'La notificación fehaciente clásica es telegrama laboral o carta documento. Un chat puede servir como indicio, no como reemplazo seguro. Si sos el trabajador, no dependas de un mensaje visto a las 23:50.',
            },
            {
              q: '¿Puedo tomarme las dos horas al final de la jornada?',
              a: 'La ley permite acordar el modo. Si el empleador se niega a toda licencia de búsqueda, eso se reclama; no dejes de ir a trabajar sin constancia.',
            },
            {
              q: '¿El preaviso se paga junto con el 245?',
              a: 'Van en el mismo recibo de egreso, en líneas distintas. No se “absorben” entre sí.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
