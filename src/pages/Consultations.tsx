import React, { useState } from 'react';
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Modal, ModalHeader, ModalContent, ModalFooter } from '@/components/ui';
import { useAppStore } from '@/store/useAppStore';
import { Consulta } from '@/types';
import { Stethoscope, Plus, Search, Edit, Trash2, User } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

const Consultations: React.FC = () => {
  const { 
    consultas, 
    addConsulta, 
    updateConsulta, 
    deleteConsulta, 
    animais, 
    proprietarios 
  } = useAppStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConsultation, setEditingConsultation] = useState<Consulta | null>(null);
  const [formData, setFormData] = useState({
    animalId: '',
    dataConsulta: '',
    horaConsulta: '',
    tipo: '',
    diagnostico: '',
    tratamento: '',
    observacoes: '',
    valor: ''
  });

  const filteredConsultations = consultas.filter(consultation => {
    const animal = animais.find(a => a.id === consultation.animalId);
    const proprietario = proprietarios.find(p => p.id === consultation.proprietarioId);
    const matchesSearch = 
      animal?.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proprietario?.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultation.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultation.diagnostico?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const handleOpenModal = (consultation?: Consulta) => {
    if (consultation) {
      setEditingConsultation(consultation);
      const date = new Date(consultation.dataHora);
      setFormData({
        animalId: consultation.animalId,
        dataConsulta: date.toISOString().split('T')[0],
        horaConsulta: date.toTimeString().slice(0, 5),
        tipo: consultation.tipo,
        diagnostico: consultation.diagnostico || '',
        tratamento: consultation.tratamento || '',
        observacoes: consultation.observacoes || '',
        valor: consultation.valor.toString()
      });
    } else {
      setEditingConsultation(null);
      setFormData({
        animalId: '',
        dataConsulta: '',
        horaConsulta: '',
        tipo: '',
        diagnostico: '',
        tratamento: '',
        observacoes: '',
        valor: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingConsultation(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const animal = animais.find(a => a.id === formData.animalId);
    const proprietario = proprietarios.find(p => p.id === animal?.proprietarioId);
    
    if (!animal || !proprietario) {
      alert('Animal ou proprietário não encontrado!');
      return;
    }
    
    const dateTime = new Date(`${formData.dataConsulta}T${formData.horaConsulta}:00`);
    
    const consultationData = {
      animalId: formData.animalId,
      proprietarioId: animal.proprietarioId,
      dataHora: dateTime,
      tipo: formData.tipo,
      diagnostico: formData.diagnostico,
      tratamento: formData.tratamento,
      observacoes: formData.observacoes,
      valor: parseFloat(formData.valor) || 0,
      status: 'concluida' as const,
      veterinarioId: '1' // ID padrão do veterinário
    };

    if (editingConsultation) {
      updateConsulta(editingConsultation.id, consultationData);
    } else {
      addConsulta(consultationData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta consulta?')) {
      deleteConsulta(id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gerenciamento de Consultas
          </h1>
          <p className="text-gray-600">
            Gerencie o histórico de consultas veterinárias
          </p>
        </div>
        <Button onClick={() => handleOpenModal()} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nova Consulta
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por animal, proprietário, motivo ou diagnóstico..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Consultations List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredConsultations.map((consultation) => (
          <Card key={consultation.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-green-600" />
                  <span className="truncate">{animais.find(a => a.id === consultation.animalId)?.nome || 'Animal não encontrado'}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenModal(consultation)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(consultation.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-green-600">
                    R$ {consultation.valor.toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-600">
                    {formatDateTime(consultation.dataHora)}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="h-4 w-4" />
                    <span>{consultation.proprietario?.nome || 'Proprietário não encontrado'}</span>
                  </div>
                  
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="font-medium text-blue-900 mb-1">Tipo de Consulta:</div>
                    <div className="text-blue-800">{consultation.tipo}</div>
                  </div>
                  
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="font-medium text-green-900 mb-1">Diagnóstico:</div>
                    <div className="text-green-800">{consultation.diagnostico}</div>
                  </div>
                  
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="font-medium text-purple-900 mb-1">Tratamento:</div>
                    <div className="text-purple-800">{consultation.tratamento}</div>
                  </div>
                  
                  {consultation.observacoes && (
                    <div className="text-gray-600 text-xs bg-gray-50 p-2 rounded">
                      <strong>Observações:</strong> {consultation.observacoes}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredConsultations.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Stethoscope className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhuma consulta encontrada
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm 
                ? 'Tente ajustar os termos de busca' 
                : 'Comece registrando a primeira consulta'
              }
            </p>
            {!searchTerm && (
              <Button onClick={() => handleOpenModal()}>
                Registrar Consulta
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} size="lg">
        <form onSubmit={handleSubmit}>
          <ModalHeader>
            <h2 className="text-xl font-semibold">
              {editingConsultation ? 'Editar Consulta' : 'Nova Consulta'}
            </h2>
          </ModalHeader>
          
          <ModalContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Animal
              </label>
              <select
                value={formData.animalId}
                onChange={(e) => setFormData({ ...formData, animalId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <Input
                label="Data da Consulta"
                type="date"
                value={formData.dataConsulta}
                onChange={(e) => setFormData({ ...formData, dataConsulta: e.target.value })}
                required
              />
              
              <Input
                label="Horário"
                type="time"
                value={formData.horaConsulta}
                onChange={(e) => setFormData({ ...formData, horaConsulta: e.target.value })}
                required
              />
            </div>
            
            <Input
              label="Valor da Consulta (R$)"
              type="number"
              step="0.01"
              min="0"
              value={formData.valor}
              onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo da Consulta
              </label>
              <textarea
                value={formData.tipo}
                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Descreva o tipo da consulta..."
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Diagnóstico
              </label>
              <textarea
                value={formData.diagnostico}
                onChange={(e) => setFormData({ ...formData, diagnostico: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Diagnóstico do veterinário..."
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tratamento Prescrito
              </label>
              <textarea
                value={formData.tratamento}
                onChange={(e) => setFormData({ ...formData, tratamento: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Tratamento e medicações prescritas..."
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações Adicionais
              </label>
              <textarea
                value={formData.observacoes}
                onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Observações adicionais sobre a consulta..."
              />
            </div>
          </ModalContent>
          
          <ModalFooter>
            <Button type="button" variant="outline" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button type="submit">
              {editingConsultation ? 'Salvar Alterações' : 'Registrar Consulta'}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
};

export default Consultations;