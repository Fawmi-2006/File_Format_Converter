/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Cyberpunk Matrix palette
        matrix: {
          50:  '#e0faff',
          100: '#b8f4ff',
          200: '#7deeff',
          300: '#38e6ff',
          400: '#00d4ff',
          500: '#00b8e0',
          600: '#0098ba',
          700: '#006f8a',
          800: '#004d62',
          900: '#002f3d',
          950: '#001a24',
        },
        cyber: {
          bg:     '#020408',
          panel:  '#060d14',
          border: '#0a2540',
          glow:   '#00d4ff',
          accent: '#0066ff',
          warn:   '#ff6b00',
          danger: '#ff0040',
          success:'#00ff88',
          muted:  '#1a2a3a',
        },
        neon: {
          blue:   '#00d4ff',
          purple: '#9b59ff',
          green:  '#00ff88',
          pink:   '#ff006e',
          orange: '#ff6b00',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', '"Courier New"', 'monospace'],
        sans: ['"Inter"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'cyber-grid': `
          linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
        `,
        'glow-radial': 'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.15) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid-sm': '20px 20px',
        'grid-md': '40px 40px',
        'grid-lg': '60px 60px',
      },
      boxShadow: {
        'neon-sm':  '0 0 5px rgba(0,212,255,0.5)',
        'neon-md':  '0 0 15px rgba(0,212,255,0.5), 0 0 30px rgba(0,212,255,0.2)',
        'neon-lg':  '0 0 25px rgba(0,212,255,0.6), 0 0 50px rgba(0,212,255,0.3), 0 0 100px rgba(0,212,255,0.1)',
        'panel':    '0 4px 24px rgba(0,0,0,0.5), inset 0 1px 0 rgba(0,212,255,0.1)',
        'glow-btn': '0 0 20px rgba(0,212,255,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      animation: {
        'matrix-rain':     'matrixRain 20s linear infinite',
        'pulse-neon':      'pulseNeon 2s ease-in-out infinite',
        'scan-line':       'scanLine 4s linear infinite',
        'glitch':          'glitch 0.3s ease-in-out',
        'float':           'float 6s ease-in-out infinite',
        'glow-pulse':      'glowPulse 3s ease-in-out infinite',
        'border-flow':     'borderFlow 3s linear infinite',
        'slide-in-right':  'slideInRight 0.4s ease-out',
        'slide-in-left':   'slideInLeft 0.4s ease-out',
        'fade-up':         'fadeUp 0.5s ease-out',
        'shimmer':         'shimmer 2s linear infinite',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0,212,255,0.4), 0 0 10px rgba(0,212,255,0.2)' },
          '50%':      { boxShadow: '0 0 20px rgba(0,212,255,0.8), 0 0 40px rgba(0,212,255,0.4)' },
        },
        scanLine: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200vh)' },
        },
        glitch: {
          '0%':   { transform: 'translate(0)' },
          '20%':  { transform: 'translate(-3px, 3px)' },
          '40%':  { transform: 'translate(-3px, -3px)' },
          '60%':  { transform: 'translate(3px, 3px)' },
          '80%':  { transform: 'translate(3px, -3px)' },
          '100%': { transform: 'translate(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.7 },
          '50%':      { opacity: 1 },
        },
        borderFlow: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '300% 50%' },
        },
        slideInRight: {
          from: { opacity: 0, transform: 'translateX(30px)' },
          to:   { opacity: 1, transform: 'translateX(0)' },
        },
        slideInLeft: {
          from: { opacity: 0, transform: 'translateX(-30px)' },
          to:   { opacity: 1, transform: 'translateX(0)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
