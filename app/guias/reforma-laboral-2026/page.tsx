import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideLayout, GuideSection } from '@/components/GuideLayout';
import { Callout } from '@/components/guide/Callout';
import { FaqAccordion } from '@/components/guide/FaqAccordion';
import { CONTENT_UPDATED, CONTENT_UPDATED_ISO } from '@/lib/guides';
import { EXAMPLE_SIN_CAUSA, EXAMPLE_SIN_CAUSA_REFORM, runExample } from '@/lib/examples';
import { formatCurrency } from '@/lib/calc';

export const metadata: Metadata = {
  title: 'Reforma laboral 2026 (Ley 27.802) e indemnización',
  description:
    'Qué es la Ley de Modernización Laboral 27.802, qué pasó con la cautelar de marzo de 2026 sobre el Art. 245 y cómo interpretar el modo comparación de la calculadora.',
};

export default function ReformaPage() {
  const tradicional = runExample(EXAMPLE_SIN_CAUSA);
  const simulado = runExample(EXAMPLE_SIN_CAUSA_REFORM);

  return (
    <GuideLayout
      slug="reforma-laboral-2026"
      title="Reforma laboral 2026"
      highlight="Ley 27.802, cautelar y la calculadora"
      description="No presentamos la reforma como si el Art. 245 nuevo estuviera aplicando en silencio. Hubo una ley, hubo una suspensión judicial de varios artículos, y hay un modo opcional en la herramienta que simula una base más chica."
      updated={CONTENT_UPDATED}
      updatedIso={CONTENT_UPDATED_ISO}
      badge="Estado normativo"
      toc={[
        { href: '#ley', label: 'Qué es la 27.802' },
        { href: '#cautelar', label: 'Cautelar de 2026' },
        { href: '#calculadora', label: 'Qué hace el 15%' },
        { href: '#bases', label: 'Otras reformas (27.742)' },
        { href: '#faq', label: 'Preguntas' },
      ]}
    >
      <GuideSection id="ley" title="La ley existe; no todo está operativo">
        <p>
          En 2026 el Congreso sancionó la Ley 27.802 de “modernización laboral”. Entre otros temas,
          el artículo 51 modificaba el 245 de la LCT: la base de la indemnización por despido sin
          causa dejaba afuera, en la redacción nueva, el SAC y ciertos premios no mensuales, y se
          discutía un esquema de topes distinto. Eso es lo que mucha prensa resumió como “baja la
          indemnización”.
        </p>
        <p>
          Esta web, antes de septiembre de 2026, hablaba de “Reforma 2026” como si esa base nueva
          ya fuera el default. Eso era inexacto para el lector y malo para la confianza del sitio.
        </p>
      </GuideSection>

      <GuideSection id="cautelar" title="La cautelar de marzo de 2026">
        <p>
          El 30 de marzo de 2026, el Juzgado Nacional de Primera Instancia del Trabajo N° 63
          (causa colectiva CGT c/ Estado Nacional, expte. CNT 10308/2026) dictó una medida cautelar
          que suspendió de forma provisoria decenas de artículos de la 27.802, entre ellos el que
          reescribía el Art. 245. En la práctica, para liquidaciones y juicios alcanzados, se
          volvió al texto anterior del 245 mientras dure esa tutela o hasta que un tribunal
          superior la revoque o la confirme.
        </p>
        <p>
          El Estado apeló. El mapa puede cambiar. Por eso cada cálculo de este sitio arranca en
          régimen tradicional, y la casilla de reforma es una <strong>simulación</strong>, no un
          “régimen vigente automático”.
        </p>
        <Callout variant="warning" title="No es asesoramiento sobre tu juicio">
          Si tu despido cayó entre la vigencia formal de la 27.802 y la cautelar, o si tu convenio
          dice otra cosa, el encuadre lo arma un abogado con el expediente. Esta página es
          periodística-técnica, no un dictamen.
        </Callout>
      </GuideSection>

      <GuideSection id="calculadora" title="Qué significa el −15% en la herramienta">
        <p>
          El código de la calculadora, si marcás “simular Ley 27.802”, multiplica la base por 0,85.
          Es un modelo tosco de “sacar variables”, no el texto literal del artículo 51. En el
          ejemplo 15/01/2020–15/02/2026 con $1.500.000 sin preaviso:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="border border-ink-100 rounded-card p-4">
            <p className="text-xs font-bold text-ink-400 uppercase tracking-widest mb-1">LCT clásica</p>
            <p className="text-2xl font-black text-ink-900">{formatCurrency(tradicional.total)}</p>
          </div>
          <div className="border border-brand-100 bg-brand-50 rounded-card p-4">
            <p className="text-xs font-bold text-brand-500 uppercase tracking-widest mb-1">Simulación −15%</p>
            <p className="text-2xl font-black text-brand-600">{formatCurrency(simulado.total)}</p>
          </div>
        </div>
        <p>
          La diferencia es {formatCurrency(Math.abs(tradicional.total - simulado.total))}. Usala
          para entender sensibilidad a la base, no para citarla en un escrito judicial como “la
          ley dice 15%”.
        </p>
      </GuideSection>

      <GuideSection id="bases" title="No confundir con la Ley de Bases 27.742">
        <p>
          En 2024 la Ley 27.742 (Bases) ya había tocado período de prueba, registración y otras
          instituciones. Esa norma no es “la reforma 2026”. Si mezclás las dos en la cabeza, el
          período de prueba de 3 meses de los textos viejos te va a quedar corto. Andá a{' '}
          <Link href="/guias/periodo-de-prueba" className="text-brand-600 font-semibold hover:underline">
            período de prueba
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection id="faq" title="Preguntas de esta guía">
        <FaqAccordion
          items={[
            {
              q: '¿Debo marcar siempre la casilla de reforma?',
              a: 'No. El default es apagada, a propósito. Activala solo para comparar o si tu abogado te dice que en tu caso concreto se discute la base nueva.',
            },
            {
              q: '¿La cautelar es para todo el país?',
              a: 'El fallo se planteó con alcance colectivo sobre relaciones regidas por la LCT. Después hay apelaciones y matices. No tomes un titular de 2026 como eterno.',
            },
            {
              q: '¿Sigue existiendo el 245 de un sueldo por año?',
              a: 'En el régimen que usa por defecto esta calculadora, sí: un mes por año o fracción mayor a tres meses, sobre la mejor remuneración mensual normal y habitual.',
            },
          ]}
        />
      </GuideSection>
    </GuideLayout>
  );
}
