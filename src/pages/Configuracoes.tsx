import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button } from '@/components/ui';
import { Save, Key, MessageSquare, Mail, Eye, EyeOff, TestTube } from 'lucide-react';


interface ConfigData {
  openai: {
    apiKey: string;
    model: string;
    temperature: number;
    maxTokens: number;
  };
  sms: {
    provider: string;
    apiKey: string;
    sender: string;
    templates: {
      agendamento: string;
      lembrete: string;
      confirmacao: string;
      cancelamento: string;
    };
  };
  smtp: {
    host: string;
    port: number;
    username: string;
    password: string;
    secure: boolean;
    from: string;
  };
}

const Configuracoes: React.FC = () => {
  const [showPasswords, setShowPasswords] = useState({
    openai: false,
    sms: false,
    smtp: false
  });
  
  const [config, setConfig] = useState<ConfigData>({
    openai: {
      apiKey: '',
      model: 'gpt-3.5-turbo',
      temperature: 0.7,
      maxTokens: 1000
    },
    sms: {
      provider: 'twilio',
      apiKey: '',
      sender: '+5511999999999',
      templates: {
        agendamento: 'Olá {nome}, seu agendamento para castração do {animal} foi confirmado para {data} às {hora}.',
        lembrete: 'Lembrete: Amanhã você tem agendamento para castração do {animal} às {hora}. Local: {endereco}',
        confirmacao: 'Castração do {animal} realizada com sucesso! Acompanhe as orientações pós-cirúrgicas.',
        cancelamento: 'Seu agendamento para castração do {animal} em {data} foi cancelado. Entre em contato para reagendar.'
      }
    },
    smtp: {
      host: 'smtp.gmail.com',
      port: 587,
      username: '',
      password: '',
      secure: true,
      from: 'sistema@castracao.com'
    }
  });

  const handleSave = (section: keyof ConfigData) => {
    // Simular salvamento
    console.log(`Salvando configurações de ${section}:`, config[section]);
    // Aqui você implementaria a lógica real de salvamento
  };

  const testConnection = (section: keyof ConfigData) => {
    console.log(`Testando conexão ${section}`);
    // Implementar teste de conexão
  };

  const togglePasswordVisibility = (section: keyof typeof showPasswords) => {
    setShowPasswords(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Configurações do Sistema
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configure as integrações e parâmetros do sistema
        </p>
      </div>

      {/* OpenAI Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5 text-blue-500" />
            Configurações OpenAI
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">API Key</label>
              <div className="relative">
                <Input
                  type={showPasswords.openai ? 'text' : 'password'}
                  value={config.openai.apiKey}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    openai: { ...prev.openai, apiKey: e.target.value }
                  }))}
                  placeholder="sk-..."
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('openai')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showPasswords.openai ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Modelo</label>
              <select
                value={config.openai.model}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  openai: { ...prev.openai, model: e.target.value }
                }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Temperature</label>
              <Input
                type="number"
                min="0"
                max="2"
                step="0.1"
                value={config.openai.temperature}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  openai: { ...prev.openai, temperature: parseFloat(e.target.value) }
                }))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Max Tokens</label>
              <Input
                type="number"
                value={config.openai.maxTokens}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  openai: { ...prev.openai, maxTokens: parseInt(e.target.value) }
                }))}
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button onClick={() => handleSave('openai')}>
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
            <Button variant="outline" onClick={() => testConnection('openai')}>
              <TestTube className="w-4 h-4 mr-2" />
              Testar Conexão
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SMS Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-green-500" />
            Configurações SMS
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Provedor</label>
              <select
                value={config.sms.provider}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  sms: { ...prev.sms, provider: e.target.value }
                }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="twilio">Twilio</option>
                <option value="zenvia">Zenvia</option>
                <option value="totalvoice">TotalVoice</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">API Key</label>
              <div className="relative">
                <Input
                  type={showPasswords.sms ? 'text' : 'password'}
                  value={config.sms.apiKey}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    sms: { ...prev.sms, apiKey: e.target.value }
                  }))}
                  placeholder="API Key do provedor"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('sms')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showPasswords.sms ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Remetente</label>
              <Input
                value={config.sms.sender}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  sms: { ...prev.sms, sender: e.target.value }
                }))}
                placeholder="+5511999999999"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Templates de SMS</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Agendamento</label>
                <textarea
                  value={config.sms.templates.agendamento}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    sms: {
                      ...prev.sms,
                      templates: { ...prev.sms.templates, agendamento: e.target.value }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Lembrete</label>
                <textarea
                  value={config.sms.templates.lembrete}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    sms: {
                      ...prev.sms,
                      templates: { ...prev.sms.templates, lembrete: e.target.value }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Confirmação</label>
                <textarea
                  value={config.sms.templates.confirmacao}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    sms: {
                      ...prev.sms,
                      templates: { ...prev.sms.templates, confirmacao: e.target.value }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Cancelamento</label>
                <textarea
                  value={config.sms.templates.cancelamento}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    sms: {
                      ...prev.sms,
                      templates: { ...prev.sms.templates, cancelamento: e.target.value }
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows={3}
                />
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button onClick={() => handleSave('sms')}>
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
            <Button variant="outline" onClick={() => testConnection('sms')}>
              <TestTube className="w-4 h-4 mr-2" />
              Testar SMS
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SMTP Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-purple-500" />
            Configurações SMTP
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Servidor SMTP</label>
              <Input
                value={config.smtp.host}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  smtp: { ...prev.smtp, host: e.target.value }
                }))}
                placeholder="smtp.gmail.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Porta</label>
              <Input
                type="number"
                value={config.smtp.port}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  smtp: { ...prev.smtp, port: parseInt(e.target.value) }
                }))}
                placeholder="587"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Usuário</label>
              <Input
                value={config.smtp.username}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  smtp: { ...prev.smtp, username: e.target.value }
                }))}
                placeholder="usuario@gmail.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Senha</label>
              <div className="relative">
                <Input
                  type={showPasswords.smtp ? 'text' : 'password'}
                  value={config.smtp.password}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    smtp: { ...prev.smtp, password: e.target.value }
                  }))}
                  placeholder="Senha do e-mail"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('smtp')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showPasswords.smtp ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">E-mail Remetente</label>
              <Input
                value={config.smtp.from}
                onChange={(e) => setConfig(prev => ({
                  ...prev,
                  smtp: { ...prev.smtp, from: e.target.value }
                }))}
                placeholder="sistema@castracao.com"
              />
            </div>
            
            <div className="flex items-center">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={config.smtp.secure}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    smtp: { ...prev.smtp, secure: e.target.checked }
                  }))}
                  className="mr-2"
                />
                Conexão Segura (TLS/SSL)
              </label>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button onClick={() => handleSave('smtp')}>
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
            <Button variant="outline" onClick={() => testConnection('smtp')}>
              <TestTube className="w-4 h-4 mr-2" />
              Testar E-mail
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Configuracoes;