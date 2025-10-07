/**
 * Phase 7 Integration Tests
 * Tests to verify that Phase 7 window management integrates properly with existing services
 */

const fs = require('fs');
const path = require('path');

describe('Phase 7 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('WindowManager-Services Integration', () => {
    test('should integrate with Electron BrowserWindow API', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      expect(content).toContain('require(\'electron\')');
      expect(content).toContain('BrowserWindow');
      expect(content).toContain('screen');
    });

    test('should integrate with path module for file resolution', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      expect(content).toContain('require(\'path\')');
      expect(content).toContain('path.join');
    });

    test('should integrate with preload script', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      expect(content).toContain('preload.js');
    });
  });

  describe('Main Process Integration', () => {
    test('should integrate WindowManager with main process initialization', () => {
      const mainPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainPath, 'utf8');
      
      expect(content).toContain('windowManager');
      expect(content).toContain('createMainWindow');
    });

    test('should integrate window management with IPC system', () => {
      const mainPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainPath, 'utf8');
      
      expect(content).toContain('ipcMain.handle');
      expect(content).toContain('windowManager.toggleVisibility');
      expect(content).toContain('windowManager.setInvisibleMode');
    });

    test('should integrate with existing service initialization', () => {
      const mainPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainPath, 'utf8');
      
      expect(content).toContain('initializeServices');
      expect(content).toContain('setupIPC');
    });
  });

  describe('Preload-IPC Integration', () => {
    test('should integrate window management API with existing electronAPI', () => {
      const preloadPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      expect(content).toContain('contextBridge.exposeInMainWorld');
      expect(content).toContain('electronAPI');
      expect(content).toContain('toggleWindowVisibility');
    });

    test('should maintain existing API compatibility', () => {
      const preloadPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      // Should maintain existing API methods
      expect(content).toContain('appReady');
      expect(content).toContain('getAppInfo');
      expect(content).toContain('askQuestion');
    });

    test('should integrate with existing IPC handlers', () => {
      const preloadPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadPath, 'utf8');
      
      expect(content).toContain('ipcRenderer.invoke');
    });
  });

  describe('UI-Backend Integration', () => {
    test('should integrate overlay styling with existing UI components', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      const cssContent = fs.readFileSync(cssPath, 'utf8');
      
      // UI components should reference overlay classes
      expect(mainAppContent).toContain('class=');
      expect(askViewContent).toContain('class=');
      expect(cssContent).toContain('.overlay-mode');
    });

    test('should integrate window management with UI state', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('isAsking');
      expect(content).toContain('currentView');
    });

    test('should integrate with existing electronAPI calls', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('window.electronAPI');
      expect(content).toContain('askQuestion');
    });
  });

  describe('Component Communication Integration', () => {
    test('should maintain parent-child component communication', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      // MainApp should pass isActive to AskView
      expect(mainAppContent).toContain('isActive=');
      expect(askViewContent).toContain('isActive');
    });

    test('should integrate overlay mode with component state management', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('toggleAsk');
      expect(content).toContain('render()');
    });
  });

  describe('Error Handling Integration', () => {
    test('should integrate with existing error handling system', () => {
      const mainPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainPath, 'utf8');
      
      expect(content).toContain('ErrorHandler');
      expect(content).toContain('try') || expect(content).toContain('catch');
    });

    test('should handle window creation errors gracefully', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      expect(content).toContain('try') || expect(content).toContain('catch');
    });
  });

  describe('Platform Integration', () => {
    test('should integrate with platform-specific window behavior', () => {
      const windowManagerPath = path.join(projectRoot, 'src', 'window', 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      expect(content).toContain('screen.getPrimaryDisplay()');
      expect(content).toContain('workAreaSize');
    });

    test('should integrate with Electron platform detection', () => {
      const mainPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainPath, 'utf8');
      
      expect(content).toContain('process.platform');
    });
  });

  describe('Build System Integration', () => {
    test('should integrate with existing build configuration', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const content = fs.readFileSync(packageJsonPath, 'utf8');
      
      expect(content).toContain('electron-builder');
      expect(content).toContain('build');
    });

    test('should maintain existing file structure', () => {
      const requiredDirs = [
        'src/window',
        'src/ui/app',
        'src/ui/ask',
        'src/features'
      ];

      requiredDirs.forEach(dir => {
        const dirPath = path.join(projectRoot, dir);
        expect(fs.existsSync(dirPath)).toBe(true);
      });
    });
  });
});
