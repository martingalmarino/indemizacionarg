import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/LegalPageLayout';
import { ContactForm } from '@/components/ContactForm';
import { SITE_EMAIL } from '@/lib/guides';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contactá a Calculadora Indemnización Argentina. Email real y formulario para consultas sobre el sitio o errores de la herramienta.',
};

export default function ContactoPage() {
  return (
    <LegalPageLayout
      title="Contacto"
      description="Para errores de la calculadora, sugerencias de contenido o temas de privacidad. No es un canal de asesoramiento legal."
    >
      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Email</h2>
        <p>
          <a href={`mailto:${SITE_EMAIL}`} className="text-brand-600 font-semibold hover:underline">
            {SITE_EMAIL}
          </a>
        </p>
        <p className="mt-3 text-sm">
          Si el mensaje es sobre un cálculo concreto, incluí fechas, salario bruto que usaste y el
          total que te dio la herramienta. Así puedo reproducir el caso.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Formulario</h2>
        <ContactForm />
      </section>

      <section>
        <h2 className="text-xl font-black text-ink-900 mb-3">Qué no cubrimos por este canal</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Dictámenes sobre si tu despido “es o no con causa”.</li>
          <li>Redacción de telegramas o patrocinio ante el SECLO.</li>
          <li>Negociación con tu empleador.</li>
        </ul>
        <p className="mt-4">
          Para el procedimiento de reclamo, leé la guía{' '}
          <Link href="/guias/como-reclamar" className="text-brand-600 hover:underline">
            Cómo reclamar la indemnización
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
