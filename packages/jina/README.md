# @corsair-dev/jina

Jina plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/jina
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `embeddings.create` | `jina.api.embeddings.create` | `read` | Embed one string and return the vector |
| `models.get` | `jina.api.models.get` | `read` | Read one Jina model by id |
| `models.list` | `jina.api.models.list` | `read` | List Jina model ids |
| `reader.read` | `jina.api.reader.read` | `read` | Read a URL and return its title and page text |
| `rerank.create` | `jina.api.rerank.create` | `read` | Score documents against a query and return the order |
| `search.search` | `jina.api.search.search` | `read` | Search the web and return titles, links, and page text |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jina

## License

Apache-2.0
