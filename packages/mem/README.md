# @corsair-dev/mem

Mem plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mem
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `collections.create` | `mem.api.collections.create` | `write` | Create a collection |
| `collections.delete` | `mem.api.collections.delete` | `destructive` | Delete a collection |
| `collections.get` | `mem.api.collections.get` | `read` | Read a collection |
| `collections.list` | `mem.api.collections.list` | `read` | List collections |
| `collections.search` | `mem.api.collections.search` | `read` | Search collections |
| `content.save` | `mem.api.content.save` | `write` | Ask Mem to remember a piece of content |
| `notes.create` | `mem.api.notes.create` | `write` | Create a note |
| `notes.delete` | `mem.api.notes.delete` | `destructive` | Delete a note |
| `notes.get` | `mem.api.notes.get` | `read` | Read one note |
| `notes.list` | `mem.api.notes.list` | `read` | List note titles |
| `notes.search` | `mem.api.notes.search` | `read` | Search note titles |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mem

## License

Apache-2.0
