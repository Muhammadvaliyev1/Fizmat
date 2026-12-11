/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        'Manrope' :'Manrope',
      },
      maxWidth: {
        '6.5xl': '1100px',
      },
      colors: {
        ink: "#0b1020",
        snow: "#eef2ff", 
        brand: {
          violet: "#7c5cff",
          cyan: "#22d3ee",
          gray : "#aab6d6",
          'blue': '#14246B',
          'blue-100': '#4B5878',
          'blue-200': '#0f1b3d',
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #7c5cff, #22d3ee)",
        "brand-diagonal": "linear-gradient(135deg, #7c5cff, #22d3ee)",
      },
      blur: {
        blob: "110px",
      },
      opacity: {
        28: "0.28",
        16: "0.16",
      },
      spacing: {
        "blob-lg": "520px",
        "blob-md": "480px",
      },
    },
  },
  plugins: [],
};
