# 🚀 Unique Platform

Sistema completo de gestão para provedores de internet e telecomunicações.

## ✨ Features

### Frontend Web Dashboard
- **Design Moderno**: UI com glassmorphism, gradientes e animações suaves
- **Dark Mode**: Tema claro/escuro com persistência
- **Responsivo**: Funciona em desktop, tablet e mobile
- **Sidebar Inteligente**: Colapsável com tooltips
- **Componentes Reutilizáveis**: Cards, Buttons, Inputs, Badges, Avatars
- **Gráficos em Tempo Real**: Revenue charts com Recharts
- **Notificações**: Sistema de notificações em tempo real
- **Estado Global**: Zustand para gerenciamento de estado

### Microsserviços (15 serviços)
- **API Gateway** (3000): Roteamento e autenticação
- **Auth Service** (3001): Autenticação e autorização
- **Billing Service** (3002): Faturamento e cobranças
- **Network Service** (3003): Integração MikroTik, OLT, CGNAT, ACS
- **Geo Service** (3004): Mapas e geolocalização com PostGIS
- **Support Service** (3005): Ordem de serviço, agenda, SLA
- **Chat Service** (3006): Chat em tempo real com WebSockets
- **Inventory Service** (3007): Controle de estoque
- **Procurement Service** (3008): Compras e fornecedores
- **CRM Service** (3009): Gestão de leads e prospecções
- **Notification Service** (3010): Telegram, SMS, Email
- **Fleet Service** (3011): Gestão de frota e rastreador
- **Payroll Service** (3012): Folha de pagamento
- **MVNO Service** (3013): Telefonia móvel
- **Reporting Worker**: Geração de relatórios com BullMQ

## 🛠️ Tecnologias

### Frontend
- React 18 + TypeScript
- Vite (build tool ultrarrápido)
- TailwindCSS (estilização)
- Framer Motion (animações)
- Recharts (gráficos)
- Zustand (estado global)
- React Router (rotas)
- Lucide Icons (ícones)

### Backend
- Node.js + TypeScript
- Express/Fastify
- Prisma ORM
- PostgreSQL + PostGIS
- Redis (cache e filas)
- BullMQ (filas de jobs)
- WebSockets (Socket.io)

### Infraestrutura
- Docker + Docker Compose
- Kubernetes (k8s)
- Terraform (IaC)

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Subir banco de dados e Redis
docker-compose up -d postgres redis

# Rodar frontend em desenvolvimento
cd packages/frontend-web
npm run dev

# Rodar backend em desenvolvimento
cd apps/api-gateway
npm run dev
```

## 🎨 Estilo e Design

O sistema possui um design moderno com:

- **Glassmorphism**: Efeitos de vidro fosco em cards e painéis
- **Gradientes**: Cores vibrantes em botões e backgrounds
- **Animações Suaves**: Transições fluidas com Framer Motion
- **Sombras Dinâmicas**: Profundidade e hierarquia visual
- **Tipografia Moderna**: Inter e JetBrains Mono
- **Paleta de Cores**: 
  - Primary: Azul ciano (#0ea5e9)
  - Dark: Slate escuro (#0f172a)
  - Success: Verde (#22c55e)
  - Warning: Amarelo (#eab308)
  - Error: Vermelho (#ef4444)

## 📱 Funcionalidades do Dashboard

### Dashboard Principal
- Cards de estatísticas com ícones coloridos e trends
- Gráfico de receita em tempo real
- Status da rede com métricas (UP Time, Latência, Servidores, Sinal)
- Feed de atividade recente
- Painel de ações rápidas

### Sidebar
- Menu navegável com 12 seções principais
- Badges de notificação em tempo real
- Toggle de tema claro/escuro
- Perfil do usuário com avatar
- Colapsável com animações suaves

### Header
- Busca global em todo o sistema
- Notificações com dropdown
- Toggle de tema
- Avatar do usuário

## 🔐 Segurança

- Autenticação JWT
- Row Level Security (RLS) no PostgreSQL
- Rate limiting
- CORS configurado
- HTTPS em produção

## 📄 Licença

MIT

---

Desenvolvido com ❤️ pela Unique Team
