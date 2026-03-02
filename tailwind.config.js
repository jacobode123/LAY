/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        spinah: {
          50: '#edf8fc',
          100: '#d4eef8',
          200: '#afdff3',
          300: '#7ecbea',
          400: '#329ccc',
          500: '#2a89b5',
          600: '#236f96',
          700: '#1e5a7a',
          800: '#1a4a65',
          900: '#163d54',
          950: '#0d2636',
        },
        navy: {
          800: '#1a2332',
          900: '#0f1720',
          950: '#0a1018',
        },
      },
      fontFamily: {
        display: ['Cal Sans', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
