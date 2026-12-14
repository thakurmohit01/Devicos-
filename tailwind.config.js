/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        warmwhite: '#FBF8F3',
        pine: {
          DEFAULT: '#2F5D50',
          deep: '#23473D',
          soft: '#E6EFEA',
        },
        terracotta: {
          DEFAULT: '#C8643B',
          btn: '#AD4D26',
          hover: '#943F1D',
          light: '#F4DFD4',
        },
        sand: {
          DEFAULT: '#EADFCF',
          light: '#F4EDE2',
        },
        charcoal: '#2A2A2A',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -10px rgba(47, 93, 80, 0.10)',
        card: '0 4px 20px -6px rgba(42, 42, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
