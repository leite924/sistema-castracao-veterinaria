import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Usuario, Proprietario, Animal, Agendamento, Consulta, SmsHistorico, DashboardStats } from '@/types';
import {
  mockUsuarios,
  mockProprietarios,
  mockAnimais,
  mockAgendamentos,
  mockConsultas,
  mockSmsHistorico,
  mockDashboardStats
} from '@/data/mockData';

interface AppState {
  // Data
  usuarios: Usuario[];
  proprietarios: Proprietario[];
  animais: Animal[];
  agendamentos: Agendamento[];
  consultas: Consulta[];
  smsHistorico: SmsHistorico[];
  dashboardStats: DashboardStats;
  
  // Auth State
  currentUser: Usuario | null;
  isAuthenticated: boolean;
  
  // UI State
  loading: boolean;
  error: string | null;
  
  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Auth actions
  login: (email: string) => boolean;
  logout: () => void;
  setCurrentUser: (user: Usuario | null) => void;
  
  // Usuario actions
  addUsuario: (usuario: Omit<Usuario, 'id' | 'criadoEm' | 'atualizadoEm'>) => void;
  updateUsuario: (id: string, usuario: Partial<Usuario>) => void;
  deleteUsuario: (id: string) => void;
  
  // Proprietario actions
  addProprietario: (proprietario: Omit<Proprietario, 'id' | 'criadoEm' | 'atualizadoEm'>) => void;
  updateProprietario: (id: string, proprietario: Partial<Proprietario>) => void;
  deleteProprietario: (id: string) => void;
  
  // Animal actions
  addAnimal: (animal: Omit<Animal, 'id' | 'criadoEm' | 'atualizadoEm'>) => void;
  updateAnimal: (id: string, animal: Partial<Animal>) => void;
  deleteAnimal: (id: string) => void;
  
  // Agendamento actions
  addAgendamento: (agendamento: Omit<Agendamento, 'id' | 'criadoEm' | 'atualizadoEm'>) => void;
  updateAgendamento: (id: string, agendamento: Partial<Agendamento>) => void;
  deleteAgendamento: (id: string) => void;
  
  // Consulta actions
  addConsulta: (consulta: Omit<Consulta, 'id' | 'criadoEm' | 'atualizadoEm'>) => void;
  updateConsulta: (id: string, consulta: Partial<Consulta>) => void;
  deleteConsulta: (id: string) => void;
  
  // Utility functions
  getProprietarioById: (id: string) => Proprietario | undefined;
  getAnimalById: (id: string) => Animal | undefined;
  getAnimaisByProprietario: (proprietarioId: string) => Animal[];
  getAgendamentosByAnimal: (animalId: string) => Agendamento[];
  updateDashboardStats: () => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useAppStore = create<AppState>()(devtools(
  (set, get) => ({
    // Initial state
    usuarios: mockUsuarios,
    proprietarios: mockProprietarios,
    animais: mockAnimais,
    agendamentos: mockAgendamentos,
    consultas: mockConsultas,
    smsHistorico: mockSmsHistorico,
    dashboardStats: mockDashboardStats,
    currentUser: mockUsuarios[0], // Mock user logged in
    isAuthenticated: true,
    loading: false,
    error: null,
    
    // UI Actions
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
    
    // Auth Actions
    login: (email) => {
      const user = get().usuarios.find(u => u.email === email);
      if (user) {
        set({ currentUser: user, isAuthenticated: true });
        return true;
      }
      return false;
    },
    
    logout: () => {
      set({ currentUser: null, isAuthenticated: false });
    },
    
    setCurrentUser: (user) => {
      set({ currentUser: user, isAuthenticated: !!user });
    },
    
    // Usuario actions
    addUsuario: (usuarioData) => {
      const newUsuario: Usuario = {
        ...usuarioData,
        id: generateId(),
        criadoEm: new Date(),
        atualizadoEm: new Date()
      };
      set((state) => ({ usuarios: [...state.usuarios, newUsuario] }));
    },
    
    updateUsuario: (id, usuarioData) => {
      set((state) => ({
        usuarios: state.usuarios.map((usuario) =>
          usuario.id === id
            ? { ...usuario, ...usuarioData, atualizadoEm: new Date() }
            : usuario
        )
      }));
    },
    
    deleteUsuario: (id) => {
      set((state) => ({
        usuarios: state.usuarios.filter((usuario) => usuario.id !== id)
      }));
    },
    
    // Proprietario actions
    addProprietario: (proprietarioData) => {
      const newProprietario: Proprietario = {
        ...proprietarioData,
        id: generateId(),
        criadoEm: new Date(),
        atualizadoEm: new Date()
      };
      set((state) => ({ proprietarios: [...state.proprietarios, newProprietario] }));
      get().updateDashboardStats();
    },
    
    updateProprietario: (id, proprietarioData) => {
      set((state) => ({
        proprietarios: state.proprietarios.map((proprietario) =>
          proprietario.id === id
            ? { ...proprietario, ...proprietarioData, atualizadoEm: new Date() }
            : proprietario
        )
      }));
    },
    
    deleteProprietario: (id) => {
      set((state) => ({
        proprietarios: state.proprietarios.filter((proprietario) => proprietario.id !== id)
      }));
      get().updateDashboardStats();
    },
    
    // Animal actions
    addAnimal: (animalData) => {
      const newAnimal: Animal = {
        ...animalData,
        id: generateId(),
        criadoEm: new Date(),
        atualizadoEm: new Date()
      };
      set((state) => ({ animais: [...state.animais, newAnimal] }));
      get().updateDashboardStats();
    },
    
    updateAnimal: (id, animalData) => {
      set((state) => ({
        animais: state.animais.map((animal) =>
          animal.id === id
            ? { ...animal, ...animalData, atualizadoEm: new Date() }
            : animal
        )
      }));
    },
    
    deleteAnimal: (id) => {
      set((state) => ({
        animais: state.animais.filter((animal) => animal.id !== id)
      }));
      get().updateDashboardStats();
    },
    
    // Agendamento actions
    addAgendamento: (agendamentoData) => {
      const newAgendamento: Agendamento = {
        ...agendamentoData,
        id: generateId(),
        criadoEm: new Date(),
        atualizadoEm: new Date()
      };
      set((state) => ({ agendamentos: [...state.agendamentos, newAgendamento] }));
      get().updateDashboardStats();
    },
    
    updateAgendamento: (id, agendamentoData) => {
      set((state) => ({
        agendamentos: state.agendamentos.map((agendamento) =>
          agendamento.id === id
            ? { ...agendamento, ...agendamentoData, atualizadoEm: new Date() }
            : agendamento
        )
      }));
      get().updateDashboardStats();
    },
    
    deleteAgendamento: (id) => {
      set((state) => ({
        agendamentos: state.agendamentos.filter((agendamento) => agendamento.id !== id)
      }));
      get().updateDashboardStats();
    },
    
    // Consulta actions
    addConsulta: (consultaData) => {
      const newConsulta: Consulta = {
        ...consultaData,
        id: generateId(),
        criadoEm: new Date(),
        atualizadoEm: new Date()
      };
      set((state) => ({ consultas: [...state.consultas, newConsulta] }));
      get().updateDashboardStats();
    },
    
    updateConsulta: (id, consultaData) => {
      set((state) => ({
        consultas: state.consultas.map((consulta) =>
          consulta.id === id
            ? { ...consulta, ...consultaData, atualizadoEm: new Date() }
            : consulta
        )
      }));
      get().updateDashboardStats();
    },
    
    deleteConsulta: (id) => {
      set((state) => ({
        consultas: state.consultas.filter((consulta) => consulta.id !== id)
      }));
      get().updateDashboardStats();
    },
    
    // Utility functions
    getProprietarioById: (id) => {
      return get().proprietarios.find((proprietario) => proprietario.id === id);
    },
    
    getAnimalById: (id) => {
      return get().animais.find((animal) => animal.id === id);
    },
    
    getAnimaisByProprietario: (proprietarioId) => {
      return get().animais.filter((animal) => animal.proprietarioId === proprietarioId);
    },
    
    getAgendamentosByAnimal: (animalId) => {
      return get().agendamentos.filter((agendamento) => agendamento.animalId === animalId);
    },
    
    updateDashboardStats: () => {
      const state = get();
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);
      const amanha = new Date(hoje);
      amanha.setDate(amanha.getDate() + 1);
      
      const agendamentosHoje = state.agendamentos.filter((agendamento) => {
        const dataAgendamento = new Date(agendamento.dataHora);
        dataAgendamento.setHours(0, 0, 0, 0);
        return dataAgendamento.getTime() === hoje.getTime();
      }).length;
      
      const consultasRealizadas = state.consultas.filter(
        (consulta) => consulta.status === 'concluida'
      ).length;
      
      const faturamentoMes = state.consultas
        .filter((consulta) => consulta.status === 'concluida')
        .reduce((total, consulta) => total + (consulta.valor || 0), 0);
      
      const proximosAgendamentos = state.agendamentos
        .filter((agendamento) => new Date(agendamento.dataHora) > new Date())
        .sort((a, b) => new Date(a.dataHora).getTime() - new Date(b.dataHora).getTime())
        .slice(0, 5)
        .map((agendamento) => {
          const animal = state.getAnimalById(agendamento.animalId);
          const proprietario = state.getProprietarioById(agendamento.proprietarioId);
          return {
            id: agendamento.id,
            animalNome: animal?.nome || 'Animal não encontrado',
            proprietarioNome: proprietario?.nome || 'Proprietário não encontrado',
            dataHora: agendamento.dataHora,
            tipo: agendamento.tipo
          };
        });
      
      set({
        dashboardStats: {
          totalAnimais: state.animais.length,
          totalProprietarios: state.proprietarios.length,
          agendamentosHoje,
          consultasRealizadas,
          faturamentoMes,
          proximosAgendamentos
        }
      });
    }
  }),
  { name: 'app-store' }
));