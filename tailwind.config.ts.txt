import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        steel: "#2B4C6F",
        "steel-dark": "#1F3A56",
        "gray-blue": "#D6DEE6",
        "gray-blue-light": "#EEF2F6",
        graphite: "#2E2E2E",
        "graphite-dark": "#1A1A1A",
      },
      maxWidth: { content: "1280px" },
    },
  },
  plugins: [],
};
export default config;
