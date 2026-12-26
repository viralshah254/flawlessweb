import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#D4A853",
          light: "#E5C57A",
          dark: "#B8923F",
          50: "#FBF7ED",
          100: "#F5ECDA",
          200: "#EBD9B5",
          300: "#E0C690",
          400: "#D4A853",
          500: "#C9A048",
          600: "#B8923F",
          700: "#957432",
          800: "#725826",
          900: "#4F3D1A",
        },
        navy: {
          DEFAULT: "#0D1B2A",
          light: "#1B2D44",
          50: "#E8ECF0",
          100: "#C5CDD8",
          200: "#8B9DB5",
          300: "#5A7291",
          400: "#2D4A6E",
          500: "#1B2D44",
          600: "#152336",
          700: "#0D1B2A",
          800: "#091420",
          900: "#050D16",
        },
        midnight: "#0A1628",
        slate: "#94A3B8",
        ivory: "#F8F6F3",
        stone: "#E8E6E3",
        charcoal: "#1A1A2E",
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
        "fade-up": "fade-up 0.8s ease-out forwards",
        "slide-left": "slide-in-left 0.8s ease-out forwards",
        "slide-right": "slide-in-right 0.8s ease-out forwards",
        "scale-in": "scale-in 0.6s ease-out forwards",
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        "text-reveal": "text-reveal 0.8s ease-out forwards",
        "gradient-shift": "gradient-shift 8s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "ken-burns": "ken-burns 20s ease-in-out infinite",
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
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 168, 83, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(212, 168, 83, 0)" },
        },
        "text-reveal": {
          "0%": { opacity: "0", transform: "translateY(100%)", clipPath: "inset(100% 0 0 0)" },
          "100%": { opacity: "1", transform: "translateY(0%)", clipPath: "inset(0% 0 0 0)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" },
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0D1B2A 0%, #152336 25%, #1B2D44 50%, #152336 75%, #0D1B2A 100%)",
        "gold-gradient": "linear-gradient(135deg, #D4A853 0%, #E5C57A 50%, #D4A853 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
