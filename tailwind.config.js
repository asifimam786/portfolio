/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    screens: {
      'xs': '320px',
      // => @media (min-width: 320px) { ... }
      'mobile': '640px',
      // => @media (min-width: 640px) { ... }

      'tablet': '768px',
      // => @media (min-width: 768px) { ... }

      'laptop': '1024px',
      // => @media (min-width: 1024px) { ... }

      'desktop': '1280px',
      // => @media (min-width: 1280px) { ... }
    },
    fontFamily: {
      'poppins': ['Poppins', 'sans-serif'],
      'urbanist': ['Urbanist', 'sans-serif'],
    },
    extend: {
      colors: {
        PrimaryColor: '#01FE6D',
      }
    },
  },
  plugins: [],
}

