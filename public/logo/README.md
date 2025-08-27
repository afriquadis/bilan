# Logo AFRIQUADIS

## Instructions pour ajouter le logo

1. **Placez votre fichier logo** dans ce dossier (`public/logo/`)
2. **Nommez le fichier** : `afriquadis-logo.jpeg` (ou `.png`, `.jpg`, `.svg`)
3. **Formats supportés** : PNG, JPG, JPEG, SVG
4. **Taille recommandée** : 200x200px minimum pour une qualité optimale

## Structure attendue

```
public/logo/
├── afriquadis-logo.jpeg  ← Votre fichier logo ici
└── README.md           ← Ce fichier d'instructions
```

## Utilisation dans l'application

Le logo est automatiquement chargé depuis `/logo/afriquadis-logo.jpeg` dans toutes les pages :
- Dashboard
- Réseau social
- Pharmacie
- Administration
- Compte utilisateur
- Connexion
- Inscription

## Personnalisation

Si vous souhaitez utiliser un nom de fichier différent, modifiez le chemin dans les fichiers suivants :
- `src/app/dashboard/page.tsx`
- `src/app/social/page.tsx`
- `src/app/pharmacie/page.tsx`
- `src/app/admin/page.tsx`
- `src/app/account/page.tsx`
- `src/app/login/page.tsx`
- `src/app/page.tsx`

Recherchez `src="/logo/afriquadis-logo.jpeg"` et remplacez par votre nom de fichier.
