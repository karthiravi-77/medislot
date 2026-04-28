/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: { 50:'#f0fdf4', 500:'#22c55e', 600:'#16a34a', 700:'#15803d' },
        medical:  { blue:'#0ea5e9', teal:'#14b8a6', red:'#ef4444', purple:'#8b5cf6' },
        status:   { waiting:'#f59e0b', active:'#3b82f6', done:'#22c55e', cancelled:'#ef4444' },
      },
      animation: {
        'fade-in':  'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn:  { from:{opacity:'0'},                               to:{opacity:'1'} },
        slideUp: { from:{transform:'translateY(12px)',opacity:'0'},  to:{transform:'translateY(0)',opacity:'1'} },
      },
    },
  },
  plugins: [],
}

