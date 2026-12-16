---
title: My personal workspace
description: "I connect my notes, projects and tools to AI agents so I can delegate work and keep a record of what works."
lang: en
slug: personal-workspace
translationKey: ai-automation-lab
date: "2026-12-16"
status: published
stage: in-use
diagram: workspace
---

I’m building this workspace so I can return to a project weeks later, give an agent the context it needs and reuse what worked. A tested procedure, diagram or decision can then help on another project without repeating the same research.

## A second brain I can revisit

I organise my knowledge in Obsidian. I started with a place to capture ideas and notes linked to projects. When I revisited that first vault, I kept Markdown as the base and made it clearer where to find project status, decisions, learning notes and sources. Work logs record what happened. When a method holds up, I can turn it into a short reference and link it to the projects that need it.

Syncthing keeps these notes in sync across my personal devices. On my laptop, an agent can start with a project note and open just the notes and repository it needs. The repository is where it checks the code and its current state. Sharing common context with agents running on a server is still being tested.

## Shared resources for agents

I keep shared rules, reusable procedures and a catalogue of tools and assets that agents can look up when needed. Project instructions stay with the project, and each tool keeps its own runtime settings. Agent Vault helps me manage how an agent is given access. I then check what the agent can actually do from that session.

Depending on the task, an agent might use a command-line tool, an API or a tool exposed through MCP. I’ve used this setup to read from tools and test integrations, including with self-hosted n8n. A tool listed in the catalogue may still need extra setup or permission.

## What I delegate

I set the expected result, allowed actions and how I’ll check the result. For example, I asked Codex to diagnose and fix an n8n workflow on an isolated draft. The agent made the fix. The draft’s execution logs make it possible to check the result before deciding whether to reuse the fix elsewhere.

## What’s next

On my workstation, I mostly work with Codex and also use Hermes Agent regularly. I’ve started syncing selected documents to a server. The next step is to verify that an agent can pick up a project there on its own, using its own access and verified permissions.

In the longer term, I want to delegate tasks that outlast a session and find their results in the project’s records. I want to keep a record of what happened and review what’s worth reusing.
