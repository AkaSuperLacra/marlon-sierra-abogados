/** @type {import('tailwindcss').Config} */
export default {
  // Aquí le indicamos a Tailwind que busque las clases en todos los archivos .jsx, .tsx, .js y .ts dentro de la carpeta src
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Configuramos la fuente Inter, que es la recomendada para Tailwind
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Georgia', 'serif'], // Agregamos una fuente serif para los títulos
      },
      // Definimos los colores base del despacho para usarlos fácilmente
      colors: {
        'green-950': '#08251B',
        'green-900': '#104B37',
        'amber-500': '#F59E0B',
        'amber-600': '#D97706',
      }
    },
  },
  plugins: [],
}