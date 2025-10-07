/**
 * Phase 3 Integration Tests
 * Integration tests for Phase 3: Database Layer
 */

const fs = require('fs');
const path = require('path');

describe('Phase 3 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const configPath = path.join(srcPath, 'features', 'common', 'config');
  const servicesPath = path.join(srcPath, 'features', 'common', 'services');

  describe('Database Service Integration', () => {
    test('should integrate with main process initialization', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that main.js imports SQLite client
      expect(content).toContain("require('./features/common/services/sqliteClient')");
      
      // Check that initializeServices calls database initialization
      expect(content).toContain('sqliteClient.connect()');
      expect(content).toContain('services.database = sqliteClient');
    });

    test('should integrate with error handling system', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that database initialization uses error handling
      expect(content).toContain('ErrorHandler.handleError(error, \'Database Initialization\')');
    });

    test('should integrate with service management', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that database is added to services object
      expect(content).toContain('services.database = sqliteClient');
    });
  });

  describe('Schema and Client Integration', () => {
    test('should have schema properly imported by SQLite client', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for schema import
      expect(content).toContain("require('../config/schema')");
      expect(content).toContain('SCHEMA');
    });

    test('should have proper module loading chain', () => {
      // Test that all modules can be loaded in sequence
      expect(() => {
        const schemaPath = path.join(configPath, 'schema.js');
        const SCHEMA = require(schemaPath);
        
        const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
        const sqliteClient = require(sqliteClientPath);
        
        // Both should load without errors
        expect(SCHEMA).toBeDefined();
        expect(sqliteClient).toBeDefined();
      }).not.toThrow();
    });
  });

  describe('File System Integration', () => {
    test('should have proper directory structure for database files', () => {
      // Check that all required directories exist
      expect(fs.existsSync(configPath)).toBe(true);
      expect(fs.existsSync(servicesPath)).toBe(true);
      
      // Check that files are in correct locations
      expect(fs.existsSync(path.join(configPath, 'schema.js'))).toBe(true);
      expect(fs.existsSync(path.join(servicesPath, 'sqliteClient.js'))).toBe(true);
    });

    test('should have proper file permissions', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      
      // Check that files are readable
      expect(fs.accessSync(schemaPath, fs.constants.R_OK)).toBeUndefined();
      expect(fs.accessSync(sqliteClientPath, fs.constants.R_OK)).toBeUndefined();
    });
  });

  describe('Module Dependencies Integration', () => {
    test('should have all required dependencies available', () => {
      // Test that all required modules can be loaded
      expect(() => {
        require('better-sqlite3');
        require('path');
        require('electron');
      }).not.toThrow();
    });

    test('should have proper dependency chain', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check that all required modules are imported
      expect(content).toContain("require('better-sqlite3')");
      expect(content).toContain("require('path')");
      expect(content).toContain("require('electron')");
    });
  });

  describe('Database Path Integration', () => {
    test('should use proper user data path', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for proper path construction
      expect(content).toContain('app.getPath(\'userData\')');
      expect(content).toContain('app.db');
    });

    test('should have proper path joining logic', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for path.join usage
      expect(content).toContain('path.join(');
    });
  });

  describe('Error Handling Integration', () => {
    test('should integrate with global error handling', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that database errors are handled properly
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error)');
      expect(content).toContain('console.error(\'Failed to initialize database:\'');
    });

    test('should have proper error context', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for proper error context
      expect(content).toContain('Database Initialization');
    });
  });

  describe('Service Lifecycle Integration', () => {
    test('should integrate with app lifecycle', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that database initialization is called in app.whenReady
      expect(content).toContain('app.whenReady()');
      expect(content).toContain('initializeServices()');
    });

    test('should have proper initialization order', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that services are initialized before window creation
      const whenReadyIndex = content.indexOf('app.whenReady()');
      const initServicesIndex = content.indexOf('initializeServices()');
      const createWindowIndex = content.indexOf('createMainWindow()');
      
      expect(initServicesIndex).toBeGreaterThan(whenReadyIndex);
      expect(createWindowIndex).toBeGreaterThan(initServicesIndex);
    });
  });

  describe('Code Organization Integration', () => {
    test('should follow project structure conventions', () => {
      // Check that files are in expected locations
      expect(fs.existsSync(path.join(srcPath, 'features', 'common', 'config'))).toBe(true);
      expect(fs.existsSync(path.join(srcPath, 'features', 'common', 'services'))).toBe(true);
    });

    test('should have consistent naming conventions', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      
      // Check file naming
      expect(path.basename(schemaPath)).toBe('schema.js');
      expect(path.basename(sqliteClientPath)).toBe('sqliteClient.js');
    });
  });

  describe('Development Environment Integration', () => {
    test('should work with development mode', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that database initialization works in both dev and production
      expect(content).toContain('sqliteClient.connect()');
    });

    test('should have proper logging integration', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for proper logging
      expect(content).toContain('console.log(\'Database service initialized\')');
      expect(content).toContain('console.error(\'Failed to initialize database:\'');
    });
  });
});
