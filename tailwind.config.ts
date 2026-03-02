import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{html,js,ts,jsx,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Brand colors (no Figma counterpart → will show as "No Figma")
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        secondary: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      spacing: {
        // ✅ Matches Figma spacing tokens (raw pixel values)
        '2': '2',
        '4': '4',
        '5': '5',
        '6': '6',
        '8': '8',
        '10': '10',
        '16': '16',
        '20': '20',
        // Extra code-only tokens (will show as "No Figma")
        '12': '12',
        '24': '24',
        '32': '32',
      },
      fontSize: {
        // Some will match Figma typography sizes
        'base': '16px',
        'xs': '12px',
        'sm': '14px',
        'lg': '18px',
        'xl': '20px',
        '2xl': '24px',
        '4xl': '36px',
        '5xl': '48px',
        '6xl': '56px',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        bold: '700',
        extrabold: '800',
      },
      lineHeight: {
        normal: '24px',
        tight: '20px',
        relaxed: '28px',
      },
      borderRadius: {
        // ✅ Matches Figma border-radius tokens (raw values)
        '2': '2',
        '4': '4',
        '17': '17',
        '20': '20',
        '31': '31',
        '100': '100',
        // Extra code-only tokens
        'sm': '4px',
        'md': '8',
        'lg': '12',
        'xl': '16',
        'full': '9999',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
} satisfies Config
