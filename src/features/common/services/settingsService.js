const Store = require('electron-store');

class SettingsService {
  constructor() {
    this.store = new Store({
      defaults: {
        ai: {
          provider: 'openai',
          openai: { apiKey: '', model: 'gpt-4' },
          anthropic: { apiKey: '', model: 'claude-3-sonnet' }
        }
      }
    });
  }

  getSettings() {
    return this.store.store;
  }

  updateSettings(settings) {
    this.store.set(settings);
  }

  getAIProvider() {
    return this.store.get('ai.provider');
  }

  getAPIKey(provider) {
    return this.store.get(`ai.${provider}.apiKey`);
  }
}

module.exports = new SettingsService();
