# 🌍 Composant LanguageSelector - Guide Complet

## 📖 **Vue d'ensemble**

Le composant `LanguageSelector` est un composant React réutilisable et hautement personnalisable pour gérer la sélection de langues dans votre application AFRIQUADIS. Il supporte plusieurs variantes, tailles et options de personnalisation.

## ✨ **Fonctionnalités**

- **6 langues supportées** : Français, English, Español, العربية, Kiswahili, Português
- **5 variantes** : header, mobile, standalone, dropdown, minimal
- **3 tailles** : sm, md, lg
- **Support RTL** pour l'arabe
- **Recherche intégrée** dans la variante dropdown
- **Persistance locale** des préférences
- **Accessibilité** complète (ARIA labels, navigation clavier)
- **Animations fluides** avec Framer Motion

## 🚀 **Installation et Utilisation**

### **Import du composant**
```tsx
import LanguageSelector from '@/components/LanguageSelector';
```

### **Utilisation de base**
```tsx
const [selectedLanguage, setSelectedLanguage] = useState('fr');

<LanguageSelector
  value={selectedLanguage}
  onChange={setSelectedLanguage}
  variant="standalone"
/>
```

### **Utilisation avancée**
```tsx
<LanguageSelector
  value={selectedLanguage}
  onChange={setSelectedLanguage}
  variant="dropdown"
  size="lg"
  showFlags={true}
  showNativeNames={true}
  onLanguageChange={handleLanguageChange}
  className="custom-class"
  placeholder="Choisir une langue"
  disabled={false}
/>
```

## 🎨 **Variantes Disponibles**

### **1. Header (`variant="header"`)**
- **Usage** : Navigation principale, header transparent
- **Style** : Fond transparent, texte blanc, bordure subtile
- **Contexte** : Header avec dégradé ou image de fond

```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  variant="header"
/>
```

### **2. Standalone (`variant="standalone"`)**
- **Usage** : Formulaires, sections de contenu
- **Style** : Fond blanc, bordure grise, hover orange
- **Contexte** : Pages de contenu, formulaires

```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  variant="standalone"
/>
```

### **3. Dropdown (`variant="dropdown"`)**
- **Usage** : Interface avancée avec recherche
- **Style** : Menu déroulant avec recherche intégrée
- **Contexte** : Dashboards, interfaces administratives

```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  variant="dropdown"
  showFlags={true}
  showNativeNames={true}
/>
```

### **4. Mobile (`variant="mobile"`)**
- **Usage** : Navigation mobile, menus hamburger
- **Style** : Pleine largeur, bordure simple
- **Contexte** : Navigation mobile, formulaires mobiles

```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  variant="mobile"
/>
```

### **5. Minimal (`variant="minimal"`)**
- **Usage** : Interfaces épurées, sidebars
- **Style** : Pas de bordure, hover subtil
- **Contexte** : Sidebars, navigation secondaire

```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  variant="minimal"
/>
```

## 📏 **Tailles Disponibles**

### **Petite (`size="sm"`)**
```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  size="sm"
/>
```

### **Moyenne (`size="md"`) - Par défaut**
```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  size="md"
/>
```

### **Grande (`size="lg"`)**
```tsx
<LanguageSelector
  value={language}
  onChange={setLanguage}
  size="lg"
/>
```

## ⚙️ **Options de Personnalisation**

### **Affichage des drapeaux**
```tsx
// Avec drapeaux (par défaut)
<LanguageSelector
  showFlags={true}
  // ... autres props
/>

// Sans drapeaux
<LanguageSelector
  showFlags={false}
  // ... autres props
/>
```

### **Affichage des noms natifs**
```tsx
// Avec noms natifs
<LanguageSelector
  showNativeNames={true}
  // ... autres props
/>

// Sans noms natifs (par défaut)
<LanguageSelector
  showNativeNames={false}
  // ... autres props
/>
```

### **Callback de changement de langue**
```tsx
const handleLanguageChange = (language: Language) => {
  console.log('Nouvelle langue:', language);
  // Logique personnalisée
};

<LanguageSelector
  onLanguageChange={handleLanguageChange}
  // ... autres props
/>
```

## 🌐 **Langues Supportées**

| Code | Nom | Drapeau | Nom Natif | Direction |
|------|-----|---------|-----------|-----------|
| `fr` | Français | 🇫🇷 | Français | LTR |
| `en` | English | 🇬🇧 | English | LTR |
| `es` | Español | 🇪🇸 | Español | LTR |
| `ar` | العربية | 🇸🇦 | العربية | RTL |
| `sw` | Kiswahili | 🇹🇿 | Kiswahili | LTR |
| `pt` | Português | 🇵🇹 | Português | LTR |

## 🔧 **Hook useLanguage**

### **Installation du Provider**
```tsx
// Dans votre layout principal
import { LanguageProvider } from '@/hooks/useLanguage';

export default function RootLayout({ children }) {
  return (
    <LanguageProvider>
      {children}
    </LanguageProvider>
  );
}
```

### **Utilisation du Hook**
```tsx
import { useLanguage } from '@/hooks/useLanguage';

const MyComponent = () => {
  const { currentLanguage, setLanguage, t, isRTL } = useLanguage();

  return (
    <div>
      <h1>{t('nav.home')}</h1>
      <p>Langue actuelle: {currentLanguage.name}</p>
      <button onClick={() => setLanguage('en')}>
        Passer en anglais
      </button>
    </div>
  );
};
```

### **Fonctions disponibles**
- `currentLanguage` : Langue actuellement sélectionnée
- `setLanguage(code)` : Changer la langue
- `t(key)` : Fonction de traduction
- `isRTL` : Si la langue est RTL (arabe)
- `languages` : Liste de toutes les langues

## 🎯 **Exemples d'Intégration**

### **Dans le Header**
```tsx
import { useLanguage } from '@/hooks/useLanguage';

const Header = () => {
  const { currentLanguage, setLanguage } = useLanguage();

  return (
    <header>
      <LanguageSelector
        value={currentLanguage.code}
        onChange={setLanguage}
        variant="header"
      />
    </header>
  );
};
```

### **Dans un formulaire**
```tsx
const ContactForm = () => {
  const { t, currentLanguage, setLanguage } = useLanguage();

  return (
    <form>
      <label>{t('form.name')}</label>
      <input type="text" />
      
      <label>Langue de préférence</label>
      <LanguageSelector
        value={currentLanguage.code}
        onChange={setLanguage}
        variant="standalone"
        size="md"
      />
    </form>
  );
};
```

### **Dans la navigation mobile**
```tsx
const MobileMenu = () => {
  const { currentLanguage, setLanguage } = useLanguage();

  return (
    <div className="mobile-menu">
      <LanguageSelector
        value={currentLanguage.code}
        onChange={setLanguage}
        variant="mobile"
      />
      {/* Autres éléments de menu */}
    </div>
  );
};
```

## 🎨 **Personnalisation CSS**

### **Classes CSS personnalisées**
```tsx
<LanguageSelector
  className="my-custom-language-selector"
  // ... autres props
/>
```

### **Styles CSS personnalisés**
```css
.my-custom-language-selector select {
  background: linear-gradient(135deg, #f97316, #1e3a8a);
  color: white;
  border: none;
  border-radius: 25px;
}

.my-custom-language-selector select:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.3);
}
```

## ♿ **Accessibilité**

### **Labels ARIA**
- `aria-label` : Description de la fonction
- `aria-expanded` : État du dropdown (pour la variante dropdown)
- `aria-haspopup` : Indique la présence d'un menu déroulant

### **Navigation clavier**
- **Tab** : Navigation entre les éléments
- **Espace/Entrée** : Ouvrir/fermer le dropdown
- **Flèches** : Navigation dans la liste (dropdown)
- **Échap** : Fermer le dropdown

### **Support des lecteurs d'écran**
- Labels descriptifs
- États annoncés
- Structure sémantique

## 🧪 **Tests et Démonstration**

### **Page de démonstration**
Accédez à `/language-demo` pour tester toutes les variantes du composant.

### **Tests unitaires recommandés**
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import LanguageSelector from './LanguageSelector';

test('LanguageSelector change la langue correctement', () => {
  const mockOnChange = jest.fn();
  
  render(
    <LanguageSelector
      value="fr"
      onChange={mockOnChange}
      variant="standalone"
    />
  );
  
  const select = screen.getByRole('combobox');
  fireEvent.change(select, { target: { value: 'en' } });
  
  expect(mockOnChange).toHaveBeenCalledWith('en');
});
```

## 🚀 **Bonnes Pratiques**

### **1. Gestion d'état**
```tsx
// ✅ Bon : État centralisé
const [language, setLanguage] = useState('fr');

// ❌ Éviter : États multiples
const [headerLanguage, setHeaderLanguage] = useState('fr');
const [formLanguage, setFormLanguage] = useState('fr');
```

### **2. Performance**
```tsx
// ✅ Bon : Callback mémorisé
const handleLanguageChange = useCallback((code: string) => {
  setLanguage(code);
  // Autres actions
}, []);

// ❌ Éviter : Fonction inline
onChange={(code) => setLanguage(code)}
```

### **3. Accessibilité**
```tsx
// ✅ Bon : Labels descriptifs
<LanguageSelector
  aria-label="Sélectionner la langue de l'interface"
  // ... autres props
/>

// ❌ Éviter : Labels génériques
<LanguageSelector
  aria-label="Langue"
  // ... autres props
/>
```

## 🔮 **Fonctionnalités Futures**

- **Support de plus de langues** (Chinois, Japonais, etc.)
- **Mode sombre** automatique
- **Animations personnalisables**
- **Thèmes visuels** prédéfinis
- **Intégration avec i18next**
- **Support des variantes régionales** (fr-CA, en-US, etc.)

## 📚 **Ressources Additionnelles**

- **Documentation Framer Motion** : https://www.framer.com/motion/
- **Guide Tailwind CSS** : https://tailwindcss.com/docs
- **Accessibilité Web** : https://www.w3.org/WAI/
- **Standards i18n** : https://www.w3.org/International/

---

## 🎉 **Conclusion**

Le composant `LanguageSelector` offre une solution complète et flexible pour la gestion multilingue de votre application AFRIQUADIS. Avec ses multiples variantes, options de personnalisation et support d'accessibilité, il s'adapte à tous vos besoins d'interface utilisateur.

**Commencez à l'utiliser dès maintenant pour rendre votre application accessible à un public international ! 🌍✨**
