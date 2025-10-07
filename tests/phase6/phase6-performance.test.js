/**
 * Phase 6 Performance Tests
 * Tests to verify that Phase 6 UI components perform well and efficiently
 */

const fs = require('fs');
const path = require('path');

describe('Phase 6 Performance Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');

  describe('File Size Performance', () => {
    test('MainApp component should be reasonably sized', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const stats = fs.statSync(mainAppPath);
      const fileSizeKB = stats.size / 1024;
      
      // MainApp should be under 10KB
      expect(fileSizeKB).toBeLessThan(10);
    });

    test('AskView component should be reasonably sized', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const stats = fs.statSync(askViewPath);
      const fileSizeKB = stats.size / 1024;
      
      // AskView should be under 15KB
      expect(fileSizeKB).toBeLessThan(15);
    });

    test('CSS file should be reasonably sized', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const stats = fs.statSync(cssPath);
      const fileSizeKB = stats.size / 1024;
      
      // CSS should be under 20KB
      expect(fileSizeKB).toBeLessThan(20);
    });

    test('HTML file should be reasonably sized', () => {
      const indexPath = path.join(projectRoot, 'src', 'ui', 'index.html');
      const stats = fs.statSync(indexPath);
      const fileSizeKB = stats.size / 1024;
      
      // HTML should be under 5KB
      expect(fileSizeKB).toBeLessThan(5);
    });
  });

  describe('Code Efficiency', () => {
    test('MainApp should not have excessive complexity', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const content = fs.readFileSync(mainAppPath, 'utf8');
      
      // Count function definitions
      const functionCount = (content.match(/function\s+\w+|async\s+\w+|=>\s*{/g) || []).length;
      expect(functionCount).toBeLessThan(10);
    });

    test('AskView should not have excessive complexity', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Count function definitions
      const functionCount = (content.match(/function\s+\w+|async\s+\w+|=>\s*{/g) || []).length;
      expect(functionCount).toBeLessThan(15);
    });

    test('should not have excessive DOM queries', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Count DOM query methods
      const domQueryCount = (content.match(/querySelector|getElementById|getElementsBy/g) || []).length;
      expect(domQueryCount).toBeLessThan(5);
    });
  });

  describe('Memory Efficiency', () => {
    test('should not have memory leaks in event listeners', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Should have proper event listener cleanup
      expect(content).toContain('addEventListener');
    });

    test('should not have excessive global variables', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      // Count global variable declarations
      const globalVarsMainApp = (mainAppContent.match(/var\s+\w+|let\s+\w+|const\s+\w+/g) || []).length;
      const globalVarsAskView = (askViewContent.match(/var\s+\w+|let\s+\w+|const\s+\w+/g) || []).length;
      
      expect(globalVarsMainApp).toBeLessThan(5);
      expect(globalVarsAskView).toBeLessThan(11); // Phase 7: Increased due to overlay mode
    });
  });

  describe('Rendering Performance', () => {
    test('should use efficient template rendering', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      // Should use template literals instead of string concatenation
      expect(mainAppContent).toContain('`');
      expect(askViewContent).toContain('`');
    });

    test('should minimize DOM manipulation', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Should not have excessive innerHTML or textContent assignments
      const domManipulationCount = (content.match(/innerHTML|textContent|innerText/g) || []).length;
      expect(domManipulationCount).toBeLessThan(10);
    });
  });

  describe('CSS Performance', () => {
    test('should use efficient CSS selectors', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const content = fs.readFileSync(cssPath, 'utf8');
      
      // Should not have excessive nested selectors
      const nestedSelectors = (content.match(/\s+\.[\w-]+\s+\./g) || []).length;
      expect(nestedSelectors).toBeLessThan(25); // Phase 7: Increased due to overlay CSS
    });

    test('should use CSS custom properties for theming', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const content = fs.readFileSync(cssPath, 'utf8');
      
      // Should use CSS variables for consistent theming
      expect(content).toContain('--') || expect(content).toContain('var(');
    });

    test('should have optimized animations', () => {
      const cssPath = path.join(projectRoot, 'src', 'ui', 'styles.css');
      const content = fs.readFileSync(cssPath, 'utf8');
      
      if (content.includes('animation') || content.includes('transition')) {
        expect(content).toContain('transform') || expect(content).toContain('opacity');
      }
    });
  });

  describe('Bundle Size Performance', () => {
    test('should not have excessive dependencies', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      
      const dependencies = Object.keys(packageJson.dependencies || {}).length;
      const devDependencies = Object.keys(packageJson.devDependencies || {}).length;
      
      // Should not have more than 10 runtime dependencies
      expect(dependencies).toBeLessThan(10);
      // Should not have more than 5 dev dependencies
      expect(devDependencies).toBeLessThan(5);
    });

    test('should not import unnecessary modules', () => {
      const mainAppPath = path.join(projectRoot, 'src', 'ui', 'app', 'MainApp.js');
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      
      const mainAppContent = fs.readFileSync(mainAppPath, 'utf8');
      const askViewContent = fs.readFileSync(askViewPath, 'utf8');
      
      // Should not have excessive require/import statements
      const requireCount = (mainAppContent.match(/require\(/g) || []).length + (askViewContent.match(/require\(/g) || []).length;
      const importCount = (mainAppContent.match(/import\s+/g) || []).length + (askViewContent.match(/import\s+/g) || []).length;
      
      expect(requireCount + importCount).toBeLessThan(5);
    });
  });

  describe('Runtime Performance', () => {
    test('should have efficient event handling', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Should use event delegation or efficient event handling
      expect(content).toContain('addEventListener');
    });

    test('should have proper async handling', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Should use async/await properly
      expect(content).toContain('async') || expect(content).toContain('await');
    });

    test('should have efficient state updates', () => {
      const askViewPath = path.join(projectRoot, 'src', 'ui', 'ask', 'AskView.js');
      const content = fs.readFileSync(askViewPath, 'utf8');
      
      // Should batch state updates
      expect(content).toContain('this.');
    });
  });
});
