import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "320px", // iPhone SE
      },
      fontFamily: {
        mada: ["Mada", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
