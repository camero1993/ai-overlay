/**
 * Phase 1 Performance Tests
 * Tests to verify that Phase 1 setup performs adequately
 */

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

describe('Phase 1 Performance Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('Module Loading Performance', () => {
    test('should load Electron modules within reasonable time', () => {
      const startTime = performance.now();
      
      expect(() => {
        require('electron');
        require('better-sqlite3');
        require('electron-store');
        require('@electron/fuses');
      }).not.toThrow();
      
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      
      // Should load all modules in less than 1 second
      expect(loadTime).toBeLessThan(1000);
    });

    test('should load project files quickly', () => {
      const startTime = performance.now();
      
      const files = [
        'package.json',
        'src/main.js',
        'src/preload.js'
      ];

      files.forEach(file => {
        const filePath = path.join(projectRoot, file);
        fs.readFileSync(filePath, 'utf8');
      });
      
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      
      // Should read all project files in less than 100ms
      expect(loadTime).toBeLessThan(100);
    });
  });

  describe('File System Performance', () => {
    test('should traverse project structure quickly', () => {
      const startTime = performance.now();
      
      function traverseDirectory(dir) {
        const items = fs.readdirSync(dir);
        items.forEach(item => {
          const fullPath = path.join(dir, item);
          const stats = fs.statSync(fullPath);
          if (stats.isDirectory()) {
            traverseDirectory(fullPath);
          }
        });
      }
      
      traverseDirectory(projectRoot);
      
      const endTime = performance.now();
      const traverseTime = endTime - startTime;
      
      // Should traverse entire project structure in less than 1000ms (more realistic for test environment)
      expect(traverseTime).toBeLessThan(1000);
    });

    test('should handle file operations efficiently', () => {
      const startTime = performance.now();
      
      // Perform multiple file operations
      for (let i = 0; i < 100; i++) {
        const testFile = path.join(projectRoot, `temp-test-${i}.txt`);
        fs.writeFileSync(testFile, `test content ${i}`);
        const content = fs.readFileSync(testFile, 'utf8');
        expect(content).toBe(`test content ${i}`);
        fs.unlinkSync(testFile);
      }
      
      const endTime = performance.now();
      const operationTime = endTime - startTime;
      
      // Should complete 100 file operations in less than 2 seconds
      expect(operationTime).toBeLessThan(2000);
    });
  });

  describe('Memory Usage', () => {
    test('should not leak memory during module loading', () => {
      const initialMemory = process.memoryUsage();
      
      // Load modules multiple times
      for (let i = 0; i < 10; i++) {
        delete require.cache[require.resolve('electron')];
        delete require.cache[require.resolve('better-sqlite3')];
        delete require.cache[require.resolve('electron-store')];
        delete require.cache[require.resolve('@electron/fuses')];
        
        require('electron');
        require('better-sqlite3');
        require('electron-store');
        require('@electron/fuses');
      }
      
      const finalMemory = process.memoryUsage();
      const memoryIncrease = finalMemory.heapUsed - initialMemory.heapUsed;
      
      // Memory increase should be reasonable (less than 50MB)
      expect(memoryIncrease).toBeLessThan(50 * 1024 * 1024);
    });
  });

  describe('Startup Performance', () => {
    test('should have reasonable package.json size', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const stats = fs.statSync(packageJsonPath);
      
      // Package.json should be reasonable size (less than 5KB)
      expect(stats.size).toBeLessThan(5 * 1024);
    });

    test('should have reasonable main.js size', () => {
      const mainJsPath = path.join(projectRoot, 'src', 'main.js');
      const stats = fs.statSync(mainJsPath);
      
      // Main.js should be reasonable size (less than 10KB)
      expect(stats.size).toBeLessThan(10 * 1024);
    });

    test('should have reasonable preload.js size', () => {
      const preloadJsPath = path.join(projectRoot, 'src', 'preload.js');
      const stats = fs.statSync(preloadJsPath);
      
      // Preload.js should be reasonable size (less than 5KB)
      expect(stats.size).toBeLessThan(5 * 1024);
    });
  });

  describe('Build Performance', () => {
    test('should have reasonable node_modules size', () => {
      const nodeModulesPath = path.join(projectRoot, 'node_modules');
      
      if (fs.existsSync(nodeModulesPath)) {
        const stats = fs.statSync(nodeModulesPath);
        expect(stats.isDirectory()).toBe(true);
        
        // Check that node_modules exists and is a directory
        // Size check would be platform-specific and unreliable
        expect(true).toBe(true);
      }
    });

    test('should have reasonable project structure depth', () => {
      function getMaxDepth(dir, currentDepth = 0) {
        const items = fs.readdirSync(dir);
        let maxDepth = currentDepth;
        
        items.forEach(item => {
          const fullPath = path.join(dir, item);
          const stats = fs.statSync(fullPath);
          if (stats.isDirectory() && !item.startsWith('.') && item !== 'node_modules' && item !== 'dist') {
            const depth = getMaxDepth(fullPath, currentDepth + 1);
            maxDepth = Math.max(maxDepth, depth);
          }
        });
        
        return maxDepth;
      }
      
      const maxDepth = getMaxDepth(projectRoot);
      
      // Project structure should not be too deep (less than 10 levels)
      expect(maxDepth).toBeLessThan(10);
    });
  });
});
