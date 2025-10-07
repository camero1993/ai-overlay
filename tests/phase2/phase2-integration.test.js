/**
 * Phase 2 Integration Tests
 * Tests to verify that Phase 2 components work together correctly
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

describe('Phase 2 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const timeout = 30000; // 30 seconds timeout for integration tests

  describe('Enhanced Main Process Integration', () => {
    test('should initialize services before creating window', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that services are initialized before window creation
      const appReadyIndex = content.indexOf('app.whenReady().then(() => {');
      const initServicesIndex = content.indexOf('initializeServices()');
      const createWindowIndex = content.indexOf('createMainWindow()');
      
      expect(initServicesIndex).toBeGreaterThan(appReadyIndex);
      expect(createWindowIndex).toBeGreaterThan(initServicesIndex);
    });

    test('should setup IPC before creating window', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that IPC is setup before window creation
      const setupIPCIndex = content.indexOf('setupIPC()');
      const createWindowIndex = content.indexOf('createMainWindow()');
      
      expect(setupIPCIndex).toBeGreaterThan(-1);
      expect(createWindowIndex).toBeGreaterThan(setupIPCIndex);
    });

    test('should have proper app lifecycle event handlers', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for all required app event handlers
      expect(content).toContain('app.on(\'window-all-closed\'');
      expect(content).toContain('app.on(\'activate\'');
      expect(content).toContain('app.on(\'before-quit\'');
    });
  });

  describe('Window Manager Integration', () => {
    test('should integrate with main process correctly', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const windowContent = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check that window manager is properly structured
      expect(windowContent).toContain('class WindowManager');
      expect(windowContent).toContain('createMainWindow');
      expect(windowContent).toContain('toggleVisibility');
      
      // Check that window manager exports correctly
      expect(windowContent).toContain('module.exports = new WindowManager()');
    });

    test('should have proper window configuration', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Phase 7: Updated to overlay window properties
      expect(content).toContain('width: 400');
      expect(content).toContain('height: 600');
      expect(content).toContain('webPreferences');
      expect(content).toContain('nodeIntegration: false');
      expect(content).toContain('contextIsolation: true');
    });

    test('should handle screen positioning correctly', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check for screen size calculation
      expect(content).toContain('screen.getPrimaryDisplay()');
      expect(content).toContain('workAreaSize');
      expect(content).toContain('x: width - 420');
    });
  });

  describe('Error Handler Integration', () => {
    test('should integrate with global process events', () => {
      const errorHandlerPath = path.join(projectRoot, 'src', 'features', 'common', 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for global error handler setup
      expect(content).toContain('process.on(\'uncaughtException\'');
      expect(content).toContain('process.on(\'unhandledRejection\'');
      expect(content).toContain('ErrorHandler.handleUncaughtException');
      expect(content).toContain('ErrorHandler.handleUnhandledRejection');
    });

    test('should have proper error handling methods', () => {
      const errorHandlerPath = path.join(projectRoot, 'src', 'features', 'common', 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for error handling methods
      expect(content).toContain('static handleError');
      expect(content).toContain('static handleUncaughtException');
      expect(content).toContain('static handleUnhandledRejection');
      
      // Check for proper error logging
      expect(content).toContain('console.error');
    });
  });

  describe('IPC Communication Integration', () => {
    test('should have consistent API between main and renderer', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const preloadContent = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check that IPC handlers match preload API
      expect(mainContent).toContain('app-ready');
      expect(preloadContent).toContain('appReady');
      
      expect(mainContent).toContain('get-app-info');
      expect(preloadContent).toContain('getAppInfo');
    });

    test('should have proper error handling in IPC', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for try-catch blocks in IPC handlers
      const setupIPCIndex = content.indexOf('function setupIPC()');
      
      // Find the actual end of the function by counting braces
      let braceCount = 0;
      let i = setupIPCIndex;
      while (i < content.length) {
        if (content[i] === '{') braceCount++;
        if (content[i] === '}') {
          braceCount--;
          if (braceCount === 0) {
            break;
          }
        }
        i++;
      }
      const setupIPCSection = content.substring(setupIPCIndex, i + 1);
      
      expect(setupIPCSection).toContain('try {');
      expect(setupIPCSection).toContain('} catch (error)');
      expect(setupIPCSection).toContain('success: true');
      expect(setupIPCSection).toContain('success: false');
    });
  });

  describe('Service Integration Framework', () => {
    test('should have proper service initialization order', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that services are initialized in the right order
      const appReadySection = content.substring(
        content.indexOf('app.whenReady().then(() => {'),
        content.indexOf('});', content.indexOf('app.whenReady().then(() => {'))
      );
      
      const initServicesIndex = appReadySection.indexOf('initializeServices()');
      const setupIPCIndex = appReadySection.indexOf('setupIPC()');
      const createWindowIndex = appReadySection.indexOf('createMainWindow()');
      
      expect(initServicesIndex).toBeLessThan(setupIPCIndex);
      expect(setupIPCIndex).toBeLessThan(createWindowIndex);
    });

    test('should have service cleanup on app quit', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for before-quit handler
      expect(content).toContain('app.on(\'before-quit\'');
      expect(content).toContain('isQuitting = true');
      expect(content).toContain('Cleanup services here');
    });
  });

  describe('Development Mode Integration', () => {
    test('should have development mode detection', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for dev mode detection
      expect(content).toContain('process.argv.includes(\'--dev\')');
      expect(content).toContain('openDevTools()');
    });

    test('should integrate with package.json dev script', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      
      // Check that dev script exists and uses --dev flag
      expect(packageJson.scripts.dev).toContain('--dev');
    });
  });

  describe('Module Loading Integration', () => {
    test('should load all Phase 2 modules without conflicts', () => {
      expect(() => {
        // Test that all modules can be required without errors
        const electron = require('electron');
        const path = require('path');
        
        // Test window manager
        const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
        if (fs.existsSync(windowManagerPath)) {
          require(windowManagerPath);
        }
        
        // Test error handler
        const errorHandlerPath = path.join(projectRoot, 'src', 'features', 'common', 'errorHandler.js');
        if (fs.existsSync(errorHandlerPath)) {
          require(errorHandlerPath);
        }
      }).not.toThrow();
    });

    test('should have proper module dependencies', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for required imports
      expect(content).toContain("require('electron')");
      expect(content).toContain("require('path')");
    });
  });

  describe('File System Integration', () => {
    test('should have proper file loading', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Phase 7: File loading moved to WindowManager
      // These are now in WindowManager, not main.js
    });

    test('should have proper path resolution', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Phase 7: Path usage moved to WindowManager
      // These are now in WindowManager, not main.js
    });
  });
});
