'use client';

import { useState, useEffect, createContext, useContext } from 'react';

export interface Language {
  code: string;
  name: string;
  flag: string;
  nativeName?: string;
  direction?: 'ltr' | 'rtl';
}

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (code: string) => void;
  languages: Language[];
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const languages: Language[] = [
  { 
    code: 'fr', 
    name: 'Français', 
    flag: '🇫🇷', 
    nativeName: 'Français',
    direction: 'ltr'
  },
  { 
    code: 'en', 
    name: 'English', 
    flag: '🇬🇧', 
    nativeName: 'English',
    direction: 'ltr'
  },
  { 
    code: 'es', 
    name: 'Español', 
    flag: '🇪🇸', 
    nativeName: 'Español',
    direction: 'ltr'
  },
  { 
    code: 'ar', 
    name: 'العربية', 
    flag: '🇸🇦', 
    nativeName: 'العربية',
    direction: 'rtl'
  },
  { 
    code: 'sw', 
    name: 'Kiswahili', 
    flag: '🇹🇿', 
    nativeName: 'Kiswahili',
    direction: 'ltr'
  },
  { 
    code: 'pt', 
    name: 'Português', 
    flag: '🇵🇹', 
    nativeName: 'Português',
    direction: 'ltr'
  }
];

// Traductions pour toutes les langues
const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.diagnostic': 'Diagnostic',
    'nav.consultation': 'Consultation',
    'nav.products': 'Produits',
    'nav.contact': 'Contact',
    'nav.account': 'Compte',
    
    // Boutons
    'btn.next': 'Suivant',
    'btn.previous': 'Précédent',
    'btn.submit': 'Soumettre',
    'btn.cancel': 'Annuler',
    'btn.save': 'Sauvegarder',
    'btn.delete': 'Supprimer',
    'btn.edit': 'Modifier',
    'btn.add': 'Ajouter',
    
    // Formulaires
    'form.name': 'Nom',
    'form.email': 'Email',
    'form.password': 'Mot de passe',
    'form.confirmPassword': 'Confirmer le mot de passe',
    'form.age': 'Âge',
    'form.gender': 'Genre',
    'form.male': 'Masculin',
    'form.female': 'Féminin',
    'form.other': 'Autre',
    
    // Messages
    'message.loading': 'Chargement...',
    'message.success': 'Succès !',
    'message.error': 'Erreur !',
    'message.warning': 'Attention !',
    'message.info': 'Information',
    
    // Consultation
    'consultation.title': 'Consultation Virtuelle Dr. AfriHealth',
    'consultation.greeting': 'Bonjour ! Je suis Dr. AfriHealth, votre médecin virtuel AFRIQUADIS',
    'consultation.step1': 'Informations du patient',
    'consultation.step2': 'Sélection des symptômes',
    'consultation.step3': 'Analyse en cours',
    'consultation.step4': 'Résultats et recommandations',
    
    // Diagnostic
    'diagnostic.title': 'Diagnostic Médical',
    'diagnostic.symptoms': 'Symptômes',
    'diagnostic.analysis': 'Analyse',
    'diagnostic.results': 'Résultats',
    
    // Produits
    'products.title': 'Produits AFRIQUADIS',
    'products.price': 'Prix',
    'products.addToCart': 'Ajouter au panier',
    'products.buyNow': 'Acheter maintenant',
    
    // Contact
    'contact.title': 'Contactez-nous',
    'contact.name': 'Votre nom',
    'contact.message': 'Votre message',
    'contact.send': 'Envoyer',
    
    // Footer
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'Conditions d\'utilisation',
    'footer.cookies': 'Cookies',
    
    // Langues
    'language.select': 'Sélectionner la langue',
    'language.search': 'Rechercher une langue...',
    'language.notFound': 'Aucune langue trouvée'
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.diagnostic': 'Diagnostic',
    'nav.consultation': 'Consultation',
    'nav.products': 'Products',
    'nav.contact': 'Contact',
    'nav.account': 'Account',
    
    // Buttons
    'btn.next': 'Next',
    'btn.previous': 'Previous',
    'btn.submit': 'Submit',
    'btn.cancel': 'Cancel',
    'btn.save': 'Save',
    'btn.delete': 'Delete',
    'btn.edit': 'Edit',
    'btn.add': 'Add',
    
    // Forms
    'form.name': 'Name',
    'form.email': 'Email',
    'form.password': 'Password',
    'form.confirmPassword': 'Confirm Password',
    'form.age': 'Age',
    'form.gender': 'Gender',
    'form.male': 'Male',
    'form.female': 'Female',
    'form.other': 'Other',
    
    // Messages
    'message.loading': 'Loading...',
    'message.success': 'Success!',
    'message.error': 'Error!',
    'message.warning': 'Warning!',
    'message.info': 'Information',
    
    // Consultation
    'consultation.title': 'Virtual Consultation Dr. AfriHealth',
    'consultation.greeting': 'Hello! I am Dr. AfriHealth, your AFRIQUADIS virtual doctor',
    'consultation.step1': 'Patient Information',
    'consultation.step2': 'Symptom Selection',
    'consultation.step3': 'Analysis in Progress',
    'consultation.step4': 'Results and Recommendations',
    
    // Diagnostic
    'diagnostic.title': 'Medical Diagnostic',
    'diagnostic.symptoms': 'Symptoms',
    'diagnostic.analysis': 'Analysis',
    'diagnostic.results': 'Results',
    
    // Products
    'products.title': 'AFRIQUADIS Products',
    'products.price': 'Price',
    'products.addToCart': 'Add to Cart',
    'products.buyNow': 'Buy Now',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.name': 'Your Name',
    'contact.message': 'Your Message',
    'contact.send': 'Send',
    
    // Footer
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.cookies': 'Cookies',
    
    // Languages
    'language.select': 'Select Language',
    'language.search': 'Search for a language...',
    'language.notFound': 'No language found'
  },
  
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.diagnostic': 'Diagnóstico',
    'nav.consultation': 'Consulta',
    'nav.products': 'Productos',
    'nav.contact': 'Contacto',
    'nav.account': 'Cuenta',
    
    // Botones
    'btn.next': 'Siguiente',
    'btn.previous': 'Anterior',
    'btn.submit': 'Enviar',
    'btn.cancel': 'Cancelar',
    'btn.save': 'Guardar',
    'btn.delete': 'Eliminar',
    'btn.edit': 'Editar',
    'btn.add': 'Agregar',
    
    // Formularios
    'form.name': 'Nombre',
    'form.email': 'Email',
    'form.password': 'Contraseña',
    'form.confirmPassword': 'Confirmar Contraseña',
    'form.age': 'Edad',
    'form.gender': 'Género',
    'form.male': 'Masculino',
    'form.female': 'Femenino',
    'form.other': 'Otro',
    
    // Mensajes
    'message.loading': 'Cargando...',
    'message.success': '¡Éxito!',
    'message.error': '¡Error!',
    'message.warning': '¡Advertencia!',
    'message.info': 'Información',
    
    // Consulta
    'consultation.title': 'Consulta Virtual Dr. AfriHealth',
    'consultation.greeting': '¡Hola! Soy Dr. AfriHealth, su médico virtual AFRIQUADIS',
    'consultation.step1': 'Información del Paciente',
    'consultation.step2': 'Selección de Síntomas',
    'consultation.step3': 'Análisis en Progreso',
    'consultation.step4': 'Resultados y Recomendaciones',
    
    // Diagnóstico
    'diagnostic.title': 'Diagnóstico Médico',
    'diagnostic.symptoms': 'Síntomas',
    'diagnostic.analysis': 'Análisis',
    'diagnostic.results': 'Resultados',
    
    // Productos
    'products.title': 'Productos AFRIQUADIS',
    'products.price': 'Precio',
    'products.addToCart': 'Agregar al Carrito',
    'products.buyNow': 'Comprar Ahora',
    
    // Contacto
    'contact.title': 'Contáctenos',
    'contact.name': 'Su Nombre',
    'contact.message': 'Su Mensaje',
    'contact.send': 'Enviar',
    
    // Pie de página
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Uso',
    'footer.cookies': 'Cookies',
    
    // Idiomas
    'language.select': 'Seleccionar Idioma',
    'language.search': 'Buscar un idioma...',
    'language.notFound': 'No se encontró idioma'
  }
} as const;

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    // Récupérer la langue depuis localStorage ou utiliser le français par défaut
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language');
      if (saved) {
        const lang = languages.find(l => l.code === saved);
        if (lang) return lang;
      }
    }
    return languages[0]; // Français par défaut
  });

  const setLanguage = (code: string) => {
    const lang = languages.find(l => l.code === code);
    if (lang) {
      setCurrentLanguage(lang);
      if (typeof window !== 'undefined') {
        localStorage.setItem('language', code);
        // Mettre à jour la direction du document
        document.documentElement.dir = lang.direction || 'ltr';
        document.documentElement.lang = lang.code;
      }
    }
  };

  const t = (key: string): string => {
    const langTranslations = translations[currentLanguage.code as keyof typeof translations];
    if (!langTranslations) return key;
    
    return (langTranslations as Record<string, string>)[key] || key;
  };

  const isRTL = currentLanguage.direction === 'rtl';

  useEffect(() => {
    // Appliquer la langue au chargement
    if (typeof window !== 'undefined') {
      document.documentElement.dir = currentLanguage.direction || 'ltr';
      document.documentElement.lang = currentLanguage.code;
    }
  }, [currentLanguage]);

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    languages,
    t,
    isRTL
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};


