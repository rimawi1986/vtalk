export interface User {
  id: string;
  name: string;
  email?: string;
  avatar: string;
  country: string;
  language: string;
  bio?: string;
  friends?: string[];
}

export interface Post {
  id: string;
  author: User;
  content: {
    text: string; // Max 3 words
    mediaType: 'video' | 'audio';
    mediaUrl: string;
  };
  timestamp: Date;
  likes: number;
  comments: Comment[];
  language: string;
  country: string;
}

export interface Comment {
  id: string;
  author: User;
  content: {
    symbols?: string; // Emoji/symbols allowed
    mediaType: 'video' | 'audio';
    mediaUrl: string;
  };
  timestamp: Date;
  likes: number;
}

export interface Message {
  id: string;
  sender: User;
  recipient: User;
  content: {
    mediaType: 'video' | 'audio';
    mediaUrl: string;
  };
  timestamp: Date;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: Message;
  messages: Message[];
}