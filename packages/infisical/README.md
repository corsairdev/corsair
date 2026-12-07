# @corsair-dev/infisical

Infisical plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/infisical
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `environments.create` | `infisical.api.environments.create` | `write` | Create a project environment. |
| `environments.delete` | `infisical.api.environments.delete` | `destructive` | Delete an environment. Set hardDelete to permanently erase it. |
| `environments.get` | `infisical.api.environments.get` | `read` | Get a project environment by ID. |
| `environments.getBySlug` | `infisical.api.environments.getBySlug` | `read` | Get a project environment by slug. |
| `environments.restore` | `infisical.api.environments.restore` | `write` | Restore a soft-deleted environment. |
| `environments.update` | `infisical.api.environments.update` | `write` | Change the name, slug or position of a project environment. |
| `folders.create` | `infisical.api.folders.create` | `write` | Create a folder in an environment. |
| `folders.delete` | `infisical.api.folders.delete` | `destructive` | Delete a folder. Force deletion can remove its contents. |
| `folders.get` | `infisical.api.folders.get` | `read` | Get a folder by ID. |
| `folders.list` | `infisical.api.folders.list` | `read` | List folders below a path in a project environment. |
| `folders.move` | `infisical.api.folders.move` | `destructive` | Move a folder to another path or environment. |
| `folders.update` | `infisical.api.folders.update` | `write` | Rename a folder or update its description. |
| `folders.updateMany` | `infisical.api.folders.updateMany` | `write` | Update multiple folders in one request. |
| `imports.create` | `infisical.api.imports.create` | `write` | Import secrets from a source folder into a destination folder. |
| `imports.delete` | `infisical.api.imports.delete` | `destructive` | Remove a secret import from its destination folder. |
| `imports.get` | `infisical.api.imports.get` | `read` | Get a secret import by ID. |
| `imports.getSecrets` | `infisical.api.imports.getSecrets` | `read` | Read secret values supplied by imports at a folder path. |
| `imports.list` | `infisical.api.imports.list` | `read` | List secret imports attached to a folder. |
| `imports.update` | `infisical.api.imports.update` | `write` | Change the source or position of a secret import. |
| `rotations.checkCredentials` | `infisical.api.rotations.checkCredentials` | `read` | Check whether a rotation’s generated credentials still work. |
| `rotations.create` | `infisical.api.rotations.create` | `destructive` | Configure credential rotation for an existing app connection. |
| `rotations.delete` | `infisical.api.rotations.delete` | `destructive` | Delete a rotation and optionally revoke its generated credentials. |
| `rotations.get` | `infisical.api.rotations.get` | `read` | Get a rotation by ID and type. |
| `rotations.getByName` | `infisical.api.rotations.getByName` | `read` | Find a rotation by name within a project, environment and path. |
| `rotations.getGeneratedCredentials` | `infisical.api.rotations.getGeneratedCredentials` | `read` | Retrieve the credential sets and active index for a rotation. |
| `rotations.list` | `infisical.api.rotations.list` | `read` | List credential rotations across all types in a project. |
| `rotations.listByProvider` | `infisical.api.rotations.listByProvider` | `read` | List a project’s rotations of one type. |
| `rotations.listOptions` | `infisical.api.rotations.listOptions` | `read` | List supported rotation types and their configuration options. |
| `rotations.move` | `infisical.api.rotations.move` | `destructive` | Move a rotation to another environment or secret path. |
| `rotations.reconcile` | `infisical.api.rotations.reconcile` | `destructive` | Reconcile a supported rotation with its external account. |
| `rotations.rotate` | `infisical.api.rotations.rotate` | `destructive` | Rotate credentials on the connected service. |
| `rotations.update` | `infisical.api.rotations.update` | `destructive` | Update a rotation’s schedule, configuration or secret mapping. |
| `secrets.create` | `infisical.api.secrets.create` | `write` | Create a secret or submit it for approval. |
| `secrets.createMany` | `infisical.api.secrets.createMany` | `write` | Create multiple secrets in one folder or submit the batch for approval. |
| `secrets.delete` | `infisical.api.secrets.delete` | `destructive` | Delete a named secret or request approval for deletion. |
| `secrets.deleteMany` | `infisical.api.secrets.deleteMany` | `destructive` | Delete multiple secrets or submit the batch for approval. |
| `secrets.duplicate` | `infisical.api.secrets.duplicate` | `destructive` | Copy selected secrets to another folder or environment. |
| `secrets.get` | `infisical.api.secrets.get` | `read` | Retrieve a named secret and optionally a specific version. |
| `secrets.getById` | `infisical.api.secrets.getById` | `read` | Retrieve a secret by ID. |
| `secrets.getReferenceDependencies` | `infisical.api.secrets.getReferenceDependencies` | `read` | Find secrets that depend on a named secret. |
| `secrets.getReferenceTree` | `infisical.api.secrets.getReferenceTree` | `read` | Read a secret’s references and expanded value. |
| `secrets.list` | `infisical.api.secrets.list` | `read` | List secrets in an environment and folder. Set viewSecretValue to retrieve plaintext values. |
| `secrets.move` | `infisical.api.secrets.move` | `destructive` | Move selected secrets to a destination path or environment. |
| `secrets.update` | `infisical.api.secrets.update` | `write` | Change a secret or submit the change for approval. |
| `secrets.updateMany` | `infisical.api.secrets.updateMany` | `write` | Update multiple secrets or submit the batch for approval. |
| `syncs.create` | `infisical.api.syncs.create` | `destructive` | Create a secret sync for an existing app connection. |
| `syncs.delete` | `infisical.api.syncs.delete` | `destructive` | Delete a sync. Set removeSecrets to clean up destination secrets when listOptions reports canRemoveSecretsOnDeletion. |
| `syncs.get` | `infisical.api.syncs.get` | `read` | Get a sync by destination and ID. |
| `syncs.getByName` | `infisical.api.syncs.getByName` | `read` | Find a named sync for a destination in a project. |
| `syncs.importSecrets` | `infisical.api.syncs.importSecrets` | `destructive` | Import secrets from a destination that reports canImportSecrets in syncs.listOptions. |
| `syncs.list` | `infisical.api.syncs.list` | `read` | List secret syncs across destinations in a project. |
| `syncs.listByProvider` | `infisical.api.syncs.listByProvider` | `read` | List a project’s syncs for one destination. |
| `syncs.listOptions` | `infisical.api.syncs.listOptions` | `read` | List supported secret sync destinations and their options. |
| `syncs.removeSecrets` | `infisical.api.syncs.removeSecrets` | `destructive` | Remove synced secrets from the connected destination. |
| `syncs.sync` | `infisical.api.syncs.sync` | `destructive` | Send secrets to the connected destination. |
| `syncs.update` | `infisical.api.syncs.update` | `destructive` | Update the destination settings or options for a secret sync. |
| `tags.create` | `infisical.api.tags.create` | `write` | Create a project secret tag. |
| `tags.delete` | `infisical.api.tags.delete` | `destructive` | Delete a project secret tag. |
| `tags.get` | `infisical.api.tags.get` | `read` | Get a secret tag by ID. |
| `tags.getBySlug` | `infisical.api.tags.getBySlug` | `read` | Get a secret tag by slug. |
| `tags.list` | `infisical.api.tags.list` | `read` | List secret tags in a project. |
| `tags.update` | `infisical.api.tags.update` | `write` | Change a secret tag’s slug or color. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/infisical

## License

Apache-2.0
