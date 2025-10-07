/**
 * MainApp Component
 * Main application component that manages the overall UI state and view switching
 */

class MainApp extends HTMLElement {
  constructor() {
    super();
    this.currentView = 'ask';
    this.isAsking = false;
    this.isOverlayMode = true; // Phase 7: Default to overlay mode
    
    // Bind methods to maintain context
    this.toggleAsk = this.toggleAsk.bind(this);
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  render() {
    const overlayClass = this.isOverlayMode ? 'overlay-mode' : '';
    
    this.innerHTML = `
      <div class="app-container ${overlayClass}">
        <header class="app-header">
          <h1 class="app-title">Digital Mind Extension</h1>
          ${!this.isOverlayMode ? '<p class="app-subtitle">AI-Powered Real-Time Assistance</p>' : ''}
          <button class="ask-btn" id="askToggleBtn">
            ${this.isAsking ? 'Hide Ask' : 'Ask Question'}
          </button>
        </header>
        
        <main class="app-main">
          <ask-view isActive="${this.isAsking}" overlayMode="${this.isOverlayMode}"></ask-view>
        </main>
      </div>
    `;
  }

  setupEventListeners() {
    const askToggleBtn = this.querySelector('#askToggleBtn');
    if (askToggleBtn) {
      askToggleBtn.addEventListener('click', this.toggleAsk);
    }
  }

  async toggleAsk() {
    this.isAsking = !this.isAsking;
    this.render();
    this.setupEventListeners();
  }

  // Getters for external access
  getCurrentView() {
    return this.currentView;
  }

  getIsAsking() {
    return this.isAsking;
  }
}

// Register the custom element
customElements.define('main-app', MainApp);
