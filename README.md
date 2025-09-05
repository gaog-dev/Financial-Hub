# 🚀 Financial Hub - Plataforma Financeira Completa

Bem-vindo ao Financial Hub, uma plataforma completa que combina rastreamento de encomendas, conversor de moedas com histórico, e notificador de preços dinâmicos para bolsa de valores e criptomoedas.

## ✨ Funcionalidades

### 📦 Rastreamento de Encomendas
- Sistema completo de rastreamento com API RESTful
- Interface moderna e responsiva
- Histórico detalhado de eventos
- Suporte para múltiplas transportadoras
- Status em tempo real

### 💱 Conversor de Moedas
- Conversão entre múltiplas moedas
- Taxas de câmbio atualizadas
- Histórico de conversões realizadas
- Interface intuitiva com cálculos instantâneos
- Suporte para BRL, USD, EUR, GBP, JPY, ARS, CNY

### 📈 Mercados Financeiros
- **Bolsa de Valores**: Ações principais do mercado brasileiro
  - PETR4 (Petrobras)
  - VALE3 (Vale)
  - ITUB4 (Itaú Unibanco)
  - BBDC4 (Bradesco)
  - ABEV3 (Ambev)
  - WEGE3 (WEG)

### ₿ Criptomoedas
- **Principais Criptomoedas**: Preços em tempo real
  - BTC (Bitcoin)
  - ETH (Ethereum)
  - BNB (Binance Coin)
  - SOL (Solana)
  - XRP (Ripple)
  - ADA (Cardano)
- Dados de mercado: preço, variação, market cap, volume 24h

### 🔔 Notificador de Preços
- Sistema de alertas para mudanças significativas
- Monitoramento em tempo real
- Dashboard com estatísticas
- Configuração personalizada de limites

## 🎨 Tecnologias Utilizadas

### Frontend
- **Next.js 15** com App Router
- **TypeScript** para tipagem segura
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes UI
- **Lucide React** para ícones

### Backend
- **API RESTful** com Next.js API Routes
- **Prisma ORM** com SQLite
- **TypeScript** no servidor

### Design
- **Tema Escuro Moderno**: Gradiente slate-900 via blue-900
- **Interface Responsiva**: Mobile-first design
- **Animações Suaves**: Transições e efeitos hover
- **Cards Glass**: Background semi-transparente com backdrop-blur

## 🚀 Como Testar

### Pré-requisitos
- Node.js instalado
- npm ou yarn

### Instalação e Execução
```bash
# Instalar dependências
npm install

# Configurar banco de dados
npm run db:push

# Iniciar servidor de desenvolvimento
npm run dev

# Construir para produção
npm run build

# Iniciar servidor de produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) para ver a aplicação.

## 🧪 Testando as Funcionalidades

### Rastreamento de Encomendas
Use os seguintes códigos de teste:
- `BR123456789BR` (Em Trânsito)
- `BR987654321BR` (Saiu para Entrega)
- `BR456789123BR` (Entregue)
- `BR789123456BR` (Atrasado)

### Conversor de Moedas
1. Selecione as moedas de origem e destino
2. Digite o valor a ser convertido
3. Clique em "Converter"
4. Veja o resultado e o histórico de conversões

### Mercados Financeiros
- Navegue pela aba "Mercados"
- Visualize os preços das ações e criptomoedas
- Observe as variações e volumes de negociação

## 📁 Estrutura do Projeto

```
src/
├── app/                          # Next.js App Router
│   ├── api/                     # API Routes
│   │   ├── packages/            # API de rastreamento
│   │   └── health/              # Health check
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Página principal
├── components/                   # Componentes React
│   └── ui/                      # Componentes shadcn/ui
├── hooks/                       # Custom hooks
└── lib/                         # Utilitários
    ├── db.ts                    # Configuração do banco
    └── seed.ts                  # Dados de exemplo
```

## 🎯 Features Técnicas

### Performance
- **SSR (Server-Side Rendering)**: Melhor performance e SEO
- **Static Generation**: Páginas estáticas quando possível
- **Code Splitting**: Carregamento otimizado de código
- **Image Optimization**: Otimização automática de imagens

### Segurança
- **Type Safety**: TypeScript em todo o projeto
- **Input Validation**: Validação de dados no frontend e backend
- **API Protection**: Rotas protegidas e validação de parâmetros

### UX/UI
- **Responsive Design**: Adaptação para todos os dispositivos
- **Dark Mode**: Tema escuro moderno para reduzir fadiga visual
- **Loading States**: Feedback visual durante operações assíncronas
- **Error Handling**: Tratamento elegante de erros

## 🔄 Atualizações Futuras

- [ ] Integração com APIs de câmbio em tempo real
- [ ] Sistema de notificações push
- [ ] Gráficos e análises avançadas
- [ ] Autenticação de usuários
- [ ] Salvar preferências e histórico no banco
- [ ] Exportação de dados e relatórios

## 📞 Suporte

Para dúvidas ou sugestões, utilize a aba de contato na aplicação ou abra uma issue no repositório.

---

**Desenvolvido com ❤️ pela Financial Hub Team**

*Seu hub financeiro tudo em um só lugar*
