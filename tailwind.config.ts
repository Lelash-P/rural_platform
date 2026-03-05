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
        medical: {
          blue: "#3B82F6",
          lightBlue: "#DBEAFE",
          white: "#FFFFFF",
          green: "#10B981",
          lightGreen: "#D1FAE5",
        },
      },
    },
  },
  plugins: [],
};
export default config;
