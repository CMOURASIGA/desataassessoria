import React, { useState } from 'react';
import { ContactList } from './ContactList';
import { ChatArea } from './ChatArea';
import { Contact } from '../types';

const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Roberto Almeida',
    phone: '+55 11 98765-4321',
    lastMessage: 'Vou enviar os documentos hoje.',
    lastMessageTime: '14:30',
    unreadCount: 2,
  },
  {
    id: '2',
    name: 'Juliana Costa',
    phone: '+55 11 91234-5678',
    lastMessage: 'Boa tarde!',
    lastMessageTime: 'Ontem',
    unreadCount: 0,
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    phone: '+55 11 99999-8888',
    lastMessage: 'Ok, combinado.',
    lastMessageTime: 'Ontem',
    unreadCount: 0, 
  }
];

export function ChatView() {
  const [activeContactId, setActiveContactId] = useState<string | null>(null);
  const activeContact = MOCK_CONTACTS.find(c => c.id === activeContactId) || null;

  return (
    <div className="h-full w-full flex overflow-hidden relative">
      <div className={`w-full md:w-[320px] shrink-0 border-r border-border bg-card text-card-foreground ${activeContactId ? 'hidden md:flex' : 'flex'} flex-col h-full`}>
        <ContactList 
          contacts={MOCK_CONTACTS} 
          activeContactId={activeContactId} 
          onSelectContact={setActiveContactId} 
        />
      </div>
      
      <div className={`w-full flex-1 flex-col h-full bg-background ${!activeContactId ? 'hidden md:flex' : 'flex'}`}>
        <ChatArea 
          contact={activeContact} 
          onBack={() => setActiveContactId(null)} 
        />
      </div>
    </div>
  );
}
