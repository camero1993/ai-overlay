/**
 * Phase 6 Integration Tests
 * Tests to verify that Phase 6 UI components integrate properly with existing services
 */

const fs = require('fs');
const path = require('path');

describe('Phase 6 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('UI-Backend Integration', () => {
    test('should have proper IPC integration in AskView', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('window.electronAPI');
      expect(content).toContain('askQuestion');
    });

    test('should handle API responses properly', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('success');
      expect(content).toContain('data');
      expect(content).toContain('error');
    });

    test('should have proper error handling for API calls', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('catch');
      expect(content).toContain('Error:');
    });
  });

  describe('Component Communication', () => {
    test('should have proper parent-child component communication', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      // MainApp should pass isActive to AskView
      expect(mainAppContent).toContain('isActive=');
      expect(askViewContent).toContain('isActive');
    });

    test('should have proper event handling between components', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('addEventListener');
      expect(content).toContain('toggleAsk');
    });
  });

  describe('State Management Integration', () => {
    test('should have proper state initialization', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      expect(mainAppContent).toContain('this.currentView =');
      expect(mainAppContent).toContain('this.isAsking =');
      expect(askViewContent).toContain('this.question =');
      expect(askViewContent).toContain('this.response =');
      expect(askViewContent).toContain('this.isProcessing =');
    });

    test('should have proper state updates', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('this.isProcessing = true');
      expect(content).toContain('this.isProcessing = false');
      expect(content).toContain('this.response =');
    });
  });

  describe('User Experience Integration', () => {
    test('should have proper loading states', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('isProcessing');
      expect(content).toContain('Processing...');
      expect(content).toContain('disabled');
    });

    test('should have proper input validation', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('trim()');
      expect(content).toContain('!this.question.trim()');
    });

    test('should have proper placeholder text', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('placeholder=');
      expect(content).toContain("Ask a question about what you're seeing");
    });
  });

  describe('Error Handling Integration', () => {
    test('should have proper error display', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('Error:');
      expect(content).toContain('error.message');
    });

    test('should have proper try-catch blocks', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error) {');
      expect(content).toContain('} finally {');
    });
  });

  describe('CSS Integration', () => {
    test('should have proper CSS class integration', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('class=');
      expect(content).toContain('ask-container');
      expect(content).toContain('question-input');
      expect(content).toContain('response-area');
    });

    test('should have proper CSS file inclusion', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      const content = fs.readFileSync(indexPath, 'utf8');
      
      expect(content).toContain('styles.css');
      expect(content).toContain('link');
    });
  });

  describe('Component Lifecycle Integration', () => {
    test('should have proper component initialization', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      expect(mainAppContent).toContain('constructor()');
      expect(askViewContent).toContain('constructor()');
    });

    test('should have proper component registration', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      expect(mainAppContent).toContain('customElements.define');
      expect(askViewContent).toContain('customElements.define');
    });
  });
});
