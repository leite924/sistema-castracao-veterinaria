import { Usuario, Proprietario, Animal, Agendamento, Consulta, SmsHistorico, DashboardStats } from '@/types';

// Dados mockados para usuários
export const mockUsuarios: Usuario[] = [
  {
    id: '1',
    nome: 'Dr. João Silva',
    email: 'joao.silva@castravet.com',
    telefone: '(11) 99999-9999',
    tipo: 'veterinario',
    ativo: true,
    criadoEm: new Date('2024-01-15'),
    atualizadoEm: new Date('2024-01-15')
  },
  {
    id: '2',
    nome: 'Maria Santos',
    email: 'maria.santos@castravet.com',
    telefone: '(11) 88888-8888',
    tipo: 'assistente',
    ativo: true,
    criadoEm: new Date('2024-02-01'),
    atualizadoEm: new Date('2024-02-01')
  }
];

// Dados mockados para proprietários
export const mockProprietarios: Proprietario[] = [
  {
    id: '1',
    nome: 'Ana Costa',
    email: 'ana.costa@email.com',
    telefone: '(11) 77777-7777',
    endereco: 'Rua das Flores, 123',
    bairro: 'Centro',
    cidade: 'São Paulo',
    cep: '01234-567',
    cpf: '123.456.789-00',
    dataCadastro: new Date('2024-01-20'),
    criadoEm: new Date('2024-01-20'),
    atualizadoEm: new Date('2024-01-20')
  },
  {
    id: '2',
    nome: 'Carlos Oliveira',
    email: 'carlos.oliveira@email.com',
    telefone: '(11) 66666-6666',
    endereco: 'Av. Principal, 456',
    bairro: 'Vila Madalena',
    cidade: 'São Paulo',
    cep: '05432-100',
    cpf: '987.654.321-00',
    dataCadastro: new Date('2024-02-05'),
    criadoEm: new Date('2024-02-05'),
    atualizadoEm: new Date('2024-02-05')
  },
  {
    id: '3',
    nome: 'Fernanda Lima',
    email: 'fernanda.lima@email.com',
    telefone: '(11) 55555-5555',
    endereco: 'Rua do Centro, 789',
    bairro: 'Liberdade',
    cidade: 'São Paulo',
    cep: '01503-001',
    cpf: '456.789.123-00',
    dataCadastro: new Date('2024-02-10'),
    criadoEm: new Date('2024-02-10'),
    atualizadoEm: new Date('2024-02-10')
  }
];

// Dados mockados para animais
export const mockAnimais: Animal[] = [
  {
    id: '1',
    nome: 'Rex',
    especie: 'Cão',
    raca: 'Labrador',
    idade: 3,
    peso: 25.5,
    sexo: 'Macho',
    proprietarioId: '1',
    observacoes: 'Animal dócil e bem cuidado',
    criadoEm: new Date('2024-01-25'),
    atualizadoEm: new Date('2024-01-25')
  },
  {
    id: '2',
    nome: 'Mimi',
    especie: 'Gato',
    raca: 'Siamês',
    idade: 2,
    peso: 4.2,
    sexo: 'Fêmea',
    proprietarioId: '2',
    observacoes: 'Gata muito ativa',
    criadoEm: new Date('2024-02-08'),
    atualizadoEm: new Date('2024-02-08')
  },
  {
    id: '3',
    nome: 'Buddy',
    especie: 'Cão',
    raca: 'Golden Retriever',
    idade: 5,
    peso: 30.0,
    sexo: 'Macho',
    proprietarioId: '3',
    observacoes: 'Cão idoso, necessita cuidados especiais',
    criadoEm: new Date('2024-02-12'),
    atualizadoEm: new Date('2024-02-12')
  }
];

// Dados mockados para agendamentos
export const mockAgendamentos: Agendamento[] = [
  {
    id: '1',
    animalId: '1',
    proprietarioId: '1',
    dataHora: new Date('2024-03-15T09:00:00'),
    tipo: 'Castração',
    status: 'agendado',
    observacoes: 'Primeira castração do animal',
    criadoEm: new Date('2024-03-01'),
    atualizadoEm: new Date('2024-03-01')
  },
  {
    id: '2',
    animalId: '2',
    proprietarioId: '2',
    dataHora: new Date('2024-03-16T14:30:00'),
    tipo: 'Castração',
    status: 'confirmado',
    observacoes: 'Animal já passou por pré-consulta',
    criadoEm: new Date('2024-03-02'),
    atualizadoEm: new Date('2024-03-05')
  },
  {
    id: '3',
    animalId: '3',
    proprietarioId: '3',
    dataHora: new Date('2024-03-20T10:15:00'),
    tipo: 'Consulta',
    status: 'agendado',
    observacoes: 'Consulta de rotina pré-castração',
    criadoEm: new Date('2024-03-03'),
    atualizadoEm: new Date('2024-03-03')
  }
];

// Dados mockados para consultas
export const mockConsultas: Consulta[] = [
  {
    id: '1',
    animalId: '1',
    proprietarioId: '1',
    veterinarioId: '1',
    dataHora: new Date('2024-02-28T09:00:00'),
    tipo: 'Pré-operatória',
    diagnostico: 'Animal apto para castração',
    tratamento: 'Procedimento de castração agendado',
    observacoes: 'Exames pré-operatórios normais',
    valor: 150.00,
    status: 'concluida',
    criadoEm: new Date('2024-02-28'),
    atualizadoEm: new Date('2024-02-28')
  },
  {
    id: '2',
    animalId: '2',
    proprietarioId: '2',
    veterinarioId: '1',
    dataHora: new Date('2024-03-05T14:30:00'),
    tipo: 'Consulta',
    diagnostico: 'Animal saudável',
    tratamento: 'Vacinação em dia, apto para castração',
    observacoes: 'Proprietário orientado sobre cuidados pós-operatórios',
    valor: 120.00,
    status: 'concluida',
    criadoEm: new Date('2024-03-05'),
    atualizadoEm: new Date('2024-03-05')
  }
];

// Dados mockados para histórico de SMS
export const mockSmsHistorico: SmsHistorico[] = [
  {
    id: '1',
    proprietarioId: '1',
    telefone: '(11) 77777-7777',
    mensagem: 'Lembrete: Consulta do Rex agendada para amanhã às 09:00h',
    status: 'enviado',
    dataEnvio: new Date('2024-02-27T18:00:00'),
    criadoEm: new Date('2024-02-27'),
    atualizadoEm: new Date('2024-02-27')
  },
  {
    id: '2',
    proprietarioId: '2',
    telefone: '(11) 66666-6666',
    mensagem: 'Confirmação: Castração da Mimi confirmada para 16/03 às 14:30h',
    status: 'enviado',
    dataEnvio: new Date('2024-03-05T16:30:00'),
    criadoEm: new Date('2024-03-05'),
    atualizadoEm: new Date('2024-03-05')
  }
];

// Dados mockados para estatísticas do dashboard
export const mockDashboardStats: DashboardStats = {
  totalAnimais: 3,
  totalProprietarios: 3,
  agendamentosHoje: 1,
  consultasRealizadas: 2,
  faturamentoMes: 270.00,
  proximosAgendamentos: [
    {
      id: '1',
      animalNome: 'Rex',
      proprietarioNome: 'Ana Costa',
      dataHora: new Date('2024-03-15T09:00:00'),
      tipo: 'Castração'
    },
    {
      id: '2',
      animalNome: 'Mimi',
      proprietarioNome: 'Carlos Oliveira',
      dataHora: new Date('2024-03-16T14:30:00'),
      tipo: 'Castração'
    }
  ]
};