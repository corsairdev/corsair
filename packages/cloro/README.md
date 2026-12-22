# @corsair-dev/cloro

Cloro plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/cloro
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `monitor.bingAiMode` | `cloro.api.monitor.bingAiMode` | `read` | Ask Bing AI Mode a prompt in a given country and get the structured answer, sources, places, and ads. Often takes 10-60 seconds; tasks.create runs it in the background |
| `monitor.bingSearch` | `cloro.api.monitor.bingSearch` | `read` | Run a Bing search (1-10 pages) and get organic results, ads, local results, and the AI Overview |
| `monitor.chatgpt` | `cloro.api.monitor.chatgpt` | `read` | Ask ChatGPT a prompt as a user in a given country and get the structured answer, sources, and shopping cards. Often takes 10-60 seconds; tasks.create runs it in the background |
| `monitor.gemini` | `cloro.api.monitor.gemini` | `read` | Ask Google Gemini a prompt in a given country and get the structured answer and sources. Often takes 10-60 seconds; tasks.create runs it in the background |
| `monitor.googleAiMode` | `cloro.api.monitor.googleAiMode` | `read` | Ask Google AI Mode a prompt and get the structured answer, sources, places, and products. Often takes 10-60 seconds; tasks.create runs it in the background |
| `monitor.googleNews` | `cloro.api.monitor.googleNews` | `read` | Run a Google News search (1-10 pages) and get articles |
| `monitor.googleProduct` | `cloro.api.monitor.googleProduct` | `read` | Get the merchant offers, specifications, reviews and images of a product from a Google Search or AI Mode answer, within 5 minutes of it |
| `monitor.googleSearch` | `cloro.api.monitor.googleSearch` | `read` | Run a Google search (1-10 pages) and get organic results, ads, People Also Ask, and the AI Overview |
| `monitor.metaAi` | `cloro.api.monitor.metaAi` | `read` | Ask Meta AI a prompt in a given country and get the structured answer, sources, search queries, and places. Often takes 10-60 seconds; tasks.create runs it in the background |
| `tasks.clearQueue` | `cloro.api.tasks.clearQueue` | `destructive` | Remove every queued task of the cloro account; running and finished tasks stay |
| `tasks.create` | `cloro.api.tasks.create` | `write` | Run one monitor call in the background, at the same price, for answers too slow to wait on; read it with tasks.get |
| `tasks.createBatch` | `cloro.api.tasks.createBatch` | `write` | Queue up to 500 monitor calls at once; each is accepted or refused on its own |
| `tasks.get` | `cloro.api.tasks.get` | `read` | Get where a queued task stands and, once finished, its answer (kept about 24 hours) |
| `tasks.queueStatus` | `cloro.api.tasks.queueStatus` | `read` | Count queued and running tasks and the concurrency in use |
| `utility.countries` | `cloro.api.utility.countries` | `read` | List the country codes a monitor engine supports |
| `utility.credits` | `cloro.api.utility.credits` | `read` | Get the remaining cloro credit balance and billing cycle |
| `utility.resolveGoogleLink` | `cloro.api.utility.resolveGoogleLink` | `read` | Resolve a Google redirect link (redirectLink) to the page it points to |
| `utility.states` | `cloro.api.utility.states` | `read` | List the US states supported for state-level targeting |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cloro

## License

Apache-2.0
