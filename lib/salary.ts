/** ARS: punto de miles, coma decimal. Nunca descartar el signo o los centavos. */
export function parseSalary(value: string): number | null {
  const raw = value.trim().replace(/^(?:ARS\s*)?\$\s*/i, '');
  if (!/^(?:\d+|[1-9]\d{0,2}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(raw)) return null;
  const amount = Number(raw.replace(/\./g, '').replace(',', '.'));
  return amount > 0 && Number.isSafeInteger(Math.round(amount * 100)) ? amount : null;
}
