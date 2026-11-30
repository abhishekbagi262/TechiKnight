/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Professional Emergency Design System
        navy: {
          900: '#0E1C2D',
          800: '#14283F', // Deep Navy (Brand & Navbar)
          700: '#1B3654',
          600: '#234468',
        },
        blue: {
          brand: '#245B87', // Primary Blue (Action & Interactive)
          light: '#EBF3F9',
        },
        emergency: {
          red: '#D83A45', // Emergency Red (Critical Only)
          dark: '#B52832',
          light: '#FDECEE',
        },
        safe: {
          green: '#27846A', // Success Green
          light: '#EAF5F1',
        },
        warning: {
          amber: '#D69A35', // Warning Amber
          light: '#FBF5EB',
        },
        surface: {
          bg: '#F5F7FA',    // Neutral Background
          card: '#FFFFFF',  // Clean Surface
          subtle: '#F8FAFC',
          border: '#E2E8EF',
          borderDark: '#CBD5E1',
        },
        ink: {
          primary: '#182433',   // Primary High-contrast Text
          secondary: '#647386', // Secondary Text
          muted: '#8B97A6',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(16, 28, 44, 0.05), 0 1px 2px 0 rgba(16, 28, 44, 0.03)',
        card: '0 4px 6px -1px rgba(16, 28, 44, 0.05), 0 2px 4px -1px rgba(16, 28, 44, 0.03)',
        float: '0 10px 15px -3px rgba(16, 28, 44, 0.08), 0 4px 6px -2px rgba(16, 28, 44, 0.04)',
      }
    },
  },
  plugins: [],
}
