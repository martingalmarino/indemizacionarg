import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Período de prueba en Argentina',
  description:
    'Art. 92 bis LCT según Ley 27.742: plazos según tamaño de empresa, qué se liquida si te despiden en la prueba y qué no hace esta calculadora.',
};

export default function PeriodoPruebaPage() {
  return (
    <GuideLayout
      slug="periodo-de-prueba"
      title="Período de prueba"
      highlight="plazos de la Ley de Bases y liquidación"
      description="Durante la prueba el empleador puede extinguir sin indemnización del Art. 245. Eso no borra el sueldo, el SAC ni las vacaciones del tiempo trabajado, y los plazos de 3 meses de los textos viejos ya no son el mapa completo."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      toc={[
        { href: '#plazos', label: 'Duración' },
        { href: '#despido', label: 'Despido en la prueba' },
        { href: '#calculadora', label: 'Límite de la herramienta' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="plazos" title="Cuánto dura (Art. 92 bis, Ley 27.742)">
        <p>
          La Ley de Bases 27.742 alargó el período de prueba respecto de los tres meses clásicos.
          El esquema que se publicó, sujeto a convenio y a cambios posteriores, distingue por
          tamaño:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Empleadores de más de 100 trabajadores: hasta 6 meses.</li>
          <li>De 6 a 100: hasta 8 meses.</li>
          <li>Hasta 5 trabajadores: hasta 1 año.</li>
        </ul>
        <p>
          El convenio colectivo puede mejorar (acortar) la prueba a favor del trabajador. Un
          contrato que dice “prueba de 18 meses” choca con el tope legal. La registración sigue
          siendo obligatoria desde el día uno: la prueba no es trabajo en negro legalizado.
        </p>
        <Callout variant="warning" title="Reforma 27.802">
          La Ley 27.802 también rozó preaviso en la prueba; varios artículos quedaron bajo
          cautelar. No mezcles titulares. Partí de 27.742 + tu CCT y preguntale al abogado si tu
          fecha de ingreso cae en una ventana rara. Ver{' '}
          <Link href="/guias/reforma-laboral-2026" className="font-semibold underline">
            reforma 2026
          </Link>
          .
        </Callout>
      </GuideSection>

      <GuideSection id="despido" title="Si te despiden dentro del plazo">
        <p>
          No corresponde Art. 245 por el instituto de la prueba (siempre que el plazo legal no se
          haya vencido y no haya un fraude: contratos encadenados, “prueba” eterna). Sí corresponde
          liquidar días trabajados, SAC y vacaciones proporcionales. El preaviso en la prueba es el
          punto más movedizo: no lo des por sentado ni por inexistente sin mirar la norma del día
          del distracto.
        </p>
        <p>
          Si el empleador te mantiene después de vencida la prueba, el contrato queda definitivo y
          el próximo despido sin causa ya abre el 245.
        </p>
      </GuideSection>

      <GuideSection id="calculadora" title="Qué no hace este sitio">
        <p>
          La calculadora no pregunta “¿estás en prueba?” ni el tamaño de la empresa. Si ponés
          fechas de 45 días y “despido sin causa”, te va a calcular un 245 de un año por el
          redondeo de fracción, que puede ser incorrecto para un egreso en prueba. En ese caso
          usá el tipo de egreso con causa o renuncia solo como truco para anular el 245, o
          ignorá esa línea y quedate con SAC y vacaciones. Es una limitación explícita, no un
          olvido.
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Me tienen que registrar en la prueba?',
              a: 'Sí. Alta temprana y obra social. Si no hubo alta, no es “prueba”: es trabajo no registrado, con otro reclamo.',
            },
            {
              q: '¿Puedo estar de licencia en la prueba?',
              a: 'Las contingencias (enfermedad inculpable, etc.) tienen régimen propio. No asumas que una licencia “congela” o “quema” la prueba sin asesoramiento.',
            },
            {
              q: '¿Un segundo contrato con el mismo empleador reinicia la prueba?',
              a: 'En general no. Encadenar contratos para reiniciar la prueba es el fraude típico que los jueces recortan.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
