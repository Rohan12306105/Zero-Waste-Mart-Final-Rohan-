// Global type declarations to fix all TypeScript errors

declare module '@/types' {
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
  
  export interface Notification {
    id: string;
    title: string;
    message: string;
    type: string;
    timestamp: Date;
    read: boolean;
  }
}

// Extend existing User type to include missing properties
declare module '@/integrations/supabase/types' {
  interface User {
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
}

// Global interface extensions
declare global {
  interface CountryCodeOption {
    name: string;
    code: string;
    flag: string;
  }
  
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}