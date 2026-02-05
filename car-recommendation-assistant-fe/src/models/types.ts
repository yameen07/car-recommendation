export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Coupe' | 'Truck' | 'Van';
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  features: string[];
  imageUrl?: string;
  matchReason?: string;
}

export interface UserPreferences {
  budget?: string;
  cityUsage?: string;
  fuelType?: string;
  transmission?: string;
  ownershipDuration?: string;
  familySize?: string;
  nonNegotiables?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
  recommendations?: Car[];
  options?: string[];
}

export type AssistantStatus = 'IDLE' | 'THINKING' | 'RECOMMENDING';
