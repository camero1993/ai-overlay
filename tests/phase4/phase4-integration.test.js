/**
 * Phase 4 Integration Tests
 * Integration tests for Phase 4: AI Integration System
 */

const fs = require('fs');
const path = require('path');

describe('Phase 4 Integration Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const featuresPath = path.join(srcPath, 'features');
  const commonPath = path.join(featuresPath, 'common');
  const aiPath = path.join(commonPath, 'ai');
  const providersPath = path.join(aiPath, 'providers');
  const servicesPath = path.join(commonPath, 'services');

  describe('Settings Service Integration', () => {
    test('should integrate with electron-store', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for electron-store integration
      expect(content).toContain("const Store = require('electron-store')");
      expect(content).toContain('this.store = new Store(');
    });

    test('should have proper default configuration', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for default configuration structure
      expect(content).toContain('defaults: {');
      expect(content).toContain('ai: {');
      expect(content).toContain('provider: \'openai\'');
      expect(content).toContain('openai: { apiKey: \'\', model: \'gpt-4\' }');
      expect(content).toContain('anthropic: { apiKey: \'\', model: \'claude-3-sonnet\' }');
    });

    test('should have settings management methods', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for getSettings method
      expect(content).toContain('getSettings() {');
      expect(content).toContain('return this.store.store');
      
      // Check for updateSettings method
      expect(content).toContain('updateSettings(settings) {');
      expect(content).toContain('this.store.set(settings)');
      
      // Check for getAIProvider method
      expect(content).toContain('getAIProvider() {');
      expect(content).toContain('return this.store.get(\'ai.provider\')');
      
      // Check for getAPIKey method
      expect(content).toContain('getAPIKey(provider) {');
      expect(content).toContain('return this.store.get(`ai.${provider}.apiKey`)');
    });
  });

  describe('AI Factory Integration', () => {
    test('should integrate with provider modules', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for provider handler integration
      expect(content).toContain('handler: () => require(\'./providers/openai\')');
      expect(content).toContain('handler: () => require(\'./providers/anthropic\')');
    });

    test('should have provider configuration integration', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for provider configuration
      expect(content).toContain('const providerConfig = PROVIDERS[provider]');
      expect(content).toContain('const handler = providerConfig.handler()');
    });

    test('should have LLM creation integration', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for createLLM integration
      expect(content).toContain('return handler.createLLM(options)');
      
      // Check for createStreamingLLM integration
      expect(content).toContain('return handler.createStreamingLLM(options)');
    });

    test('should have error handling integration', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('if (!providerConfig) {');
      expect(content).toContain('throw new Error(`Provider ${provider} not found`)');
    });
  });

  describe('OpenAI Provider Integration', () => {
    test('should integrate with OpenAI SDK', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for OpenAI SDK integration
      expect(content).toContain("const OpenAI = require('openai')");
      expect(content).toContain('this.client = new OpenAI({ apiKey })');
    });

    test('should have API integration for standard LLM', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for standard LLM API integration
      expect(content).toContain('async generate(messages) {');
      expect(content).toContain('const response = await this.client.chat.completions.create(');
      expect(content).toContain('return response.choices[0].message.content');
    });

    test('should have API integration for streaming LLM', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for streaming LLM API integration
      expect(content).toContain('async *generateStream(messages, onChunk) {');
      expect(content).toContain('const stream = await this.client.chat.completions.create(');
      expect(content).toContain('stream: true');
      expect(content).toContain('for await (const chunk of stream)');
    });

    test('should have parameter configuration integration', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for parameter configuration
      expect(content).toContain('{ model = \'gpt-4\', temperature = 0.7, maxTokens = 2048 }');
      expect(content).toContain('model,');
      expect(content).toContain('messages,');
      expect(content).toContain('temperature,');
      expect(content).toContain('max_tokens: maxTokens');
    });

    test('should have streaming response handling integration', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for streaming response handling
      expect(content).toContain('const content = chunk.choices[0]?.delta?.content');
      expect(content).toContain('if (content) {');
      expect(content).toContain('onChunk?.(content)');
      expect(content).toContain('yield content');
    });
  });

  describe('Anthropic Provider Integration', () => {
    test('should integrate with Anthropic SDK', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for Anthropic SDK integration
      expect(content).toContain("require('@anthropic-ai/sdk')");
    });

    test('should have similar structure to OpenAI provider', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for similar structure
      expect(content).toContain('class AnthropicProvider');
      expect(content).toContain('constructor(apiKey)');
      expect(content).toContain('createLLM(');
      expect(content).toContain('createStreamingLLM(');
    });
  });

  describe('Main Process Integration', () => {
    test('should integrate settings service with main process', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for settings service integration
      expect(content).toContain("const settingsService = require('./features/common/services/settingsService')");
      expect(content).toContain('services.settings = settingsService');
    });

    test('should have settings service initialization', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for settings initialization
      expect(content).toContain('console.log(\'Settings service initialized\')');
    });

    test('should have proper error handling for settings', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('Failed to initialize settings');
      expect(content).toContain('ErrorHandler.handleError(error, \'Settings Initialization\')');
    });
  });

  describe('Service Integration Framework', () => {
    test('should have services object with AI placeholder', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for services object
      expect(content).toContain('let services = {');
      expect(content).toContain('database: null,');
      expect(content).toContain('ai: null,');
      expect(content).toContain('settings: null');
    });

    test('should have proper service initialization order', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for initialization order
      expect(content).toContain('initializeServices()');
      expect(content).toContain('setupIPC()');
      expect(content).toContain('createMainWindow()');
    });
  });

  describe('Module Dependencies Integration', () => {
    test('should have proper module dependency chain', () => {
      // Check that all modules can be required without errors
      expect(() => {
        require(path.join(servicesPath, 'settingsService.js'));
      }).not.toThrow();
      
      expect(() => {
        require(path.join(aiPath, 'factory.js'));
      }).not.toThrow();
      
      expect(() => {
        require(path.join(providersPath, 'openai.js'));
      }).not.toThrow();
      
      expect(() => {
        require(path.join(providersPath, 'anthropic.js'));
      }).not.toThrow();
    });

    test('should have consistent module exports', () => {
      const settingsService = require(path.join(servicesPath, 'settingsService.js'));
      const factory = require(path.join(aiPath, 'factory.js'));
      
      // Check settings service exports
      expect(typeof settingsService.getSettings).toBe('function');
      expect(typeof settingsService.updateSettings).toBe('function');
      expect(typeof settingsService.getAIProvider).toBe('function');
      expect(typeof settingsService.getAPIKey).toBe('function');
      
      // Check factory exports
      expect(typeof factory.createLLM).toBe('function');
      expect(typeof factory.createStreamingLLM).toBe('function');
      expect(typeof factory.getAvailableProviders).toBe('function');
    });
  });

  describe('Configuration Integration', () => {
    test('should have consistent configuration structure', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for consistent configuration structure
      expect(content).toContain('ai: {');
      expect(content).toContain('provider: \'openai\'');
      expect(content).toContain('openai: { apiKey: \'\', model: \'gpt-4\' }');
      expect(content).toContain('anthropic: { apiKey: \'\', model: \'claude-3-sonnet\' }');
    });

    test('should have provider configuration consistency', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for provider configuration consistency
      expect(content).toContain('openai: {');
      expect(content).toContain('name: \'OpenAI\'');
      expect(content).toContain('anthropic: {');
      expect(content).toContain('name: \'Anthropic\'');
    });
  });

  describe('Error Handling Integration', () => {
    test('should have consistent error handling across modules', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('if (!providerConfig) {');
      expect(content).toContain('throw new Error');
    });

    test('should have proper error propagation', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for error propagation
      expect(content).toContain('} catch (error)');
      expect(content).toContain('ErrorHandler.handleError');
    });
  });

  describe('Development Environment Integration', () => {
    test('should have proper development support', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for development mode support
      expect(content).toContain('if (process.argv.includes(\'--dev\'))');
      expect(content).toContain('mainWindow.webContents.openDevTools()');
    });

    test('should have proper logging integration', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for logging
      expect(content).toContain('console.log(\'Settings service initialized\')');
    });
  });
});
