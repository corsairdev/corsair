# @corsair-dev/fairing

Read Fairing survey questions and responses and publish attribution source options.

## Install

```bash
pnpm add @corsair-dev/fairing
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `questions.list` | `fairing.api.questions.list` | `read` | List questions in the Question Stream. Enable include_targeting to return the configured geographic, product, and surface targeting. |
| `responses.list` | `fairing.api.responses.list` | `read` | List survey responses with cursor pagination. Use inserted or updated timestamps for incremental sync. Pass the last response ID as starting_after to continue. |
| `sources.createMany` | `fairing.api.sources.createMany` | `destructive` | Publish up to 100 creator and media names as choices on attribution questions. Requires approved contributor access and Advanced Attribution. The response separates accepted sources from rejected rows. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fairing

## License

Apache-2.0
