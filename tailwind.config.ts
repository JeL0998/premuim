import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
  theme: {
    screens: { xs: "480px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: { brand: { DEFAULT: "rgb(var(--brand)/<alpha-value>)" } },
      boxShadow: { soft: "0 10px 30px -12px rgba(0,0,0,.25)" }
    }
  },
  plugins: []
};
export default config;
