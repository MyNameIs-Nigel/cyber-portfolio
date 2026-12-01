# Nigel Smith’s Portfolio

[![CI](https://github.com/MyNameIs-Nigel/cyber-portfolio/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/MyNameIs-Nigel/cyber-portfolio/actions/workflows/ci.yml)

Source code for my personal website, built with Next.js, React, TypeScript, and Tailwind CSS. It showcases my work in security, infrastructure, and DevOps alongside client projects and browser experiments.

[Live site](https://nigel-smith.dev) · [Projects](https://nigel-smith.dev/projects) · [SSH Arcade fleet case study](https://nigel-smith.dev/projects/ssh-arcade-fleet)

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To enable contact form delivery locally, set `DISCORD_WEBHOOK` in `.env.local`.

## Checks

```sh
npm run lint
npm test
npm run build
```

GitHub Actions runs these checks on pull requests and pushes to `master`. Portfolio content lives in [`src/data/`](src/data/). The [browser shell notes](docs/fake-shell.md) document its command model and persistence.
