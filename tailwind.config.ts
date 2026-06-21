import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mincho: [
          "YuMincho",
          "Yu Mincho",
          "Hiragino Mincho ProN",
          "Hiragino Mincho Pro",
          "Noto Serif JP",
          "serif"
        ]
      },
      boxShadow: {
        book: "0 28px 70px rgba(54, 45, 34, 0.26), 0 8px 22px rgba(54, 45, 34, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
