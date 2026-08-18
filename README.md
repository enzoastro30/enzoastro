# ASTROPACK — site Astro + Tailwind

## Modifier facilement

- **Images** : `public/images/` puis les entrées de `src/data/gallery.js`.
- **Réseaux sociaux** : `src/components/Header.astro` et `src/components/Footer.astro`.
- **Liens des packs** : `src/pages/packs.astro`, remplace les `href="#"`.
- **Donation** : `src/pages/donation.astro`, remplace `href="#"`.
- **Nom du site** : `src/components/Header.astro` + `Footer.astro`.
- **URL GitHub Pages** : modifie `site` et `base` dans `astro.config.mjs`.

## Développement local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Le dossier `dist/` est généré pour le déploiement statique.

## GitHub Pages

Le projet est configuré en `output: "static"`. Pour GitHub Pages, adapte :
- `site: "https://TON-PSEUDO.github.io"`
- `base: "/NOM-DU-REPO"` si le site est servi depuis un dépôt de projet.

Tu peux ensuite utiliser GitHub Actions avec Astro ou publier le contenu de `dist/`.
