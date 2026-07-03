import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#070b14",
        panel: "#0e1624",
        panelSoft: "#101b2d",
        border: "rgba(148, 163, 184, 0.16)",
        text: "#e5eefc",
        muted: "#9fb0ca",
        accent: "#7dd3fc",
        accentStrong: "#38bdf8"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(125, 211, 252, 0.14), 0 20px 60px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        courseGrid:
          "linear-gradient(rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.07) 1px, transparent 1px)",
        ambient:
          "radial-gradient(circle at top, rgba(56, 189, 248, 0.14), transparent 32%), radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.12), transparent 22%), linear-gradient(180deg, #060912 0%, #0a1020 100%)"
      }
    }
  },
  plugins: []
};

export default config;
