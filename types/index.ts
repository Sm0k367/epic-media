// User Types
export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  credits: number;
  created_at: string;
  updated_at: string;
}

// Media Types
export type MediaType = 'image' | 'video' | 'audio' | '3d' | 'animation';
export type MediaStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface AIModel {
  id: string;
  name: string;
  type: MediaType;
  description: string;
  cost: number;
  icon: string;
  category: string;
  features: string[];
}

export interface GeneratedMedia {
  id: string;
  user_id: string;
  model_id: string;
  prompt: string;
  media_type: MediaType;
  status: MediaStatus;
  url?: string;
  thumbnail_url?: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  conversation_id: string;
  user_id: string;
  content: string;
  role: 'user' | 'assistant';
  mode: 'text' | 'voice' | 'video';
  created_at: string;
}

export interface ChatConversation {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
  updated_at: string;
  messages: ChatMessage[];
}

// Credit Types
export type CreditPackType = 'starter' | 'pro' | 'enterprise';

export interface CreditPack {
  id: CreditPackType;
  name: string;
  credits: number;
  bonus_credits: number;
  price: number;
  popular?: boolean;
  features: string[];
}

export interface CreditTransaction {
  id: string;
  user_id: string;
  type: 'purchase' | 'usage' | 'refund';
  amount: number;
  balance_after: number;
  description: string;
  created_at: string;
}

// Payment Types
export interface PaymentIntent {
  id: string;
  user_id: string;
  pack_id: CreditPackType;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  stripe_payment_intent_id: string;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Store Types
export interface AppState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  credits: number;
}

export interface GeneratorState {
  selectedModel: AIModel | null;
  prompt: string;
  isGenerating: boolean;
  generatedMedia: GeneratedMedia | null;
}
