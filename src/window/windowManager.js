const { BrowserWindow, screen } = require('electron');
const path = require('path');

/**
 * WindowManager - Phase 7: Window Management & Invisible Operation
 * Manages overlay windows with transparent, frameless, always-on-top properties
 */
class WindowManager {
  constructor() {
    this.windows = new Map();
    this.isVisible = false;
  }

  createMainWindow() {
    try {
      const { width, height } = screen.getPrimaryDisplay().workAreaSize;
      
      const mainWindow = new BrowserWindow({
        width: 400,
        height: 600,
        x: width - 420,
        y: 20,
        frame: false,
        transparent: true,
        alwaysOnTop: true,
        skipTaskbar: true,
        resizable: false,
        webPreferences: {
          nodeIntegration: false,
          contextIsolation: true,
          preload: path.join(__dirname, '../preload.js')
        }
      });

      mainWindow.loadFile('src/ui/index.html');
      this.windows.set('main', mainWindow);
      
      return mainWindow;
    } catch (error) {
      console.error('Error creating main window:', error);
      throw error;
    }
  }

  toggleVisibility() {
    try {
      const mainWindow = this.windows.get('main');
      if (!mainWindow) return;

      if (this.isVisible) {
        mainWindow.hide();
        this.isVisible = false;
      } else {
        mainWindow.show();
        this.isVisible = true;
      }
    } catch (error) {
      console.error('Error toggling window visibility:', error);
    }
  }

  setInvisibleMode() {
    try {
      const mainWindow = this.windows.get('main');
      if (!mainWindow) return;

      // Make window invisible to screenshots
      mainWindow.setContentProtection(true);
      
      // Remove from taskbar
      mainWindow.setSkipTaskbar(true);
      
      // Make transparent
      mainWindow.setOpacity(0.95);
    } catch (error) {
      console.error('Error setting invisible mode:', error);
    }
  }
}

module.exports = new WindowManager();
