/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#111827', // Deep background
          primary: '#f0871f', // Primary CTA button color (Orange)
          dark: '#0f111a',
          card: '#ffffff',
          textMain: '#1f2937',
          textMuted: '#6b7280'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
