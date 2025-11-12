// Game Types
export interface Game {
  id: string;
  name: string;
  image: string;
  category: string;
  rating: number;
  popular: boolean;
  discount?: number;
  originalPrice?: string;
  currentPrice: string;
  sold: number;
  description?: string;
  publisher?: string;
}

// User Types
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  balance: number;
  loyaltyPoints: number;
  createdAt: string;
}

// Review Types
export interface Review {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  gameId: string;
  images?: string[];
}

// Top Up Types
export interface TopUpOption {
  id: string;
  amount: string;
  price: string;
  priceNumber: number;
  bonus?: string;
  popular?: boolean;
  discount?: number;
}

// Transaction Types
export interface Transaction {
  id: string;
  userId: string;
  gameId: string;
  gameName: string;
  topUpOption: TopUpOption;
  totalPrice: number;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  createdAt: string;
  completedAt?: string;
  invoiceUrl?: string;
}

// Cart Types
export interface CartItem {
  game: Game;
  topUpOption: TopUpOption;
  quantity: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

// Payment Method Types
export interface PaymentMethod {
  id: string;
  name: string;
  type: 'bank' | 'ewallet' | 'qris' | 'credit_card';
  icon: string;
  fee: number;
  isActive: boolean;
}

// Promo Types
export interface Promo {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  minPurchase: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit: number;
  usageCount: number;
  isActive: boolean;
}

// Filter & Sort Types
export type SortOption = 'popular' | 'price-low' | 'price-high' | 'rating' | 'newest';

export interface FilterOptions {
  category: string;
  priceRange: [number, number];
  rating: number;
  hasDiscount: boolean;
}
