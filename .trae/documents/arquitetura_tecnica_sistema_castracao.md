# Arquitetura Técnica - Sistema de Controle de Castração de Animais

## 1. Design da Arquitetura

```mermaid
graph TD
  A[Navegador do Usuário] --> B[Aplicação React Frontend]
  B --> C[SDK Supabase]
  C --> D[Serviços Supabase]
  B --> E[API SMS Externa]
  
  subgraph "Camada Frontend"
    B
  end
  
  subgraph "Camada de Serviços"
    D
    E
  end
  
  subgraph "Serviços Externos"
    E
  end
```

## 2. Descrição das Tecnologias

- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite
- Backend: Supabase (PostgreSQL + Auth + Storage)
- SMS: Integração com Twilio ou similar
- Autenticação: Supabase Auth

## 3. Definições de Rotas

| Rota | Propósito |
|------|----------|
| / | Página inicial com dashboard e estatísticas principais |
| /login | Página de autenticação para acesso ao sistema |
| /animais | Listagem e cadastro de animais |
| /animais/novo | Formulário de cadastro de novo animal |
| /animais/:id | Detalhes e edição de animal específico |
| /agendamentos | Calendário de agendamentos e consultas |
| /agendamentos/novo | Formulário de novo agendamento |
| /consultas | Registro e histórico de consultas realizadas |
| /consultas/:id | Detalhes de consulta específica |
| /sms | Dashboard de notificações SMS |
| /relatorios | Página de relatórios e estatísticas |
| /configuracoes | Configurações do sistema e usuários |

## 4. Definições de API

### 4.1 APIs Principais

**Autenticação de usuários**
```
POST /auth/v1/token
```

Request:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|----------|
| email | string | true | Email do usuário |
| password | string | true | Senha do usuário |

Response:
| Nome do Parâmetro | Tipo | Descrição |
|-------------------|------|----------|
| access_token | string | Token de acesso JWT |
| user | object | Dados do usuário autenticado |

Exemplo:
```json
{
  "email": "veterinario@clinica.com",
  "password": "senha123"
}
```

**Cadastro de animais**
```
POST /rest/v1/animais
```

Request:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|----------|
| nome | string | true | Nome do animal |
| especie | string | true | Espécie (cão, gato, etc.) |
| raca | string | false | Raça do animal |
| idade | integer | true | Idade em meses |
| peso | decimal | true | Peso em kg |
| sexo | string | true | Sexo (M/F) |
| proprietario_id | uuid | true | ID do proprietário |

**Agendamento de procedimentos**
```
POST /rest/v1/agendamentos
```

Request:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|----------|
| animal_id | uuid | true | ID do animal |
| veterinario_id | uuid | true | ID do veterinário |
| data_agendamento | datetime | true | Data e hora do procedimento |
| tipo_procedimento | string | true | Tipo de castração |
| observacoes | text | false | Observações adicionais |

**Envio de SMS**
```
POST /api/sms/enviar
```

Request:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|----------|
| telefone | string | true | Número do telefone |
| mensagem | string | true | Conteúdo da mensagem |
| tipo | string | true | Tipo (lembrete, confirmacao, resultado) |

## 5. Diagrama da Arquitetura do Servidor

```mermaid
graph TD
  A[Cliente / Frontend] --> B[Camada de Autenticação]
  B --> C[Camada de Serviços]
  C --> D[Camada de Dados]
  D --> E[(Banco Supabase)]
  C --> F[Serviço SMS]
  
  subgraph Servidor
    B
    C
    D
  end
```

## 6. Modelo de Dados

### 6.1 Definição do Modelo de Dados

```mermaid
erDiagram
  USUARIOS ||--o{ AGENDAMENTOS : realiza
  PROPRIETARIOS ||--o{ ANIMAIS : possui
  ANIMAIS ||--o{ AGENDAMENTOS : participa
  AGENDAMENTOS ||--o{ CONSULTAS : gera
  AGENDAMENTOS ||--o{ SMS_HISTORICO : dispara
  USUARIOS ||--o{ CONSULTAS : registra
  
  USUARIOS {
    uuid id PK
    string email
    string nome
    string perfil
    timestamp created_at
  }
  
  PROPRIETARIOS {
    uuid id PK
    string nome
    string telefone
    string email
    string endereco
    timestamp created_at
  }
  
  ANIMAIS {
    uuid id PK
    uuid proprietario_id FK
    string nome
    string especie
    string raca
    integer idade
    decimal peso
    string sexo
    text historico_medico
    timestamp created_at
  }
  
  AGENDAMENTOS {
    uuid id PK
    uuid animal_id FK
    uuid veterinario_id FK
    datetime data_agendamento
    string tipo_procedimento
    string status
    text observacoes
    timestamp created_at
  }
  
  CONSULTAS {
    uuid id PK
    uuid agendamento_id FK
    uuid veterinario_id FK
    text diagnostico
    text prescricao
    text observacoes
    datetime data_retorno
    timestamp created_at
  }
  
  SMS_HISTORICO {
    uuid id PK
    uuid agendamento_id FK
    string telefone
    text mensagem
    string tipo
    string status
    timestamp enviado_em
  }
```

### 6.2 Linguagem de Definição de Dados

**Tabela de Usuários (usuarios)**
```sql
-- criar tabela
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    nome VARCHAR(100) NOT NULL,
    perfil VARCHAR(20) DEFAULT 'recepcionista' CHECK (perfil IN ('admin', 'veterinario', 'recepcionista')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- permissões
GRANT SELECT ON usuarios TO anon;
GRANT ALL PRIVILEGES ON usuarios TO authenticated;
```

**Tabela de Proprietários (proprietarios)**
```sql
-- criar tabela
CREATE TABLE proprietarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    endereco TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_proprietarios_telefone ON proprietarios(telefone);
CREATE INDEX idx_proprietarios_nome ON proprietarios(nome);

-- permissões
GRANT SELECT ON proprietarios TO anon;
GRANT ALL PRIVILEGES ON proprietarios TO authenticated;
```

**Tabela de Animais (animais)**
```sql
-- criar tabela
CREATE TABLE animais (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    proprietario_id UUID REFERENCES proprietarios(id),
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(100),
    idade INTEGER NOT NULL,
    peso DECIMAL(5,2) NOT NULL,
    sexo CHAR(1) CHECK (sexo IN ('M', 'F')),
    historico_medico TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_animais_proprietario ON animais(proprietario_id);
CREATE INDEX idx_animais_especie ON animais(especie);

-- permissões
GRANT SELECT ON animais TO anon;
GRANT ALL PRIVILEGES ON animais TO authenticated;
```

**Tabela de Agendamentos (agendamentos)**
```sql
-- criar tabela
CREATE TABLE agendamentos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    animal_id UUID REFERENCES animais(id),
    veterinario_id UUID REFERENCES usuarios(id),
    data_agendamento TIMESTAMP WITH TIME ZONE NOT NULL,
    tipo_procedimento VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'agendado' CHECK (status IN ('agendado', 'realizado', 'cancelado')),
    observacoes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_agendamentos_data ON agendamentos(data_agendamento);
CREATE INDEX idx_agendamentos_veterinario ON agendamentos(veterinario_id);
CREATE INDEX idx_agendamentos_status ON agendamentos(status);

-- permissões
GRANT SELECT ON agendamentos TO anon;
GRANT ALL PRIVILEGES ON agendamentos TO authenticated;
```

**Tabela de Consultas (consultas)**
```sql
-- criar tabela
CREATE TABLE consultas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agendamento_id UUID REFERENCES agendamentos(id),
    veterinario_id UUID REFERENCES usuarios(id),
    diagnostico TEXT,
    prescricao TEXT,
    observacoes TEXT,
    data_retorno DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_consultas_agendamento ON consultas(agendamento_id);
CREATE INDEX idx_consultas_veterinario ON consultas(veterinario_id);

-- permissões
GRANT SELECT ON consultas TO anon;
GRANT ALL PRIVILEGES ON consultas TO authenticated;
```

**Tabela de Histórico SMS (sms_historico)**
```sql
-- criar tabela
CREATE TABLE sms_historico (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agendamento_id UUID REFERENCES agendamentos(id),
    telefone VARCHAR(20) NOT NULL,
    mensagem TEXT NOT NULL,
    tipo VARCHAR(20) CHECK (tipo IN ('lembrete', 'confirmacao', 'resultado', 'cancelamento')),
    status VARCHAR(20) DEFAULT 'enviado' CHECK (status IN ('enviado', 'entregue', 'falhou')),
    enviado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_sms_agendamento ON sms_historico(agendamento_id);
CREATE INDEX idx_sms_telefone ON sms_historico(telefone);
CREATE INDEX idx_sms_enviado_em ON sms_historico(enviado_em DESC);

-- permissões
GRANT SELECT ON sms_historico TO anon;
GRANT ALL PRIVILEGES ON sms_historico TO authenticated;

-- dados iniciais
INSERT INTO usuarios (email, nome, perfil) VALUES 
('admin@clinica.com', 'Administrador', 'admin'),
('vet1@clinica.com', 'Dr. João Silva', 'veterinario'),
('recepcao@clinica.com', 'Maria Santos', 'recepcionista');
```