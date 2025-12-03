// Système de design moderne et harmonieux pour AFRIQUADIS
export const designSystem = {
  // Palette de couleurs douces et apaisantes
  colors: {
    // Couleurs primaires - Bleus apaisants
    primary: {
      50: '#f0f9ff',   // Bleu très clair
      100: '#e0f2fe',  // Bleu clair
      200: '#bae6fd',  // Bleu moyen-clair
      300: '#7dd3fc',  // Bleu moyen
      400: '#38bdf8',  // Bleu vif
      500: '#0ea5e9',  // Bleu principal
      600: '#0284c7',  // Bleu foncé
      700: '#0369a1',  // Bleu très foncé
      800: '#075985',  // Bleu sombre
      900: '#0c4a6e',  // Bleu profond
    },
    
    // Couleurs secondaires - Oranges chaleureux
    secondary: {
      50: '#fff7ed',   // Orange très clair
      100: '#ffedd5',  // Orange clair
      200: '#fed7aa',  // Orange moyen-clair
      300: '#fdba74',  // Orange moyen
      400: '#fb923c',  // Orange vif
      500: '#f97316',  // Orange principal
      600: '#ea580c',  // Orange foncé
      700: '#c2410c',  // Orange très foncé
      800: '#9a3412',  // Orange sombre
      900: '#7c2d12',  // Orange profond
    },
    
    // Couleurs neutres - Gris doux
    neutral: {
      50: '#fafafa',   // Gris très clair
      100: '#f5f5f5',  // Gris clair
      200: '#e5e5e5',  // Gris moyen-clair
      300: '#d4d4d4',  // Gris moyen
      400: '#a3a3a3',  // Gris moyen-foncé
      500: '#737373',  // Gris principal
      600: '#525252',  // Gris foncé
      700: '#404040',  // Gris très foncé
      800: '#262626',  // Gris sombre
      900: '#171717',  // Gris profond
    },
    
    // Couleurs sémantiques
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      500: '#22c55e',
      600: '#16a34a',
    },
    
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      500: '#f59e0b',
      600: '#d97706',
    },
    
    error: {
      50: '#fef2f2',
      100: '#fee2e2',
      500: '#ef4444',
      600: '#dc2626',
    },
    
    info: {
      50: '#eff6ff',
      100: '#dbeafe',
      500: '#3b82f6',
      600: '#2563eb',
    }
  },

  // Typographie moderne et lisible
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      display: ['Inter', 'system-ui', 'sans-serif'],
    },
    
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],      // 12px
      sm: ['0.875rem', { lineHeight: '1.25rem' }],   // 14px
      base: ['1rem', { lineHeight: '1.5rem' }],      // 16px
      lg: ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
      xl: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
      '2xl': ['1.5rem', { lineHeight: '2rem' }],    // 24px
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],  // 36px
      '5xl': ['3rem', { lineHeight: '1' }],          // 48px
      '6xl': ['3.75rem', { lineHeight: '1' }],       // 60px
    },
    
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    }
  },

  // Espacements cohérents
  spacing: {
    0: '0',
    1: '0.25rem',   // 4px
    2: '0.5rem',     // 8px
    3: '0.75rem',    // 12px
    4: '1rem',       // 16px
    5: '1.25rem',    // 20px
    6: '1.5rem',     // 24px
    8: '2rem',       // 32px
    10: '2.5rem',    // 40px
    12: '3rem',      // 48px
    16: '4rem',      // 64px
    20: '5rem',      // 80px
    24: '6rem',      // 96px
    32: '8rem',      // 128px
  },

  // Breakpoints responsive
  breakpoints: {
    sm: '640px',    // Mobile large
    md: '768px',    // Tablette
    lg: '1024px',   // Desktop small
    xl: '1280px',   // Desktop large
    '2xl': '1536px', // Desktop extra large
  },

  // Rayons de bordure
  borderRadius: {
    none: '0',
    sm: '0.125rem',   // 2px
    base: '0.25rem',   // 4px
    md: '0.375rem',    // 6px
    lg: '0.5rem',      // 8px
    xl: '0.75rem',     // 12px
    '2xl': '1rem',     // 16px
    '3xl': '1.5rem',   // 24px
    full: '9999px',
  },

  // Ombres douces et modernes
  boxShadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  },

  // Animations fluides
  transition: {
    duration: {
      75: '75ms',
      100: '100ms',
      150: '150ms',
      200: '200ms',
      300: '300ms',
      500: '500ms',
      700: '700ms',
      1000: '1000ms',
    },
    
    timing: {
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
    }
  },

  // Z-index cohérent
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  }
};

// Classes utilitaires pour le design system
export const designClasses = {
  // Containers responsive
  container: 'mx-auto px-4 sm:px-6 lg:px-8',
  containerSm: 'mx-auto px-4 sm:px-6',
  containerLg: 'mx-auto px-4 sm:px-6 lg:px-8 xl:px-12',
  
  // Sections avec espacement cohérent
  section: 'py-12 sm:py-16 lg:py-20',
  sectionSm: 'py-8 sm:py-12',
  sectionLg: 'py-16 sm:py-20 lg:py-24',
  
  // Grilles responsive
  grid: 'grid gap-4 sm:gap-6 lg:gap-8',
  gridCols: {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
  },
  
  // Cartes modernes
  card: 'bg-white rounded-xl shadow-sm border border-neutral-200 hover:shadow-md transition-shadow duration-200',
  cardBody: 'p-6',
  cardHeader: 'px-6 py-4 border-b border-neutral-200',
  cardFooter: 'px-6 py-4 border-t border-neutral-200',
  
  // Boutons modernes
  button: {
    base: 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
    primary: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500 shadow-sm hover:shadow-md',
    secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-500 shadow-sm hover:shadow-md',
    outline: 'border border-neutral-300 text-neutral-700 hover:bg-neutral-50 focus:ring-primary-500',
    ghost: 'text-neutral-700 hover:bg-neutral-100 focus:ring-primary-500',
    sizes: {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
      xl: 'px-8 py-4 text-lg',
    }
  },
  
  // Inputs modernes
  input: 'w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200',
  inputSm: 'w-full px-3 py-2 text-sm border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent',
  inputLg: 'w-full px-6 py-4 text-lg border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent',
  
  // Textes avec hiérarchie claire
  text: {
    h1: 'text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900',
    h2: 'text-3xl sm:text-4xl font-bold text-neutral-900',
    h3: 'text-2xl sm:text-3xl font-semibold text-neutral-900',
    h4: 'text-xl sm:text-2xl font-semibold text-neutral-900',
    h5: 'text-lg sm:text-xl font-medium text-neutral-900',
    h6: 'text-base sm:text-lg font-medium text-neutral-900',
    body: 'text-base text-neutral-700',
    bodySm: 'text-sm text-neutral-600',
    caption: 'text-xs text-neutral-500',
  }
};

export default designSystem;