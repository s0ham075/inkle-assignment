/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                montserrat: ['Montserrat', 'sans-serif'],
                sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
            },
            colors: {
                primary: {
                    DEFAULT: '#5b4cff',
                    dark: '#4537d9',
                    light: 'rgba(91, 76, 255, 0.1)',
                    shadow: 'rgba(91, 76, 255, 0.3)',
                },
                text: {
                    dark: '#333333',
                    grey: '#666666',
                    light: '#9e9e9e',
                    header: '#1a1a1a',
                },
                bg: {
                    light: '#fafafa',
                    hover: '#f5f5f5',
                    selected: '#f0f0ff',
                },
                border: {
                    light: '#e0e0e0',
                    lighter: '#f0f0f0',
                },
                status: {
                    error: '#d32f2f',
                    errorBg: '#ffe5e5',
                    info: '#1976d2',
                    infoBg: '#e3f2fd',
                }
            },
            boxShadow: {
                'dropdown': '0 4px 20px rgba(0, 0, 0, 0.1)',
                'modal': '0 4px 24px rgba(0, 0, 0, 0.1)',
                'focus': '0 0 0 3px rgba(91, 76, 255, 0.1)',
                'header': '0 1px 3px rgba(0, 0, 0, 0.05)',
            },
            borderRadius: {
                'inherit': 'inherit',
            },
            keyframes: {
                slideIn: {
                    'from': { transform: 'translateY(20px)', opacity: '0' },
                    'to': { transform: 'translateY(0)', opacity: '1' },
                }
            },
            animation: {
                slideIn: 'slideIn 0.2s ease-out',
            }
        },
    },
    plugins: [],
}
