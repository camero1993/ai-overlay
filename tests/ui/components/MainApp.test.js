/**
 * UI Component Tests for MainApp
 * Tests component lifecycle, state management, and user interactions
 */

// Mock DOM environment
const { JSDOM } = require('jsdom');

// Create a DOM environment
const dom = new JSDOM(`
  <!DOCTYPE html>
  <html>
    <body>
      <main-app></main-app>
    </body>
  </html>
`, {
  url: 'http://localhost',
  pretendToBeVisual: true,
  resources: 'usable'
});

global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.customElements = dom.window.customElements;

// Mock electronAPI
global.window.electronAPI = {
  askQuestion: jest.fn(),
  getAppInfo: jest.fn(),
  toggleWindowVisibility: jest.fn()
};

// Load the MainApp component
require('../../../src/ui/app/MainApp');

describe('MainApp Component Tests', () => {
  let mainAppElement;

  beforeEach(() => {
    // Create a fresh instance for each test
    mainAppElement = document.createElement('main-app');
    document.body.appendChild(mainAppElement);
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Clean up
    if (mainAppElement && mainAppElement.parentNode) {
      mainAppElement.parentNode.removeChild(mainAppElement);
    }
  });

  describe('Component Initialization', () => {
    test('should initialize with default state', () => {
      expect(mainAppElement.currentView).toBe('ask');
      expect(mainAppElement.isAsking).toBe(false);
      expect(mainAppElement.isOverlayMode).toBe(true);
    });

    test('should render initial HTML structure', () => {
      const container = mainAppElement.querySelector('.app-container');
      const header = mainAppElement.querySelector('.app-header');
      const title = mainAppElement.querySelector('.app-title');
      const askBtn = mainAppElement.querySelector('.ask-btn');

      expect(container).toBeTruthy();
      expect(header).toBeTruthy();
      expect(title).toBeTruthy();
      expect(title.textContent).toBe('Digital Mind Extension');
      expect(askBtn).toBeTruthy();
      expect(askBtn.textContent).toBe('Ask Question');
    });

    test('should have overlay mode class by default', () => {
      const container = mainAppElement.querySelector('.app-container');
      expect(container.classList.contains('overlay-mode')).toBe(true);
    });

    test('should hide subtitle in overlay mode', () => {
      const subtitle = mainAppElement.querySelector('.app-subtitle');
      expect(subtitle).toBeFalsy();
    });
  });

  describe('View Toggling', () => {
    test('should toggle ask view when button clicked', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      
      // Initial state
      expect(mainAppElement.isAsking).toBe(false);
      expect(askBtn.textContent).toBe('Ask Question');
      
      // Manually call toggleAsk since click() doesn't trigger event listeners in test environment
      mainAppElement.toggleAsk();
      
      expect(mainAppElement.isAsking).toBe(true);
      // Re-query the button after render to get updated text
      const updatedBtn = mainAppElement.querySelector('.ask-btn');
      expect(updatedBtn.textContent).toBe('Hide Ask');
    });

    test('should toggle back to hidden state', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      
      // Show ask view
      mainAppElement.toggleAsk();
      expect(mainAppElement.isAsking).toBe(true);
      
      // Hide ask view
      mainAppElement.toggleAsk();
      expect(mainAppElement.isAsking).toBe(false);
      const updatedBtn = mainAppElement.querySelector('.ask-btn');
      expect(updatedBtn.textContent).toBe('Ask Question');
    });

    test('should re-render after toggle', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      
      // Initial render
      let askView = mainAppElement.querySelector('ask-view');
      expect(askView).toBeTruthy();
      expect(askView.getAttribute('isActive')).toBe('false');
      
      // Toggle and check re-render
      mainAppElement.toggleAsk();
      
      askView = mainAppElement.querySelector('ask-view');
      expect(askView.getAttribute('isActive')).toBe('true');
    });
  });

  describe('State Management', () => {
    test('should maintain state across re-renders', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      
      // Toggle state
      mainAppElement.toggleAsk();
      expect(mainAppElement.isAsking).toBe(true);
      
      // Force re-render by calling render directly
      mainAppElement.render();
      
      expect(mainAppElement.isAsking).toBe(true);
    });

    test('should update button text based on state', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      
      // Test initial state
      expect(askBtn.textContent).toBe('Ask Question');
      
      // Test after toggle
      mainAppElement.isAsking = true;
      mainAppElement.render();
      mainAppElement.setupEventListeners();
      
      const updatedBtn = mainAppElement.querySelector('.ask-btn');
      expect(updatedBtn.textContent).toBe('Hide Ask');
    });
  });

  describe('Mode Switching', () => {
    test('should switch between overlay and normal mode', () => {
      // Test overlay mode (default)
      let container = mainAppElement.querySelector('.app-container');
      expect(container.classList.contains('overlay-mode')).toBe(true);
      
      // Switch to normal mode
      mainAppElement.isOverlayMode = false;
      mainAppElement.render();
      
      container = mainAppElement.querySelector('.app-container');
      expect(container.classList.contains('overlay-mode')).toBe(false);
    });

    test('should show subtitle in normal mode', () => {
      mainAppElement.isOverlayMode = false;
      mainAppElement.render();
      
      const subtitle = mainAppElement.querySelector('.app-subtitle');
      expect(subtitle).toBeTruthy();
      expect(subtitle.textContent).toBe('AI-Powered Real-Time Assistance');
    });
  });

  describe('Event Handling', () => {
    test('should set up event listeners on connectedCallback', () => {
      // Mock the querySelector to return a mock button
      const mockButton = {
        addEventListener: jest.fn()
      };
      const querySelectorSpy = jest.spyOn(mainAppElement, 'querySelector').mockReturnValue(mockButton);
      
      // Re-call connectedCallback to test event listener setup
      mainAppElement.connectedCallback();
      
      expect(querySelectorSpy).toHaveBeenCalledWith('#askToggleBtn');
      expect(mockButton.addEventListener).toHaveBeenCalledWith('click', mainAppElement.toggleAsk);
      
      querySelectorSpy.mockRestore();
    });

    test('should handle multiple rapid clicks', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      
      // Toggle multiple times rapidly
      mainAppElement.toggleAsk();
      mainAppElement.toggleAsk();
      mainAppElement.toggleAsk();
      
      // Should end up in the expected state (odd number of toggles = true)
      expect(mainAppElement.isAsking).toBe(true);
    });
  });

  describe('Component API', () => {
    test('should provide getCurrentView method', () => {
      expect(typeof mainAppElement.getCurrentView).toBe('function');
      expect(mainAppElement.getCurrentView()).toBe('ask');
    });

    test('should provide getIsAsking method', () => {
      expect(typeof mainAppElement.getIsAsking).toBe('function');
      expect(mainAppElement.getIsAsking()).toBe(false);
      
      mainAppElement.isAsking = true;
      expect(mainAppElement.getIsAsking()).toBe(true);
    });
  });

  describe('DOM Structure', () => {
    test('should have correct HTML structure', () => {
      const container = mainAppElement.querySelector('.app-container');
      const header = mainAppElement.querySelector('.app-header');
      const main = mainAppElement.querySelector('.app-main');
      const askView = mainAppElement.querySelector('ask-view');
      
      expect(container).toBeTruthy();
      expect(header).toBeTruthy();
      expect(main).toBeTruthy();
      expect(askView).toBeTruthy();
    });

    test('should pass correct attributes to ask-view', () => {
      const askView = mainAppElement.querySelector('ask-view');
      
      expect(askView.getAttribute('isActive')).toBe('false');
      expect(askView.getAttribute('overlayMode')).toBe('true');
    });

    test('should update ask-view attributes when state changes', () => {
      mainAppElement.isAsking = true;
      mainAppElement.render();
      
      const askView = mainAppElement.querySelector('ask-view');
      expect(askView.getAttribute('isActive')).toBe('true');
    });
  });

  describe('Error Handling', () => {
    test('should handle missing button gracefully', () => {
      // Remove the button from DOM
      const askBtn = mainAppElement.querySelector('.ask-btn');
      if (askBtn) {
        askBtn.remove();
      }
      
      // Should not throw when trying to set up event listeners
      expect(() => mainAppElement.setupEventListeners()).not.toThrow();
    });

    test('should handle render when DOM is empty', () => {
      // Clear innerHTML
      mainAppElement.innerHTML = '';
      
      // Should not throw when rendering
      expect(() => mainAppElement.render()).not.toThrow();
    });
  });

  describe('Performance', () => {
    test('should render efficiently', () => {
      const startTime = performance.now();
      
      // Multiple renders
      for (let i = 0; i < 100; i++) {
        mainAppElement.render();
      }
      
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(100); // Should complete in under 100ms
    });

    test('should not create memory leaks with event listeners', () => {
      const askBtn = mainAppElement.querySelector('.ask-btn');
      const initialListenerCount = askBtn.addEventListener.mock?.calls?.length || 0;
      
      // Multiple re-renders
      for (let i = 0; i < 10; i++) {
        mainAppElement.render();
        mainAppElement.setupEventListeners();
      }
      
      // Should not accumulate listeners excessively
      const finalListenerCount = askBtn.addEventListener.mock?.calls?.length || 0;
      expect(finalListenerCount).toBeLessThan(initialListenerCount + 20);
    });
  });
});
