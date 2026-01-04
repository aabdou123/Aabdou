
export type UserRole = 'ARTISAN' | 'CLIENT' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  profession?: string;
  location: string;
  avatar: string;
  rating?: number;
  phone?: string;
  bio?: string;
  verified?: boolean;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Review {
  id: string;
  author: User;
  rating: number;
  text: string;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  timestamp: string;
}
