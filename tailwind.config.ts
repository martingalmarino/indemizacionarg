import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Acciones y acentos
        brand: {
          50:  '#fff4ec',
          100: '#ffe4cc',
          200: '#ffca99',
          300: '#ffa85c',
          400: '#ff7d1a',
          500: '#bc420f',   // naranja principal
          600: '#a83b10',
          700: '#c24200',
          800: '#9a3500',
          900: '#7a2b00',
        },
        // Gris oscuro para textos y headers
        ink: {
          50:  '#f5f5f5',
          100: '#d3ded8',
          200: '#91a6a3',
          300: '#b8b8b8',
          400: '#526965',
          500: '#466563',
          600: '#345450',
          700: '#333333',
          800: '#173e3b',
          900: '#103f3d',
        },
        // Fondo claro cálido para secciones alternadas
        sand: {
          50:  '#fdfaf6',
          100: '#f8f8f2',
          200: '#f0e6d4',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card':  '0 2px 12px 0 rgba(0,0,0,0.07)',
        'card-hover': '0 8px 24px 0 rgba(0,0,0,0.12)',
        'btn':   '0 4px 14px 0 rgba(16,63,61,0.1)',
      },
      borderRadius: {
        'pill': '999px',
        'card': '12px',
        'btn':  '8px',
      },
    },
  },
  plugins: [],
};
export default config;
