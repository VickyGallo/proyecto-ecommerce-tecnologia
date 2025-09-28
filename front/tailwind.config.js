/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'quaternary': { //casal 
    '50': '#f2f9f9',
    '100': '#ddeff0',
    '200': '#bfdfe2',
    '300': '#92c7ce',
    '400': '#5ea7b2',
    '500': '#438b97',
    '600': '#3a7280',
    '700': '#335c67',
    '800': '#314f59',
    '900': '#2d444c',
    '950': '#1a2b32',
},
'secondary': { //finch
    '50': '#f5f5f0',
    '100': '#e8e8df',
    '200': '#d4d3c2',
    '300': '#b8b79e',
    '400': '#9e9e7d',
    '500': '#828260',
    '600': '#616247',
    '700': '#4f503b',
    '800': '#404133',
    '900': '#38392e',
    '950': '#1d1d16',
},

'primary': { //fire-bush
    '50': '#fdf8ed',
    '100': '#f7eace',
    '200': '#efd298',
    '300': '#e6b763',
    '400': '#e09f3e',
    '500': '#d88128',
    '600': '#bf6220',
    '700': '#9f461e',
    '800': '#82381e',
    '900': '#6b2f1c',
    '950': '#3d160b',
},
'tertiary': { //mexican-red
    '50': '#fdf3f3',
    '100': '#fbe5e5',
    '200': '#f8d0d0',
    '300': '#f3aeaf',
    '400': '#ea7f80',
    '500': '#dd5657',
    '600': '#c9393a',
    '700': '#9e2a2b',
    '800': '#8c2829',
    '900': '#752728',
    '950': '#3f1010',
},
      }
    },
  },
  plugins: [],
}

