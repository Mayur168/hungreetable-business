const plugin = require('tailwindcss/plugin')
module.exports = {
  darkMode: ['class', '[data-mode="dark"]'], // Toggle dark mode via class or attribute
  content: ['./src/**/*.{js,jsx,ts,tsx}'], // Adjust path if necessary
  theme: {
    extend: {
      keyframes: {
        placeholderFade: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        }
      },
      animation: {
        placeholderFade: 'placeholderFade 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        fadeOut: {
          '0%': { opacity: 1 },
          '100%': { opacity: 0 }
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out',
        fadeOut: 'fadeOut 0.2s ease-out'
      },
      colors: {
        card: {
          primary: 'var(--color-card-primary-bg)',
          secondary: 'var(--color-card-secondary-bg)'
        },
        background: 'var(--bg-color)', // Dynamic background color
        green: {
          DEFAULT: 'var(--color-green)' // Light or dark based on theme
        },
        brown: {
          DEFAULT: 'var(--color-brown)' // Light or dark based on theme
        }
      },
      textColor: {
        DEFAULT: 'var(--text-color)', // Dynamic text color
        default: 'var(--text-color)' // Explicitly define "text-default"
      },
      backgroundColor: {
        DEFAULT: 'var(--bg-color)' // Dynamic background color
      }
    }
  },
  plugins: []
}
