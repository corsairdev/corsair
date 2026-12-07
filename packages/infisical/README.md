# @corsair-dev/infisical

Infisical plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/infisical
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folders.create` | `infisical.api.folders.create` | `write` | Create a folder in an environment. |
| `folders.delete` | `infisical.api.folders.delete` | `destructive` | Delete a folder. Force deletion can remove its contents. |
| `folders.get` | `infisical.api.folders.get` | `read` | Get a folder and its environment by folder ID. |
| `folders.list` | `infisical.api.folders.list` | `read` | List folders below a path in a project environment. |
| `folders.update` | `infisical.api.folders.update` | `write` | Rename a folder or update its description. |
| `imports.create` | `infisical.api.imports.create` | `write` | Import secrets from a source folder into a destination folder. |
| `imports.delete` | `infisical.api.imports.delete` | `destructive` | Remove a secret import from its destination folder. |
| `imports.get` | `infisical.api.imports.get` | `read` | Get a secret import by ID. |
| `imports.list` | `infisical.api.imports.list` | `read` | List secret imports attached to a folder. |
| `imports.update` | `infisical.api.imports.update` | `write` | Change the source or position of a secret import. |
| `secrets.create` | `infisical.api.secrets.create` | `write` | Create a secret or submit it for approval. |
| `secrets.delete` | `infisical.api.secrets.delete` | `destructive` | Delete a named secret or request approval for deletion. |
| `secrets.get` | `infisical.api.secrets.get` | `read` | Retrieve a named secret and optionally a specific version. |
| `secrets.getById` | `infisical.api.secrets.getById` | `read` | Retrieve a secret by ID. |
| `secrets.list` | `infisical.api.secrets.list` | `read` | List secrets in an environment and folder. Set viewSecretValue to retrieve plaintext values. |
| `secrets.update` | `infisical.api.secrets.update` | `write` | Change a secret or submit the change for approval. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/infisical

## License

Apache-2.0
