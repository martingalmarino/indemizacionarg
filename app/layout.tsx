import { SiteHeader } from '@/components/SiteHeader';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://calculadoralaboral.com.ar'),
  title: {
    default: 'Calculadora de Indemnización Laboral Argentina 2026 | Estimación gratuita',
    template: '%s | Calculadora Laboral Argentina',
  },
  description:
    'Calculá tu indemnización por despido en Argentina de forma gratuita. Antigüedad (Art. 245), preaviso, vacaciones y SAC según la LCT, con guías explicativas.',
  keywords: [
    'calculadora indemnizacion laboral argentina',
    'indemnizacion por despido',
    'liquidacion final',
    'reforma laboral 2026',
    'calculo indemnizacion',
    'despido sin causa',
    'preaviso',
    'antiguedad',
  ],
  authors: [{ name: 'Martín Galmarino', url: 'https://calculadoralaboral.com.ar/nosotros' }],
  creator: 'Martín Galmarino',
  publisher: 'Calculadora Laboral Argentina',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: 'https://calculadoralaboral.com.ar',
    title: 'Calculadora de Indemnización Laboral Argentina 2026',
    description:
      'Calculá tu indemnización por despido en Argentina. Art. 245, preaviso, vacaciones y SAC según la LCT.',
    siteName: 'Calculadora Laboral Argentina',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calculadora de Indemnización Laboral Argentina 2026',
    description:
      'Calculá tu indemnización por despido en Argentina de forma precisa y gratuita.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'UC8hs6h5YDCVeAsp01VgpSVYtsmIZacGBwW6xYeaO1A',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6771833588582297"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="min-h-screen flex flex-col">

          {/* ── HEADER ── */}
          <a className="sr-only focus:not-sr-only" href="#principal">Saltar al contenido</a>
          <SiteHeader />

          <main id="principal" className="flex-1">{children}</main>

          {/* ── FOOTER ── */}
          <footer className="bg-ink-900 text-ink-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/10">
                <div className="col-span-2 sm:col-span-2 lg:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center shadow-sm">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2"/>
                        <line x1="8" y1="7" x2="16" y2="7"/>
                        <line x1="8" y1="11" x2="16" y2="11"/>
                        <line x1="8" y1="15" x2="12" y2="15"/>
                      </svg>
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="font-black text-white text-[15px] tracking-tight">Calculadora</span>
                      <span className="font-bold text-brand-400 text-[12px] tracking-wide uppercase mt-0.5">Laboral</span>
                    </div>
                  </div>
                  <p className="text-sm text-ink-400 leading-relaxed max-w-xs">
                    Calculadora gratuita de indemnización por despido en Argentina, con guías sobre LCT, liquidación y reclamos. Cálculos orientativos.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">Herramientas</h4>
                  <ul className="space-y-2.5 text-sm">
                    {[
                      ['/calculadora-indemnizacion', 'Calculadora'],
                      ['/guias', 'Todas las guías'],
                      ['/faq', 'Preguntas frecuentes'],
                      ['/nosotros', 'Quiénes somos'],
                    ].map(([href, label]) => (
                      <li key={href}>
                        <a href={href} className="text-ink-400 hover:text-brand-400 transition-colors">{label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">Legal</h4>
                  <ul className="space-y-2.5 text-sm">
                    {[
                      ['/privacidad', 'Privacidad'],
                      ['/terminos', 'Términos'],
                      ['/contacto', 'Contacto'],
                    ].map(([href, label]) => (
                      <li key={href}>
                        <a href={href} className="text-ink-400 hover:text-brand-400 transition-colors">{label}</a>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-ink-500 leading-relaxed mt-4">
                    Cálculos estimativos. No constituyen asesoramiento legal.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">Otras Calculadoras</h4>
                  <ul className="space-y-2.5 text-sm">
                    {[
                      ['https://calculadorapatentes.ar/', 'Calculadora de Patentes Argentina'],
                      ['https://patentearba.com/', 'Calculadora Patente ARBA'],
                      ['https://www.alquilercalc.com.ar/', 'Calculadora Aumento de Alquiler'],
                    ].map(([href, label]) => (
                      <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-brand-400 transition-colors">{label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
                <p className="text-xs text-ink-600">© 2026 Calculadora Laboral Argentina. Todos los derechos reservados.</p>
                <p className="text-xs text-ink-500">Desarrollado por <a href="/nosotros" className="hover:text-brand-400 transition-colors">Martín Galmarino</a></p>
                
              </div>
            </div>
          </footer>

        </div>
      </body>
    </html>
  );
}
