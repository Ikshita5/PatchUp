/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Porcelain neutral ramp. 50-200 are the light surfaces; 700-950 are
        // the charcoal surfaces used by the dark theme.
        ink: {
          50: '#f8f7f6',
          100: '#f1efed',
          200: '#e4e1de',
          300: '#cfcbc6',
          400: '#a3a0a0',
          500: '#858991',
          600: '#6b6f77',
          700: '#434851',
          800: '#2c313a',
          900: '#282d35',
          950: '#1d2129',
        },
        // Coral family (#EF786B) - urgency, primary actions.
        coral: {
          50: '#fdf1ef',
          100: '#fbdcd7',
          200: '#f8c2b9',
          300: '#f4a89b',
          400: '#ef786b',
          500: '#e15b4d',
          600: '#c94839',
          700: '#a63a2e',
          800: '#863227',
          900: '#6d2d24',
          950: '#3c130e',
        },
        // Teal family (#329E91) - positive progress, completed actions.
        sage: {
          50: '#eef8f6',
          100: '#d7efe9',
          200: '#b0e0d5',
          300: '#7fcdbf',
          400: '#52b8a8',
          500: '#329e91',
          600: '#257f74',
          700: '#1f665e',
          800: '#1b534d',
          900: '#174440',
          950: '#0b2a27',
        },
        // Soft mint supporting family (#E5F3EF) for tinted surfaces.
        mint: {
          50: '#f3faf8',
          100: '#e5f3ef',
          200: '#cde7e0',
          300: '#a8d5c9',
          400: '#7cbfae',
          500: '#57a692',
          600: '#428876',
          700: '#366d60',
          800: '#2d574e',
          900: '#264841',
          950: '#122a25',
        },
        // Blush family (#FCE9E7) for warm tinted surfaces.
        blush: {
          50: '#fef6f5',
          100: '#fce9e7',
          200: '#f8d2cd',
          300: '#f2b0a8',
          400: '#ef786b',
          500: '#e15b4d',
          600: '#c94839',
          700: '#a63a2e',
          800: '#863227',
          900: '#6d2d24',
          950: '#3c130e',
        },
        // Graphite family (#282D35) - headings and dark-theme surfaces.
        plum: {
          50: '#f4f5f7',
          100: '#e5e7eb',
          200: '#ccd0d8',
          300: '#aab1bd',
          400: '#858991',
          500: '#565c66',
          600: '#3d434e',
          700: '#282d35',
          800: '#22262d',
          900: '#1d2129',
          950: '#14171c',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out both',
        'fade-in': 'fadeIn 0.3s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
