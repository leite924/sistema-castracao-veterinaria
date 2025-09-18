import React from 'react';
import { AIInsight } from '@/services/aiAnalytics';
import { TrendingUp, AlertTriangle, Lightbulb, BarChart3 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface InsightCardProps {
  insight: AIInsight;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight }) => {
  const getIcon = () => {
    switch (insight.type) {
      case 'prediction':
        return <TrendingUp className="w-5 h-5" />;
      case 'trend':
        return <BarChart3 className="w-5 h-5" />;
      case 'anomaly':
        return <AlertTriangle className="w-5 h-5" />;
      case 'recommendation':
        return <Lightbulb className="w-5 h-5" />;
      default:
        return <BarChart3 className="w-5 h-5" />;
    }
  };

  const getTypeColor = () => {
    switch (insight.type) {
      case 'prediction':
        return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20';
      case 'trend':
        return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'anomaly':
        return 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/20';
      case 'recommendation':
        return 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getImpactColor = () => {
    switch (insight.impact) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  const getTypeLabel = () => {
    switch (insight.type) {
      case 'prediction':
        return 'Previsão';
      case 'trend':
        return 'Tendência';
      case 'anomaly':
        return 'Anomalia';
      case 'recommendation':
        return 'Recomendação';
      default:
        return 'Insight';
    }
  };

  return (
    <Card className={cn(
      'p-4 border-l-4 hover:shadow-md transition-shadow duration-200',
      getImpactColor()
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={cn('p-2 rounded-lg', getTypeColor())}>
            {getIcon()}
          </div>
          <div>
            <span className={cn(
              'text-xs font-medium px-2 py-1 rounded-full',
              getTypeColor()
            )}>
              {getTypeLabel()}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Confiança
          </div>
          <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {Math.round(insight.confidence * 100)}%
          </div>
        </div>
      </div>
      
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
        {insight.title}
      </h3>
      
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
        {insight.description}
      </p>
      
      <div className="flex items-center justify-between text-xs">
        <span className={cn(
          'px-2 py-1 rounded-full font-medium',
          insight.impact === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
          insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
          'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
        )}>
          Impacto {insight.impact === 'high' ? 'Alto' : insight.impact === 'medium' ? 'Médio' : 'Baixo'}
        </span>
        
        <span className="text-gray-500 dark:text-gray-400">
          {insight.createdAt.toLocaleDateString('pt-BR')}
        </span>
      </div>
    </Card>
  );
};

export { InsightCard };