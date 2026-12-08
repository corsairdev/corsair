# @corsair-dev/langbase

Langbase plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/langbase
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `chunks.create` | `langbase.api.chunks.create` | `write` | Split text into chunks |
| `health.get` | `langbase.api.health.get` | `read` | Check that the Langbase API is up |
| `memory.create` | `langbase.api.memory.create` | `write` | Create a memory |
| `memory.delete` | `langbase.api.memory.delete` | `destructive` | Delete a memory |
| `memory.documents` | `langbase.api.memory.documents` | `read` | List document names in a memory |
| `memory.list` | `langbase.api.memory.list` | `read` | List memories |
| `messages.create` | `langbase.api.messages.create` | `write` | Append messages to a thread |
| `messages.delete` | `langbase.api.messages.delete` | `destructive` | Delete one thread message |
| `messages.list` | `langbase.api.messages.list` | `read` | List messages in a thread |
| `messages.update` | `langbase.api.messages.update` | `write` | Update one thread message |
| `models.list` | `langbase.api.models.list` | `read` | List model ids |
| `pipes.create` | `langbase.api.pipes.create` | `write` | Create a pipe |
| `pipes.get` | `langbase.api.pipes.get` | `read` | Read one pipe without its prompt |
| `pipes.list` | `langbase.api.pipes.list` | `read` | List pipes without their prompts |
| `pipes.update` | `langbase.api.pipes.update` | `write` | Update a pipe description, model, or status |
| `threads.create` | `langbase.api.threads.create` | `write` | Create a thread |
| `threads.delete` | `langbase.api.threads.delete` | `destructive` | Delete a thread |
| `threads.get` | `langbase.api.threads.get` | `read` | Read a thread id and metadata |
| `threads.update` | `langbase.api.threads.update` | `write` | Replace thread metadata |
| `traces.list` | `langbase.api.traces.list` | `read` | List trace ids for one primitive |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/langbase

## License

Apache-2.0
