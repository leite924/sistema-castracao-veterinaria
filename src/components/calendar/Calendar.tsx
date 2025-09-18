import * as React from 'react';
const { useState } = React;
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Agendamento } from '@/types';
import { format, addDays, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar as BigCalendar, momentLocalizer, View } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/pt-br';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { cn } from '@/lib/utils';

// Configurar moment para português brasileiro
moment.locale('pt-br');
const localizer = momentLocalizer(moment);

interface CalendarProps {
  onSelectEvent?: (event: Agendamento) => void;
  onSelectSlot?: (slotInfo: { start: Date; end: Date }) => void;
  className?: string;
}

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: Agendamento;
}

const Calendar: React.FC<CalendarProps> = ({ 
  onSelectEvent, 
  onSelectSlot, 
  className 
}) => {
  const { agendamentos } = useAppStore();
  const [view, setView] = useState<View>('month');
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchDate, setSearchDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Converter agendamentos para eventos do calendário
  const events: CalendarEvent[] = agendamentos.map((appointment: Agendamento) => {
    const startDate = new Date(appointment.dataHora);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hora de duração
    const animalName = appointment.animal?.nome || 'Animal não encontrado';

    return {
      id: appointment.id,
      title: `${animalName} - ${appointment.tipo}`,
      start: startDate,
      end: endDate,
      resource: appointment
    };
  });

  // Personalizar cores dos eventos baseado no status
  const eventStyleGetter = (event: CalendarEvent) => {
    const appointment = event.resource;
    let backgroundColor = '#3174ad';
    
    switch (appointment.status) {
      case 'confirmado':
        backgroundColor = '#059669'; // Verde
        break;
      case 'agendado':
        backgroundColor = '#d97706'; // Laranja
        break;
      case 'cancelado':
        backgroundColor = '#dc2626'; // Vermelho
        break;
      case 'realizado':
        backgroundColor = '#6366f1'; // Azul
        break;
      default:
        backgroundColor = '#6b7280'; // Cinza
    }

    return {
      style: {
        backgroundColor,
        borderRadius: '4px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block'
      }
    };
  };

  // Mensagens em português
  const messages = {
    allDay: 'Dia todo',
    previous: 'Anterior',
    next: 'Próximo',
    today: 'Hoje',
    month: 'Mês',
    week: 'Semana',
    day: 'Dia',
    agenda: 'Agenda',
    date: 'Data',
    time: 'Hora',
    event: 'Evento',
    noEventsInRange: 'Não há eventos neste período.',
    showMore: (total: number) => `+ Ver mais (${total})`
  };

  const handleSelectEvent = (event: CalendarEvent) => {
    if (onSelectEvent) {
      onSelectEvent(event.resource);
    }
  };

  const handleSelectSlot = (slotInfo: { start: Date; end: Date }) => {
    if (onSelectSlot) {
      onSelectSlot(slotInfo);
    }
  };

  // Funções de navegação
  const goToPreviousDay = () => {
    const previousDay = subDays(selectedDate, 1);
    setSelectedDate(previousDay);
    setDate(previousDay);
  };

  const goToNextDay = () => {
    const nextDay = addDays(selectedDate, 1);
    setSelectedDate(nextDay);
    setDate(nextDay);
  };

  const goToToday = () => {
    const today = new Date();
    setSelectedDate(today);
    setDate(today);
    setSearchDate(format(today, 'yyyy-MM-dd'));
  };

  const handleDateSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setSearchDate(newDate);
    if (newDate) {
      const searchDateObj = new Date(newDate);
      setSelectedDate(searchDateObj);
      setDate(searchDateObj);
    }
  };

  return (
    <Card className={cn('p-6', className)}>
      {/* Controles de navegação */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={goToPreviousDay}
            className="p-2"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={goToToday}
            className="px-3 py-2"
          >
            Hoje
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={goToNextDay}
            className="p-2"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-gray-500" />
          <input
            type="date"
            value={searchDate}
            onChange={handleDateSearch}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
        
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {format(selectedDate, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
        </div>
      </div>
      
      <div className="calendar-container">
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
          view={view}
          onView={setView}
          date={date}
          onNavigate={setDate}
          onSelectEvent={handleSelectEvent}
          onSelectSlot={handleSelectSlot}
          selectable
          eventPropGetter={eventStyleGetter}
          messages={messages}
          formats={{
            dateFormat: 'DD',
            dayFormat: (date: Date, culture?: string, localizer?: any) => 
              localizer.format(date, 'dddd', culture),
            dayHeaderFormat: (date: Date, culture?: string, localizer?: any) => 
              localizer.format(date, 'dddd DD/MM', culture),
            monthHeaderFormat: (date: Date, culture?: string, localizer?: any) => 
              localizer.format(date, 'MMMM YYYY', culture),
            dayRangeHeaderFormat: ({ start, end }: { start: Date; end: Date }, culture?: string, localizer?: any) => 
              `${localizer.format(start, 'DD MMM', culture)} - ${localizer.format(end, 'DD MMM YYYY', culture)}`,
            timeGutterFormat: (date: Date, culture?: string, localizer?: any) => 
              localizer.format(date, 'HH:mm', culture),
            eventTimeRangeFormat: ({ start, end }: { start: Date; end: Date }, culture?: string, localizer?: any) => 
              `${localizer.format(start, 'HH:mm', culture)} - ${localizer.format(end, 'HH:mm', culture)}`
          }}
          className="dark:bg-gray-800 dark:text-white"
        />
      </div>
      
      <style>{`
        .fc {
          height: 100%;
        }
        .fc-event {
          cursor: pointer;
        }
        .fc-event:hover {
          opacity: 0.8;
        }
      `}</style>
    </Card>
  );
};

export default Calendar;