/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎨 PALETA DE CORES - EDITE AQUI PARA MUDAR O TEMA
        // Tema: Dark Tech Premium com Azul Elétrico
        
        primary: {
          50: '#e6f9ff',
          100: '#b3efff',
          200: '#80e5ff',
          300: '#4ddbff',
          400: '#1ad1ff',
          500: '#00D9FF',  // Azul Elétrico Principal
          600: '#00b3d9',
          700: '#008db3',
          800: '#00678c',
          900: '#004166',
        },
        
        accent: {
          50: '#e6fffd',
          100: '#b3fff9',
          200: '#80fff5',
          300: '#4dfff1',
          400: '#1affed',
          500: '#00FFF0',  // Ciano Vibrante
          600: '#00d9cc',
          700: '#00b3a8',
          800: '#008c84',
          900: '#006660',
        },
        
        dark: {
          950: '#000000',  // Preto Puro
          900: '#0A0A0A',  // Preto Principal
          800: '#1A1A1A',  // Cinza Escuro
          700: '#2A2A2A',
          600: '#3A3A3A',
          500: '#4A4A4A',
          400: '#6A6A6A',
          300: '#8A8A8A',
          200: '#AAAAAA',
          100: '#CACACA',
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      
      animation: {
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 217, 255, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-dark': 'linear-gradient(to bottom, #0A0A0A, #1A1A1A)',
      },
    },
  },
  plugins: [],
}