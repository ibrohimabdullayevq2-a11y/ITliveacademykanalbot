/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#090a0f',
          light: '#f8fafc',
        },
        surface: {
          dark: '#11131a',
          light: '#ffffff',
        },
        surfaceHover: {
          dark: '#181b24',
          light: '#f1f5f9',
        },
        borderDark: '#202432',
        borderLight: '#e2e8f0',
        cyanAccent: {
          DEFAULT: '#00f2fe',
          glow: 'rgba(0, 242, 254, 0.35)',
        },
        violetAccent: {
          DEFAULT: '#7928ca',
          glow: 'rgba(121, 40, 202, 0.35)',
        },
        emeraldAccent: {
          DEFAULT: '#10b981',
          glow: 'rgba(16, 185, 129, 0.35)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px rgba(0, 242, 254, 0.25)',
        'glow-violet': '0 0 25px rgba(121, 40, 202, 0.25)',
        'glow-emerald': '0 0 25px rgba(16, 185, 129, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
