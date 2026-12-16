---
title: Mon écosystème de travail
description: "Je relie mes connaissances, mes projets et mes outils à des agents IA pour déléguer des tâches et garder une trace de ce qui fonctionne."
lang: fr
slug: ecosysteme-de-travail
translationKey: ai-automation-lab
date: "2026-12-16"
status: published
stage: in-use
diagram: workspace
---

Je construis cet environnement pour pouvoir reprendre un projet plusieurs semaines plus tard, transmettre son contexte à un agent et réutiliser ce qui a fonctionné. Une procédure testée, un schéma ou une décision peuvent ensuite servir à un autre projet sans que je reparte des mêmes recherches.

## Un second cerveau que je peux relire

J’organise mes connaissances dans Obsidian. J’ai commencé par un espace de capture et des notes liées aux projets. En reprenant ce premier coffre, j’ai gardé le Markdown comme base et clarifié où retrouver l’état d’un projet, les décisions, les notes d’apprentissage et les sources. Les journaux gardent les traces du travail. Quand une méthode se confirme, je peux en tirer une fiche courte et la relier aux projets qui en ont besoin.

Syncthing réplique les notes entre mes appareils personnels. Sur mon poste, un agent peut partir d’une fiche projet et ouvrir seulement les notes et le dépôt dont il a besoin. Le dépôt reste l’endroit où vérifier le code et son état. Le partage d’un contexte commun avec les agents sur serveur fait encore l’objet d’essais.

## Un socle commun pour les agents

Je garde des règles, des procédures réutilisables et un catalogue d’outils et d’assets que mes agents peuvent retrouver à la demande. Les consignes propres à un projet restent avec le projet, et chaque outil conserve ses réglages d’exécution. Agent Vault m’aide à gérer la manière dont un agent reçoit un accès. Je vérifie ensuite ce qu’il peut réellement faire depuis la session concernée.

Selon le besoin, l’agent peut utiliser un outil en ligne de commande, une API ou un outil exposé via MCP. J’ai utilisé cet environnement pour des lectures et des essais d’intégration, notamment avec n8n auto-hébergé. Un outil visible dans le catalogue peut avoir besoin d’une configuration ou d’une autorisation supplémentaire.

## Ce que je délègue

Je définis le résultat attendu, les actions permises et la vérification à effectuer. Par exemple, j’ai confié à Codex le diagnostic et la correction d’un workflow n8n sur un brouillon isolé. La correction a été réalisée par l’agent. Les traces d’exécution du brouillon servent à vérifier le résultat avant de décider s’il faut reprendre la correction ailleurs.

## Ce qui évolue

Sur mon poste, je travaille principalement avec Codex et j’utilise aussi régulièrement Hermes Agent. Côté serveur, j’ai commencé à synchroniser une sélection de documents. La prochaine étape est de valider qu’un agent peut y reprendre un dossier de manière autonome, avec son propre accès et des permissions vérifiées.

À terme, je veux pouvoir confier des tâches qui durent au-delà d’une session et retrouver leur résultat dans le dossier du projet. Je veux garder une trace des actions et pouvoir relire ce qui mérite d’être réutilisé.
