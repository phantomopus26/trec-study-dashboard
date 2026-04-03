/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // darkMode 'class' kept intentionally — dark is always-on via <html class="dark">,
  // but the config enables dark: variants for future light-mode toggle support.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          700: '#1e293b',
          800: '#0f172a',
          900: '#0a0e1a',
        },
        accent: {
          green: '#22c55e',
          yellow: '#eab308',
          blue: '#3b82f6',
          red: '#ef4444',
        },
      },
    },
  },
  plugins: [],
};
