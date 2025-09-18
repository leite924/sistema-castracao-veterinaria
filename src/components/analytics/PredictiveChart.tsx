import React from 'react';
import { PredictiveAnalysis } from '@/services/aiAnalytics';
import { TrendingUp, Target, Clock, Brain } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface PredictiveChartProps {
  analysis: PredictiveAnalysis;
}

const PredictiveChart: React.FC<PredictiveChartProps> = ({ analysis }) => {
  const changePercentage = ((analysis.predictedValue - analysis.currentValue) / analysis.currentValue) * 100;
  const isIncrease = changePercentage > 0;
  
  // Simula dados históricos para o gráfico
  const historicalData = React.useMemo(() => {
    const data = [];
    const baseValue = analysis.currentValue;
    
    // Gera 6 pontos históricos
    for (let i = 5; i >= 0; i--) {
      const variation = (Math.random() - 0.5) * 0.3; // Variação de ±15%
      const value = Math.max(1, Math.round(baseValue * (1 + variation)));
      data.push({
        period: `${i + 1}º mês atrás`,
        value,
        isPrediction: false
      });
    }
    
    // Adiciona valor atual
    data.push({
      period: 'Atual',
      value: analysis.currentValue,
      isPrediction: false
    });
    
    // Adiciona previsão
    data.push({
      period: analysis.timeframe,
      value: analysis.predictedValue,
      isPrediction: true
    });
    
    return data;
  }, [analysis]);
  
  const maxValue = Math.max(...historicalData.map(d => d.value));
  const minValue = Math.min(...historicalData.map(d => d.value));
  const range = maxValue - minValue;
  
  const getBarHeight = (value: number) => {
    if (range === 0) return 50;
    return 20 + ((value - minValue) / range) * 60; // Entre 20% e 80% da altura
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
            {analysis.metric}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Análise Preditiva com IA
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
            {Math.round(analysis.confidence * 100)}% confiança
          </span>
        </div>
      </div>
      
      {/* Métricas principais */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Target className="w-4 h-4 text-blue-600 mr-1" />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">ATUAL</span>
          </div>
          <div className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {analysis.currentValue}
          </div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <TrendingUp className={cn(
              'w-4 h-4 mr-1',
              isIncrease ? 'text-green-600' : 'text-red-600'
            )} />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">PREVISÃO</span>
          </div>
          <div className={cn(
            'text-xl font-bold',
            isIncrease ? 'text-green-600' : 'text-red-600'
          )}>
            {analysis.predictedValue}
          </div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Clock className="w-4 h-4 text-orange-600 mr-1" />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">VARIAÇÃO</span>
          </div>
          <div className={cn(
            'text-xl font-bold',
            isIncrease ? 'text-green-600' : 'text-red-600'
          )}>
            {isIncrease ? '+' : ''}{changePercentage.toFixed(1)}%
          </div>
        </div>
      </div>
      
      {/* Gráfico de barras simples */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Tendência Histórica e Previsão
        </h4>
        
        <div className="flex items-end justify-between space-x-1 h-24">
          {historicalData.map((point, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="relative w-full">
                <div 
                  className={cn(
                    'w-full rounded-t transition-all duration-300',
                    point.isPrediction 
                      ? 'bg-gradient-to-t from-purple-400 to-purple-600 opacity-80' 
                      : index === historicalData.length - 2
                      ? 'bg-gradient-to-t from-blue-400 to-blue-600'
                      : 'bg-gradient-to-t from-gray-300 to-gray-500 dark:from-gray-600 dark:to-gray-400'
                  )}
                  style={{ height: `${getBarHeight(point.value)}%` }}
                >
                  {/* Valor no topo da barra */}
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                      {point.value}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Label do período */}
              <div className="mt-2 text-xs text-center text-gray-500 dark:text-gray-400 leading-tight">
                {point.period.length > 8 ? point.period.substring(0, 8) + '...' : point.period}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Fatores influenciadores */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Fatores Influenciadores
        </h4>
        
        <div className="flex flex-wrap gap-2">
          {analysis.factors.map((factor, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full border"
            >
              {factor}
            </span>
          ))}
        </div>
      </div>
      
      {/* Indicador de confiança */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>Nível de Confiança da IA</span>
          <span>{Math.round(analysis.confidence * 100)}%</span>
        </div>
        
        <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${analysis.confidence * 100}%` }}
          ></div>
        </div>
      </div>
    </Card>
  );
};

export { PredictiveChart };