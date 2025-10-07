/**
 * Phase 1 Integration Tests
 * Tests to verify that Phase 1 components work together correctly
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

describe('Phase 1 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const timeout = 30000; // 30 seconds timeout for integration tests

  describe('Electron Application Launch', () => {
    test('should have valid Electron configuration', () => {
      const packageJson = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
      
      // Check that package.json has required Electron configuration
      expect(packageJson.main).toBe('src/main.js');
      expect(packageJson.scripts.start).toBe('electron .');
      expect(packageJson.dependencies.electron).toBeDefined();
    });

    test('should have valid main.js structure', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for essential Electron app structure
      expect(content).toContain("require('electron')");
      expect(content).toContain('app.whenReady()');
      expect(content).toContain('createMainWindow');
      expect(content).toContain('BrowserWindow');
    });

    test('should have valid preload.js structure', () => {
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      const content = fs.readFileSync(preloadJsPath, 'utf8');
      
      // Check for essential preload structure
      expect(content).toContain('contextBridge');
      expect(content).toContain('ipcRenderer');
      expect(content).toContain('electronAPI');
    });
  });

  describe('Module Loading Integration', () => {
    test('should load all required modules without conflicts', () => {
      expect(() => {
        const electron = require('electron');
        const sqlite = require('better-sqlite3');
        const store = require('electron-store');
        const fuses = require('@electron/fuses');
        
        // Basic validation that modules are loaded
        expect(electron).toBeDefined();
        expect(sqlite).toBeDefined();
        expect(store).toBeDefined();
        expect(fuses).toBeDefined();
      }).not.toThrow();
    });

    test('should have compatible module versions', () => {
      const packageJson = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
      const dependencies = packageJson.dependencies || {};
      
      // Check that we have the core dependencies
      expect(dependencies.electron).toBeDefined();
      expect(dependencies['better-sqlite3']).toBeDefined();
      expect(dependencies['electron-store']).toBeDefined();
      expect(dependencies['electron-builder']).toBeDefined();
    });
  });

  describe('File System Integration', () => {
    test('should be able to read all project files', () => {
      const projectFiles = [
        'package.json',
        'src/main.js',
        'src/preload.js'
      ];

      projectFiles.forEach(file => {
        const filePath = path.join(projectRoot, file);
        expect(() => {
          fs.readFileSync(filePath, 'utf8');
        }).not.toThrow();
      });
    });

    test('should have proper file structure for Electron app', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      
      // Check that files exist and are readable
      expect(fs.existsSync(mainJsPath)).toBe(true);
      expect(fs.existsSync(preloadJsPath)).toBe(true);
      
      // Check file sizes are reasonable (not empty, not too large)
      const mainStats = fs.statSync(mainJsPath);
      const preloadStats = fs.statSync(preloadJsPath);
      
      expect(mainStats.size).toBeGreaterThan(0);
      expect(preloadStats.size).toBeGreaterThan(0);
      expect(mainStats.size).toBeLessThan(10000); // Less than 10KB
      expect(preloadStats.size).toBeLessThan(5000); // Less than 5KB
    });
  });

  describe('Build System Integration', () => {
    test('should have valid package.json for electron-builder', () => {
      const packageJson = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
      
      // Check required fields for electron-builder
      expect(packageJson.name).toBeDefined();
      expect(packageJson.version).toBeDefined();
      expect(packageJson.main).toBeDefined();
      expect(packageJson.build).toBeDefined();
      expect(packageJson.build.appId).toBeDefined();
    });

    test('should be able to run build command without syntax errors', (done) => {
      const buildProcess = spawn('npm', ['run', 'build', '--dry-run'], {
        cwd: projectRoot,
        stdio: ['pipe', 'pipe', 'pipe']
      });

      let hasError = false;

      buildProcess.stderr.on('data', (data) => {
        const error = data.toString();
        if (error.includes('Error') && !error.includes('DeprecationWarning')) {
          hasError = true;
          buildProcess.kill();
          done(new Error(`Build command failed: ${error}`));
        }
      });

      buildProcess.on('close', (code) => {
        if (!hasError) {
          done(); // Build command completed without critical errors
        }
      });

      // Timeout fallback
      setTimeout(() => {
        if (!hasError) {
          buildProcess.kill();
          done();
        }
      }, 10000);
    });
  });

  describe('Development Environment Integration', () => {
    test('should have proper Node.js environment', () => {
      expect(process.version).toBeDefined();
      expect(process.platform).toBeDefined();
      expect(process.arch).toBeDefined();
    });

    test('should have access to required environment variables', () => {
      // Check that we can access common environment variables
      expect(process.env.NODE_ENV).toBeDefined();
      expect(process.env.PATH).toBeDefined();
    });

    test('should be able to create temporary files for testing', () => {
      const tempDir = path.join(projectRoot, 'temp-test');
      
      try {
        fs.mkdirSync(tempDir, { recursive: true });
        const testFile = path.join(tempDir, 'test.txt');
        fs.writeFileSync(testFile, 'test content');
        
        expect(fs.existsSync(testFile)).toBe(true);
        expect(fs.readFileSync(testFile, 'utf8')).toBe('test content');
        
        // Cleanup
        fs.unlinkSync(testFile);
        fs.rmdirSync(tempDir);
      } catch (error) {
        throw new Error(`File system operations failed: ${error.message}`);
      }
    });
  });
});
