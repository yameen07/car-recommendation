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

export type AgentState = 
  | 'COLLECTING_REQUIREMENTS' 
  | 'NEEDS_MORE_INFO' 
  | 'READY_TO_RECOMMEND' 
  | 'RECOMMENDING';

export interface AgentContext {
  id: string;
  history: ChatMessage[];
  preferences: UserPreferences;
  state: AgentState;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface AgentResponse {
  text: string;
  state: AgentState;
  recommendations?: Car[];
  options?: string[];
}
