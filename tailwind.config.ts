import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0909", // שחור חם
        wine: "#8a1c33", // אדום יין
        "wine-deep": "#4a0d1a",
        rose: "#d4455f", // אדום בהיר לדגשים על רקע כהה
        ivory: "#faf7f2", // לבן חם
        mist: "#efe9e2",
      },
      fontFamily: {
        sans: ["var(--font-heebo)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        display: ["var(--font-display)", "serif"],
      },
      keyframes: {
        shine: {
          "0%, 55%": { transform: "translateX(-160%) skewX(-20deg)" },
          "100%": { transform: "translateX(360%) skewX(-20deg)" },
        },
        drop: {
          "0%": { transform: "translateY(-110%)" },
          "100%": { transform: "translateY(260%)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 10px 30px rgba(138,28,51,0.45), 0 0 0 0 rgba(212,69,95,0.45)" },
          "50%": { boxShadow: "0 10px 30px rgba(138,28,51,0.45), 0 0 0 14px rgba(212,69,95,0)" },
        },
        draw: { to: { strokeDashoffset: "0" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        shine: "shine 3.6s ease-in-out infinite",
        drop: "drop 1.9s ease-in-out infinite",
        glow: "glow 2.4s ease-out infinite",
        draw: "draw 0.9s 0.2s ease-out forwards",
        float: "float 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
