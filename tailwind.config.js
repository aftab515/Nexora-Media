/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Same palette as the Nexora social posts.
        cream: '#F6F1E7',
        linen: '#EAE1CF',
        // The swoosh in the official logo.
        leaf: '#A8BE82',
        sage: {
          50: '#F3F6F1',
          100: '#E4EBE0',
          200: '#DCE3D6',
          300: '#C2CFBA',
          400: '#93A98A',
          500: '#6E8A62',
          600: '#4D6E3C',
          700: '#415E33',
        },
        forest: {
          50: '#EDF2EE',
          100: '#D5E0D9',
          300: '#6B8577',
          400: '#4C6658',
          500: '#3A5647',
          600: '#2A4A3B',
          700: '#1F3A2E',
          800: '#172C23',
          900: '#0F1F18',
        },
        gold: {
          300: '#E4D0A6',
          400: '#D3B680',
          500: '#B8975A',
          600: '#86682F',
        },
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', '"Fraunces Fallback"', '"Fraunces Fallback Android"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', '"Inter Fallback"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        elevated: '0 24px 48px -24px rgba(18, 36, 21, 0.22)',
        card: '0 12px 32px -20px rgba(18, 36, 21, 0.18)',
        popular: '0 28px 56px -24px rgba(30, 61, 32, 0.38)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
