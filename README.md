# Surprise

Une petite page web de Noël pour annoncer un cadeau : un escape game en réalité virtuelle à La Rochelle pour Maé & Davy.

## Stack

- Next.js 16 (App Router, export statique)
- Tailwind CSS v4
- shadcn/ui
- Déploiement automatique sur GitHub Pages via GitHub Actions

## Développement

```bash
npm install
npm run dev
```

Le site est servi sur http://localhost:3000.

## Personnalisation

Les textes principaux (prénoms, ville, validité, date) sont centralisés dans [`src/lib/content.ts`](./src/lib/content.ts).

## Déploiement

Le workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) construit le site en export statique (`out/`) et le publie sur GitHub Pages à chaque push sur `main`.

Le site est disponible sur : https://maillotnathan.github.io/surprise/

Prérequis : dans **Settings → Pages**, la source doit être réglée sur **GitHub Actions**.
