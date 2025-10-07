const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');
const SCHEMA = require('../config/schema');

class SQLiteClient {
  constructor() {
    this.db = null;
    // Handle case where app is not available (e.g., in tests)
    try {
      this.dbPath = path.join(app.getPath('userData'), 'app.db');
    } catch (error) {
      // Fallback for test environment
      this.dbPath = path.join(process.cwd(), 'test.db');
    }
  }

  connect() {
    try {
      this.db = new Database(this.dbPath);
      this.initTables();
      console.log('Database connected successfully');
    } catch (error) {
      console.error('Database connection error:', error);
      throw error;
    }
  }

  initTables() {
    try {
      for (const [tableName, columns] of Object.entries(SCHEMA)) {
        const columnDefs = Object.entries(columns)
          .map(([col, def]) => `${col} ${def}`)
          .join(', ');
        
        this.db.exec(`CREATE TABLE IF NOT EXISTS ${tableName} (${columnDefs})`);
      }
      console.log('Database tables initialized successfully');
    } catch (error) {
      console.error('Table initialization error:', error);
      throw error;
    }
  }

  // CRUD operations for users table
  addUser(user) {
    try {
      const stmt = this.db.prepare(`
        INSERT INTO users (uid, display_name, email) 
        VALUES (?, ?, ?)
      `);
      return stmt.run(user.uid, user.display_name, user.email);
    } catch (error) {
      console.error('Error adding user:', error);
      throw error;
    }
  }

  getUserByUid(uid) {
    try {
      const stmt = this.db.prepare('SELECT * FROM users WHERE uid = ?');
      return stmt.get(uid);
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  }

  updateUser(uid, updates) {
    try {
      const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
      const values = Object.values(updates);
      values.push(uid);
      
      const stmt = this.db.prepare(`UPDATE users SET ${fields} WHERE uid = ?`);
      return stmt.run(...values);
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  // CRUD operations for sessions table
  addSession(session) {
    try {
      const stmt = this.db.prepare(`
        INSERT INTO sessions (uid, session_id, session_type, is_active, ended_at) 
        VALUES (?, ?, ?, ?, ?)
      `);
      return stmt.run(session.uid, session.session_id, session.session_type, session.is_active, session.ended_at);
    } catch (error) {
      console.error('Error adding session:', error);
      throw error;
    }
  }

  getSessionById(sessionId) {
    try {
      const stmt = this.db.prepare('SELECT * FROM sessions WHERE session_id = ?');
      return stmt.get(sessionId);
    } catch (error) {
      console.error('Error getting session:', error);
      throw error;
    }
  }

  getActiveSessions(uid) {
    try {
      const stmt = this.db.prepare('SELECT * FROM sessions WHERE uid = ? AND is_active = 1');
      return stmt.all(uid);
    } catch (error) {
      console.error('Error getting active sessions:', error);
      throw error;
    }
  }

  endSession(sessionId) {
    try {
      const stmt = this.db.prepare(`
        UPDATE sessions 
        SET is_active = 0, ended_at = CURRENT_TIMESTAMP 
        WHERE session_id = ?
      `);
      return stmt.run(sessionId);
    } catch (error) {
      console.error('Error ending session:', error);
      throw error;
    }
  }

  // CRUD operations for ai_messages table
  addMessage(message) {
    try {
      const stmt = this.db.prepare(`
        INSERT INTO ai_messages (uid, session_id, role, content, model) 
        VALUES (?, ?, ?, ?, ?)
      `);
      return stmt.run(message.uid, message.session_id, message.role, message.content, message.model);
    } catch (error) {
      console.error('Error adding message:', error);
      throw error;
    }
  }

  getMessagesBySession(sessionId) {
    try {
      const stmt = this.db.prepare(`
        SELECT * FROM ai_messages 
        WHERE session_id = ? 
        ORDER BY created_at ASC
      `);
      return stmt.all(sessionId);
    } catch (error) {
      console.error('Error getting messages:', error);
      throw error;
    }
  }

  getMessagesByUser(uid, limit = 100) {
    try {
      const stmt = this.db.prepare(`
        SELECT * FROM ai_messages 
        WHERE uid = ? 
        ORDER BY created_at DESC 
        LIMIT ?
      `);
      return stmt.all(uid, limit);
    } catch (error) {
      console.error('Error getting user messages:', error);
      throw error;
    }
  }

  // Utility methods
  close() {
    try {
      if (this.db) {
        this.db.close();
        this.db = null;
        console.log('Database connection closed');
      }
    } catch (error) {
      console.error('Error closing database:', error);
      throw error;
    }
  }

  isConnected() {
    return this.db !== null;
  }

  // Get database statistics
  getStats() {
    try {
      const userCount = this.db.prepare('SELECT COUNT(*) as count FROM users').get().count;
      const sessionCount = this.db.prepare('SELECT COUNT(*) as count FROM sessions').get().count;
      const messageCount = this.db.prepare('SELECT COUNT(*) as count FROM ai_messages').get().count;
      
      return {
        users: userCount,
        sessions: sessionCount,
        messages: messageCount
      };
    } catch (error) {
      console.error('Error getting database stats:', error);
      throw error;
    }
  }
}

module.exports = new SQLiteClient();
