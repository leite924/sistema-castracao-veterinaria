import React, { useState } from 'react';
import { Button, Input, Modal, ModalHeader, ModalContent, ModalFooter } from '@/components/ui';
import Calendar from '@/components/calendar/Calendar';
import { useAppStore } from '@/store/useAppStore';
import { useThemeContext } from '@/contexts';
import { useNotifications } from '@/hooks';
import { Agendamento } from '@/types';
import { Calendar as CalendarIcon, Plus, Search, Edit, Trash2, Clock, CheckCircle, X, CalendarDays, List, Filter } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

const Appointments: React.FC = () => {
  const { 
    agendamentos, 
    addAgendamento, 
    updateAgendamento, 
    deleteAgendamento, 
    animais, 
    proprietarios 
  } = useAppStore();
  
  const { theme } = useThemeContext();
  const { showSuccess } = useNotifications();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Agendamento | null>(null);
  const [formData, setFormData] = useState({
    animalId: '',
    proprietarioId: '',
    dataHora: '',
    tipo: '',
    observacoes: '',
    status: 'agendado' as 'agendado' | 'confirmado' | 'realizado' | 'cancelado'
  });

  const filteredAppointments = agendamentos.filter(appointment => {
    const matchesSearch = 
      animais.find(a => a.id === appointment.animalId)?.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.proprietario?.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.tipo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'todos' || appointment.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleOpenModal = (appointment?: Agendamento) => {
    if (appointment) {
      setEditingAppointment(appointment);

      setFormData({
        animalId: appointment.animalId,
        proprietarioId: appointment.proprietarioId,
        dataHora: appointment.dataHora.toISOString().slice(0, 16),
        tipo: appointment.tipo,
        observacoes: appointment.observacoes || '',
        status: appointment.status
      });
    } else {
      setEditingAppointment(null);
      setFormData({
        animalId: '',
        proprietarioId: '',
        dataHora: '',
        tipo: '',
        observacoes: '',
        status: 'agendado'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAppointment(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const appointmentData = {
      animalId: formData.animalId,
      proprietarioId: formData.proprietarioId,
      dataHora: new Date(formData.dataHora),
      tipo: formData.tipo,
      observacoes: formData.observacoes,
      status: formData.status
    };

    if (editingAppointment) {
      updateAgendamento(editingAppointment.id, appointmentData);
      showSuccess('Agendamento atualizado com sucesso!');
    } else {
      addAgendamento(appointmentData);
      showSuccess('Agendamento criado com sucesso!');
    }

    setIsModalOpen(false);
    setEditingAppointment(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este agendamento?')) {
      deleteAgendamento(id);
      showSuccess('Agendamento excluído com sucesso!');
    }
  };

  const handleStatusChange = (id: string, newStatus: 'agendado' | 'confirmado' | 'realizado' | 'cancelado') => {
    const appointment = agendamentos.find(a => a.id === id);
    if (appointment) {
      updateAgendamento(id, { ...appointment, status: newStatus });
      showSuccess(`Status alterado para ${newStatus}`);
    }
  };



  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'bg-blue-100 text-blue-800';
      case 'confirmado':
        return 'bg-green-100 text-green-800';
      case 'realizado':
        return 'bg-gray-100 text-gray-800';
      case 'cancelado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmado':
        return <CheckCircle className="h-4 w-4" />;
      case 'realizado':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelado':
        return <X className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className={`text-2xl lg:text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Gerenciamento de Agendamentos
              </h1>
              <p className={`text-sm lg:text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Gerencie os agendamentos de castração
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="flex items-center gap-2 flex-1 sm:flex-none"
                >
                  <List className="h-4 w-4" />
                  Lista
                </Button>
                <Button
                  variant={viewMode === 'calendar' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('calendar')}
                  className="flex items-center gap-2 flex-1 sm:flex-none"
                >
                  <CalendarDays className="h-4 w-4" />
                  Calendário
                </Button>
              </div>
              <Button onClick={() => handleOpenModal()} className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4" />
                Novo Agendamento
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-gray-500" />
            <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Filtros
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Buscar
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Buscar por animal, proprietário ou serviço..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
              >
                <option value="todos">Todos os Status</option>
                <option value="agendado">Agendado</option>
                <option value="confirmado">Confirmado</option>
                <option value="realizado">Realizado</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>
          </div>
        </div>

        {/* Calendar or List View */}
        {viewMode === 'calendar' ? (
          <Calendar 
            onSelectEvent={(event) => handleOpenModal(event)}
            onSelectSlot={(slotInfo) => {
              const formattedDate = slotInfo.start.toISOString().slice(0, 16);
              setFormData({ ...formData, dataHora: formattedDate });
              handleOpenModal();
            }}
          />
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            {filteredAppointments.length === 0 ? (
              <div className="p-12 text-center">
                <CalendarIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Nenhum agendamento encontrado
                </h3>
                <p className={`mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {searchTerm || statusFilter !== 'todos'
                    ? 'Tente ajustar os filtros ou criar um novo agendamento.'
                    : 'Comece criando seu primeiro agendamento.'}
                </p>
                <Button onClick={() => handleOpenModal()} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Criar Agendamento
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                {/* Desktop Table View */}
                <div className="hidden lg:block">
                  <table className="w-full">
                    <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} border-b border-gray-200 dark:border-gray-600`}>
                      <tr>
                        <th className={`px-6 py-4 text-left text-xs font-medium uppercase tracking-wider ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>
                          Status
                        </th>
                        <th className={`px-6 py-4 text-left text-xs font-medium uppercase tracking-wider ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>
                          Animal & Proprietário
                        </th>
                        <th className={`px-6 py-4 text-left text-xs font-medium uppercase tracking-wider ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>
                          Data & Hora
                        </th>
                        <th className={`px-6 py-4 text-left text-xs font-medium uppercase tracking-wider ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>
                          Serviço
                        </th>
                        <th className={`px-6 py-4 text-right text-xs font-medium uppercase tracking-wider ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${theme === 'dark' ? 'divide-gray-600' : 'divide-gray-200'}`}>
                      {filteredAppointments.map((appointment) => (
                        <tr key={appointment.id} className={`hover:${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} transition-colors`}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                              getStatusColor(appointment.status)
                            }`}>
                              {getStatusIcon(appointment.status)}
                              <span className="ml-2">{appointment.status}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                {animais.find(a => a.id === appointment.animalId)?.nome || 'Animal não encontrado'}
                              </div>
                              <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                                {appointment.proprietario?.nome || 'Proprietário não encontrado'}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                              {formatDateTime(appointment.dataHora)}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                              {appointment.tipo}
                            </div>
                            {appointment.observacoes && (
                              <div className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                                {appointment.observacoes.length > 50 
                                  ? `${appointment.observacoes.substring(0, 50)}...` 
                                  : appointment.observacoes}
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleOpenModal(appointment)}
                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(appointment.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                              {appointment.status !== 'realizado' && appointment.status !== 'cancelado' && (
                                <>
                                  {appointment.status === 'agendado' && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleStatusChange(appointment.id, 'confirmado')}
                                      className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                    >
                                      <CheckCircle className="h-4 w-4" />
                                    </Button>
                                  )}
                                  {appointment.status === 'confirmado' && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleStatusChange(appointment.id, 'realizado')}
                                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                    >
                                      <CheckCircle className="h-4 w-4" />
                                    </Button>
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleStatusChange(appointment.id, 'cancelado')}
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Mobile Card View */}
                <div className="lg:hidden space-y-4 p-4">
                  {filteredAppointments.map((appointment) => (
                    <div key={appointment.id} className={`border rounded-lg p-4 ${theme === 'dark' ? 'border-gray-600 bg-gray-700' : 'border-gray-200 bg-white'}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          getStatusColor(appointment.status)
                        }`}>
                          {getStatusIcon(appointment.status)}
                          <span className="ml-2">{appointment.status}</span>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenModal(appointment)}
                            className="text-blue-600 hover:text-blue-700 p-1"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(appointment.id)}
                            className="text-red-600 hover:text-red-700 p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <div className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            {animais.find(a => a.id === appointment.animalId)?.nome || 'Animal não encontrado'}
                          </div>
                          <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                            {appointment.proprietario?.nome || 'Proprietário não encontrado'}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                              {formatDateTime(appointment.dataHora)}
                            </span>
                          </div>
                        </div>
                        
                        <div className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                          <span className="font-medium">Serviço:</span> {appointment.tipo}
                        </div>
                        
                        {appointment.observacoes && (
                          <div className={`text-sm p-2 rounded ${theme === 'dark' ? 'bg-gray-600 text-gray-300' : 'bg-gray-50 text-gray-600'}`}>
                            <span className="font-medium">Obs:</span> {appointment.observacoes}
                          </div>
                        )}
                      </div>
                      
                      {appointment.status !== 'realizado' && appointment.status !== 'cancelado' && (
                        <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                          {appointment.status === 'agendado' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleStatusChange(appointment.id, 'confirmado')}
                              className="flex-1 text-green-600 border-green-300 hover:bg-green-50"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Confirmar
                            </Button>
                          )}
                          {appointment.status === 'confirmado' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleStatusChange(appointment.id, 'realizado')}
                              className="flex-1 text-blue-600 border-blue-300 hover:bg-blue-50"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Realizado
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStatusChange(appointment.id, 'cancelado')}
                            className="flex-1 text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <X className="h-4 w-4 mr-1" />
                            Cancelar
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}



        {/* Modal */}
        <Modal isOpen={isModalOpen} onClose={handleCloseModal} size="lg">
          <form onSubmit={handleSubmit}>
            <ModalHeader>
              <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {editingAppointment ? 'Editar Agendamento' : 'Novo Agendamento'}
              </h2>
            </ModalHeader>
            
            <ModalContent className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Animal
                </label>
                <select
                  value={formData.animalId}
                  onChange={(e) => {
                    const selectedAnimal = animais.find(a => a.id === e.target.value);
                    setFormData({ 
                      ...formData, 
                      animalId: e.target.value,
                      proprietarioId: selectedAnimal?.proprietarioId || ''
                    });
                  }}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                  required
                >
                  <option value="">Selecione um animal</option>
                  {animais.map((animal) => {
                    const proprietario = proprietarios.find(p => p.id === animal.proprietarioId);
                    return (
                      <option key={animal.id} value={animal.id}>
                        {animal.nome} - {proprietario?.nome}
                      </option>
                    );
                  })}
                </select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Data e Hora
                  </label>
                  <Input
                    type="datetime-local"
                    value={formData.dataHora}
                    onChange={(e) => setFormData({ ...formData, dataHora: e.target.value })}
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Tipo de Serviço
                  </label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                  >
                    <option value="Castração">Castração</option>
                    <option value="Consulta">Consulta</option>
                    <option value="Vacinação">Vacinação</option>
                    <option value="Cirurgia">Cirurgia</option>
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                  >
                    <option value="agendado">Agendado</option>
                    <option value="confirmado">Confirmado</option>
                    <option value="realizado">Realizado</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Observações
                </label>
                <textarea
                  value={formData.observacoes}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                  placeholder="Observações sobre o agendamento..."
                />
              </div>
            </ModalContent>
            
            <ModalFooter>
              <Button type="button" variant="outline" onClick={handleCloseModal}>
                Cancelar
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                {editingAppointment ? 'Salvar Alterações' : 'Criar Agendamento'}
              </Button>
            </ModalFooter>
          </form>
        </Modal>
      </div>
    </div>
  );
};

export default Appointments;