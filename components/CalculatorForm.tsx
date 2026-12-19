'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Printer, Share2 } from 'lucide-react';
import { calculateIndemnization, formatCurrency } from '@/lib/calc';
import { parseSalary } from '@/lib/salary';
import { calculationInputSchema, type CalculationInput, type CalculationOutput } from '@/lib/types';

const choices = [
  ['sin-causa','without_cause','Despido sin causa'],
  ['con-causa','with_cause','Despido con causa'],
  ['renuncia','resignation','Renuncia'],
] as const;
const dateLabel = (date:string) => date.split('-').reverse().join('/');
const salaryLabel = (value:number) => value.toLocaleString('es-AR',{maximumFractionDigits:2});

function duration({years=0,months=0,days=0}: CalculationOutput['elapsed']) {
  return [[years,'año'],[months,'mes'],[days,'día']].filter(([n])=>n)
    .map(([n,u])=>String(n)+' '+u+(n===1?'':u==='mes'?'es':'s')).join(', ') || '0 días';
}

export function CalculatorForm() {
  const [kind,setKind]=useState('');
  const [start,setStart]=useState('');
  const [end,setEnd]=useState('');
  const [salary,setSalary]=useState('');
  const [notice,setNotice]=useState('');
  const [caseData,setCase]=useState<{input:CalculationInput; output:CalculationOutput}|null>(null);
  const [comparison,setComparison]=useState<CalculationOutput|null>(null);
  const [error,setError]=useState('');
  const [status,setStatus]=useState('');
  const title=useRef<HTMLHeadingElement>(null);
  const [guided,setGuided]=useState(false);

  useEffect(()=>{
    const selectCase=()=>{
      const item=choices.find(([hash])=>hash===location.hash.slice(1));
      if(item){setKind(item[1]);setGuided(true);setNotice('');setCase(null);setComparison(null)}
    };
    selectCase();
    window.addEventListener('hashchange',selectCase);
    // Remove the old version's persistent copy on shared devices.
    try {
      localStorage.removeItem('lastCalculation');
      localStorage.removeItem('lastCalculationDate');
    } catch { /* Storage may be disabled. */ }
    const url=new URL(location.href);
    if(['startDate','endDate','bestMonthlySalary','dismissalType','preavisoGiven','applyReform2026','includeVariableConcepts'].some(key=>url.searchParams.has(key))){
      history.replaceState(history.state,'',location.pathname+location.hash);
    }
    return ()=>window.removeEventListener('hashchange',selectCase);
  },[]);

  function focusTitle(){
    requestAnimationFrame(()=>{
      title.current?.focus({preventScroll:true});
      title.current?.scrollIntoView({block:'start'});
    });
  }
  function edit(clear:boolean){
    setCase(null);setComparison(null);setStatus('');setError('');
    if(clear){
      setGuided(false);
      setKind('');setSalary('');setStart('');setEnd('');setNotice('');
      history.replaceState(history.state,'',location.pathname);
    }
    focusTitle();
  }
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(start>=end){document.getElementById('end-date')?.focus();return}
    const amount=parseSalary(salary);
    if(!amount){setError('Ingresá un importe positivo, por ejemplo 1.500.000,50.');document.getElementById('salary')?.focus();return}
    try{
      const input=calculationInputSchema.parse({
        startDate:start,endDate:end,bestMonthlySalary:amount,dismissalType:kind,
        preavisoGiven:kind==='without_cause' && notice==='yes',
        applyReform2026:false,includeVariableConcepts:true,
      });
      const output=calculateIndemnization(input);
      if(!Number.isFinite(output.total)) throw new Error();
      setCase({input,output});setError('');focusTitle();
    }catch{setError('Revisá las fechas y los datos para poder calcular.')}
  }
  async function share(){
    const url=location.origin+'/calculadora-indemnizacion';
    try{
      if(navigator.share) await navigator.share({title:'Calculadora Laboral',url});
      else {await navigator.clipboard.writeText(url);setStatus('Enlace copiado sin tus datos.')}
    }catch(e){if((e as Error).name!=='AbortError')setStatus('Copiá este enlace: '+url)}
  }
  if(caseData){
    const {input,output}=caseData;
    return <section className="sheet result-sheet">
      <div className="total">
        <h2 ref={title} tabIndex={-1}>Total estimado en pesos argentinos</h2>
        <strong>{formatCurrency(output.total)}</strong>
        <div>{choices.find(c=>c[1]===kind)?.[2]}{kind==='without_cause' && (input.preavisoGiven?' · Con preaviso':' · Sin preaviso')}</div>
      </div>
      <div className="summary-data">
        <p>{dateLabel(start)} al {dateLabel(end)} · {duration(output.elapsed)}</p>
        <p>Sueldo bruto mensual <b>{formatCurrency(input.bestMonthlySalary)}</b></p>
        <button className="under" onClick={()=>edit(false)}>Editar datos</button>
      </div>
      <h3>Desglose del cálculo</h3>
      {output.breakdown.map((item,index)=><div key={item.concept} className="amount-row">
        <div>{item.concept}<small>{index===0 && item.amount>0 ? 'Años computados para este rubro: '+output.seniorityYearsComputed : item.description}</small></div>
        <b>{formatCurrency(item.amount)}</b>
      </div>)}
      <p className="note">Estimación orientativa. Revisá los supuestos con un profesional antes de tomar decisiones.</p>
      {comparison ? <div className="compare"><h3>Simulación alternativa</h3>
        <p>Base reducida un 15 % como hipótesis de comparación. No determina el régimen aplicable.</p>
        <div className="amount-row">Base original <b>{formatCurrency(output.total)}</b></div>
        <div className="amount-row">Con reducción <b>{formatCurrency(comparison.total)}</b></div>
        <div className="amount-row">Diferencia <b>{formatCurrency(output.total-comparison.total)}</b></div>
        <button className="under" onClick={()=>setComparison(null)}>Ocultar comparación</button>
      </div>:<button className="under" onClick={()=>setComparison(calculateIndemnization({...input,applyReform2026:true}))}>Comparar con una base 15 % menor</button>}
      <div className="actions">
        <button className="primary" onClick={()=>window.print()}><Printer size={18}/>Imprimir o guardar como PDF</button>
        <button onClick={share}><Share2 size={18}/>Compartir herramienta sin datos</button>
        <button className="under" onClick={()=>edit(true)}>Borrar datos y empezar de cero</button>
      </div>
      <p role="status">{status}</p>
    </section>
  }
  return <form className="sheet labor-form" onSubmit={submit}>
    {guided && <div className="line step">Paso 2 de 2<span className="progress done"/></div>}
    <h2 ref={title} tabIndex={-1}>Datos laborales</h2>
    <label>Situación laboral
      <select required value={kind} onChange={e=>{setKind(e.target.value);setNotice('')}}>
        <option value="">Elegí tu situación</option>
        {choices.map(([,key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <div className="dates">
      <label>Fecha de ingreso<input required type="date" max="9999-12-31" value={start} onChange={e=>setStart(e.target.value)}/></label>
      <label>Fecha de egreso<input id="end-date" aria-invalid={!!(start && end && start>=end)} aria-describedby="date-error" required type="date" max="9999-12-31" value={end} onChange={e=>setEnd(e.target.value)}/></label>
    </div>
    {start && end && start>=end && <p id="date-error" role="alert">El egreso debe ser posterior al ingreso.</p>}
    <label>Mejor sueldo bruto mensual (ARS)
      <input id="salary" required type="text" inputMode="decimal" autoComplete="off" placeholder="1.500.000,50" aria-invalid={!!error} aria-describedby="pay-help pay-error" value={salary}
        onChange={e=>{setSalary(e.target.value);setError('')}}
        onBlur={()=>{const n=parseSalary(salary);if(n)setSalary(salaryLabel(n))}}/>
    </label>
    <small id="pay-help">Antes de descuentos. Usá coma para los centavos. <a href="/guias/mejor-sueldo-normal-habitual" target="_blank" rel="noopener">¿Qué sueldo uso? ↗</a></small>
    {kind==='without_cause' && <fieldset><legend>¿Te dieron preaviso?</legend>
      <div className="answers">{[['yes','Sí'],['no','No']].map(([id,label])=><label key={id}><input type="radio" name="notice" value={id} checked={notice===id} required onChange={()=>setNotice(id)}/>{label}</label>)}</div>
      <a className="under" href="/guias/preaviso" target="_blank" rel="noopener">Cómo saber si tuve preaviso ↗</a>
    </fieldset>}
    <p role="alert" id="pay-error">{error}</p>
    <button className="primary" type="submit">Calcular mi estimación <ArrowRight size={20}/></button>
    <div className="line"><small>Sin registro. No guardamos tu último cálculo.</small><button type="button" className="under" onClick={()=>edit(true)}>Borrar datos</button></div>
  </form>
}
