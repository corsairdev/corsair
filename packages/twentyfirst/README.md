# @corsair-dev/twentyfirst

TwentyFirst plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/twentyfirst
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `twentyfirst.api.account.get` | `read` | Get the caller’s identity, plan, and remaining request quota. |
| `components.getInstallPackage` | `twentyfirst.api.components.getInstallPackage` | `read` | Retrieve component source files and dependency metadata. |
| `components.search` | `twentyfirst.api.components.search` | `read` | Search the 21st component catalog or your team library. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/twentyfirst

## License

Apache-2.0
