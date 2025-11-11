/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Core System Colors
        background: 'var(--color-background)', // gray-50
        foreground: 'var(--color-foreground)', // slate-800
        border: 'var(--color-border)', // slate-200
        input: 'var(--color-input)', // white
        ring: 'var(--color-ring)', // blue-600
        
        // Card & Surface Colors
        card: {
          DEFAULT: 'var(--color-card)', // white
          foreground: 'var(--color-card-foreground)' // slate-800
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // white
          foreground: 'var(--color-popover-foreground)' // slate-800
        },
        
        // Muted Colors
        muted: {
          DEFAULT: 'var(--color-muted)', // slate-100
          foreground: 'var(--color-muted-foreground)' // slate-500
        },
        
        // Brand Primary Colors
        primary: {
          DEFAULT: 'var(--color-primary)', // blue-600
          foreground: 'var(--color-primary-foreground)' // white
        },
        
        // Brand Secondary Colors
        secondary: {
          DEFAULT: 'var(--color-secondary)', // slate-500
          foreground: 'var(--color-secondary-foreground)' // white
        },
        
        // Accent Colors
        accent: {
          DEFAULT: 'var(--color-accent)', // emerald-500
          foreground: 'var(--color-accent-foreground)' // white
        },
        
        // State Colors
        success: {
          DEFAULT: 'var(--color-success)', // emerald-600
          foreground: 'var(--color-success-foreground)' // white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // amber-600
          foreground: 'var(--color-warning-foreground)' // white
        },
        error: {
          DEFAULT: 'var(--color-error)', // red-600
          foreground: 'var(--color-error-foreground)' // white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // red-600
          foreground: 'var(--color-destructive-foreground)' // white
        },
        
        // Additional Brand Colors
        trust: {
          DEFAULT: 'var(--color-trust)', // indigo-500
          foreground: 'var(--color-trust-foreground)' // white
        },
        conversion: {
          DEFAULT: 'var(--color-conversion)', // amber-500
          foreground: 'var(--color-conversion-foreground)' // slate-800
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace']
      },
      fontSize: {
        'rhythm-xs': ['0.75rem', { lineHeight: '1.618', letterSpacing: '0.05em' }],
        'rhythm-sm': ['0.875rem', { lineHeight: '1.618', letterSpacing: '0.025em' }],
        'rhythm-base': ['1rem', { lineHeight: '1.618', letterSpacing: '0.015em' }],
        'rhythm-lg': ['1.125rem', { lineHeight: '1.618', letterSpacing: '0.01em' }],
        'rhythm-xl': ['1.25rem', { lineHeight: '1.618', letterSpacing: '0.005em' }],
        'rhythm-2xl': ['1.5rem', { lineHeight: '1.618', letterSpacing: '0' }],
        'rhythm-3xl': ['1.875rem', { lineHeight: '1.618', letterSpacing: '-0.025em' }],
        'rhythm-4xl': ['2.25rem', { lineHeight: '1.618', letterSpacing: '-0.05em' }],
        'rhythm-5xl': ['3rem', { lineHeight: '1.618', letterSpacing: '-0.075em' }],
        'rhythm-6xl': ['3.75rem', { lineHeight: '1.618', letterSpacing: '-0.1em' }]
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '144': '36rem'
      },
      boxShadow: {
        'brand': 'var(--shadow-brand)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.37)',
        'float': '0 20px 40px rgba(0, 0, 0, 0.1)',
        'hover': '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      },
      backdropBlur: {
        'brand': '20px'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s ease infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      },
      transitionDuration: {
        '400': '400ms'
      },
      borderRadius: {
        'brand': '8px',
        'brand-lg': '12px',
        'brand-xl': '16px'
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate')
  ]
}