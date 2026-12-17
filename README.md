# Portfolio de Noah David

Portfolio personnel bilingue en Astro statique, TypeScript, Markdown, MDX et CSS natif. La branche de refonte est `feat/astro-rebuild`. L’accueil, le parcours, les projets, les articles, le contact et le CV ont des routes stables en FR et EN.

## Portfolio et Synvea

Le portfolio présente le parcours de Noah et les projets qu’il fait évoluer. Les recruteurs y trouvent son CV et les partenaires peuvent découvrir ses choix et sa façon de travailler. La page « Développer Synvea » présente sa démarche entrepreneuriale. Les offres et le contact commercial vivent sur [Synvea](https://synvea.fr/).

Lors de la prochaine révision du site Synvea après publication du portfolio, proposer un lien « Noah David · parcours et projets » dans la présentation du fondateur, vers `https://n0xah.github.io/fr/a-propos/`.

## Prévisualiser

Utiliser la version de Node indiquée dans `.node-version`.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Ouvrir [le site FR](http://127.0.0.1:4321/fr/) ou [le site EN](http://127.0.0.1:4321/en/) dans le serveur de développement. `preview` sert le dernier build depuis `dist/`. En environnement restreint, préfixer les commandes Astro par `ASTRO_TELEMETRY_DISABLED=1`.

## Écrire un article

Voir le [guide éditorial](docs/ARTICLES.md) pour le modèle Markdown/MDX, l’aperçu local, le lien avec Synomea et la publication manuelle.

## Ajouter un projet

Créer un fichier Markdown par langue sous `src/content/projects/fr/` ou `src/content/projects/en/`. Garder la même `translationKey` pour la paire et adapter le slug à chaque langue. Préparer le brouillon et les sources privées dans l’espace de travail privé. Vérifier les droits et les informations partageables avant de transférer le texte et les médias dans le dépôt.

```yaml
---
title: Infrastructure personnelle et homelab
description: Les services que j’héberge et la façon dont je les administre.
lang: fr
slug: infrastructure-personnelle
translationKey: homelab
date: "2026-12-16"
status: draft
stage: in-use
---
```

Pour chaque projet, indiquer l’objectif, ce qui existe, le rôle de Noah et la suite. Le champ `stage` décrit l’avancement avec `in-use`, `experimenting`, `in-development` ou `completed`. Le champ `status` pilote la visibilité dans le build. La date d’un projet indique sa dernière mise à jour éditoriale. Les trois projets principaux gardent le même ordre dans les deux langues, défini par leur clé de traduction dans `src/lib/entries.ts`. Un incident ou un essai peut illustrer une évolution dans la page existante. Le champ facultatif `technologies` suffit pour une liste courte. Les dossiers illustrés utilisent `diagram` et les groupes de `src/lib/technology.ts`. Chaque entrée décrit en FR et EN le rôle de l’outil et sa place dans l’ensemble. Préciser qu’un usage est exploratoire quand cette distinction change la lecture. Décrire les protocoles, interfaces et formats séparément des noms de produits ou directement dans leur contexte. Pour les trois schémas actuels, modifier les libellés bilingues dans `src/components/ProjectDiagram.astro`. Garder les vues sources et leur preuve dans l’espace privé. Pour publier une note technique ou un journal en lien avec un projet, voir le [rattachement dans le guide Articles](docs/ARTICLES.md#rattacher-un-article-à-un-projet).

Le contrôle automatisé couvre les métadonnées, les liens locaux, les alias, le sitemap, les flux et l’exclusion des brouillons avec des fichiers synthétiques isolés. Il vérifie aussi qu’un même slug fonctionne dans les deux langues.

### Logos et pictogrammes

Le sprite `public/images/system-motifs.svg` reprend les trois pictogrammes de la bibliothèque visuelle, sous la [licence MIT du dépôt](LICENSE). Le catalogue commun est `~/Pictures/visual-assets/`. Il indexe aussi le modèle de vue fonctionnelle réutilisable et l’exemple d’apparition au défilement. Les dossiers utilisent des schémas statiques, avec des libellés accessibles en HTML.

| Fichier dans `public/images/technology/` | Crédit et conditions |
| --- | --- |
| `nextcloud.svg` | Fichier de selfh.st/icons, sans modification, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nextcloud et son logo sont des marques de Nextcloud GmbH. Référence descriptive selon les [consignes Nextcloud](https://nextcloud.com/brand/). [Source SVG](https://github.com/selfhst/icons/blob/main/svg/nextcloud.svg) |
| `git.svg` | Git Logo par Jason Long, sans modification, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). [Kit Git](https://git-scm.com/community/logos) |
| `astro-icon.svg` | Symbole Astro pour les petits formats sur fond sombre, sans modification, utilisé comme lien vers le site Astro. Garder une hauteur minimale de 24 px et le dégagement indiqué. [Kit presse](https://astro.build/press/) · [Source SVG](https://astro.build/assets/press/astro-icon-light-gradient.svg) |
| `syncthing.svg` | Symbole officiel, Jakob Borg et Gilli Sigurdsson, sans modification. [Source SVG](https://github.com/syncthing/syncthing/blob/main/assets/logo-only.svg) · [MPL 2.0](public/images/technology/syncthing-LICENSE.txt) |
| `n8n.svg` | Symbole rose d’origine, utilisé comme repère descriptif en petit format. [Guide de marque et téléchargement](https://guidelines.n8n.design/logo) |
| `system-motifs.svg` | Trois symboles génériques pour les systèmes, les flux et les intégrations, [MIT](LICENSE). Source commune dans la bibliothèque visuelle. |
| `technology-pictograms.svg` | Sprite local de pictogrammes génériques par domaine, [MIT](LICENSE). Chaque symbole possède un cadre de 24 × 24. |

Tous les visuels sont servis localement dans un emplacement de même taille. Le nom visible donne le nom de l’outil. Vérifier la provenance et les conditions du logo dans le contexte avant d’en ajouter un. Utiliser un symbole générique si le logo officiel disponible est inadapté au petit format ou si les droits dans ce contexte restent incertains. Les schémas et les groupes de technologies sont rendus côté build, sans dépendance d’exécution dans le navigateur.

## Mettre à jour le CV

Les PDF servis se trouvent dans `public/assets/docs/`. Pour utiliser un PDF édité à part, remplacer le fichier de la langue concernée et conserver son nom. Vérifier les données publiables et le libellé du bouton si le PDF est dans une autre langue. Consulter [l’état de reprise](PROJECT_STATUS.md#cv-téléchargeable) avant de régénérer les copies du site.

Pour préparer un CV généré depuis les pages du portfolio, modifier les données FR et EN dans `src/lib/profile.ts`, puis imprimer les pages du build. Le script local utilise Python 3, Chromium ou Chrome, et Poppler (`pdfinfo`, `pdftotext`).

```sh
npm run build
python3 scripts/build-cv-pdfs.py --dist dist --output-dir public/assets/docs
npm run check
npm run build
```

Ouvrir les deux PDF après génération. Vérifier la lisibilité, les liens publics et la cohérence avec le HTML. Les chemins de téléchargement sont les mêmes que dans le portfolio historique.

## Reprendre un chantier

Partir de la branche distante `main`, puis lire [AGENTS.md](AGENTS.md) et [PROJECT_STATUS.md](PROJECT_STATUS.md). Le checkout historique Jekyll est réservé à la trace de migration. Pour le contenu, suivre le [guide Articles](docs/ARTICLES.md) et les règles de traduction ci-dessus.

L’accueil Atlas se trouve dans `src/components/design/Atlas.astro`. Les contrôles radio natifs fonctionnent avec les flèches du clavier et le CSS affiche le panneau choisi. Les cartes et les dossiers utilisent les tons définis dans `src/lib/design.ts`. Le rythme des pages internes se règle dans `src/styles/design-refinement.css`. Le composant `Contents.astro` reprend les titres de niveau 2 des dossiers et des articles. Vérifier les ancres après un changement de titre, notamment dans les deux langues.

Les copies MIT du sprite `system-motifs.svg` et de `scroll-reveal.css` proviennent de la bibliothèque visuelle commune. Vérifier une modification générique dans cette bibliothèque avant de la recopier ici. L’apparition des cartes dépend du support CSS et du réglage de mouvement réduit. Vérifier le clavier, un écran étroit et la lecture sans JavaScript après une modification d’Atlas. Consigner le résultat et l’étape de reprise dans `PROJECT_STATUS.md`.


## Mise en ligne et retour arrière

### Recette avant bascule

- Relire les pages FR/EN, le CV et les trois projets. Vérifier les dates, les affirmations techniques, le rôle de Noah et la séparation entre usages, essais et projets futurs.
- Examiner tous les fichiers publics, y compris les annotations et métadonnées PDF, les PNG de partage et le contenu des SVG. Inspecter le diff destiné au dépôt public. Seuls les médias validés entrent dans le build. Les sources de travail privées restent dans leur espace d’origine.
- Sur la version de Node indiquée dans `.node-version`, exécuter `npm ci`, `npm audit`, `npm run check` et `npm run build`. Les brouillons et les relations éditoriales sont testés sur des données synthétiques, à part du vrai artefact. Le 16 décembre 2026, l’audit remonte trois avis modérés pour `css-what` via l’optimiseur SVG, agrégés sur cinq paquets. Le site publié est statique et les logos vérifiés de `public/` sont copiés tels quels. Pour les sources traitées à la compilation, relire les SVG avant l’ajout et revérifier la chaîne à la prochaine mise à jour. [Avis 1](https://github.com/advisories/GHSA-4x64-245j-54h4) · [Avis 2](https://github.com/advisories/GHSA-2xp8-p559-r942) · [Avis 3](https://github.com/advisories/GHSA-9j36-46c5-8qff)
- Tester les liens, le clavier, les petits écrans et le réglage de mouvement réduit en prévisualisation. Tester le téléchargement des deux CV. Vérifier les liens externes sans envoyer de message ni de formulaire de production. Vérifier en session normale les services qui refusent les requêtes automatisées.
- Pour répéter le build de publication avant accord, travailler dans une copie locale du code sans métadonnées Git. Y ouvrir temporairement la garde, exécuter `PORTFOLIO_RELEASE=1 npm run build` puis `node scripts/verify-release.mjs`, et revoir le contenu de `dist/`. Le script vérifie les fichiers, les URL internes, robots.txt, la correspondance entre le sitemap et les pages indexables, les PDF et les flux.

### Bascule après accord

Le domaine public est [n0xah.github.io](https://n0xah.github.io/). L’origine de toutes les URL générées se règle dans `site.config.mjs`. Toute future migration de domaine fait l’objet d’une intervention dédiée. Astro se publie depuis `main` via le workflow manuel **Check and publish portfolio**, après validation du contenu. Pour une mise à jour ordinaire, vérifier `npm run check` et le build de publication, intégrer les changements approuvés à `main`, puis lancer le workflow et vérifier le domaine. Garder les brouillons locaux selon le [guide Articles](docs/ARTICLES.md).

Pour revenir sur une mise à jour Astro, identifier le dernier commit déployé avec succès dans Actions. Réintégrer ce contenu sur `main` via un revert ciblé et validé, refaire la recette, puis relancer le même workflow manuel. Vérifier les URL publiques et les fichiers servis.

La première migration, exécutée le 16 décembre 2026, partait de Jekyll publié depuis `main:/`. La [branche distante de secours](https://github.com/N0xAh/N0xAh.github.io/tree/backup/jekyll-pre-astro-2026-12-16) est en place. Voir l’[état de reprise](PROJECT_STATUS.md) pour l’artefact publié et les vérifications. Voici la procédure historique de bascule et de récupération.

1. Refaire le relevé des URL publiques et sauvegarder le site Jekyll effectivement servi, avec la liste des routes et les empreintes des fichiers. Vérifier le retour arrière avant de changer de mode. Le tag local `backup/jekyll-pre-astro-2026-12-16` désigne Jekyll au commit `47292ba`. Créer et pousser une branche distante de secours figée sur ce tag uniquement dans le lot de bascule approuvé.
2. Préparer et inspecter la version finale FR/EN, le CV HTML et les PDF, les médias et les liens publics. Passer `releaseReady` à `true` après la revue. Vérifier les routes et l’artefact via `PORTFOLIO_RELEASE=1 npm run build` puis `node scripts/verify-release.mjs`. Prévisualiser ce build.
3. Pendant la bascule approuvée, sélectionner **GitHub Actions** comme source Pages avant d’intégrer Astro dans `main` pour éviter que le mode historique ne construise la nouvelle arborescence. Lancer ensuite manuellement **Check and publish portfolio** sur `main`. Les validations sur push et pull request ne publient aucun artefact Pages. Le workflow contrôle le vrai `dist/` avant l’upload.
4. Vérifier le comportement réellement servi sur le domaine existant. Contrôler FR/EN, les alias, le CV, les médias sociaux, le sitemap, le flux et les liens. GitHub Pages sert les alias par page HTML de redirection avec un lien, et gère le slash des répertoires.
5. Si la bascule échoue, autoriser la branche `backup/jekyll-pre-astro-2026-12-16` dans les règles de l’environnement `github-pages` si celles-ci limitent les déploiements à `main`, puis sélectionner cette branche de secours à la racine en mode **Deploy from a branch**. Comparer les routes, les réponses et le rendu avec le relevé privé effectué avant la bascule. Si la compilation Jekyll ou le mode branche est indisponible, utiliser un workflow Pages de secours sur `main` pour republier la copie statique vérifiée, en excluant son manifeste local `_snapshot.json`. Le `main` Astro doit rester réservé à la source Actions.

[Guide Astro pour GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [Configuration des sources Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
