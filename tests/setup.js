/**
 * Jest Setup File for Phase 1 Tests
 */

// Set up test environment
process.env.NODE_ENV = 'test';

// Mock console methods to reduce noise during tests
const originalConsole = console;
global.console = {
  ...originalConsole,
  log: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  info: jest.fn(),
  debug: jest.fn()
};

// Set up test timeout
jest.setTimeout(30000);

// Global test utilities
global.testUtils = {
  // Helper to create temporary test files
  createTempFile: (content = 'test content') => {
    const fs = require('fs');
    const path = require('path');
    const os = require('os');
    
    const tempDir = os.tmpdir();
    const tempFile = path.join(tempDir, `test-${Date.now()}.txt`);
    fs.writeFileSync(tempFile, content);
    return tempFile;
  },
  
  // Helper to clean up temporary files
  cleanupTempFile: (filePath) => {
    const fs = require('fs');
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      // Ignore cleanup errors
    }
  },
  
  // Helper to check if file exists
  fileExists: (filePath) => {
    const fs = require('fs');
    return fs.existsSync(filePath);
  },
  
  // Helper to read file content
  readFile: (filePath) => {
    const fs = require('fs');
    return fs.readFileSync(filePath, 'utf8');
  }
};

// Mock Electron modules for testing
jest.mock('electron', () => ({
  app: {
    whenReady: jest.fn(() => Promise.resolve()),
    on: jest.fn(),
    getPath: jest.fn((name) => {
      const paths = {
        userData: '/tmp/test-user-data',
        temp: '/tmp'
      };
      return paths[name] || '/tmp';
    })
  },
  BrowserWindow: jest.fn(() => ({
    loadFile: jest.fn(),
    on: jest.fn(),
    show: jest.fn(),
    hide: jest.fn(),
    setContentProtection: jest.fn(),
    setSkipTaskbar: jest.fn(),
    setOpacity: jest.fn()
  })),
  ipcMain: {
    handle: jest.fn()
  },
  contextBridge: {
    exposeInMainWorld: jest.fn()
  },
  ipcRenderer: {
    invoke: jest.fn()
  }
}));

// Mock better-sqlite3 for testing
jest.mock('better-sqlite3', () => {
  return jest.fn(() => ({
    exec: jest.fn(),
    prepare: jest.fn(() => ({
      run: jest.fn(),
      get: jest.fn(),
      all: jest.fn()
    }))
  }));
});

// Mock electron-store for testing
jest.mock('electron-store', () => {
  return jest.fn(() => ({
    get: jest.fn(),
    set: jest.fn(),
    delete: jest.fn(),
    clear: jest.fn()
  }));
});

// Mock @electron/fuses for testing
jest.mock('@electron/fuses', () => ({
  FuseV1Options: {
    EnableCookieEncryption: 'EnableCookieEncryption'
  }
}));

// Global test cleanup
afterAll(() => {
  // Restore original console
  global.console = originalConsole;
});
