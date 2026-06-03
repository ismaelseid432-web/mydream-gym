/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        charcoal: '#121212',
        cyberlime: {
          DEFAULT: '#39FF14',
          neon: '#7FFF00',
          dark: '#2ebd10',
          glow: 'rgba(57, 255, 20, 0.4)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        headings: ['Oswald', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-glow': {
          '0%, 100%': {
            opacity: 1,
            boxShadow: '0 0 15px rgba(57, 255, 20, 0.6)',
          },
          '50%': {
            opacity: .8,
            boxShadow: '0 0 5px rgba(57, 255, 20, 0.2)',
          },
        }
      },
    },
  },
  plugins: [],
}
