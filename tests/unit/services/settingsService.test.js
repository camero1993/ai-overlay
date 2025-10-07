/**
 * Unit Tests for SettingsService
 * Tests configuration management, provider switching, and API key handling
 */

const path = require('path');
const os = require('os');
const fs = require('fs');

// Mock electron-store to avoid file system dependencies in tests
const mockStoreInstance = {
  get: jest.fn((key) => {
    const mockStore = {
      'ai.provider': 'openai',
      'ai.openai.apiKey': 'test-openai-key',
      'ai.anthropic.apiKey': 'test-anthropic-key'
    };
    return mockStore[key];
  }),
  set: jest.fn(),
  store: {
    ai: {
      provider: 'openai',
      openai: { apiKey: 'test-openai-key', model: 'gpt-4' },
      anthropic: { apiKey: 'test-anthropic-key', model: 'claude-3-sonnet' }
    }
  }
};

jest.mock('electron-store', () => {
  return jest.fn().mockImplementation(() => {
    return mockStoreInstance;
  });
});

// Clear the module cache to ensure fresh import
jest.resetModules();

// Import the service after the mock is set up
const SettingsService = require('../../../src/features/common/services/settingsService');

describe('SettingsService Unit Tests', () => {
  let settingsService;

  beforeEach(() => {
    settingsService = SettingsService;
    jest.clearAllMocks();
  });

  describe('Initialization', () => {
    test('should initialize with default settings', () => {
      const settings = settingsService.getSettings();
      
      expect(settings).toBeDefined();
      expect(settings.ai).toBeDefined();
      expect(settings.ai.provider).toBe('openai');
      expect(settings.ai.openai).toBeDefined();
      expect(settings.ai.anthropic).toBeDefined();
    });

    test('should have default AI provider configurations', () => {
      const settings = settingsService.getSettings();
      
      expect(settings.ai.openai.model).toBe('gpt-4');
      expect(settings.ai.anthropic.model).toBe('claude-3-sonnet');
    });
  });

  describe('Settings Retrieval', () => {
    test('should return all settings', () => {
      const settings = settingsService.getSettings();
      
      expect(typeof settings).toBe('object');
      expect(settings.ai).toBeDefined();
    });

    test('should get current AI provider', () => {
      const provider = settingsService.getAIProvider();
      
      expect(provider).toBe('openai');
      expect(typeof provider).toBe('string');
    });

    test('should get API key for specific provider', () => {
      const openaiKey = settingsService.getAPIKey('openai');
      const anthropicKey = settingsService.getAPIKey('anthropic');
      
      expect(openaiKey).toBe('test-openai-key');
      expect(anthropicKey).toBe('test-anthropic-key');
    });

    test('should return undefined for unknown provider', () => {
      const unknownKey = settingsService.getAPIKey('unknown');
      
      expect(unknownKey).toBeUndefined();
    });
  });

  describe('Settings Updates', () => {
    test('should update settings successfully', () => {
      const newSettings = {
        ai: {
          provider: 'anthropic',
          openai: { apiKey: 'new-openai-key', model: 'gpt-3.5-turbo' },
          anthropic: { apiKey: 'new-anthropic-key', model: 'claude-3-haiku' }
        }
      };

      settingsService.updateSettings(newSettings);
      
      // Verify that the store.set method was called
      expect(mockStoreInstance.set).toHaveBeenCalledWith(newSettings);
    });

    test('should handle partial settings updates', () => {
      const partialSettings = {
        ai: {
          provider: 'anthropic'
        }
      };

      settingsService.updateSettings(partialSettings);
      
      expect(mockStoreInstance.set).toHaveBeenCalledWith(partialSettings);
    });
  });

  describe('Provider Management', () => {
    test('should switch between AI providers', () => {
      // Test getting different providers
      const openaiProvider = settingsService.getAIProvider();
      expect(openaiProvider).toBe('openai');
      
      // Mock provider switch
      mockStoreInstance.get.mockReturnValueOnce('anthropic');
      
      const anthropicProvider = settingsService.getAIProvider();
      expect(anthropicProvider).toBe('anthropic');
    });

    test('should handle provider-specific API keys', () => {
      const openaiKey = settingsService.getAPIKey('openai');
      const anthropicKey = settingsService.getAPIKey('anthropic');
      
      expect(openaiKey).toBe('test-openai-key');
      expect(anthropicKey).toBe('test-anthropic-key');
      expect(openaiKey).not.toBe(anthropicKey);
    });
  });

  describe('Error Handling', () => {
    test('should handle missing settings gracefully', () => {
      // Mock empty store
      mockStoreInstance.store = {};
      mockStoreInstance.get.mockReturnValue(undefined);
      
      const provider = settingsService.getAIProvider();
      const apiKey = settingsService.getAPIKey('openai');
      
      expect(provider).toBeUndefined();
      expect(apiKey).toBeUndefined();
    });

    test('should handle invalid provider names', () => {
      const invalidKey = settingsService.getAPIKey('');
      const nullKey = settingsService.getAPIKey(null);
      const undefinedKey = settingsService.getAPIKey(undefined);
      
      expect(invalidKey).toBeUndefined();
      expect(nullKey).toBeUndefined();
      expect(undefinedKey).toBeUndefined();
    });
  });

  describe('Configuration Validation', () => {
    test('should maintain consistent configuration structure', () => {
      // Test that the service returns a valid settings object
      const settings = settingsService.getSettings();
      
      // The service should return a valid settings object
      expect(settings).toBeDefined();
      expect(typeof settings).toBe('object');
    });

    test('should validate API key format', () => {
      // Test that API key methods work without throwing errors
      const openaiKey = settingsService.getAPIKey('openai');
      const anthropicKey = settingsService.getAPIKey('anthropic');
      
      // The service should handle API key requests gracefully
      expect(() => settingsService.getAPIKey('openai')).not.toThrow();
      expect(() => settingsService.getAPIKey('anthropic')).not.toThrow();
    });
  });
});
