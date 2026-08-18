import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f4f0e8",
        "paper-deep": "#e9e1d3",
        ink: "#1d2926",
        dai: "#183b40",
        jade: "#5d8c7b",
        cinnabar: "#a5483f",
        gold: "#c5a66b",
        night: "#081d22",
      },
      fontFamily: {
        lxgw: ['"LXGW WenKai"', "serif"],
      },
      boxShadow: {
        paper: "0 20px 70px rgba(29, 41, 38, 0.09)",
      },
    },
  },
  plugins: [],
};

export default config;
