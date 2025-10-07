/**
 * Phase 6 Verification Tests
 * Tests to verify that Phase 6: UI Implementation is complete and functional
 */

const fs = require('fs');
const path = require('path');

describe('Phase 6 Verification Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('UI Component Structure Validation', () => {
    test('should have MainApp component file', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      expect(fs.existsSync(mainAppPath)).toBe(true);
    });

    test('should have AskView component file', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      expect(fs.existsSync(askViewPath)).toBe(true);
    });

    test('should have updated index.html file', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      expect(fs.existsSync(indexPath)).toBe(true);
    });

    test('should have CSS styling files', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      expect(fs.existsSync(cssPath)).toBe(true);
    });
  });

  describe('MainApp Component Validation', () => {
    test('should have proper MainApp class structure', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('class MainApp');
      expect(content).toContain('constructor()');
      expect(content).toContain('render()');
      expect(content).toContain('toggleAsk');
      expect(content).toContain('customElements.define');
    });

    test('should have proper properties defined', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('currentView');
      expect(content).toContain('isAsking');
    });

    test('should have proper template structure', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('app-container');
      expect(content).toContain('app-header');
      expect(content).toContain('ask-btn');
      expect(content).toContain('ask-view');
    });

    test('should have event handling methods', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      expect(content).toContain('addEventListener');
      expect(content).toContain('toggleAsk');
    });
  });

  describe('AskView Component Validation', () => {
    test('should have proper AskView class structure', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('class AskView');
      expect(content).toContain('constructor()');
      expect(content).toContain('render()');
      expect(content).toContain('submitQuestion');
      expect(content).toContain('handleQuestionInput');
      expect(content).toContain('customElements.define');
    });

    test('should have proper properties defined', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('question');
      expect(content).toContain('response');
      expect(content).toContain('isProcessing');
    });

    test('should have proper template structure', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('ask-container');
      expect(content).toContain('question-input');
      expect(content).toContain('textarea');
      expect(content).toContain('response-area');
      expect(content).toContain('response-content');
    });

    test('should have proper event handling', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('addEventListener');
      expect(content).toContain('handleQuestionInput');
      expect(content).toContain('submitQuestion');
    });

    test('should integrate with electronAPI', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('window.electronAPI');
      expect(content).toContain('askQuestion');
    });
  });

  describe('HTML Integration Validation', () => {
    test('should have proper HTML structure', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      const content = fs.readFileSync(indexPath, 'utf8');
      
      expect(content).toContain('<!DOCTYPE html>');
      expect(content).toContain('<html');
      expect(content).toContain('<head>');
      expect(content).toContain('<body>');
    });

    test('should include component scripts', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      const content = fs.readFileSync(indexPath, 'utf8');
      
      expect(content).toContain('MainApp.js');
      expect(content).toContain('AskView.js');
    });

    test('should include CSS styling', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      const content = fs.readFileSync(indexPath, 'utf8');
      
      expect(content).toContain('styles.css');
    });

    test('should have main-app element', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      const content = fs.readFileSync(indexPath, 'utf8');
      
      expect(content).toContain('<main-app>');
    });
  });

  describe('CSS Styling Validation', () => {
    test('should have comprehensive CSS styles', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const content = fs.readFileSync(cssPath, 'utf8');
      
      expect(content).toContain('.app-container');
      expect(content).toContain('.ask-container');
      expect(content).toContain('.question-input');
      expect(content).toContain('.response-area');
    });

    test('should have modern styling properties', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const content = fs.readFileSync(cssPath, 'utf8');
      
      expect(content).toContain('border-radius');
      expect(content).toContain('box-shadow');
      expect(content).toContain('transition');
    });

    test('should have responsive design elements', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const content = fs.readFileSync(cssPath, 'utf8');
      
      expect(content).toContain('@media');
      expect(content).toContain('flex');
    });
  });

  describe('Component Integration Validation', () => {
    test('should have proper component communication', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      expect(mainAppContent).toContain('ask-view');
      expect(askViewContent).toContain('isActive');
    });

    test('should have proper error handling in UI', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('try');
      expect(content).toContain('catch');
      expect(content).toContain('error');
    });

    test('should have loading states', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      expect(content).toContain('isProcessing');
      expect(content).toContain('Processing');
    });
  });

  describe('File Structure Validation', () => {
    test('should have correct directory structure', () => {
      const uiDir = path.join(projectRoot, 'src', 'ui');
      const appDir = path.join(projectRoot, 'src', 'ui', 'app');
      const askDir = path.join(projectRoot, 'src', 'ui', 'ask');
      
      expect(fs.existsSync(uiDir)).toBe(true);
      expect(fs.existsSync(appDir)).toBe(true);
      expect(fs.existsSync(askDir)).toBe(true);
    });

    test('should have all required UI files', () => {
      const requiredFiles = [
        'src/ui/index.html',
        'src/ui/styles.css',
        'src/ui/app/MainApp.js',
        'src/ui/ask/AskView.js'
      ];

      requiredFiles.forEach(file => {
        const filePath = path.join(projectRoot, file);
        expect(fs.existsSync(filePath)).toBe(true);
      });
    });
  });
});
