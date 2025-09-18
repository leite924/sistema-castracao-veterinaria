# Sistema de Gestão de Castração Veterinária

## 📋 Descrição

Sistema completo para gestão de clínicas veterinárias especializadas em castração, desenvolvido com React, TypeScript e Vite. O sistema oferece funcionalidades abrangentes para gerenciar agendamentos, animais, proprietários, consultas e análises.

## ✨ Funcionalidades

### 🏠 Dashboard
- Visão geral dos agendamentos do dia
- Estatísticas de castração realizadas
- Gráficos de desempenho
- Alertas e notificações importantes

### 📅 Agendamentos
- Criação e edição de agendamentos
- Visualização em lista e calendário
- Filtros por status, data e proprietário
- Gerenciamento de status (agendado, confirmado, realizado, cancelado)
- Interface responsiva para desktop e mobile

### 🐕 Animais
- Cadastro completo de animais
- Histórico médico
- Informações de castração
- Fotos e documentos

### 👥 Proprietários
- Gestão de dados dos proprietários
- Histórico de animais
- Informações de contato

### 🩺 Consultas
- Registro de consultas
- Acompanhamento pós-operatório
- Prescrições e orientações

### 📊 Analytics
- Relatórios de desempenho
- Análises de tendências
- Métricas de satisfação
- Dashboards interativos

### ⚙️ Configurações
- Personalização do sistema
- Gerenciamento de usuários
- Configurações de notificações
- Tema claro/escuro

## 🚀 Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React (ícones)
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Notifications**: Sonner
- **Date Handling**: Date-fns
- **Charts**: Recharts

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos para instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/sistema-castracao.git
cd sistema-castracao
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
```

4. Acesse o sistema em: `http://localhost:5173`

## 🛠️ Scripts Disponíveis

- `npm run dev` - Executa o projeto em modo de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter ESLint

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes de interface
│   ├── layout/         # Componentes de layout
│   ├── dashboard/      # Componentes do dashboard
│   ├── calendar/       # Componentes do calendário
│   └── analytics/      # Componentes de análise
├── pages/              # Páginas da aplicação
├── hooks/              # Custom hooks
├── contexts/           # Contextos React
├── store/              # Gerenciamento de estado
├── types/              # Definições TypeScript
├── data/               # Dados mockados
├── services/           # Serviços e APIs
├── lib/                # Utilitários
└── router/             # Configuração de rotas
```

## 🎨 Design System

O sistema utiliza um design system consistente com:
- Paleta de cores profissional
- Tipografia clara e legível
- Componentes reutilizáveis
- Responsividade mobile-first
- Tema claro e escuro

## 📱 Responsividade

O sistema é totalmente responsivo e otimizado para:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔧 Configuração de Desenvolvimento

### ESLint
O projeto utiliza ESLint com configurações TypeScript para manter a qualidade do código.

### Tailwind CSS
Framework CSS utilitário para estilização rápida e consistente.

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

Para dúvidas ou sugestões, entre em contato:
- Email: contato@sistema-castracao.com
- GitHub: [seu-usuario](https://github.com/seu-usuario)

## 🙏 Agradecimentos

- Equipe de desenvolvimento
- Veterinários consultores
- Comunidade open source

---

**Desenvolvido com ❤️ para facilitar o trabalho de profissionais veterinários**
