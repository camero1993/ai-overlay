# Building a Digital Mind Extension App - Complete Implementation Guide

## Overview
This guide provides step-by-step instructions to build a Pickle Glass-like application - a Digital Mind Extension that provides AI-powered real-time assistance during meetings and conversations.

## Core Features to Implement
- **Ask Mode**: AI-powered question answering with screen capture
- **Invisible Operation**: Runs without appearing in screenshots/recordings
- **Multi-AI Provider Support**: OpenAI, Anthropic, Gemini, etc.
- **Dual Database System**: Local SQLite + Cloud sync
- **Desktop UI**: Modern web components with smooth animations

---

## Phase 1: Project Setup & Foundation

### 1.1 Initialize Electron Project
```bash
mkdir digital-mind-extension
cd digital-mind-extension
npm init -y
npm install electron electron-builder better-sqlite3 electron-store
npm install --save-dev @electron/fuses
```

### 1.2 Create Basic Project Structure
```
src/
├── main.js                 # Electron main process
├── preload.js             # Preload script
├── features/              # Feature modules
│   ├── ask/
│   └── common/
├── ui/                    # UI components
│   ├── app/
│   └── ask/
├── window/                # Window management
└── bridge/                # IPC communication
```

### 1.3 Setup Package.json
```json
{
  "name": "digital-mind-extension",
  "main": "src/main.js",
  "scripts": {
    "start": "electron .",
    "build": "electron-builder",
    "dev": "electron . --dev"
  },
  "build": {
    "appId": "com.example.digital-mind-extension",
    "directories": {
      "output": "dist"
    },
    "files": ["src/**/*", "node_modules/**/*"]
  }
}
```

---

## Phase 2: Core Electron Application

### 2.1 Main Process Setup (src/main.js)
```javascript
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// Global variables
let mainWindow;
let isQuitting = false;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('src/ui/index.html');
}

app.whenReady().then(createMainWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
});
```

### 2.2 Preload Script (src/preload.js)
```javascript
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Ask feature
  askQuestion: (question) => ipcRenderer.invoke('ask-question', question),
  captureScreen: () => ipcRenderer.invoke('capture-screen'),
  
  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (settings) => ipcRenderer.invoke('update-settings')
});
```

---

## Phase 3: Database Layer

### 3.1 Database Schema (src/features/common/config/schema.js)
```javascript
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
```

### 3.2 SQLite Client (src/features/common/services/sqliteClient.js)
```javascript
const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');
const SCHEMA = require('../config/schema');

class SQLiteClient {
  constructor() {
    this.db = null;
    this.dbPath = path.join(app.getPath('userData'), 'app.db');
  }

  connect() {
    this.db = new Database(this.dbPath);
    this.initTables();
  }

  initTables() {
    for (const [tableName, columns] of Object.entries(SCHEMA)) {
      const columnDefs = Object.entries(columns)
        .map(([col, def]) => `${col} ${def}`)
        .join(', ');
      
      this.db.exec(`CREATE TABLE IF NOT EXISTS ${tableName} (${columnDefs})`);
    }
  }

  // CRUD operations for each table
  addUser(user) {
    const stmt = this.db.prepare(`
      INSERT INTO users (uid, display_name, email) 
      VALUES (?, ?, ?)
    `);
    return stmt.run(user.uid, user.display_name, user.email);
  }

  // Add similar methods for other tables...
}

module.exports = new SQLiteClient();
```

---

## Phase 4: AI Integration System

### 4.1 AI Provider Factory (src/features/common/ai/factory.js)
```javascript
const PROVIDERS = {
  openai: {
    name: 'OpenAI',
    handler: () => require('./providers/openai'),
    llmModels: [
      { id: 'gpt-4', name: 'GPT-4' },
      { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' }
    ]
  },
  anthropic: {
    name: 'Anthropic',
    handler: () => require('./providers/anthropic'),
    llmModels: [
      { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet' }
    ]
  }
};

function createLLM(provider, options) {
  const providerConfig = PROVIDERS[provider];
  if (!providerConfig) {
    throw new Error(`Provider ${provider} not found`);
  }
  
  const handler = providerConfig.handler();
  return handler.createLLM(options);
}

function createStreamingLLM(provider, options) {
  const providerConfig = PROVIDERS[provider];
  const handler = providerConfig.handler();
  return handler.createStreamingLLM(options);
}

module.exports = {
  createLLM,
  createStreamingLLM,
  getAvailableProviders: () => PROVIDERS
};
```

### 4.2 OpenAI Provider (src/features/common/ai/providers/openai.js)
```javascript
const OpenAI = require('openai');

class OpenAIProvider {
  constructor(apiKey) {
    this.client = new OpenAI({ apiKey });
  }

  async createLLM({ model = 'gpt-4', temperature = 0.7, maxTokens = 2048 }) {
    return {
      async generate(messages) {
        const response = await this.client.chat.completions.create({
          model,
          messages,
          temperature,
          max_tokens: maxTokens
        });
        return response.choices[0].message.content;
      }
    };
  }

  async createStreamingLLM({ model = 'gpt-4', temperature = 0.7, maxTokens = 2048 }) {
    return {
      async *generateStream(messages, onChunk) {
        const stream = await this.client.chat.completions.create({
          model,
          messages,
          temperature,
          max_tokens: maxTokens,
          stream: true
        });

        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content;
          if (content) {
            onChunk?.(content);
            yield content;
          }
        }
      }
    };
  }
}

function createLLM(options) {
  return new OpenAIProvider(options.apiKey);
}

module.exports = { OpenAIProvider, createLLM };
```

---

## Phase 5: Ask Feature Implementation

### 5.1 Ask Service (src/features/ask/askService.js)
```javascript
const { createStreamingLLM } = require('../common/ai/factory');
const sqliteClient = require('../common/services/sqliteClient');
const { captureScreenshot } = require('../common/utils/screenCapture');

class AskService {
  constructor() {
    this.isActive = false;
    this.currentSessionId = null;
  }

  async askQuestion(question, options = {}) {
    try {
      // Create or get active session
      this.currentSessionId = await this.getOrCreateSession('ask');
      
      // Save user question
      await this.saveMessage('user', question);
      
      // Capture screen
      const screenshot = await captureScreenshot();
      
      // Get conversation history
      const history = await this.getConversationHistory();
      
      // Prepare messages for AI
      const messages = [
        {
          role: 'system',
          content: this.buildSystemPrompt()
        },
        {
          role: 'user',
          content: [
            { type: 'text', text: question },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${screenshot}` } }
          ]
        }
      ];

      // Generate AI response
      const llm = createStreamingLLM('openai', { apiKey: options.apiKey });
      let response = '';
      
      for await (const chunk of llm.generateStream(messages)) {
        response += chunk;
        // Emit streaming response to UI
        this.emit('response-chunk', chunk);
      }

      // Save AI response
      await this.saveMessage('assistant', response);
      
      return response;
    } catch (error) {
      console.error('Ask service error:', error);
      throw error;
    }
  }

  buildSystemPrompt() {
    return `You are a helpful AI assistant that can see the user's screen. 
    Analyze the screenshot and provide helpful responses based on both the user's question and what you can see on their screen.`;
  }

  async getOrCreateSession(type) {
    // Implementation to create or get active session
  }

  async saveMessage(role, content) {
    // Implementation to save message to database
  }

  async getConversationHistory() {
    // Implementation to get conversation history
  }
}

module.exports = new AskService();
```

### 5.2 Screen Capture Utility (src/features/common/utils/screenCapture.js)
```javascript
const { desktopCapturer } = require('electron');
const sharp = require('sharp');

async function captureScreenshot() {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: { width: 1920, height: 1080 }
    });

    if (sources.length === 0) {
      throw new Error('No screen sources available');
    }

    const source = sources[0];
    const image = source.thumbnail;
    
    // Process image with Sharp
    const processedImage = await sharp(image)
      .resize({ height: 800 })
      .jpeg({ quality: 80 })
      .toBuffer();

    return processedImage.toString('base64');
  } catch (error) {
    console.error('Screen capture error:', error);
    throw error;
  }
}

module.exports = { captureScreenshot };
```

---

## Phase 6: UI Implementation

### 6.1 Main App Component (src/ui/app/MainApp.js)
```javascript
import { LitElement, html, css } from 'lit';

export class MainApp extends LitElement {
  static properties = {
    currentView: { type: String },
    isAsking: { type: Boolean }
  };

  constructor() {
    super();
    this.currentView = 'ask';
    this.isAsking = false;
  }

  render() {
    return html`
      <div class="app-container">
        <header class="app-header">
          <button @click=${this.toggleAsk} class="ask-btn">
            Ask Question
          </button>
        </header>
        
        <main class="app-main">
          <ask-view .isActive=${this.isAsking}></ask-view>
        </main>
      </div>
    `;
  }

  async toggleAsk() {
    this.isAsking = !this.isAsking;
  }
}

customElements.define('main-app', MainApp);
```

### 6.2 Ask View Component (src/ui/ask/AskView.js)
```javascript
import { LitElement, html, css } from 'lit';

export class AskView extends LitElement {
  static properties = {
    question: { type: String },
    response: { type: String },
    isProcessing: { type: Boolean }
  };

  constructor() {
    super();
    this.question = '';
    this.response = '';
    this.isProcessing = false;
  }

  render() {
    return html`
      <div class="ask-container">
        <div class="question-input">
          <textarea 
            .value=${this.question}
            @input=${this.handleQuestionInput}
            placeholder="Ask a question about what you're seeing..."
          ></textarea>
          <button 
            @click=${this.submitQuestion}
            ?disabled=${this.isProcessing || !this.question.trim()}
          >
            ${this.isProcessing ? 'Processing...' : 'Ask'}
          </button>
        </div>
        
        <div class="response-area">
          <div class="response-content">${this.response}</div>
        </div>
      </div>
    `;
  }

  async submitQuestion() {
    if (!this.question.trim()) return;
    
    this.isProcessing = true;
    this.response = '';
    
    try {
      const response = await window.electronAPI.askQuestion(this.question);
      this.response = response;
    } catch (error) {
      this.response = `Error: ${error.message}`;
    } finally {
      this.isProcessing = false;
    }
  }

  handleQuestionInput(e) {
    this.question = e.target.value;
  }
}

customElements.define('ask-view', AskView);
```

---

## Phase 7: Window Management & Invisible Operation

### 7.1 Window Manager (src/window/windowManager.js)
```javascript
const { BrowserWindow, screen } = require('electron');
const path = require('path');

class WindowManager {
  constructor() {
    this.windows = new Map();
    this.isVisible = false;
  }

  createMainWindow() {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    
    const mainWindow = new BrowserWindow({
      width: 400,
      height: 600,
      x: width - 420,
      y: 20,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      skipTaskbar: true,
      resizable: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, '../preload.js')
      }
    });

    mainWindow.loadFile('src/ui/index.html');
    this.windows.set('main', mainWindow);
    
    return mainWindow;
  }

  toggleVisibility() {
    const mainWindow = this.windows.get('main');
    if (!mainWindow) return;

    if (this.isVisible) {
      mainWindow.hide();
      this.isVisible = false;
    } else {
      mainWindow.show();
      this.isVisible = true;
    }
  }

  setInvisibleMode() {
    const mainWindow = this.windows.get('main');
    if (!mainWindow) return;

    // Make window invisible to screenshots
    mainWindow.setContentProtection(true);
    
    // Remove from taskbar
    mainWindow.setSkipTaskbar(true);
    
    // Make transparent
    mainWindow.setOpacity(0.95);
  }
}

module.exports = new WindowManager();
```

---

## Phase 8: IPC Communication

### 8.1 IPC Handlers (src/main.js additions)
```javascript
const askService = require('./features/ask/askService');

// Ask feature handlers
ipcMain.handle('ask-question', async (event, question) => {
  try {
    const response = await askService.askQuestion(question);
    return { success: true, data: response };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('capture-screen', async () => {
  try {
    const screenshot = await captureScreenshot();
    return { success: true, data: screenshot };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
```

---

## Phase 9: Build & Distribution

### 9.1 Build Configuration (electron-builder.yml)
```yaml
appId: com.example.digital-mind-extension
productName: Digital Mind Extension
directories:
  output: dist
files:
  - src/**/*
  - node_modules/**/*
mac:
  category: public.app-category.productivity
  target:
    - dmg
    - zip
win:
  target:
    - nsis
    - portable
linux:
  target:
    - AppImage
    - deb
```

### 9.2 Build Scripts (package.json)
```json
{
  "scripts": {
    "build": "electron-builder",
    "build:mac": "electron-builder --mac",
    "build:win": "electron-builder --win",
    "build:linux": "electron-builder --linux",
    "dist": "npm run build && electron-builder --publish=never"
  }
}
```

---

## Phase 10: Advanced Features

### 10.1 Settings Management
- API key configuration
- AI provider selection
- Audio device selection
- Window positioning preferences

### 11.2 Cloud Sync (Optional)
- Firebase integration
- Data encryption
- User authentication
- Cross-device synchronization

### 11.3 Advanced AI Features
- Custom prompt templates
- Conversation memory
- Context-aware responses
- Multi-modal understanding

---

## Implementation Checklist

### Core Infrastructure
- [ ] Electron main process setup
- [ ] Preload script for secure IPC
- [ ] Database schema and SQLite client
- [ ] Basic window management

### AI Integration
- [ ] AI provider factory pattern
- [ ] OpenAI integration
- [ ] Anthropic integration
- [ ] Streaming LLM support

### Ask Feature
- [ ] Screen capture functionality
- [ ] Question processing
- [ ] AI response generation
- [ ] Conversation history

### UI Components
- [ ] Main app component
- [ ] Ask view
- [ ] Settings view

### Advanced Features
- [ ] Invisible operation
- [ ] Window animations
- [ ] Settings management
- [ ] Error handling

### Build & Distribution
- [ ] Build configuration
- [ ] Platform-specific builds
- [ ] Code signing
- [ ] Auto-updater

---

## Development Tips

1. **Start Simple**: Begin with basic Electron app and add features incrementally
2. **Test Frequently**: Test each feature as you build it
3. **Handle Errors**: Implement proper error handling throughout
4. **Performance**: Optimize for real-time processing
5. **Security**: Ensure API keys are stored securely
6. **User Experience**: Focus on smooth, invisible operation

This guide provides a complete roadmap for building a Digital Mind Extension application. Each phase builds upon the previous one, allowing for iterative development and testing.
