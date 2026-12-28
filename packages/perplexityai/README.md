# Perplexity plugin for Corsair

Search the web, read pages, ask research questions with sources, watch topics and pages for changes, and make embeddings and decisions with Perplexity's API.

## Setup

Create a key in [Perplexity's API Console](https://console.perplexity.ai/project/keys). Calls are paid with the project's API credits.

```typescript
import { createCorsair } from 'corsair';
import { perplexityai } from '@corsair-dev/perplexityai';

export const corsair = createCorsair({
  plugins: [perplexityai({ key: process.env.PERPLEXITY_API_KEY })],
});
```

## Usage

```typescript
// Ranked results with page text
const { results } = await corsair.perplexityai.api.search.web({
  query: 'latest TypeScript release',
  max_results: 5,
});

// A researched answer with sources. It can only search and read.
const answer = await corsair.perplexityai.api.agent.ask({
  input: 'What changed in the latest TypeScript release?',
  effort: 'low',
});

// Long research: start it, then ask for the result
const run = await corsair.perplexityai.api.agent.ask({
  input: 'Compare the top five vector databases.',
  effort: 'medium',
  background: true,
});
const later = await corsair.perplexityai.api.agent.get({ id: run.id });
```

`agent.create` takes every tool, a browser, connectors and outside MCP servers included, so it's marked destructive.

`chat.completions` is Perplexity's older Sonar API. Perplexity ended support for it on September 27, 2026 and still answers the calls. Its `presence_penalty` and `frequency_penalty` can't be sent together, and `max_tokens` is at least 16.
