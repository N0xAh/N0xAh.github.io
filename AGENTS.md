# Portfolio Astro

- Lire `PROJECT_STATUS.md` pour reprendre le travail et le mettre à jour à chaque jalon.
- Conserver Astro statique, TypeScript, CSS natif et Markdown. Consulter le README pour le modèle de contenu et les contrôles.
- Mettre les textes communs et les chemins bilingues dans `src/lib/site.ts`, et les données de parcours et CV dans `src/lib/profile.ts`. Régénérer les deux PDF après un changement du CV. Un ajout éditorial passe par Markdown. Traduire avec la même `translationKey` et garder les URL historiques.
- Portfolio personnel pour le parcours, les projets et les preuves. Synvea pour les services et le contact commercial. Reprendre le principe et le plan de liens du README.
- Revoir le diff et l’artefact. Le dépôt est public et les fichiers versionnés doivent être publiables. Aucun export automatique de Synomea, justificatif, donnée privée, secret ou capture brute.
- Vérifier avec `npm run check` et `npm run build`, puis contrôler les parcours FR/EN au clavier et sur mobile. Reproduire un défaut avant de le corriger quand c’est possible. Consigner ce qui a été testé et l’étape de reprise. Garder les sources sensibles privées.
- Demander l’accord avant staging, commit, push, changement GitHub Pages, fusion ou mise en ligne. Le checkout Jekyll et le tag de secours servent à la restauration.
