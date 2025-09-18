import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Zap,
  RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SmartAlert {
  id: string;
  type: 'warning' | 'success' | 'info' | 'error';
  title: string;
  message: string;
  action?: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
}

interface MetricItem {
  id: string;
  label: string;
  value: number;
  target?: number;
  unit: string;
  trend: {
    value: number;
    period: string;
    isPositive: boolean;
  };
  status: 'excellent' | 'good' | 'warning' | 'critical';
  aiRecommendation?: string;
}

interface SmartMetricsProps {
  metrics: MetricItem[];
  alerts: SmartAlert[];
  onRefresh?: () => void;
  isLoading?: boolean;
}

const SmartMetrics: React.FC<SmartMetricsProps> = ({
  metrics,
  alerts,
  onRefresh,
  isLoading = false
}) => {
  const getStatusColor = (status: MetricItem['status']) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'good':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };
  
  const getAlertIcon = (type: SmartAlert['type']) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'success':
        return <CheckCircle className="w-4 h-4" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Zap className="w-4 h-4" />;
    }
  };
  
  const getAlertColor = (type: SmartAlert['type']) => {
    switch (type) {
      case 'warning':
        return 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20';
      case 'success':
        return 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20';
      case 'error':
        return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20';
      default:
        return 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20';
    }
  };
  
  const formatValue = (value: number, unit: string) => {
    if (unit === '%') {
      return `${value.toFixed(1)}%`;
    }
    if (unit === 'R$') {
      return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    }
    return `${value.toLocaleString('pt-BR')} ${unit}`;
  };
  
  const highPriorityAlerts = alerts.filter(alert => alert.priority === 'high');
  const otherAlerts = alerts.filter(alert => alert.priority !== 'high');

  return (
    <div className="space-y-6">
      {/* Header com ações */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center">
            <Target className="w-6 h-6 text-purple-600 mr-2" />
            Métricas Inteligentes
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Monitoramento em tempo real com IA
          </p>
        </div>
        
        <Button
          onClick={onRefresh}
          disabled={isLoading}
          variant="outline"
          size="sm"
          className="flex items-center space-x-2"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Atualizar</span>
        </Button>
      </div>
      
      {/* Alertas de Alta Prioridade */}
      {highPriorityAlerts.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-red-700 dark:text-red-300 flex items-center">
            <AlertTriangle className="w-4 h-4 mr-1" />
            Alertas Críticos
          </h3>
          
          {highPriorityAlerts.map((alert) => (
            <Card key={alert.id} className={cn('p-4 border-l-4 border-l-red-500', getAlertColor(alert.type))}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={cn('p-1 rounded', 
                    alert.type === 'error' ? 'text-red-600' : 
                    alert.type === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                  )}>
                    {getAlertIcon(alert.type)}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {alert.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {alert.message}
                    </p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <Clock className="w-3 h-3 mr-1" />
                        {alert.timestamp.toLocaleTimeString('pt-BR')}
                      </div>
                      
                      {alert.action && (
                        <Button size="sm" variant="outline" className="text-xs">
                          {alert.action}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      
      {/* Grid de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.id} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {metric.label}
              </h3>
              
              <div className={cn('px-2 py-1 rounded-full text-xs font-medium', getStatusColor(metric.status))}>
                {metric.status === 'excellent' && 'Excelente'}
                {metric.status === 'good' && 'Bom'}
                {metric.status === 'warning' && 'Atenção'}
                {metric.status === 'critical' && 'Crítico'}
              </div>
            </div>
            
            <div className="space-y-3">
              {/* Valor Principal */}
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {formatValue(metric.value, metric.unit)}
                </div>
                
                {metric.target && (
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Meta: {formatValue(metric.target, metric.unit)}
                  </div>
                )}
              </div>
              
              {/* Tendência */}
              <div className={cn('flex items-center space-x-1 text-sm',
                metric.trend.isPositive ? 'text-green-600' : 'text-red-600'
              )}>
                {metric.trend.isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>
                  {metric.trend.isPositive ? '+' : ''}{metric.trend.value.toFixed(1)}% 
                  {metric.trend.period}
                </span>
              </div>
              
              {/* Progresso para Meta */}
              {metric.target && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                    <span>Progresso</span>
                    <span>{((metric.value / metric.target) * 100).toFixed(0)}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={cn('h-2 rounded-full transition-all duration-300',
                        metric.status === 'excellent' ? 'bg-green-500' :
                        metric.status === 'good' ? 'bg-blue-500' :
                        metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      )}
                      style={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
              
              {/* Recomendação da IA */}
              {metric.aiRecommendation && (
                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded border border-purple-200 dark:border-purple-800">
                  <div className="flex items-start space-x-2">
                    <Zap className="w-3 h-3 text-purple-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-purple-700 dark:text-purple-300">
                      {metric.aiRecommendation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
      
      {/* Outros Alertas */}
      {otherAlerts.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Notificações
          </h3>
          
          <div className="space-y-2">
            {otherAlerts.map((alert) => (
              <Card key={alert.id} className={cn('p-3', getAlertColor(alert.type))}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={cn(
                      alert.type === 'success' ? 'text-green-600' :
                      alert.type === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                    )}>
                      {getAlertIcon(alert.type)}
                    </div>
                    
                    <div>
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {alert.title}
                      </span>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {alert.message}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {alert.timestamp.toLocaleTimeString('pt-BR')}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export { SmartMetrics };