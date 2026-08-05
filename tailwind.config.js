/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#EFEDE4",
        panel: "#FFFFFF",
        panel2: "#E4E1D4",
        edge: "#111111",
        cyan: {
          DEFAULT: "#1435F0",
          soft: "#5C74FF",
          dim: "#0B1F99",
        },
        violet: {
          DEFAULT: "#FF2D8A",
          soft: "#FF6FB0",
        },
        coral: {
          DEFAULT: "#FF4B1F",
          soft: "#FF8563",
        },
        acid: "#F4FF3D",
        ink: {
          DEFAULT: "#111111",
          dim: "#3A3A3A",
          faint: "#6B6B6B",
        },
      },
      fontFamily: {
        display: ["Archivo Black", "Rajdhani", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "7px 7px 0 0 #111111",
        "glow-coral": "7px 7px 0 0 #FF4B1F",
        "glow-violet": "7px 7px 0 0 #FF2D8A",
        brutal: "10px 10px 0 0 #111111",
        "brutal-sm": "4px 4px 0 0 #111111",
      },
      backgroundImage: {
        grid: "linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px)",
      },
      keyframes: {
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "spin-slow-rev": { to: { transform: "rotate(-360deg)" } },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-14px) rotate(1deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 12s linear infinite",
        "spin-slow-rev": "spin-slow-rev 16s linear infinite",
        scan: "scan 3s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.5s ease-in-out infinite",
        marquee: "marquee 18s linear infinite",
      },
    },
  },
  plugins: [],
};
