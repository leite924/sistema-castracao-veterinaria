# Sistema de Controle de Castração de Animais e Consultas

## 1. Visão Geral do Produto

Sistema web para gerenciamento completo de procedimentos de castração animal e consultas veterinárias com notificações automáticas via SMS.

O sistema resolve a necessidade de organizar e acompanhar procedimentos de castração, facilitar o agendamento de consultas e manter proprietários informados através de notificações automáticas, atendendo clínicas veterinárias, ONGs de proteção animal e programas municipais de controle populacional.

Objetivo: Digitalizar e otimizar o fluxo de trabalho veterinário, reduzindo faltas em consultas e melhorando o acompanhamento pós-operatório através de comunicação automatizada.

## 2. Funcionalidades Principais

### 2.1 Perfis de Usuário

| Perfil | Método de Cadastro | Permissões Principais |
|--------|-------------------|----------------------|
| Administrador | Cadastro direto no sistema | Gerenciar usuários, configurações globais, relatórios completos |
| Veterinário | Cadastro pelo administrador | Agendar procedimentos, registrar consultas, visualizar histórico médico |
| Recepcionista | Cadastro pelo administrador | Agendar consultas, cadastrar animais/proprietários, enviar SMS |

### 2.2 Módulos Funcionais

Nosso sistema de controle de castração consiste nas seguintes páginas principais:

1. **Página Inicial**: painel de controle, estatísticas do dia, próximos agendamentos.
2. **Cadastro de Animais**: formulário de registro, dados do proprietário, histórico médico.
3. **Agendamento**: calendário interativo, seleção de procedimentos, confirmação de horários.
4. **Consultas**: registro de atendimentos, prescrições, acompanhamento pós-operatório.
5. **Notificações SMS**: configuração de mensagens, envio automático, histórico de comunicações.
6. **Relatórios**: estatísticas de procedimentos, relatórios financeiros, indicadores de desempenho.
7. **Configurações**: dados da clínica, usuários do sistema, parâmetros de SMS.

### 2.3 Detalhes das Páginas

| Nome da Página | Nome do Módulo | Descrição da Funcionalidade |
|----------------|----------------|-----------------------------|
| Página Inicial | Painel de Controle | Exibir estatísticas diárias, próximos agendamentos, alertas importantes |
| Página Inicial | Navegação Rápida | Acesso direto às funcionalidades mais utilizadas |
| Cadastro de Animais | Formulário de Registro | Cadastrar dados do animal (espécie, raça, idade, peso, sexo) |
| Cadastro de Animais | Dados do Proprietário | Registrar informações de contato (nome, telefone, endereço, email) |
| Cadastro de Animais | Histórico Médico | Manter registro de vacinas, cirurgias anteriores, condições de saúde |
| Agendamento | Calendário Interativo | Visualizar disponibilidade, agendar procedimentos por data/hora |
| Agendamento | Seleção de Procedimentos | Escolher tipo de castração, definir veterinário responsável |
| Agendamento | Confirmação | Validar dados, calcular custos, confirmar agendamento |
| Consultas | Registro de Atendimento | Documentar consulta, exame físico, diagnóstico |
| Consultas | Prescrições | Registrar medicamentos, dosagens, instruções de cuidado |
| Consultas | Acompanhamento | Agendar retornos, monitorar recuperação pós-operatória |
| Notificações SMS | Configuração de Mensagens | Personalizar templates de SMS para diferentes situações |
| Notificações SMS | Envio Automático | Disparar lembretes 24h antes, confirmações, resultados |
| Notificações SMS | Histórico | Visualizar mensagens enviadas, status de entrega |
| Relatórios | Estatísticas | Gerar relatórios de procedimentos realizados por período |
| Relatórios | Financeiro | Controlar receitas, custos, inadimplência |
| Relatórios | Desempenho | Analisar taxa de comparecimento, satisfação, eficiência |
| Configurações | Dados da Clínica | Gerenciar informações institucionais, horários de funcionamento |
| Configurações | Usuários | Cadastrar/editar perfis de acesso, permissões |
| Configurações | Parâmetros SMS | Configurar provedor, templates, horários de envio |

## 3. Processo Principal

**Fluxo do Proprietário:**
1. Proprietário entra em contato para agendar castração
2. Recepcionista cadastra animal e proprietário no sistema
3. Agendamento é realizado com data/hora disponível
4. Sistema envia SMS de confirmação automaticamente
5. 24h antes: SMS de lembrete é enviado
6. No dia: procedimento é realizado e registrado
7. Pós-operatório: SMS com instruções de cuidado
8. Retorno: agendamento automático e notificação

**Fluxo do Veterinário:**
1. Veterinário acessa agenda do dia
2. Revisa histórico médico do animal
3. Realiza procedimento e registra detalhes
4. Prescreve medicamentos e cuidados
5. Agenda retorno se necessário
6. Sistema notifica proprietário automaticamente

```mermaid
graph TD
  A[Página Inicial] --> B[Cadastro de Animais]
  A --> C[Agendamento]
  A --> D[Consultas]
  B --> C
  C --> E[Notificações SMS]
  D --> E
  A --> F[Relatórios]
  A --> G[Configurações]
  E --> H[Histórico SMS]
```

## 4. Design da Interface do Usuário

### 4.1 Estilo de Design

- **Cores Primárias:** Azul (#2563EB) para elementos principais, Verde (#059669) para ações positivas
- **Cores Secundárias:** Cinza (#6B7280) para textos, Branco (#FFFFFF) para fundos
- **Estilo de Botões:** Arredondados com sombra sutil, hover com mudança de cor
- **Fonte:** Inter ou Roboto, tamanhos 14px (corpo), 18px (títulos), 24px (cabeçalhos)
- **Layout:** Design baseado em cards, navegação superior fixa, sidebar retrátil
- **Ícones:** Feather Icons ou Heroicons para consistência visual

### 4.2 Visão Geral do Design das Páginas

| Nome da Página | Nome do Módulo | Elementos da UI |
|----------------|----------------|----------------|
| Página Inicial | Painel de Controle | Cards com estatísticas coloridos, gráficos de linha para tendências, lista de próximos agendamentos |
| Cadastro de Animais | Formulário | Layout em duas colunas, campos com validação visual, upload de foto do animal |
| Agendamento | Calendário | Vista mensal/semanal, slots coloridos por status, modal para detalhes |
| Consultas | Registro | Formulário estruturado, área de texto expandível, botões de ação destacados |
| Notificações SMS | Dashboard | Lista de mensagens com status, botões de ação rápida, preview de templates |
| Relatórios | Visualização | Gráficos interativos, filtros laterais, botões de exportação |

### 4.3 Responsividade

Sistema desktop-first com adaptação completa para tablets e smartphones. Otimização para toque em dispositivos móveis com botões maiores e navegação simplificada.