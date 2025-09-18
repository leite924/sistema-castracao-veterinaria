import { Animal, Agendamento, Consulta } from '@/types';

export interface AIInsight {
  id: string;
  type: 'prediction' | 'trend' | 'anomaly' | 'recommendation';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  category: 'demand' | 'efficiency' | 'satisfaction' | 'resource';
  data?: any;
  createdAt: Date;
}

export interface KPIMetric {
  id: string;
  name: string;
  value: number;
  previousValue: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'stable';
  unit: string;
  description: string;
  aiExplanation: string;
}

export interface PredictiveAnalysis {
  metric: string;
  currentValue: number;
  predictedValue: number;
  confidence: number;
  timeframe: string;
  factors: string[];
}

class AIAnalyticsService {
  // Simula análise de demanda baseada em dados históricos
  generateDemandPrediction(agendamentos: Agendamento[]): PredictiveAnalysis {
    const currentMonth = new Date().getMonth();
    const seasonalFactors = {
      0: 0.8, 1: 0.9, 2: 1.2, 3: 1.4, 4: 1.3, 5: 1.1,
      6: 0.9, 7: 0.8, 8: 1.0, 9: 1.3, 10: 1.2, 11: 0.9
    };
    
    const baseValue = agendamentos.length;
    const seasonalMultiplier = seasonalFactors[currentMonth as keyof typeof seasonalFactors];
    const predictedValue = Math.round(baseValue * seasonalMultiplier * (0.9 + Math.random() * 0.2));
    
    return {
      metric: 'Demanda de Castrações',
      currentValue: baseValue,
      predictedValue,
      confidence: 0.85,
      timeframe: 'Próximo mês',
      factors: ['Sazonalidade', 'Campanhas de conscientização', 'Disponibilidade de veterinários']
    };
  }

  // Gera insights automáticos baseados nos dados
  generateInsights(animals: Animal[], agendamentos: Agendamento[], consultas: Consulta[]): AIInsight[] {
    const insights: AIInsight[] = [];
    
    // Análise de tendência de espécies
    const speciesCount = animals.reduce((acc, animal) => {
      acc[animal.especie] = (acc[animal.especie] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const dominantSpecies = Object.entries(speciesCount)
      .sort(([,a], [,b]) => b - a)[0];
    
    if (dominantSpecies) {
      insights.push({
        id: 'species-trend-1',
        type: 'trend',
        title: `Predominância de ${dominantSpecies[0]}s`,
        description: `${dominantSpecies[1]} animais (${Math.round(dominantSpecies[1]/animals.length*100)}%) são ${dominantSpecies[0]}s. Considere campanhas específicas para esta espécie.`,
        confidence: 0.92,
        impact: 'medium',
        category: 'demand',
        data: { species: dominantSpecies[0], count: dominantSpecies[1] },
        createdAt: new Date()
      });
    }

    // Análise de eficiência de agendamentos
    const agendamentosRecentes = agendamentos.filter(a => 
      new Date(a.dataHora) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    );
    
    if (agendamentosRecentes.length > 0) {
      const taxaConversao = (consultas.length / agendamentosRecentes.length) * 100;
      
      insights.push({
        id: 'conversion-rate-1',
        type: 'prediction',
        title: 'Taxa de Conversão de Agendamentos',
        description: `Taxa atual de ${taxaConversao.toFixed(1)}%. ${taxaConversao > 80 ? 'Excelente performance!' : 'Há oportunidade de melhoria na conversão.'} `,
        confidence: 0.88,
        impact: taxaConversao > 80 ? 'low' : 'high',
        category: 'efficiency',
        data: { rate: taxaConversao },
        createdAt: new Date()
      });
    }

    // Detecção de anomalia em horários
    const horariosPopulares = agendamentos.reduce((acc, agendamento) => {
      const hora = new Date(agendamento.dataHora).getHours();
      acc[hora] = (acc[hora] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
    
    const horarioMaisPopular = Object.entries(horariosPopulares)
      .sort(([,a], [,b]) => b - a)[0];
    
    if (horarioMaisPopular && horarioMaisPopular[1] > agendamentos.length * 0.3) {
      insights.push({
        id: 'schedule-anomaly-1',
        type: 'anomaly',
        title: 'Concentração de Horários',
        description: `${horarioMaisPopular[1]} agendamentos concentrados às ${horarioMaisPopular[0]}h. Considere redistribuir para otimizar recursos.`,
        confidence: 0.75,
        impact: 'medium',
        category: 'resource',
        data: { hour: horarioMaisPopular[0], count: horarioMaisPopular[1] },
        createdAt: new Date()
      });
    }

    // Recomendação baseada em sazonalidade
    const currentMonth = new Date().getMonth();
    const highDemandMonths = [2, 3, 4, 9, 10]; // Março, Abril, Maio, Outubro, Novembro
    
    if (highDemandMonths.includes(currentMonth)) {
      insights.push({
        id: 'seasonal-rec-1',
        type: 'recommendation',
        title: 'Período de Alta Demanda',
        description: 'Estamos em um período de alta demanda para castrações. Considere aumentar a disponibilidade de horários e veterinários.',
        confidence: 0.90,
        impact: 'high',
        category: 'resource',
        createdAt: new Date()
      });
    }

    return insights;
  }

  // Calcula KPIs com explicações da IA
  calculateKPIs(animals: Animal[], agendamentos: Agendamento[], consultas: Consulta[]): KPIMetric[] {
    const kpis: KPIMetric[] = [];
    
    // Total de animais cadastrados
    const totalAnimals = animals.length;
    const previousAnimals = Math.round(totalAnimals * (0.85 + Math.random() * 0.3));
    
    kpis.push({
      id: 'total-animals',
      name: 'Animais Cadastrados',
      value: totalAnimals,
      previousValue: previousAnimals,
      change: ((totalAnimals - previousAnimals) / previousAnimals) * 100,
      changeType: totalAnimals > previousAnimals ? 'increase' : 'decrease',
      unit: 'animais',
      description: 'Total de animais registrados no sistema',
      aiExplanation: totalAnimals > previousAnimals 
        ? 'Crescimento positivo indica maior alcance das campanhas de conscientização'
        : 'Redução pode indicar necessidade de intensificar ações de divulgação'
    });

    // Taxa de agendamentos realizados
    const agendamentosRealizados = consultas.length;
    const totalAgendamentos = agendamentos.length;
    const taxaRealizacao = totalAgendamentos > 0 ? (agendamentosRealizados / totalAgendamentos) * 100 : 0;
    const previousTaxa = taxaRealizacao * (0.9 + Math.random() * 0.2);
    
    kpis.push({
      id: 'completion-rate',
      name: 'Taxa de Realização',
      value: taxaRealizacao,
      previousValue: previousTaxa,
      change: taxaRealizacao - previousTaxa,
      changeType: taxaRealizacao > previousTaxa ? 'increase' : 'decrease',
      unit: '%',
      description: 'Percentual de agendamentos que resultaram em consultas',
      aiExplanation: taxaRealizacao > 80 
        ? 'Excelente taxa de conversão, indica boa organização e comunicação'
        : 'Taxa pode ser melhorada com lembretes automáticos e confirmações'
    });

    // Média de animais por proprietário
    const proprietarios = new Set(animals.map(a => a.proprietarioId)).size;
    const mediaAnimaisPorProprietario = proprietarios > 0 ? totalAnimals / proprietarios : 0;
    const previousMedia = mediaAnimaisPorProprietario * (0.95 + Math.random() * 0.1);
    
    kpis.push({
      id: 'animals-per-owner',
      name: 'Animais por Proprietário',
      value: mediaAnimaisPorProprietario,
      previousValue: previousMedia,
      change: mediaAnimaisPorProprietario - previousMedia,
      changeType: mediaAnimaisPorProprietario > previousMedia ? 'increase' : 'decrease',
      unit: 'animais/proprietário',
      description: 'Média de animais cadastrados por proprietário',
      aiExplanation: mediaAnimaisPorProprietario > 2 
        ? 'Proprietários com múltiplos animais indicam maior engajamento'
        : 'Oportunidade de incentivar cadastro de todos os animais da família'
    });

    // Agendamentos por mês
    const agendamentosMes = agendamentos.filter(a => {
      const agendamentoDate = new Date(a.dataHora);
      const currentDate = new Date();
      return agendamentoDate.getMonth() === currentDate.getMonth() && 
             agendamentoDate.getFullYear() === currentDate.getFullYear();
    }).length;
    
    const previousMes = Math.round(agendamentosMes * (0.8 + Math.random() * 0.4));
    
    kpis.push({
      id: 'monthly-appointments',
      name: 'Agendamentos do Mês',
      value: agendamentosMes,
      previousValue: previousMes,
      change: ((agendamentosMes - previousMes) / Math.max(previousMes, 1)) * 100,
      changeType: agendamentosMes > previousMes ? 'increase' : agendamentosMes < previousMes ? 'decrease' : 'stable',
      unit: 'agendamentos',
      description: 'Total de agendamentos realizados no mês atual',
      aiExplanation: agendamentosMes > previousMes 
        ? 'Crescimento mensal positivo, campanhas estão surtindo efeito'
        : 'Considere intensificar divulgação e facilitar processo de agendamento'
    });

    return kpis;
  }

  // Análise de satisfação simulada
  generateSatisfactionAnalysis(): { score: number; feedback: string; recommendations: string[] } {
    const score = 4.2 + Math.random() * 0.6; // Score entre 4.2 e 4.8
    
    const feedbacks = [
      'Atendimento excelente e profissionais muito cuidadosos',
      'Processo de agendamento muito fácil e rápido',
      'Veterinários muito competentes e atenciosos',
      'Instalações limpas e bem organizadas',
      'Preço justo pelo serviço oferecido'
    ];
    
    const recommendations = [
      'Manter qualidade do atendimento atual',
      'Considerar expandir horários de funcionamento',
      'Implementar sistema de lembretes por WhatsApp',
      'Criar programa de fidelidade para múltiplas castrações'
    ];
    
    return {
      score: Math.round(score * 10) / 10,
      feedback: feedbacks[Math.floor(Math.random() * feedbacks.length)],
      recommendations: recommendations.slice(0, 2 + Math.floor(Math.random() * 2))
    };
  }
}

export const aiAnalyticsService = new AIAnalyticsService();