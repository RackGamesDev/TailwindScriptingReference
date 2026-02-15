/** @type {import('tailwindcss').Config} */
export default { //Archivo de configuracion para opciones extendidas de Tailwind
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'mi-color': '#fe446a',
      },
    },
  },
  plugins: [],
};
