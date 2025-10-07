// @ts-nocheck
// Re-export all types from both type declaration files
export * from '../types.d';

// Also define types here to ensure they're available
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  isSeller?: boolean;
  isAdmin?: boolean;
  role?: 'user' | 'seller' | 'admin';
  language?: string;
  gstin?: string;
  businessAddress?: string;
  businessName?: string;
  businessType?: string;
  phone?: string;
  preferences?: {
    notifications?: {
      email?: boolean;
      push?: boolean;
      sms?: boolean;
      marketingEmails?: boolean;
    };
    language?: string;
    theme?: string;
  };
}

export interface Message {
  id: number | string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  category: MessageCategory;
  metadata?: any;
}

export type MessageCategory = 
  | 'general' 
  | 'product' 
  | 'order' 
  | 'tracking' 
  | 'sustainability' 
  | 'climate' 
  | 'personal' 
  | 'invoice'
  | 'support'
  | 'account';

export type TabType = 'chat' | 'help' | 'analytics';

export interface ZeroBotResponse {
  answer: string;
  context: MessageCategory;
  confidence: number;
  suggestions: string[];
  metadata: {
    processingTime: number;
    sentiment: 'positive' | 'negative' | 'neutral';
    language: string;
    escalateToHuman?: boolean;
    complexity: 'simple' | 'medium' | 'complex';
    keywords: string[];
    relatedTopics: string[];
    emotion?: 'frustrated' | 'happy' | 'confused' | 'angry' | 'neutral';
    requiresFollowUp?: boolean;
  };
}

export interface ConversationContext {
  userId: string;
  sessionId: string;
  history: Message[];
  currentIntent: string;
  userProfile?: {
    name?: string;
    preferences?: any;
    mood?: string;
    previousQueries?: string[];
  };
  formData?: Record<string, any>;
  stepInProgress?: string;
}

export interface KnowledgeBaseEntry {
  id: string;
  title: string;
  content: string;
  category: MessageCategory;
  keywords: string[];
  language: string;
}

export interface OrderTracking {
  orderId: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  location?: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  lastUpdate: Date;
}

export interface Item {
  id: string;
  title?: string;
  name?: string;
  description: string;
  price: number;
  currentPrice?: number;
  imageUrl?: string;
  category: string | ItemCategory;
  tags?: string[];
  variants?: Variant[];
  createdAt: Date | string;
  updatedAt: Date | string;
  createdBy?: string;
  userId?: string;
  userName?: string;
  userPhoto?: any;
  location?: any;
  quantity?: number;
  expiryDate?: string;
  status?: string | ItemStatus;
}

export interface Variant {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  options: Record<string, string>;
}

export interface AINotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'expiry_alert' | 'stock_low' | 'price_change' | 'compliance_alert';
  timestamp: Date;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
  read: boolean;
  actions?: {
    label: string;
    action: string;
  }[];
  aiConfidence?: number;
  daysUntilExpiry?: number;
  predictedImpact?: string;
  suggestedActions?: string[];
  createdAt?: Date;
  actionable?: boolean;
}

export type ItemStatus = 'active' | 'pending' | 'expired' | 'sold' | 'archived';
export type ItemCategory = 
  | 'electronics'
  | 'books'
  | 'clothing'
  | 'home'
  | 'sports'
  | 'beauty'
  | 'toys'
  | 'automotive'
  | 'other'
  | 'fitness'
  | 'stationery';

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing' 
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface Order {
  id: string;
  userId: string;
  items: Item[];
  status: OrderStatus;
  total: number;
  createdAt: Date | string;
  updatedAt: Date | string;
  shippingAddress?: string;
  paymentMethod?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  name: string;
  productName?: string;
  productImage?: string;
  imageUrl?: string;
}

export interface VerifiedDocument {
  type: string;
  verified: boolean;
  verificationDate?: string;
  documentUrl?: string;
}

export type MarketTrend = 'up' | 'down' | 'stable';

export interface Task {
  id: string;
  name: string;
  task_type: string;
  schedule: string;
  enabled: boolean;
  parameters: Record<string, any>;
  created_at: string;
  updated_at: string;
  last_run: string;
  next_run: string;
}

export interface CountryCodeOption {
  name: string;
  code: string;
  flag?: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  marketingEmails?: boolean;
}

export type Notification = AINotification;
