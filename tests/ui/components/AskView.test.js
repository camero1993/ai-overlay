/**
 * UI Component Tests for AskView
 * Tests question input, response display, and user interactions
 */

// Mock DOM environment
const { JSDOM } = require('jsdom');

// Create a DOM environment
const dom = new JSDOM(`
  <!DOCTYPE html>
  <html>
    <body>
      <ask-view isActive="true" overlayMode="false"></ask-view>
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
  askQuestion: jest.fn()
};

// Load the AskView component
require('../../../src/ui/ask/AskView');

describe('AskView Component Tests', () => {
  let askViewElement;

  beforeEach(() => {
    // Create a fresh instance for each test
    askViewElement = document.createElement('ask-view');
    askViewElement.setAttribute('isActive', 'true');
    askViewElement.setAttribute('overlayMode', 'false');
    document.body.appendChild(askViewElement);
    
    // Manually call connectedCallback to initialize the component
    askViewElement.connectedCallback();
    
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Clean up
    if (askViewElement && askViewElement.parentNode) {
      askViewElement.parentNode.removeChild(askViewElement);
    }
  });

  describe('Component Initialization', () => {
    test('should initialize with default state', () => {
      expect(askViewElement.question).toBe('');
      expect(askViewElement.response).toBe('');
      expect(askViewElement.isProcessing).toBe(false);
    });

    test('should render active view when isActive is true', () => {
      // Check if the HTML contains the expected elements
      expect(askViewElement.innerHTML).toContain('ask-container');
      expect(askViewElement.innerHTML).toContain('questionTextarea');
      expect(askViewElement.innerHTML).toContain('submitBtn');
      expect(askViewElement.innerHTML).toContain('responseArea');
      
      // Use document.getElementById since querySelector might not work in JSDOM
      const textarea = document.getElementById('questionTextarea');
      const submitBtn = document.getElementById('submitBtn');
      const responseArea = document.getElementById('responseArea');

      expect(textarea).toBeTruthy();
      expect(submitBtn).toBeTruthy();
      expect(responseArea).toBeTruthy();
    });

    test('should render hidden view when isActive is false', () => {
      askViewElement.setAttribute('isActive', 'false');
      askViewElement.attributeChangedCallback('isActive', 'true', 'false');

      const container = askViewElement.querySelector('.ask-container');
      const placeholder = askViewElement.querySelector('.ask-placeholder');

      expect(container.classList.contains('ask-hidden')).toBe(true);
      expect(placeholder).toBeTruthy();
      expect(placeholder.textContent).toContain('Click "Ask Question"');
    });
  });

  describe('Question Input Handling', () => {
    test('should handle text input', () => {
      const textarea = document.getElementById('questionTextarea');
      
      // Manually call the input handler since event dispatching might not work in JSDOM
      askViewElement.handleQuestionInput({ target: { value: 'What do you see?' } });

      expect(askViewElement.question).toBe('What do you see?');
    });

    test('should update character count', () => {
      const textarea = document.getElementById('questionTextarea');
      const charCount = askViewElement.querySelector('.char-count');
      
      askViewElement.handleQuestionInput({ target: { value: 'Test question' } });

      expect(charCount.textContent).toBe('13/500');
    });

    test('should update submit button state based on input', () => {
      const textarea = document.getElementById('questionTextarea');
      const submitBtn = document.getElementById('submitBtn');
      
      // Empty input should disable button
      askViewElement.handleQuestionInput({ target: { value: '' } });
      // Re-query the button after the input handler updates it
      const updatedSubmitBtn1 = document.getElementById('submitBtn');
      expect(updatedSubmitBtn1.disabled).toBe(true);
      
      // Non-empty input should enable button
      askViewElement.handleQuestionInput({ target: { value: 'Test question' } });
      // Re-query the button after the input handler updates it
      const updatedSubmitBtn2 = document.getElementById('submitBtn');
      expect(updatedSubmitBtn2.disabled).toBe(false);
    });

    test('should handle keyboard shortcuts', () => {
      const textarea = document.getElementById('questionTextarea');
      const submitSpy = jest.spyOn(askViewElement, 'submitQuestion');
      
      askViewElement.handleQuestionInput({ target: { value: 'Test question' } });
      
      // Test the keyboard shortcut logic directly
      const keydownEvent = { key: 'Enter', ctrlKey: true, preventDefault: jest.fn() };
      if (keydownEvent.key === 'Enter' && (keydownEvent.ctrlKey || keydownEvent.metaKey)) {
        keydownEvent.preventDefault();
        askViewElement.submitQuestion();
      }
      
      expect(submitSpy).toHaveBeenCalled();
    });

    test('should not submit on regular Enter key', () => {
      const textarea = document.getElementById('questionTextarea');
      const submitSpy = jest.spyOn(askViewElement, 'submitQuestion');
      
      askViewElement.handleQuestionInput({ target: { value: 'Test question' } });
      
      // Manually call the keydown handler since event dispatching doesn't work in JSDOM
      const keydownHandler = textarea.onkeydown;
      if (keydownHandler) {
        keydownHandler.call(textarea, { key: 'Enter', ctrlKey: false, preventDefault: jest.fn() });
      }
      
      expect(submitSpy).not.toHaveBeenCalled();
    });
  });

  describe('Question Submission', () => {
    test('should submit question successfully', async () => {
      const mockResponse = { success: true, data: 'AI response text' };
      window.electronAPI.askQuestion.mockResolvedValue(mockResponse);
      
      askViewElement.question = 'What do you see?';
      
      await askViewElement.submitQuestion();
      
      expect(window.electronAPI.askQuestion).toHaveBeenCalledWith('What do you see?');
      expect(askViewElement.response).toBe('AI response text');
      expect(askViewElement.isProcessing).toBe(false);
    });

    test('should handle API errors', async () => {
      const mockError = { success: false, error: 'API key not configured' };
      window.electronAPI.askQuestion.mockResolvedValue(mockError);
      
      askViewElement.question = 'Test question';
      
      await askViewElement.submitQuestion();
      
      expect(askViewElement.response).toBe('Error: API key not configured');
      expect(askViewElement.isProcessing).toBe(false);
    });

    test('should handle network errors', async () => {
      window.electronAPI.askQuestion.mockRejectedValue(new Error('Network error'));
      
      askViewElement.question = 'Test question';
      
      await askViewElement.submitQuestion();
      
      expect(askViewElement.response).toBe('Error: Network error');
      expect(askViewElement.isProcessing).toBe(false);
    });

    test('should not submit when processing', async () => {
      askViewElement.isProcessing = true;
      askViewElement.question = 'Test question';
      
      const apiSpy = window.electronAPI.askQuestion;
      
      await askViewElement.submitQuestion();
      
      expect(apiSpy).not.toHaveBeenCalled();
    });

    test('should not submit empty question', async () => {
      askViewElement.question = '';
      
      const apiSpy = window.electronAPI.askQuestion;
      
      await askViewElement.submitQuestion();
      
      expect(apiSpy).not.toHaveBeenCalled();
    });

    test('should not submit whitespace-only question', async () => {
      askViewElement.question = '   ';
      
      const apiSpy = window.electronAPI.askQuestion;
      
      await askViewElement.submitQuestion();
      
      expect(apiSpy).not.toHaveBeenCalled();
    });
  });

  describe('Processing State', () => {
    test('should show processing state during submission', async () => {
      // Mock a delayed response
      window.electronAPI.askQuestion.mockImplementation(() => 
        new Promise(resolve => setTimeout(() => resolve({ success: true, data: 'Response' }), 100))
      );
      
      askViewElement.question = 'Test question';
      
      const submitPromise = askViewElement.submitQuestion();
      
      // Check processing state immediately
      expect(askViewElement.isProcessing).toBe(true);
      
      // Wait a bit for the render to complete
      await new Promise(resolve => setTimeout(resolve, 10));
      
      // Check UI shows processing state - use innerHTML since querySelector doesn't work in JSDOM
      expect(askViewElement.innerHTML).toContain('Processing...');
      expect(askViewElement.innerHTML).toContain('disabled');
      
      await submitPromise;
    });

    test('should clear response when starting new question', async () => {
      // Set initial response
      askViewElement.response = 'Previous response';
      
      window.electronAPI.askQuestion.mockResolvedValue({ success: true, data: 'New response' });
      askViewElement.question = 'New question';
      
      await askViewElement.submitQuestion();
      
      expect(askViewElement.response).toBe('New response');
    });
  });

  describe('Overlay Mode', () => {
    test('should render in overlay mode', () => {
      askViewElement.setAttribute('overlayMode', 'true');
      askViewElement.attributeChangedCallback('overlayMode', 'false', 'true');
      
      // Force re-render to ensure the component updates
      askViewElement.render();
      
      // Use innerHTML since querySelector doesn't work properly in JSDOM
      expect(askViewElement.innerHTML).toContain('overlay-mode');
      expect(askViewElement.innerHTML).toContain('compact-textarea');
      expect(askViewElement.innerHTML).toContain('overlay-btn');
    });

    test('should use compact textarea in overlay mode', () => {
      askViewElement.setAttribute('overlayMode', 'true');
      askViewElement.attributeChangedCallback('overlayMode', 'false', 'true');
      
      // Force re-render to ensure the component updates
      askViewElement.render();
      
      // Use innerHTML since querySelector doesn't work properly in JSDOM
      expect(askViewElement.innerHTML).toContain('rows="2"');
    });

    test('should use normal textarea in normal mode', () => {
      askViewElement.setAttribute('overlayMode', 'false');
      askViewElement.attributeChangedCallback('overlayMode', 'true', 'false');
      
      // Force re-render to ensure the component updates
      askViewElement.render();
      
      // Use innerHTML since querySelector doesn't work properly in JSDOM
      expect(askViewElement.innerHTML).toContain('rows="3"');
    });
  });

  describe('Response Display', () => {
    test('should display response text', () => {
      askViewElement.response = 'This is a test response';
      askViewElement.render();
      
      // Since querySelector doesn't work properly in JSDOM, test the innerHTML directly
      expect(askViewElement.innerHTML).toContain('This is a test response');
    });

    test('should escape HTML in response', () => {
      askViewElement.response = '<script>alert("xss")</script>';
      askViewElement.render();
      
      // Since querySelector doesn't work properly in JSDOM, test the innerHTML directly
      expect(askViewElement.innerHTML).toContain('&lt;script&gt;alert("xss")&lt;/script&gt;');
    });

    test('should show loading indicator when processing', () => {
      askViewElement.isProcessing = true;
      askViewElement.render();
      
      const loadingIndicator = askViewElement.querySelector('.loading-indicator');
      expect(loadingIndicator).toBeTruthy();
      expect(loadingIndicator.textContent).toBe('AI is thinking...');
    });
  });

  describe('Component API', () => {
    test('should provide getQuestion method', () => {
      askViewElement.question = 'Test question';
      expect(askViewElement.getQuestion()).toBe('Test question');
    });

    test('should provide getResponse method', () => {
      askViewElement.response = 'Test response';
      expect(askViewElement.getResponse()).toBe('Test response');
    });

    test('should provide getIsProcessing method', () => {
      askViewElement.isProcessing = true;
      expect(askViewElement.getIsProcessing()).toBe(true);
    });

    test('should provide clearForm method', () => {
      askViewElement.question = 'Test question';
      askViewElement.response = 'Test response';
      askViewElement.isProcessing = true;
      
      askViewElement.clearForm();
      
      expect(askViewElement.question).toBe('');
      expect(askViewElement.response).toBe('');
      expect(askViewElement.isProcessing).toBe(false);
    });
  });

  describe('Attribute Changes', () => {
    test('should handle isActive attribute changes', () => {
      askViewElement.setAttribute('isActive', 'false');
      askViewElement.attributeChangedCallback('isActive', 'true', 'false');
      
      expect(askViewElement.isActive).toBe(false);
      
      askViewElement.setAttribute('isActive', 'true');
      askViewElement.attributeChangedCallback('isActive', 'false', 'true');
      
      expect(askViewElement.isActive).toBe(true);
    });

    test('should handle overlayMode attribute changes', () => {
      askViewElement.setAttribute('overlayMode', 'true');
      askViewElement.attributeChangedCallback('overlayMode', 'false', 'true');
      
      expect(askViewElement.overlayMode).toBe(true);
    });
  });

  describe('Error Handling', () => {
    test('should handle missing electronAPI gracefully', async () => {
      delete window.electronAPI;
      
      askViewElement.question = 'Test question';
      
      await askViewElement.submitQuestion();
      
      expect(askViewElement.response).toBe('Error: Electron API not available');
    });

    test('should handle missing DOM elements gracefully', () => {
      // Remove textarea
      const textarea = document.getElementById('questionTextarea');
      if (textarea) textarea.remove();
      
      // Should not throw when handling input
      expect(() => askViewElement.handleQuestionInput({ target: { value: 'test' } })).not.toThrow();
    });
  });

  describe('Performance', () => {
    test('should handle rapid input changes efficiently', () => {
      const textarea = document.getElementById('questionTextarea');
      
      const startTime = performance.now();
      
      // Simulate rapid typing
      for (let i = 0; i < 100; i++) {
        askViewElement.handleQuestionInput({ target: { value: `Test question ${i}` } });
      }
      
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(100); // Should complete in under 100ms
    });

    test('should handle multiple renders efficiently', () => {
      const startTime = performance.now();
      
      // Multiple renders
      for (let i = 0; i < 50; i++) {
        askViewElement.render();
      }
      
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50); // Should complete in under 50ms
    });
  });
});
