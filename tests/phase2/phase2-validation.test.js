/**
 * Phase 2 Validation Tests
 * Detailed validation of all Phase 2 requirements
 */

const fs = require('fs');
const path = require('path');

describe('Phase 2 Validation Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const windowPath = path.join(srcPath, 'window');
  const commonPath = path.join(srcPath, 'features', 'common');

  describe('Enhanced Main Process Validation', () => {
    test('should have proper main.js structure', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      expect(fs.existsSync(mainJsPath)).toBe(true);
      
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for required imports
      expect(content).toContain("const { app, BrowserWindow, ipcMain } = require('electron')");
      expect(content).toContain("const path = require('path')");
      
      // Check for global variables
      expect(content).toContain('let mainWindow');
      expect(content).toContain('let isQuitting = false');
      expect(content).toContain('let services = {');
      
      // Check for service properties
      expect(content).toContain('database: null');
      expect(content).toContain('ai: null');
      expect(content).toContain('settings: null');
    });

    test('should have createMainWindow function with proper configuration', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for function declaration
      expect(content).toContain('function createMainWindow() {');
      
      // Phase 7: BrowserWindow configuration moved to WindowManager
      expect(content).toContain('windowManager');
      expect(content).toContain('createMainWindow');
      
      // Phase 7: webPreferences moved to WindowManager
      // These are now in WindowManager, not main.js
      
      // Phase 7: File loading moved to WindowManager
      // loadFile is now in WindowManager, not main.js
    });

    test('should have development mode support', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for dev mode detection
      expect(content).toContain('if (process.argv.includes(\'--dev\')) {');
      expect(content).toContain('mainWindow.webContents.openDevTools()');
    });

    test('should have proper app lifecycle handlers', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for app.whenReady
      expect(content).toContain('app.whenReady().then(() => {');
      
      // Check for window-all-closed handler
      expect(content).toContain('app.on(\'window-all-closed\'');
      expect(content).toContain('if (process.platform !== \'darwin\') app.quit()');
      
      // Check for activate handler
      expect(content).toContain('app.on(\'activate\'');
      expect(content).toContain('if (BrowserWindow.getAllWindows().length === 0) createMainWindow()');
      
      // Check for before-quit handler
      expect(content).toContain('app.on(\'before-quit\'');
      expect(content).toContain('isQuitting = true');
    });
  });

  describe('Service Initialization Validation', () => {
    test('should have initializeServices function', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for function declaration
      expect(content).toContain('function initializeServices() {');
      expect(content).toContain('// Initialize database');
      expect(content).toContain('sqliteClient.connect()');
      expect(content).toContain('console.log(\'Database service initialized\')');
    });

    test('should call initializeServices in correct order', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that initializeServices is called in app.whenReady
      const appReadyIndex = content.indexOf('app.whenReady().then(() => {');
      const initServicesIndex = content.indexOf('initializeServices()');
      
      expect(initServicesIndex).toBeGreaterThan(appReadyIndex);
    });
  });

  describe('IPC Communication Validation', () => {
    test('should have setupIPC function', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for function declaration
      expect(content).toContain('function setupIPC() {');
      expect(content).toContain('// Basic IPC handlers - will be expanded in Phase 8');
    });

    test('should have app-ready IPC handler', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for app-ready handler
      expect(content).toContain('ipcMain.handle(\'app-ready\'');
      expect(content).toContain('return { success: true, message: \'App is ready\' }');
    });

    test('should have get-app-info IPC handler', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for get-app-info handler
      expect(content).toContain('ipcMain.handle(\'get-app-info\'');
      expect(content).toContain('name: app.getName()');
      expect(content).toContain('version: app.getVersion()');
      expect(content).toContain('platform: process.platform');
    });

    test('should call setupIPC in correct order', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that setupIPC is called after initializeServices
      const initServicesIndex = content.indexOf('initializeServices()');
      const setupIPCIndex = content.indexOf('setupIPC()');
      
      expect(setupIPCIndex).toBeGreaterThan(initServicesIndex);
    });
  });

  describe('Preload Script Validation', () => {
    test('should have proper preload.js structure', () => {
      const preloadJsPath = path.join(srcPath, 'preload.js');
      expect(fs.existsSync(preloadJsPath)).toBe(true);
      
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check for required imports
      expect(content).toContain("const { contextBridge, ipcRenderer } = require('electron')");
      
      // Check for contextBridge usage
      expect(content).toContain('contextBridge.exposeInMainWorld(\'electronAPI\', {');
    });

    test('should have app lifecycle API methods', () => {
      const preloadJsPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check for app lifecycle methods
      expect(content).toContain('appReady: () => ipcRenderer.invoke(\'app-ready\')');
      expect(content).toContain('getAppInfo: () => ipcRenderer.invoke(\'get-app-info\')');
    });

    test('should have implemented API methods', () => {
      const preloadJsPath = path.join(srcPath, 'preload.js');
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check for implemented API methods (Phase 5 implementation)
      expect(content).toContain('askQuestion: (question) => ipcRenderer.invoke(\'ask-question\', question)');
      expect(content).toContain('captureScreen: () => ipcRenderer.invoke(\'capture-screen\')');
      expect(content).toContain('getSettings: () => ipcRenderer.invoke(\'get-settings\')');
      expect(content).toContain('updateSettings: (settings) => ipcRenderer.invoke(\'update-settings\', settings)');
    });
  });

  describe('Window Manager Validation', () => {
    test('should have proper windowManager.js structure', () => {
      const windowManagerPath = path.join(windowPath, 'windowManager.js');
      expect(fs.existsSync(windowManagerPath)).toBe(true);
      
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check for required imports
      expect(content).toContain("const { BrowserWindow, screen } = require('electron')");
      expect(content).toContain("const path = require('path')");
    });

    test('should have WindowManager class', () => {
      const windowManagerPath = path.join(windowPath, 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check for class declaration
      expect(content).toContain('class WindowManager {');
      
      // Check for constructor
      expect(content).toContain('constructor() {');
      expect(content).toContain('this.windows = new Map()');
      expect(content).toContain('this.isVisible = false');
    });

    test('should have createMainWindow method', () => {
      const windowManagerPath = path.join(windowPath, 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check for method declaration
      expect(content).toContain('createMainWindow() {');
      
      // Check for screen size calculation
      expect(content).toContain('screen.getPrimaryDisplay()');
      expect(content).toContain('workAreaSize');
      
      // Phase 7: Updated to overlay window configuration
      expect(content).toContain('width: 400');
      expect(content).toContain('height: 600');
      expect(content).toContain('x: width - 420');
      expect(content).toContain('y: 20');
      
      // Check for webPreferences
      expect(content).toContain('webPreferences: {');
      expect(content).toContain('nodeIntegration: false');
      expect(content).toContain('contextIsolation: true');
      
      // Check for window tracking
      expect(content).toContain('this.windows.set(\'main\', mainWindow)');
      expect(content).toContain('return mainWindow');
    });

    test('should have toggleVisibility method', () => {
      const windowManagerPath = path.join(windowPath, 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check for method declaration
      expect(content).toContain('toggleVisibility() {');
      
      // Check for window retrieval
      expect(content).toContain('this.windows.get(\'main\')');
      
      // Check for visibility logic
      expect(content).toContain('if (this.isVisible) {');
      expect(content).toContain('mainWindow.hide()');
      expect(content).toContain('this.isVisible = false');
      expect(content).toContain('} else {');
      expect(content).toContain('mainWindow.show()');
      expect(content).toContain('this.isVisible = true');
    });

    test('should have proper module export', () => {
      const windowManagerPath = path.join(windowPath, 'windowManager.js');
      const content = fs.readFileSync(windowManagerPath, 'utf8');
      
      // Check for proper export
      expect(content).toContain('module.exports = new WindowManager()');
    });
  });

  describe('Error Handler Validation', () => {
    test('should have proper errorHandler.js structure', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      expect(fs.existsSync(errorHandlerPath)).toBe(true);
      
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for class declaration
      expect(content).toContain('class ErrorHandler {');
    });

    test('should have handleError static method', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for method declaration
      expect(content).toContain('static handleError(error, context = \'Unknown\') {');
      
      // Check for error logging
      expect(content).toContain('console.error(`[${context}] Error:`, error)');
      
      // Check for production logging
      expect(content).toContain('if (process.env.NODE_ENV === \'production\') {');
    });

    test('should have handleUncaughtException static method', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for method declaration
      expect(content).toContain('static handleUncaughtException(error) {');
      expect(content).toContain('console.error(\'Uncaught Exception:\', error)');
      expect(content).toContain('process.exit(1)');
    });

    test('should have handleUnhandledRejection static method', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for method declaration
      expect(content).toContain('static handleUnhandledRejection(reason, promise) {');
      expect(content).toContain('console.error(\'Unhandled Rejection at:\', promise, \'reason:\', reason)');
    });

    test('should have global error handlers setup', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for global handlers
      expect(content).toContain('process.on(\'uncaughtException\', ErrorHandler.handleUncaughtException)');
      expect(content).toContain('process.on(\'unhandledRejection\', ErrorHandler.handleUnhandledRejection)');
    });

    test('should have proper module export', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check for proper export
      expect(content).toContain('module.exports = ErrorHandler');
    });
  });

  describe('File Structure Validation', () => {
    test('should have proper directory structure', () => {
      // Check for required directories
      expect(fs.existsSync(srcPath)).toBe(true);
      expect(fs.existsSync(windowPath)).toBe(true);
      expect(fs.existsSync(commonPath)).toBe(true);
      
      // Check for required files
      expect(fs.existsSync(path.join(srcPath, 'main.js'))).toBe(true);
      expect(fs.existsSync(path.join(srcPath, 'preload.js'))).toBe(true);
      expect(fs.existsSync(path.join(windowPath, 'windowManager.js'))).toBe(true);
      expect(fs.existsSync(path.join(commonPath, 'errorHandler.js'))).toBe(true);
    });

    test('should have proper file extensions', () => {
      const files = [
        path.join(srcPath, 'main.js'),
        path.join(srcPath, 'preload.js'),
        path.join(windowPath, 'windowManager.js'),
        path.join(commonPath, 'errorHandler.js')
      ];
      
      files.forEach(file => {
        expect(path.extname(file)).toBe('.js');
      });
    });
  });

  describe('Code Quality Validation', () => {
    test('should have consistent indentation', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      const lines = content.split('\n');
      const indentedLines = lines.filter(line => line.startsWith('  '));
      expect(indentedLines.length).toBeGreaterThan(0);
    });

    test('should have proper function declarations', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for function declarations
      expect(content).toContain('function createMainWindow() {');
      expect(content).toContain('function initializeServices() {');
      expect(content).toContain('function setupIPC() {');
    });

    test('should have proper variable declarations', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for proper variable declarations
      expect(content).toContain('let mainWindow');
      expect(content).toContain('let isQuitting = false');
      expect(content).toContain('let services = {');
    });

    test('should have proper comments', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for helpful comments
      expect(content).toContain('// Global variables');
      expect(content).toContain('// Service initialization (will be expanded in later phases)');
      expect(content).toContain('// Development tools in dev mode');
      expect(content).toContain('// Basic IPC handlers - will be expanded in Phase 8');
    });
  });

  describe('Integration Points Validation', () => {
    test('should have proper service initialization integration', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that services object is defined
      expect(content).toContain('let services = {');
      expect(content).toContain('database: null');
      expect(content).toContain('ai: null');
      expect(content).toContain('settings: null');
    });

    test('should have proper IPC integration', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const preloadJsPath = path.join(srcPath, 'preload.js');
      
      const mainContent = fs.readFileSync(mainJsPath, 'utf8');
      const preloadContent = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check that IPC handlers match preload API
      expect(mainContent).toContain('app-ready');
      expect(preloadContent).toContain('appReady');
      
      expect(mainContent).toContain('get-app-info');
      expect(preloadContent).toContain('getAppInfo');
    });

    test('should have proper error handling integration', () => {
      const errorHandlerPath = path.join(commonPath, 'errorHandler.js');
      const content = fs.readFileSync(errorHandlerPath, 'utf8');
      
      // Check that error handlers are properly set up
      expect(content).toContain('process.on(\'uncaughtException\'');
      expect(content).toContain('process.on(\'unhandledRejection\'');
    });
  });
});
