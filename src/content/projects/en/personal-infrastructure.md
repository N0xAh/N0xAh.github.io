---
title: Personal infrastructure and homelab
description: "How I organise my devices, homelab and VPS hosting to run services, work remotely and try new tools."
lang: en
slug: personal-infrastructure
translationKey: homelab
date: "2026-12-16"
status: published
stage: in-use
diagram: homelab
---

I want to change the tools I use without relying on a single service or disrupting my day-to-day work every time I try something. My infrastructure serves three purposes: hosting personal services, reaching them away from home and giving me somewhere to experiment.

## What runs at home and on servers

My Linux laptop is where I work on code, documentation and system administration. At home, Proxmox lets me separate Linux environments into virtual machines and containers. I host services with Docker, including Nextcloud for file storage. My VPS hosts serve a different purpose. They run tools that need to stay independent of my home setup. n8n is one example: I run test workflows there separately from my personal services.

This split lets me place a tool based on what it depends on and how often I use it, then move it when those needs change.

## Networking and access

I favour private access for administration. I’ve configured an OPNsense firewall and WireGuard VPN access in the lab. I use Tailscale to reach selected devices remotely from my laptop. I document these uses separately so I can tell what each connection is for.

AdGuard Home provides local DNS so services can keep stable names when I move them. I also test network segmentation in lab environments. Those tests help me decide how to separate workloads as I add services.

## Files and workspace

Nextcloud hosts files that I want to reach through one service. With Syncthing I keep selected folders in sync across personal devices, including my Obsidian notes on my laptop and phone. Local agents can consult the notes and repositories I give them access to. Sharing selected context with remote agents is still a work in progress.

## My role and what’s next

I set up the environments, run the services and decide which architectural changes to make. I use agents to help review logs, draft diagrams and keep procedures up to date. I check changes that affect my services before adopting them.

I want to make maintenance simpler and document dependencies more clearly. My next tests will focus on isolating environments and giving remote tools just the context they need.
