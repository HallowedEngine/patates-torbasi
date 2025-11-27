// User Types
export type UserRole = 'USER' | 'ADMIN' | 'RESTAURANT_OWNER';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// Restaurant Types
export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  coverImage?: string;
  logo?: string;
  address: string;
  phone: string;
  email?: string;
  cuisine: string[];
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  minimumOrder: number;
  deliveryFee: number;
  openingTime?: string;
  closingTime?: string;
  isOpen: boolean;
  latitude?: number;
  longitude?: number;
  district: string;
  city: string;
  createdAt: Date;
  updatedAt: Date;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  description?: string;
  restaurantId: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// MenuItem Types
export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  restaurantId: string;
  categoryId: string;
  isAvailable: boolean;
  isPopular: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'ON_THE_WAY' | 'DELIVERED' | 'CANCELLED';
export type PaymentMethod = 'CASH' | 'CREDIT_CARD' | 'ONLINE';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  restaurantId: string;
  status: OrderStatus;
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryAddress: string;
  deliveryPhone: string;
  deliveryNote?: string;
  paymentMethod: PaymentMethod;
  isPaid: boolean;
  createdAt: Date;
  updatedAt: Date;
  estimatedTime?: Date;
  deliveredAt?: Date;
  items: OrderItem[];
  restaurant?: Restaurant;
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  quantity: number;
  price: number;
  menuItem?: MenuItem;
}

// Review Types
export interface Review {
  id: string;
  userId: string;
  restaurantId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
}

// Favorite Types
export interface Favorite {
  id: string;
  userId: string;
  restaurantId: string;
  createdAt: Date;
}

// Cart Types
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Cart {
  restaurantId: string | null;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

// Filter Types
export interface RestaurantFilters {
  search?: string;
  cuisine?: string[];
  minRating?: number;
  district?: string;
  sortBy?: 'rating' | 'deliveryTime' | 'deliveryFee' | 'minimumOrder';
}
