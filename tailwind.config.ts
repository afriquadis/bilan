import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Palette de couleurs ADOUCIE pour le confort visuel
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',  // Orange plus doux
          400: '#fb923c',  // Orange principal adouci
          500: '#f97316',  // Orange plus doux
          600: '#ea580c',  // Orange plus doux
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        secondary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',  // Bleu plus doux
          500: '#3b82f6',  // Bleu principal adouci
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',  // Bleu foncé plus doux
          900: '#1e3a8a',
        },
        accent: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',  // Vert plus doux
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Couleurs spéciales pour les dégradés - ADOUCIES
        gradient: {
          start: '#fb923c',    // Orange plus doux
          middle: '#fdba74',   // Orange clair plus doux
          end: '#1e40af',      // Bleu foncé plus doux
          dark: '#1e3a8a',     // Bleu très foncé plus doux
        },
        // Couleurs neutres modernisées et adoucies
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
        // Nouvelles couleurs AFRIQUADIS adoucies
        afriquadis: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Couleurs orange adoucies
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Couleurs bleu foncé adoucies
        darkBlue: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        
        // 🌟 COULEURS KLOOK SANS VIOLET 🌟
        // Couleurs primaires pour les dégradés (orange → bleu → vert)
        klook: {
          from: '#fb923c',
          via: '#3b82f6',
          to: '#22c55e',
        },
        // Couleurs d'accent pour les éléments secondaires (sans violet)
        klookAccent: {
          yellow: '#f59e0b',
          pink: '#ec4899',
          violet: '#22c55e', // remplacé par un vert
          cyan: '#22d3ee',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        
        // Dégradés Orange-Bleu (existants) - ADOUCIS
        'gradient-hero': 'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #3b82f6 75%, #1e40af 100%)',
        'gradient-card': 'linear-gradient(135deg, #fb923c 0%, #3b82f6 100%)',
        'gradient-section': 'linear-gradient(180deg, #fb923c 0%, #3b82f6 100%)',
        'gradient-overlay': 'linear-gradient(135deg, rgba(251, 146, 60, 0.08) 0%, rgba(59, 130, 246, 0.08) 100%)',
        
        // NOUVEAUX DÉGRADÉS COLORÉS
        // Dégradés Verts
        'gradient-green': 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
        'gradient-emerald': 'linear-gradient(135deg, #34d399 0%, #10b981 50%, #059669 100%)',
        'gradient-teal': 'linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)',
        
        // Dégradés (remplacés pour éviter le violet)
        'gradient-purple': 'linear-gradient(135deg, #34d399 0%, #10b981 50%, #059669 100%)',
        'gradient-violet': 'linear-gradient(135deg, #93c5fd 0%, #60a5fa 50%, #3b82f6 100%)',
        'gradient-indigo': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1e40af 100%)',
        
        // Dégradés Roses
        'gradient-pink': 'linear-gradient(135deg, #ec4899 0%, #db2777 50%, #be185d 100%)',
        'gradient-rose': 'linear-gradient(135deg, #f43f5e 0%, #e11d48 50%, #be123c 100%)',
        'gradient-fuchsia': 'linear-gradient(135deg, #d946ef 0%, #c026d3 50%, #a21caf 100%)',
        
        // Dégradés Jaunes/Oranges
        'gradient-yellow': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
        'gradient-amber': 'linear-gradient(135deg, #fcd34d 0%, #fbbf24 50%, #f59e0b 100%)',
        'gradient-orange-warm': 'linear-gradient(135deg, #fdba74 0%, #fb923c 50%, #f97316 100%)',
        
        // Dégradés Bleus
        'gradient-blue-light': 'linear-gradient(135deg, #93c5fd 0%, #60a5fa 50%, #3b82f6 100%)',
        'gradient-blue-dark': 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 50%, #1e293b 100%)',
        'gradient-cyan': 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 50%, #0891b2 100%)',
        
        // Dégradés Multi-couleurs
        'gradient-sunset': 'linear-gradient(135deg, #fbbf24 0%, #fb923c 25%, #ec4899 50%, #8b5cf6 75%, #06b6d4 100%)',
        'gradient-aurora': 'linear-gradient(135deg, #10b981 0%, #06b6d4 25%, #8b5cf6 50%, #ec4899 75%, #f59e0b 100%)',
        'gradient-ocean': 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 25%, #10b981 50%, #059669 75%, #0f766e 100%)',
        'gradient-fire': 'linear-gradient(135deg, #fef3c7 0%, #fbbf24 25%, #f97316 50%, #dc2626 75%, #991b1b 100%)',
        'gradient-forest': 'linear-gradient(135deg, #dcfce7 0%, #86efac 25%, #22c55e 50%, #16a34a 75%, #15803d 100%)',
        
        // Dégradés Subtils
        'gradient-neutral': 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
        'gradient-warm': 'linear-gradient(135deg, #fef2f2 0%, #fecaca 50%, #fca5a5 100%)',
        'gradient-cool': 'linear-gradient(135deg, #f0f9ff 0%, #bae6fd 50%, #7dd3fc 100%)',
        
        // Dégradés avec Transparence
        'gradient-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
        'gradient-overlay-colorful': 'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(59, 130, 246, 0.1) 50%, rgba(139, 92, 246, 0.1) 100%)',
        
        // 🌟 DÉGRADÉS INSPIRÉS (SANS VIOLET)
        // Dégradé Klook - Orange → Bleu (sans violet)
        'gradient-klook': 'linear-gradient(180deg, #fdba74 0%, #fb923c 20%, #f97316 40%, #60a5fa 60%, #3b82f6 80%, #1e40af 100%)',
        
        // Dégradé Experience - Bleu vers Orange/Jaune (comme sur la seconde image)
        'gradient-experience': 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 15%, #3b82f6 30%, #60a5fa 45%, #fbbf24 60%, #f59e0b 75%, #f97316 90%, #ea580c 100%)',
        
        // Dégradé Mobile App - Bleu clair vers Bleu foncé (sans violet)
        'gradient-mobile-app': 'linear-gradient(180deg, #dbeafe 0%, #bfdbfe 15%, #93c5fd 30%, #60a5fa 45%, #3b82f6 60%, #2563eb 75%, #1e40af 90%, #1e3a8a 100%)',
        
        // Dégradé Modern UI - Rose pastel vers Bleu profond (sans violet à la fin)
        'gradient-modern-ui': 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 20%, #f9a8d4 40%, #ec4899 60%, #be185d 80%, #1e40af 100%)',
        
        // Dégradé Sunset Mobile - Orange chaud vers Bleu froid
        'gradient-sunset-mobile': 'linear-gradient(180deg, #fed7aa 0%, #fdba74 20%, #fb923c 40%, #f97316 60%, #ea580c 80%, #1e40af 100%)',
        
        // Dégradé Aurora Mobile - Vert émeraude vers Bleu royal
        'gradient-aurora-mobile': 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 20%, #6ee7b7 40%, #10b981 60%, #059669 80%, #1e40af 100%)',
        
        // Dégradé Ocean Deep - Bleu océan vers Bleu nuit
        'gradient-ocean-deep': 'linear-gradient(180deg, #0ea5e9 0%, #0284c7 25%, #0369a1 50%, #075985 75%, #0c4a6e 100%)',
        
        // Dégradé Fire Warm - Jaune doré vers Rouge chaud
        'gradient-fire-warm': 'linear-gradient(135deg, #fef3c7 0%, #fde68a 25%, #fbbf24 50%, #f59e0b 75%, #dc2626 100%)',
        
        // Dégradé Forest Fresh - Vert clair vers Vert forêt
        'gradient-forest-fresh': 'linear-gradient(180deg, #dcfce7 0%, #bbf7d0 25%, #86efac 50%, #4ade80 75%, #16a34a 100%)',
        
        // Dégradé Glass Modern - Transparent vers Blanc translucide
        'gradient-glass-modern': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.1) 25%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.2) 75%, rgba(255, 255, 255, 0.25) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-down': 'fadeInDown 0.8s ease-out',
        'slide-in-left': 'slideInLeft 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
        'scale-up': 'scaleUp 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'pulse-gentle': 'pulseGentle 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        
        // NOUVELLES ANIMATIONS DE DÉGRADÉS
        'gradient-flow': 'gradientFlow 6s ease-in-out infinite',
        'gradient-rotate': 'gradientRotate 8s linear infinite',
        'color-shift': 'colorShift 10s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleUp: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200px 0' },
          '100%': { backgroundPosition: 'calc(200px + 100%) 0' },
        },
        
        // NOUVELLES ANIMATIONS DE DÉGRADÉS
        gradientFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        gradientRotate: {
          '0%': { background: 'linear-gradient(0deg, var(--gradient-start), var(--gradient-end))' },
          '100%': { background: 'linear-gradient(360deg, var(--gradient-start), var(--gradient-end))' },
        },
        colorShift: {
          '0%, 100%': { filter: 'hue-rotate(0deg)' },
          '50%': { filter: 'hue-rotate(180deg)' },
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 25px rgba(0, 0, 0, 0.12)',
        'large': '0 8px 40px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 20px rgba(251, 146, 60, 0.3)',
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.3)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.3)',
        'glow-pink': '0 0 20px rgba(236, 72, 153, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '40px',
        '3xl': '64px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}

export default config
