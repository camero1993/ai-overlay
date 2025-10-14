const Store = require('electron-store');

class SettingsService {
  constructor() {
    this.store = new Store({
      defaults: {
        ai: {
          provider: 'openai',
          openai: { 
            apiKey: process.env.OPENAI_API_KEY || '', 
            model: process.env.OPENAI_MODEL || 'gpt-4' 
          }
        }
      }
    });
    
    // Force update API keys from environment variables if they exist and are not already set
    if (process.env.OPENAI_API_KEY && !this.store.get('ai.openai.apiKey')) {
      this.store.set('ai.openai.apiKey', process.env.OPENAI_API_KEY);
      console.log('Updated OpenAI API key from environment');
    }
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
    if (provider !== 'openai') {
      throw new Error(`Unsupported provider: ${provider}. Only OpenAI is supported.`);
    }
    return this.store.get(`ai.${provider}.apiKey`);
  }
}

module.exports = new SettingsService();
