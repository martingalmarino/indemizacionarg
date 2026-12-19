export type GuideMeta = {
  slug: string;
  title: string;
  excerpt: string;
  updated: string;
  updatedIso: string;
};

export const SITE_AUTHOR = 'Redacción Calculadora Laboral';
export const SITE_EMAIL = 'm.galmarino@gmail.com';
export const SITE_URL = 'https://calculadoralaboral.com.ar';
export const CONTENT_UPDATED = '1 de septiembre de 2026';
export const CONTENT_UPDATED_ISO = '2026-09-01';

export const GUIDES: GuideMeta[] = [
  {
    slug: 'indemnizacion-despido',
    title: 'Indemnización por despido sin causa',
    excerpt:
      'Cómo se arma el Art. 245 LCT, qué rubros se suman y un ejemplo con el mismo motor de la calculadora.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'liquidacion-final',
    title: 'Liquidación final',
    excerpt:
      'Qué debe figurar en el recibo de egreso, plazos de pago, descuentos y cómo controlar que no falte ningún concepto.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'preaviso',
    title: 'Preaviso laboral',
    excerpt:
      'Plazos del Art. 231, indemnización sustitutiva, licencia para buscar trabajo y qué pasa si el aviso lo da el trabajador.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'reforma-laboral-2026',
    title: 'Reforma laboral 2026 (Ley 27.802)',
    excerpt:
      'Qué cambió la Ley de Modernización Laboral, qué artículos están suspendidos por cautelar y cómo usar el modo comparación de la calculadora.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'despido-con-causa',
    title: 'Despido con causa',
    excerpt:
      'Cuándo el empleador puede invocar justa causa, qué se cobra igual y por qué conviene revisar la carta de despido.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'renuncia',
    title: 'Renuncia y liquidación',
    excerpt:
      'Qué rubros se pagan si te vas vos, cómo se notifica y qué no corresponde (Art. 245 y preaviso del empleador).',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'periodo-de-prueba',
    title: 'Período de prueba',
    excerpt:
      'Duración según el tamaño de la empresa (Art. 92 bis), despido durante la prueba y qué se liquida igual.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'sac-aguinaldo',
    title: 'SAC y aguinaldo proporcional',
    excerpt:
      'Cómo se calcula el sueldo anual complementario al egreso y el SAC sobre preaviso, con ejemplo numérico.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'vacaciones-no-gozadas',
    title: 'Vacaciones no gozadas',
    excerpt:
      'Escala de 14, 21, 28 y 35 días, proporcional del año en curso y conversión a pesos en la liquidación.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'trabajo-en-negro',
    title: 'Trabajo no registrado',
    excerpt:
      'Cómo estimar una base salarial sin recibos, qué no puede hacer esta calculadora y por qué el reclamo es más amplio.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'como-reclamar',
    title: 'Cómo reclamar la indemnización',
    excerpt:
      'Telegrama laboral, SECLO, homologación y demanda. El procedimiento, no la fórmula.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
  {
    slug: 'mejor-sueldo-normal-habitual',
    title: 'Mejor sueldo normal y habitual',
    excerpt:
      'Qué entra y qué no en la base del Art. 245: básico, extras habituales, comisiones y conceptos no remunerativos.',
    updated: CONTENT_UPDATED,
    updatedIso: CONTENT_UPDATED_ISO,
  },
];

export function getGuide(slug: string): GuideMeta | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getRelatedGuides(slug: string, count = 4): GuideMeta[] {
  return GUIDES.filter((g) => g.slug !== slug).slice(0, count);
}

export function guidePath(slug: string): string {
  return `/guias/${slug}`;
}
