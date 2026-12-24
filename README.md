# Ravan Ismayilov, portfolio

Personal portfolio in Azerbaijani, Russian and English, with light and dark themes.

## Stack

Next.js, React, TypeScript, Tailwind CSS, next-intl, MDX, Motion, AI SDK and Biome.

## Run locally

Needs Node.js 22 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command             | What it does                     |
| ------------------- | -------------------------------- |
| `npm run build`     | Creates the production build     |
| `npm run typecheck` | Checks the types                 |
| `npm run lint`      | Checks formatting and lint rules |
| `npm run format`    | Fixes formatting                 |

## Structure

```text
src/
  app/          Routes, sitemap and robots
  components/   Shared layout, project and UI components
  config/       Site links and metadata helpers
  content/      Project articles in MDX, one file per language
  data/         Projects, repositories and career data
  features/     Components that belong to one page
  hooks/        Shared React hooks
  i18n/         Languages, routing and typed messages
  messages/     Interface text for each language
  server/       Photo reader and chat logic
  styles/       Global styles and theme colors
```

## Add photos

Put JPG, PNG or WebP files in these folders and push. The site reads them during the build.

| Folder                          | Where they appear                    |
| ------------------------------- | ------------------------------------ |
| `public/photos/fun/<hackathon>` | Under that hackathon on the Fun page |
| `public/photos/fun/other`       | At the end of the Fun page           |
| `public/photos/about`           | At the bottom of the About page      |

## Add a project

1. Add its slug to `src/types/project.ts`.
2. Add its data to `src/data/projects.ts`.
3. Add a summary to each file in `src/messages`.
4. Add an animated cover to `src/components/covers`.
5. Add `az.mdx`, `ru.mdx` and `en.mdx` to `src/content/projects/<slug>`.

## AI chat

The chat answers from the profile data in this repository. It appears when
`GOOGLE_GENERATIVE_AI_API_KEY` is set at build time. The model is in `src/server/chat/model.ts` and
the limits are in `src/config/chat.ts`.

## Deploy

Import the repository in Vercel. Set `NEXT_PUBLIC_SITE_URL` when you connect a custom domain.
