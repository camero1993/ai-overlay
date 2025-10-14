// Load environment variables first
require('dotenv').config();

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// Add this import at the top
const sqliteClient = require('./features/common/services/sqliteClient');
const settingsService = require('./features/common/services/settingsService');
const userService = require('./features/common/services/userService');
const askService = require('./features/ask/askService');
const { captureScreenshot } = require('./features/common/utils/screenCapture');
const ErrorHandler = require('./features/common/errorHandler');
const windowManager = require('./window/windowManager');

// Global variables
let mainWindow;
let isQuitting = false;

// Service initialization (will be expanded in later phases)
let services = {
  database: null,
  ai: null,
  settings: null,
  user: null,
  ask: null
};

app.whenReady().then(() => {
  // Initialize services first
  initializeServices();
  // Setup IPC communication
  setupIPC();
  // Create main window
  createMainWindow();
});

function createMainWindow() {
  mainWindow = windowManager.createMainWindow();
  
  // Development tools in dev mode
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

function initializeServices() {
  try {
    // Initialize database
    sqliteClient.connect();
    services.database = sqliteClient;
    console.log('Database service initialized');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    ErrorHandler.handleError(error, 'Database Initialization');
  }
  
  try {
    // Initialize settings
    services.settings = settingsService;
    console.log('Settings service initialized');
  } catch (error) {
    console.error('Failed to initialize settings:', error);
    ErrorHandler.handleError(error, 'Settings Initialization');
  }

  try {
    // Initialize user service
    services.user = userService;
    console.log('User service initialized');
  } catch (error) {
    console.error('Failed to initialize user service:', error);
    ErrorHandler.handleError(error, 'User Service Initialization');
  }

  try {
    // Initialize ask service
    services.ask = askService;
    console.log('Ask service initialized');
  } catch (error) {
    console.error('Failed to initialize ask service:', error);
    ErrorHandler.handleError(error, 'Ask Service Initialization');
  }
}

  function setupIPC() {
    // Phase 8: Feature-Specific IPC Handlers ✅ COMPLETE
    // Basic IPC handlers - will be expanded in Phase 8
  ipcMain.handle('app-ready', () => {
    try {
      return { success: true, message: 'App is ready' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  });
  
  ipcMain.handle('get-app-info', () => {
    try {
      return { success: true, data: { name: app.getName(), version: app.getVersion(), platform: process.platform } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  });

  // Phase 5: Ask feature handlers
  ipcMain.handle('ask-question', async (event, question) => {
    try {
      if (!question || typeof question !== 'string') {
        return { success: false, error: 'Invalid question provided' };
      }

      const response = await askService.askQuestion(question);
      return { success: true, data: response };
    } catch (error) {
      console.error('Ask question error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('capture-screen', async () => {
    try {
      const screenshot = await captureScreenshot();
      return { success: true, data: screenshot };
    } catch (error) {
      console.error('Screen capture error:', error);
      return { success: false, error: error.message };
    }
  });

  // Settings handlers
  ipcMain.handle('get-settings', async () => {
    try {
      const settings = settingsService.getSettings();
      return { success: true, data: settings };
    } catch (error) {
      console.error('Get settings error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('update-settings', async (event, settings) => {
    try {
      settingsService.updateSettings(settings);
      return { success: true };
    } catch (error) {
      console.error('Update settings error:', error);
      return { success: false, error: error.message };
    }
  });

  // Session management handlers
  ipcMain.handle('get-current-session', async () => {
    try {
      const session = askService.getCurrentSession();
      return { success: true, data: session };
    } catch (error) {
      console.error('Get current session error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('end-current-session', async () => {
    try {
      await askService.endCurrentSession();
      return { success: true };
    } catch (error) {
      console.error('End current session error:', error);
      return { success: false, error: error.message };
    }
  });

  // Window management handlers
  ipcMain.handle('toggle-window-visibility', () => {
    try {
      windowManager.toggleVisibility();
      return { success: true };
    } catch (error) {
      console.error('Toggle window visibility error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('set-invisible-mode', () => {
    try {
      windowManager.setInvisibleMode();
      return { success: true };
    } catch (error) {
      console.error('Set invisible mode error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('get-window-state', () => {
    try {
      return { success: true, data: { isVisible: windowManager.isVisible, windowCount: windowManager.windows.size } };
    } catch (error) {
      console.error('Get window state error:', error);
      return { success: false, error: error.message };
    }
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
});

app.on('before-quit', () => {
  isQuitting = true;
  // Cleanup services here
  if (services.database) {
    try {
      services.database.close();
      console.log('Database connection closed');
    } catch (error) {
      console.error('Error closing database:', error);
    }
  }
});
