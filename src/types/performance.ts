// Performance and mobile types
export interface PerformanceMetrics {
  connectionType: string;
  isSlowConnection: boolean;
  shouldReduceAnimations: boolean;
  isMobile: boolean;
  memoryPressure: 'low' | 'medium' | 'high';
}

export type TabType = 'help' | 'chat' | 'analytics';

export interface Message {
  id: string;
  content: string;
  timestamp: Date;
  type: 'user' | 'ai';
}

export interface MessageCategory {
  id: string;
  name: string;
  color: string;
}

export interface AINotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

export interface OptimizedUser {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  language?: string;
  role?: string;
  gstin?: string;
  businessAddress?: string;
  businessName?: string;
  businessType?: string;
  isSeller?: boolean;
}