import Link from 'next/link';

export function CalculatorCta({
  title='Estimá tu liquidación',
  description='Tené a mano las fechas de ingreso y egreso y tu sueldo bruto.',
  href='/calculadora-indemnizacion',
}:{title?:string;description?:string;href?:string}) {
  return <section className="cta-strip">
    <h2>{title}</h2><p>{description}</p>
    <Link className="primary" href={href}>Ir a la calculadora →</Link>
  </section>
}
