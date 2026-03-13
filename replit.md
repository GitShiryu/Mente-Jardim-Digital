# Jardim da Mente 360

## Overview

Plataforma completa de recursos didáticos para psicopedagogia. Integra uma loja virtual de produtos digitais com um blog informativo, captação de leads e painel de administração.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **Frontend libs**: framer-motion, react-hook-form, @hookform/resolvers, recharts, date-fns

## Artifacts

- **jardim-da-mente** — React + Vite frontend at `/` (previewPath: `/`)
- **api-server** — Express backend at `/api`

## Features

- **Loja Digital** — Grid de produtos com filtro por categoria, detalhes do produto, checkout simplificado
- **Blog** — Artigos sobre psicopedagogia, filtro por categoria, leitura de posts
- **Captação de Leads** — Formulário de newsletter na home e no footer
- **Painel Admin** — Dashboard com estatísticas, gerenciamento de produtos, posts, pedidos e leads

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── jardim-da-mente/    # React + Vite frontend
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
│       └── src/schema/
│           ├── products.ts
│           ├── blog_posts.ts
│           ├── leads.ts
│           └── orders.ts
```

## API Routes

- `GET/POST /api/products` — Listar / criar produtos
- `GET/PUT/DELETE /api/products/:id` — Produto específico
- `GET/POST /api/blog` — Listar / criar posts
- `GET/PUT/DELETE /api/blog/:slug` — Post específico
- `GET/POST /api/leads` — Listar / capturar leads
- `GET/POST /api/orders` — Listar / criar pedidos
- `GET /api/admin/stats` — Estatísticas do painel admin

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- Run codegen: `pnpm --filter @workspace/api-spec run codegen`
- Push DB: `pnpm --filter @workspace/db run push`
