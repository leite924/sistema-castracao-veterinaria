export interface Usuario {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  tipo: 'veterinario' | 'assistente';
  ativo: boolean;
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface Proprietario {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  bairro: string;
  cidade: string;
  cep: string;
  cpf: string;
  dataCadastro: Date;
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface Animal {
  id: string;
  nome: string;
  especie: string;
  raca: string;
  idade: number;
  peso: number;
  sexo: 'Macho' | 'Fêmea';
  proprietarioId: string;
  observacoes?: string;
  criadoEm: Date;
  atualizadoEm: Date;
  proprietario?: Proprietario;
}

export interface Agendamento {
  id: string;
  animalId: string;
  proprietarioId: string;
  dataHora: Date;
  tipo: string;
  status: 'agendado' | 'confirmado' | 'realizado' | 'cancelado';
  observacoes?: string;
  criadoEm: Date;
  atualizadoEm: Date;
  animal?: Animal;
  proprietario?: Proprietario;
}

export interface Consulta {
  id: string;
  animalId: string;
  proprietarioId: string;
  veterinarioId: string;
  dataHora: Date;
  tipo: string;
  diagnostico?: string;
  tratamento?: string;
  observacoes?: string;
  valor: number;
  status: 'agendada' | 'concluida' | 'cancelada';
  criadoEm: Date;
  atualizadoEm: Date;
  animal?: Animal;
  proprietario?: Proprietario;
  veterinario?: Usuario;
}

export interface SmsHistorico {
  id: string;
  proprietarioId: string;
  telefone: string;
  mensagem: string;
  status: 'enviado' | 'entregue' | 'falhou';
  dataEnvio: Date;
  criadoEm: Date;
  atualizadoEm: Date;
  proprietario?: Proprietario;
}

export interface DashboardStats {
  totalAnimais: number;
  totalProprietarios: number;
  agendamentosHoje: number;
  consultasRealizadas: number;
  faturamentoMes: number;
  proximosAgendamentos: {
    id: string;
    animalNome: string;
    proprietarioNome: string;
    dataHora: Date;
    tipo: string;
  }[];
}

export interface AuthState {
  user: Usuario | null;
  session: any;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
}