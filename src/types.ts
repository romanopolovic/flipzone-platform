export type UserRole = 'user' | 'vip' | 'moderator' | 'admin';

export interface User {
  id: string;
  email: string;
  displayName: string;
  username: string;
  avatarUrl?: string;
  role: UserRole;
  membershipStatus: 'free' | 'premium' | 'lifetime';
  discordUsername?: string;
  country?: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  description: string;
  rating: number;
  moq: string;
  shippingTime: string;
  contactUrl: string;
  logoUrl?: string;
  isTrusted: boolean;
}

export interface VideoCourse {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: 'Beginner' | 'Advanced' | 'Expert';
  thumbnailUrl: string;
  videoUrl?: string;
}

export interface NavItem {
  name: string;
  href: string;
  icon: any;
}
