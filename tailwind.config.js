// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d6ff',
          300: '#a5b8ff',
          400: '#8191ff',
          500: '#5d6aff',
          600: '#4c51f5',
          700: '#3d3ee0',
          800: '#3133b5',
          900: '#0a2463', // Warna ini mungkin terlalu gelap, sesuaikan jika perlu
          950: '#1a1b3a',
        },
        secondary: {
          50: '#fefdf0',
          100: '#fefbe8',
          200: '#fef3c7',
          300: '#fde68a',
          400: '#fcd34d',
          500: '#d4af37',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
          950: '#422006',
        },
        // --- PALET NEUTRAL UNTUK DARK MODE ---
        neutral: {
          50: '#f8fafc',    // Teks paling terang
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e0',
          400: '#94a3b8',   // Teks sekunder
          500: '#64748b',
          600: '#475569',   // Border
          700: '#334155',   // Background input/hover
          800: '#1e293b',   // Background kartu/elemen
          900: '#0f172a',   // Background utama
          950: '#020617',   // Background paling gelap
        },
        success: {
          50: '#f0fff4',
          100: '#c6f6d5',
          200: '#9ae6b4',
          300: '#68d391',
          400: '#48bb78',
          500: '#38a169',
          600: '#2f855a',
          700: '#276749',
          800: '#22543d',
          900: '#1c4532',
        },
        error: {
          50: '#fed7d7',
          100: '#feb2b2',
          200: '#fc8181',
          300: '#f56565',
          400: '#e53e3e',
          500: '#c53030',
          600: '#9b2c2c',
          700: '#742a2a',
          800: '#63171b',
          900: '#521b1b',
        },
        'text-heading': '#e2e8f0', // Ubah ke warna terang
        'text-body': '#94a3b8',   // Ubah ke warna terang
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.6' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.6' }],
        'xl': ['1.25rem', { lineHeight: '1.6' }],
        '2xl': ['1.5rem', { lineHeight: '1.2' }],
        '3xl': ['1.875rem', { lineHeight: '1.2' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
      },
      fontWeight: {
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
      }
    },
  },
  plugins: [],
};