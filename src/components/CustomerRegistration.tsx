import React, { useState } from 'react';
import { Save, UserPlus } from 'lucide-react';

export function CustomerRegistration() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    document: '',
    serviceType: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Cliente cadastrado com sucesso! (Protótipo)');
    setFormData({ name: '', phone: '', email: '', document: '', serviceType: '' });
  };

  return (
    <div className="p-6 md:p-8 h-full overflow-y-auto bg-background ">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary/10  rounded-lg text-primary ">
            <UserPlus size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-hanken font-bold text-primary ">Cadastrar Cliente</h1>
            <p className="text-muted-foreground  text-sm">Adicione um novo cliente e inicie a assessoria.</p>
          </div>
        </div>

        <div className="bg-card text-card-foreground  rounded-xl shadow-sm border border-border  overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground ">Nome Completo</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: João da Silva"
                  className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors  "
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground ">WhatsApp</label>
                <input 
                  type="tel" 
                  required
                  placeholder="(11) 99999-9999"
                  className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors  "
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground ">E-mail</label>
                <input 
                  type="email" 
                  placeholder="joao@exemplo.com"
                  className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors  "
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground ">CPF / CNPJ</label>
                <input 
                  type="text" 
                  required
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors  "
                  value={formData.document}
                  onChange={(e) => setFormData({...formData, document: e.target.value})}
                />
              </div>
              
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-foreground ">Tipo de Serviço</label>
                <select 
                  className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors bg-card text-card-foreground  "
                  value={formData.serviceType}
                  onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                  required
                >
                  <option value="" disabled>Selecione um serviço...</option>
                  <option value="assessoria_completa">Assessoria Completa</option>
                  <option value="renegociacao_dividas">Renegociação de Dívidas</option>
                  <option value="limpa_nome">Limpa Nome</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                type="submit"
                className="bg-primary  text-white font-medium px-6 py-2.5 rounded-lg hover:bg-opacity-90  transition-colors flex items-center gap-2"
              >
                <Save size={18} />
                Salvar Cliente
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
