/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E6A835',
        background: '#071011',
        text: '#91A0AA',
        success: '#3DBE57',
        warning: '#F2B73D',
        error: '#E85C4B',
        info: '#4DA6E0',
      },
    },
  },
  plugins: [],
};
