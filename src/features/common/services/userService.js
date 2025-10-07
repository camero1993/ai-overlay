const sqliteClient = require('./sqliteClient');

// Simple UUID generator
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

class UserService {
  constructor() {
    this.defaultUser = null;
  }

  async getDefaultUser() {
    if (this.defaultUser) {
      return this.defaultUser;
    }

    try {
      // Try to get existing default user
      const existingUser = await this.getUserByEmail('default@digital-mind-extension.local');
      
      if (existingUser) {
        this.defaultUser = existingUser;
        return existingUser;
      }

      // Create default user if none exists
      const defaultUser = {
        uid: generateUUID(),
        display_name: 'Default User',
        email: 'default@digital-mind-extension.local'
      };

      const result = sqliteClient.addUser(defaultUser);
      if (result.changes > 0) {
        this.defaultUser = defaultUser;
        console.log('Default user created:', defaultUser.uid);
        return defaultUser;
      } else {
        throw new Error('Failed to create default user');
      }
    } catch (error) {
      console.error('Error getting default user:', error);
      // Fallback: create a temporary user without database
      this.defaultUser = {
        uid: 'temp-' + Date.now(),
        display_name: 'Temporary User',
        email: 'temp@digital-mind-extension.local'
      };
      return this.defaultUser;
    }
  }

  async getUserByEmail(email) {
    try {
      const stmt = sqliteClient.db.prepare('SELECT * FROM users WHERE email = ?');
      return stmt.get(email);
    } catch (error) {
      console.error('Error getting user by email:', error);
      return null;
    }
  }

  async getUserByUid(uid) {
    try {
      return sqliteClient.getUserByUid(uid);
    } catch (error) {
      console.error('Error getting user by UID:', error);
      return null;
    }
  }

  getCurrentUser() {
    return this.defaultUser;
  }
}

module.exports = new UserService();
