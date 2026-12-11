# @corsair-dev/curated

Curated plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/curated
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `categories.list` | `curated.api.categories.list` | `read` | List category codes and names |
| `issues.create` | `curated.api.issues.create` | `write` | Create a draft issue |
| `issues.list` | `curated.api.issues.list` | `read` | List issue titles for a publication |
| `links.create` | `curated.api.links.create` | `write` | Collect a link for a publication |
| `publications.list` | `curated.api.publications.list` | `read` | List publication ids and names |
| `subscribers.list` | `curated.api.subscribers.list` | `read` | List subscriber emails |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/curated

## License

Apache-2.0
