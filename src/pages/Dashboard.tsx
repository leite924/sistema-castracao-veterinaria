import React from 'react';
import { StatsCard, ChartCard, UpcomingAppointments } from '@/components/dashboard';
import { InsightCard, KPICard } from '@/components/analytics';
import { useAppStore } from '@/store/useAppStore';
import { aiAnalyticsService } from '@/services/aiAnalytics';
import {
  PawPrint,
  Users,
  Calendar,
  CheckCircle,
  Activity,
  Brain,
  TrendingUp,
  Zap
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { 
    dashboardStats, 
    animais,
    agendamentos,
    consultas 
  } = useAppStore();
  
  // Gera insights da IA para o dashboard
  const aiInsights = React.useMemo(() => {
    const insights = aiAnalyticsService.generateInsights(animais, agendamentos, consultas);
    return insights.slice(0, 2); // Apenas os 2 principais para o dashboard
  }, [animais, agendamentos, consultas]);
  
  // KPIs principais para o dashboard
  const mainKPIs = React.useMemo(() => {
    const kpis = aiAnalyticsService.calculateKPIs(animais, agendamentos, consultas);
    return kpis.slice(0, 3); // Apenas os 3 principais
  }, [animais, agendamentos, consultas]);

  // Dados para gráficos
  const monthlyData = [
    { name: 'Jan', value: 12 },
    { name: 'Fev', value: 19 },
    { name: 'Mar', value: 15 },
    { name: 'Abr', value: 25 },
    { name: 'Mai', value: 22 },
    { name: 'Jun', value: 30 }
  ];

  const animalTypeData = [
    { name: 'Cães', value: animais.filter(a => a.especie === 'Cão').length },
    { name: 'Gatos', value: animais.filter(a => a.especie === 'Gato').length },
    { name: 'Outros', value: animais.filter(a => !['Cão', 'Gato'].includes(a.especie)).length }
  ];

  const statusData = [
    { name: 'Agendados', value: agendamentos.filter(a => a.status === 'agendado').length },
    { name: 'Confirmados', value: agendamentos.filter(a => a.status === 'confirmado').length },
    { name: 'Realizados', value: agendamentos.filter(a => a.status === 'realizado').length },
    { name: 'Cancelados', value: agendamentos.filter(a => a.status === 'cancelado').length }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Dashboard - Sistema de Castração
        </h1>
        <p className="text-gray-600">
          Visão geral das atividades e estatísticas do sistema
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total de Animais"
          value={dashboardStats.totalAnimais}
          icon={PawPrint}
          trend={{ value: 12, isPositive: true }}
          color="blue"
        />
        
        <StatsCard
          title="Proprietários"
          value={dashboardStats.totalProprietarios}
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          color="green"
        />
        
        <StatsCard
          title="Agendamentos Hoje"
          value={dashboardStats.agendamentosHoje}
          icon={Calendar}
          trend={{ value: -5, isPositive: false }}
          color="yellow"
        />
        
        <StatsCard
          title="Consultas Realizadas"
          value={dashboardStats.consultasRealizadas}
          icon={CheckCircle}
          trend={{ value: 15, isPositive: true }}
          color="green"
        />
      </div>

      {/* IA Insights Section */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
            <Brain className="w-6 h-6 text-purple-600 mr-2" />
            Insights da IA
          </h2>
          <div className="flex items-center text-sm text-green-600 dark:text-green-400">
            <Zap className="w-4 h-4 mr-1" />
            Sistema Ativo
          </div>
        </div>
        
        {aiInsights.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {aiInsights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              A IA está analisando seus dados. Continue usando o sistema para gerar insights.
            </p>
          </div>
        )}
      </div>
      
      {/* KPIs Inteligentes */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
          KPIs Inteligentes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {mainKPIs.map((kpi) => (
            <KPICard key={kpi.id} metric={kpi} />
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Castrações por Mês"
          data={monthlyData}
          type="line"
          color="#2563EB"
        />
        
        <ChartCard
          title="Animais por Espécie"
          data={animalTypeData}
          type="pie"
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Chart */}
        <div className="lg:col-span-1">
          <ChartCard
            title="Status dos Agendamentos"
            data={statusData}
            type="bar"
            color="#059669"
            height={250}
          />
        </div>
        
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2">
          <UpcomingAppointments 
            appointments={agendamentos}
            maxItems={6}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Ações Rápidas
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <PawPrint className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Novo Animal</h4>
                <p className="text-sm text-gray-600">Cadastrar novo animal</p>
              </div>
            </div>
          </button>
          
          <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Calendar className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Agendar Castração</h4>
                <p className="text-sm text-gray-600">Novo agendamento</p>
              </div>
            </div>
          </button>
          
          <button className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 text-left transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Users className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Novo Proprietário</h4>
                <p className="text-sm text-gray-600">Cadastrar proprietário</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;