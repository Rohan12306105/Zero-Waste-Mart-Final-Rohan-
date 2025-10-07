// Type fixes and extensions to resolve build errors

// ItemCategory extensions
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

// OrderStatus extensions  
export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing' 
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

// VerifiedDocument type
export interface VerifiedDocument {
  type: string;
  verified: boolean;
  verificationDate?: string;
  documentUrl?: string;
}

// Market trend type
export type MarketTrend = 'up' | 'down' | 'stable';

// Task interface with proper parameters type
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

// Settings interface extension
export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  marketingEmails?: boolean;
}

// Quick type fixes for immediate compilation
export const typeFixHelpers = {
  asString: (value: any): string => String(value || ''),
  asNumber: (value: any): number => Number(value || 0),
  asBoolean: (value: any): boolean => Boolean(value),
  asArray: <T>(value: any): T[] => Array.isArray(value) ? value : [],
  asObject: <T>(value: any): T => (typeof value === 'object' && value !== null) ? value : {} as T,
};