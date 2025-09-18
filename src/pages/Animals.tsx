import React, { useState } from 'react';
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Modal, ModalHeader, ModalContent, ModalFooter } from '@/components/ui';
import { useAppStore } from '@/store/useAppStore';
import { Animal } from '@/types';
import { PawPrint, Plus, Search, Edit, Trash2, Calendar, User } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const Animals: React.FC = () => {
  const { animais, addAnimal, updateAnimal, deleteAnimal, proprietarios } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);
  const [formData, setFormData] = useState({
    nome: '',
    especie: '',
    raca: '',
    idade: '',
    peso: '',
    sexo: 'Macho' as 'Macho' | 'Fêmea',
    proprietarioId: '',
    observacoes: ''
  });

  const filteredAnimals = animais.filter(animal =>
    animal.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    animal.especie.toLowerCase().includes(searchTerm.toLowerCase()) ||
    animal.raca.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (animal?: Animal) => {
    if (animal) {
      setEditingAnimal(animal);
      setFormData({
        nome: animal.nome,
        especie: animal.especie,
        raca: animal.raca,
        idade: animal.idade.toString(),
        peso: animal.peso.toString(),
        sexo: animal.sexo,
        proprietarioId: animal.proprietarioId,
        observacoes: animal.observacoes || ''
      });
    } else {
      setEditingAnimal(null);
      setFormData({
        nome: '',
        especie: '',
        raca: '',
        idade: '',
        peso: '',
        sexo: 'Macho',
        proprietarioId: '',
        observacoes: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAnimal(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const animalData = {
      nome: formData.nome,
      especie: formData.especie,
      raca: formData.raca,
      idade: parseInt(formData.idade),
      peso: parseFloat(formData.peso),
      sexo: formData.sexo,
      proprietarioId: formData.proprietarioId,
      observacoes: formData.observacoes,
      criadoEm: editingAnimal?.criadoEm || new Date()
    };

    if (editingAnimal) {
      updateAnimal(editingAnimal.id, animalData);
    } else {
      addAnimal(animalData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este animal?')) {
      deleteAnimal(id);
    }
  };

  const getProprietarioName = (proprietarioId: string) => {
    const proprietario = proprietarios.find(p => p.id === proprietarioId);
    return proprietario?.nome || 'Não encontrado';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gerenciamento de Animais
          </h1>
          <p className="text-gray-600">
            Cadastre e gerencie os animais do sistema
          </p>
        </div>
        <Button onClick={() => handleOpenModal()} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Novo Animal
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por nome, espécie ou raça..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Animals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAnimals.map((animal) => (
          <Card key={animal.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PawPrint className="h-5 w-5 text-blue-600" />
                  <span>{animal.nome}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenModal(animal)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(animal.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Espécie:</span>
                  <span className="font-medium">{animal.especie}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Raça:</span>
                  <span className="font-medium">{animal.raca}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Idade:</span>
                  <span className="font-medium">{animal.idade} anos</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Peso:</span>
                  <span className="font-medium">{animal.peso} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sexo:</span>
                  <span className="font-medium">{animal.sexo}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600 mt-3">
                  <User className="h-4 w-4" />
                  <span className="text-xs">{getProprietarioName(animal.proprietarioId)}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span className="text-xs">{formatDate(animal.criadoEm)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAnimals.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <PawPrint className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum animal encontrado
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? 'Tente ajustar os termos de busca' : 'Comece cadastrando o primeiro animal'}
            </p>
            {!searchTerm && (
              <Button onClick={() => handleOpenModal()}>
                Cadastrar Animal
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
              {editingAnimal ? 'Editar Animal' : 'Novo Animal'}
            </h2>
          </ModalHeader>
          
          <ModalContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Proprietário
                </label>
                <select
                  value={formData.proprietarioId}
                  onChange={(e) => setFormData({ ...formData, proprietarioId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Selecione um proprietário</option>
                  {proprietarios.map((proprietario) => (
                    <option key={proprietario.id} value={proprietario.id}>
                      {proprietario.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Espécie"
                value={formData.especie}
                onChange={(e) => setFormData({ ...formData, especie: e.target.value })}
                required
              />
              
              <Input
                label="Raça"
                value={formData.raca}
                onChange={(e) => setFormData({ ...formData, raca: e.target.value })}
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Idade (anos)"
                type="number"
                value={formData.idade}
                onChange={(e) => setFormData({ ...formData, idade: e.target.value })}
                required
              />
              
              <Input
                label="Peso (kg)"
                type="number"
                step="0.1"
                value={formData.peso}
                onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sexo
                </label>
                <select
                  value={formData.sexo}
                  onChange={(e) => setFormData({ ...formData, sexo: e.target.value as 'Macho' | 'Fêmea' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Macho">Macho</option>
                  <option value="Fêmea">Fêmea</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações
              </label>
              <textarea
                value={formData.observacoes}
                onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Observações adicionais sobre o animal..."
              />
            </div>
          </ModalContent>
          
          <ModalFooter>
            <Button type="button" variant="outline" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button type="submit">
              {editingAnimal ? 'Salvar Alterações' : 'Cadastrar Animal'}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
};

export default Animals;