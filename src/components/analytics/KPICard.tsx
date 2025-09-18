import React from 'react';
import { KPIMetric } from '@/services/aiAnalytics';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface KPICardProps {
  metric: KPIMetric;
}

const KPICard: React.FC<KPICardProps> = ({ metric }) => {
  const [showExplanation, setShowExplanation] = React.useState(false);

  const getTrendIcon = () => {
    switch (metric.changeType) {
      case 'increase':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'decrease':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      case 'stable':
        return <Minus className="w-4 h-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getTrendColor = () => {
    switch (metric.changeType) {
      case 'increase':
        return 'text-green-600 dark:text-green-400';
      case 'decrease':
        return 'text-red-600 dark:text-red-400';
      case 'stable':
        return 'text-gray-600 dark:text-gray-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const formatValue = (value: number) => {
    if (metric.unit === '%') {
      return value.toFixed(1);
    }
    if (metric.unit.includes('/')) {
      return value.toFixed(1);
    }
    return Math.round(value).toLocaleString('pt-BR');
  };

  const formatChange = (change: number) => {
    const absChange = Math.abs(change);
    if (metric.unit === '%') {
      return `${change >= 0 ? '+' : ''}${change.toFixed(1)}pp`;
    }
    if (metric.unit.includes('/')) {
      return `${change >= 0 ? '+' : ''}${change.toFixed(1)}`;
    }
    return `${change >= 0 ? '+' : ''}${absChange.toFixed(1)}%`;
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
            {metric.name}
          </h3>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatValue(metric.value)}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {metric.unit}
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Ver explicação da IA"
        >
          <Info className="w-4 h-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
        </button>
      </div>
      
      <div className="flex items-center space-x-2 mb-3">
        {getTrendIcon()}
        <span className={cn('text-sm font-medium', getTrendColor())}>
          {formatChange(metric.change)}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          vs período anterior
        </span>
      </div>
      
      <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
        {metric.description}
      </p>
      
      {showExplanation && (
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
          <div className="flex items-start space-x-2">
            <div className="flex-shrink-0 mt-0.5">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-blue-800 dark:text-blue-300 mb-1">
                Análise da IA
              </h4>
              <p className="text-xs text-blue-700 dark:text-blue-400">
                {metric.aiExplanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export { KPICard };