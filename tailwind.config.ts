import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pastel color palette
        'pastel-pink': '#FFD6E8',
        'pastel-purple': '#E6D9FF',
        'pastel-blue': '#D6E8FF',
        'pastel-green': '#D6FFE8',
        'pastel-peach': '#FFE6D6',
        'pastel-yellow': '#FFF6D6',
        'soft-pink': '#FFB3D9',
        'soft-purple': '#CCB3FF',
        'soft-blue': '#B3D9FF',
        'soft-green': '#B3FFD9',
        'magenta': '#FF6BB3',
        'lavender': '#B380FF',
        'sky': '#6BB3FF',
        'mint': '#6BFFB3',
      },
      fontFamily: {
        'display': ['Poppins', 'sans-serif'],
        'body': ['Quicksand', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;

