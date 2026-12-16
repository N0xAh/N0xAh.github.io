---
title: Infrastructure personnelle et homelab
description: "Comment j’organise mes appareils, mon homelab et mes VPS pour héberger des services, travailler à distance et essayer de nouveaux outils."
lang: fr
slug: infrastructure-personnelle
translationKey: homelab
date: "2026-12-16"
status: published
stage: in-use
diagram: homelab
---

Je veux pouvoir faire évoluer mes outils sans dépendre d’un seul service ni immobiliser mon environnement de travail à chaque essai. Mon infrastructure répond à trois besoins : faire tourner mes services personnels, les retrouver quand je me déplace et disposer d’un espace où je peux expérimenter.

## Ce qui tourne chez moi et sur serveur

Mon poste Linux est mon point de départ pour le code, la documentation et l’administration. À la maison, Proxmox me permet de séparer plusieurs environnements Linux en machines virtuelles et conteneurs. J’y héberge des services avec Docker, dont Nextcloud pour le stockage de fichiers. Les VPS ont un autre rôle. Ils accueillent des outils qui ont besoin de fonctionner indépendamment de mon installation à domicile. n8n en est un exemple : j’y fais tourner des workflows d’essai, séparément de mes services personnels.

Cette répartition me permet de choisir où placer un outil selon ses dépendances et la fréquence à laquelle j’en ai besoin, puis de le déplacer si ces besoins changent.

## Réseau et accès

Pour l’administration, je privilégie les accès privés. J’ai configuré un pare-feu OPNsense et un accès VPN WireGuard dans le homelab. Tailscale me sert à joindre certains équipements à distance depuis mon poste. Je garde ces usages distincts dans ma documentation pour savoir à quoi sert chaque accès.

AdGuard Home assure le DNS local. Il me permet d’utiliser des noms stables pour les services, même si leur emplacement évolue. Je teste aussi la segmentation réseau sur des environnements de labo. Les essais servent à décider comment mieux isoler les usages à mesure que j’ajoute des services.

## Fichiers et environnement de travail

Nextcloud héberge des fichiers que je veux retrouver depuis un service central. Avec Syncthing, je synchronise des dossiers sélectionnés entre appareils personnels, dont mes notes Obsidian entre mon ordinateur et mon téléphone. Les agents lancés sur mon poste peuvent consulter les notes et les dépôts auxquels je leur donne accès. L’extension de ce contexte aux agents distants reste un chantier.

## Mon rôle et la suite

Je mets en place les environnements, j’administre les services et je décide des changements d’architecture. Je m’appuie sur des agents pour relire certaines traces, préparer des schémas ou tenir les procédures à jour. Je vérifie les changements qui affectent mes services avant de les retenir.

Je veux simplifier la maintenance et mieux décrire les dépendances. Les prochains essais porteront sur l’isolation des environnements et le partage du seul contexte dont les outils distants ont besoin.
