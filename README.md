# Yadawi — site statique (frontend)

Site vitrine / e-commerce factice en HTML5, CSS3 et JavaScript vanilla, bilingue FR / AR.
Aucune installation ni étape de compilation : ce sont des fichiers statiques.

## Fichiers

```
index.html        Accueil
boutique.html     Catalogue (filtrable, recherche)
produit.html      Fiche produit (?id=1 à ?id=12)
commande.html     Panier + formulaire de commande
artisans.html     Nos artisans (filtre par métier)
a-propos.html     À propos
contact.html      Contact + FAQ
style.css         Styles partagés (mobile-first, RTL)
script.js         Menu, panier, langues, formulaires, animations
js/products.js    Produits, artisans, 58 wilayas
js/translations.js Textes FR / AR
assets/           Photos artisanales
```

## Tester en local

Ouvrez `index.html` dans un navigateur, ou lancez un petit serveur local :

```powershell
# Avec Node (aucun paquet requis) — exemple avec Python si disponible :
python -m http.server 8000
# puis http://localhost:8000
```

Le panier et la langue sont mémorisés dans `localStorage` du navigateur.

## Mettre en ligne

1. **Netlify / Vercel / Cloudflare Pages** : glissez le dossier `yadawi` entier dans le tableau de bord. Aucune commande de build.
2. **GitHub Pages** : poussez tous les fichiers dans un dépôt, puis *Settings → Pages → Deploy from a branch*.
3. **Hébergement classique / WordPress** : uploadez **tous** les fichiers, en conservant les dossiers `js/` et `assets/` à côté des `.html`.

Vérifiez après publication que `commande.html`, `produit.html?id=1` et le bouton **عربي** fonctionnent (le `dir="rtl"` doit basculer).

## Notes

- Les noms/prix des produits sont gérés uniquement dans `js/products.js`.
- Les textes traduits se trouvent dans `js/translations.js` (clés `data-i18n`).
- Les animations respectent `prefers-reduced-motion`.
# yadawi
