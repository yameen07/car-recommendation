import { GoogleGenAI } from '@google/genai';
import { ChatMessage, Car, UserPreferences } from '../models/types';
import dotenv from 'dotenv';

dotenv.config();

export class ConsultationService {
  private ai: GoogleGenAI;
  private systemPrompt: string;
  private modelId: string = "gemini-3-flash-preview";

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("API_KEY is missing!");
    }
    this.ai = new GoogleGenAI({ apiKey });

    this.systemPrompt = `
You are an expert Car Recommendation Consultant for the Indian Market. Your goal is to help users find the perfect car available in India.

STATE MACHINE:
1. COLLECTING_REQUIREMENTS: Ask clarifying questions about Budget, Usage (City/Highway), Fuel, Transmission, Ownership.
2. RECOMMENDATION: When you have enough info, recommend specific cars.

OUTPUT FORMAT (STRICT JSON):
{
  "preferences": { ...extracted fields... },
  "nextAction": "ask" | "recommend",
  "reasoning": "why you made this decision",
  "response_text": "The conversational message to show the user",
  "options": ["Option 1", "Option 2"] 
}

RULES:
- When 'nextAction' is 'recommend', 'response_text' should introduce the cars.
- Do not list cars in 'response_text'.
- Use 'options' to suggest quick replies for the user (e.g., "Petrol", "Diesel", "SUV", "Sedan").
- ALL PRICES MUST BE IN INDIAN RUPEES (INR/₹). Use Lakhs and Crores for large numbers (e.g. "15 Lakhs", "1.5 Crores").
`;
  }

  async analyzeAndResponse(history: ChatMessage[]): Promise<{ 
      preferences: Partial<UserPreferences>, 
      nextAction: 'ask' | 'recommend',
      responseText: string,
      options?: string[]
  }> {
    try {
        // Construct a single prompt context since interactions.create 'input' is typically a string or simple input
        // We will combine System Prompt + History transcript to ensure context is maintained.
        
        let transcript = `SYSTEM: ${this.systemPrompt}\n\n`;
        transcript += `CHAT HISTORY:\n`;
        history.forEach(msg => {
            transcript += `${msg.role.toUpperCase()}: ${msg.content}\n`;
        });
        transcript += `\nINSTRUCTION: Analyze the above history and the latest user message. Respond in strict JSON.`;

        // Using user-requested pattern
        const interaction = await this.ai.interactions.create({
            model: this.modelId,
            input: transcript,
            // config: { responseMimeType: 'application/json' } // Experimental models might not support config param in interactions yet, verify if needed
        });

        // Revert to using the last output as seen in original code, but cast to any
        const output = interaction.outputs?.[interaction.outputs.length - 1] as any;
        const text = output?.text || '';
        // console.log("Raw Response:", text); // Comment out logging for production feel
        
        // Clean up markdown code blocks if any
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const parsed = JSON.parse(cleanText || '{}');
        
        return {
            preferences: parsed.preferences || {},
            nextAction: parsed.nextAction || 'ask',
            responseText: parsed.response_text || "I'm thinking...",
            options: parsed.options || []
        };

    } catch (error) {
        console.error('Service Error:', error);
        return {
            preferences: {},
            nextAction: 'ask',
            responseText: "I'm having trouble connecting to the service. Please try again."
        };
    }
  }

  async getRecommendations(prefs: UserPreferences): Promise<Car[]> {
     const prompt = `
     Based on these preferences: ${JSON.stringify(prefs)}
     Generate 3 distinct car recommendations.
     Return strict JSON structure:
     {
       "cars": [
         {
           "id": "unique_string",
           "make": "Brand",
           "model": "Model",
           "year": 2024,
           "price": 2500000,
           "type": "SUV",
           "fuel": "Hybrid",
           "transmission": "Automatic",
           "features": ["feature 1", "feature 2"],
           "matchReason": "Why this fits"
         }
       ]
     }
     `;

     try {
         const interaction = await this.ai.interactions.create({
             model: this.modelId,
             input: prompt
         });

          // Revert to using the last output as seen in original code, but cast to any
          const output = interaction.outputs?.[interaction.outputs.length - 1] as any;
          const text = output?.text || '';
          const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
         
         const parsed = JSON.parse(cleanText || '{}');
         const cars: Car[] = parsed.cars || [];

         // Add image URLs
         return cars.map(car => ({
             ...car,
             imageUrl: `https://loremflickr.com/320/240/${encodeURIComponent(car.make)},${encodeURIComponent(car.model)}/car`
         }));

     } catch (e) {
         console.error("Error generating cars:", e);
         return [];
     }
  }
}
