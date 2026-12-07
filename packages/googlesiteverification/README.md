# @corsair-dev/googlesiteverification

Request verification tokens, confirm ownership, and manage verified website and domain owners.

## Install

```bash
pnpm add @corsair-dev/googlesiteverification
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `webResource.delete` | `googlesiteverification.api.webResource.delete` | `destructive` | Relinquish ownership of a website or domain. |
| `webResource.get` | `googlesiteverification.api.webResource.get` | `read` | Get the most current data for a website or domain. |
| `webResource.getToken` | `googlesiteverification.api.webResource.getToken` | `read` | Get a verification token for placing on a website or domain. |
| `webResource.insert` | `googlesiteverification.api.webResource.insert` | `write` | Attempt verification of a website or domain. |
| `webResource.list` | `googlesiteverification.api.webResource.list` | `read` | Get the list of your verified websites and domains. |
| `webResource.patch` | `googlesiteverification.api.webResource.patch` | `destructive` | Modify the list of owners for your website or domain. This method supports patch semantics. |
| `webResource.update` | `googlesiteverification.api.webResource.update` | `destructive` | Modify the list of owners for your website or domain. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googlesiteverification

## License

Apache-2.0
