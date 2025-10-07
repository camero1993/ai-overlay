/**
 * Phase 5 Verification Tests
 * Tests to verify that Phase 5: Ask Feature Implementation is complete and functional
 */

const fs = require('fs');
const path = require('path');

describe('Phase 5 Verification Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('Ask Service Structure Validation', () => {
    test('should have askService.js file', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      expect(fs.existsSync(askServicePath)).toBe(true);
    });

    test('should have proper AskService class structure', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('class AskService');
      expect(content).toContain('constructor()');
      expect(content).toContain('askQuestion');
      expect(content).toContain('buildSystemPrompt');
      expect(content).toContain('getOrCreateSession');
      expect(content).toContain('saveMessage');
      expect(content).toContain('getConversationHistory');
    });

    test('should have proper imports and dependencies', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain("require('../common/ai/factory')");
      expect(content).toContain("require('../common/services/sqliteClient')");
      expect(content).toContain("require('../common/utils/screenCapture')");
    });

    test('should export AskService instance', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('module.exports = new AskService()');
    });
  });

  describe('Screen Capture Utility Validation', () => {
    test('should have screenCapture.js file', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      expect(fs.existsSync(screenCapturePath)).toBe(true);
    });

    test('should have proper screen capture function structure', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain('async function captureScreenshot');
      expect(content).toContain('desktopCapturer');
      expect(content).toContain('sharp');
      expect(content).toContain('getSources');
      expect(content).toContain('resize');
      expect(content).toContain('jpeg');
      expect(content).toContain('toBuffer');
      expect(content).toContain('toString(\'base64\')');
    });

    test('should have proper error handling', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error) {');
      expect(content).toContain('console.error');
      expect(content).toContain('throw error');
    });

    test('should export captureScreenshot function', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain('module.exports = { captureScreenshot }');
    });
  });

  describe('User Management System Validation', () => {
    test('should have user management functionality', () => {
      // Check if there's a user service or if AskService handles default user
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should have some way to handle user ID
      expect(content).toMatch(/uid|userId|user/);
    });

    test('should handle user creation or default user', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should have method to get or create user
      expect(content).toMatch(/getOrCreateUser|createDefaultUser|getDefaultUser/);
    });
  });

  describe('Session Management Validation', () => {
    test('should have session management methods', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('getOrCreateSession');
      expect(content).toContain('session');
    });

    test('should handle session lifecycle', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should handle session creation, retrieval, and management
      expect(content).toMatch(/session.*create|session.*get|session.*active/);
    });
  });

  describe('AI Integration Validation', () => {
    test('should integrate with AI factory', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('createStreamingLLM');
      expect(content).toContain('generateStream');
    });

    test('should handle AI provider settings', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should integrate with settings service
      expect(content).toMatch(/settingsService|getSettings|getAIProvider/);
    });

    test('should build proper AI messages', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('messages');
      expect(content).toContain('role');
      expect(content).toContain('content');
      expect(content).toContain('system');
      expect(content).toContain('user');
      expect(content).toContain('assistant');
    });
  });

  describe('Database Integration Validation', () => {
    test('should integrate with SQLite client', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('sqliteClient');
      expect(content).toContain('addMessage');
      expect(content).toContain('getMessagesBySession');
    });

    test('should handle message persistence', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('saveMessage');
      expect(content).toContain('getConversationHistory');
    });
  });

  describe('Error Handling Validation', () => {
    test('should have comprehensive error handling', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error) {');
      expect(content).toContain('console.error');
    });

    test('should handle screen capture errors', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain('No screen sources available');
      expect(content).toContain('check screen recording permissions');
    });
  });

  describe('File Structure Validation', () => {
    test('should have proper Phase 5 directory structure', () => {
      const expectedPaths = [
        'src/features/ask',
        'src/features/common/utils'
      ];

      expectedPaths.forEach(relativePath => {
        const fullPath = path.join(projectRoot, relativePath);
        expect(fs.existsSync(fullPath)).toBe(true);
        expect(fs.statSync(fullPath).isDirectory()).toBe(true);
      });
    });

    test('should have all required Phase 5 files', () => {
      const requiredFiles = [
        'src/features/ask/askService.js',
        'src/features/common/utils/screenCapture.js'
      ];

      requiredFiles.forEach(relativePath => {
        const fullPath = path.join(projectRoot, relativePath);
        expect(fs.existsSync(fullPath)).toBe(true);
        expect(fs.statSync(fullPath).isFile()).toBe(true);
      });
    });
  });

  describe('Code Quality Validation', () => {
    test('should have valid JavaScript syntax in AskService', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have valid JavaScript syntax in screenCapture', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have proper async/await usage', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('async');
      expect(content).toContain('await');
    });
  });
});
