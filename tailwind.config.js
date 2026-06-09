export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          900: '#0F172A',
          50: '#F8FAFC',
          accent: '#D4AF37',
          whatsapp: '#25D366'
        }
      },
      boxShadow: {
        glow: '0 24px 80px rgba(15, 23, 42, 0.12)',
        soft: '0 12px 30px rgba(15, 23, 42, 0.12)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top left, rgba(212, 175, 55, 0.15), transparent 30%), radial-gradient(circle at bottom right, rgba(212, 175, 55, 0.12), transparent 25%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
