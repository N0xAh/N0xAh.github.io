# Portfolio Astro · état de reprise

## CV téléchargeable

- Les deux URL de téléchargement servent temporairement le même CV français fourni pour la publication. La page anglaise indique la langue du PDF. Les pages HTML du parcours restent bilingues.
- La copie web retire les coordonnées personnelles et reprend le titre Oteria et la fin d’alternance confirmés. Lorsqu’une version anglaise sera prête, remplacer uniquement `public/assets/docs/cv_noah_david_en.pdf` et rétablir le libellé de téléchargement anglais dans `src/lib/site.ts`. Vérifier les deux PDF après le build.

## Version de référence · Atlas et maintenance

- L’accueil FR/EN utilise Atlas des systèmes. Les dossiers ont un sommaire généré depuis les titres, l’index Projets et la page À propos reprennent le rythme visuel validé. La rubrique Articles reste prête pour le premier texte approuvé.
- Reprendre depuis `main`, [AGENTS.md](AGENTS.md) et le [README de maintenance](README.md#reprendre-un-chantier). Suivre les [déploiements Pages](https://github.com/N0xAh/N0xAh.github.io/actions/workflows/pages.yml) pour retrouver la révision effectivement servie.
- La création du portfolio est terminée. Les évolutions se font par petites mises à jour éditoriales et techniques. Le plan de migration vers `n0xah.xyz` est conservé dans le suivi privé et la bascule est reportée. L’origine publique reste `https://n0xah.github.io`.

## 17 décembre 2026 · V1 publique vérifiée

- La version Astro est publique depuis le 16 décembre à 21 h 08 (Paris). Révision publiée `a037f1b` sur `main`. Pages utilise GitHub Actions. [Déploiement réussi](https://github.com/N0xAh/N0xAh.github.io/actions/runs/49892927134) · [Accueil FR](https://n0xah.github.io/fr/) · [Home EN](https://n0xah.github.io/en/)
- Les 42 fichiers du déploiement correspondent octet pour octet à l’artefact Actions. La recette couvre les 18 pages indexables, 5 alias, 2 CV PDF, les liens internes, robots.txt, le sitemap et les 3 flux RSS. Les flux sont vides en l’absence d’articles publics. Les 8 sondes de chemins privés renvoient 404 et le scan de l’artefact ne relève aucun secret.
- Les liens externes renvoient HTTP 200, sauf LinkedIn (réponse 999 pour les requêtes automatisées). Confirmer ce profil dans une session normale. L’audit npm retrouve les trois avis modérés de `css-what` dans la chaîne de compilation SVG. Aucun avis élevé ou critique.
- La branche distante de secours `backup/jekyll-pre-astro-2026-12-16` pointe sur `47292ba`. L’archive privée Jekyll a été rejouée localement avec les 19 empreintes attendues. La recompilation Jekyll avec le Ruby local échoue sur une extension native. Le retour par archive statique reste documenté, sans avoir été déclenché sur le domaine public.
- Pour reprendre, partir de la branche distante `main` et de [README.md](README.md#mise-en-ligne-et-retour-arrière). Le [guide Articles](docs/ARTICLES.md) décrit les brouillons ignorés, la relecture et la publication après accord. Le checkout Jekyll historique porte des modifications locales à préserver.

## 16 décembre 2026 · Préparation de la bascule approuvée

- V1 FR/EN approuvée pour la publication. Garde ouverte dans ce lot. Le workflow manuel sur `main` contrôle les fichiers générés avant la publication.
- Le retour arrière repose sur la branche Jekyll figée et sur l’archive privée des fichiers effectivement servis. La répétition locale de l’archive retrouve les 19 empreintes et les deux réponses PDF historiques à 404.
- La recette de publication sous Node 22.24.0 donne 18 pages indexables, 5 redirections et 42 fichiers. L’audit npm retrouve les trois avis modérés de l’optimiseur SVG au build. Aucun avis élevé ou critique. Le scan du contenu et les contrôles des PDF, médias et fichiers statiques passent.

## 16 décembre 2026 · Derniers ajustements avant publication

- L’index Projets présente les trois dossiers principaux. La formation et le diplôme restent dans À propos et le CV FR/EN.
- Les fiches de technologies FR/EN décrivent le rôle des outils dans chaque projet. L’usage régulier de Hermes Agent sur le poste est distingué de la reprise autonome sur serveur qui reste à valider.
- Logos SVG et pictogrammes locaux alignés sur le même cadre. Les conditions de réemploi figurent dans le [README](README.md#logos-et-pictogrammes) et dans la bibliothèque visuelle commune.
- Build de revue et simulation de publication vérifiés. L’artefact contient 18 pages indexables et 5 redirections. Chromium vérifie les deux langues, 5 largeurs de 320 à 1440 px, 36 audits axe, le rendu des SVG, le clavier et les PDF.
- La garde reste fermée. Reprendre la procédure de bascule après accord explicite.

## 16 décembre 2026 · Recette de première publication

- Le checkout Astro est sur `feat/astro-rebuild`. La garde reste fermée et l’aperçu habituel est sur `http://127.0.0.1:4321/`. La version de revue reprend l’accueil actuel. Les prototypes d’accueil restent hors de l’artefact.
- Les trois dossiers ont des groupes de technologies bilingues, avec leur domaine, le rôle et un usage concret. Les SVG Git, Nextcloud et Astro sont des copies locales avec crédits. La bibliothèque visuelle commune conserve leur provenance, les pictogrammes MIT et le modèle de schéma générique.
- L’écosystème distingue l’usage local, la réplication documentaire limitée vers serveur, un essai MCP dans Hermes local et la reprise autonome sur serveur à valider. Les schémas sont fonctionnels. Les chemins réseau, identifiants, interfaces internes et fichiers sources restent dans la documentation privée.
- Le CV FR/EN précise le lancement de l’activité Synvea et la contribution chez M3. Les deux PDF aux chemins historiques ont été régénérés, contrôlés en A4 et téléchargés dans Chromium.
- Node 22.24.0, installation depuis le verrou et `npm run check` réussis. Build de publication simulé dans une copie locale : 18 pages indexables, 5 redirections et 38 fichiers. Les 18 routes ont passé le contrôle Chromium sur cinq largeurs de 320 à 1440 px, 36 audits axe, le clavier et le réglage de mouvement réduit. Le sélecteur de langue inclut le libellé visible dans son nom accessible. Un slug qui reprend un alias historique fait échouer le build. Le workflow vérifie le vrai `dist/` avant l’upload.
- Les flux, le sitemap, robots.txt, les cartes de partage, le favicon et les fichiers publics ont été inspectés. L’aperçu local d’un brouillon MDX a été testé en copie isolée. Aucun article de test n’entre dans les routes publiques. GitHub et Synvea répondent. LinkedIn bloque la requête automatisée. Vérifier le profil depuis une session normale.
- Audit npm : trois avis modérés pour une dépendance de l’optimiseur SVG au build. Aucun avis élevé ou critique signalé. La portée et le contrôle de l’artefact sont décrits dans le README. Les avertissements Astro en production locale concernent la collection Articles vide.
- Relevé du site Jekyll public conservé dans la recette privée, avec 19 ressources et leurs empreintes. Les 13 routes du sitemap historique ont une cible dans Astro. Les PDF historiques répondaient 404 sur le site public lors du relevé. Leurs URL servent les deux nouveaux PDF dans Astro en local.
- Étape suivante après accord explicite : vérifier le profil LinkedIn, refaire le contrôle du site Jekyll et valider le retour arrière, ouvrir la garde dans le lot approuvé, puis suivre la [bascule Pages](README.md#bascule-après-accord). Le contrôle du workflow sur GitHub et des réponses du domaine intervient pendant la bascule. Liens X et YouTube facultatifs, en attente d’URL confirmées.

## 16 décembre 2026 · Pages projets enrichies en revue locale

- Les trois dossiers FR/EN ont une vue d’ensemble visuelle, leurs technologies, les usages, le rôle de Noah et les évolutions envisagées. Les vues d’infrastructure reprennent les périmètres utiles des schémas privés avec des libellés publics. Elles décrivent les responsabilités des espaces et le rôle des accès privés et de la synchronisation.
- « Mon écosystème de travail » couvre Obsidian, l’infrastructure, les règles communes, les intégrations et la façon de déléguer. Les anciennes URL du labo redirigent vers le dossier. Le développement actif de Synvea est daté du 30 novembre 2026.
- Les articles sont rattachés par clé de projet. Le format éditorial facultatif permet de distinguer documentation, architecture, essai ou journal. La relation reste dans la collection Articles et la section est masquée en l’absence de contenu publié dans la langue.
- La garde de publication reste fermée. Les vérifications de rendu portent sur le site local. Le choix de la variante d’accueil reste indépendant.

## 16 décembre 2026 · Rubrique Articles en revue locale

- « Articles » est dans le menu FR et EN. Les index historiques `/fr/blog/` et `/en/blog/` restent stables. Ils affichent un état vide tant qu’aucun texte n’est publié dans leur langue. L’accueil ajoute alors les trois derniers articles de la langue.
- La collection gère Markdown, MDX, catégories, tags, dates et traductions facultatives. Les liens de taxonomie mènent à des listes statiques. Les articles ont une estimation du temps de lecture et les métadonnées de partage peuvent utiliser une couverture dédiée. Un flux RSS est disponible par langue, en plus du flux historique.
- Le [guide éditorial](docs/ARTICLES.md) décrit le circuit depuis la File éditoriale de Personal Brand. `npm run dev:articles` ouvre un aperçu local des brouillons sans toucher à leur statut. L’exclusion des articles privés est contrôlée dans le build même avec la variable d’aperçu active.
- État public inchangé. La garde de publication reste fermée et le choix d’une des trois variantes visuelles reste en attente.

## 16 décembre 2026 · V1 en revue locale

- Branche `feat/astro-rebuild`. Tag local `backup/jekyll-pre-astro-2026-12-16` sur `47292ba`. Jekyll est conservé dans son checkout d’origine, y compris ses travaux locaux. Pages publie depuis `main:/` sur `n0xah.github.io`.
- Direction validée par Noah. Palette graphite et menthe d’Atelier systèmes, typographie serif et sommaire de Carnet de terrain. Le portfolio montre le parcours, les choix et les vérifications. Synvea présente les services et reçoit les demandes. Le lien du portfolio vers Synvea existe. Le lien retour est proposé pour la prochaine révision de Synvea, après mise en ligne du portfolio.
- V1 éditoriale en FR et EN. L’accueil présente Noah et ses intérêts. À propos détaille ArianeGroup, M3, Oteria et inclut le voyage à Taïwan. Les trois pages principales suivent l’infrastructure personnelle, l’écosystème de travail et le développement de Synvea. Deux travaux d’Oteria figurent sur l’index Projets. Les routes historiques des écrits restent accessibles.
- Le CV HTML et les deux PDF A4 aux chemins historiques gardent le diplôme Oteria et le classement Blue Team. Liens GitHub, LinkedIn et Synvea intégrés. X et YouTube attendent des URL confirmées.
- Build de 21 pages HTML, alias inclus. Recette Chromium des 16 écrans principaux et de projet de 320 à 1440 px, avec les liens réciproques FR/EN, le clavier et deux téléchargements PDF. Les tests de build vérifient aussi la garde de publication, les brouillons et le filtrage des écrits par langue.
- La garde `releaseReady` reste fermée. La prochaine étape est la revue locale des formulations, puis, après validation explicite, la procédure Pages du README et le contrôle sur le domaine public.

## Apprentissage réutilisable

- Deux traductions peuvent partager leur slug. Le chargeur utilisait par défaut ce champ comme identifiant de collection et pouvait masquer une langue. L’identifiant est maintenant dérivé du chemin du fichier. Garder la paire de test avec le même slug dans les deux langues.
- Vérifier le téléchargement d’un PDF par un clic sur une vraie URL locale. Une réponse interceptée dans un navigateur de test ne suffit pas à valider ce parcours. Contrôler aussi le texte sélectionnable et l’impression A4.
- Partir de la sortie du build pour la recette mobile et clavier. Vérifier les URL historiques avant une migration, puis garder ce relevé et un retour arrière testé.
- Consacrer une page à un projet qui évolue. Utiliser les traces privées pour vérifier l’état, le rôle et la contribution des agents. Ajouter un essai à une page existante lorsqu’il éclaire un choix. Garder les détails d’infrastructure et les données commerciales dans les sources de travail.

## Entretien éditorial

Enrichir les dossiers au fil des évolutions vérifiées. Publier chaque article après validation en suivant le [guide Articles](docs/ARTICLES.md).
