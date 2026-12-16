# Écrire et publier un article

La rubrique **Articles** utilise les URL historiques `/fr/blog/` et `/en/blog/`. Chaque langue a son index et son flux RSS. Les trois derniers articles de cette langue apparaissent sur son accueil dès qu’il y a un texte publié. Les catégories et les tags deviennent des liens vers des listes dès leur première utilisation.

## Préparer le sujet dans Personal Brand

1. Partir de la **File éditoriale** de Synomea. Garder l’angle, les sources privées et les idées de déclinaison sur la même ligne ou dans la note de travail liée. L’écriture peut commencer dans Obsidian ou directement dans le fichier local du portfolio. Lier le brouillon depuis la file et, à partir de ce lien, choisir un seul fichier à modifier pendant la rédaction.
2. Relire le fond, les droits et les éléments partageables. Adapter les wikiliens Obsidian et les embeds en Markdown standard au moment de transférer un texte. Garder les Worklogs, données sensibles et fichiers d’origine dans l’espace privé.
3. Après la mise en ligne, inscrire l’URL et la date réelle sur la ligne de la file. Préparer pour X ou LinkedIn un angle, une image ou un extrait adapté, avec un lien vers l’article si utile. Utiliser ce même article comme référence des corrections. Valider chaque diffusion séparément.

## Créer et prévisualiser

Créer `src/content/articles/fr/mon-sujet.local.md` et partir de ces métadonnées. Le suffixe `.local.md` ou `.local.mdx` reste hors Git. Pour les images de travail, utiliser par exemple `drafts/` à la racine, aussi ignoré par Git. Astro peut charger un fichier relatif dans ce dossier depuis un brouillon local.

```yaml
---
title: "Titre de l’article"
description: "Résumé utilisé dans l’index, le flux et les cartes de partage."
lang: fr
slug: mon-sujet
category: technology
tags: [observabilite, linux]
date: "2026-12-16"
status: draft
---
```

- **Dates.** Renseigner `date` au format `YYYY-MM-DD` et, quand la date réelle est connue, l’utiliser comme date de publication. Ajouter `updated` pour une révision significative. Le temps de lecture est une estimation à partir du texte source, en excluant les blocs de code.
- **Catégorie.** Utiliser `technology` pour la technologie, `business` pour le business et l’entrepreneuriat, `personal` pour la vie personnelle et les centres d’intérêt. Les formats (tutoriel, retour d’expérience, réflexion) peuvent coexister dans chaque catégorie. Employer des tags courts en minuscules ASCII, avec trait d’union si besoin. Reprendre un tag existant lorsqu’il désigne le même sujet.
- **Traduction.** Un article peut rester en français. Si une version EN est prête, ajouter la même `translationKey` aux deux fichiers, dans `fr/` et `en/`, avec le bon `lang`. Les slugs peuvent être différents. Entre-temps, le sélecteur de langue mène à l’index de l’autre langue.
- **Médias.** Pour une image dans le texte, utiliser `![Description](./media-sujet/image.png)`. Pour une couverture en ouverture et dans les cartes Open Graph, utiliser le champ facultatif `cover` avec `src: ./media-sujet/couverture.png` et `alt: …`. Ranger les médias validés à côté du texte dans `src/content/articles/`. Garder les images en `src/` pour bénéficier du traitement à la compilation. [Images Astro](https://docs.astro.build/en/guides/images/)

Lancer `npm run dev:articles` et ouvrir [Articles en français](http://127.0.0.1:4323/fr/blog/) ou [Articles en anglais](http://127.0.0.1:4323/en/blog/). Cliquer le titre sous « Brouillons en prévisualisation locale ». Ce mode est lié à `127.0.0.1` et le brouillon conserve son statut. Les URL d’aperçu sont distinctes des URL publiques. Le serveur habituel et les builds de production excluent les aperçus.

## Rattacher un article à un projet

Pour faire apparaître un article au bas d’une ou plusieurs pages projet, renseigner `projects` avec leurs clés de traduction, par exemple `projects: [homelab]`. Les trois clés sont `homelab`, `ai-automation-lab` pour l’écosystème de travail et `building-synvea`. Le lien fonctionne dans les deux sens et dans la langue du texte publié. Une clé de projet public inconnue fait échouer le build.

Le champ facultatif `format` précise le type de texte. Les valeurs sont `article`, `tutorial`, `documentation`, `architecture`, `experiment`, `decision`, `retrospective` et `changelog`. Les brouillons restent dans le circuit local. Si un projet n’a aucun article associé dans une langue, la section est absente.

## Mettre en forme

- Utiliser Markdown par défaut. Le titre principal vient du frontmatter, puis le corps commence ses sections au niveau `##`. Indiquer le langage des blocs de code pour la coloration. Préférer des exemples courts et vérifiables.
- Exporter les diagrammes en SVG ou en image depuis l’outil d’origine, par exemple draw.io ou un diagramme Mermaid préparé dans Obsidian. Ajouter un texte alternatif et résumer l’idée du schéma dans le texte s’il contient plusieurs étapes ou relations. Retirer les détails privés des SVG et des autres exports, y compris les métadonnées. Relire le SVG comme un fichier source et garder les références, scripts ou fichiers embarqués hors des médias publiés. Le navigateur reçoit l’image finale.
- Utiliser MDX quand un article a besoin d’une légende avec `<figure>` et `<figcaption>`, ou d’un composant Astro. Conserver un rendu statique par défaut. MDX peut exécuter des imports et expressions pendant le build, relire ce code comme celui du site. [Intégration MDX Astro](https://docs.astro.build/en/guides/integrations-guide/mdx/)
- Pour rechercher un visuel, regarder d’abord les assets du projet, puis le catalogue **visual-assets** de la stack agentique. Vérifier la fiche de provenance et la licence. Pour des schémas de systèmes, le sprite local `system-motifs.svg` et sa notice MIT peuvent servir si les motifs aident à comprendre. Les skills Obsidian Markdown et draw.io restent les guides de production dans leurs outils respectifs.

## Valider puis mettre en ligne

1. Vérifier le texte, l’attribution des contributions, les commandes, les liens, l’accessibilité des images, les droits et les données visibles. Relire aussi les titres, descriptions et cartes de partage.
2. Après validation de Noah, déplacer le fichier et les médias approuvés hors des emplacements privés, retirer le suffixe `.local` et passer le fichier à `status: published`. Vérifier le diff avant de le partager. Un fichier Git suivi reste lisible sur GitHub même avec `status: draft`.
3. Lancer `npm run check` puis `npm run build` et `npm run preview`. Contrôler la page sur mobile et au clavier, le retour vers l’index, la section de l’accueil et la langue. Les flux `/fr/feed.xml` et `/en/feed.xml`, le flux global historique `/feed.xml` et le sitemap ne contiennent des entrées que lorsque la garde de mise en ligne est ouverte. Les flux reprennent les résumés et pointent vers les articles.
4. Mettre en ligne avec la procédure manuelle du [README](../README.md#mise-en-ligne-et-retour-arrière), après autorisation. La validation d’un article et la diffusion sur les réseaux restent des décisions séparées. Toute intervention d’un agent s’arrête à l’étape autorisée.
