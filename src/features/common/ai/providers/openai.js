const OpenAI = require('openai');

class OpenAIProvider {
  constructor(apiKey) {
    this.client = new OpenAI({ apiKey });
  }

  async createLLM({ model = 'gpt-4', temperature = 0.7, maxTokens = 2048 }) {
    return {
      async generate(messages) {
        const response = await this.client.chat.completions.create({
          model,
          messages,
          temperature,
          max_tokens: maxTokens
        });
        return response.choices[0].message.content;
      }
    };
  }

  async createStreamingLLM({ model = 'gpt-4', temperature = 0.7, maxTokens = 2048 }) {
    return {
      async *generateStream(messages, onChunk) {
        const stream = await this.client.chat.completions.create({
          model,
          messages,
          temperature,
          max_tokens: maxTokens,
          stream: true
        });

        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content;
          if (content) {
            onChunk?.(content);
            yield content;
          }
        }
      }
    };
  }
}

function createLLM(options) {
  return new OpenAIProvider(options.apiKey);
}

module.exports = { OpenAIProvider, createLLM };
