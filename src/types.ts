export interface Message {
  id: string;
  text: string;
  sender: "me" | "contact";
  timestamp: string;
  status?: "sent" | "delivered" | "read";
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
}
