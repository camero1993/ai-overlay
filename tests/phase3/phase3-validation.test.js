/**
 * Phase 3 Validation Tests
 * Detailed validation of Phase 3: Database Layer requirements
 */

const fs = require('fs');
const path = require('path');

describe('Phase 3 Validation Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const configPath = path.join(srcPath, 'features', 'common', 'config');
  const servicesPath = path.join(srcPath, 'features', 'common', 'services');

  describe('Database Schema Validation', () => {
    test('should have complete schema file structure', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      expect(fs.existsSync(schemaPath)).toBe(true);
      
      const content = fs.readFileSync(schemaPath, 'utf8');
      
      // Check for proper structure
      expect(content).toContain('const SCHEMA = {');
      expect(content).toContain('module.exports = SCHEMA');
      
      // Check for all required tables
      expect(content).toContain('users: {');
      expect(content).toContain('sessions: {');
      expect(content).toContain('ai_messages: {');
    });

    test('should have valid users table schema', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const SCHEMA = require(schemaPath);
      
      expect(SCHEMA.users).toBeDefined();
      expect(typeof SCHEMA.users).toBe('object');
      
      // Check all required fields
      expect(SCHEMA.users.id).toBe('INTEGER PRIMARY KEY AUTOINCREMENT');
      expect(SCHEMA.users.uid).toBe('TEXT UNIQUE NOT NULL');
      expect(SCHEMA.users.display_name).toBe('TEXT');
      expect(SCHEMA.users.email).toBe('TEXT');
      expect(SCHEMA.users.created_at).toBe('DATETIME DEFAULT CURRENT_TIMESTAMP');
    });

    test('should have valid sessions table schema', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const SCHEMA = require(schemaPath);
      
      expect(SCHEMA.sessions).toBeDefined();
      expect(typeof SCHEMA.sessions).toBe('object');
      
      // Check all required fields
      expect(SCHEMA.sessions.id).toBe('INTEGER PRIMARY KEY AUTOINCREMENT');
      expect(SCHEMA.sessions.uid).toBe('TEXT NOT NULL');
      expect(SCHEMA.sessions.session_id).toBe('TEXT UNIQUE NOT NULL');
      expect(SCHEMA.sessions.session_type).toBe('TEXT NOT NULL');
      expect(SCHEMA.sessions.is_active).toBe('BOOLEAN DEFAULT 1');
      expect(SCHEMA.sessions.created_at).toBe('DATETIME DEFAULT CURRENT_TIMESTAMP');
      expect(SCHEMA.sessions.ended_at).toBe('DATETIME');
    });

    test('should have valid ai_messages table schema', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const SCHEMA = require(schemaPath);
      
      expect(SCHEMA.ai_messages).toBeDefined();
      expect(typeof SCHEMA.ai_messages).toBe('object');
      
      // Check all required fields
      expect(SCHEMA.ai_messages.id).toBe('INTEGER PRIMARY KEY AUTOINCREMENT');
      expect(SCHEMA.ai_messages.uid).toBe('TEXT NOT NULL');
      expect(SCHEMA.ai_messages.session_id).toBe('TEXT NOT NULL');
      expect(SCHEMA.ai_messages.role).toBe('TEXT NOT NULL');
      expect(SCHEMA.ai_messages.content).toBe('TEXT NOT NULL');
      expect(SCHEMA.ai_messages.model).toBe('TEXT');
      expect(SCHEMA.ai_messages.created_at).toBe('DATETIME DEFAULT CURRENT_TIMESTAMP');
    });

    test('should have proper SQL data types', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const SCHEMA = require(schemaPath);
      
      // Validate data types
      Object.values(SCHEMA).forEach(table => {
        Object.values(table).forEach(columnDef => {
          expect(typeof columnDef).toBe('string');
          expect(columnDef.length).toBeGreaterThan(0);
        });
      });
    });
  });

  describe('SQLite Client Validation', () => {
    test('should have complete SQLite client structure', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      expect(fs.existsSync(sqliteClientPath)).toBe(true);
      
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class SQLiteClient');
      expect(content).toContain('constructor()');
      
      // Check for required methods
      expect(content).toContain('connect()');
      expect(content).toContain('initTables()');
      expect(content).toContain('addUser(');
      
      // Check for proper export
      expect(content).toContain('module.exports = new SQLiteClient()');
    });

    test('should have proper imports and dependencies', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for all required imports
      expect(content).toContain("const Database = require('better-sqlite3')");
      expect(content).toContain("const path = require('path')");
      expect(content).toContain("const { app } = require('electron')");
      expect(content).toContain("const SCHEMA = require('../config/schema')");
    });

    test('should have proper database path configuration', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for database path setup
      expect(content).toContain('this.dbPath = path.join(app.getPath(\'userData\'), \'app.db\')');
    });

    test('should have table initialization logic', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for initTables method implementation
      expect(content).toContain('initTables() {');
      expect(content).toContain('Object.entries(SCHEMA)');
      expect(content).toContain('CREATE TABLE IF NOT EXISTS');
    });

    test('should have CRUD operations implementation', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for addUser method implementation
      expect(content).toContain('addUser(user) {');
      expect(content).toContain('INSERT INTO users');
      expect(content).toContain('stmt.run(');
      expect(content).toContain('stmt = this.db.prepare(');
    });

    test('should have proper error handling', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for error handling patterns
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error)');
    });
  });

  describe('Main Process Integration Validation', () => {
    test('should have proper database service import', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for SQLite client import
      expect(content).toContain("const sqliteClient = require('./features/common/services/sqliteClient')");
    });

    test('should have updated initializeServices function', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for database initialization
      expect(content).toContain('sqliteClient.connect()');
      expect(content).toContain('services.database = sqliteClient');
      expect(content).toContain('console.log(\'Database service initialized\')');
    });

    test('should have proper error handling for database initialization', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for try-catch around database initialization
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error) {');
      expect(content).toContain('console.error(\'Failed to initialize database:\'');
      expect(content).toContain('ErrorHandler.handleError(error, \'Database Initialization\')');
    });

    test('should have proper service assignment', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that database is properly assigned to services
      expect(content).toContain('services.database = sqliteClient');
    });
  });

  describe('File Structure Validation', () => {
    test('should have proper directory structure', () => {
      // Check for required directories
      expect(fs.existsSync(configPath)).toBe(true);
      expect(fs.existsSync(servicesPath)).toBe(true);
      
      // Check for proper file organization
      expect(fs.existsSync(path.join(configPath, 'schema.js'))).toBe(true);
      expect(fs.existsSync(path.join(servicesPath, 'sqliteClient.js'))).toBe(true);
    });

    test('should have proper file naming conventions', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      
      // Check file naming
      expect(path.basename(schemaPath)).toBe('schema.js');
      expect(path.basename(sqliteClientPath)).toBe('sqliteClient.js');
    });

    test('should have proper file permissions', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      
      // Check that files are readable
      expect(fs.accessSync(schemaPath, fs.constants.R_OK)).toBeUndefined();
      expect(fs.accessSync(sqliteClientPath, fs.constants.R_OK)).toBeUndefined();
    });
  });

  describe('Code Quality Validation', () => {
    test('should have valid JavaScript syntax in schema file', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const content = fs.readFileSync(schemaPath, 'utf8');
      
      // Basic syntax check
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have valid JavaScript syntax in SQLite client', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Basic syntax check
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have consistent code formatting', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for proper indentation (2 spaces)
      const lines = content.split('\n');
      const indentedLines = lines.filter(line => line.startsWith('  '));
      expect(indentedLines.length).toBeGreaterThan(0);
    });

    test('should have proper comments and documentation', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for method comments
      expect(content).toContain('// CRUD operations');
    });

    test('should follow naming conventions', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for proper class naming
      expect(content).toContain('class SQLiteClient');
      
      // Check for proper method naming
      expect(content).toContain('connect()');
      expect(content).toContain('initTables()');
      expect(content).toContain('addUser(');
    });
  });

  describe('Integration Points Validation', () => {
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

    test('should have proper dependency management', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check that all required modules are imported
      expect(content).toContain("require('better-sqlite3')");
      expect(content).toContain("require('path')");
      expect(content).toContain("require('electron')");
      expect(content).toContain("require('../config/schema')");
    });

    test('should have proper error propagation', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check that errors are properly handled and propagated
      expect(content).toContain('ErrorHandler.handleError');
      expect(content).toContain('console.error');
    });
  });

  describe('Functional Requirements Validation', () => {
    test('should meet all Phase 3 requirements', () => {
      // Database schema requirements
      const schemaPath = path.join(configPath, 'schema.js');
      const SCHEMA = require(schemaPath);
      
      expect(SCHEMA).toBeDefined();
      expect(SCHEMA.users).toBeDefined();
      expect(SCHEMA.sessions).toBeDefined();
      expect(SCHEMA.ai_messages).toBeDefined();
      
      // SQLite client requirements
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const sqliteClient = require(sqliteClientPath);
      
      expect(sqliteClient).toBeDefined();
      expect(typeof sqliteClient.connect).toBe('function');
      expect(typeof sqliteClient.initTables).toBe('function');
      expect(typeof sqliteClient.addUser).toBe('function');
      
      // Main process integration requirements
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      expect(content).toContain('sqliteClient.connect()');
      expect(content).toContain('services.database = sqliteClient');
    });

    test('should be ready for Phase 4 integration', () => {
      // Check that database service is properly initialized
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      expect(content).toContain('services.database = sqliteClient');
      
      // Check that services object is properly structured
      expect(content).toContain('let services = {');
      expect(content).toContain('database: null');
    });
  });
});
