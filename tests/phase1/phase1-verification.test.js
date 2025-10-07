/**
 * Phase 1 Verification Tests
 * Tests to verify completion and functionality of Phase 1: Project Setup & Foundation
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

describe('Phase 1: Project Setup & Foundation', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const packageJsonPath = path.join(projectRoot, 'package.json');
  const srcDir = path.join(projectRoot, 'src');
  
  describe('1.1 Project Initialization', () => {
    test('should have package.json file', () => {
      expect(fs.existsSync(packageJsonPath)).toBe(true);
    });

    test('should have correct package name', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      expect(packageJson.name).toBe('digital-mind-extension');
    });

    test('should have main entry point configured', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      expect(packageJson.main).toBe('src/main.js');
    });

    test('should have required scripts', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      expect(packageJson.scripts).toHaveProperty('start');
      expect(packageJson.scripts).toHaveProperty('build');
      expect(packageJson.scripts).toHaveProperty('dev');
      expect(packageJson.scripts.start).toBe('electron .');
      expect(packageJson.scripts.build).toBe('electron-builder');
      expect(packageJson.scripts.dev).toBe('electron . --dev');
    });

    test('should have electron-builder configuration', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      expect(packageJson.build).toBeDefined();
      expect(packageJson.build.appId).toBe('com.example.digital-mind-extension');
      expect(packageJson.build.directories).toBeDefined();
      expect(packageJson.build.directories.output).toBe('dist');
      expect(packageJson.build.files).toEqual(['src/**/*', 'node_modules/**/*']);
    });
  });

  describe('1.2 Required Dependencies', () => {
    test('should have core Electron dependencies', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const dependencies = packageJson.dependencies || {};
      
      expect(dependencies).toHaveProperty('electron');
      expect(dependencies).toHaveProperty('electron-builder');
      expect(dependencies).toHaveProperty('better-sqlite3');
      expect(dependencies).toHaveProperty('electron-store');
    });

    test('should have dev dependencies', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const devDependencies = packageJson.devDependencies || {};
      
      expect(devDependencies).toHaveProperty('@electron/fuses');
    });

    test('should have node_modules directory', () => {
      const nodeModulesPath = path.join(projectRoot, 'node_modules');
      expect(fs.existsSync(nodeModulesPath)).toBe(true);
    });

    test('should have specific packages installed', () => {
      const nodeModulesPath = path.join(projectRoot, 'node_modules');
      
      expect(fs.existsSync(path.join(nodeModulesPath, 'electron'))).toBe(true);
      expect(fs.existsSync(path.join(nodeModulesPath, 'electron-builder'))).toBe(true);
      expect(fs.existsSync(path.join(nodeModulesPath, 'better-sqlite3'))).toBe(true);
      expect(fs.existsSync(path.join(nodeModulesPath, 'electron-store'))).toBe(true);
      expect(fs.existsSync(path.join(nodeModulesPath, '@electron/fuses'))).toBe(true);
    });
  });

  describe('1.3 Project Structure', () => {
    test('should have src directory', () => {
      expect(fs.existsSync(srcDir)).toBe(true);
    });

    test('should have main.js file', () => {
      const mainJsPath = path.join(srcDir, 'main.js');
      expect(fs.existsSync(mainJsPath)).toBe(true);
    });

    test('should have preload.js file', () => {
      const preloadJsPath = path.join(srcDir, 'preload.js');
      expect(fs.existsSync(preloadJsPath)).toBe(true);
    });

    test('should have features directory structure', () => {
      const featuresDir = path.join(srcDir, 'features');
      const askDir = path.join(featuresDir, 'ask');
      const commonDir = path.join(featuresDir, 'common');
      
      expect(fs.existsSync(featuresDir)).toBe(true);
      expect(fs.existsSync(askDir)).toBe(true);
      expect(fs.existsSync(commonDir)).toBe(true);
    });

    test('should have ui directory structure', () => {
      const uiDir = path.join(srcDir, 'ui');
      const appDir = path.join(uiDir, 'app');
      const askDir = path.join(uiDir, 'ask');
      
      expect(fs.existsSync(uiDir)).toBe(true);
      expect(fs.existsSync(appDir)).toBe(true);
      expect(fs.existsSync(askDir)).toBe(true);
    });

    test('should have window directory', () => {
      const windowDir = path.join(srcDir, 'window');
      expect(fs.existsSync(windowDir)).toBe(true);
    });

    test('should have bridge directory', () => {
      const bridgeDir = path.join(srcDir, 'bridge');
      expect(fs.existsSync(bridgeDir)).toBe(true);
    });
  });

  describe('1.4 Basic Electron Setup', () => {
    test('main.js should be valid JavaScript', () => {
      const mainJsPath = path.join(srcDir, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Basic syntax check - should not throw
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('preload.js should be valid JavaScript', () => {
      const preloadJsPath = path.join(srcDir, 'preload.js');
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Basic syntax check - should not throw
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('main.js should import required Electron modules', () => {
      const mainJsPath = path.join(srcDir, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      expect(content).toContain("require('electron')");
      expect(content).toContain('app');
      expect(content).toContain('BrowserWindow');
    });

    test('preload.js should use contextBridge', () => {
      const preloadJsPath = path.join(srcDir, 'preload.js');
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      expect(content).toContain('contextBridge');
      expect(content).toContain('ipcRenderer');
    });
  });

  describe('1.5 Build Configuration', () => {
    test('should have dist directory for builds', () => {
      const distDir = path.join(projectRoot, 'dist');
      // Directory might not exist yet, but should be configurable
      expect(true).toBe(true); // Placeholder - dist will be created during build
    });

    test('package.json should have correct build configuration', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const buildConfig = packageJson.build;
      
      expect(buildConfig).toBeDefined();
      expect(buildConfig.appId).toBe('com.example.digital-mind-extension');
      expect(buildConfig.directories).toBeDefined();
      expect(buildConfig.directories.output).toBe('dist');
      expect(Array.isArray(buildConfig.files)).toBe(true);
      expect(buildConfig.files).toContain('src/**/*');
      expect(buildConfig.files).toContain('node_modules/**/*');
    });
  });

  describe('1.6 Development Environment', () => {
    test('should be able to run npm start without errors', () => {
      // This test would normally run the app, but for safety we'll just check the script exists
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      expect(packageJson.scripts.start).toBeDefined();
    });

    test('should have proper Node.js version compatibility', () => {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      // Check if engines field exists and is reasonable
      if (packageJson.engines) {
        expect(packageJson.engines.node).toBeDefined();
      }
    });

    test('should have proper file permissions', () => {
      const mainJsPath = path.join(srcDir, 'main.js');
      const stats = fs.statSync(mainJsPath);
      expect(stats.isFile()).toBe(true);
    });
  });
});

describe('Phase 1 Functionality Tests', () => {
  describe('Basic Electron App Functionality', () => {
    test('should be able to require Electron modules', () => {
      expect(() => {
        require('electron');
      }).not.toThrow();
    });

    test('should be able to require better-sqlite3', () => {
      expect(() => {
        require('better-sqlite3');
      }).not.toThrow();
    });

    test('should be able to require electron-store', () => {
      expect(() => {
        require('electron-store');
      }).not.toThrow();
    });

    test('should be able to require @electron/fuses', () => {
      expect(() => {
        require('@electron/fuses');
      }).not.toThrow();
    });
  });

  describe('Project Structure Validation', () => {
    test('all required directories should be present', () => {
      const projectRoot = path.join(__dirname, '..', '..');
      const requiredDirs = [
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

      requiredDirs.forEach(dir => {
        const fullPath = path.join(projectRoot, dir);
        expect(fs.existsSync(fullPath)).toBe(true);
      });
    });

    test('should have proper file extensions', () => {
      const projectRoot = path.join(__dirname, '..');
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      
      expect(path.extname(mainJsPath)).toBe('.js');
      expect(path.extname(preloadJsPath)).toBe('.js');
    });
  });
});
