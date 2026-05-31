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
        brand: {
          red: "#E34D4D",
          cream: "#FFF6EF",
          pink: "#F7D4E4",
          yellow: "#FFC857",
          dark: "#2B2B2B",
          brown: "#705C50",
          "red-light": "#FDEAEA",
          "red-dark": "#C93A3A",
          "cream-dark": "#F5EAE0",
        },
      },
      fontFamily: {
        heading: ["var(--font-baloo)", "sans-serif"],
        body: ["var(--font-nunito)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "float-slow": "float 5s ease-in-out infinite",
        "float-fast": "float 2s ease-in-out infinite",
        steam: "steam 2s ease-out infinite",
        wiggle: "wiggle 0.5s ease-in-out",
        "bounce-soft": "bounceSoft 2s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(0) scaleX(1)" },
          "50%": { opacity: "0.6", transform: "translateY(-20px) scaleX(1.2)" },
          "100%": { opacity: "0", transform: "translateY(-40px) scaleX(0.8)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        bounceSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(227, 77, 77, 0.3)",
        "glow-yellow": "0 0 20px rgba(255, 200, 87, 0.4)",
        card: "0 8px 32px rgba(43, 43, 43, 0.08)",
        "card-hover": "0 20px 60px rgba(43, 43, 43, 0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
