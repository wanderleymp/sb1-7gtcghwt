# 🚀 OneMage - Monorepo Híbrido SaaS

Plataforma SaaS moderna com recursos de IA integrados, construída com arquitetura de monorepo híbrido usando **Turborepo**.

![OneMage Dashboard](https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)

## 🏗️ Arquitetura do Sistema

```
onemage-monorepo/
├── apps/
│   ├── web/          # Next.js 15 Frontend (porta 5174)
│   ├── backend/      # NestJS API (porta 3002)
│   └── ai/          # FastAPI IA Service (porta 8000)
├── packages/
│   └── shared/      # Biblioteca compartilhada
└── turbo.json       # Configuração Turborepo
```

## ⚡ Tecnologias de Ponta

### 🎨 Frontend (Next.js 15)
- **Next.js 15** com App Router mais recente
- **TypeScript** estrito para type safety
- **Tailwind CSS** para design system moderno
- **Zustand** para state management reativo
- **Lucide React** para ícones consistentes
- **Responsive Design** com breakpoints otimizados

### 🔧 Backend (NestJS)
- **NestJS** framework enterprise-ready
- **Prisma ORM** com migrations automáticas
- **PostgreSQL** com suporte multi-tenant
- **Swagger** para documentação API interativa
- **Class Validator** para validação robusta
- **CORS** configurado para desenvolvimento

### 🤖 AI Service (FastAPI)
- **FastAPI** high-performance Python framework
- **SQLAlchemy** com suporte async
- **pgvector** para embeddings vetoriais
- **LangChain** ready para integração LLM
- **Streaming responses** para chat em tempo real
- **HuggingFace** e **PyTorch** preparados

### 📦 Shared Package
- **Zod** schemas para validação type-safe
- **TypeScript** types compartilhados
- **API contracts** centralizados
- **Utility functions** reutilizáveis

## 🚀 Quick Start

### Pré-requisitos
```bash
Node.js 18+ | Python 3.11+ | PostgreSQL 14+ | npm/yarn
```

### 1. Clone e Setup Inicial
```bash
git clone <repository>
cd onemage-monorepo

# Instalar todas as dependências
npm install

# Setup Python AI service
cd apps/ai
pip install -r requirements.txt
cd ../..
```

### 2. Configurar Banco de Dados
```bash
# Criar arquivo .env na raiz
echo 'DATABASE_URL="postgresql://usuario:senha@localhost:5432/onemage"' > .env

# Executar migrações
cd apps/backend
npx prisma migrate dev --name init
npx prisma generate
cd ../..
```

### 3. Executar Desenvolvimento
```bash
# 🎯 Comando único para levantar tudo
npm run dev
```

Isso iniciará automaticamente:
- ✅ **Web App**: http://localhost:5174
- ✅ **Backend API**: http://localhost:3002  
- ✅ **AI Service**: http://localhost:8000

## 📊 Features Implementadas

### ✨ Dashboard Moderno
- **Layout responsivo** com Header + Sidebar colapsível
- **Cards de métricas** com animações suaves
- **Health monitoring** em tempo real com auto-refresh
- **Sistema de cores** consistente e profissional
- **Gradientes modernos** e micro-interações

### 🔍 Health Check Robusto  
- ✅ **Backend**: `GET /health` → `{ status: "OK", timestamp: "..." }`
- ✅ **AI Service**: `GET /health-ai` → `{ status: "AI OK", timestamp: "..." }`
- ✅ **Frontend** consome e exibe ambos health checks
- ✅ **Auto-refresh** a cada 30 segundos
- ✅ **Status indicators** visuais em tempo real

### 🗄️ CRUD Estruturado
- ✅ **Users CRUD** completo com pagination
- ✅ **DTOs validadas** com class-validator
- ✅ **Swagger documentation** automática
- ✅ **Error handling** padronizado
- ✅ **Multi-tenant** ready com `tenantId`

### 🤖 IA Integration
- ✅ **Chat streaming** simulado via SSE
- ✅ **Embeddings storage** com pgvector
- ✅ **Similarity search** implementado
- ✅ **LangChain ready** para LLMs reais
- ✅ **Async processing** otimizado

### 📈 System Metrics
- ✅ **Real-time stats** (usuários, requests/min, IA processes)
- ✅ **Uptime monitoring** com formatação legível
- ✅ **Memory usage** tracking
- ✅ **Environment info** display

## 🛠️ Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # 🚀 Inicia todos os serviços (Turborepo)
npm run build        # 📦 Build otimizado de todos os apps
npm run lint         # 🧹 ESLint em todo o monorepo
npm run type-check   # 🔍 Verificação TypeScript
npm run clean        # 🧽 Limpa builds anteriores

# Comandos individuais
cd apps/web && npm run dev      # Frontend isolado
cd apps/backend && npm run dev  # Backend isolado  
cd apps/ai && python main.py    # AI service isolado
```

## 📚 Documentação da API

### Backend NestJS
- **Swagger UI**: http://localhost:3002/api/docs
- **Health Check**: `GET /health`
- **Users CRUD**: 
  - `GET /users` - Lista paginada
  - `POST /users` - Criar usuário
  - `GET /users/:id` - Buscar por ID
  - `PUT /users/:id` - Atualizar
  - `DELETE /users/:id` - Remover

### AI FastAPI
- **Docs interativas**: http://localhost:8000/docs
- **Health Check**: `GET /health-ai`
- **Chat Stream**: `POST /chat/stream`
- **Embeddings**: `POST /embeddings`
- **Search**: `GET /embeddings/search`
- **Models Status**: `GET /models/status`

## 🗃️ Schema do Banco

```sql
-- Users table (multi-tenant ready)
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password TEXT NOT NULL,
  tenant_id TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Embeddings with pgvector
CREATE TABLE embeddings (
  id TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  vector vector(384), -- Sentence-transformers dimension
  metadata JSONB,
  tenant_id TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;
```

## 🎯 Arquitetura de Desenvolvimento

### Monorepo Benefits
- **🔄 Shared dependencies** - Zero duplicação
- **⚡ Build paralelo** com Turborepo
- **🔧 Type safety** entre apps via shared package
- **📦 Deploy independente** de cada serviço
- **🧪 Testing unificado** e CI/CD streamlined

### Design Patterns Implementados
- **📦 Dependency Injection** (NestJS)
- **🏪 Repository Pattern** (Prisma + SQLAlchemy)
- **🎭 DTO Pattern** para validação
- **🔄 Observer Pattern** (Zustand stores)
- **📡 API Gateway Pattern** (Next.js rewrites)

## 🚀 Deploy Production

### Frontend (Vercel)
```bash
cd apps/web
vercel --prod
```

### Backend (Railway/Render)
```bash
cd apps/backend
npm run build
# Deploy para Railway PostgreSQL + NestJS
```

### AI Service (Google Cloud Run)
```bash
cd apps/ai  
docker build -t onemage-ai .
gcloud run deploy --image onemage-ai --port 8000
```

## 📈 Roadmap Futuro

### 🔐 Autenticação
- [ ] JWT authentication
- [ ] Role-based access control (RBAC)
- [ ] Multi-tenant user management
- [ ] OAuth integrations

### 🤖 IA Avançada
- [ ] Integração OpenAI/Anthropic  
- [ ] RAG (Retrieval Augmented Generation)
- [ ] Vector database otimizada
- [ ] Real-time chat WebSocket

### 📊 Analytics & Monitoring
- [ ] Metrics dashboard (Grafana)
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring
- [ ] Usage analytics

### ⚡ Performance
- [ ] Redis caching layer
- [ ] CDN setup
- [ ] Database indexing otimizado
- [ ] API rate limiting

## 🤝 Estrutura de Contribuição

```bash
# Feature branches
git checkout -b feature/nova-funcionalidade

# Conventional commits
git commit -m "feat: adicionar chat em tempo real"
git commit -m "fix: corrigir validação de email"
git commit -m "docs: atualizar README com deploy"
```

## 📄 License & Info

**OneMage SaaS Platform** - Monorepo híbrido moderno
- ⚖️ MIT License
- 🏗️ Built with Turborepo
- 🎨 Designed for production
- 💙 Made with love for developers

---

**💡 Ready para produção em minutos, não horas.**

```bash
npm run dev  # 🚀 E começar a desenvolver!
```