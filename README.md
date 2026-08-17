# Site vitrine — Menuiserie Aluminium

Projet React (Vite + TypeScript + Tailwind CSS v4), converti depuis le fichier Figma Make d'origine.

## Installation

```bash
npm install
```

## Lancer en développement

```bash
npm run dev
```

Le site sera accessible sur http://localhost:5173

## Build de production

```bash
npm run build
npm run preview
```

## Structure

- `src/App.tsx` — l'intégralité du site (données, sections, animations au scroll)
- `src/index.css` — styles globaux + import Tailwind + polices Google Fonts
- `src/main.tsx` — point d'entrée React

## Notes

- Les images du portfolio utilisent des URLs Unsplash — à remplacer par vos propres photos de réalisations si besoin.
- Aucune dépendance exotique : uniquement React 18, Tailwind CSS 4 et Vite.
