import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/LegalPageLayout';
import { SITE_EMAIL, SITE_URL } from '@/lib/guides';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description:
    'Qué datos recolecta calculadoralaboral.com.ar, cálculos en tu dispositivo, cookies, Google AdSense y cómo optar por no recibir anuncios personalizados.',
};

export default function PrivacidadPage() {
  return (
    <LegalPageLayout
      title="Política de privacidad"
      description="Explica qué información usa este sitio, incluido Google AdSense y cookies de terceros, y cómo podés limitar la personalización de anuncios."
    >
      <p className="text-sm text-ink-400">Sitio: {SITE_URL}. Contacto para cuestiones de privacidad: Redacción Calculadora Laboral ({SITE_EMAIL}).</p>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">1. Qué datos se recogen</h2>
        <p>No hay cuentas de usuario ni registro. No pedimos DNI, CUIL ni datos de tu empleador.</p>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          <li>
            <strong className="text-ink-800">Datos que ingresás en la calculadora</strong> (fechas,
            salario, tipo de egreso): se procesan en tu navegador. No guardamos el último cálculo en el almacenamiento local. El botón para compartir copia o envía un enlace a la herramienta sin los datos del formulario.
          </li>
          <li>
            <strong className="text-ink-800">Datos técnicos de hosting</strong> (IP, user-agent,
            URL, fecha): el proveedor de hosting puede registrarlos en logs de seguridad y
            rendimiento, con retención típica de semanas o meses.
          </li>
          <li>
            <strong className="text-ink-800">Email de contacto</strong>: si nos escribís, queda en
            la casilla de correo usada para responder. No lo vendemos ni lo usamos para marketing.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">2. Cookies y tecnologías similares</h2>
        <p>
          El sitio puede usar cookies propias esenciales (por ejemplo, preferencias mínimas de
          sesión) y cookies de terceros cuando hay publicidad.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">3. Google AdSense y anuncios personalizados</h2>
        <p>
          Este sitio usa <strong className="text-ink-800">Google AdSense</strong> (publisher ID
          ca-pub-6771833588582297) para mostrar anuncios. Google y sus socios usan cookies para
          publicar anuncios basados en visitas anteriores a este y a otros sitios.
        </p>
        <p className="mt-3">
          Google AdSense puede mostrar anuncios personalizados a partir de cookies e información
          sobre tu actividad. Los proveedores terceros, incluido Google, utilizan cookies para
          publicar anuncios basados en las visitas previas de un usuario a este sitio web.
        </p>
        <p className="mt-3">
          Podés optar por no recibir anuncios personalizados de Google en{' '}
          <a
            href="https://adssettings.google.com"
            className="text-brand-600 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            Configuración de anuncios de Google
          </a>
          . También podés visitar{' '}
          <a
            href="https://www.aboutads.info"
            className="text-brand-600 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            aboutads.info
          </a>{' '}
          para optar por no participar en la personalización de anuncios de terceros participantes.
        </p>
        <p className="mt-3">
          El uso de cookies de Google para publicidad está descrito en la{' '}
          <a
            href="https://policies.google.com/privacy"
            className="text-brand-600 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            Política de Privacidad de Google
          </a>{' '}
          y en{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            className="text-brand-600 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            Cómo usa Google las cookies en la publicidad
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">4. Base y finalidad</h2>
        <p>
          Usamos los datos para: (a) hacer funcionar la calculadora en el dispositivo; (b) medir
          funcionamiento del sitio; (c) mostrar publicidad si AdSense está activo; (d) responder
          mensajes que vos iniciás.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">5. Conservación y cesión</h2>
        <p>
          Al abrir la calculadora intentamos borrar la copia local que conservaban versiones anteriores. Los
          correos se conservan el tiempo necesario para responder y luego se archivan o eliminan.
          No vendemos bases de datos. Google actúa como encargado/tercero respecto de AdSense.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">6. Derechos</h2>
        <p>
          Podés pedir acceso, rectificación o supresión de datos personales que tengamos (por
          ejemplo, un hilo de email) escribiendo a {SITE_EMAIL}. Para cookies de Google, usá los
          enlaces de opt-out de la sección 3.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">7. Menores</h2>
        <p>
          El contenido está pensado para trabajadores adultos. No está dirigido a menores de 18
          años.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">8. Cambios</h2>
        <p>
          Si cambia el tratamiento (nuevo analítico, nueva red de anuncios), actualizamos esta
          página y la fecha del encabezado. La versión vigente es la publicada en {SITE_URL}/privacidad.
        </p>
      </section>

      <p>
        Ver también los{' '}
        <Link href="/terminos" className="text-brand-600 hover:underline">
          términos de uso
        </Link>
        .
      </p>
    </LegalPageLayout>
  );
}
