# ECommerce Web

Interface web do projeto [ECommerce Microsserviços](https://github.com/alissonCandatem/ECommerce), construída com Next.js 16 e TypeScript.

---

## Sobre

Este repositório contém o frontend do sistema de e-commerce. O backend é composto por microsserviços em .NET 8 e está disponível em [alissonCandatem/ECommerce](https://github.com/alissonCandatem/ECommerce).

---

## Funcionalidades

- **Login e Registro** de usuários
- **Catálogo de Produtos** com adição ao carrinho
- **Cadastro de Produtos**
- **Carrinho de Compras** com finalização de pedido
- **Histórico de Pedidos**
- **Assistente IA** — consultas em linguagem natural sobre os dados do sistema

---

## Stack

- **Next.js 16** com App Router
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** — componentes de UI
- **Zustand** — gerenciamento de estado global
- **Axios** — chamadas HTTP
- **React Hook Form + Zod** — formulários e validação

---

## Pré-requisitos

- Node.js 18+
- Backend rodando ([instruções aqui](https://github.com/alissonCandatem/ECommerce))

---

## Como rodar

### 1. Clone o repositório
```bash
git clone https://github.com/alissonCandatem/ECommerce-Web.git
cd ECommerce-Web
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:
```env
NEXT_PUBLIC_API_URL=http://localhost:5100
```

### 4. Rode o projeto
```bash
npm run dev
```

Acesse `http://localhost:3000`.

---

## Estrutura
```
src/
├── app/                    # Páginas (Next.js App Router)
│   ├── login/
│   ├── registro/
│   └── dashboard/
│       ├── produtos/
│       ├── pedidos/
│       └── ia/
├── components/
│   ├── ui/                 # Componentes shadcn/ui
│   └── shared/             # Componentes reutilizáveis (Carrinho, etc)
├── hooks/                  # Hooks customizados
├── services/               # Chamadas para a API
├── store/                  # Estado global (Zustand)
├── types/                  # Interfaces TypeScript
└── lib/                    # Configurações (Axios, etc)
```

---

## Conexão com o Backend

Todas as requisições passam pelo API Gateway do backend na porta `5100`. O token JWT é armazenado em cookie e localStorage e enviado automaticamente em todas as requisições autenticadas.
