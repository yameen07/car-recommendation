import { AgentContext, AgentResponse, ChatMessage, UserPreferences } from '../models/types';
import { ConsultationService } from '../services/consultationService';
import { v4 as uuidv4 } from 'uuid';

import { SessionStore } from '../services/sessionStore';

export class CarAdvisor {
  private consultant: ConsultationService;
  private sessionStore: SessionStore;

  constructor() {
    this.consultant = new ConsultationService();
    this.sessionStore = new SessionStore();
  }

  createSession(): string {
    return this.sessionStore.createSession();
  }

  async processMessage(sessionId: string, message: string): Promise<AgentResponse> {
    let context = this.sessionStore.getSession(sessionId);
    if (!context) {
      // Create new session if not found (or error)
      const newId = this.createSession();
      context = this.sessionStore.getSession(newId)!;
    }

    // Update history
    const userMsg: ChatMessage = { role: 'user', content: message, timestamp: new Date() };
    context.history.push(userMsg);

    // 1. ANALYZE & ACT
    const analysis = await this.consultant.analyzeAndResponse(context.history);
    
    // Update preferences
    context.preferences = { ...context.preferences, ...analysis.preferences };

    // Update State
    if (analysis.nextAction === 'recommend') {
      context.state = 'READY_TO_RECOMMEND';
    } else {
      context.state = 'COLLECTING_REQUIREMENTS';
    }

    let responseText = analysis.responseText;
    let recommendations = undefined;

    if (context.state === 'READY_TO_RECOMMEND') {
       context.state = 'RECOMMENDING';
       // Fetch recommendations
       recommendations = await this.consultant.getRecommendations(context.preferences);
    }

    // Add assistant response to history
    const agentMsg: ChatMessage = { role: 'assistant', content: responseText, timestamp: new Date() };
    context.history.push(agentMsg);

    // Save updated context
    this.sessionStore.saveSession(context);

    return {
      text: responseText,
      state: context.state,
      recommendations,
      options: analysis.options
    };
  }
}
