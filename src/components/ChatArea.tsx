import React, { useState, useEffect, useRef } from "react";
import { Send, FileText, Check, CheckCheck, ShieldCheck, ArrowLeft } from "lucide-react";
import { Contact, Message } from "../types";

interface ChatAreaProps {
  contact: Contact | null;
  onBack?: () => void;
}

export function ChatArea({ contact, onBack }: ChatAreaProps) {
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load mock messages when a contact is selected
  useEffect(() => {
    if (contact) {
      setMessages([
        {
          id: "1",
          text: "Boa tarde! Gostaria de saber mais sobre a assessoria.",
          sender: "contact",
          timestamp: "14:30",
          status: "read",
        },
        {
          id: "2",
          text: "Olá, " + contact.name + "! Prazer em falar com você.",
          sender: "me",
          timestamp: "14:32",
          status: "read",
        },
      ]);
    } else {
      setMessages([]);
    }
  }, [contact?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !contact) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: "me",
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "sent",
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");

    // Simulate webhook response/status update
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === newMsg.id ? { ...m, status: "delivered" } : m,
        ),
      );

      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) => (m.id === newMsg.id ? { ...m, status: "read" } : m)),
        );
      }, 2000);
    }, 1000);
  };

  const handleSendTemplate = () => {
    if (!contact) return;
    const templateMsg: Message = {
      id: Date.now().toString(),
      text: `Olá ${contact.name}! Sou da Desata Assessoria. Como posso ajudar com sua documentação hoje?`,
      sender: "me",
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "sent",
    };
    setMessages([...messages, templateMsg]);
  };

  if (!contact) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background text-muted-foreground p-8 text-center">
        <div className="w-20 h-20 bg-card text-card-foreground rounded-full flex items-center justify-center shadow-sm mb-4 border border-border">
          <ShieldCheck size={32} className="text-primary" />
        </div>
        <h2 className="text-xl font-hanken font-medium text-primary mb-2">
          Ambiente Seguro Desata
        </h2>
        <p className="max-w-md text-sm">
          Selecione um contato na lateral para iniciar o atendimento. Todas as
          comunicações utilizam a API Oficial do WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative">
      {/* Chat Header */}
      <div className="h-16 px-4 md:px-6 bg-card text-card-foreground border-b border-border flex items-center justify-between shadow-sm z-10 shrink-0">
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={onBack}
            className="md:hidden p-2 -ml-2 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold overflow-hidden shrink-0">
            {contact.avatar ? (
              <img
                src={contact.avatar}
                alt={contact.name}
                className="w-full h-full object-cover"
              />
            ) : (
              contact.name.charAt(0)
            )}
          </div>
          <div>
            <h2 className="font-medium text-primary font-hanken leading-tight">
              {contact.name}
            </h2>
            <p className="text-xs text-muted-foreground">{contact.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-muted border border-border text-foreground px-3 py-1.5 rounded-full shadow-sm">
          <ShieldCheck size={14} className="text-primary" />
          <span className="text-xs font-medium tracking-wide">
            Conexão Oficial via Meta API - Protegida contra bloqueios
          </span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[70%] rounded-lg px-4 py-2 shadow-sm relative ${
                msg.sender === "me"
                  ? "bg-support text-foreground rounded-tr-sm"
                  : "bg-card text-card-foreground border border-border text-foreground rounded-tl-sm"
              }`}
            >
              <p className="text-sm pb-3">{msg.text}</p>
              <div className="absolute right-2 bottom-1 flex items-center gap-1">
                <span className="text-[10px] text-muted-foreground">
                  {msg.timestamp}
                </span>
                {msg.sender === "me" && (
                  <span
                    className={
                      msg.status === "read" ? "text-blue-500" : "text-muted-foreground"
                    }
                  >
                    {msg.status === "sent" ? (
                      <Check size={14} />
                    ) : (
                      <CheckCheck size={14} />
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="bg-card text-card-foreground border-t border-border p-4 shrink-0">
        <div className="mb-2 flex gap-2">
          <button
            type="button"
            onClick={handleSendTemplate}
            className="text-xs flex items-center gap-1 bg-muted hover:bg-muted text-primary px-3 py-1.5 rounded-full border border-border transition-colors"
            title="Enviar template pré-aprovado pela Meta"
          >
            <FileText size={12} />
            Template: Apresentação
          </button>
        </div>
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Digite uma mensagem..."
            className="flex-1 bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="bg-primary text-white rounded-lg px-5 py-3 hover:bg-opacity-90 transition-colors disabled:opacity-50 flex items-center justify-center shadow-md"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
