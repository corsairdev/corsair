# @corsair-dev/shortenrest

Manage branded short links and read click analytics.

## Install

```bash
pnpm add @corsair-dev/shortenrest
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aliases.create` | `shortenrest.api.aliases.create` | `destructive` | Create and publish a short link. Omit the alias to generate one and omit the domain to use short.fyi. |
| `aliases.delete` | `shortenrest.api.aliases.delete` | `destructive` | Delete a short link. Omitting the domain selects short.fyi. |
| `aliases.get` | `shortenrest.api.aliases.get` | `read` | Get a short link by alias and domain. Returns null if the alias is absent. |
| `aliases.list` | `shortenrest.api.aliases.list` | `read` | List alias names for a domain, newest first. Pass lastId as continueFrom to fetch the next page. |
| `aliases.update` | `shortenrest.api.aliases.update` | `destructive` | Change a live short link. Each supplied destinations, metatags or snippets array replaces that array in full. |
| `clicks.list` | `shortenrest.api.clicks.list` | `read` | List click records, newest first. Pass lastId as continueFrom to fetch the next page. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/shortenrest

## License

Apache-2.0
