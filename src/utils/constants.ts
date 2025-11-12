// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// App Configuration
export const APP_NAME = 'TopUpGaming';
export const APP_DESCRIPTION = 'Marketplace Gaming Terpercaya';

// Categories
export const CATEGORIES = [
  'Semua',
  'MOBA',
  'Battle Royale',
  'RPG',
  'FPS',
  'Strategy',
  'Racing',
  'Sports',
  'Card Game',
] as const;

// Sort Options
export const SORT_OPTIONS = [
  { value: 'popular', label: 'Paling Populer' },
  { value: 'newest', label: 'Terbaru' },
  { value: 'price-low', label: 'Harga Terendah' },
  { value: 'price-high', label: 'Harga Tertinggi' },
  { value: 'rating', label: 'Rating Tertinggi' },
] as const;

// Payment Methods
export const PAYMENT_METHODS = [
  {
    id: 'bca',
    name: 'BCA Virtual Account',
    type: 'bank',
    icon: '🏦',
    fee: 0,
  },
  {
    id: 'mandiri',
    name: 'Mandiri Virtual Account',
    type: 'bank',
    icon: '🏦',
    fee: 0,
  },
  {
    id: 'gopay',
    name: 'GoPay',
    type: 'ewallet',
    icon: '💳',
    fee: 0,
  },
  {
    id: 'ovo',
    name: 'OVO',
    type: 'ewallet',
    icon: '💳',
    fee: 0,
  },
  {
    id: 'dana',
    name: 'DANA',
    type: 'ewallet',
    icon: '💳',
    fee: 0,
  },
  {
    id: 'qris',
    name: 'QRIS',
    type: 'qris',
    icon: '📱',
    fee: 0,
  },
] as const;

// Transaction Status
export const TRANSACTION_STATUS = {
  pending: { label: 'Menunggu Pembayaran', color: 'yellow' },
  processing: { label: 'Diproses', color: 'blue' },
  completed: { label: 'Selesai', color: 'green' },
  failed: { label: 'Gagal', color: 'red' },
  refunded: { label: 'Dikembalikan', color: 'gray' },
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  CART: 'cart',
  THEME: 'theme',
  LANGUAGE: 'language',
} as const;

// Pagination
export const ITEMS_PER_PAGE = 12;

// Rating Stars
export const MAX_RATING = 5;

// Image Placeholder
export const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x225?text=Game+Image';
