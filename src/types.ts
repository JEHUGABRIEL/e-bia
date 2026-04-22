export interface Song {
  id: string;
  title: string;
  duration: string;
  plays: string;
  audioUrl?: string;
}

export interface Artist {
  id: number;
  name: string;
  genre: string;
  listeners: string;
  image: string;
  location: string;
  bio?: string;
  discography?: Song[];
  likesCount?: number;
  socials?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface Playlist {
  id: string;
  name: string;
  userId: string;
  songIds: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'release' | 'event' | 'system';
  read: boolean;
  createdAt: any;
}

export interface ForumCategory {
  id: string;
  name: string;
  description?: string;
  order?: number;
}

export interface ForumThread {
  id: string;
  categoryId: string;
  authorId: string;
  authorName: string;
  title: string;
  content: string;
  createdAt: any;
  replyCount?: number;
}

export interface ForumPost {
  id: string;
  threadId: string;
  authorId: string;
  authorName: string;
  authorPhoto?: string;
  content: string;
  createdAt: any;
}

export interface VirtualConcert {
  id: string;
  title: string;
  description: string;
  artistId: number;
  artistName: string;
  startTime: any;
  status: 'upcoming' | 'live' | 'ended';
  streamUrl?: string;
  merch?: {
    id: string;
    name: string;
    price: number;
    image: string;
  }[];
}

export interface ChatMessage {
  id: string;
  concertId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: any;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface UserBadge {
  userId: string;
  badgeId: string;
  earnedAt: any;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  unreadBy?: string[];
  lastMessage?: string;
  updatedAt: any;
}

export interface PrivateMessage {
  id: string;
  conversationId: string;
  senderId: string;
  participantIds: string[];
  content: string;
  createdAt: any;
}

export interface PhysicalEvent {
  id: string;
  title: string;
  date: any;
  location: string;
  artistId: number;
  price: number;
  totalTickets?: number;
  soldTickets?: number;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  purchaseDate: any;
  qrCode?: string;
  status: 'valid' | 'used' | 'cancelled';
}
