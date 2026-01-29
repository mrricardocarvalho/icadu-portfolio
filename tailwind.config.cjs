module.exports = {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0F0F11',
        surface: '#1A1A1E',
        accent: '#FF4D00',
        'accent-hover': '#FF6A2B',
        'text-main': '#F2F2F2',
        'text-muted': '#888890',
        border: 'rgba(255,255,255,0.08)'
      },
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        scroll: 'scroll 15s linear infinite'
      }
    }
  },
  plugins: []
};