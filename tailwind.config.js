/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'background': '#131314',
        'chat-bg': '#1E1F20',
        'user-prompt': '#444654',
        'nyai-response': '#2E2F30',
        'sidebar': '#1E1F20',
        'text-primary': '#E3E3E3',
        'text-secondary': '#B0B0B0',
        'accent': '#8AB4F8',
      },
    },
  },
  plugins: [],
}