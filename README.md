# NutriStore Tizi Ouzou

Maquette ultra-moderne d'une boutique en ligne spécialisée dans les compléments alimentaires importés pour le marché de Tizi Ouzou, Algérie. Le projet est construit avec React 18, Vite et Tailwind CSS, en s'appuyant sur une base de composants inspirée de shadcn/ui.

## Aperçu

- Design mobile-first léger et optimisé pour les connexions modestes
- Carrousel immersif présentant les gammes Whey, Créatine et Vitamines
- Catalogue filtrable en temps réel par catégorie et par origine
- Mise en avant du paiement à la livraison et du support WhatsApp 7j/7
- Témoignages locaux et garantie d'importation 100% certifiée

## Démarrage

```bash
npm install
npm run dev
```

La commande `npm run dev` lance le serveur Vite sur [http://localhost:5173](http://localhost:5173).

Pour générer un build de production :

```bash
npm run build
```

## Stack technique

- [React 18](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) pour le bundling rapide
- [Tailwind CSS](https://tailwindcss.com/) avec composants shadcn/ui adaptés
- [Lucide React](https://lucide.dev/) pour les icônes vectorielles

## Structure principale

```
src/
  App.tsx                # Mise en page et sections de la maquette
  components/ui/         # Composants UI réutilisables (Button, Badge, Card)
  data/products.ts       # Catalogue de produits (mock)
  lib/utils.ts           # Utilitaire `cn`
```

## Licence

Projet maquette destiné à une présentation commerciale. Tous les visuels utilisés proviennent d'Unsplash.
