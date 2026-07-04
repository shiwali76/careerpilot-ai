/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08070E',
        deep: '#0D0C1A',
        surface: 'rgba(255,255,255,0.045)',
        border: 'rgba(255,255,255,0.09)',
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
        azure: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        ink: {
          50: '#F6F4FF',
          200: '#C9C7DE',
          400: '#9694B3',
          600: '#6B6885',
        },
        signal: {
          good: '#3DDC97',
          mid: '#F5B942',
          low: '#F26B6B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #7C3AED 0%, #6366F1 45%, #3B82F6 100%)',
        'grad-radial-glow': 'radial-gradient(circle at 50% 0%, rgba(124,58,237,0.25) 0%, rgba(8,7,14,0) 60%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(124,58,237,0.45)',
        'glow-blue': '0 0 40px -10px rgba(59,130,246,0.45)',
        card: '0 8px 32px 0 rgba(0,0,0,0.36)',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-120%)' },
          '100%': { transform: 'translateY(220%)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseglow: {
          '0%,100%': { opacity: 0.55 },
          '50%': { opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        scanline: 'scanline 2.6s cubic-bezier(0.4,0,0.2,1) infinite',
        orbit: 'orbit 14s linear infinite',
        float: 'float 6s ease-in-out infinite',
        pulseglow: 'pulseglow 2.4s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}
