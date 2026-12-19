'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export function SiteHeader() {
  const path = usePathname();
  const [open,setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  return <header className="site-head" onKeyDown={e=>{
    if(e.key==='Escape'){setOpen(false);menu.current?.focus()}
  }} onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <div className="shell line">
      <Link className="wordmark" href="/" onClick={()=>setOpen(false)}>
        <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38">
          <rect width="38" height="38" rx="11" fill="#103f3d"/>
          <path d="M9 13h8m-4-4v8m5 9 10-15m-6 13h7m-7 4h7m-20-5 6 6m-6 0 6-6" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>Calculadora Laboral
      </Link>
      <button className="toggle" ref={menu} aria-expanded={open} aria-controls="routes" aria-label={open?'Cerrar menú':'Abrir menú'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="routes" aria-label="Principal" className={open?'expanded':''}>
        {[['/guias','Guías laborales'],['/faq','Preguntas frecuentes'],['/nosotros','Nosotros']].map(([url,label])=>
          <Link key={url} href={url} onClick={()=>setOpen(false)} aria-current={path===url?'page':undefined}>{label}</Link>)}
        {path!=='/calculadora-indemnizacion' && path!=='/' && <Link className="primary" href="/calculadora-indemnizacion">Calcular →</Link>}
      </nav>
    </div>
  </header>
}
