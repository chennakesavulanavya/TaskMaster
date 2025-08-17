/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      backgroundImage: {
        'mesh': 'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgba(236,72,153,0.25), transparent 35%), radial-gradient(circle at 0% 80%, rgba(34,197,94,0.25), transparent 35%)'
      },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-6px)' } }
      },
      animation: { floaty: 'floaty 6s ease-in-out infinite' }
    },
  },
  plugins: [],
}
