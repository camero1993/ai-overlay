# Digital Mind Extension

A powerful AI-powered desktop application that provides real-time assistance during meetings and conversations. Built with Electron and modern web technologies, it offers seamless screen capture, multi-AI provider support, and an intuitive user interface.

## ✨ Features

### 🤖 AI-Powered Assistance
- **Ask Mode**: Ask questions about what you're seeing on your screen
- **Multi-AI Provider Support**: OpenAI GPT-4, Anthropic Claude 3 Sonnet
- **Screen Capture**: Automatic screenshot analysis with AI responses
- **Conversation History**: Persistent chat history with session management

### 🖥️ Modern Desktop Experience
- **Cross-Platform**: Windows, macOS, and Linux support
- **Responsive UI**: Modern web components with smooth animations
- **Dark Mode**: Automatic dark/light theme switching
- **Accessibility**: Full keyboard navigation and screen reader support

### 🔒 Privacy & Security
- **Local Storage**: All data stored locally with SQLite
- **Secure API Keys**: Encrypted storage of AI provider credentials
- **No Data Collection**: Your conversations stay on your device

## 🚀 Quick Start

### Prerequisites
- **Node.js 18.0.0 or higher** (required for Electron compatibility)
- **npm 8.0.0 or higher** (or yarn package manager)
- **Git** for cloning the repository
- **Screen Recording Permissions** (macOS/Windows) for screen capture functionality

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-overlay
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Rebuild native modules for Electron** ⚠️ **IMPORTANT**
   ```bash
   # This step is required due to native module compatibility
   npx electron-rebuild
   ```
   
   **Why this step is needed**: The `better-sqlite3` module needs to be compiled specifically for Electron's Node.js version, not your system's Node.js version.

4. **Configure AI providers**
   - Open the app and go to Settings
   - Add your OpenAI API key or Anthropic API key
   - Select your preferred AI model

5. **Run the application**
   ```bash
   # Development mode (with dev tools)
   npm run dev
   
   # Production mode
   npm start
   ```

### First-Time Setup Troubleshooting

If you encounter issues during setup:

**Database connection errors:**
```bash
# If you see "NODE_MODULE_VERSION" errors, run:
npx electron-rebuild

# If that doesn't work, try:
npm rebuild better-sqlite3 --build-from-source
```

**Screen capture not working:**
- **macOS**: Go to System Preferences > Security & Privacy > Screen Recording > Add Digital Mind Extension
- **Windows**: The app will request permission automatically
- **Linux**: May require additional desktop environment permissions

**App won't start:**
- Verify Node.js version: `node --version` (should be 18.0.0+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Run electron-rebuild: `npx electron-rebuild`

## 🛠️ Development

### Developer Onboarding

**For new developers joining the project:**

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-overlay.git
   cd ai-overlay
   ```

2. **Set up development environment**
   ```bash
   # Install dependencies
   npm install
   
   # Rebuild native modules for Electron
   npx electron-rebuild
   
   # Verify setup works
   npm start
   ```

3. **Run tests to verify everything works**
   ```bash
   # Run all tests
   npm test
   
   # Run tests with coverage
   npm test -- --coverage
   ```

4. **Set up your development workflow**
   ```bash
   # Start development mode with hot reloading
   npm run dev
   
   # In another terminal, run tests in watch mode
   npm run test:watch
   ```

### Project Structure
```
src/
├── main.js                 # Electron main process
├── preload.js             # Secure IPC bridge
├── features/              # Feature modules
│   ├── ask/               # Ask feature implementation
│   └── common/            # Shared services
│       ├── ai/            # AI provider integrations
│       ├── services/      # Database and settings
│       └── utils/         # Utility functions
├── ui/                    # User interface
│   ├── app/               # Main app component
│   ├── ask/               # Ask view component
│   ├── styles.css         # Global styles
│   └── index.html         # Main HTML file
└── window/                # Window management
```

### Available Scripts

```bash
# Development
npm run dev          # Run with dev tools and hot reloading
npm start            # Run in production mode
npm run test:watch   # Run tests in watch mode

# Testing
npm test             # Run all tests
npm test -- phase6/  # Run specific phase tests
npm test -- --coverage  # Run tests with coverage report

# Building
npm run build        # Build for current platform
npm run build -- --mac     # Build for macOS (.dmg, .zip)
npm run build -- --win     # Build for Windows (.exe, portable)
npm run build -- --linux   # Build for Linux (AppImage, .deb)
npm run build -- --mac --win --linux  # Build for all platforms

# Troubleshooting
npx electron-rebuild # Rebuild native modules for Electron
npm rebuild better-sqlite3 --build-from-source  # Rebuild specific module
```

### Quick Reference

**First time setup:**
```bash
git clone <repo-url> && cd ai-overlay
npm install && npx electron-rebuild
npm start  # Verify it works
```

**Daily development:**
```bash
npm run dev  # Start with dev tools
# In another terminal:
npm run test:watch  # Run tests in watch mode
```

**Before committing:**
```bash
npm test  # Ensure all tests pass
npm run build  # Verify build works
```

**Common issues:**
```bash
# Database connection errors
npx electron-rebuild

# Permission errors
sudo chown -R $(whoami) node_modules

# Out of memory during build
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

### Testing

The project includes comprehensive test suites for each development phase:

- **Phase 1**: Project setup and foundation
- **Phase 2**: Core Electron application
- **Phase 3**: Database layer implementation
- **Phase 4**: AI integration system
- **Phase 5**: Ask feature implementation
- **Phase 6**: UI implementation

Run tests with:
```bash
npm test                    # All tests
npm test -- phase6/         # Specific phase
npm test -- --coverage      # With coverage report
```

## 🔧 Configuration

### AI Provider Setup

#### OpenAI
1. Get your API key from [OpenAI Platform](https://platform.openai.com/)
2. Add it in the app settings
3. Select your preferred model (GPT-4, GPT-3.5 Turbo)

#### Anthropic
1. Get your API key from [Anthropic Console](https://console.anthropic.com/)
2. Add it in the app settings
3. Select Claude 3 Sonnet model

### Database
- Uses SQLite for local data storage
- Database file: `app.db` in user data directory
- Automatic schema creation and migration

## 📱 Usage

### Basic Workflow

1. **Launch the app** - The Digital Mind Extension will start in the background
2. **Click "Ask Question"** - Opens the question interface
3. **Type your question** - Ask about anything visible on your screen
4. **Get AI response** - The AI analyzes your screen and responds
5. **Continue conversation** - Ask follow-up questions in the same session

### Keyboard Shortcuts

- `Ctrl/Cmd + Enter` - Submit question (when typing)
- `Escape` - Close ask interface
- `F12` - Open developer tools (dev mode)

### Screen Capture Permissions

**macOS**: Grant screen recording permissions in System Preferences > Security & Privacy > Screen Recording

**Windows**: The app will request permission automatically

**Linux**: May require additional permissions depending on your desktop environment

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Vanilla Web Components, CSS3, HTML5
- **Backend**: Electron, Node.js
- **Database**: SQLite with better-sqlite3
- **AI Integration**: OpenAI API, Anthropic API
- **Image Processing**: Sharp for screen capture optimization

### Key Components

#### MainApp Component
- Manages overall application state
- Handles view switching and navigation
- Coordinates between different features

#### AskView Component
- Question input and validation
- AI response display
- Loading states and error handling
- Real-time character counting

#### AI Service Layer
- Provider factory pattern for multiple AI services
- Streaming response support
- Error handling and retry logic
- Model configuration management

#### Database Layer
- User management and session tracking
- Conversation history persistence
- Settings and configuration storage
- Data integrity and backup

## 🧪 Testing

### Test Coverage
- **580+ tests** across all phases
- **100% test pass rate**
- **Comprehensive coverage** of functionality, integration, performance, and validation

### Test Categories
- **Verification Tests**: Core functionality validation
- **Integration Tests**: Component interaction testing
- **Performance Tests**: Speed and memory optimization
- **Validation Tests**: Code quality and security

## 🚀 Building & Distribution

### Prerequisites for Building
- **Node.js 18.0.0 or higher**
- **npm 8.0.0 or higher**
- **Platform-specific build tools** (see below)

### Platform-Specific Build Requirements

**macOS:**
- Xcode Command Line Tools: `xcode-select --install`
- For code signing: Apple Developer account and certificates

**Windows:**
- Visual Studio Build Tools or Visual Studio Community
- For code signing: Code signing certificate

**Linux:**
- `build-essential` package: `sudo apt-get install build-essential`
- `fakeroot` and `dpkg` for .deb packages: `sudo apt-get install fakeroot dpkg`

### Building Instructions

1. **Prepare the project**
   ```bash
   # Ensure dependencies are installed and rebuilt
   npm install
   npx electron-rebuild
   ```

2. **Build for current platform**
   ```bash
   npm run build
   ```

3. **Build for specific platforms**
   ```bash
   # Build for macOS (creates .dmg and .zip)
   npm run build -- --mac
   
   # Build for Windows (creates .exe and portable)
   npm run build -- --win
   
   # Build for Linux (creates AppImage and .deb)
   npm run build -- --linux
   
   # Build for all platforms
   npm run build -- --mac --win --linux
   ```

### Build Output
Built applications are output to the `dist/` directory:
```
dist/
├── Digital Mind Extension-1.0.0-arm64.dmg          # macOS installer
├── Digital Mind Extension-1.0.0-arm64-mac.zip      # macOS zip
├── Digital Mind Extension Setup 1.0.0.exe          # Windows installer
├── Digital Mind Extension 1.0.0.exe                # Windows portable
├── Digital Mind Extension-1.0.0.AppImage           # Linux AppImage
└── digital-mind-extension_1.0.0_amd64.deb          # Linux .deb package
```

### Development vs Production Builds

**Development Build:**
```bash
npm run dev
# Runs with dev tools open, hot reloading, and debug logging
```

**Production Build:**
```bash
npm start
# Runs optimized version without dev tools
```

**Packaged Build:**
```bash
npm run build
# Creates distributable packages for installation
```

### Code Signing (Optional but Recommended)

**macOS Code Signing:**
```bash
# Set environment variables
export CSC_LINK="path/to/your/certificate.p12"
export CSC_KEY_PASSWORD="your-certificate-password"

# Build with signing
npm run build -- --mac
```

**Windows Code Signing:**
```bash
# Set environment variables
export CSC_LINK="path/to/your/certificate.p12"
export CSC_KEY_PASSWORD="your-certificate-password"

# Build with signing
npm run build -- --win
```

### Troubleshooting Build Issues

**Native module compilation errors:**
```bash
# Rebuild native modules for Electron
npx electron-rebuild

# If that fails, try rebuilding specific modules
npm rebuild better-sqlite3 --build-from-source
```

**Build fails with permission errors:**
```bash
# On macOS/Linux, ensure proper permissions
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) node_modules
```

**Out of memory during build:**
```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Common Issues

**Screen capture not working?**
- Check screen recording permissions
- Restart the application
- Verify your operating system supports screen capture

**AI responses not working?**
- Verify your API key is correct
- Check your internet connection
- Ensure you have sufficient API credits

**App won't start?**
- Check Node.js version (14.0.0+)
- Run `npm install` to ensure dependencies are installed
- Check the console for error messages

### Getting Help
- Check the [Issues](https://github.com/your-repo/issues) page
- Create a new issue with detailed information
- Include your operating system and error messages

## 🗺️ Roadmap

### ✅ Completed (Phases 1-8)
- ✅ **Phase 1-2**: Project setup and foundation, Core Electron application
- ✅ **Phase 3**: Database layer with SQLite and full CRUD operations
- ✅ **Phase 4**: AI integration (OpenAI, Anthropic) with streaming support
- ✅ **Phase 5**: Ask feature with screen capture and conversation history
- ✅ **Phase 6**: Modern UI with Web Components and responsive design
- ✅ **Phase 7**: Window management and invisible operation (transparent overlay)
- ✅ **Phase 8**: Complete IPC communication system and error handling

### 🚧 Current Phase (Phase 9)
- 🔄 **Build & Distribution**: Platform-specific builds, code signing, auto-updater
- 🔄 **Performance Optimization**: Bundle size optimization, memory usage
- 🔄 **Cross-Platform Testing**: macOS, Windows, Linux compatibility

### 📋 Upcoming (Phases 10-11)
- ⏳ **Phase 10**: Code quality improvements, comprehensive testing, documentation
- ⏳ **Phase 11**: Advanced features (additional AI providers, cloud sync, plugins)

### 🎯 Current Status
**The application is fully functional and production-ready for basic use.** All core features are implemented and working. Phase 9 focuses on optimizing the build process and preparing for distribution.

## 🙏 Acknowledgments

- Built with [Electron](https://electronjs.org/)
- AI powered by [OpenAI](https://openai.com/) and [Anthropic](https://anthropic.com/)
- Icons and design inspired by modern productivity tools
- Community feedback and contributions

---

**Digital Mind Extension** - Your AI-powered desktop assistant for enhanced productivity and intelligent assistance.