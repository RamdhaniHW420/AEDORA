import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1677C8",
          sky: "#4BA8F0",
          hot: "#0F62A8",
          deep: "#102E4A",
          ice: "#E3F3FD",
          surface: "#F2F9FE",
          line: "#9AD0F5",
          leaf: "#2BB664",
          sun: "#FF9E2C",
          lemon: "#FFD43B",
          grape: "#7E5BEF",
          red: "#D63031",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
