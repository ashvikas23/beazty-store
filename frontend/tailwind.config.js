/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0b0b0b",
        card: "#111111",
        red: "#dc2626",
        redDark: "#7f1d1d",
        textMuted: "#9ca3af",
        borderDark: "#1f1f1f"
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
