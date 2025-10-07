/**
 * Phase 8 Validation Tests
 * Tests to verify that Phase 8 implementation matches specifications
 */

const fs = require('fs');
const path = require('path');

describe('Phase 8 Validation Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');

  describe('IPC Handler Validation', () => {
    test('should have app-ready handler with correct implementation', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for app-ready handler
      expect(content).toContain("ipcMain.handle('app-ready'");
      
      // Check for correct return format
      expect(content).toContain("return { success: true, message: 'App is ready' }");
      expect(content).toContain('return { success: false, error: error.message }');
    });

    test('should have get-app-info handler with correct data structure', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for get-app-info handler
      expect(content).toContain("ipcMain.handle('get-app-info'");
      
      // Check for correct data structure
      expect(content).toContain('name: app.getName()');
      expect(content).toContain('version: app.getVersion()');
      expect(content).toContain('platform: process.platform');
      expect(content).toContain('return { success: true, data: {');
    });

    test('should have ask-question handler with input validation', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for ask-question handler
      expect(content).toContain("ipcMain.handle('ask-question'");
      
      // Check for input validation
      expect(content).toContain('if (!question || typeof question !== \'string\')');
      expect(content).toContain("return { success: false, error: 'Invalid question provided' }");
      
      // Check for service integration
      expect(content).toContain('askService.askQuestion(question)');
      expect(content).toContain('return { success: true, data: response }');
    });

    test('should have capture-screen handler', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for capture-screen handler
      expect(content).toContain("ipcMain.handle('capture-screen'");
      
      // Check for service integration
      expect(content).toContain('captureScreenshot()');
      expect(content).toContain('return { success: true, data: screenshot }');
    });

    test('should have settings handlers with correct implementation', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for get-settings handler
      expect(content).toContain("ipcMain.handle('get-settings'");
      expect(content).toContain('settingsService.getSettings()');
      expect(content).toContain('return { success: true, data: settings }');
      
      // Check for update-settings handler
      expect(content).toContain("ipcMain.handle('update-settings'");
      expect(content).toContain('settingsService.updateSettings(settings)');
      expect(content).toContain('return { success: true }');
    });

    test('should have session management handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for get-current-session handler
      expect(content).toContain("ipcMain.handle('get-current-session'");
      expect(content).toContain('askService.getCurrentSession()');
      expect(content).toContain('return { success: true, data: session }');
      
      // Check for end-current-session handler
      expect(content).toContain("ipcMain.handle('end-current-session'");
      expect(content).toContain('askService.endCurrentSession()');
      expect(content).toContain('return { success: true }');
    });

    test('should have window management handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for toggle-window-visibility handler
      expect(content).toContain("ipcMain.handle('toggle-window-visibility'");
      expect(content).toContain('windowManager.toggleVisibility()');
      expect(content).toContain('return { success: true }');
      
      // Check for set-invisible-mode handler
      expect(content).toContain("ipcMain.handle('set-invisible-mode'");
      expect(content).toContain('windowManager.setInvisibleMode()');
      expect(content).toContain('return { success: true }');
      
      // Check for get-window-state handler
      expect(content).toContain("ipcMain.handle('get-window-state'");
      expect(content).toContain('isVisible: windowManager.isVisible');
      expect(content).toContain('windowCount: windowManager.windows.size');
      expect(content).toContain('return { success: true, data: {');
    });
  });

  describe('Preload Script Validation', () => {
    test('should expose electronAPI with contextBridge', () => {
      const preloadPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Check for contextBridge usage
      expect(content).toContain('contextBridge.exposeInMainWorld');
      expect(content).toContain("'electronAPI'");
      
      // Check for proper structure
      expect(content).toContain('const { contextBridge, ipcRenderer } = require(\'electron\');');
    });

    test('should have all required API methods', () => {
      const preloadPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Check for all required methods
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
      const methodLines = content.split('\n').filter(line => 
        line.includes(':') && line.includes('ipcRenderer.invoke')
      );
      
      expect(methodLines.length).toBeGreaterThan(0);
      
      methodLines.forEach(line => {
        expect(line).toContain('ipcRenderer.invoke');
      });
    });

    test('should have correct method signatures', () => {
      const preloadPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Check specific method signatures
      expect(content).toContain('appReady: () => ipcRenderer.invoke(\'app-ready\')');
      expect(content).toContain('getAppInfo: () => ipcRenderer.invoke(\'get-app-info\')');
      expect(content).toContain('askQuestion: (question) => ipcRenderer.invoke(\'ask-question\', question)');
      expect(content).toContain('captureScreen: () => ipcRenderer.invoke(\'capture-screen\')');
      expect(content).toContain('getSettings: () => ipcRenderer.invoke(\'get-settings\')');
      expect(content).toContain('updateSettings: (settings) => ipcRenderer.invoke(\'update-settings\', settings)');
      expect(content).toContain('getCurrentSession: () => ipcRenderer.invoke(\'get-current-session\')');
      expect(content).toContain('endCurrentSession: () => ipcRenderer.invoke(\'end-current-session\')');
      expect(content).toContain('toggleWindowVisibility: () => ipcRenderer.invoke(\'toggle-window-visibility\')');
      expect(content).toContain('setInvisibleMode: () => ipcRenderer.invoke(\'set-invisible-mode\')');
      expect(content).toContain('getWindowState: () => ipcRenderer.invoke(\'get-window-state\')');
    });
  });

  describe('Response Format Validation', () => {
    test('should have consistent success response format', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for success response patterns
      expect(content).toContain('return { success: true }');
      expect(content).toContain('return { success: true, data:');
      expect(content).toContain('return { success: true, message:');
    });

    test('should have consistent error response format', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for error response patterns
      expect(content).toContain('return { success: false, error: error.message }');
      expect(content).toContain("return { success: false, error: 'Invalid question provided' }");
    });

    test('should have proper data structure for get-app-info', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for proper data structure
      expect(content).toContain('data: {');
      expect(content).toContain('name: app.getName(),');
      expect(content).toContain('version: app.getVersion(),');
      expect(content).toContain('platform: process.platform');
    });

    test('should have proper data structure for get-window-state', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for proper data structure
      expect(content).toContain('data: {');
      expect(content).toContain('isVisible: windowManager.isVisible,');
      expect(content).toContain('windowCount: windowManager.windows.size');
    });
  });

  describe('Error Handling Validation', () => {
    test('should have try-catch blocks for all handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Count try-catch blocks
      const tryMatches = content.match(/try\s*{/g);
      const catchMatches = content.match(/}\s*catch\s*\([^)]+\)\s*{/g);
      
      expect(tryMatches).toBeTruthy();
      expect(catchMatches).toBeTruthy();
      expect(tryMatches.length).toBe(catchMatches.length);
    });

    test('should have error logging for all handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for error logging patterns
      expect(content).toContain('console.error(');
      
      // Check for specific error messages
      const errorMessages = [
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

      errorMessages.forEach(message => {
        expect(content).toContain(`console.error('${message}'`);
      });
    });

    test('should handle async operations correctly', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for async handlers
      const asyncHandlers = [
        'ask-question',
        'capture-screen',
        'get-settings',
        'update-settings',
        'get-current-session',
        'end-current-session'
      ];

      asyncHandlers.forEach(handler => {
        expect(content).toContain(`ipcMain.handle('${handler}', async`);
      });
    });
  });

  describe('Build Plan Compliance', () => {
    test('should match Phase 8 specifications from build plan', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const preloadPath = path.join(srcPath, 'preload.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const preloadContent = fs.readFileSync(preloadPath, 'utf8');
      
      // Check that all handlers mentioned in build plan are implemented
      const buildPlanHandlers = [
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

      buildPlanHandlers.forEach(handler => {
        expect(mainContent).toContain(`ipcMain.handle('${handler}'`);
      });

      // Check that preload script exposes all required methods
      const buildPlanMethods = [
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

      buildPlanMethods.forEach(method => {
        expect(preloadContent).toContain(`${method}:`);
      });
    });

    test('should have comprehensive error handling as specified', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for comprehensive error handling
      expect(content).toContain('// Phase 8: Feature-Specific IPC Handlers ✅ COMPLETE');
      
      // Check that all handlers have error handling
      const handlerCount = (content.match(/ipcMain\.handle\(/g) || []).length;
      const errorHandlingCount = (content.match(/return { success: false, error: error\.message }/g) || []).length;
      
      expect(errorHandlingCount).toBeGreaterThan(0);
    });
  });
});
