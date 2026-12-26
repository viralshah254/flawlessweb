import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#C8956C",
          light: "#E8C4A0",
          dark: "#A67B54",
          50: "#FBF6F1",
          100: "#F5EDE4",
          200: "#EBDBC9",
          300: "#DFC3A6",
          400: "#D4AC89",
          500: "#C8956C",
          600: "#B57D52",
          700: "#966741",
          800: "#6E4C31",
          900: "#463121",
        },
        champagne: "#F5EDE4",
        ivory: "#FAF9F7",
        forest: { DEFAULT: "#2D4A3E", light: "#3D6555" },
        blush: "#F0E0D6",
        charcoal: "#1A1A1A",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out 2s infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "petal-1": "petal-fall 12s linear infinite",
        "petal-2": "petal-fall 15s linear 3s infinite",
        "petal-3": "petal-fall 18s linear 6s infinite",
        "petal-4": "petal-fall 14s linear 1s infinite",
        "petal-5": "petal-fall 16s linear 4s infinite",
        "fade-up": "fade-up 0.8s ease-out forwards",
        "slide-left": "slide-in-left 0.8s ease-out forwards",
        "slide-right": "slide-in-right 0.8s ease-out forwards",
        "scale-in": "scale-in 0.6s ease-out forwards",
        "draw-line": "draw-line 1.5s ease-out forwards",
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        "text-reveal": "text-reveal 0.8s ease-out forwards",
        "gradient-shift": "gradient-shift 8s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "petal-fall": {
          "0%": {
            transform: "translateY(-10vh) translateX(0) rotate(0deg)",
            opacity: "0",
          },
          "10%": { opacity: "0.8" },
          "90%": { opacity: "0.6" },
          "100%": {
            transform: "translateY(105vh) translateX(100px) rotate(720deg)",
            opacity: "0",
          },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "100%" },
          "100%": { strokeDashoffset: "0%" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(200, 149, 108, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(200, 149, 108, 0)" },
        },
        "text-reveal": {
          "0%": {
            opacity: "0",
            transform: "translateY(100%)",
            clipPath: "inset(100% 0 0 0)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0%)",
            clipPath: "inset(0% 0 0 0)",
          },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #1a1a1a 0%, #2d1f1a 25%, #3d2a1f 50%, #2d1f1a 75%, #1a1a1a 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #C8956C 0%, #E8C4A0 50%, #C8956C 100%)",
        "sunset-gradient":
          "linear-gradient(to bottom, #2d1f1a 0%, #5c3d2e 30%, #c8956c 60%, #e8c4a0 80%, #f5ede4 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
