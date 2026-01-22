/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#4A5568", // Professional Gray
                "charcoal": "#1A202C", // Dark Charcoal
                "off-white": "#F7FAFC", // Off-White
                "light-charcoal": "#2D3748", // Medium Gray
                "accent": "#718096", // Accent Gray
            },
            fontFamily: {
                "display": ["Newsreader", "serif"],
                "sans": ["Newsreader", "serif"],
            },
        },
    },
    plugins: [],
}
