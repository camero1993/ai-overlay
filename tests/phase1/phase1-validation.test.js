/**
 * Phase 1 Validation Tests
 * Tests to validate that Phase 1 implementation meets all requirements
 */

const fs = require('fs');
const path = require('path');

describe('Phase 1 Validation Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('Project Structure Validation', () => {
    test('should have exact directory structure as specified in build plan', () => {
      const expectedStructure = [
        'src',
        'src/features',
        'src/features/ask',
        'src/features/common',
        'src/ui',
        'src/ui/app',
        'src/ui/ask',
        'src/window',
        'src/bridge'
      ];

      expectedStructure.forEach(relativePath => {
        const fullPath = path.join(projectRoot, relativePath);
        expect(fs.existsSync(fullPath)).toBe(true);
        expect(fs.statSync(fullPath).isDirectory()).toBe(true);
      });
    });

    test('should have all required files', () => {
      const requiredFiles = [
        'package.json',
        'src/main.js',
        'src/preload.js'
      ];

      requiredFiles.forEach(relativePath => {
        const fullPath = path.join(projectRoot, relativePath);
        expect(fs.existsSync(fullPath)).toBe(true);
        expect(fs.statSync(fullPath).isFile()).toBe(true);
      });
    });
  });

  describe('Package.json Validation', () => {
    let packageJson;

    beforeAll(() => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    });

    test('should have correct name', () => {
      expect(packageJson.name).toBe('digital-mind-extension');
    });

    test('should have correct main entry point', () => {
      expect(packageJson.main).toBe('src/main.js');
    });

    test('should have all required scripts', () => {
      const requiredScripts = ['start', 'build', 'dev'];
      requiredScripts.forEach(script => {
        expect(packageJson.scripts).toHaveProperty(script);
      });
    });

    test('should have correct script values', () => {
      expect(packageJson.scripts.start).toBe('electron .');
      expect(packageJson.scripts.build).toBe('electron-builder');
      expect(packageJson.scripts.dev).toBe('electron . --dev');
    });

    test('should have all required dependencies', () => {
      const requiredDependencies = [
        'electron',
        'electron-builder',
        'better-sqlite3',
        'electron-store'
      ];

      requiredDependencies.forEach(dep => {
        expect(packageJson.dependencies).toHaveProperty(dep);
      });
    });

    test('should have all required dev dependencies', () => {
      const requiredDevDependencies = ['@electron/fuses'];

      requiredDevDependencies.forEach(dep => {
        expect(packageJson.devDependencies).toHaveProperty(dep);
      });
    });

    test('should have correct build configuration', () => {
      expect(packageJson.build).toBeDefined();
      expect(packageJson.build.appId).toBe('com.example.digital-mind-extension');
      expect(packageJson.build.directories).toBeDefined();
      expect(packageJson.build.directories.output).toBe('dist');
      expect(packageJson.build.files).toEqual(['src/**/*', 'node_modules/**/*']);
    });
  });

  describe('Main.js Validation', () => {
    let mainJsContent;

    beforeAll(() => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      mainJsContent = fs.readFileSync(mainJsPath, 'utf8');
    });

    test('should import required Electron modules', () => {
      expect(mainJsContent).toContain("require('electron')");
      expect(mainJsContent).toContain('app');
      expect(mainJsContent).toContain('BrowserWindow');
    });

    test('should have proper Electron app structure', () => {
      expect(mainJsContent).toContain('app.whenReady()');
      expect(mainJsContent).toContain('createMainWindow');
      expect(mainJsContent).toContain('window-all-closed');
      expect(mainJsContent).toContain('activate');
    });

    test('should have proper window configuration', () => {
      // Phase 7: Window configuration moved to WindowManager
      expect(mainJsContent).toContain('windowManager');
      expect(mainJsContent).toContain('createMainWindow');
    });

    test('should be valid JavaScript syntax', () => {
      expect(() => {
        new Function(mainJsContent);
      }).not.toThrow();
    });
  });

  describe('Preload.js Validation', () => {
    let preloadJsContent;

    beforeAll(() => {
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      preloadJsContent = fs.readFileSync(preloadJsPath, 'utf8');
    });

    test('should import required Electron modules', () => {
      expect(preloadJsContent).toContain("require('electron')");
      expect(preloadJsContent).toContain('contextBridge');
      expect(preloadJsContent).toContain('ipcRenderer');
    });

    test('should expose electronAPI to main world', () => {
      expect(preloadJsContent).toContain('contextBridge.exposeInMainWorld');
      expect(preloadJsContent).toContain('electronAPI');
    });

    test('should have required API methods', () => {
      expect(preloadJsContent).toContain('askQuestion');
      expect(preloadJsContent).toContain('captureScreen');
      expect(preloadJsContent).toContain('getSettings');
      expect(preloadJsContent).toContain('updateSettings');
    });

    test('should be valid JavaScript syntax', () => {
      expect(() => {
        new Function(preloadJsContent);
      }).not.toThrow();
    });
  });

  describe('Dependencies Validation', () => {
    test('should have node_modules directory', () => {
      const nodeModulesPath = path.join(projectRoot, 'node_modules');
      expect(fs.existsSync(nodeModulesPath)).toBe(true);
      expect(fs.statSync(nodeModulesPath).isDirectory()).toBe(true);
    });

    test('should have all required packages installed', () => {
      const requiredPackages = [
        'electron',
        'electron-builder',
        'better-sqlite3',
        'electron-store',
        '@electron/fuses'
      ];

      requiredPackages.forEach(packageName => {
        const packagePath = path.join(projectRoot, 'node_modules', packageName);
        expect(fs.existsSync(packagePath)).toBe(true);
      });
    });

    test('should have package.json files in node_modules', () => {
      const requiredPackages = [
        'electron',
        'electron-builder',
        'better-sqlite3',
        'electron-store',
        '@electron/fuses'
      ];

      requiredPackages.forEach(packageName => {
        const packageJsonPath = path.join(projectRoot, 'node_modules', packageName, 'package.json');
        expect(fs.existsSync(packageJsonPath)).toBe(true);
      });
    });
  });

  describe('File Content Validation', () => {
    test('main.js should have proper structure', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for proper function declarations
      expect(content).toMatch(/function\s+createMainWindow/);
      
      // Check for proper event handlers
      expect(content).toMatch(/app\.whenReady\(\)/);
      expect(content).toMatch(/app\.on\('window-all-closed'/);
      expect(content).toMatch(/app\.on\('activate'/);
    });

    test('preload.js should have proper structure', () => {
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check for proper contextBridge usage
      expect(content).toMatch(/contextBridge\.exposeInMainWorld/);
      
      // Check for proper IPC setup
      expect(content).toMatch(/ipcRenderer\.invoke/);
    });

    test('package.json should be valid JSON', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      expect(() => {
        JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      }).not.toThrow();
    });
  });

  describe('Build Configuration Validation', () => {
    let packageJson;

    beforeAll(() => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    });

    test('should have proper build configuration structure', () => {
      expect(packageJson.build).toBeDefined();
      expect(typeof packageJson.build).toBe('object');
    });

    test('should have required build fields', () => {
      expect(packageJson.build.appId).toBeDefined();
      expect(packageJson.build.directories).toBeDefined();
      expect(packageJson.build.files).toBeDefined();
    });

    test('should have correct build field values', () => {
      expect(packageJson.build.appId).toBe('com.example.digital-mind-extension');
      expect(packageJson.build.directories.output).toBe('dist');
      expect(Array.isArray(packageJson.build.files)).toBe(true);
    });
  });
});
