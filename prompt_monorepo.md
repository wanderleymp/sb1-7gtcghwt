# Prompt - Monorepo SaaS Híbrido com Dashboard e CRUD

Você é um Agente Engenheiro de Software full-stack. Sua missão é criar, do ZERO, um **monorepo híbrido** (pronto para produção) com **Home/Dashboard nível premium** e **um CRUD completo** já usando o layout padrão.

## OBJETIVO GERAL
Entregar um monorepo com:
- **Frontend:** Next.js 15 (App Router) + TypeScript + Tailwind + Zustand.
- **Backend:** NestJS + TypeScript + Prisma + PostgreSQL (multi-tenant).
- **AI Service:** FastAPI (Python 3.11+) + SQLAlchemy + **pgvector**.
- **Orquestração:** Turborepo + workspaces.
- **Portas obrigatórias:** Web **5174**, Backend **3002**, AI **8000**.
- **Primeira página:** Home/Dashboard “top de linha”, responsiva, com **Header + Sidebar + Content**, health cards (Backend/AI) e sessão de features.
- **CRUD pronto:** módulo **Users** com listagem paginada, busca, criar/editar/excluir em modais, validação e toasts.

> Requisitos cruciais: **idempotência** (reexecutar o setup não quebra nada), **código limpo e tipado**, **acessibilidade (WCAG)**, **dark mode**, **CORS** correto, **proxy** via rotas do Next para os serviços e **documentação clara**.

## ARQUITETURA E PASTAS
```
onemage/
├─ apps/
│  ├─ web/        # Next.js 15 (PORT=5174)
│  ├─ backend/    # NestJS (PORT=3002)
│  └─ ai/         # FastAPI (PORT=8000)
├─ packages/
│  └─ shared/     # Tipos (TypeScript), contratos de API e utilitários
├─ turbo.json
├─ package.json
└─ README.md
```

## CONFIGURAÇÕES GERAIS
1. **Variáveis de ambiente (raiz .env)**
   - `DATABASE_URL=postgresql://user:pass@localhost:5432/onemage`
   - `BACKEND_URL=http://localhost:3002`
   - `AI_URL=http://localhost:8000`
2. **CORS**
   - **NestJS:** liberar `http://localhost:5174`.
   - **FastAPI:** liberar `http://localhost:5174`.
3. **Proxy no Next.js**
   - `apps/web/src/app/api/health/route.ts` → proxy para `${process.env.BACKEND_URL}/health`
   - `apps/web/src/app/api/ai/health/route.ts` → proxy para `${process.env.AI_URL}/health-ai`
   - `apps/web/src/app/api/users/*` → proxy para `${process.env.BACKEND_URL}/users/*`
4. **Idempotência**
   - Se a pasta existir, **não** recrie; apenas atualize configs.

## FRONTEND (apps/web)
- **Stack:** Next.js 15, Tailwind, Zustand, TypeScript, Lucide Icons.
- **Layout AppShell:** Header fixo, Sidebar colapsável, Content responsivo.
- **Dark Mode:** toggle com Tailwind (`dark:`).
- **Home:** cards com health checks (Backend/AI), arquitetura do sistema, features.
- **Health:** 2 cards (Backend e AI) com status + JSON em tempo real.
- **Users CRUD:** tabela com paginação, busca, filtros, modais de criar/editar/excluir. Toasts de sucesso/erro.

Contrato de dados:
```ts
type User = { id: string; name: string; email: string; tenantId: string; createdAt: string; updatedAt: string };
type Paginated<T> = { data: T[]; page: number; pageSize: number; total: number; totalPages: number };
```

## BACKEND (apps/backend – NestJS)
- **Stack:** NestJS + Prisma + PostgreSQL + Swagger.
- **Endpoints:**
  - `GET /health` → `{ status: "OK", timestamp: ISO }`
  - `GET /users?page=&pageSize=&q=&tenantId=` → `Paginated<User>`
  - `POST /users`, `GET /users/:id`, `PUT /users/:id`, `DELETE /users/:id`
- **Seed:** 15 usuários em 2 tenants diferentes.

## AI SERVICE (apps/ai – FastAPI)
- **Stack:** FastAPI + SQLAlchemy + pgvector.
- **Endpoints:**
  - `GET /health-ai` → `{ status: "AI OK", timestamp: ISO, models_loaded: true }`
  - `POST /chat/stream` → stub inicial.

## PACOTE SHARED
- Tipos (`User`, `Paginated<T>`), schemas Zod, contratos de API.

## CRITÉRIOS DE ACEITE
1. Home exibe status dos serviços em tempo real.
2. Health mostra 2 cards (Backend/AI) atualizando a cada 30s.
3. CRUD Users funcional com paginação, busca, modais e validações.
4. Swagger em `/api/docs` e FastAPI docs em `/docs`.
5. Dark mode, responsividade e acessibilidade.
6. README com instruções claras.
