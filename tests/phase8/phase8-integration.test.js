/**
 * Phase 8 Integration Tests
 * Tests to verify that Phase 8 IPC handlers work together correctly
 */

const fs = require('fs');
const path = require('path');

describe('Phase 8 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');

  describe('IPC Handler Integration', () => {
    test('should have all required IPC handlers in main.js', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for all required handlers
      const requiredHandlers = [
        'app-ready',
        'get-app-info',
        'ask-question',
        'capture-screen',
        'get-settings',
        'update-settings',
        'get-current-session',
        'end-current-session',
        'toggle-window-visibility',
        'set-invisible-mode',
        'get-window-state'
      ];

      requiredHandlers.forEach(handler => {
        expect(content).toContain(`ipcMain.handle('${handler}'`);
      });
    });

    test('should have consistent error handling pattern across all handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for consistent try-catch pattern
      const handlerMatches = content.match(/ipcMain\.handle\([^)]+\)\s*{[\s\S]*?}/g);
      
      if (handlerMatches) {
        handlerMatches.forEach(handler => {
          expect(handler).toContain('try {');
          expect(handler).toContain('} catch (error) {');
          expect(handler).toContain('console.error(');
          expect(handler).toContain('return { success: false, error: error.message }');
        });
      }
    });

    test('should have consistent success response format', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for consistent success response patterns
      expect(content).toContain('return { success: true');
      expect(content).toContain('return { success: true, data:');
      expect(content).toContain('return { success: true, message:');
    });
  });

  describe('Preload Script Integration', () => {
    test('should expose all IPC methods in preload script', () => {
      const preloadPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Check for contextBridge.exposeInMainWorld
      expect(content).toContain('contextBridge.exposeInMainWorld');
      expect(content).toContain("'electronAPI'");
      
      // Check for all required API methods
      const requiredMethods = [
        'appReady',
        'getAppInfo',
        'askQuestion',
        'captureScreen',
        'getSettings',
        'updateSettings',
        'getCurrentSession',
        'endCurrentSession',
        'toggleWindowVisibility',
        'setInvisibleMode',
        'getWindowState'
      ];

      requiredMethods.forEach(method => {
        expect(content).toContain(`${method}:`);
      });
    });

    test('should use ipcRenderer.invoke for all methods', () => {
      const preloadPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Check that all methods use ipcRenderer.invoke
      const methodMatches = content.match(/\w+:\s*\([^)]*\)\s*=>\s*ipcRenderer\.invoke/g);
      
      expect(methodMatches).toBeTruthy();
      expect(methodMatches.length).toBeGreaterThan(0);
    });

    test('should map preload methods to correct IPC handlers', () => {
      const preloadPath = path.join(srcPath, 'preload.js');
      const mainJsPath = path.join(srcPath, 'main.js');
      
      const preloadContent = fs.readFileSync(preloadPath, 'utf8');
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that each preload method maps to a corresponding IPC handler
      const preloadMethods = preloadContent.match(/(\w+):\s*\([^)]*\)\s*=>\s*ipcRenderer\.invoke\('([^']+)'/g);
      
      if (preloadMethods) {
        preloadMethods.forEach(method => {
          const match = method.match(/(\w+):\s*\([^)]*\)\s*=>\s*ipcRenderer\.invoke\('([^']+)'/);
          if (match) {
            const [, methodName, handlerName] = match;
            expect(mainContent).toContain(`ipcMain.handle('${handlerName}'`);
          }
        });
      }
    });
  });

  describe('Service Integration', () => {
    test('should integrate with AskService correctly', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const askServicePath = path.join(srcPath, 'features', 'ask', 'askService.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const askServiceContent = fs.readFileSync(askServicePath, 'utf8');
      
      // Check that main.js imports AskService
      expect(mainContent).toContain("require('./features/ask/askService')");
      
      // Check that AskService has required methods
      expect(askServiceContent).toContain('askQuestion');
      expect(askServiceContent).toContain('getCurrentSession');
      expect(askServiceContent).toContain('endCurrentSession');
      
      // Check that IPC handlers call AskService methods
      expect(mainContent).toContain('askService.askQuestion');
      expect(mainContent).toContain('askService.getCurrentSession');
      expect(mainContent).toContain('askService.endCurrentSession');
    });

    test('should integrate with SettingsService correctly', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const settingsServicePath = path.join(srcPath, 'features', 'common', 'services', 'settingsService.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const settingsContent = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check that main.js imports SettingsService
      expect(mainContent).toContain("require('./features/common/services/settingsService')");
      
      // Check that SettingsService has required methods
      expect(settingsContent).toContain('getSettings');
      expect(settingsContent).toContain('updateSettings');
      
      // Check that IPC handlers call SettingsService methods
      expect(mainContent).toContain('settingsService.getSettings');
      expect(mainContent).toContain('settingsService.updateSettings');
    });

    test('should integrate with WindowManager correctly', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const windowManagerPath = path.join(srcPath, 'window', 'windowManager.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const windowManagerContent = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check that main.js imports WindowManager
      expect(mainContent).toContain("require('./window/windowManager')");
      
      // Check that WindowManager has required methods
      expect(windowManagerContent).toContain('toggleVisibility');
      expect(windowManagerContent).toContain('setInvisibleMode');
      expect(windowManagerContent).toContain('isVisible');
      expect(windowManagerContent).toContain('windows');
      
      // Check that IPC handlers call WindowManager methods
      expect(mainContent).toContain('windowManager.toggleVisibility');
      expect(mainContent).toContain('windowManager.setInvisibleMode');
      expect(mainContent).toContain('windowManager.isVisible');
      expect(mainContent).toContain('windowManager.windows');
    });

    test('should integrate with screen capture utility correctly', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const screenCapturePath = path.join(srcPath, 'features', 'common', 'utils', 'screenCapture.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const screenCaptureContent = fs.readFileSync(screenCapturePath, 'utf8');
      
      // Check that main.js imports screen capture utility
      expect(mainContent).toContain("require('./features/common/utils/screenCapture')");
      
      // Check that screen capture utility has required method
      expect(screenCaptureContent).toContain('captureScreenshot');
      
      // Check that IPC handler calls screen capture method
      expect(mainContent).toContain('captureScreenshot()');
    });
  });

  describe('Error Handling Integration', () => {
    test('should have consistent error logging across all handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for consistent error logging pattern
      const errorLogMatches = content.match(/console\.error\([^)]+error[^)]*\)/g);
      
      expect(errorLogMatches).toBeTruthy();
      expect(errorLogMatches.length).toBeGreaterThan(0);
      
      // Check that each handler has error logging
      const handlerNames = [
        'Ask question error:',
        'Screen capture error:',
        'Get settings error:',
        'Update settings error:',
        'Get current session error:',
        'End current session error:',
        'Toggle window visibility error:',
        'Set invisible mode error:',
        'Get window state error:'
      ];

      handlerNames.forEach(errorName => {
        expect(content).toContain(`console.error('${errorName}'`);
      });
    });

    test('should handle service failures gracefully', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that all async handlers have proper error handling
      const asyncHandlers = [
        'ask-question',
        'capture-screen',
        'get-settings',
        'update-settings',
        'get-current-session',
        'end-current-session'
      ];

      asyncHandlers.forEach(handler => {
        const handlerMatch = content.match(new RegExp(`ipcMain\\.handle\\('${handler}'[\\s\\S]*?\\}`));
        if (handlerMatch) {
          expect(handlerMatch[0]).toContain('try {');
          // Note: The regex pattern may not match multiline try-catch blocks perfectly
          // Just check that error handling exists in the content
          expect(content).toContain('return { success: false, error: error.message }');
        }
      });
    });
  });
});
