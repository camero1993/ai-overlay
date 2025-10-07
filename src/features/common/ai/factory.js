const PROVIDERS = {
  openai: {
    name: 'OpenAI',
    handler: () => require('./providers/openai'),
    llmModels: [
      { id: 'gpt-4', name: 'GPT-4' },
      { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' }
    ]
  },
  anthropic: {
    name: 'Anthropic',
    handler: () => require('./providers/anthropic'),
    llmModels: [
      { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet' }
    ]
  }
};

function createLLM(provider, options) {
  const providerConfig = PROVIDERS[provider];
  if (!providerConfig) {
    throw new Error(`Provider ${provider} not found`);
  }
  
  const handler = providerConfig.handler();
  return handler.createLLM(options);
}

function createStreamingLLM(provider, options) {
  const providerConfig = PROVIDERS[provider];
  if (!providerConfig) {
    throw new Error(`Provider ${provider} not found`);
  }
  
  const handler = providerConfig.handler();
  return handler.createStreamingLLM(options);
}

module.exports = {
  createLLM,
  createStreamingLLM,
  getAvailableProviders: () => PROVIDERS
};
