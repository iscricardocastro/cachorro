/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tech: {
          50: "#f5f8ff",
          100: "#e0e9ff",
          200: "#bfd3ff",
          300: "#93b1ff",
          400: "#5c82ff",
          500: "#2d5aff",
          600: "#1b3fcc",
          700: "#1a3699",
          800: "#192f7a",
          900: "#15255a",
        },
        ink: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};