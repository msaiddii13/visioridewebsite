/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'vr-navy':          '#08162A',
        'vr-blue-900':      '#0F2F5F',
        'vr-blue-700':      '#1A4A8C',
        'vr-blue-400':      '#6B9DB5',
        'vr-blue-100':      '#C5DCF0',
        'vr-blue-050':      '#EEF4F8',
        'vr-green-700':     '#2E8B5C',
        'vr-green-500':     '#3AB97D',
        'vr-green-100':     '#C9EEDB',
        'vr-green-050':     '#EAF7F1',
        'vr-cream':         '#F8F4EE',
        'vr-paper':         '#FFFFFF',
        'vr-sand':          '#EDE5D8',
        'vr-sand-dark':     '#D4C5A9',
        'vr-border':        '#E4DDD2',
        'vr-border-strong': '#C9BAA8',
        'vr-amber-500':     '#F4B860',
        'vr-amber-700':     '#9A6500',
        'vr-amber-050':     '#FFF4DC',
        'vr-red-500':       '#E05C5C',
        'vr-red-050':       '#FDECEC',
        heading:            '#08162A',
        copy:               '#202B36',
        muted:              '#4A5763',
        subtle:             '#677380',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'hero':    ['clamp(44px,6.4vw,72px)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'section': ['clamp(30px,3.8vw,46px)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'quote':   ['clamp(22px,2.8vw,30px)', { lineHeight: '1.5',  letterSpacing: '-0.005em' }],
        'stat':    ['44px',                   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        card:         '0 1px 12px rgba(8,22,42,0.06), 0 4px 16px rgba(8,22,42,0.04)',
        'card-hover': '0 8px 32px rgba(8,22,42,0.12), 0 2px 8px rgba(8,22,42,0.06)',
        chip:         '0 8px 32px rgba(8,22,42,0.12), 0 2px 8px rgba(8,22,42,0.06)',
        phone:        '0 0 0 10px #08162A, 0 0 0 12px rgba(8,22,42,0.2), 0 48px 96px -24px rgba(8,22,42,0.4)',
        'btn-green':  '0 4px 14px rgba(58,185,125,0.28)',
        'btn-blue':   '0 4px 14px rgba(26,74,140,0.22)',
        'nav':        '0 4px 20px -12px rgba(8,22,42,0.15)',
      },
      animation: {
        'float':         'float 5s ease-in-out infinite',
        'float-delayed': 'float 5s ease-in-out infinite 1.6s',
        'pulse-dot':     'pulse-dot 2s ease-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        'pulse-dot': {
          '0%':   { boxShadow: '0 0 0 0 rgba(58,185,125,0.5)' },
          '70%':  { boxShadow: '0 0 0 12px rgba(58,185,125,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(58,185,125,0)' },
        },
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
};
