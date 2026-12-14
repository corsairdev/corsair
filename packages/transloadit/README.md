# @corsair-dev/transloadit

Manage Transloadit Assemblies, Templates, Storage assets, and billing (39 operations).

## Install

```bash
pnpm add @corsair-dev/transloadit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assemblies.cancel` | `transloadit.api.assemblies.cancel` | `destructive` | Cancel a running Assembly. |
| `assemblies.create` | `transloadit.api.assemblies.create` | `destructive` | Create a new Assembly. |
| `assemblies.get` | `transloadit.api.assemblies.get` | `read` | Retrieve an Assembly Status. |
| `assemblies.getStats` | `transloadit.api.assemblies.getStats` | `read` | Retrieve Assembly statistics. |
| `assemblies.list` | `transloadit.api.assemblies.list` | `read` | Retrieve list of Assemblies. |
| `assemblies.replace` | `transloadit.api.assemblies.replace` | `destructive` | Create an Assembly with a supplied ID. |
| `assemblies.replay` | `transloadit.api.assemblies.replay` | `destructive` | Replay an Assembly using Transloadit. |
| `assets.delete` | `transloadit.api.assets.delete` | `destructive` | Delete a DAM asset using Transloadit. |
| `assets.deleteMany` | `transloadit.api.assets.deleteMany` | `destructive` | Delete DAM assets in bulk. |
| `assets.get` | `transloadit.api.assets.get` | `read` | Retrieve a Storage asset. |
| `assets.list` | `transloadit.api.assets.list` | `read` | List Storage assets using Transloadit. |
| `assets.move` | `transloadit.api.assets.move` | `write` | Move or rename a DAM asset. |
| `assets.moveMany` | `transloadit.api.assets.moveMany` | `write` | Move DAM assets in bulk. |
| `auditLog.list` | `transloadit.api.auditLog.list` | `read` | Retrieve the audit log. |
| `authKeys.create` | `transloadit.api.authKeys.create` | `destructive` | Create a new Auth Key. |
| `authKeys.delete` | `transloadit.api.authKeys.delete` | `destructive` | Delete an Auth Key using Transloadit. |
| `authKeys.getSecret` | `transloadit.api.authKeys.getSecret` | `destructive` | Retrieve an Auth Key secret. |
| `authKeys.list` | `transloadit.api.authKeys.list` | `read` | Retrieve list of Auth Keys. |
| `authKeys.listScopes` | `transloadit.api.authKeys.listScopes` | `read` | Retrieve Auth Key scopes. |
| `authKeys.update` | `transloadit.api.authKeys.update` | `destructive` | Edit an Auth Key using Transloadit. |
| `billing.getBill` | `transloadit.api.billing.getBill` | `read` | Retrieve a month’s bill. |
| `folders.list` | `transloadit.api.folders.list` | `read` | Search Storage folders. |
| `notifications.list` | `transloadit.api.notifications.list` | `read` | Retrieve Assembly Notifications. |
| `notifications.replay` | `transloadit.api.notifications.replay` | `destructive` | Replay Assembly Notification. |
| `queues.getPriorityStats` | `transloadit.api.queues.getPriorityStats` | `read` | Retrieve priority job slot statistics. |
| `queues.listPrioritySlots` | `transloadit.api.queues.listPrioritySlots` | `read` | Retrieve currently used priority job slots. |
| `storage.move` | `transloadit.api.storage.move` | `write` | Move a Storage file or folder. |
| `templateCredentials.create` | `transloadit.api.templateCredentials.create` | `destructive` | Create a new Template Credential. |
| `templateCredentials.delete` | `transloadit.api.templateCredentials.delete` | `destructive` | Delete a Template Credential. |
| `templateCredentials.get` | `transloadit.api.templateCredentials.get` | `destructive` | Retrieve a Template Credential. |
| `templateCredentials.list` | `transloadit.api.templateCredentials.list` | `destructive` | Retrieve list of Template Credentials. |
| `templateCredentials.listTypes` | `transloadit.api.templateCredentials.listTypes` | `read` | Retrieve Template Credential types. |
| `templateCredentials.update` | `transloadit.api.templateCredentials.update` | `destructive` | Edit a Template Credential. |
| `templates.create` | `transloadit.api.templates.create` | `write` | Create a new Template. |
| `templates.delete` | `transloadit.api.templates.delete` | `destructive` | Delete a Template using Transloadit. |
| `templates.get` | `transloadit.api.templates.get` | `read` | Retrieve a Template using Transloadit. |
| `templates.list` | `transloadit.api.templates.list` | `read` | Retrieve list of Templates. |
| `templates.listCronRuns` | `transloadit.api.templates.listCronRuns` | `read` | Retrieve Cron Template run history. |
| `templates.update` | `transloadit.api.templates.update` | `destructive` | Edit a Template using Transloadit. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/transloadit

## License

Apache-2.0
