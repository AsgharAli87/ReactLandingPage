export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37',
        darkbg: '#0B0E14',
      },
      boxShadow: {
        glow: '0 0 25px rgba(212,175,55,0.6)',
      },

      animation: {
        float: 'float 6s ease-in-out infinite',
        balloonFloat: 'balloonFloat 8s ease-in-out infinite',
        balloonRise: 'balloonRise 6s ease-out forwards',
        confetti: 'confetti 3s ease-out forwards',
        popperBlast: 'popperBlast 0.6s ease-out forwards',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },

        balloonFloat: {
          '0%, 100%': { transform: 'translateX(0px) rotate(-5deg)' },
          '50%': { transform: 'translateX(20px) rotate(5deg)' },
        },

        balloonRise: {
          '0%': { transform: 'translateY(0) scale(0.5)', opacity: '0' },
          '10%': { transform: 'translateY(-10vh) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-120vh) scale(1.2)', opacity: '0' },
        },

        confetti: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(var(--fall-y)) translateX(var(--fall-x)) rotate(var(--rotate))', opacity: '0' },
        },

        popperBlast: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}