/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#C0392B',
                dark: '#111111',
            },
            screens: {
                'mobile': '320px',
                'tablet': '768px',
                'desktop': '1024px',
                'wide': '1440px',
            },
        },
    },
    plugins: [],
}