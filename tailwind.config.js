/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // tous tes fichiers React
  ],
  darkMode: "class",
  theme: { extend: {
      transitionProperty: {
        'colors': 'background-color, border-color, color',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
    },
   },
  plugins: [],
};
