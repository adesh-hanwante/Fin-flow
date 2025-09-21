module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./components/**/*.{html,js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep trust foundation
        primary: {
          DEFAULT: "#1B365D", // Deep trust foundation
          50: "#F0F4F8", // Very light primary tint - slate-50
          100: "#D6E4F0", // Light primary tint - slate-100
          200: "#B8D4EA", // Medium light primary - slate-200
          300: "#9AC2E4", // Medium primary - slate-300
          400: "#7CB0DE", // Medium dark primary - slate-400
          500: "#5E9ED8", // Base primary variant - slate-500
          600: "#4A7FB8", // Dark primary - slate-600
          700: "#366098", // Darker primary - slate-700
          800: "#224178", // Very dark primary - slate-800
          900: "#1B365D", // Deepest primary - slate-900
        },
        
        // Secondary Colors - Supporting navigation
        secondary: {
          DEFAULT: "#2E5984", // Supporting navigation
          50: "#F2F6FA", // Very light secondary - blue-50
          100: "#E1EBF4", // Light secondary - blue-100
          200: "#C7DBEC", // Medium light secondary - blue-200
          300: "#ADCBE4", // Medium secondary - blue-300
          400: "#93BBDC", // Medium dark secondary - blue-400
          500: "#79ABD4", // Base secondary variant - blue-500
          600: "#5F8BB4", // Dark secondary - blue-600
          700: "#456B94", // Darker secondary - blue-700
          800: "#2B4B74", // Very dark secondary - blue-800
          900: "#2E5984", // Deepest secondary - blue-900
        },

        // Accent Colors - Growth celebration
        accent: {
          DEFAULT: "#00B894", // Growth celebration
          50: "#F0FDF9", // Very light accent - emerald-50
          100: "#CCFBEF", // Light accent - emerald-100
          200: "#99F6E0", // Medium light accent - emerald-200
          300: "#5EEAD4", // Medium accent - emerald-300
          400: "#2DD4BF", // Medium dark accent - emerald-400
          500: "#14B8A6", // Base accent variant - emerald-500
          600: "#0D9488", // Dark accent - emerald-600
          700: "#0F766E", // Darker accent - emerald-700
          800: "#115E59", // Very dark accent - emerald-800
          900: "#00B894", // Deepest accent - emerald-900
        },

        // Background Colors
        background: "#FAFBFC", // Clean canvas - gray-50
        surface: "#FFFFFF", // Content clarity - white

        // Text Colors
        text: {
          primary: "#2D3748", // Extended reading comfort - gray-700
          secondary: "#718096", // Supporting information - gray-500
        },

        // Status Colors
        success: {
          DEFAULT: "#38A169", // Achievement moments - green-600
          50: "#F0FFF4", // Very light success - green-50
          100: "#C6F6D5", // Light success - green-100
          500: "#48BB78", // Medium success - green-500
        },

        warning: {
          DEFAULT: "#D69E2E", // Attention without alarm - yellow-600
          50: "#FFFFF0", // Very light warning - yellow-50
          100: "#FEFCBF", // Light warning - yellow-100
          500: "#ECC94B", // Medium warning - yellow-500
        },

        error: {
          DEFAULT: "#E53E3E", // Clear concern - red-600
          50: "#FED7D7", // Very light error - red-50
          100: "#FEB2B2", // Light error - red-100
          500: "#F56565", // Medium error - red-500
        },

        // Border Colors
        border: {
          DEFAULT: "#E2E8F0", // Clean separation - gray-200
          light: "#F7FAFC", // Subtle separation - gray-50
        },
      },

      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
      },

      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'heading': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'subheading': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1.4', fontWeight: '500' }],
      },

      boxShadow: {
        'soft': '0 4px 12px rgba(27, 54, 93, 0.08)',
        'medium': '0 8px 24px rgba(27, 54, 93, 0.12)',
        'card': '0 2px 8px rgba(27, 54, 93, 0.06)',
        'floating': '0 12px 32px rgba(27, 54, 93, 0.15)',
      },

      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },

      transitionDuration: {
        '300': '300ms',
      },

      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}