/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2177b0',
        secondary: '#333333',
        accent: '#2177b0',
        background: '#ffffff',
        text: '#666666',
        'on-primary': '#1a1a2e',
        'on-secondary': '#ffffff',
      },
      fontFamily: {
        heading: ['DM Sans', 'serif'],
        body: ['Merriweather', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
