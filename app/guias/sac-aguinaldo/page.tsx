import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_CORTA_ANTIGUEDAD, EXAMPLE_SIN_CAUSA, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'SAC y aguinaldo proporcional al egreso',
  description:
    'Cómo se calcula el sueldo anual complementario cuando se termina el contrato y el SAC sobre preaviso, con ejemplos del motor de la calculadora.',
};

export default function SacPage() {
  const largo = runExample(EXAMPLE_SIN_CAUSA);
  const corto = runExample(EXAMPLE_CORTA_ANTIGUEDAD);

  return (
    <GuideLayout
      slug="sac-aguinaldo"
      title="SAC y aguinaldo proporcional"
      highlight="el semestre y el preaviso"
      description="El aguinaldo no se “pierde” porque te echen o renuncies. Se paga la parte del semestre en curso. Si además hay preaviso indemnizado, hay un SAC chico sobre ese preaviso."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#que-es', label: 'Qué es el SAC' },
        { href: '#egreso', label: 'Proporcional de egreso' },
        { href: '#preaviso', label: 'SAC sobre preaviso' },
        { href: '#ejemplos', label: 'Ejemplos' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="que-es" title="Dos veces al año, no un bono discrecional">
        <p>
          El sueldo anual complementario (Arts. 121 y ss. LCT) es un sueldo más, partido en dos
          cuotas: junio y diciembre. Cada cuota es la mitad de la mayor remuneración mensual
          devengada en el semestre. Al egreso no esperás a junio o diciembre: se liquida lo
          corrido del semestre.
        </p>
      </GuideSection>

      <GuideSection id="egreso" title="La regla que usa esta calculadora">
        <p>
          El motor toma el mes de egreso, ubica el semestre (enero–junio o julio–diciembre) y
          cuenta meses en ese semestre, con ajuste si el ingreso fue dentro del mismo semestre.
          Fórmula: <strong>(mejor sueldo × meses del semestre) / 12</strong>. No replica todas las
          doctrinas sobre “mejor remuneración del semestre vs. proporcional diario”; es una
          estimación mensual.
        </p>
        <Callout title="No es el Art. 245">
          El SAC proporcional se paga también en renuncia y en despido con causa. No lo mezcles
          con la indemnización por antigüedad. Ver{' '}
          <Link href="/guias/indemnizacion-despido" className="font-semibold underline">
            Art. 245
          </Link>
          .
        </Callout>
      </GuideSection>

      <GuideSection id="preaviso" title="SAC sobre preaviso">
        <p>
          Si el empleador paga indemnización sustitutiva de preaviso, corresponde el aguinaldo
          proporcional a ese período: preaviso / 12. Si el preaviso se trabajó, ese SAC ya va
          diluido en el salario del mes de aviso, no como línea extra de “preaviso no gozado”.
        </p>
      </GuideSection>

      <GuideSection id="ejemplos" title="Dos números del motor">
        <p>
          Egreso 15/02/2026, sueldo $1.500.000, sin causa y sin aviso: SAC proporcional{' '}
          {formatCurrency(largo.proportionalSAC)} (febrero = segundo mes del primer semestre) y SAC
          sobre preaviso {formatCurrency(largo.sacSobrePreaviso)} (dos meses de preaviso / 12).
        </p>
        <p>
          Egreso 20/08/2026, sueldo $800.000, 4 años computables, sin aviso: SAC proporcional{' '}
          {formatCurrency(corto.proportionalSAC)} (agosto es el segundo mes del segundo semestre) y
          SAC sobre un mes de preaviso {formatCurrency(corto.sacSobrePreaviso)}.
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿El SAC del egreso tiene descuentos de jubilación?',
              a: 'El SAC remunerativo habitual sí tributa aportes. El tratamiento del SAC sobre indemnización de preaviso es más técnico; mirá el recibo y consultá al liquidador.',
            },
            {
              q: '¿Me pueden pagar el SAC “incluido” en un monto único?',
              a: 'Pueden agrupar en un neto, pero el recibo debería desglosar. Un único número sin líneas impide controlar.',
            },
            {
              q: '¿Diciembre tiene SAC doble si me despiden el 20/12?',
              a: 'Se liquida el proporcional del semestre más, si corresponde, la cuota de diciembre ya devengada según el calendario de pago de la empresa. No dupliques a ojo.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
