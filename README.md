# dwaterson

Three static Astro 7 apps share styles and components in packages/shared.
Use Node 24 LTS and npm. Run npm ci from the repository root.

| App | Command | Local URL | Publish directory |
| --- | --- | --- | --- |
| main | npm run dev:main | http://localhost:4321 | apps/main/dist |
| english | npm run dev:english | http://localhost:4322 | apps/english/dist |
| tech | npm run dev:tech | http://localhost:4323 | apps/tech/dist |

Run `npm run dev` for all three. Run `npm run build && npm test` before publishing.
The tests check generated article links and local assets. Check search, filters,
copy buttons, themes and mobile layouts in a browser too.

## Publishing notes

Add a lowercase, hyphenated .mdx file under apps/english/src/content or
apps/tech/src/content. Use a unique filename and keep published slugs stable.

```yaml
---
title: A short lesson
date: 2026-12-14
description: A sentence about the lesson.
tags: [numbers]
level: A2
---
```

Level and category are optional. Both sites and their search indexes are public.
Keep secrets and private notes out of the content folders.

## Netlify

Use one site per app with repository root as the base, apps/main,
apps/english or apps/tech as package directory and the matching publish directory
above. Each app has a netlify.toml. The root configuration defaults to main.
For previews before domain registration, set PUBLIC_MAIN_URL, PUBLIC_ENGLISH_URL
and PUBLIC_TECH_URL to the three HTTPS origins without trailing slashes on all
sites and rebuild. Verify the generated apps/main/dist/_redirects on a preview
before switching production. The old host must serve these redirects too.
The English archive is at the English site root. Tech projects live at /projects/.

## Local recovery

The original workspace archive is .baseline/original.tar.gz and is excluded
from Git. Extract it into an empty directory for comparison or recovery.
Keep a separate copy before moving machines.
