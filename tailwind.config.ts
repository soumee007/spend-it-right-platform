import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07101f",
        electric: "#45a3ff",
        mint: "#39df91",
        blossom: "#ff69c7",
      },
    },
  },
  plugins: [],
} satisfies Config;
