/**
 * Phase 3 Verification Tests
 * Core verification tests for Phase 3: Database Layer
 */

const fs = require('fs');
const path = require('path');

describe('Phase 3 Verification Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const featuresPath = path.join(srcPath, 'features');
  const commonPath = path.join(featuresPath, 'common');
  const configPath = path.join(commonPath, 'config');
  const servicesPath = path.join(commonPath, 'services');

  describe('Database Schema Structure', () => {
    test('should have schema configuration file', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      expect(fs.existsSync(schemaPath)).toBe(true);
    });

    test('should have proper schema structure', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const content = fs.readFileSync(schemaPath, 'utf8');
      
      // Check for SCHEMA constant
      expect(content).toContain('const SCHEMA = {');
      
      // Check for required tables
      expect(content).toContain('users: {');
      expect(content).toContain('sessions: {');
      expect(content).toContain('ai_messages: {');
      
      // Check for proper module export
      expect(content).toContain('module.exports = SCHEMA');
    });

    test('should have users table schema', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const content = fs.readFileSync(schemaPath, 'utf8');
      
      // Check for users table fields
      expect(content).toContain('id: \'INTEGER PRIMARY KEY AUTOINCREMENT\'');
      expect(content).toContain('uid: \'TEXT UNIQUE NOT NULL\'');
      expect(content).toContain('display_name: \'TEXT\'');
      expect(content).toContain('email: \'TEXT\'');
      expect(content).toContain('created_at: \'DATETIME DEFAULT CURRENT_TIMESTAMP\'');
    });

    test('should have sessions table schema', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const content = fs.readFileSync(schemaPath, 'utf8');
      
      // Check for sessions table fields
      expect(content).toContain('session_id: \'TEXT UNIQUE NOT NULL\'');
      expect(content).toContain('session_type: \'TEXT NOT NULL\'');
      expect(content).toContain('is_active: \'BOOLEAN DEFAULT 1\'');
      expect(content).toContain('ended_at: \'DATETIME\'');
    });

    test('should have ai_messages table schema', () => {
      const schemaPath = path.join(configPath, 'schema.js');
      const content = fs.readFileSync(schemaPath, 'utf8');
      
      // Check for ai_messages table fields
      expect(content).toContain('role: \'TEXT NOT NULL\'');
      expect(content).toContain('content: \'TEXT NOT NULL\'');
      expect(content).toContain('model: \'TEXT\'');
    });
  });

  describe('SQLite Client Structure', () => {
    test('should have SQLite client file', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      expect(fs.existsSync(sqliteClientPath)).toBe(true);
    });

    test('should have SQLiteClient class', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class SQLiteClient');
      
      // Check for constructor
      expect(content).toContain('constructor()');
      
      // Check for required methods
      expect(content).toContain('connect()');
      expect(content).toContain('initTables()');
      expect(content).toContain('addUser(');
    });

    test('should have proper imports and dependencies', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for better-sqlite3 import
      expect(content).toContain("require('better-sqlite3')");
      
      // Check for path import
      expect(content).toContain("require('path')");
      
      // Check for electron app import
      expect(content).toContain("require('electron')");
      
      // Check for schema import
      expect(content).toContain("require('../config/schema')");
    });

    test('should have database path configuration', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for database path setup
      expect(content).toContain('app.getPath(\'userData\')');
      expect(content).toContain('app.db');
    });

    test('should have table initialization logic', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for initTables method
      expect(content).toContain('initTables()');
      expect(content).toContain('CREATE TABLE IF NOT EXISTS');
      expect(content).toContain('Object.entries(SCHEMA)');
    });

    test('should have CRUD operations', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for addUser method
      expect(content).toContain('addUser(user)');
      expect(content).toContain('INSERT INTO users');
      expect(content).toContain('stmt.run(');
    });

    test('should have proper module export', () => {
      const sqliteClientPath = path.join(servicesPath, 'sqliteClient.js');
      const content = fs.readFileSync(sqliteClientPath, 'utf8');
      
      // Check for singleton export
      expect(content).toContain('module.exports = new SQLiteClient()');
    });
  });

  describe('Main Process Integration', () => {
    test('should have database service import in main.js', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for SQLite client import
      expect(content).toContain("require('./features/common/services/sqliteClient')");
    });

    test('should have updated initializeServices function', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for database initialization
      expect(content).toContain('sqliteClient.connect()');
      expect(content).toContain('services.database = sqliteClient');
      expect(content).toContain('Database service initialized');
    });

    test('should have proper error handling for database initialization', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for try-catch around database initialization
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error)');
      expect(content).toContain('Failed to initialize database');
      expect(content).toContain('ErrorHandler.handleError');
    });
  });

  describe('Directory Structure', () => {
    test('should have config directory', () => {
      expect(fs.existsSync(configPath)).toBe(true);
    });

    test('should have services directory', () => {
      expect(fs.existsSync(servicesPath)).toBe(true);
    });

    test('should have proper file organization', () => {
      expect(fs.existsSync(path.join(configPath, 'schema.js'))).toBe(true);
      expect(fs.existsSync(path.join(servicesPath, 'sqliteClient.js'))).toBe(true);
    });
  });

  describe('Code Quality and Standards', () => {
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
      
      // Check for proper indentation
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
  });
});

describe('Phase 3 Functionality Tests', () => {
  describe('Database Module Loading', () => {
    test('should be able to require better-sqlite3', () => {
      expect(() => {
        require('better-sqlite3');
      }).not.toThrow();
    });

    test('should be able to require schema module', () => {
      const schemaPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'config', 'schema.js');
      expect(() => {
        require(schemaPath);
      }).not.toThrow();
    });

    test('should be able to require SQLite client module', () => {
      const sqliteClientPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'services', 'sqliteClient.js');
      expect(() => {
        require(sqliteClientPath);
      }).not.toThrow();
    });
  });

  describe('Schema Validation', () => {
    test('should have valid schema structure', () => {
      const schemaPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'config', 'schema.js');
      const SCHEMA = require(schemaPath);
      
      // Check schema is an object
      expect(typeof SCHEMA).toBe('object');
      expect(SCHEMA).not.toBeNull();
      
      // Check required tables exist
      expect(SCHEMA).toHaveProperty('users');
      expect(SCHEMA).toHaveProperty('sessions');
      expect(SCHEMA).toHaveProperty('ai_messages');
    });

    test('should have proper table structure', () => {
      const schemaPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'config', 'schema.js');
      const SCHEMA = require(schemaPath);
      
      // Check users table structure
      expect(SCHEMA.users).toHaveProperty('id');
      expect(SCHEMA.users).toHaveProperty('uid');
      expect(SCHEMA.users).toHaveProperty('display_name');
      expect(SCHEMA.users).toHaveProperty('email');
      expect(SCHEMA.users).toHaveProperty('created_at');
      
      // Check sessions table structure
      expect(SCHEMA.sessions).toHaveProperty('id');
      expect(SCHEMA.sessions).toHaveProperty('uid');
      expect(SCHEMA.sessions).toHaveProperty('session_id');
      expect(SCHEMA.sessions).toHaveProperty('session_type');
      expect(SCHEMA.sessions).toHaveProperty('is_active');
      expect(SCHEMA.sessions).toHaveProperty('created_at');
      expect(SCHEMA.sessions).toHaveProperty('ended_at');
      
      // Check ai_messages table structure
      expect(SCHEMA.ai_messages).toHaveProperty('id');
      expect(SCHEMA.ai_messages).toHaveProperty('uid');
      expect(SCHEMA.ai_messages).toHaveProperty('session_id');
      expect(SCHEMA.ai_messages).toHaveProperty('role');
      expect(SCHEMA.ai_messages).toHaveProperty('content');
      expect(SCHEMA.ai_messages).toHaveProperty('model');
      expect(SCHEMA.ai_messages).toHaveProperty('created_at');
    });
  });
});
