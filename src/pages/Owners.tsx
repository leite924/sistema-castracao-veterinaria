import React, { useState } from 'react';
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Modal, ModalHeader, ModalContent, ModalFooter } from '@/components/ui';
import { useAppStore } from '@/store/useAppStore';
import { Proprietario } from '@/types';
import { Users, Plus, Search, Edit, Trash2, Phone, Mail, MapPin, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const Owners: React.FC = () => {
  const { proprietarios, addProprietario, updateProprietario, deleteProprietario, animais } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOwner, setEditingOwner] = useState<Proprietario | null>(null);
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    telefone: '',
    email: '',
    endereco: '',
    bairro: '',
    cidade: '',
    cep: ''
  });

  const filteredOwners = proprietarios.filter(owner =>
    owner.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    owner.cpf.includes(searchTerm) ||
    owner.telefone.includes(searchTerm) ||
    owner.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (owner?: Proprietario) => {
    if (owner) {
      setEditingOwner(owner);
      setFormData({
        nome: owner.nome,
        cpf: owner.cpf,
        telefone: owner.telefone,
        email: owner.email,
        endereco: owner.endereco,
        bairro: owner.bairro,
        cidade: owner.cidade,
        cep: owner.cep
      });
    } else {
      setEditingOwner(null);
      setFormData({
        nome: '',
        cpf: '',
        telefone: '',
        email: '',
        endereco: '',
        bairro: '',
        cidade: '',
        cep: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingOwner(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const ownerData = {
      ...formData,
      dataCadastro: editingOwner?.dataCadastro || new Date()
    };

    if (editingOwner) {
      updateProprietario(editingOwner.id, ownerData);
    } else {
      addProprietario(ownerData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    const ownerAnimals = animais.filter(animal => animal.proprietarioId === id);
    
    if (ownerAnimals.length > 0) {
      alert(`Não é possível excluir este proprietário pois ele possui ${ownerAnimals.length} animal(is) cadastrado(s).`);
      return;
    }
    
    if (window.confirm('Tem certeza que deseja excluir este proprietário?')) {
      deleteProprietario(id);
    }
  };

  const getOwnerAnimalsCount = (proprietarioId: string) => {
    return animais.filter(animal => animal.proprietarioId === proprietarioId).length;
  };

  const formatCPF = (cpf: string) => {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const formatPhone = (phone: string) => {
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gerenciamento de Proprietários
          </h1>
          <p className="text-gray-600">
            Cadastre e gerencie os proprietários dos animais
          </p>
        </div>
        <Button onClick={() => handleOpenModal()} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Novo Proprietário
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por nome, CPF, telefone ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Owners List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOwners.map((owner) => (
          <Card key={owner.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  <span className="truncate">{owner.nome}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenModal(owner)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(owner.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="font-medium">CPF:</span>
                  <span>{formatCPF(owner.cpf)}</span>
                </div>
                
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{formatPhone(owner.telefone)}</span>
                </div>
                
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{owner.email}</span>
                </div>
                
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="text-xs">
                    <div>{owner.endereco}</div>
                    <div>{owner.bairro}, {owner.cidade}</div>
                    <div>CEP: {owner.cep}</div>
                  </div>
                </div>
                
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(owner.dataCadastro)}</span>
                    </div>
                    <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {getOwnerAnimalsCount(owner.id)} animal(is)
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOwners.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum proprietário encontrado
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? 'Tente ajustar os termos de busca' : 'Comece cadastrando o primeiro proprietário'}
            </p>
            {!searchTerm && (
              <Button onClick={() => handleOpenModal()}>
                Cadastrar Proprietário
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
              {editingOwner ? 'Editar Proprietário' : 'Novo Proprietário'}
            </h2>
          </ModalHeader>
          
          <ModalContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nome Completo"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                required
              />
              
              <Input
                label="CPF"
                value={formData.cpf}
                onChange={(e) => setFormData({ ...formData, cpf: e.target.value.replace(/\D/g, '') })}
                placeholder="00000000000"
                maxLength={11}
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Telefone"
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value.replace(/\D/g, '') })}
                placeholder="11999999999"
                maxLength={11}
                required
              />
              
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            
            <Input
              label="Endereço"
              value={formData.endereco}
              onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
              required
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Bairro"
                value={formData.bairro}
                onChange={(e) => setFormData({ ...formData, bairro: e.target.value })}
                required
              />
              
              <Input
                label="Cidade"
                value={formData.cidade}
                onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                required
              />
              
              <Input
                label="CEP"
                value={formData.cep}
                onChange={(e) => setFormData({ ...formData, cep: e.target.value.replace(/\D/g, '') })}
                placeholder="00000000"
                maxLength={8}
                required
              />
            </div>
          </ModalContent>
          
          <ModalFooter>
            <Button type="button" variant="outline" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button type="submit">
              {editingOwner ? 'Salvar Alterações' : 'Cadastrar Proprietário'}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
};

export default Owners;