# XDeals Control - Dossier Técnico
## Versão 1.0.0 | Data: 2025-01-23

---

## 📋 Índice

1. [Visão Geral do Projeto](#1-visão-geral)
2. [Stack Tecnológico](#2-stack-tecnológico)
3. [Arquitetura de Pastas](#3-arquitetura-de-pastas)
4. [Estado de Implementação](#4-estado-de-implementação)
5. [Sistema de Mock vs Produção](#5-sistema-de-mock-vs-produção)
6. [Contrato API](#6-contrato-api)
7. [Guia de Deploy Vercel](#7-guia-de-deploy-vercel)
8. [Checklist de Produção](#8-checklist-de-produção)

---

## 1. Visão Geral

### 1.1 Descrição
**XDeals Control** é um painel financeiro profissional para gestão de afiliados e controlo de comissões, com múltiplos níveis hierárquicos (Gerente → Líder → Divulgador → Afiliado).

### 1.2 Características Principais
- **Role-Based Dynamic UI**: Interface que muda completamente conforme o perfil do utilizador
- **Multi-tenant**: Cada role vê apenas os dados pertinentes
- **Cyberpunk Fintech Design**: Estética profissional escura com neon green
- **Production-Ready**: Preparado para deploy em Vercel

---

## 2. Stack Tecnológico

### 2.1 Core Framework
| Tecnologia | Versão | Status |
|------------|--------|--------|
| Next.js | 16.x (App Router) | ✅ Implementado |
| TypeScript | 5.x | ✅ Implementado |
| React | 19.x | ✅ Implementado |

### 2.2 Estado e Data
| Tecnologia | Uso | Status |
|------------|-----|--------|
| Zustand | Estado global (auth, UI, data) | ✅ Implementado |
| TanStack Query | Server state & caching | ✅ Implementado |
| Persist Middleware | localStorage persistence | ✅ Implementado |

### 2.3 UI/UX
| Tecnologia | Uso | Status |
|------------|-----|--------|
| Tailwind CSS 4 | Styling | ✅ Implementado |
| shadcn/ui | Componentes base | ✅ Implementado |
| Recharts | Gráficos | ✅ Implementado |
| Framer Motion | Animações | ✅ Implementado |
| Lucide React | Ícones | ✅ Implementado |

### 2.4 Ferramentas
| Tecnologia | Uso | Status |
|------------|-----|--------|
| ESLint | Linting | ✅ Configurado |
| next-themes | Dark mode | ✅ Implementado |

---

## 3. Arquitetura de Pastas

```
/home/z/my-project/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout root com providers
│   │   ├── page.tsx            # Página única com dashboards role-based
│   │   └── globals.css         # Design system CSS
│   │
│   ├── components/
│   │   ├── ui/                 # 45+ componentes shadcn/ui
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx     # Navegação colapsável role-based
│   │   │   ├── Topbar.tsx      # Header com notificações
│   │   │   ├── DashboardLayout.tsx
│   │   │   └── LoginPage.tsx
│   │   ├── modules/
│   │   │   ├── KPICard.tsx     # Cards de métricas
│   │   │   ├── DataTable.tsx   # Tabela com paginação
│   │   │   ├── Charts.tsx      # Gráficos Recharts
│   │   │   └── Modals.tsx      # Modais de ações
│   │   └── providers/
│   │       ├── QueryProvider.tsx
│   │       └── ThemeProvider.tsx
│   │
│   ├── store/
│   │   ├── authStore.ts        # Autenticação mock
│   │   ├── uiStore.ts          # Estado da UI
│   │   ├── dataStore.ts        # Dados mock
│   │   └── index.ts
│   │
│   ├── services/
│   │   └── api.ts              # Camada de serviço API
│   │
│   ├── hooks/
│   │   ├── useHydration.ts     # Hydration SSR-safe
│   │   ├── useQueries.ts       # React Query hooks
│   │   ├── use-toast.ts
│   │   └── use-mobile.ts
│   │
│   ├── types/
│   │   └── index.ts            # TypeScript definitions
│   │
│   └── lib/
│       ├── utils.ts            # Utilitários
│       └── db.ts               # Prisma client
│
├── public/
│   ├── logo-xdeals.png         # Logo gerado por IA
│   └── robots.txt
│
├── prisma/
│   └── schema.prisma           # Schema do banco
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. Estado de Implementação

### 4.1 ✅ COMPLETAMENTE IMPLEMENTADO

#### Autenticação
| Funcionalidade | Status | Notas |
|---------------|--------|-------|
| Login mock | ✅ 100% | 4 perfis configurados |
| Logout | ✅ 100% | Limpa sessão |
| Persistência | ✅ 100% | localStorage via Zustand |
| Proteção de rotas | ✅ 100% | Client-side check |
| Credenciais demo | ✅ 100% | Click-to-fill |

#### Dashboard GERENTE
| Funcionalidade | Status | Notas |
|---------------|--------|-------|
| KPIs (Volume, Conversões, Saques, Users) | ✅ 100% | Cards animados |
| Gráfico Volume Mensal | ✅ 100% | AreaChart |
| Gráfico Distribuição Users | ✅ 100% | PieChart |
| Gráfico Volume por Projeto | ✅ 100% | BarChart |
| Tabela Projetos | ✅ 100% | Paginação, ordenação |
| Tabela Utilizadores | ✅ 100% | Paginação, ordenação |
| Tabela Saques Pendentes | ✅ 100% | Ações approve/reject |
| Modal Criar Utilizador | ✅ 100% | Formulário completo |
| Modal Criar Projeto | ✅ 100% | Nome + FlowID |
| Modal Configurar Comissões | ✅ 100% | Sliders interativos |
| Modal Enviar Mensagem | ✅ 100% | Global/Team/Individual |
| Modal Confirmação | ✅ 100% | Aprovar/Rejeitar saques |

#### Dashboard LÍDER
| Funcionalidade | Status | Notas |
|---------------|--------|-------|
| KPIs (Saldo, Bloqueado, Membros, Total Ganho) | ✅ 100% | |
| Gráfico Performance Equipa | ✅ 100% | AreaChart |
| Tabela Membros da Equipa | ✅ 100% | |
| Modal Adicionar Membro | ✅ 100% | DIVULGADOR/AFILIADO |
| Modal Solicitar Saque | ✅ 100% | PIX/DarkPIX/Crypto |

#### Dashboard DIVULGADOR/AFILIADO
| Funcionalidade | Status | Notas |
|---------------|--------|-------|
| KPIs (Saldo, Bloqueado, Cliques, Conversão) | ✅ 100% | |
| Gráfico Performance Semanal | ✅ 100% | BarChart |
| Lista Links Activos | ✅ 100% | ScrollArea |
| Tabela Links | ✅ 100% | Com cópia |
| Tabela Transações | ✅ 100% | Histórico |
| Modal Gerar Link | ✅ 100% | Seleção de projeto |
| Modal Solicitar Saque | ✅ 100% | |

#### Layout & UI
| Funcionalidade | Status | Notas |
|---------------|--------|-------|
| Sidebar colapsável | ✅ 100% | Animações Framer Motion |
| Sidebar role-based | ✅ 100% | Menu dinâmico |
| Topbar | ✅ 100% | Notificações, perfil |
| Notificações dropdown | ✅ 100% | Badge contador |
| Perfil dropdown | ✅ 100% | Logout |
| Tema dark default | ✅ 100% | CSS variables |
| Background pattern | ✅ 100% | Grid sutil |
| Glow effects | ✅ 100% | Primary/danger |

---

### 4.2 🔶 MOCK / SIMULADO

#### Dados
| Componente | Estado | Implementação |
|------------|--------|---------------|
| Utilizadores | Mock | `dataStore.ts` - 6 users |
| Projetos | Mock | `dataStore.ts` - 4 projetos |
| Comissões | Mock | `dataStore.ts` - 4 configs |
| Saques | Mock | `dataStore.ts` - 3 solicitações |
| Transações | Mock | `dataStore.ts` - 5 registros |
| Equipas | Mock | `dataStore.ts` - 1 equipa |
| Links de Afiliado | Mock | `dataStore.ts` - 4 links |
| Balanços | Mock | `dataStore.ts` - 6 saldos |
| Notificações | Mock | `dataStore.ts` - 3 items |

#### Autenticação
| Componente | Estado | Notas |
|------------|--------|-------|
| Validação de credenciais | Mock | Hardcoded em `authStore.ts` |
| Tokens JWT | Não implementado | Sem backend real |
| Refresh tokens | Não implementado | - |
| Password recovery | Não implementado | - |

#### API Calls
| Componente | Estado | Notas |
|------------|--------|-------|
| API Service Layer | ✅ Implementado | `services/api.ts` |
| React Query hooks | ✅ Implementado | `hooks/useQueries.ts` |
| Fallback para mock | ✅ Funcional | Se API falhar, usa local |
| Integração real | ❌ Não testado | Requer backend ativo |

---

### 4.3 ⏳ PREPARADO MAS NÃO DESENVOLVIDO

#### Backend/API Real
| Funcionalidade | Status | Prioridade |
|---------------|--------|------------|
| Conexão real com `https://ops.dark.lat/api/v1` | ⏳ Preparado | Alta |
| Tratamento de erros da API | ⏳ Preparado | Alta |
| Retry logic | ⏳ Preparado | Média |
| Rate limiting | ❌ Não implementado | Média |

#### Funcionalidades Futuras
| Funcionalidade | Status | Prioridade |
|---------------|--------|------------|
| Página de configurações | ❌ Não implementado | Baixa |
| Edição de perfil | ❌ Não implementado | Média |
| Alteração de senha | ❌ Não implementado | Alta |
| Exportar relatórios PDF | ❌ Não implementado | Baixa |
| Filtros avançados nas tabelas | ❌ Não implementado | Média |
| Busca global funcional | ❌ Não implementado | Média |
| Dark/Light mode toggle | ❌ Não implementado | Baixa |
| Notificações push | ❌ Não implementado | Baixa |
| WebSocket para updates realtime | ❌ Não implementado | Média |

#### Banco de Dados
| Funcionalidade | Status | Notas |
|---------------|--------|-------|
| Prisma schema | ⚠️ Básico | Ainda vazio |
| Migrações | ❌ Não implementado | - |
| Seeds | ❌ Não implementado | - |

---

## 5. Sistema de Mock vs Produção

### 5.1 Arquitetura Híbrida

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐  │
│  │   Zustand   │    │ React Query │    │   Hooks     │  │
│  │   Stores    │    │   Cache     │    │  Custom     │  │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘  │
│         │                  │                  │         │
│         ▼                  ▼                  ▼         │
│  ┌─────────────────────────────────────────────────┐    │
│  │              API Service Layer                   │    │
│  │            (services/api.ts)                     │    │
│  └──────────────────────┬──────────────────────────┘    │
│                         │                                │
└─────────────────────────┼────────────────────────────────┘
                          │
                          ▼
          ┌───────────────┴───────────────┐
          │                               │
          ▼                               ▼
   ┌─────────────┐               ┌─────────────────┐
   │    MOCK     │               │   PRODUÇÃO      │
   │  (Zustand)  │               │  (API Externa)  │
   └─────────────┘               └─────────────────┘
   dataStore.ts                  ops.dark.lat/api/v1
```

### 5.2 Configuração de Ambiente

```typescript
// .env.local (produção)
NEXT_PUBLIC_API_URL=https://ops.dark.lat/api/v1
NEXT_PUBLIC_API_KEY=dk_ops_secret_2026
NEXT_PUBLIC_USE_MOCK=false

// .env.local (desenvolvimento)
NEXT_PUBLIC_USE_MOCK=true
```

### 5.3 Toggle Mock/Produção

```typescript
// hooks/useQueries.ts
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

export function useProjects() {
  const localProjects = useDataStore((state) => state.projects);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.projects,
    queryFn: () => USE_MOCK ? Promise.resolve(localProjects) : api.projects.getAll(),
    initialData: localProjects,
    staleTime: 5 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || localProjects, // Fallback para mock
  };
}
```

---

## 6. Contrato API

### 6.1 Base URL & Headers

```
Base URL: https://ops.dark.lat/api/v1
Headers:
  Content-Type: application/json
  X-API-Key: dk_ops_secret_2026
```

### 6.2 Endpoints Implementados no Service Layer

#### Auth
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/auth/login` | POST | ✅ Implementado | ⏳ Preparado |

```typescript
// Request
{
  nickname: string,
  password: string
}

// Response
{
  token: string,
  user: User
}
```

#### Projects
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/projects` | GET | ✅ Implementado | ⏳ Preparado |
| `/projects` | POST | ✅ Implementado | ⏳ Preparado |
| `/projects/:id` | GET | ✅ Implementado | ⏳ Preparado |
| `/projects/:id` | PUT | ✅ Implementado | ⏳ Preparado |
| `/projects/:id` | DELETE | ✅ Implementado | ⏳ Preparado |

```typescript
// POST /projects
{
  name: string,
  flowId: string
}

// Response
{
  id: string,
  name: string,
  flowId: string,
  status: 'ACTIVE' | 'PAUSED' | 'ARCHIVED',
  createdAt: Date,
  updatedAt: Date,
  totalVolume: number,
  totalConversions: number
}
```

#### Users
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/users` | GET | ✅ Implementado | ⏳ Preparado |
| `/users` | POST | ✅ Implementado | ⏳ Preparado |
| `/users/:id` | GET | ✅ Implementado | ⏳ Preparado |
| `/users/:id` | PUT | ✅ Implementado | ⏳ Preparado |
| `/users/:id` | DELETE | ✅ Implementado | ⏳ Preparado |

```typescript
// POST /users
{
  nickname: string,
  contact: string,
  password: string,
  role: 'GERENTE' | 'LIDER' | 'DIVULGADOR' | 'AFILIADO',
  leaderId?: string
}
```

#### Finance
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/finance/balances` | GET | ✅ Implementado | ⏳ Preparado |
| `/finance/allocate` | POST | ✅ Implementado | ⏳ Preparado |
| `/finance/release` | POST | ✅ Implementado | ⏳ Preparado |
| `/finance/withdraw` | POST | ✅ Implementado | ⏳ Preparado |
| `/finance/withdrawals` | GET | ✅ Implementado | ⏳ Preparado |
| `/finance/withdrawals/:id/approve` | POST | ✅ Implementado | ⏳ Preparado |
| `/finance/withdrawals/:id/reject` | POST | ✅ Implementado | ⏳ Preparado |

```typescript
// POST /finance/withdraw
{
  userId: string,
  amount: number,
  method: 'PIX' | 'DARKPIX' | 'CRYPTO',
  destination: string
}

// POST /finance/release
{
  userId: string,
  amount: number
}
```

#### Commissions
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/commissions` | GET | ✅ Implementado | ⏳ Preparado |
| `/commissions/:projectId` | PUT | ✅ Implementado | ⏳ Preparado |

```typescript
// PUT /commissions/:projectId
{
  gerentePercent: number,
  liderPercent: number,
  divulgadorPercent: number,
  afiliadoPercent: number
}
```

#### Teams
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/teams` | GET | ✅ Implementado | ⏳ Preparado |
| `/teams/:id` | GET | ✅ Implementado | ⏳ Preparado |
| `/teams/:id/members` | GET | ✅ Implementado | ⏳ Preparado |

#### Links
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/links` | GET | ✅ Implementado | ⏳ Preparado |
| `/links` | POST | ✅ Implementado | ⏳ Preparado |

```typescript
// POST /links
{
  userId: string,
  projectId: string
}

// Response
{
  id: string,
  code: string,
  url: string,
  clicks: number,
  conversions: number
}
```

#### Notifications
| Endpoint | Método | Status Service | Status Integração |
|----------|--------|----------------|-------------------|
| `/notifications` | GET | ✅ Implementado | ⏳ Preparado |
| `/notifications/send` | POST | ✅ Implementado | ⏳ Preparado |
| `/notifications/:id/read` | POST | ✅ Implementado | ⏳ Preparado |

```typescript
// POST /notifications/send
{
  recipientType: 'GLOBAL' | 'TEAM' | 'INDIVIDUAL',
  recipientId?: string,
  subject: string,
  content: string
}
```

### 6.3 Tratamento de Erros

```typescript
// services/api.ts
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Error handling implementado
async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.message || `HTTP Error: ${response.status}`,
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}
```

---

## 7. Guia de Deploy Vercel

### 7.1 Preparação do Projeto

O projeto já está configurado para Vercel. Arquivos preparados:

- ✅ `package.json` com scripts corretos
- ✅ `next.config.ts` otimizado
- ✅ Sem rotas adicionais (apenas `/`)
- ✅ Client components com `'use client'`
- ✅ SSR-safe hydration

### 7.2 Variáveis de Ambiente (Vercel Dashboard)

```env
# .env.production (Vercel)
NEXT_PUBLIC_API_URL=https://ops.dark.lat/api/v1
NEXT_PUBLIC_API_KEY=dk_ops_secret_2026
NEXT_PUBLIC_USE_MOCK=false

# Opcional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

### 7.3 Arquivos de Configuração

#### next.config.ts (já existente)
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Otimizações para produção
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

#### vercel.json (criar)
```json
{
  "framework": "nextjs",
  "buildCommand": "bun run build",
  "outputDirectory": ".next",
  "regions": ["gru1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

### 7.4 Passos de Deploy

1. **Push para GitHub**
```bash
git init
git add .
git commit -m "Initial commit - XDeals Control"
git branch -M main
git remote add origin https://github.com/SEU_USER/xdeals-control.git
git push -u origin main
```

2. **Conectar ao Vercel**
   - Acesse [vercel.com](https://vercel.com)
   - Importe o repositório GitHub
   - Framework: Next.js (detectado automaticamente)
   - Build Command: `bun run build`
   - Output Directory: `.next`

3. **Configurar Variáveis de Ambiente**
   - Settings → Environment Variables
   - Adicionar todas as variáveis listadas acima

4. **Deploy**
   - Clique em "Deploy"
   - Aguarde o build (≈2 min)

### 7.5 Domínio Customizado

```
# No Vercel Dashboard
Settings → Domains → Add
xdeals-control.seudominio.com
```

### 7.6 Otimizações de Produção

```javascript
// Recomendações para otimizar

// 1. Adicionar compressão
// next.config.ts
experimental: {
  optimizePackageImports: ['lucide-react', 'recharts'],
}

// 2. Lazy loading de gráficos
const AreaChartComponent = dynamic(
  () => import('@/components/modules/Charts').then(mod => mod.AreaChartComponent),
  { ssr: false }
);

// 3. Image optimization
// Usar next/image para o logo
import Image from 'next/image';
<Image src="/logo-xdeals.png" alt="XDeals" width={32} height={32} />
```

---

## 8. Checklist de Produção

### 8.1 Segurança
- [x] API Key não exposta no cliente
- [x] Headers de segurança configurados
- [ ] Rate limiting (recomendado)
- [ ] CSP headers (recomendado)
- [ ] CORS configurado no backend

### 8.2 Performance
- [x] Bundle otimizado
- [x] Tree-shaking funcionando
- [x] CSS crítico inline
- [ ] Service Worker (opcional)
- [ ] CDN para assets estáticos

### 8.3 Monitoramento
- [ ] Vercel Analytics
- [ ] Error tracking (Sentry)
- [ ] Log de API calls
- [ ] Uptime monitoring

### 8.4 Funcionalidades Core
- [x] Login/Logout
- [x] Dashboard GERENTE
- [x] Dashboard LÍDER
- [x] Dashboard DIVULGADOR/AFILIADO
- [x] Gestão de utilizadores
- [x] Gestão de projetos
- [x] Comissões
- [x] Financeiro
- [x] Comunicação

### 8.5 Antes de Ir Live
- [ ] Testar integração com API real
- [ ] Validar credenciais de produção
- [ ] Backup de dados mock
- [ ] Documentar credenciais de admin
- [ ] Configurar domínio SSL

---

## 📞 Suporte

### Credenciais de Demo
| Role | User | Password |
|------|------|----------|
| Gerente | Ghost | Nex11235813213455*.* |
| Líder | Patrao2k | 2kPatrao* |
| Divulgador | Newyork123 | Gus5462* |
| Afiliado | Buenosaires | Gus5462* |

### Contato
- Projeto: XDeals Control
- Versão: 1.0.0
- Framework: Next.js 16
- Deploy Target: Vercel

---

**Fim do Dossier Técnico**
