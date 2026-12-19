'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const designs = [
  { name:'Equilibrio', mark:<>
    <path d="M42 10A22 22 0 1 0 42 38L35 31A12 12 0 1 1 35 17Z"/>
    <path fill="var(--spot)" d="M23 16.5h23v6H23zm0 10h19v6H23z"/>
  </> },
  { name:'Monograma CL', mark:<>
    <path d="M27 3H18Q3 3 3 19v10q0 16 16 16h7v-9h-6q-8 0-8-8v-8q0-8 8-8h7z"/>
    <path d="M20 16h9v20h16v9H20Z"/>
    <circle fill="var(--spot)" cx="38" cy="22" r="7"/>
  </> },
  { name:'Recibo', mark:<>
    <path d="M6 3h34v43l-8.5-5-8.5 5-8.5-5L6 46z"/>
    <path fill="var(--paper-logo)" d="M12 10h22v4H12zm0 8h13v4H12z"/>
    <path fill="none" stroke="var(--spot)" strokeWidth="5" strokeLinejoin="round" d="m17 29 6 6 12-12"/>
  </> },
  { name:'Horizonte', mark:<>
    <circle cx="24" cy="22" r="17" fill="var(--spot)"/>
    <path d="M1 23h46v22H1z" fill="var(--paper-logo)"/>
    <path d="M1 26h46v5H1zm6 9h34v5H7z"/>
  </> },
  { name:'Editorial', mark:null },
  { name:'Encuentro', mark:<>
    <g transform="rotate(-33 24 24)" fill="none" strokeWidth="7.5">
      <rect x="4" y="13" width="26" height="22" rx="11" stroke="currentColor"/>
      <rect x="18" y="13" width="26" height="22" rx="11" stroke="var(--spot)"/>
      <path d="M30 24a11 11 0 0 0-11-11" stroke="currentColor"/>
    </g>
  </> },
];
const BrandIndex = createContext(0);

function Signature({index}:{index:number}) {
  const design=designs[index];
  return <span className={'signature sign-'+index}>
    {design.mark && <svg width="44" height="44" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">{design.mark}</svg>}
    <span className="brand-type">Calculadora{' '}<b>Laboral</b></span>
  </span>
}

export function Brand(){
  return <Signature index={useContext(BrandIndex)}/>
}

export function BrandPreview({children}:{children:React.ReactNode}){
  const [active,setActive]=useState(0);
  const [preview,setPreview]=useState(false);
  const [gallery,setGallery]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const option = new URLSearchParams(location.search).get('logos');
    if (!option) return;
    const selected=Number(option)-1;
    setPreview(true);
    if(Number.isInteger(selected) && designs[selected]) setActive(selected);
    else setGallery(true);
  },[]);
  useEffect(()=>{if(gallery && dialog.current && !dialog.current.open) dialog.current.showModal()},[gallery]);
  function apply(i:number){
    setActive(i);
    const url=new URL(location.href);
    url.searchParams.set('logos',String(i+1));
    history.replaceState(history.state,'',url.href);
    dialog.current?.close();
    window.scrollTo(0,0);
  }
  return <BrandIndex.Provider value={active}>
    {preview && <div className="brand-tools">
      <button onClick={()=>dialog.current?.showModal()}>Ver las 6 opciones</button>
      <div>{designs.map(({name},i)=><button key={name} aria-label={name} title={name} aria-pressed={active===i} onClick={()=>apply(i)}>{i+1}</button>)}</div>
      <Link href={'/?logos='+(active+1)}>Inicio</Link>
      <Link href={'/guias/indemnizacion-despido?logos='+(active+1)}>Guía</Link>
      <button onClick={()=>document.querySelector('footer')?.scrollIntoView()}>Pie ↓</button>
    </div>}
    {children}
    {preview && <dialog className="brand-book" ref={dialog} aria-labelledby="brand-title">
      <div className="line">
        <h2 id="brand-title">Elegí un logo para probarlo en la web</h2>
        <button onClick={()=>dialog.current?.close()} aria-label="Cerrar comparador">×</button>
      </div>
      <div className="brand-grid">
        {designs.map(({name},i)=><button key={name} onClick={()=>apply(i)} aria-label={'Probar '+name}>
          <span className="brand-label">0{i+1} &nbsp; {name}<span aria-hidden="true">↗</span></span>
          <span className="sample"><Signature index={i}/></span>
          <span className="sample dark-brand"><Signature index={i}/></span>
        </button>)}
      </div>
    </dialog>}
  </BrandIndex.Provider>
}
