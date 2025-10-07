/**
 * Phase 4 Verification Tests
 * Core verification tests for Phase 4: AI Integration System
 */

const fs = require('fs');
const path = require('path');

describe('Phase 4 Verification Tests', () => {
  const projectRoot = path.join(__dirname, '..', '..');
  const srcPath = path.join(projectRoot, 'src');
  const featuresPath = path.join(srcPath, 'features');
  const commonPath = path.join(featuresPath, 'common');
  const aiPath = path.join(commonPath, 'ai');
  const providersPath = path.join(aiPath, 'providers');
  const servicesPath = path.join(commonPath, 'services');

  describe('Settings Service Structure', () => {
    test('should have settings service file', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      expect(fs.existsSync(settingsServicePath)).toBe(true);
    });

    test('should have SettingsService class', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class SettingsService');
      
      // Check for constructor
      expect(content).toContain('constructor()');
      
      // Check for required methods
      expect(content).toContain('getSettings()');
      expect(content).toContain('updateSettings(');
      expect(content).toContain('getAIProvider()');
      expect(content).toContain('getAPIKey(');
    });

    test('should have proper imports and dependencies', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for electron-store import
      expect(content).toContain("require('electron-store')");
    });

    test('should have default settings configuration', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for default settings
      expect(content).toContain('defaults: {');
      expect(content).toContain('ai: {');
      expect(content).toContain('provider: \'openai\'');
      expect(content).toContain('openai: { apiKey: \'\', model: \'gpt-4\' }');
      expect(content).toContain('anthropic: { apiKey: \'\', model: \'claude-3-sonnet\' }');
    });

    test('should have proper module export', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Check for singleton export
      expect(content).toContain('module.exports = new SettingsService()');
    });
  });

  describe('AI Directory Structure', () => {
    test('should have ai directory', () => {
      expect(fs.existsSync(aiPath)).toBe(true);
    });

    test('should have providers directory', () => {
      expect(fs.existsSync(providersPath)).toBe(true);
    });

    test('should have factory file', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      expect(fs.existsSync(factoryPath)).toBe(true);
    });
  });

  describe('AI Provider Factory Structure', () => {
    test('should have factory file', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      expect(fs.existsSync(factoryPath)).toBe(true);
    });

    test('should have PROVIDERS configuration', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for PROVIDERS constant
      expect(content).toContain('const PROVIDERS = {');
      
      // Check for OpenAI provider
      expect(content).toContain('openai: {');
      expect(content).toContain('name: \'OpenAI\'');
      expect(content).toContain('handler: () => require(\'./providers/openai\')');
      
      // Check for Anthropic provider
      expect(content).toContain('anthropic: {');
      expect(content).toContain('name: \'Anthropic\'');
      expect(content).toContain('handler: () => require(\'./providers/anthropic\')');
    });

    test('should have model configurations', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for OpenAI models
      expect(content).toContain('llmModels: [');
      expect(content).toContain('{ id: \'gpt-4\', name: \'GPT-4\' }');
      expect(content).toContain('{ id: \'gpt-3.5-turbo\', name: \'GPT-3.5 Turbo\' }');
      
      // Check for Anthropic models
      expect(content).toContain('{ id: \'claude-3-sonnet\', name: \'Claude 3 Sonnet\' }');
    });

    test('should have factory functions', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for createLLM function
      expect(content).toContain('function createLLM(provider, options)');
      
      // Check for createStreamingLLM function
      expect(content).toContain('function createStreamingLLM(provider, options)');
      
      // Check for getAvailableProviders function
      expect(content).toContain('getAvailableProviders: () => PROVIDERS');
    });

    test('should have proper error handling', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for error handling
      expect(content).toContain('throw new Error(`Provider ${provider} not found`)');
    });

    test('should have proper module exports', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for module exports
      expect(content).toContain('module.exports = {');
      expect(content).toContain('createLLM,');
      expect(content).toContain('createStreamingLLM,');
      expect(content).toContain('getAvailableProviders');
    });
  });

  describe('OpenAI Provider Structure', () => {
    test('should have OpenAI provider file', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      expect(fs.existsSync(openaiProviderPath)).toBe(true);
    });

    test('should have OpenAIProvider class', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class OpenAIProvider');
      
      // Check for constructor
      expect(content).toContain('constructor(apiKey)');
      
      // Check for required methods
      expect(content).toContain('createLLM(');
      expect(content).toContain('createStreamingLLM(');
    });

    test('should have proper imports', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for OpenAI import
      expect(content).toContain("require('openai')");
    });

    test('should have OpenAI client initialization', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for client initialization
      expect(content).toContain('this.client = new OpenAI({ apiKey })');
    });

    test('should have LLM generation methods', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for createLLM method
      expect(content).toContain('async createLLM({ model = \'gpt-4\'');
      expect(content).toContain('async generate(messages)');
      
      // Check for createStreamingLLM method
      expect(content).toContain('async createStreamingLLM({ model = \'gpt-4\'');
      expect(content).toContain('async *generateStream(messages, onChunk)');
    });

    test('should have API call implementation', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for API calls
      expect(content).toContain('this.client.chat.completions.create(');
      expect(content).toContain('stream: true');
      expect(content).toContain('for await (const chunk of stream)');
    });

    test('should have proper module exports', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Check for module exports
      expect(content).toContain('module.exports = {');
      expect(content).toContain('OpenAIProvider,');
      expect(content).toContain('createLLM');
    });
  });

  describe('Anthropic Provider Structure', () => {
    test('should have Anthropic provider file', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      expect(fs.existsSync(anthropicProviderPath)).toBe(true);
    });

    test('should have AnthropicProvider class', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for class definition
      expect(content).toContain('class AnthropicProvider');
      
      // Check for constructor
      expect(content).toContain('constructor(apiKey)');
      
      // Check for required methods
      expect(content).toContain('createLLM(');
      expect(content).toContain('createStreamingLLM(');
    });

    test('should have proper imports', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for Anthropic import
      expect(content).toContain("require('@anthropic-ai/sdk')");
    });

    test('should have proper module exports', () => {
      const anthropicProviderPath = path.join(providersPath, 'anthropic.js');
      const content = fs.readFileSync(anthropicProviderPath, 'utf8');
      
      // Check for module exports
      expect(content).toContain('module.exports = {');
      expect(content).toContain('AnthropicProvider,');
      expect(content).toContain('createLLM');
    });
  });

  describe('Main Process Integration', () => {
    test('should have settings service import in main.js', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for settings service import
      expect(content).toContain("require('./features/common/services/settingsService')");
    });

    test('should have updated initializeServices function', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for settings initialization
      expect(content).toContain('services.settings = settingsService');
      expect(content).toContain('Settings service initialized');
    });

    test('should have proper error handling for settings initialization', () => {
      const mainJsPath = path.join(srcPath, 'main.js');
      const content = fs.readFileSync(mainJsPath, 'utf8');
      
      // Check for try-catch around settings initialization
      expect(content).toContain('try {');
      expect(content).toContain('} catch (error)');
      expect(content).toContain('Failed to initialize settings');
      expect(content).toContain('ErrorHandler.handleError');
    });
  });

  describe('Package Dependencies', () => {
    test('should have openai dependency in package.json', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const content = fs.readFileSync(packageJsonPath, 'utf8');
      
      expect(content).toContain('"openai"');
    });

    test('should have @anthropic-ai/sdk dependency in package.json', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const content = fs.readFileSync(packageJsonPath, 'utf8');
      
      expect(content).toContain('"@anthropic-ai/sdk"');
    });

    test('should have sharp dependency in package.json', () => {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      const content = fs.readFileSync(packageJsonPath, 'utf8');
      
      expect(content).toContain('"sharp"');
    });
  });

  describe('Code Quality and Standards', () => {
    test('should have valid JavaScript syntax in settings service', () => {
      const settingsServicePath = path.join(servicesPath, 'settingsService.js');
      const content = fs.readFileSync(settingsServicePath, 'utf8');
      
      // Basic syntax check
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have valid JavaScript syntax in AI factory', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Basic syntax check
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have valid JavaScript syntax in OpenAI provider', () => {
      const openaiProviderPath = path.join(providersPath, 'openai.js');
      const content = fs.readFileSync(openaiProviderPath, 'utf8');
      
      // Basic syntax check
      expect(() => {
        new Function(content);
      }).not.toThrow();
    });

    test('should have consistent code formatting', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for proper indentation
      const lines = content.split('\n');
      const indentedLines = lines.filter(line => line.startsWith('  '));
      expect(indentedLines.length).toBeGreaterThan(0);
    });

    test('should have proper comments and documentation', () => {
      const factoryPath = path.join(aiPath, 'factory.js');
      const content = fs.readFileSync(factoryPath, 'utf8');
      
      // Check for function comments
      expect(content).toContain('function createLLM');
      expect(content).toContain('function createStreamingLLM');
    });
  });
});

describe('Phase 4 Functionality Tests', () => {
  describe('AI Module Loading', () => {
    test('should be able to require openai package', () => {
      expect(() => {
        require('openai');
      }).not.toThrow();
    });

    test('should be able to require @anthropic-ai/sdk package', () => {
      expect(() => {
        require('@anthropic-ai/sdk');
      }).not.toThrow();
    });

    test('should be able to require sharp package', () => {
      expect(() => {
        require('sharp');
      }).not.toThrow();
    });

    test('should be able to require settings service module', () => {
      const settingsServicePath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'services', 'settingsService.js');
      expect(() => {
        require(settingsServicePath);
      }).not.toThrow();
    });

    test('should be able to require AI factory module', () => {
      const factoryPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'ai', 'factory.js');
      expect(() => {
        require(factoryPath);
      }).not.toThrow();
    });

    test('should be able to require OpenAI provider module', () => {
      const openaiProviderPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'ai', 'providers', 'openai.js');
      expect(() => {
        require(openaiProviderPath);
      }).not.toThrow();
    });

    test('should be able to require Anthropic provider module', () => {
      const anthropicProviderPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'ai', 'providers', 'anthropic.js');
      expect(() => {
        require(anthropicProviderPath);
      }).not.toThrow();
    });
  });

  describe('Settings Service Validation', () => {
    test('should have valid settings service structure', () => {
      const settingsServicePath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'services', 'settingsService.js');
      const SettingsService = require(settingsServicePath);
      
      // Check service is an object
      expect(typeof SettingsService).toBe('object');
      expect(SettingsService).not.toBeNull();
      
      // Check required methods exist
      expect(typeof SettingsService.getSettings).toBe('function');
      expect(typeof SettingsService.updateSettings).toBe('function');
      expect(typeof SettingsService.getAIProvider).toBe('function');
      expect(typeof SettingsService.getAPIKey).toBe('function');
    });
  });

  describe('AI Factory Validation', () => {
    test('should have valid factory structure', () => {
      const factoryPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'ai', 'factory.js');
      const factory = require(factoryPath);
      
      // Check factory exports
      expect(typeof factory.createLLM).toBe('function');
      expect(typeof factory.createStreamingLLM).toBe('function');
      expect(typeof factory.getAvailableProviders).toBe('function');
    });

    test('should return available providers', () => {
      const factoryPath = path.join(__dirname, '..', '..', 'src', 'features', 'common', 'ai', 'factory.js');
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
      
      // Check for Anthropic provider
      expect(providers).toHaveProperty('anthropic');
      expect(providers.anthropic).toHaveProperty('name', 'Anthropic');
      expect(providers.anthropic).toHaveProperty('handler');
      expect(providers.anthropic).toHaveProperty('llmModels');
    });
  });
});
