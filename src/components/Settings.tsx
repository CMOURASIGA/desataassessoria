import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Bell, Key, Save, CheckCircle } from 'lucide-react';

export function Settings() {
  const [formData, setFormData] = useState({
    wabaId: '',
    phoneNumberId: '',
    accessToken: '',
    verifyToken: 'DESATA_WEBHOOK_2026'
  });

  const [notificationStatus, setNotificationStatus] = useState<NotificationPermission>('default');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationStatus(Notification.permission);
    }
  }, []);

  const handleRequestNotifications = async () => {
    if (!('Notification' in window)) {
      alert('Seu navegador não suporta notificações.');
      return;
    }
    
    // Most browsers require the user to interact with the page before asking for permission.
    // That's why this is triggered by a button click.
    const permission = await Notification.requestPermission();
    setNotificationStatus(permission);

    if (permission === 'granted') {
      new Notification('Desata Assessoria', {
        body: 'Notificações ativadas com sucesso! Você receberá alertas de novas mensagens.',
        icon: 'https://imgur.com/RcNSnlE.png'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    // In a real application, you would send these to your backend server to store securely
    // Never expose 'accessToken' in the public frontend if it can be avoided,
    // though this is just a prototype interface.
  };

  return (
    <div className="p-6 md:p-8 h-full overflow-y-auto bg-background ">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary/10  rounded-lg text-primary ">
            <SettingsIcon size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-hanken font-bold text-primary ">Configurações do Sistema</h1>
            <p className="text-muted-foreground  text-sm">Gerencie sua integração com a API da Meta e alertas.</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Notifications Section */}
          <div className="bg-card text-card-foreground  rounded-xl shadow-sm border border-border  overflow-hidden p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="text-primary" size={20} />
              <h2 className="text-lg font-hanken font-bold text-primary ">Notificações Push</h2>
            </div>
            <p className="text-sm text-foreground  mb-6 max-w-2xl">
              Para receber alertas no smartphone (iOS ou Android), adicione este sistema à tela inicial (PWA) e ative as permissões. Assim, você saberá instantaneamente quando um cliente enviar mensagem.
            </p>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted  md:bg-muted rounded-lg border border-border  gap-4">
              <div>
                <span className="block text-sm font-medium text-foreground ">Status das Notificações</span>
                <span className={`text-xs ${notificationStatus === 'granted' ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                  {notificationStatus === 'granted' ? 'Ativo e permitido' : notificationStatus === 'denied' ? 'Bloqueado pelo usuário' : 'Aguardando permissão'}
                </span>
              </div>
              <button 
                onClick={handleRequestNotifications}
                disabled={notificationStatus === 'granted'}
                className="bg-card text-card-foreground  border border-primary  text-primary  text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary hover:text-white  transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
              >
                {notificationStatus === 'granted' ? 'Notificações Ativas' : 'Habilitar Alertas'}
              </button>
            </div>
          </div>

          {/* WhatsApp API Section */}
          <div className="bg-card text-card-foreground  rounded-xl shadow-sm border border-border  overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Key className="text-blue-500 " size={20} />
                <h2 className="text-lg font-hanken font-bold text-primary ">Credenciais WhatsApp (Meta API)</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm font-medium text-foreground ">Token de Acesso Temporário / Permanente</label>
                  <input 
                    type="password" 
                    placeholder="EAA..."
                    className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors font-mono text-sm  "
                    value={formData.accessToken}
                    onChange={(e) => setFormData({...formData, accessToken: e.target.value})}
                  />
                  <p className="text-xs text-muted-foreground  mt-1">Token fornecido pelo painel de desenvolvedor da Meta.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground ">Identificação do Número (Phone Number ID)</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors font-mono text-sm  "
                    value={formData.phoneNumberId}
                    onChange={(e) => setFormData({...formData, phoneNumberId: e.target.value})}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground ">WhatsApp Business Account ID</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors font-mono text-sm  "
                    value={formData.wabaId}
                    onChange={(e) => setFormData({...formData, wabaId: e.target.value})}
                  />
                </div>

                <div className="space-y-1 md:col-span-2 mt-4 pt-4 border-t border-border ">
                  <label className="text-sm font-medium text-foreground ">Webhook Verify Token (Para confirmar callbacks)</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-border  rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors font-mono text-sm bg-muted  "
                    value={formData.verifyToken}
                    onChange={(e) => setFormData({...formData, verifyToken: e.target.value})}
                  />
                  <p className="text-xs text-muted-foreground  mt-1">Este é o token que você deve configurar no Meta App for Webhooks.</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border  flex justify-end items-center gap-4">
                {saved && (
                  <div className="flex items-center gap-1 text-primary text-sm font-medium animate-in fade-in">
                    <CheckCircle size={16} />
                    <span>Configurações Salvas</span>
                  </div>
                )}
                <button 
                  type="submit"
                  className="bg-primary  text-white font-medium px-6 py-2.5 rounded-lg hover:bg-opacity-90  transition-colors flex items-center gap-2"
                >
                  <Save size={18} />
                  Salvar Credenciais
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
