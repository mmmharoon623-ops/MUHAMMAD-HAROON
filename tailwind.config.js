/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "charcoal": "#2B2B2B",
                "black": "#000000",
                "white": "#FFFFFF",
                "off-white": "#F7FAFC",
            },
            fontFamily: {
                "display": ["Newsreader", "serif"],
                "sans": ["Newsreader", "serif"],
            },
        },
    },
    plugins: [],
}
