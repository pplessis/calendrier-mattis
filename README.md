# calendrier-mattis
Calendrier de l'Avent de Mattis : 24 pages (blagues, calculs, surprises, lutin farceur)

## Hébergement sur Vercel

Site 100 % statique : aucune étape de build.

1. Importer le dépôt sur [vercel.com/new](https://vercel.com/new) (Framework Preset : **Other**, pas de Build Command, Output Directory : racine).
2. Ou en ligne de commande : `npx vercel` puis `npx vercel --prod`.

`vercel.json` active les URL propres (`/jour-01.html` est redirigé vers `/jour-01`, donc les anciens QR codes restent valides), bloque l'indexation par les moteurs de recherche et met en cache `style.css`. `404.html` est servie pour les pages inconnues.

## Fonctionnement

- `calendrier.js` : neige, confettis à l'ouverture d'une réponse, cases futures verrouillées (🔒), cases déjà ouvertes cochées (✓, mémorisé dans le navigateur).
- `parents.html` : les farces du lutin à préparer (page non liée depuis l'accueil).
- Ajouter `?tout` à l'adresse pour débloquer toutes les cases (test).
- Pour remplacer la mascotte animée d'un jour par un GIF, ajouter en premier dans la carte : `<img class="mascotte" src="img/jour-01.webp" alt="">`.
