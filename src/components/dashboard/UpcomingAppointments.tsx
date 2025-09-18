import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { Calendar, Clock, User, PawPrint } from 'lucide-react';
import { formatDate, formatTime } from '@/lib/utils';
import { Agendamento } from '@/types';

interface UpcomingAppointmentsProps {
  appointments: Agendamento[];
  maxItems?: number;
}

const UpcomingAppointments: React.FC<UpcomingAppointmentsProps> = ({
  appointments,
  maxItems = 5
}) => {
  const upcomingAppointments = appointments
    .filter(appointment => new Date(appointment.dataHora) >= new Date())
    .sort((a, b) => new Date(a.dataHora).getTime() - new Date(b.dataHora).getTime())
    .slice(0, maxItems);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'bg-blue-100 text-blue-800';
      case 'confirmado':
        return 'bg-green-100 text-green-800';
      case 'cancelado':
        return 'bg-red-100 text-red-800';
      case 'realizado':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Próximos Agendamentos
        </CardTitle>
      </CardHeader>
      <CardContent>
        {upcomingAppointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhum agendamento próximo</p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <PawPrint className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-gray-900">
                      {appointment.animal?.nome || 'Animal não encontrado'}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{appointment.proprietario?.nome || 'Proprietário não encontrado'}</span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(appointment.dataHora)}</span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatTime(appointment.dataHora)}</span>
                    </div>
                  </div>
                  
                  {appointment.observacoes && (
                    <p className="text-sm text-gray-500 mt-1 truncate">
                      {appointment.observacoes}
                    </p>
                  )}
                </div>
              </div>
            ))}
            
            {appointments.length > maxItems && (
              <div className="text-center pt-4">
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Ver todos os agendamentos
                </button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export { UpcomingAppointments };