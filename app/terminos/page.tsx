import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/LegalPageLayout';
import { SITE_EMAIL, SITE_URL } from '@/lib/guides';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Términos de uso',
  description:
    'Condiciones de uso de la calculadora de indemnización laboral argentina: carácter orientativo, limitación de responsabilidad y propiedad del contenido.',
};

export default function TerminosPage() {
  return (
    <LegalPageLayout
      title="Términos de uso"
      description="Al usar calculadoralaboral.com.ar aceptás que los cálculos y las guías son orientativos y no constituyen asesoramiento legal."
    >
      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">1. El servicio</h2>
        <p>
          El sitio ofrece una calculadora y artículos sobre indemnización laboral en Argentina,
          disponibles en {SITE_URL}. El acceso es gratuito. No hay obligación de crear cuenta.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">2. Carácter informativo</h2>
        <p>
          Los resultados dependen de los datos que ingresás (fechas, salario, tipo de egreso,
          preaviso, modo reforma). No verificamos recibos ni convenios. Un tope convencional, un
          plus no remunerativo mal clasificado o un acuerdo homologado pueden cambiar el número
          real.
        </p>
        <p className="mt-3">
          Nada de lo publicado crea una relación abogado-cliente. Para un caso concreto consultá un
          abogado laboralista matriculado.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">3. Limitación de responsabilidad</h2>
        <p>
          En la medida permitida por la ley argentina, no respondemos por daños derivados de
          confiar únicamente en el resultado de la herramienta o en un artículo para firmar un
          acuerdo, renunciar a un reclamo o iniciar un juicio. El sitio se ofrece “tal cual”.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">4. Uso aceptable</h2>
        <p>
          No está permitido atacar la infraestructura, extraer masivamente el contenido para
          republicarlo como propio, ni usar la calculadora para engañar a terceros presentando el
          resultado como un dictamen profesional.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">5. Propiedad intelectual</h2>
        <p>
          Textos, diseño y código de la interfaz son de Martín Galmarino / Calculadora Indemnización
          Argentina, salvo marcas de terceros (por ejemplo, Google). La LCT y las leyes citadas son
          de dominio público en cuanto al texto normativo.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">6. Publicidad</h2>
        <p>
          Pueden mostrarse anuncios de Google AdSense. El anunciante es responsable de su pieza. El
          sitio no respalda los productos anunciados. Ver la{' '}
          <Link href="/privacidad" className="text-brand-600 hover:underline">
            política de privacidad
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">7. Contacto</h2>
        <p>
          Notificaciones: {SITE_EMAIL}. Ley aplicable: República Argentina. Para controversias sobre
          estos términos, tribunales ordinarios de la Ciudad Autónoma de Buenos Aires, salvo normas
          de consumo más favorables.
        </p>
      </section>
    </LegalPageLayout>
  );
}
