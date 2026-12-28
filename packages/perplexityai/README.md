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

People can also sign in with Perplexity through Corsair Hub: `perplexityai({ authType: 'managed' })`.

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

// Deep research takes minutes: start it, then read the report when it's done
const { id } = await corsair.perplexityai.api.agent.research({
  input: 'Compare the five most used vector databases.',
});
const report = await corsair.perplexityai.api.agent.getAnswer({ id });
// report.status: 'in_progress', then 'completed' with report.answer and report.sources
```

`agent.create` takes every tool, a browser, connectors and outside MCP servers included, so it's marked destructive. It runs in the background too, unless you pass `background: false` or `store: false`.

`chat.completions` is Perplexity's older Sonar API. Perplexity ended support for it on September 27, 2026 and still answers the calls. Its `presence_penalty` and `frequency_penalty` can't be sent together, and `max_tokens` is at least 16.
