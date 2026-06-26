/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        arctic: '#F1F6F4',
        mint: '#D9E8E2',
        yellow: '#FFC801',
        orange: '#FF9932',
        teal: '#114C5A',
        navy: '#172B36',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        pricing: '24px',
        btn: '14px',
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,0.15)',
        'card-hover': '0 20px 40px rgba(0,0,0,0.25)',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};
