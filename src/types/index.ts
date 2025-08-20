export interface Message {
  id: string;
  text: string;
  timestamp: Date;
  sender: 'me' | 'other';
  status: 'sent' | 'delivered' | 'read';
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
  online: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: string;
}
