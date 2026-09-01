export function RubrosDiagram() {
  const items = [
    { n: '1', label: 'Art. 245', sub: '1 sueldo × años' },
    { n: '2', label: 'Preaviso', sub: '1 o 2 meses' },
    { n: '3', label: 'SAC preaviso', sub: '÷ 12' },
    { n: '4', label: 'Integración', sub: 'días del mes' },
    { n: '5', label: 'Vacaciones', sub: 'proporcional' },
    { n: '6', label: 'SAC semestre', sub: 'meses / 12' },
  ];
  return (
    <figure className="border border-ink-100 rounded-card p-5 bg-sand-50">
      <figcaption className="text-xs font-bold text-ink-400 uppercase tracking-widest mb-4">
        Flujo de rubros en un despido sin causa (sin preaviso)
      </figcaption>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <div key={item.n} className="bg-white border border-ink-100 rounded-btn px-3 py-3">
            <p className="text-xs font-black text-brand-500 mb-1">{item.n}</p>
            <p className="text-sm font-bold text-ink-900">{item.label}</p>
            <p className="text-xs text-ink-400">{item.sub}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-ink-500 mt-4">
        Los seis conceptos se suman. Si hubo preaviso efectivo, las casillas 2, 3 y 4 quedan en
        cero. En renuncia o despido con causa, también cae el 1.
      </p>
    </figure>
  );
}
