# TechAvance

Média indépendant francophone consacré à l'actualité Apple, Windows et à l'intelligence artificielle.

## Stack technique

- **Astro** pour générer un site rapide et statique.
- **Tailwind CSS 4** via le plugin officiel Vite.
- **Markdown** pour rédiger les articles directement dans GitHub.
- **GitHub** pour le code et les publications.
- **Vercel** pour l'hébergement.

## Ajouter un article

Crée un nouveau fichier Markdown dans `src/content/articles/`, par exemple `mon-article.md`.

Copie ce modèle puis remplace les champs :

```md
---
title: "Le titre de mon article"
description: "Un résumé clair de l'article, en une ou deux phrases."
pubDate: 2026-12-02
author: "La rédaction TechAvance"
category: "apple"
tags:
  - "iPhone"
  - "Actualité"
featured: false
status: "published"
readingTime: 4
coverTheme: "apple"
sources:
  - label: "Source officielle"
    url: "https://www.apple.com/fr/newsroom/"
---

Le contenu de l'article commence ici en Markdown.

## Un sous-titre

Écris tes paragraphes, listes et liens comme dans un document texte.
```

Valeurs possibles pour `category` et `coverTheme` : `apple`, `windows`, `ia`.

- Mets `featured: true` pour placer un article dans « À la une ».
- Mets `status: "draft"` pour le garder hors du site public.
- Ajoute les liens des sources utilisées. Signale clairement les rumeurs et les informations non confirmées.

Une fois le fichier enregistré sur la branche `main`, Vercel pourra reconstruire le site après la connexion du dépôt.

## Développement

- Installation : `npm install`
- Prévisualisation locale : `npm run dev`
- Construction de production : `npm run build`

Astro 7 nécessite Node.js 22.22.0 minimum (ou Node.js 24 ou supérieur).

## Déploiement Vercel

Lors de l'import du dépôt dans Vercel, utilise le preset Astro, la commande de build `npm run build` et le dossier de sortie `dist`. Configure l'URL de production dans `astro.config.mjs` lorsque le domaine Vercel définitif est connu, afin d'activer les URL canoniques et le sitemap.

## Ligne éditoriale

TechAvance vise une lecture claire, gratuite et sans publicité. Les annonces officielles, les rumeurs et les analyses doivent toujours être distinguées.
