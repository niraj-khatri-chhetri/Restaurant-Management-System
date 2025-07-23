/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
  ],

  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // or 'poppins', etc.
      },
      colors: {
        // ✅ Primary Green Theme
        primary: {
          DEFAULT: '#16a34a', // green-600
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },

        // ✅ Secondary Accent: Indigo (Optional)
        secondary: {
          DEFAULT: '#4f46e5', // indigo-600
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },

        // ✅ Gray Palette (UI + background)
        gray: {
          DEFAULT: '#6b7280',
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },

        // ✅ White Variants for Light Mode
        white: {
          DEFAULT: '#ffffff',
          50: '#ffffff',
          100: '#fdfdfd',
          200: '#fbfbfb',
          300: '#f9f9f9',
          400: '#f7f7f7',
          500: '#f5f5f5',
          600: '#f3f3f3',
          700: '#f1f1f1',
          800: '#efefef',
          900: '#ededed',
        },

        // ✅ Custom semantic theme colors
        surface: {
          light: '#ffffff', // card/light bg
          dark: '#1f2937', // gray-800
        },
        text: {
          light: '#1f2937', // gray-800
          dark: '#f3f4f6', // gray-100
          mutedLight: '#6b7280', // gray-500
          mutedDark: '#9ca3af', // gray-400
        },

        // ✅ Status Colors
        success: '#16a34a', // green-600
        warning: '#f59e0b', // amber-500
        error: '#dc2626', // red-600
      },

      boxShadow: {
        'eco-card':
          '0 4px 6px -1px rgb(22 163 74 / 0.1), 0 2px 4px -2px rgb(22 163 74 / 0.1)',
        'eco-hover':
          '0 20px 25px -5px rgb(22 163 74 / 0.15), 0 8px 10px -6px rgb(22 163 74 / 0.15)',
      },
      borderRadius: {
        organic: '30% 70% 70% 30% / 30% 30% 70% 70%',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms')({ strategy: 'class' }),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    // Optional: Your custom utility plugin
    function ({ addUtilities }) {
      const newUtilities = {
        '.eco-button': {
          backgroundColor: '#16a34a',
          color: 'white',
          padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem',
          fontWeight: '600',
        },
      };
      addUtilities(newUtilities, ['responsive', 'hover']);
    },
  ],
};
