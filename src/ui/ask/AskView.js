/**
 * AskView Component
 * Component for handling question input and displaying AI responses
 */

class AskView extends HTMLElement {
  constructor() {
    super();
    this.question = '';
    this.response = '';
    this.isProcessing = false;
    
    // Bind methods to maintain context
    this.handleQuestionInput = this.handleQuestionInput.bind(this);
    this.submitQuestion = this.submitQuestion.bind(this);
  }

  static get observedAttributes() {
    return ['isActive', 'overlayMode'];
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'isActive') {
      this.isActive = newValue === 'true';
      this.render();
      this.setupEventListeners();
    } else if (name === 'overlayMode') {
      this.overlayMode = newValue === 'true';
      this.render();
      this.setupEventListeners();
    }
  }

  render() {
    const isActive = this.getAttribute('isActive') === 'true';
    const overlayMode = this.getAttribute('overlayMode') === 'true';
    
    if (!isActive) {
      this.innerHTML = `
        <div class="ask-container ask-hidden ${overlayMode ? 'overlay-mode' : ''}">
          <div class="ask-placeholder">
            <p>Click "Ask Question" to start asking questions about what you're seeing on your screen.</p>
          </div>
        </div>
      `;
      return;
    }

    const textareaClass = overlayMode ? 'compact-textarea' : '';
    const responseClass = overlayMode ? 'compact-response' : '';

    this.innerHTML = `
      <div class="ask-container ${overlayMode ? 'overlay-mode' : ''}">
        <div class="question-input">
          <textarea 
            id="questionTextarea"
            class="${textareaClass}"
            placeholder="Ask a question about what you're seeing..."
            rows="${overlayMode ? '2' : '3'}"
            maxlength="500"
          >${this.question}</textarea>
          <div class="input-actions">
            <button 
              id="submitBtn"
              class="submit-btn ${overlayMode ? 'overlay-btn' : ''}"
              ${this.isProcessing || !this.question.trim() ? 'disabled' : ''}
            >
              ${this.isProcessing ? 'Processing...' : 'Ask'}
            </button>
            <div class="char-count">${this.question.length}/500</div>
          </div>
        </div>
        
        <div class="response-area ${overlayMode ? 'overlay-mode' : ''}" id="responseArea">
          <div class="response-content ${responseClass}" id="responseContent">
            ${this.response ? this.escapeHtml(this.response) : ''}
          </div>
          ${this.isProcessing ? '<div class="loading-indicator">AI is thinking...</div>' : ''}
        </div>
      </div>
    `;
  }

  setupEventListeners() {
    const questionTextarea = this.querySelector('#questionTextarea');
    const submitBtn = this.querySelector('#submitBtn');

    if (questionTextarea) {
      questionTextarea.addEventListener('input', this.handleQuestionInput);
      questionTextarea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          this.submitQuestion();
        }
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', this.submitQuestion);
    }
  }

  handleQuestionInput(e) {
    this.question = e.target.value;
    this.updateCharCount();
    this.updateSubmitButton();
  }

  updateCharCount() {
    const charCount = this.querySelector('.char-count');
    if (charCount) {
      charCount.textContent = `${this.question.length}/500`;
    }
  }

  updateSubmitButton() {
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
      submitBtn.disabled = this.isProcessing || !this.question.trim();
    }
  }

  async submitQuestion() {
    if (!this.question.trim() || this.isProcessing) return;
    
    this.isProcessing = true;
    this.response = '';
    this.render();
    this.setupEventListeners();
    
    try {
      // Check if electronAPI is available
      if (!window.electronAPI) {
        throw new Error('Electron API not available');
      }

      const result = await window.electronAPI.askQuestion(this.question);
      
      if (result.success) {
        this.response = result.data;
      } else {
        this.response = `Error: ${result.error}`;
      }
    } catch (error) {
      console.error('Ask question error:', error);
      this.response = `Error: ${error.message}`;
    } finally {
      this.isProcessing = false;
      this.render();
      this.setupEventListeners();
    }
  }

  // Utility method to escape HTML for security
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Getters for external access
  getQuestion() {
    return this.question;
  }

  getResponse() {
    return this.response;
  }

  getIsProcessing() {
    return this.isProcessing;
  }

  // Method to clear the form
  clearForm() {
    this.question = '';
    this.response = '';
    this.isProcessing = false;
    this.render();
    this.setupEventListeners();
  }
}

// Register the custom element
customElements.define('ask-view', AskView);
