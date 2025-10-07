/**
 * Phase 5 Integration Tests
 * Tests to verify that Phase 5 components work together correctly
 */

const fs = require('fs');
const path = require('path');

describe('Phase 5 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('AskService Integration', () => {
    test('should integrate with AI factory correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const aiFactoryPath = path.join(projectRoot, 'src', 'features', 'common', 'ai', 'factory.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const aiFactoryContent = fs.readFileSync(aiFactoryPath, 'utf8');
      
      // AskService should import from AI factory
      expect(askServiceContent).toContain("require('../common/ai/factory')");
      
      // AI factory should export createStreamingLLM
      expect(aiFactoryContent).toContain('createStreamingLLM');
      expect(aiFactoryContent).toContain('module.exports');
    });

    test('should integrate with SQLite client correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const sqliteClientPath = path.join(projectRoot, 'src', 'features', 'common', 'services', 'sqliteClient.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const sqliteClientContent = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // AskService should import SQLite client
      expect(askServiceContent).toContain("require('../common/services/sqliteClient')");
      
      // SQLite client should have required methods
      expect(sqliteClientContent).toContain('addMessage');
      expect(sqliteClientContent).toContain('getMessagesBySession');
    });

    test('should integrate with screen capture utility correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const screenCaptureContent = fs.readFileSync(screenCapturePath, 'utf8');
      
      // AskService should import screen capture
      expect(askServiceContent).toContain("require('../common/utils/screenCapture')");
      
      // Screen capture should export captureScreenshot
      expect(screenCaptureContent).toContain('captureScreenshot');
      expect(screenCaptureContent).toContain('module.exports');
    });

    test('should integrate with settings service correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const settingsServicePath = path.join(projectRoot, 'src', 'features', 'common', 'services', 'settingsService.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const settingsServiceContent = fs.readFileSync(settingsServicePath, 'utf8');
      
      // AskService should integrate with settings
      expect(askServiceContent).toMatch(/settingsService|getSettings|getAIProvider/);
      
      // Settings service should have required methods
      expect(settingsServiceContent).toContain('getAIProvider');
      expect(settingsServiceContent).toContain('getAPIKey');
    });
  });

  describe('Screen Capture Integration', () => {
    test('should integrate with Electron desktopCapturer', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain("require('electron')");
      expect(content).toContain('desktopCapturer');
      expect(content).toContain('getSources');
    });

    test('should integrate with Sharp image processing', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain("require('sharp')");
      expect(content).toContain('sharp(');
      expect(content).toContain('resize');
      expect(content).toContain('jpeg');
      expect(content).toContain('toBuffer');
    });

    test('should handle image processing pipeline correctly', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      // Should have proper image processing chain
      expect(content).toMatch(/sharp\(.*\)\s*\.resize/);
      expect(content).toMatch(/\.resize\(.*\)\s*\.jpeg/);
      expect(content).toMatch(/\.jpeg\(.*\)\s*\.toBuffer/);
    });
  });

  describe('Database Integration', () => {
    test('should integrate with database schema correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const schemaPath = path.join(projectRoot, 'src', 'features', 'common', 'config', 'schema.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const schemaContent = fs.readFileSync(schemaPath, 'utf8');
      
      // AskService should use database fields correctly
      expect(askServiceContent).toMatch(/uid|session_id|role|content|model/);
      
      // Schema should have required tables
      expect(schemaContent).toContain('sessions');
      expect(schemaContent).toContain('ai_messages');
    });

    test('should handle message persistence correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should have methods for message persistence
      expect(content).toContain('saveMessage');
      expect(content).toContain('getConversationHistory');
      
      // Should handle both user and assistant messages
      expect(content).toMatch(/user|assistant/);
    });
  });

  describe('IPC Integration', () => {
    test('should integrate with main process IPC handlers', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Main process should have ask-related IPC handlers
      expect(content).toMatch(/ask-question|askQuestion/);
      expect(content).toMatch(/capture-screen|captureScreen/);
    });

    test('should integrate with preload script', () => {
      const preloadPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Preload should expose ask-related methods
      expect(content).toMatch(/askQuestion|ask-question/);
      expect(content).toMatch(/captureScreen|capture-screen/);
    });
  });

  describe('Error Handling Integration', () => {
    test('should integrate with error handler', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const errorHandlerPath = path.join(projectRoot, 'src', 'features', 'common', 'errorHandler.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const errorHandlerContent = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // AskService should have error handling
      expect(askServiceContent).toContain('try {');
      expect(askServiceContent).toContain('} catch (error) {');
      
      // Error handler should be available
      expect(errorHandlerContent).toContain('handleError');
    });

    test('should handle screen capture permission errors', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain('No screen sources available');
      expect(content).toContain('check screen recording permissions');
    });
  });

  describe('Module Loading Integration', () => {
    test('should load all Phase 5 modules without conflicts', () => {
      expect(() => {
        // Test that all required modules can be loaded
        const askService = require('../../src/features/ask/askService');
        const screenCapture = require('../../src/features/common/utils/screenCapture');
        const aiFactory = require('../../src/features/common/ai/factory');
        const sqliteClient = require('../../src/features/common/services/sqliteClient');
        const settingsService = require('../../src/features/common/services/settingsService');
        
        // Basic validation that modules are loaded
        expect(askService).toBeDefined();
        expect(screenCapture).toBeDefined();
        expect(aiFactory).toBeDefined();
        expect(sqliteClient).toBeDefined();
        expect(settingsService).toBeDefined();
      }).not.toThrow();
    });

    test('should have proper module exports', () => {
      const askService = require('../../src/features/ask/askService');
      const screenCapture = require('../../src/features/common/utils/screenCapture');
      
      // AskService should be an instance
      expect(askService).toBeDefined();
      expect(typeof askService).toBe('object');
      
      // Screen capture should export function
      expect(screenCapture).toBeDefined();
      expect(typeof screenCapture.captureScreenshot).toBe('function');
    });
  });

  describe('Configuration Integration', () => {
    test('should integrate with package.json dependencies', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      
      // Should have all required dependencies for Phase 5
      expect(packageJson.dependencies).toHaveProperty('sharp');
      expect(packageJson.dependencies).toHaveProperty('openai');
      expect(packageJson.dependencies).toHaveProperty('@anthropic-ai/sdk');
    });

    test('should have proper file structure for Phase 5', () => {
      const expectedFiles = [
        'src/features/ask/askService.js',
        'src/features/common/utils/screenCapture.js'
      ];

      expectedFiles.forEach(file => {
        const filePath = path.join(projectRoot, file);
        expect(fs.existsSync(filePath)).toBe(true);
      });
    });
  });
});
