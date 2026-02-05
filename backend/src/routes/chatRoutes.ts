import express from 'express';
import { CarAdvisor } from '../agents/carAdvisor';

const router = express.Router();
const agent = new CarAdvisor();

// POST /api/chat/message
router.post('/message', async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    
    // If no sessionId, we might want to start a new one, 
    // but the agent.processMessage handles creation if needed (though it returns the new ID inside the response structure implicitly if we passed it back, 

    let currentSessionId = sessionId;
    if (!currentSessionId) {
        currentSessionId = agent.createSession();
    }

    const response = await agent.processMessage(currentSessionId, message);
    
    res.json({
      sessionId: currentSessionId,
      ...response
    });

  } catch (error) {
    console.error('Error processing message:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/chat/start
router.post('/start', (req, res) => {
    const sessionId = agent.createSession();
    res.json({ sessionId, message: "Hello! I'm your car recommendation assistant. I can help you find the perfect car. To get started, what's your approximate budget?" });
});

export default router;
