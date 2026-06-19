# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

kakeibo-app is a new project. As of now this directory contains no source code, no `package.json`/`requirements.txt` equivalent, and no Git repository. The tech stack has not been decided yet.

When the project structure, language, and tooling are established, update this file with:
- Build / lint / test commands (including how to run a single test)
- High-level architecture notes (module boundaries, data flow, key directories)

## Git workflow

- This repository is not yet a Git repo and has no GitHub remote configured. Before any push, a remote must be set up with the user.
- **Push to GitHub after every code change.** Whenever you modify code (not just docs), commit the change and push it to the GitHub remote in the same turn, unless the user explicitly says to hold off.
  - Use a new commit per logical change rather than amending.
  - Confirm with the user before the first `git init` / remote setup, and before any push if a remote has not been confirmed yet.
