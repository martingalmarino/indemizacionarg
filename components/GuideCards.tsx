import Link from 'next/link';
import { ArrowUpRight, BriefcaseBusiness, FileText, LogOut, BookOpen } from 'lucide-react';
import { GUIDES, guidePath } from '@/lib/guides';

export function GuideCards({ slugs }: { slugs: string[] }) {
  return <div className="guide-grid">{slugs.map(slug=>{
    const guide=GUIDES.find(g=>g.slug===slug);
    if(!guide) return null;
    const Icon=slug==='renuncia'?LogOut:slug==='indemnizacion-despido'?BriefcaseBusiness:slug==='liquidacion-final'?FileText:BookOpen;
    return <Link className="guide-tile" key={slug} href={guidePath(slug)}>
      <div className="line"><span className="tile-icon"><Icon size={21}/></span><ArrowUpRight size={20}/></div>
      <h3>{guide.title}</h3><p>{guide.excerpt}</p>
    </Link>
  })}</div>
}
