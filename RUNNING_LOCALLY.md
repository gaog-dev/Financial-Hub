# 🚀 Guia Completo para Executar o Financial Hub Localmente

Este guia passo a passo irá ajudar você a configurar e executar o projeto Financial Hub em sua máquina local.

## 📋 Pré-requisitos

Antes de começar, certifique-se de que você tem as seguintes ferramentas instaladas:

### Obrigatório
- **Node.js** (versão 18.0 ou superior)
  - [Download Node.js](https://nodejs.org/)
  - Verifique a instalação: `node --version`
- **npm** (geralmente vem com o Node.js)
  - Verifique a instalação: `npm --version`

### Recomendado
- **Git** para controle de versão
  - [Download Git](https://git-scm.com/)
  - Verifique a instalação: `git --version`
- **VS Code** ou outro editor de código
  - [Download VS Code](https://code.visualstudio.com/)

## 🛠️ Passo a Passo para Configuração

### 1. Clonar o Repositório

Se você ainda não tem o código, clone o repositório:

```bash
# Clone o repositório
git clone <URL_DO_REPOSITORIO>

# Entre no diretório do projeto
cd financial-hub
```

### 2. Instalar Dependências

Instale todas as dependências do projeto:

```bash
# Instalar dependências do Node.js
npm install
```

Este comando irá ler o arquivo `package.json` e instalar todas as dependências necessárias.

### 3. Configurar o Banco de Dados

O projeto usa Prisma ORM com SQLite. Siga estes passos para configurar o banco de dados:

```bash
# Gerar o cliente Prisma
npm run db:generate

# Push do schema para o banco de dados
npm run db:push
```

Isso irá:
- Criar o arquivo `prisma/schema.prisma` se não existir
- Gerar o cliente Prisma
- Criar o banco de dados SQLite
- Criar as tabelas necessárias

### 4. Popular o Banco de Dados com Dados de Exemplo

O projeto inclui um script para popular o banco com dados de exemplo:

```bash
# Executar o script de seed
npx tsx src/lib/seed.ts
```

Este script irá criar:
- 4 encomendas de exemplo com diferentes status
- Eventos de rastreamento para cada encomenda
- Dados para testar o sistema

### 5. Iniciar o Servidor de Desenvolvimento

Agora você está pronto para iniciar o servidor:

```bash
# Iniciar o servidor de desenvolvimento
npm run dev
```

O servidor irá iniciar em:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3000/api/*
- **Socket.IO**: ws://localhost:3000/api/socketio

## 🧪 Testando as Funcionalidades

### 1. Rastreamento de Encomendas

Use os seguintes códigos de rastreamento para testar:

| Código | Status | Descrição |
|--------|--------|-----------|
| `BR123456789BR` | Em Trânsito | Encomenda a caminho do destino |
| `BR987654321BR` | Saiu para Entrega | Pronta para entrega final |
| `BR456789123BR` | Entregue | Entrega concluída |
| `BR789123456BR` | Atrasado | Entrega com problemas |

**Como testar:**
1. Vá para a aba "Rastreamento"
2. Digite um dos códigos acima
3. Clique em "Rastrear"
4. Veja os detalhes e histórico da encomenda

### 2. Conversor de Moedas

**Como testar:**
1. Vá para a aba "Câmbio"
2. Digite um valor (ex: 100)
3. Selecione a moeda de origem (ex: BRL)
4. Selecione a moeda de destino (ex: USD)
5. Clique em "Converter"
6. Veja o resultado e o histórico de conversões

**Moedas disponíveis:**
- BRL (Real Brasileiro)
- USD (Dólar Americano)
- EUR (Euro)
- GBP (Libra Esterlina)
- JPY (Iene Japonês)
- ARS (Peso Argentino)
- CNY (Yuan Chinês)

### 3. Mercados Financeiros

**Bolsa de Valores:**
- PETR4 (Petrobras)
- VALE3 (Vale)
- ITUB4 (Itaú Unibanco)
- BBDC4 (Bradesco)
- ABEV3 (Ambev)
- WEGE3 (WEG)

**Criptomoedas:**
- BTC (Bitcoin)
- ETH (Ethereum)
- BNB (Binance Coin)
- SOL (Solana)
- XRP (Ripple)
- ADA (Cardano)

**Como testar:**
1. Vá para a aba "Mercados"
2. Veja os preços atualizados das ações
3. Observe as variações (positivas/negativas)
4. Veja os dados das criptomoedas

## 🔧 Estrutura do Projeto

```
financial-hub/
├── public/                    # Arquivos estáticos
│   ├── logo.svg              # Logo do Financial Hub
│   └── favicon.ico           # Ícone da aba
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── api/             # Rotas da API
│   │   │   ├── packages/    # API de rastreamento
│   │   │   │   ├── route.ts
│   │   │   │   ├── tracking/[trackingCode]/route.ts
│   │   │   │   └── [id]/events/route.ts
│   │   │   └── health/      # Health check
│   │   ├── layout.tsx       # Layout principal
│   │   └── page.tsx         # Página principal
│   ├── components/           # Componentes React
│   │   └── ui/              # Componentes shadcn/ui
│   ├── hooks/                # Custom hooks
│   ├── lib/                  # Utilitários
│   │   ├── db.ts            # Configuração do banco
│   │   └── seed.ts          # Dados de exemplo
│   └── app/                  # App principal
├── prisma/
│   └── schema.prisma        # Schema do banco de dados
├── package.json              # Dependências e scripts
├── tsconfig.json            # Configuração TypeScript
├── tailwind.config.ts       # Configuração Tailwind
└── RUNNING_LOCALLY.md       # Este arquivo
```

## 🛠️ Comandos Úteis

### Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Verificar logs do desenvolvimento
tail -f dev.log
```

### Banco de Dados
```bash
# Gerar cliente Prisma
npm run db:generate

# Atualizar schema do banco
npm run db:push

# Criar migrações
npm run db:migrate

# Resetar banco de dados
npm run db:reset
```

### Build e Produção
```bash
# Construir para produção
npm run build

# Iniciar servidor de produção
npm start

# Verificar logs de produção
tail -f server.log
```

### Qualidade de Código
```bash
# Verificar linting
npm run lint

# Corrigir problemas de linting automaticamente
npm run lint -- --fix
```

## 🔍 Solução de Problemas

### Problemas Comuns

#### 1. Erro: "Module not found"
```bash
# Soluções possíveis:
npm install        # Reinstalar dependências
npm cache clean --force
npm install
```

#### 2. Erro: "Database connection failed"
```bash
# Soluções possíveis:
npm run db:push   # Reconfigurar banco
npm run db:reset  # Resetar banco de dados
```

#### 3. Erro: "Port already in use"
```bash
# Encontrar processo na porta 3000
lsof -ti:3000

# Matar processo
kill -9 <PID>
```

#### 4. Erro: "Prisma schema not found"
```bash
# Gerar schema
npx prisma generate
```

#### 5. Erro: "TypeScript compilation failed"
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Verificação de Saúde

Para verificar se tudo está funcionando corretamente:

```bash
# Verificar health check da API
curl http://localhost:3000/api/health

# Verificar se o frontend está acessível
curl http://localhost:3000
```

## 🌐 Acessando a Aplicação

Após iniciar o servidor com `npm run dev`:

1. **Frontend**: Abra http://localhost:3000 no seu navegador
2. **API Endpoints**: 
   - Health check: http://localhost:3000/api/health
   - Listar encomendas: http://localhost:3000/api/packages
   - Buscar encomenda: http://localhost:3000/api/packages/tracking/BR123456789BR

## 📱 Recursos Disponíveis

### Aba de Rastreamento
- ✅ Busca por código de rastreamento
- ✅ Exibição de detalhes da encomenda
- ✅ Histórico de eventos
- ✅ Status visual com cores

### Aba de Câmbio
- ✅ Conversor de moedas em tempo real
- ✅ Suporte para 7 moedas diferentes
- ✅ Histórico de conversões
- ✅ Taxas de câmbio atualizadas

### Aba de Mercados
- ✅ Bolsa de valores (6 ações principais)
- ✅ Criptomoedas (6 principais)
- ✅ Indicadores de tendência
- ✅ Dados de mercado completos

## 🔄 Atualizações

Para manter seu projeto atualizado:

```bash
# Atualizar dependências
npm update

# Verificar dependências desatualizadas
npm outdated
```

## 📞 Suporte

Se você encontrar algum problema:

1. Verifique os logs de desenvolvimento: `tail -f dev.log`
2. Tente reiniciar o servidor: `npm run dev`
3. Limpe o cache: `npm cache clean --force && npm install`
4. Reset o banco de dados: `npm run db:reset`

## 🎉 Pronto!

Parabéns! Agora você tem o Financial Hub rodando localmente. Explore todas as funcionalidades e teste os diferentes recursos disponíveis.

---

**Dica:** Mantenha o servidor rodando com `npm run dev` durante o desenvolvimento para ver as alterações em tempo real.