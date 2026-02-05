import fs from 'fs';
import path from 'path';
import { AgentContext } from '../models/types';
import { v4 as uuidv4 } from 'uuid';

const DATA_DIR = path.join(__dirname, '../../data');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions.json');

export class SessionStore {
  constructor() {
    this.ensureDataDir();
  }

  private ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(SESSIONS_FILE)) {
      fs.writeFileSync(SESSIONS_FILE, JSON.stringify({}), 'utf-8');
    }
  }

  private readSessions(): Record<string, AgentContext> {
    try {
      const data = fs.readFileSync(SESSIONS_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading sessions file:', error);
      return {};
    }
  }

  private writeSessions(sessions: Record<string, AgentContext>) {
    try {
      fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error writing sessions file:', error);
    }
  }

  getSession(id: string): AgentContext | undefined {
    const sessions = this.readSessions();
    return sessions[id];
  }

  saveSession(context: AgentContext) {
    const sessions = this.readSessions();
    sessions[context.id] = context;
    this.writeSessions(sessions);
  }

  createSession(): string {
    const id = uuidv4();
    const newSession: AgentContext = {
      id,
      state: 'COLLECTING_REQUIREMENTS',
      preferences: {},
      history: []
    };
    this.saveSession(newSession);
    return id;
  }
}
