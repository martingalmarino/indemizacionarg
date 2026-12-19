import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/LegalPageLayout';
import { SITE_AUTHOR, SITE_EMAIL } from '@/lib/guides';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description:
    'Quién publica Calculadora Indemnización Argentina, para qué sirve el sitio y qué no es: una herramienta informativa, no un estudio jurídico.',
};

export default function NosotrosPage() {
  return (
    <LegalPageLayout
      title="Quiénes somos"
      description="Una herramienta gratuita para estimar indemnizaciones laborales en Argentina, con guías que explican cada rubro."
    >
      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">El sitio</h2>
        <p>
          <strong className="text-ink-800">Calculadora Indemnización Argentina</strong> (
          <a href="https://calculadoralaboral.com.ar" className="text-brand-600 hover:underline">
            calculadoralaboral.com.ar
          </a>
          ) es un sitio independiente. Publicamos una calculadora de despido según la Ley de Contrato
          de Trabajo y guías prácticas sobre liquidación, preaviso, SAC, vacaciones y reclamos.
        </p>
        <p className="mt-4">
          El objetivo es que una persona que acaba de ser despedida —o que está negociando una
          salida— pueda ver un <em>orden de magnitud</em> de lo que la ley prevé, con el desglose de
          cada concepto, antes de hablar con un abogado o firmar un acuerdo.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Quién lo mantiene</h2>
        <p>
          Los contenidos del sitio están a cargo de <strong className="text-ink-800">{SITE_AUTHOR}</strong>.
          El sitio no ofrece asesoramiento jurídico ni representa a un estudio jurídico. Las fórmulas
          salen de la LCT (artículos 231, 232, 233, 245, 156 y el régimen de SAC) y de cómo las
          aplica el motor en{' '}
          <Link href="/calculadora-indemnizacion" className="text-brand-600 hover:underline">
            la calculadora
          </Link>
          . Si hay un error de cálculo o de redacción, se corrige; no hay un equipo legal detrás de
          cada página.
        </p>
        <p className="mt-4">
          También publicamos otras calculadoras de uso cotidiano en Argentina (patentes, alquileres).
          El criterio es el mismo: números transparentes y texto que se pueda contrastar con la
          norma.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Qué no es este sitio</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>No es un despacho de abogados ni ofrece patrocinio judicial.</li>
          <li>No homologa acuerdos ni envía telegramas en tu nombre.</li>
          <li>
            No reemplaza el recibo de sueldo, el convenio colectivo ni la jurisprudencia de tu
            fuero.
          </li>
          <li>
            El modo “Reforma 2026” es una simulación de un régimen cuya aplicación está, en gran
            parte, suspendida por medida cautelar. El detalle está en la{' '}
            <Link href="/guias/reforma-laboral-2026" className="text-brand-600 hover:underline">
              guía de la Ley 27.802
            </Link>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Cómo se financia</h2>
        <p>
          El sitio es gratuito y no pide registro. Si Google AdSense aprueba la cuenta, podrán
          mostrarse anuncios. Eso no cambia el cálculo ni el texto de las guías. La{' '}
          <Link href="/privacidad" className="text-brand-600 hover:underline">
            política de privacidad
          </Link>{' '}
          explica cookies y datos.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Contacto</h2>
        <p>
          Escribinos a{' '}
          <a href={`mailto:${SITE_EMAIL}`} className="text-brand-600 hover:underline">
            {SITE_EMAIL}
          </a>{' '}
          o usá el formulario de{' '}
          <Link href="/contacto" className="text-brand-600 hover:underline">
            contacto
          </Link>
          . No respondemos consultas jurídicas de casos particulares; para eso hace falta un
          laboralista.
        </p>
      </section>
    </LegalPageLayout>
  );
}
