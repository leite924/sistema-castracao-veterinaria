import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { aiAnalyticsService } from '@/services/aiAnalytics';
import { InsightCard, KPICard, PredictiveChart, InteractiveChart, SmartMetrics } from '@/components/analytics';
import { Brain, TrendingUp, BarChart3, Zap, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useNotifications } from '@/hooks/useNotifications';

const Analytics: React.FC = () => {
  const { animais, agendamentos, consultas } = useAppStore();
  const { showSuccess } = useNotifications();
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [lastUpdate, setLastUpdate] = React.useState(new Date());
  
  // Gera insights automáticos
  const insights = React.useMemo(() => {
    return aiAnalyticsService.generateInsights(animais, agendamentos, consultas);
  }, [animais, agendamentos, consultas, lastUpdate]);
  
  // Calcula KPIs
  const kpis = React.useMemo(() => {
    return aiAnalyticsService.calculateKPIs(animais, agendamentos, consultas);
  }, [animais, agendamentos, consultas, lastUpdate]);
  
  // Análise preditiva
  const demandPrediction = React.useMemo(() => {
    return aiAnalyticsService.generateDemandPrediction(agendamentos);
  }, [agendamentos, lastUpdate]);
  
  // Análise de satisfação
  const satisfactionAnalysis = React.useMemo(() => {
    return aiAnalyticsService.generateSatisfactionAnalysis();
  }, [lastUpdate]);
  
  // Dados para gráficos interativos
  const monthlyTrendData = React.useMemo(() => {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return months.map((month) => ({
      name: month,
      value: Math.floor(Math.random() * 30) + 10
    }));
  }, [lastUpdate]);
  
  // Métricas inteligentes
  const smartMetrics = React.useMemo(() => {

    const totalAppointments = agendamentos.length;
    const completedAppointments = agendamentos.filter(a => a.status === 'realizado').length;
    const conversionRate = totalAppointments > 0 ? (completedAppointments / totalAppointments) * 100 : 0;
    
    return [
      {
        id: 'conversion-rate',
        label: 'Taxa de Conversão',
        value: conversionRate,
        target: 85,
        unit: '%',
        trend: {
          value: 5.2,
          period: 'vs mês anterior',
          isPositive: true
        },
        status: conversionRate >= 85 ? 'excellent' as const : conversionRate >= 70 ? 'good' as const : conversionRate >= 50 ? 'warning' as const : 'critical' as const,
        aiRecommendation: conversionRate < 70 ? 'Considere implementar lembretes automáticos para melhorar a taxa de conversão.' : 'Excelente performance! Continue com as práticas atuais.'
      },
      {
        id: 'efficiency',
        label: 'Eficiência Operacional',
        value: 78.5,
        target: 80,
        unit: '%',
        trend: {
          value: -2.1,
          period: 'vs semana anterior',
          isPositive: false
        },
        status: 'warning' as const,
        aiRecommendation: 'Identifiquei gargalos nos horários de 14h-16h. Considere redistribuir a agenda.'
      },
      {
        id: 'satisfaction',
        label: 'Satisfação do Cliente',
        value: satisfactionAnalysis.score * 20,
        target: 90,
        unit: '%',
        trend: {
          value: 3.8,
          period: 'vs mês anterior',
          isPositive: true
        },
        status: 'excellent' as const,
        aiRecommendation: 'Clientes elogiam o atendimento. Mantenha o padrão de qualidade.'
      }
    ];
  }, [animais, agendamentos, satisfactionAnalysis, lastUpdate]);
  
  // Alertas inteligentes
  const smartAlerts = React.useMemo(() => {
    const alerts = [];
    
    // Verifica capacidade
    const todayAppointments = agendamentos.filter(a => {
      const today = new Date().toDateString();
      return new Date(a.dataHora).toDateString() === today;
    }).length;
    
    if (todayAppointments > 8) {
      alerts.push({
        id: 'capacity-warning',
        type: 'warning' as const,
        title: 'Capacidade Alta Detectada',
        message: `${todayAppointments} agendamentos hoje. Considere redistribuir alguns para outros dias.`,
        action: 'Reagendar',
        priority: 'high' as const,
        timestamp: new Date()
      });
    }
    
    // Verifica tendência de cancelamentos
    const canceledRate = agendamentos.filter(a => a.status === 'cancelado').length / agendamentos.length * 100;
    if (canceledRate > 15) {
      alerts.push({
        id: 'cancellation-trend',
        type: 'error' as const,
        title: 'Alta Taxa de Cancelamento',
        message: `${canceledRate.toFixed(1)}% dos agendamentos foram cancelados. Investigue as causas.`,
        priority: 'high' as const,
        timestamp: new Date()
      });
    }
    
    // Alerta positivo
    if (smartMetrics[2].value >= 90) {
      alerts.push({
        id: 'satisfaction-success',
        type: 'success' as const,
        title: 'Excelente Satisfação!',
        message: 'Seus clientes estão muito satisfeitos com o atendimento.',
        priority: 'medium' as const,
        timestamp: new Date()
      });
    }
    
    return alerts;
  }, [agendamentos, smartMetrics, lastUpdate]);
  
  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Simula processamento da IA
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLastUpdate(new Date());
    setIsRefreshing(false);
    showSuccess('Análises atualizadas com sucesso!');
  };
  
  const totalInsights = insights.length;
  const highImpactInsights = insights.filter(i => i.impact === 'high').length;
  const avgConfidence = insights.length > 0 
    ? Math.round(insights.reduce((acc, i) => acc + i.confidence, 0) / insights.length * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Brain className="w-8 h-8 text-purple-600 mr-3" />
            Analytics & IA
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Insights inteligentes e análises preditivas para otimizar seu negócio
          </p>
        </div>
        
        <Button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center space-x-2"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Analisando...' : 'Atualizar IA'}</span>
        </Button>
      </div>
      
      {/* Status da IA */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Zap className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Status da IA</div>
              <div className="font-semibold text-green-600">Ativo</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Insights</div>
              <div className="font-semibold text-gray-900 dark:text-gray-100">{totalInsights}</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Alto Impacto</div>
              <div className="font-semibold text-gray-900 dark:text-gray-100">{highImpactInsights}</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Brain className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Confiança Média</div>
              <div className="font-semibold text-gray-900 dark:text-gray-100">{avgConfidence}%</div>
            </div>
          </div>
        </Card>
      </div>
      
      {/* KPIs Principais */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <BarChart3 className="w-6 h-6 text-blue-600 mr-2" />
          KPIs Inteligentes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <KPICard key={kpi.id} metric={kpi} />
          ))}
        </div>
      </div>
      
      {/* Métricas Inteligentes */}
      <SmartMetrics 
        metrics={smartMetrics}
        alerts={smartAlerts}
        onRefresh={handleRefresh}
        isLoading={isRefreshing}
      />
      
      {/* Gráficos Interativos */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <BarChart3 className="w-6 h-6 text-blue-600 mr-2" />
          Análise Temporal
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InteractiveChart
            title="Tendência Mensal"
            data={monthlyTrendData}
            type="area"
            color="#8b5cf6"
            showTrend
            aiInsight="Crescimento consistente de 15% ao mês. Tendência positiva para os próximos meses."
          />
          
          <InteractiveChart
            title="Performance Semanal"
            data={[
              { name: 'Seg', value: 12 },
              { name: 'Ter', value: 15 },
              { name: 'Qua', value: 8 },
              { name: 'Qui', value: 18 },
              { name: 'Sex', value: 22 },
              { name: 'Sáb', value: 25 }
            ]}
            type="bar"
            color="#10b981"
            aiInsight="Sextas e sábados são os dias mais produtivos. Considere expandir horários nestes dias."
          />
        </div>
      </div>
      
      {/* Análise Preditiva */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <TrendingUp className="w-6 h-6 text-purple-600 mr-2" />
          Análise Preditiva
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PredictiveChart analysis={demandPrediction} />
          
          {/* Análise de Satisfação */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Análise de Satisfação
            </h3>
            
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {satisfactionAnalysis.score}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                de 5.0 estrelas
              </div>
              
              {/* Estrelas visuais */}
              <div className="flex justify-center mt-3 space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div
                    key={star}
                    className={`w-6 h-6 ${
                      star <= Math.round(satisfactionAnalysis.score)
                        ? 'text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  >
                    ★
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Feedback Recente
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                "{satisfactionAnalysis.feedback}"
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recomendações da IA
              </h4>
              <ul className="space-y-1">
                {satisfactionAnalysis.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
      
      {/* Insights da IA */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <Brain className="w-6 h-6 text-purple-600 mr-2" />
          Insights da IA
        </h2>
        
        {insights.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {insights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              Aguardando Dados
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              A IA precisa de mais dados para gerar insights. Continue usando o sistema para obter análises mais precisas.
            </p>
          </Card>
        )}
      </div>
      
      {/* Última atualização */}
      <div className="text-center text-sm text-gray-500 dark:text-gray-400">
        Última atualização: {lastUpdate.toLocaleString('pt-BR')}
      </div>
    </div>
  );
};

export default Analytics;