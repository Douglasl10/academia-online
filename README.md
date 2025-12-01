# 🏋️ Academia Online - Plataforma de Gerenciamento de Academia

> Uma plataforma moderna e responsiva para academias, permitindo que clientes visualizem planos de treino, façam login, solicitem programas personalizados e acompanhem suas solicitações.

## Imagem
![Imagem da Landing Page](./public/Captura%20de%20tela%202025-12-01%20191027.png)

## 📋 Sumário

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Componentes Principais](#componentes-principais)
- [Configuração](#configuração)
- [Próximas Melhorias](#próximas-melhorias)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## 🎯 Visão Geral

**Academia Online** é uma plataforma web para academias que oferece:

- **Landing Page Atraente**: Apresenta os planos disponíveis com design moderno
- **Sistema de Autenticação**: Login e cadastro de membros
- **Área de Membros**: Painel privado para clientes cadastrados
- **Solicitação de Treinos**: Formulário interativo para solicitar programas personalizados
- **Histórico de Solicitações**: Acompanhamento de status dos treinos solicitados

### Design

O projeto foi desenvolvido com foco em **modernidade** e **usabilidade**, utilizando paleta de cores:
- **Preto** (#000000) - Elementos principais
- **Vermelho** (#EF4444) - Destaque e chamadas à ação
- **Branco** (#FFFFFF) - Fundo e contraste

---

## ✨ Funcionalidades

### 1. **Landing Page**
- Hero section com chamada à ação
- Exibição de 3 planos (Básico, Intermediário, Premium)
- Seção de diferenciais da academia
- Call-to-Action (CTA) para inscrição
- Footer com informações de contato

### 2. **Planos de Treino**
- **Plano Básico**: Acesso básico, 2 aulas/semana, atendimento email
- **Plano Intermediário**: Acesso completo, 5 aulas/semana, atendimento prioritário
- **Plano Premium**: VIP, aulas ilimitadas, atendimento 24/7, treino personalizado

### 3. **Autenticação de Membros**
- Login simples com email e senha
- Armazenamento local de sessão (localStorage)
- Acesso restrito à área de membros

### 4. **Painel do Membro (Dashboard)**
- Visualização de informações do usuário
- Formulário para solicitar treino personalizado
- Histórico de todas as solicitações
- Status de cada solicitação (Pendente, Em Preparação, Pronto)
- Logout seguro

### 5. **Solicitação de Treino**
- Formulário interativo com campos:
  - Nome completo
  - Email
  - Objetivo (Emagrecer, Ganhar Massa, Definição, Resistência)
  - Nível de Experiência (Iniciante, Intermediário, Avançado)
  - Observações adicionais
- Validação de campos
- Confirmação visual após envio

---

## 🛠️ Tecnologias

### Frontend
- **Next.js 16** - Framework React moderno com SSR
- **TypeScript** - JavaScript com tipagem estática
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Componentes UI de alta qualidade
- **React Hooks** - Gerenciamento de estado

### Ferramentas de Desenvolvimento
- **ESLint** - Linting de código
- **Prettier** - Formatação de código
- **Node.js** - Runtime JavaScript

### Dependências Principais
\`\`\`json
{
  "dependencies": {
    "next": "^16.0.3",
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "tailwindcss": "^4.0.0"
  },
  "devDependencies": {
    "typescript": "^5.7.2"
  }
}
\`\`\`

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18.17 ou superior)
  - Baixe em: https://nodejs.org/
  - Verifique com: `node --version`

- **npm** (geralmente vem com Node.js)
  - Verifique com: `npm --version`

- **VSCode** (recomendado)
  - Baixe em: https://code.visualstudio.com/

---

## 🚀 Instalação

### Passo 1: Clonar ou Baixar o Projeto

\`\`\`bash
# Clone o repositório (se estiver no GitHub)
git clone https://github.com/Douglasl10/academia-online.git
cd academia-online

# OU se tiver feito download do ZIP, extraia e abra a pasta
cd academia-online
\`\`\`

### Passo 2: Instalar Dependências

Abra o terminal na pasta do projeto e execute:

\`\`\`bash
npm install
\`\`\`

**O que acontece:** npm baixa todas as bibliotecas necessárias (Next.js, React, Tailwind, etc.) para a pasta `node_modules`.

Tempo estimado: 2-5 minutos

### Passo 3: Instalar Dependências Faltantes (se necessário)

Se receber erros sobre `class-variance-authority`, execute:

\`\`\`bash
npm install class-variance-authority @radix-ui/react-slot clsx tailwind-merge
\`\`\`

### Passo 4: Rodar o Servidor de Desenvolvimento

\`\`\`bash
npm run dev
\`\`\`

**Saída esperada:**
\`\`\`
> next dev

  ▲ Next.js 16.0.3
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
\`\`\`

### Passo 5: Acessar a Aplicação

Abra seu navegador e acesse:

\`\`\`
http://localhost:3000
\`\`\`

Se não abrir automaticamente, copie e cole a URL na barra de endereços do navegador.

---

## 📖 Como Usar

### Na Landing Page

1. **Visualizar Planos**: Role para baixo e veja os 3 planos disponíveis
2. **Conhecer Diferenciais**: Leia sobre os benefícios da academia
3. **Inscrever-se**: Clique em "Comece Agora" em qualquer plano

### Como Acessar a Área de Membros

1. Clique no botão **"Login"** no header
2. Você será redirecionado para a página de login
3. Use as credenciais:
   - **Email**: `teste@academia.com`
   - **Senha**: `senha123`
4. Clique em **"Entrar"**

### No Dashboard do Membro

1. **Ver Perfil**: Seus dados estão no topo do painel
2. **Solicitar Treino**: Preencha o formulário com:
   - Seu objetivo de treino
   - Seu nível de experiência
   - Observações especiais
3. **Acompanhar Solicitações**: Veja todas as suas solicitações na seção "Histórico"
4. **Logout**: Clique em "Sair" para desconectar

### Dados de Teste

Para testes, use:

\`\`\`
Email: teste@academia.com
Senha: senha123
\`\`\`

---

## 📁 Estrutura do Projeto

\`\`\`
academia-online/
│
├── app/                              # Rotas da aplicação
│   ├── page.tsx                      # Página inicial (Landing Page)
│   ├── layout.tsx                    # Layout principal
│   ├── globals.css                   # Estilos globais
│   ├── login/
│   │   └── page.tsx                  # Página de login
│   └── dashboard/
│       └── page.tsx                  # Painel do membro
│
├── components/                       # Componentes React
│   ├── header.tsx                    # Cabeçalho navegável
│   ├── hero-section.tsx              # Seção principal
│   ├── plans-section.tsx             # Seção de planos
│   ├── plan-card.tsx                 # Card de plano individual
│   ├── features.tsx                  # Diferenciais
│   ├── cta-section.tsx               # Chamada à ação
│   ├── footer.tsx                    # Rodapé
│   ├── theme-provider.tsx            # Provedor de tema
│   └── ui/                           # Componentes shadcn/ui
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── ... (outros componentes)
│
├── lib/                              # Utilitários
│   └── utils.ts                      # Funções helper
│
├── public/                           # Assets estáticos
│   └── ... (imagens, ícones)
│
├── package.json                      # Dependências do projeto
├── tsconfig.json                     # Configuração TypeScript
├── tailwind.config.ts                # Configuração Tailwind CSS
├── next.config.mjs                   # Configuração Next.js
└── README.md                         # Este arquivo
\`\`\`

---

## 🧩 Componentes Principais

### Header
Barra de navegação no topo com:
- Logo da academia
- Links de navegação
- Botão de Login

**Arquivo**: `components/header.tsx`

### Hero Section
Seção inicial com:
- Título e subtítulo atraentes
- Imagem de fundo
- Botão CTA

**Arquivo**: `components/hero-section.tsx`

### Plan Card
Componente que exibe cada plano com:
- Nome do plano
- Preço
- Benefícios listados
- Botão de ação

**Arquivo**: `components/plan-card.tsx`

### Features
Seção mostrando os diferenciais:
- Instrutores certificados
- Equipamentos modernos
- Comunidade ativa

**Arquivo**: `components/features.tsx`

### Dashboard
Painel do membro com:
- Informações do usuário
- Formulário de solicitação
- Histórico de solicitações

**Arquivo**: `app/dashboard/page.tsx`

---

## ⚙️ Configuração

### Variáveis de Ambiente

Atualmente, o projeto não requer variáveis de ambiente. Porém, se quiser adicionar (para futuras integrações):

1. Crie um arquivo `.env.local` na raiz do projeto:

\`\`\`bash
touch .env.local
\`\`\`

2. Adicione suas variáveis:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:3000
\`\`\`

### Customizar Cores

As cores estão definidas em `app/globals.css`:

\`\`\`css
:root {
  --foreground: 0 0% 3%;      /* Preto */
  --background: 0 0% 100%;    /* Branco */
  --primary: 239 68% 68%;     /* Vermelho */
}
\`\`\`

### Customizar Planos

Os planos estão em `components/plans-section.tsx`. Para adicionar novos planos, edite o array de planos.

---

## 🔄 Fluxo de Dados

\`\`\`
Landing Page
    ↓
    └─→ Ver Planos
         ↓
         └─→ Clique em "Inscreva-se"
              ↓
              └─→ Login Page
                   ↓
                   └─→ Dashboard
                        ↓
                        ├─→ Solicitar Treino
                        └─→ Ver Histórico
\`\`\`

---

## 🌟 Próximas Melhorias

### Curto Prazo
- [ ] Integração com banco de dados (Supabase/Neon)
- [ ] Persistência de dados de login
- [ ] Email de confirmação de solicitações
- [ ] Upload de foto do perfil

### Médio Prazo
- [ ] Sistema de pagamento (Stripe)
- [ ] Dashboard do professor para gerenciar solicitações
- [ ] Notificações em tempo real
- [ ] Agendamento de aulas

### Longo Prazo
- [ ] App mobile (React Native)
- [ ] Integração com wearables
- [ ] Relatórios de progresso
- [ ] Comunidade/Social feed

---

## 🛠️ Comandos Úteis

\`\`\`bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar servidor de produção
npm start

# Verificar erros com ESLint
npm run lint

# Formatar código com Prettier
npm run format
\`\`\`

---

## 📱 Responsividade

O projeto é totalmente responsivo e foi testado em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 480px)

Tailwind CSS cuida automaticamente da responsividade com prefixos como `md:`, `lg:`, etc.

---

## 🔒 Segurança

### Notas Importantes

- **Dados em Produção**: Atualmente, o login é simulado com localStorage. Para produção, integre com backend seguro.
- **HTTPS**: Sempre use HTTPS em produção.
- **Senhas**: Nunca armazene senhas em plain text no código.

### Melhorias Futuras de Segurança
- Usar JWT para autenticação
- Implementar CSRF protection
- Validação server-side de formulários
- Rate limiting para login

---

## 🚀 Deploy

### Deploy no Vercel (Recomendado)

1. Faça push do código para GitHub
2. Acesse https://vercel.com/
3. Clique em "New Project"
4. Selecione seu repositório GitHub
5. Clique em "Deploy"

### Deploy em Outros Servidores

\`\`\`bash
# Build para produção
npm run build

# O build estará em `.next/`
\`\`\`

---

## 📚 Aprendizado e Conceitos

### Conceitos Utilizados

1. **Server Components vs Client Components**
   - `app/page.tsx` usa Server Component
   - `components/plan-card.tsx` usa Client Component

2. **Routing**
   - Roteamento automático baseado em pastas
   - `app/login/page.tsx` → `/login`
   - `app/dashboard/page.tsx` → `/dashboard`

3. **Componentes Reutilizáveis**
   - `PlanCard` é importado em `PlansSection`
   - Componentes UI do shadcn/ui

4. **Styling com Tailwind**
   - Classes utility primeiro
   - Responsividade com prefixos (`md:`, `lg:`)
   - Variáveis CSS customizadas

5. **State Management**
   - `useState` para formulários
   - `localStorage` para persistência simples

---

## 🤝 Contribuindo

Quer ajudar a melhorar o projeto?

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## 📧 Suporte

Se tiver dúvidas ou encontrar problemas:

1. Abra uma issue no GitHub
2. Envie email para: suporte@academia-online.com
3. Consulte a documentação do Next.js: https://nextjs.org/docs

---

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

---

## 👨‍💻 Autor

Criado com ❤️ para academias modernas

**Versão**: 1.0.0  
**Última Atualização**: Dezembro 2024

---

## 🎓 Recursos de Aprendizado

### Documentação
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui Components](https://ui.shadcn.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

### Tutoriais Úteis
- Next.js App Router
- React Hooks (useState, useEffect)
- Tailwind CSS Utilities
- Component Architecture

---

**Obrigado por usar Academia Online! 🏋️**
