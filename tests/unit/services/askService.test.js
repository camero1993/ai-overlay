/**
 * Unit Tests for AskService
 * Tests AI question processing, session management, and conversation handling
 */

// Mock dependencies
const mockCreateStreamingLLM = jest.fn();
const mockSQLiteClient = {
  addSession: jest.fn(),
  getSessionById: jest.fn(),
  addMessage: jest.fn(),
  getMessagesBySession: jest.fn(),
  endSession: jest.fn()
};
const mockSettingsService = {
  getAIProvider: jest.fn().mockReturnValue('openai'),
  getAPIKey: jest.fn(),
  getSettings: jest.fn()
};
const mockUserService = {
  getDefaultUser: jest.fn()
};
const mockCaptureScreenshot = jest.fn();

jest.mock('../../../src/features/common/ai/factory', () => ({
  createStreamingLLM: mockCreateStreamingLLM
}));
jest.mock('../../../src/features/common/services/sqliteClient', () => mockSQLiteClient);
jest.mock('../../../src/features/common/services/settingsService', () => mockSettingsService);
jest.mock('../../../src/features/common/services/userService', () => mockUserService);
jest.mock('../../../src/features/common/utils/screenCapture', () => ({
  captureScreenshot: mockCaptureScreenshot
}));

const askService = require('../../../src/features/ask/askService');

describe('AskService Unit Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Reset service state
    askService.currentSessionId = null;
    askService.currentUser = null;
    askService.isActive = false;
  });

  describe('Question Processing', () => {
    test('should process question successfully', async () => {
      // Setup mocks
      const mockUser = { uid: 'user-123', display_name: 'Test User' };
      const mockSessionId = 'session-456';
      const mockScreenshot = 'base64-screenshot-data';
      const mockResponse = 'AI response text';
      
      mockUserService.getDefaultUser.mockResolvedValue(mockUser);
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 1 });
      mockCaptureScreenshot.mockResolvedValue(mockScreenshot);
      mockSQLiteClient.getMessagesBySession.mockReturnValue([]);
      mockSettingsService.getAIProvider.mockReturnValue('openai');
      mockSettingsService.getAPIKey.mockReturnValue('test-api-key');
      mockSettingsService.getSettings.mockReturnValue({
        ai: { openai: { model: 'gpt-4' } }
      });

      // Mock streaming LLM
      const mockLLM = {
        generateStream: jest.fn().mockImplementation(async function* () {
          yield 'AI ';
          yield 'response ';
          yield 'text';
        })
      };
      mockCreateStreamingLLM.mockResolvedValue(mockLLM);

      const result = await askService.askQuestion('What do you see?');

      expect(result).toBe(mockResponse);
      expect(mockUserService.getDefaultUser).toHaveBeenCalled();
      expect(mockCaptureScreenshot).toHaveBeenCalled();
      expect(mockSQLiteClient.addMessage).toHaveBeenCalledTimes(2); // User question + AI response
    });

    test('should handle missing API key', async () => {
      mockUserService.getDefaultUser.mockResolvedValue({ uid: 'user-123' });
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 1 });
      mockCaptureScreenshot.mockResolvedValue('screenshot');
      mockSQLiteClient.getMessagesBySession.mockReturnValue([]);
      mockSettingsService.getAIProvider.mockReturnValue('openai');
      mockSettingsService.getAPIKey.mockReturnValue('');

      await expect(askService.askQuestion('Test question')).rejects.toThrow('API key not configured for provider: openai');
    });

    test('should handle screen capture failure', async () => {
      mockUserService.getDefaultUser.mockResolvedValue({ uid: 'user-123' });
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 1 });
      mockCaptureScreenshot.mockRejectedValue(new Error('Screen capture failed'));

      await expect(askService.askQuestion('Test question')).rejects.toThrow('Screen capture failed');
    });

    test('should emit response chunks during streaming', async () => {
      const mockUser = { uid: 'user-123' };
      const mockSessionId = 'session-456';
      
      mockUserService.getDefaultUser.mockResolvedValue(mockUser);
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 1 });
      mockCaptureScreenshot.mockResolvedValue('screenshot');
      mockSQLiteClient.getMessagesBySession.mockReturnValue([]);
      mockSettingsService.getAIProvider.mockReturnValue('openai');
      mockSettingsService.getAPIKey.mockReturnValue('test-key');
      mockSettingsService.getSettings.mockReturnValue({
        ai: { openai: { model: 'gpt-4' } }
      });

      const mockLLM = {
        generateStream: jest.fn().mockImplementation(async function* () {
          yield 'chunk1';
          yield 'chunk2';
          yield 'chunk3';
        })
      };
      mockCreateStreamingLLM.mockResolvedValue(mockLLM);

      const responseChunks = [];
      askService.on('response-chunk', (chunk) => {
        responseChunks.push(chunk);
      });

      await askService.askQuestion('Test question');

      expect(responseChunks).toEqual(['chunk1', 'chunk2', 'chunk3']);
    });
  });

  describe('Session Management', () => {
    test('should create new session when none exists', async () => {
      const mockUser = { uid: 'user-123' };
      askService.currentUser = mockUser; // Set currentUser directly
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });

      const sessionId = await askService.getOrCreateSession('ask');

      expect(sessionId).toMatch(/^session-/);
      expect(mockSQLiteClient.addSession).toHaveBeenCalledWith({
        uid: mockUser.uid,
        session_id: sessionId,
        session_type: 'ask',
        is_active: 1,
        ended_at: null
      });
    });

    test('should return existing active session', async () => {
      const existingSessionId = 'existing-session-123';
      const mockSession = { session_id: existingSessionId, is_active: 1 };
      
      askService.currentSessionId = existingSessionId;
      mockSQLiteClient.getSessionById.mockReturnValue(mockSession);

      const sessionId = await askService.getOrCreateSession('ask');

      expect(sessionId).toBe(existingSessionId);
      expect(mockSQLiteClient.addSession).not.toHaveBeenCalled();
    });

    test('should create new session when existing is inactive', async () => {
      const inactiveSessionId = 'inactive-session-123';
      const mockSession = { session_id: inactiveSessionId, is_active: 0 };
      const mockUser = { uid: 'user-123' };
      
      askService.currentSessionId = inactiveSessionId;
      askService.currentUser = mockUser; // Set currentUser directly
      mockSQLiteClient.getSessionById.mockReturnValue(mockSession);
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });

      const sessionId = await askService.getOrCreateSession('ask');

      expect(sessionId).toMatch(/^session-/);
      expect(sessionId).not.toBe(inactiveSessionId);
      expect(mockSQLiteClient.addSession).toHaveBeenCalled();
    });

    test('should handle session creation failure', async () => {
      const mockUser = { uid: 'user-123' };
      askService.currentUser = mockUser; // Set currentUser directly
      mockSQLiteClient.addSession.mockReturnValue({ changes: 0 });

      const sessionId = await askService.getOrCreateSession('ask');

      expect(sessionId).toMatch(/^temp-session-/);
    });

    test('should handle database errors in session creation', async () => {
      const mockUser = { uid: 'user-123' };
      askService.currentUser = mockUser; // Set currentUser directly
      mockSQLiteClient.addSession.mockImplementation(() => {
        throw new Error('Database error');
      });

      const sessionId = await askService.getOrCreateSession('ask');

      expect(sessionId).toMatch(/^temp-session-/);
    });
  });

  describe('Message Management', () => {
    beforeEach(() => {
      askService.currentUser = { uid: 'user-123' };
      askService.currentSessionId = 'session-456';
    });

    test('should save message successfully', async () => {
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 1 });

      await askService.saveMessage('user', 'Test message');

      expect(mockSQLiteClient.addMessage).toHaveBeenCalledWith({
        uid: 'user-123',
        session_id: 'session-456',
        role: 'user',
        content: 'Test message',
        model: 'openai' // getAIProvider() now returns 'openai' from mock
      });
    });

    test('should handle message save failure gracefully', async () => {
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 0 });

      await askService.saveMessage('user', 'Test message');

      // Should not throw, just log warning
      expect(mockSQLiteClient.addMessage).toHaveBeenCalled();
    });

    test('should skip saving when no user or session', async () => {
      askService.currentUser = null;
      askService.currentSessionId = null;

      await askService.saveMessage('user', 'Test message');

      expect(mockSQLiteClient.addMessage).not.toHaveBeenCalled();
    });

    test('should get conversation history', async () => {
      const mockMessages = [
        { role: 'user', content: 'Hello' },
        { role: 'assistant', content: 'Hi there!' }
      ];
      mockSQLiteClient.getMessagesBySession.mockReturnValue(mockMessages);

      const history = await askService.getConversationHistory();

      expect(history).toEqual(mockMessages);
      expect(mockSQLiteClient.getMessagesBySession).toHaveBeenCalledWith('session-456');
    });

    test('should limit conversation history', async () => {
      const mockMessages = Array(20).fill().map((_, i) => ({
        role: 'user',
        content: `Message ${i}`
      }));
      mockSQLiteClient.getMessagesBySession.mockReturnValue(mockMessages);

      const history = await askService.getConversationHistory(5);

      expect(history).toHaveLength(5);
      expect(history[0].content).toBe('Message 15'); // Last 5 messages
    });

    test('should return empty history when no session', async () => {
      askService.currentSessionId = null;

      const history = await askService.getConversationHistory();

      expect(history).toEqual([]);
    });
  });

  describe('Session Lifecycle', () => {
    test('should end current session', async () => {
      askService.currentSessionId = 'session-123';
      mockSQLiteClient.endSession.mockReturnValue({ changes: 1 });

      await askService.endCurrentSession();

      expect(mockSQLiteClient.endSession).toHaveBeenCalledWith('session-123');
      expect(askService.currentSessionId).toBeNull();
    });

    test('should handle session end when no current session', async () => {
      askService.currentSessionId = null;

      await askService.endCurrentSession();

      expect(mockSQLiteClient.endSession).not.toHaveBeenCalled();
    });

    test('should get current session info', () => {
      askService.currentUser = { uid: 'user-123' };
      askService.currentSessionId = 'session-456';
      askService.isActive = true;

      const sessionInfo = askService.getCurrentSession();

      expect(sessionInfo).toEqual({
        sessionId: 'session-456',
        userId: 'user-123',
        isActive: true
      });
    });
  });

  describe('System Prompt', () => {
    test('should build appropriate system prompt', () => {
      const prompt = askService.buildSystemPrompt();

      expect(prompt).toContain('AI assistant that can see the user\'s screen');
      expect(prompt).toContain('Analyze the screenshot');
      expect(prompt).toContain('concise and helpful');
      expect(prompt).toContain('actionable advice');
    });
  });

  describe('Error Handling', () => {
    test('should handle user service errors', async () => {
      mockUserService.getDefaultUser.mockRejectedValue(new Error('User service error'));

      await expect(askService.askQuestion('Test question')).rejects.toThrow('User service error');
    });

    test('should handle AI provider errors', async () => {
      mockUserService.getDefaultUser.mockResolvedValue({ uid: 'user-123' });
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });
      mockSQLiteClient.addMessage.mockReturnValue({ changes: 1 });
      mockCaptureScreenshot.mockResolvedValue('screenshot');
      mockSQLiteClient.getMessagesBySession.mockReturnValue([]);
      mockSettingsService.getAIProvider.mockReturnValue('openai');
      mockSettingsService.getAPIKey.mockReturnValue('test-key');
      mockSettingsService.getSettings.mockReturnValue({
        ai: { openai: { model: 'gpt-4' } }
      });
      mockCreateStreamingLLM.mockRejectedValue(new Error('AI provider error'));

      await expect(askService.askQuestion('Test question')).rejects.toThrow('AI provider error');
    });

    test('should handle message save errors gracefully', async () => {
      mockUserService.getDefaultUser.mockResolvedValue({ uid: 'user-123' });
      mockSQLiteClient.addSession.mockReturnValue({ changes: 1 });
      mockSQLiteClient.addMessage.mockImplementation(() => {
        throw new Error('Message save error');
      });
      mockCaptureScreenshot.mockResolvedValue('screenshot');
      mockSQLiteClient.getMessagesBySession.mockReturnValue([]);
      mockSettingsService.getAIProvider.mockReturnValue('openai');
      mockSettingsService.getAPIKey.mockReturnValue('test-key');
      mockSettingsService.getSettings.mockReturnValue({
        ai: { openai: { model: 'gpt-4' } }
      });

      const mockLLM = {
        generateStream: jest.fn().mockImplementation(async function* () {
          yield 'response';
        })
      };
      mockCreateStreamingLLM.mockResolvedValue(mockLLM);

      // Should not throw, just log error
      const result = await askService.askQuestion('Test question');
      expect(result).toBe('response');
    });
  });
});
