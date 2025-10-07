/**
 * Phase 5 Validation Tests
 * Tests to validate that Phase 5 implementation meets all requirements
 */

const fs = require('fs');
const path = require('path');

describe('Phase 5 Validation Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('AskService Implementation Validation', () => {
    let askServiceContent;

    beforeAll(() => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      askServiceContent = fs.readFileSync(askServicePath, 'utf8');
    });

    test('should have proper class structure', () => {
      expect(askServiceContent).toContain('class AskService');
      expect(askServiceContent).toContain('constructor()');
      expect(askServiceContent).toContain('module.exports = new AskService()');
    });

    test('should have required methods', () => {
      const requiredMethods = [
        'askQuestion',
        'buildSystemPrompt',
        'getOrCreateSession',
        'saveMessage',
        'getConversationHistory'
      ];

      requiredMethods.forEach(method => {
        expect(askServiceContent).toContain(method);
      });
    });

    test('should have proper async/await usage', () => {
      expect(askServiceContent).toContain('async askQuestion');
      expect(askServiceContent).toContain('await');
    });

    test('should handle streaming responses', () => {
      expect(askServiceContent).toContain('generateStream');
      expect(askServiceContent).toContain('for await');
      expect(askServiceContent).toContain('response-chunk');
    });

    test('should integrate with AI providers', () => {
      expect(askServiceContent).toContain('createStreamingLLM');
      expect(askServiceContent).toContain('messages');
      expect(askServiceContent).toContain('role');
      expect(askServiceContent).toContain('content');
    });

    test('should handle image data', () => {
      expect(askServiceContent).toContain('image_url');
      expect(askServiceContent).toContain('data:image/jpeg;base64');
      expect(askServiceContent).toContain('screenshot');
    });

    test('should have proper error handling', () => {
      expect(askServiceContent).toContain('try {');
      expect(askServiceContent).toContain('} catch (error) {');
      expect(askServiceContent).toContain('console.error');
    });

    test('should integrate with database', () => {
      expect(askServiceContent).toContain('sqliteClient');
      expect(askServiceContent).toContain('addMessage');
      expect(askServiceContent).toContain('getMessagesBySession');
    });

    test('should have proper imports', () => {
      expect(askServiceContent).toContain("require('../common/ai/factory')");
      expect(askServiceContent).toContain("require('../common/services/sqliteClient')");
      expect(askServiceContent).toContain("require('../common/utils/screenCapture')");
    });
  });

  describe('Screen Capture Utility Validation', () => {
    let screenCaptureContent;

    beforeAll(() => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      screenCaptureContent = fs.readFileSync(screenCapturePath, 'utf8');
    });

    test('should have proper function structure', () => {
      expect(screenCaptureContent).toContain('async function captureScreenshot');
      expect(screenCaptureContent).toContain('module.exports = { captureScreenshot }');
    });

    test('should integrate with Electron desktopCapturer', () => {
      expect(screenCaptureContent).toContain("require('electron')");
      expect(screenCaptureContent).toContain('desktopCapturer');
      expect(screenCaptureContent).toContain('getSources');
      expect(screenCaptureContent).toContain('types: [\'screen\']');
    });

    test('should integrate with Sharp image processing', () => {
      expect(screenCaptureContent).toContain("require('sharp')");
      expect(screenCaptureContent).toContain('sharp(');
      expect(screenCaptureContent).toContain('resize');
      expect(screenCaptureContent).toContain('jpeg');
      expect(screenCaptureContent).toContain('toBuffer');
    });

    test('should have proper image processing pipeline', () => {
      expect(screenCaptureContent).toMatch(/sharp\(.*\)\s*\.resize/);
      expect(screenCaptureContent).toMatch(/\.resize\(.*\)\s*\.jpeg/);
      expect(screenCaptureContent).toMatch(/\.jpeg\(.*\)\s*\.toBuffer/);
      expect(screenCaptureContent).toContain('toString(\'base64\')');
    });

    test('should handle screen source validation', () => {
      expect(screenCaptureContent).toContain('sources.length === 0');
      expect(screenCaptureContent).toContain('No screen sources available');
      expect(screenCaptureContent).toContain('check screen recording permissions');
    });

    test('should have proper error handling', () => {
      expect(screenCaptureContent).toContain('try {');
      expect(screenCaptureContent).toContain('} catch (error) {');
      expect(screenCaptureContent).toContain('console.error');
      expect(screenCaptureContent).toContain('throw error');
    });

    test('should have proper thumbnail size configuration', () => {
      expect(screenCaptureContent).toContain('thumbnailSize');
      expect(screenCaptureContent).toContain('width: 1920');
      expect(screenCaptureContent).toContain('height: 1080');
    });

    test('should have proper image resizing', () => {
      expect(screenCaptureContent).toContain('resize({ height: 800 })');
      expect(screenCaptureContent).toContain('quality: 80');
    });
  });

  describe('User Management Validation', () => {
    test('should handle user ID requirements', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should have some way to handle user ID
      expect(content).toMatch(/uid|userId|user/);
    });

    test('should have user creation or default user handling', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should have method to get or create user
      expect(content).toMatch(/getOrCreateUser|createDefaultUser|getDefaultUser|defaultUser/);
    });
  });

  describe('Session Management Validation', () => {
    test('should have session management functionality', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('getOrCreateSession');
      expect(content).toContain('session');
      expect(content).toContain('session_id');
    });

    test('should handle session lifecycle', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should handle session creation, retrieval, and management
      expect(content).toMatch(/session.*create|session.*get|session.*active|currentSession/);
    });

    test('should integrate with database for session storage', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('sqliteClient');
      expect(content).toMatch(/addSession|getSession|session.*database/);
    });
  });

  describe('AI Integration Validation', () => {
    test('should integrate with AI factory correctly', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('createStreamingLLM');
      expect(content).toContain('generateStream');
    });

    test('should handle AI provider settings', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should integrate with settings service
      expect(content).toMatch(/settingsService|getSettings|getAIProvider|getAPIKey/);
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

    test('should handle multimodal messages', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('type: \'text\'');
      expect(content).toContain('type: \'image_url\'');
      expect(content).toContain('image_url: { url:');
    });
  });

  describe('Database Integration Validation', () => {
    test('should integrate with SQLite client correctly', () => {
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

    test('should use correct database fields', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toMatch(/uid|session_id|role|content|model/);
    });
  });

  describe('Error Handling Validation', () => {
    test('should have comprehensive error handling in AskService', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error) {');
      expect(content).toContain('console.error');
    });

    test('should handle screen capture errors properly', () => {
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      const content = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(content).toContain('No screen sources available');
      expect(content).toContain('check screen recording permissions');
    });

    test('should handle AI provider errors', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      expect(content).toContain('Ask service error');
      expect(content).toContain('throw error');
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

    test('should have proper file sizes', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      
      const askServiceSize = fs.statSync(askServicePath).size;
      const screenCaptureSize = fs.statSync(screenCapturePath).size;
      
      expect(askServiceSize).toBeGreaterThan(1000); // Should be substantial
      expect(screenCaptureSize).toBeGreaterThan(500); // Should be substantial
      expect(askServiceSize).toBeLessThan(50000); // Should not be too large
      expect(screenCaptureSize).toBeLessThan(10000); // Should not be too large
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

    test('should have proper error handling patterns', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const screenCaptureContent = fs.readFileSync(screenCapturePath, 'utf8');
      
      expect(askServiceContent).toContain('try {');
      expect(askServiceContent).toContain('} catch (error) {');
      expect(screenCaptureContent).toContain('try {');
      expect(screenCaptureContent).toContain('} catch (error) {');
    });
  });

  describe('Integration Points Validation', () => {
    test('should integrate with main process', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Should have ask-related imports or handlers
      expect(content).toMatch(/askService|ask-question|askQuestion/);
    });

    test('should integrate with preload script', () => {
      const preloadPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Should expose ask-related methods
      expect(content).toMatch(/askQuestion|ask-question/);
      expect(content).toMatch(/captureScreen|capture-screen/);
    });

    test('should integrate with existing services', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Should use existing services
      expect(content).toContain('sqliteClient');
      expect(content).toContain('createStreamingLLM');
      expect(content).toContain('captureScreenshot');
    });
  });

  describe('Functional Requirements Validation', () => {
    test('should meet Phase 5 core requirements', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const screenCapturePath = path.join(projectRoot, 'src', 'features', 'common', 'utils', 'screenCapture.js');
      
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      const screenCaptureContent = fs.readFileSync(screenCapturePath, 'utf8');
      
      // Core Phase 5 requirements
      expect(askServiceContent).toContain('askQuestion'); // Question processing
      expect(screenCaptureContent).toContain('captureScreenshot'); // Screen capture
      expect(askServiceContent).toContain('createStreamingLLM'); // AI integration
      expect(askServiceContent).toContain('sqliteClient'); // Database integration
      expect(askServiceContent).toContain('session'); // Session management
    });

    test('should handle all critical Phase 5 considerations', () => {
      const askServicePath = path.join(projectRoot, 'src', 'features', 'ask', 'askService.js');
      const content = fs.readFileSync(askServicePath, 'utf8');
      
      // Critical considerations from BUILDPLAN.md
      expect(content).toMatch(/uid|userId|user/); // User management
      expect(content).toContain('try {'); // Error handling
      expect(content).toMatch(/settingsService|getSettings/); // Settings integration
      expect(content).toContain('session'); // Session management
    });
  });
});
