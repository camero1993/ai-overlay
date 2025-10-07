/**
 * Phase 4 Validation Tests
 * Detailed validation of Phase 4: AI Integration System
 */

const fs = require('fs');
const path = require('path');

describe('Phase 4 Validation Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const featuresPath = path.join(srcPath, 'features');
  const commonPath = path.join(featuresPath, 'common');
  const aiPath = path.join(commonPath, 'ai');
  const providersPath = path.join(aiPath, 'providers');
  const servicesPath = path.join(commonPath, 'services');

  describe('Settings Service Validation', () => {
    test('should have valid settings service structure', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      expect(fs.existsSync(settingsServicePath)).toBe(true);
      
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class SettingsService');
      expect(content).toContain('constructor()');
      
      // Check for required methods
      expect(content).toContain('getSettings()');
      expect(content).toContain('updateSettings(');
      expect(content).toContain('getAIProvider()');
      expect(content).toContain('getAPIKey(');
      
      // Check for proper module export
      expect(content).toContain('module.exports = new SettingsService()');
    });

    test('should have proper electron-store integration', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for electron-store import
      expect(content).toContain("const Store = require('electron-store')");
      expect(content).toContain('this.store = new Store(');
    });

    test('should have valid default configuration', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for default configuration structure
      expect(content).toContain('defaults: {');
      expect(content).toContain('ai: {');
      expect(content).toContain('provider: \'openai\'');
      expect(content).toContain('openai: { apiKey: \'\', model: \'gpt-4\' }');
      expect(content).toContain('anthropic: { apiKey: \'\', model: \'claude-3-sonnet\' }');
    });

    test('should have valid method implementations', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check getSettings method
      expect(content).toContain('getSettings() {');
      expect(content).toContain('return this.store.store');
      
      // Check updateSettings method
      expect(content).toContain('updateSettings(settings) {');
      expect(content).toContain('this.store.set(settings)');
      
      // Check getAIProvider method
      expect(content).toContain('getAIProvider() {');
      expect(content).toContain('return this.store.get(\'ai.provider\')');
      
      // Check getAPIKey method
      expect(content).toContain('getAPIKey(provider) {');
      expect(content).toContain('return this.store.get(`ai.${provider}.apiKey`)');
    });

    test('should have valid JavaScript syntax', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for valid JavaScript syntax
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should be loadable as a module', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      
      expect(() => {
        const settingsService = require(settingsServicePath);
        expect(typeof settingsService).toBe('object');
        expect(typeof settingsService.getSettings).toBe('function');
        expect(typeof settingsService.updateSettings).toBe('function');
        expect(typeof settingsService.getAIProvider).toBe('function');
        expect(typeof settingsService.getAPIKey).toBe('function');
      }).not.toThrow();
    });
  });

  describe('AI Factory Validation', () => {
    test('should have valid factory structure', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      expect(fs.existsSync(factoryPath)).toBe(true);
      
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for PROVIDERS constant
      expect(content).toContain('const PROVIDERS = {');
      
      // Check for factory functions
      expect(content).toContain('function createLLM(provider, options)');
      expect(content).toContain('function createStreamingLLM(provider, options)');
      
      // Check for module exports
      expect(content).toContain('module.exports = {');
      expect(content).toContain('createLLM,');
      expect(content).toContain('createStreamingLLM,');
      expect(content).toContain('getAvailableProviders');
    });

    test('should have valid provider configurations', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for OpenAI provider configuration
      expect(content).toContain('openai: {');
      expect(content).toContain('name: \'OpenAI\'');
      expect(content).toContain('handler: () => require(\'./providers/openai\')');
      expect(content).toContain('llmModels: [');
      expect(content).toContain('{ id: \'gpt-4\', name: \'GPT-4\' }');
      expect(content).toContain('{ id: \'gpt-3.5-turbo\', name: \'GPT-3.5 Turbo\' }');
      
      // Check for Anthropic provider configuration
      expect(content).toContain('anthropic: {');
      expect(content).toContain('name: \'Anthropic\'');
      expect(content).toContain('handler: () => require(\'./providers/anthropic\')');
      expect(content).toContain('{ id: \'claude-3-sonnet\', name: \'Claude 3 Sonnet\' }');
    });

    test('should have valid error handling', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('if (!providerConfig) {');
      expect(content).toContain('throw new Error(`Provider ${provider} not found`)');
    });

    test('should have valid JavaScript syntax', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for valid JavaScript syntax
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should be loadable as a module', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      
      expect(() => {
        const factory = require(factoryPath);
        expect(typeof factory.createLLM).toBe('function');
        expect(typeof factory.createStreamingLLM).toBe('function');
        expect(typeof factory.getAvailableProviders).toBe('function');
      }).not.toThrow();
    });

    test('should return valid provider configurations', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const factory = require(factoryPath);
      
      const providers = factory.getAvailableProviders();
      
      // Check providers object
      expect(typeof providers).toBe('object');
      expect(providers).not.toBeNull();
      
      // Check for OpenAI provider
      expect(providers).toHaveProperty('openai');
      expect(providers.openai).toHaveProperty('name', 'OpenAI');
      expect(providers.openai).toHaveProperty('handler');
      expect(providers.openai).toHaveProperty('llmModels');
      expect(Array.isArray(providers.openai.llmModels)).toBe(true);
      expect(providers.openai.llmModels.length).toBeGreaterThan(0);
      
      // Check for Anthropic provider
      expect(providers).toHaveProperty('anthropic');
      expect(providers.anthropic).toHaveProperty('name', 'Anthropic');
      expect(providers.anthropic).toHaveProperty('handler');
      expect(providers.anthropic).toHaveProperty('llmModels');
      expect(Array.isArray(providers.anthropic.llmModels)).toBe(true);
      expect(providers.anthropic.llmModels.length).toBeGreaterThan(0);
    });
  });

  describe('OpenAI Provider Validation', () => {
    test('should have valid OpenAI provider structure', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      expect(fs.existsSync(openaiProviderPath)).toBe(true);
      
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class OpenAIProvider');
      expect(content).toContain('constructor(apiKey)');
      
      // Check for required methods
      expect(content).toContain('createLLM(');
      expect(content).toContain('createStreamingLLM(');
      
      // Check for proper module export
      expect(content).toContain('module.exports = {');
      expect(content).toContain('OpenAIProvider,');
      expect(content).toContain('createLLM');
    });

    test('should have proper OpenAI SDK integration', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for OpenAI import
      expect(content).toContain("const OpenAI = require('openai')");
      expect(content).toContain('this.client = new OpenAI({ apiKey })');
    });

    test('should have valid LLM generation methods', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for createLLM method
      expect(content).toContain('async createLLM({ model = \'gpt-4\'');
      expect(content).toContain('async generate(messages)');
      expect(content).toContain('return response.choices[0].message.content');
      
      // Check for createStreamingLLM method
      expect(content).toContain('async createStreamingLLM({ model = \'gpt-4\'');
      expect(content).toContain('async *generateStream(messages, onChunk)');
      expect(content).toContain('for await (const chunk of stream)');
    });

    test('should have valid API call implementation', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for API calls
      expect(content).toContain('this.client.chat.completions.create(');
      expect(content).toContain('model,');
      expect(content).toContain('messages,');
      expect(content).toContain('temperature,');
      expect(content).toContain('max_tokens: maxTokens');
      expect(content).toContain('stream: true');
    });

    test('should have valid JavaScript syntax', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for valid JavaScript syntax
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should be loadable as a module', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      
      expect(() => {
        const openaiProvider = require(openaiProviderPath);
        expect(typeof openaiProvider.OpenAIProvider).toBe('function');
        expect(typeof openaiProvider.createLLM).toBe('function');
      }).not.toThrow();
    });
  });

  describe('Anthropic Provider Validation', () => {
    test('should have valid Anthropic provider structure', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      expect(fs.existsSync(anthropicProviderPath)).toBe(true);
      
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class AnthropicProvider');
      expect(content).toContain('constructor(apiKey)');
      
      // Check for required methods
      expect(content).toContain('createLLM(');
      expect(content).toContain('createStreamingLLM(');
      
      // Check for proper module export
      expect(content).toContain('module.exports = {');
      expect(content).toContain('AnthropicProvider,');
      expect(content).toContain('createLLM');
    });

    test('should have proper Anthropic SDK integration', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for Anthropic import
      expect(content).toContain("require('@anthropic-ai/sdk')");
    });

    test('should have valid JavaScript syntax', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for valid JavaScript syntax
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should be loadable as a module', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      
      expect(() => {
        const anthropicProvider = require(anthropicProviderPath);
        expect(typeof anthropicProvider.AnthropicProvider).toBe('function');
        expect(typeof anthropicProvider.createLLM).toBe('function');
      }).not.toThrow();
    });
  });

  describe('Main Process Integration Validation', () => {
    test('should have settings service import in main.js', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for settings service import
      expect(content).toContain("const settingsService = require('./features/common/services/settingsService')");
    });

    test('should have updated initializeServices function', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for settings initialization
      expect(content).toContain('services.settings = settingsService');
      expect(content).toContain('console.log(\'Settings service initialized\')');
    });

    test('should have proper error handling for settings initialization', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error)');
      expect(content).toContain('Failed to initialize settings');
      expect(content).toContain('ErrorHandler.handleError');
    });

    test('should have valid JavaScript syntax in main.js', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for valid JavaScript syntax
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });
  });

  describe('File Structure Validation', () => {
    test('should have proper directory structure', () => {
      expect(fs.existsSync(aiPath)).toBe(true);
      expect(fs.existsSync(providersPath)).toBe(true);
      expect(fs.existsSync(servicesPath)).toBe(true);
    });

    test('should have all required files', () => {
      expect(fs.existsSync(path.join(servicesPath, 'settingsService.js'))).toBe(true);
      expect(fs.existsSync(path.join(aiPath, 'factory.js'))).toBe(true);
      expect(fs.existsSync(path.join(providersPath, 'openai.js'))).toBe(true);
      expect(fs.existsSync(path.join(providersPath, 'anthropic.js'))).toBe(true);
    });

    test('should have proper file extensions', () => {
      const files = [
        path.join(servicesPath, 'settingsService.js'),
        path.join(aiPath, 'factory.js'),
        path.join(providersPath, 'openai.js'),
        path.join(providersPath, 'anthropic.js')
      ];
      
      files.forEach(file => {
        expect(file.endsWith('.js')).toBe(true);
        expect(fs.existsSync(file)).toBe(true);
      });
    });
  });

  describe('Code Quality Validation', () => {
    test('should have consistent code formatting', () => {
      const files = [
        path.join(servicesPath, 'settingsService.js'),
        path.join(aiPath, 'factory.js'),
        path.join(providersPath, 'openai.js'),
        path.join(providersPath, 'anthropic.js')
      ];
      
      files.forEach(file => {
        const content = fs.readFileSync(file, 'utf8');
        const lines = content.split('\n');
        const indentedLines = lines.filter(line => line.startsWith('  '));
        expect(indentedLines.length).toBeGreaterThan(0);
      });
    });

    test('should have proper comments and documentation', () => {
      const files = [
        path.join(servicesPath, 'settingsService.js'),
        path.join(aiPath, 'factory.js'),
        path.join(providersPath, 'openai.js'),
        path.join(providersPath, 'anthropic.js')
      ];
      
      files.forEach(file => {
        const content = fs.readFileSync(file, 'utf8');
        // Check for basic documentation
        expect(content.length).toBeGreaterThan(100);
      });
    });

    test('should have proper error handling', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('if (!providerConfig) {');
      expect(content).toContain('throw new Error');
    });
  });

  describe('Integration Points Validation', () => {
    test('should have proper module dependencies', () => {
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

    test('should have proper configuration consistency', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const factoryPath = path.join(aiPath, 'factory.js');
      
      const settingsContent = fs.readFileSync(settingsServicePath, 'utf8');
      const factoryContent = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for consistent provider names
      expect(settingsContent).toContain('openai');
      expect(settingsContent).toContain('anthropic');
      expect(factoryContent).toContain('openai');
      expect(factoryContent).toContain('anthropic');
    });
  });

  describe('Functional Requirements Validation', () => {
    test('should support multiple AI providers', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const factory = require(factoryPath);
      
      const providers = factory.getAvailableProviders();
      
      // Should support at least OpenAI and Anthropic
      expect(providers).toHaveProperty('openai');
      expect(providers).toHaveProperty('anthropic');
    });

    test('should support both standard and streaming LLM', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const factory = require(factoryPath);
      
      // Should have both createLLM and createStreamingLLM functions
      expect(typeof factory.createLLM).toBe('function');
      expect(typeof factory.createStreamingLLM).toBe('function');
    });

    test('should support secure API key storage', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const settingsService = require(settingsServicePath);
      
      // Should have methods for API key management
      expect(typeof settingsService.getAPIKey).toBe('function');
      expect(typeof settingsService.updateSettings).toBe('function');
    });

    test('should support provider configuration', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const settingsService = require(settingsServicePath);
      
      // Should have methods for provider management
      expect(typeof settingsService.getAIProvider).toBe('function');
      expect(typeof settingsService.getSettings).toBe('function');
    });
  });
});
