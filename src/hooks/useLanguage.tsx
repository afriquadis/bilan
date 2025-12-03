'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'es' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Traductions
const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.diagnostic': 'Diagnostic',
    'nav.consultation': 'Consultation',
    'nav.products': 'Produits',
    'nav.contact': 'Contact',
    
    // Auth
    'auth.login': 'Connexion',
    'auth.register': 'Inscription',
    'auth.logout': 'Déconnexion',
    'auth.email': 'Email',
    'auth.password': 'Mot de passe',
    'auth.name': 'Nom',
    'auth.confirmPassword': 'Confirmer le mot de passe',
    
    // Modes
    'mode.demo': 'Mode Démo',
    'mode.real': 'Mode Réel',
    'mode.demo.description': 'Accès libre avec des données simulées',
    'mode.real.description': 'Authentification requise pour les vraies données',
    
    // Diagnostic
    'diagnostic.title': 'Diagnostic IA',
    'diagnostic.start': 'Commencer le diagnostic',
    'diagnostic.analyzing': 'Analyse en cours...',
    'diagnostic.results': 'Résultats du diagnostic',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Erreur',
    'common.success': 'Succès',
    'common.cancel': 'Annuler',
    'common.save': 'Enregistrer',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.close': 'Fermer',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
    'common.finish': 'Terminer',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.diagnostic': 'Diagnostic',
    'nav.consultation': 'Consultation',
    'nav.products': 'Products',
    'nav.contact': 'Contact',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.logout': 'Logout',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Name',
    'auth.confirmPassword': 'Confirm Password',
    
    // Modes
    'mode.demo': 'Demo Mode',
    'mode.real': 'Real Mode',
    'mode.demo.description': 'Free access with simulated data',
    'mode.real.description': 'Authentication required for real data',
    
    // Diagnostic
    'diagnostic.title': 'AI Diagnostic',
    'diagnostic.start': 'Start Diagnostic',
    'diagnostic.analyzing': 'Analyzing...',
    'diagnostic.results': 'Diagnostic Results',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.close': 'Close',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.finish': 'Finish',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.diagnostic': 'Diagnóstico',
    'nav.consultation': 'Consulta',
    'nav.products': 'Productos',
    'nav.contact': 'Contacto',
    
    // Auth
    'auth.login': 'Iniciar sesión',
    'auth.register': 'Registrarse',
    'auth.logout': 'Cerrar sesión',
    'auth.email': 'Email',
    'auth.password': 'Contraseña',
    'auth.name': 'Nombre',
    'auth.confirmPassword': 'Confirmar contraseña',
    
    // Modes
    'mode.demo': 'Modo Demo',
    'mode.real': 'Modo Real',
    'mode.demo.description': 'Acceso libre con datos simulados',
    'mode.real.description': 'Autenticación requerida para datos reales',
    
    // Diagnostic
    'diagnostic.title': 'Diagnóstico IA',
    'diagnostic.start': 'Iniciar diagnóstico',
    'diagnostic.analyzing': 'Analizando...',
    'diagnostic.results': 'Resultados del diagnóstico',
    
    // Common
    'common.loading': 'Cargando...',
    'common.error': 'Error',
    'common.success': 'Éxito',
    'common.cancel': 'Cancelar',
    'common.save': 'Guardar',
    'common.delete': 'Eliminar',
    'common.edit': 'Editar',
    'common.close': 'Cerrar',
    'common.next': 'Siguiente',
    'common.previous': 'Anterior',
    'common.finish': 'Finalizar',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.diagnostic': 'التشخيص',
    'nav.consultation': 'الاستشارة',
    'nav.products': 'المنتجات',
    'nav.contact': 'الاتصال',
    
    // Auth
    'auth.login': 'تسجيل الدخول',
    'auth.register': 'التسجيل',
    'auth.logout': 'تسجيل الخروج',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.name': 'الاسم',
    'auth.confirmPassword': 'تأكيد كلمة المرور',
    
    // Modes
    'mode.demo': 'وضع التجربة',
    'mode.real': 'الوضع الحقيقي',
    'mode.demo.description': 'وصول مجاني مع بيانات محاكاة',
    'mode.real.description': 'يتطلب المصادقة للبيانات الحقيقية',
    
    // Diagnostic
    'diagnostic.title': 'التشخيص بالذكاء الاصطناعي',
    'diagnostic.start': 'بدء التشخيص',
    'diagnostic.analyzing': 'جاري التحليل...',
    'diagnostic.results': 'نتائج التشخيص',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'خطأ',
    'common.success': 'نجح',
    'common.cancel': 'إلغاء',
    'common.save': 'حفظ',
    'common.delete': 'حذف',
    'common.edit': 'تعديل',
    'common.close': 'إغلاق',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.finish': 'إنهاء',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  useEffect(() => {
    // Charger la langue depuis localStorage seulement côté client
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('afriquadis-language') as Language;
      if (savedLanguage && translations[savedLanguage]) {
        setLanguage(savedLanguage);
      } else {
        // Détecter la langue du navigateur
        const browserLanguage = navigator.language.split('-')[0] as Language;
        if (translations[browserLanguage]) {
          setLanguage(browserLanguage);
        }
      }
    }
  }, []);

  useEffect(() => {
    // Sauvegarder la langue et mettre à jour le document seulement côté client
    if (typeof window !== 'undefined') {
      localStorage.setItem('afriquadis-language', language);
      
      // Mettre à jour l'attribut lang du document
      document.documentElement.lang = language;
      
      // Mettre à jour la direction du texte pour l'arabe
      if (language === 'ar') {
        document.documentElement.dir = 'rtl';
      } else {
        document.documentElement.dir = 'ltr';
      }
    }
  }, [language]);

  const t = (key: string): string => {
    const dict = translations[language] as Record<string, string>;
    return dict[key] ?? key;
  };

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}