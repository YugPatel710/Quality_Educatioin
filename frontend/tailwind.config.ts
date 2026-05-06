import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "ibm-blue": "#0F62FE",
        "soft-bg": "#0b1020",
        "card-bg": "#111827"
      }
    }
  },
  plugins: []
};

export default config;

