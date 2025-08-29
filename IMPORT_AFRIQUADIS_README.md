# 📦 Import des Produits AFRIQUADIS

Ce guide explique comment importer automatiquement tous les produits et kits AFRIQUADIS dans la base de données de l'application.

## 🎯 Produits Disponibles

### **Produits Individuels (25 produits)**
- **NEPHROMEDUS** - 18 000 FCFA (problèmes rénaux)
- **CARDIOMAIDE** - 18 000 FCFA (cardiovasculaire)
- **CALCIUMYNOZE** - 12 000 FCFA (orthopédique)
- **HEMATODYNE** - 6 750 FCFA (hématologique)
- **PALUDOXYNE** - 6 750 FCFA (antipaludique)
- **HBP (BIPROGESTHYLINE)** - 18 000 FCFA (prostate)
- **DT6 (PHORXYGEXE)** - 11 250 FCFA (détoxifiant)
- **TGZ (TRIGLOBUPHAZIDE)** - 18 000 FCFA (immunostimulant)
- **DIABETHYZOLE** - 18 000 FCFA (glycémique)
- **CURIFERA** - 6 750 FCFA (perte de poids)
- **TOB (Trilybidinole Orgazmycine Bio)** - 9 000 FCFA (orgasme féminin)
- **REA (Renfordizyme Arthroliazyde)** - 18 000 FCFA (énergisant)
- **POLYVITAMINOLE** - 9 000 FCFA (multivitaminé)
- **POLYVERODE AIR PLUS** - 12 000 FCFA (respiratoire)
- **DEPARASYTHOMIL** - 6 750 FCFA (antiparasitaire)
- **THE KADEAUT** - 6 750 FCFA (thérapeutique)
- **THE JUVENYQUA** - 6 750 FCFA (rajeunissant)
- **THE RESTFORT** - 6 750 FCFA (repos et fortification)
- **THE QUEYRAT** - 6 750 FCFA (fatigue chronique)
- **THE FERTILIA** - 6 750 FCFA (fertilité)
- **THE CANCERYZOLE** - 18 000 FCFA (anticancéreux)
- **MIEL DE PALAIS** - 7 500 FCFA (miel thérapeutique)
- **MIEL DE MERE** - 6 750 FCFA (miel thérapeutique)
- **MIEL DE MIRE** - 6 750 FCFA (miel thérapeutique)
- **MERE DES POMMADES** - 1 500 FCFA (pommade thérapeutique)
- **BAUME DE THEIRE** - 7 500 FCFA (baume thérapeutique)

### **Kits Thérapeutiques (32 kits)**
- Kit Hypertension Artérielle - 65 000 FCFA
- Kit Diabète - 58 000 FCFA
- Kit Anémie - 42 000 FCFA
- Kit Prostate - 55 000 FCFA
- Kit Asthme - 48 000 FCFA
- Kit Cancer/Tumeur - 85 000 FCFA
- Kit Paludisme Sévère - 38 000 FCFA
- Kit Perte de Poids - 52 000 FCFA
- Kit Épilepsie - 45 000 FCFA
- Kit Hépatite - 68 000 FCFA
- Kit Ulcère - 38 000 FCFA
- Kit Fécondité Féminine - 55 000 FCFA
- Kit des Yeux - 42 000 FCFA
- Kit Orgasme Féminin - 35 000 FCFA
- Kit Arthrose - 62 000 FCFA
- Kit Problème Cardiaque - 45 000 FCFA
- Kit Problème Sexuel Homme - 48 000 FCFA
- Kit Sinusite - 32 000 FCFA
- Kit Hématie - 45 000 FCFA
- Kit Goitre - 52 000 FCFA
- Kit Goutte - 48 000 FCFA
- Kit Fatigue Chronique - 38 000 FCFA
- Kit Système Immunitaire - 42 000 FCFA
- Kit Fibrome, Kyste, Myome - 65 000 FCFA
- Kit Hernie, Hydrocèle - 58 000 FCFA
- Kit Maladies Virales - 75 000 FCFA
- Kit Épine Calcanéenne - 48 000 FCFA

## 🚀 Méthodes d'Import

### **1. Via l'Interface Admin (Recommandé)**

1. Connectez-vous en tant qu'administrateur
2. Allez dans la section "Gestion des Produits"
3. Cliquez sur le bouton **"Importer AFRIQUADIS"** (vert)
4. Confirmez l'import dans le modal
5. Attendez la confirmation de succès

### **2. Via Script en Ligne de Commande**

```bash
# Exécuter le script d'import
npm run import:afriquadis
```

### **3. Via l'API Directe**

```bash
# Exemple avec curl (nécessite un token admin)
curl -X POST http://localhost:3000/api/admin/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "CARDIOMAIDE",
    "description": "Produit cardiovasculaire naturel",
    "price": 18000,
    "category": "cardiovasculaire",
    "stock": 100
  }'
```

## 📊 Structure des Données

### **Format des Produits**
```json
{
  "name": "NOM_DU_PRODUIT",
  "description": "Description du produit",
  "price": 18000,
  "category": "cardiovasculaire",
  "stock": 100,
  "isActive": true
}
```

### **Format des Kits**
```json
{
  "name": "KIT Nom du Kit AFRIQUADIS",
  "description": "Description du kit - Indications",
  "price": 65000,
  "category": "cardiovasculaire",
  "stock": 50,
  "isActive": true
}
```

## 🔧 Configuration

### **Catégories Médicales Supportées**
- cardiovasculaire
- endocrinien
- hématologique
- urologique
- respiratoire
- oncologique
- infectieuse
- métabolique
- neurologique
- hépatique
- digestif
- gynécologique
- ophtalmologique
- rhumatologique
- ORL
- orthopédique
- chirurgical
- immunologique
- néphrologique
- dermatologique
- thérapeutique
- miel

### **Paramètres par Défaut**
- **Stock produits individuels** : 100 unités
- **Stock kits** : 50 unités
- **Statut** : Actif
- **Prix** : En FCFA (sans espaces)

## ⚠️ Notes Importantes

### **Avant l'Import**
1. Assurez-vous que la base de données est accessible
2. Vérifiez que vous avez les droits administrateur
3. Sauvegardez vos données existantes si nécessaire

### **Pendant l'Import**
1. Ne fermez pas la page/terminal
2. Attendez la confirmation de succès
3. Vérifiez les logs pour détecter d'éventuelles erreurs

### **Après l'Import**
1. Vérifiez que tous les produits sont visibles
2. Testez la création/modification de produits
3. Vérifiez que les prix sont corrects

## 🐛 Résolution des Problèmes

### **Erreur "Produit déjà existant"**
- Normal si vous avez déjà importé les produits
- Les produits existants ne seront pas dupliqués

### **Erreur "Accès admin requis"**
- Vérifiez que vous êtes connecté en tant qu'admin
- Vérifiez que votre token est valide

### **Erreur "Base de données inaccessible"**
- Vérifiez la connexion à la base de données
- Vérifiez que Prisma est correctement configuré

## 📈 Statistiques d'Import

Après un import réussi, vous devriez voir :
- **25 produits individuels** importés
- **32 kits thérapeutiques** importés
- **Total : 57 produits** dans votre catalogue
- **Prix total** : Plus de 2 000 000 FCFA de valeur

## 🔄 Mise à Jour

Pour mettre à jour les produits existants :
1. Supprimez les anciens produits via l'admin
2. Relancez l'import
3. Ou modifiez manuellement les prix via l'interface

## 📞 Support

En cas de problème :
1. Vérifiez les logs de la console
2. Consultez la documentation Prisma
3. Contactez l'équipe de développement

---

**🎉 Votre catalogue AFRIQUADIS est maintenant à jour avec tous les produits et prix réels !**
