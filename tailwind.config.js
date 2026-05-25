/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dark: {
          900: "#0d1117",
          800: "#161b22",
          700: "#21262d",
          600: "#30363d",
          500: "#484f58",
          400: "#8b949e",
          300: "#c9d1d9",
          200: "#e6edf3",
        },
        accent: {
          blue: "#58a6ff",
          green: "#3fb950",
          purple: "#bc8cff",
          orange: "#d29922",
          red: "#f85149",
        },
      },
    },
  },
  plugins: [],
};
