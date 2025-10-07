const SCHEMA = {
  users: {
    id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
    uid: 'TEXT UNIQUE NOT NULL',
    display_name: 'TEXT',
    email: 'TEXT',
    created_at: 'DATETIME DEFAULT CURRENT_TIMESTAMP'
  },
  sessions: {
    id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
    uid: 'TEXT NOT NULL',
    session_id: 'TEXT UNIQUE NOT NULL',
    session_type: 'TEXT NOT NULL', // 'ask'
    is_active: 'BOOLEAN DEFAULT 1',
    created_at: 'DATETIME DEFAULT CURRENT_TIMESTAMP',
    ended_at: 'DATETIME'
  },
  ai_messages: {
    id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
    uid: 'TEXT NOT NULL',
    session_id: 'TEXT NOT NULL',
    role: 'TEXT NOT NULL', // 'user' or 'assistant'
    content: 'TEXT NOT NULL',
    model: 'TEXT',
    created_at: 'DATETIME DEFAULT CURRENT_TIMESTAMP'
  },
};

module.exports = SCHEMA;
