import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Calculadora de Indemnización Laboral Argentina 2026 | Estimación gratuita',
  description:
    'Calculá tu indemnización por despido en Argentina con una herramienta gratuita: Art. 245, preaviso, vacaciones y SAC. Guías actualizadas a septiembre 2026.',
  openGraph: {
    title: 'Calculadora de Indemnización Laboral Argentina 2026',
    description:
      'Herramienta gratuita para calcular tu indemnización por despido en Argentina. Consultá el detalle por concepto.',
  },
};

import { GuideCards } from '@/components/GuideCards';
import { ArrowRight, BriefcaseBusiness, Check, FileText, LockKeyhole, LogOut } from 'lucide-react';

const cases = [
  ['sin-causa','Me despidieron sin causa',BriefcaseBusiness],
  ['con-causa','Me despidieron con causa',FileText],
  ['renuncia','Renuncié',LogOut]
] as const;

export default function Home() {
  return <div className="shell">
    <section className="welcome">
      <div>
        <div className="eyebrow">Argentina · Calculadora de indemnización</div>
        <h1>¿Cuánto te<br/>corresponde<br/><span>cobrar?<svg aria-hidden="true" viewBox="0 0 230 14" preserveAspectRatio="none"><path d="M3 11Q106 -3 227 8" fill="none" stroke="#ff884c" strokeWidth="5" strokeLinecap="round"/></svg></span></h1>
        <p>Estimá tu indemnización o liquidación final y entendé de dónde sale cada importe.</p>
        <div className="benefits"><span><Check size={18}/>Gratis y sin registro</span><span><LockKeyhole size={17}/>Cálculo en tu dispositivo</span></div>
      </div>
      <div className="sheet">
        <div className="line step">Paso 1 de 2 <span className="progress"/></div>
        <h2>¿Cómo terminó tu relación laboral?</h2>
        {cases.map(([key,label,Icon])=><Link key={key} className="option" href={'/calculadora-indemnizacion#'+key}>
          <span className="tile-icon"><Icon size={21}/></span>{label}<ArrowRight size={21}/>
        </Link>)}
        <details className="hint"><summary>No sé qué opción elegir</summary><p>Si decidiste irte, elegí «Renuncié». Si te despidieron, revisá si la notificación indica una causa. Si tenés dudas, consultá con un profesional.</p></details>
      </div>
    </section>
    <section className="shelf">
      <div className="line"><h2>Guías laborales</h2><Link href="/guias">Ver todas →</Link></div>
      <GuideCards slugs={['indemnizacion-despido','liquidacion-final','renuncia']}/>
    </section>
    <section className="shelf reading">
      <h2>Antes de calcular</h2>
      <details><summary>¿Qué datos necesito?</summary><p>Tené a mano las fechas de ingreso y egreso y el mejor sueldo bruto mensual normal y habitual. <Link href="/guias/mejor-sueldo-normal-habitual">Cómo identificarlo</Link></p></details>
      <details><summary>¿Qué incluye la estimación?</summary><p>Según tu situación, el simulador desglosa antigüedad, preaviso, aguinaldo sobre preaviso, integración del mes, vacaciones y aguinaldo proporcional. <Link href="/calculadora-indemnizacion#metodo">Ver un ejemplo y sus límites</Link></p></details>
      <details><summary>¿El total es definitivo?</summary><p>Es una referencia orientativa. Puede variar según tu situación y convenio. No reemplaza una liquidación profesional.</p></details>
      <Link href="/faq">Más preguntas frecuentes →</Link>
    </section>
  </div>
}
