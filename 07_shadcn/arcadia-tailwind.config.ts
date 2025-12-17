// Arcadia Motors Tailwind Config for shadcn/ui
// Extend your existing tailwind.config.js with these settings

import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "sm": "540px",
        "md": "720px",
        "lg": "960px",
        "xl": "1140px",
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Arcadia specific
        'arcadia-azure': '#007EA7',
        'arcadia-white': '#FFFFFF',
        'arcadia-black': '#0A0A0B',
      },
      borderRadius: {
        'none': '0',
        'xs': '2px',
        'sm': '6px',
        'md': '10px',
        'lg': '14px',
        'pill': '999px',
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
        '48': '48px',
        '64': '64px',
      },
      boxShadow: {
        'arcadia-sm': '0 1px 2px rgba(0,0,0,0.06)',
        'arcadia-md': '0 2px 6px rgba(0,0,0,0.10)',
        'arcadia-lg': '0 4px 12px rgba(0,0,0,0.12)',
        'arcadia-xl': '0 8px 24px rgba(0,0,0,0.16)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['56px', { lineHeight: '64px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'display-l': ['48px', { lineHeight: '56px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'display-m': ['36px', { lineHeight: '44px', letterSpacing: '-0.005em', fontWeight: '600' }],
        'head-l': ['28px', { lineHeight: '36px', fontWeight: '600' }],
        'head-m': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'head-s': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'body-l': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-m': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-s': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '16px', fontWeight: '400' }],
      },
      transitionDuration: {
        'micro': '120ms',
        'small': '180ms',
        'medium': '240ms',
        'large': '320ms',
        'view': '480ms',
      },
      transitionTimingFunction: {
        'arcadia-enter': 'cubic-bezier(0.1, 0, 0, 1)',
        'arcadia-exit': 'cubic-bezier(0.2, 0, 0, 1)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
