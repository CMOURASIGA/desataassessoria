import React from "react";
import { Search } from "lucide-react";
import { Contact } from "../types";

interface ContactListProps {
  contacts: Contact[];
  activeContactId: string | null;
  onSelectContact: (id: string) => void;
}

export function ContactList({
  contacts,
  activeContactId,
  onSelectContact,
}: ContactListProps) {
  return (
    <div className="w-[300px] bg-card text-card-foreground border-r border-border flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Buscar contatos..."
            className="w-full bg-muted border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {contacts.map((contact) => (
          <button
            key={contact.id}
            onClick={() => onSelectContact(contact.id)}
            className={`w-full text-left p-4 border-b border-border flex items-center gap-3 transition-colors ${
              activeContactId === contact.id
                ? "bg-muted border-l-4 border-l-primary"
                : "hover:bg-muted/50 border-l-4 border-l-transparent"
            }`}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-lg overflow-hidden shrink-0">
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
              {contact.unreadCount > 0 && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-white">
                  {contact.unreadCount}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-medium text-foreground truncate">
                  {contact.name}
                </span>
                {contact.lastMessageTime && (
                  <span
                    className={`text-xs ${contact.unreadCount > 0 ? "text-primary font-medium" : "text-muted-foreground"}`}
                  >
                    {contact.lastMessageTime}
                  </span>
                )}
              </div>
              {contact.lastMessage && (
                <p
                  className={`text-sm truncate ${contact.unreadCount > 0 ? "text-foreground font-medium" : "text-muted-foreground"}`}
                >
                  {contact.lastMessage}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
