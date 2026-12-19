import { GuideCards } from '@/components/GuideCards';
import { CalculatorCta } from '@/components/CalculatorCta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Guías de indemnización laboral',
  description:
    'Índice de guías sobre despido, liquidación, preaviso, SAC, vacaciones, período de prueba y cómo reclamar en Argentina.',
};

const groups = [
  {title:'Terminó mi relación laboral', slugs:['indemnizacion-despido','despido-con-causa','renuncia','periodo-de-prueba']},
  {title:'Quiero revisar mi liquidación', slugs:['liquidacion-final','mejor-sueldo-normal-habitual','preaviso','vacaciones-no-gozadas','sac-aguinaldo']},
  {title:'Casos especiales y reclamos', slugs:['trabajo-en-negro','como-reclamar','reforma-laboral-2026']},
];

export default function GuiasHubPage(){
  return <div className="shell hub">
    <div className="eyebrow">Biblioteca laboral · Argentina</div>
    <h1>Guías de indemnización laboral</h1>
    <nav className="jump" aria-label="Temas">{groups.map((g,i)=><a key={g.title} href={'#grupo-'+i}>{g.title}</a>)}</nav>
    {groups.map((g,i)=><section key={g.title} id={'grupo-'+i} className="shelf">
      <h2>{g.title}</h2><GuideCards slugs={g.slugs}/>
    </section>)}
    <CalculatorCta/>
  </div>
}
