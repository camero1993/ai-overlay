const { ChatOpenAI } = require('@langchain/openai');
const { HumanMessage, SystemMessage } = require('@langchain/core/messages');
const sqliteClient = require('../common/services/sqliteClient');
const settingsService = require('../common/services/settingsService');
const userService = require('../common/services/userService');
const { captureScreenshot } = require('../common/utils/screenCapture');
const EventEmitter = require('events');

class AskService extends EventEmitter {
  constructor() {
    super();
    this.isActive = false;
    this.currentSessionId = null;
    this.currentUser = null;
  }

  async askQuestion(question, options = {}) {
    try {
      // Get or create default user
      this.currentUser = await userService.getDefaultUser();
      
      // Create or get active session
      this.currentSessionId = await this.getOrCreateSession('ask');
      
      // Save user question
      await this.saveMessage('user', question);
      
      // Capture screen
      const screenshot = await captureScreenshot();
      
      // Get conversation history
      const history = await this.getConversationHistory();
      
      // Get AI provider settings
      const provider = settingsService.getAIProvider();
      const apiKey = settingsService.getAPIKey(provider);
      
      if (!apiKey) {
        throw new Error(`API key not configured for provider: ${provider}`);
      }

      // Create LangChain ChatOpenAI instance
      const llm = new ChatOpenAI({
        modelName: 'gpt-4o-mini', // Use vision-capable model
        openAIApiKey: apiKey,
        streaming: true,
        temperature: 0.7,
        maxTokens: 2048
      });

      // Prepare messages for LangChain
      const messages = [
        new SystemMessage(this.buildSystemPrompt()),
        ...history.map(msg => {
          if (msg.role === 'user') {
            return new HumanMessage({
              content: [
                { type: 'text', text: msg.content },
                { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${screenshot}` } }
              ]
            });
          } else {
            return new HumanMessage(msg.content);
          }
        }),
        new HumanMessage({
          content: [
            { type: 'text', text: question },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${screenshot}` } }
          ]
        })
      ];
      
      let response = '';
      
      // Stream the response using LangChain
      const stream = await llm.stream(messages);
      
      for await (const chunk of stream) {
        if (chunk.content) {
          response += chunk.content;
          // Emit streaming response to UI
          this.emit('response-chunk', chunk.content);
        }
      }

      // Save AI response
      await this.saveMessage('assistant', response);
      
      return response;
    } catch (error) {
      console.error('Ask service error:', error);
      throw error;
    }
  }

  buildSystemPrompt() {
    return `You are a helpful AI assistant that can see the user's screen. 
    Analyze the screenshot and provide helpful responses based on both the user's question and what you can see on their screen.
    
    Guidelines:
    - Be concise and helpful
    - Focus on what you can see in the screenshot
    - Provide actionable advice when possible
    - If you can't see something clearly, let the user know`;
  }

  async getOrCreateSession(type) {
    try {
      // Check if there's an active session
      if (this.currentSessionId) {
        const session = sqliteClient.getSessionById(this.currentSessionId);
        if (session && session.is_active) {
          return this.currentSessionId;
        }
      }

      // Create new session
      const sessionId = 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
      const session = {
        uid: this.currentUser.uid,
        session_id: sessionId,
        session_type: type,
        is_active: 1,
        ended_at: null
      };

      const result = sqliteClient.addSession(session);
      if (result.changes > 0) {
        this.currentSessionId = sessionId;
        console.log('New session created:', sessionId);
        return sessionId;
      } else {
        throw new Error('Failed to create session');
      }
    } catch (error) {
      console.error('Error creating session:', error);
      // Fallback: create temporary session ID
      this.currentSessionId = 'temp-session-' + Date.now();
      return this.currentSessionId;
    }
  }

  async saveMessage(role, content) {
    try {
      if (!this.currentUser || !this.currentSessionId) {
        console.warn('Cannot save message: user or session not available');
        return;
      }

      const message = {
        uid: this.currentUser.uid,
        session_id: this.currentSessionId,
        role: role,
        content: content,
        model: settingsService.getAIProvider()
      };

      const result = sqliteClient.addMessage(message);
      if (result.changes > 0) {
        console.log(`Message saved: ${role}`);
      } else {
        console.warn('Failed to save message to database');
      }
    } catch (error) {
      console.error('Error saving message:', error);
    }
  }

  async getConversationHistory(limit = 10) {
    try {
      if (!this.currentSessionId) {
        return [];
      }

      const messages = sqliteClient.getMessagesBySession(this.currentSessionId);
      
      // Convert database messages to AI format
      return messages
        .slice(-limit) // Get last N messages
        .map(msg => ({
          role: msg.role,
          content: msg.content
        }));
    } catch (error) {
      console.error('Error getting conversation history:', error);
      return [];
    }
  }

  async endCurrentSession() {
    try {
      if (this.currentSessionId) {
        const result = sqliteClient.endSession(this.currentSessionId);
        if (result.changes > 0) {
          console.log('Session ended:', this.currentSessionId);
        }
        this.currentSessionId = null;
      }
    } catch (error) {
      console.error('Error ending session:', error);
    }
  }

  getCurrentSession() {
    return {
      sessionId: this.currentSessionId,
      userId: this.currentUser?.uid,
      isActive: this.isActive
    };
  }
}

module.exports = new AskService();
