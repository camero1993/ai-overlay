const Anthropic = require('@anthropic-ai/sdk');

class AnthropicProvider {
  constructor(apiKey) {
    this.client = new Anthropic({ apiKey });
  }

  async createLLM({ model = 'claude-3-sonnet-20240229', temperature = 0.7, maxTokens = 2048 }) {
    return {
      async generate(messages) {
        const response = await this.client.messages.create({
          model,
          max_tokens: maxTokens,
          temperature,
          messages: messages
        });
        return response.content[0].text;
      }
    };
  }

  async createStreamingLLM({ model = 'claude-3-sonnet-20240229', temperature = 0.7, maxTokens = 2048 }) {
    return {
      async *generateStream(messages, onChunk) {
        const stream = await this.client.messages.create({
          model,
          max_tokens: maxTokens,
          temperature,
          messages: messages,
          stream: true
        });

        for await (const chunk of stream) {
          if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
            const content = chunk.delta.text;
            if (content) {
              onChunk?.(content);
              yield content;
            }
          }
        }
      }
    };
  }
}

function createLLM(options) {
  return new AnthropicProvider(options.apiKey);
}

module.exports = { AnthropicProvider, createLLM };
