import { useState, useCallback, useEffect } from 'react';
import { ChatMessage, AssistantStatus, Car } from '../models/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Simple ID generator if uuid not available/compatible with RN directly without polyfills
const generateId = () => Math.random().toString(36).substr(2, 9);

const BACKEND_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api/chat';
const SESSION_STORAGE_KEY = 'car_advisor_session_id';

export const useCarAdvisor = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<AssistantStatus>('IDLE');
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    loadSession();
  }, []);

  const loadSession = async () => {
    try {
      const storedId = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
      if (storedId) {
        setSessionId(storedId);
        // We could optionally fetch history here if the backend supported it
      }
    } catch (e) {
      console.error('Failed to load session from storage', e);
    }
  };

  const sendMessage = useCallback(async (content: string) => {
    // Add user message immediately
    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMsg]);
    setStatus('THINKING');

    try {
      const response = await fetch(`${BACKEND_URL}/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          message: content,
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      // Update Session ID if it's the first time
      if (!sessionId && data.sessionId) {
        setSessionId(data.sessionId);
        AsyncStorage.setItem(SESSION_STORAGE_KEY, data.sessionId);
      }

      const agentMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: data.text,
        timestamp: new Date(),
        recommendations: data.recommendations,
        options: data.options
      };

      setMessages(prev => [...prev, agentMsg]);
      setStatus('IDLE'); // Reset to IDLE always after response, unless we want to show a specific state. 

      setStatus('IDLE');

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMsg: ChatMessage = {
        id: generateId(),
        role: 'system',
        content: 'Sorry, I am having trouble connecting to the server. Please ensure the backend is running.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
      setStatus('IDLE');
    }
  }, [sessionId]);

  const startSession = useCallback(async () => {
      // Optional: Explicitly start session if needed, or just let the first message handle it
      // For now, let's just mimic a greeting locally or fetch one
      setMessages([
          {
              id: generateId(),
              role: 'assistant',
              content: "Hello! I'm your car recommendation assistant. How can I help you find your dream car today?",
              timestamp: new Date()
          }
      ]);
  }, []);

  return {
    messages,
    status,
    sendMessage,
    startSession
  };
};
