# @corsair-dev/dromo

Manage Dromo schemas, start and track headless imports, upload files, retrieve results, and configure scheduled SFTP imports.

## Install

```bash
pnpm add @corsair-dev/dromo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `imports.create` | `dromo.api.imports.create` | `destructive` | Start a headless import using a saved or inline schema. This can consume credits. |
| `imports.createBatch` | `dromo.api.imports.createBatch` | `destructive` | Create up to ten imports in request order. Each import can consume credits. |
| `imports.delete` | `dromo.api.imports.delete` | `destructive` | Delete a headless import permanently. |
| `imports.get` | `dromo.api.imports.get` | `read` | Check the import status and review URL. Only creation returns the storage upload link. |
| `imports.getDownloadUrl` | `dromo.api.imports.getDownloadUrl` | `read` | Get a short-lived link to the import data. |
| `imports.list` | `dromo.api.imports.list` | `read` | Page through headless import jobs. |
| `imports.upload` | `dromo.api.imports.upload` | `destructive` | Upload bytes to a Dromo-issued S3 slot. The license key stays on the API host. |
| `schemas.create` | `dromo.api.schemas.create` | `write` | Create a saved import schema. |
| `schemas.delete` | `dromo.api.schemas.delete` | `destructive` | Permanently delete a saved schema. |
| `schemas.get` | `dromo.api.schemas.get` | `read` | Get a saved schema and its parameterized fields. |
| `schemas.list` | `dromo.api.schemas.list` | `read` | List saved import schemas and their fields. |
| `schemas.update` | `dromo.api.schemas.update` | `destructive` | Replace the fields, settings and hooks of a saved schema. Supply the real webhook password if the read returned a masked URL. |
| `sessions.create` | `dromo.api.sessions.create` | `destructive` | Create a partial import session and receive its initial one-time hydration token. |
| `sessions.delete` | `dromo.api.sessions.delete` | `destructive` | Permanently remove a saved session and invalidate all hydration tokens. |
| `sftpConnectors.create` | `dromo.api.sftpConnectors.create` | `destructive` | Schedule SFTP imports. Dromo deletes each file from your server after picking it up. |
| `sftpConnectors.delete` | `dromo.api.sftpConnectors.delete` | `destructive` | Remove the scheduled SFTP connector. |
| `sftpConnectors.get` | `dromo.api.sftpConnectors.get` | `read` | Retrieve one scheduled SFTP connector. |
| `sftpConnectors.list` | `dromo.api.sftpConnectors.list` | `read` | List scheduled SFTP connectors. |
| `sftpConnectors.update` | `dromo.api.sftpConnectors.update` | `destructive` | Replace the import schedule and SFTP source. Dromo deletes each file from your server after picking it up. |
| `sftpCredentials.create` | `dromo.api.sftpCredentials.create` | `destructive` | Create a SFTP credential configuration. |
| `sftpCredentials.delete` | `dromo.api.sftpCredentials.delete` | `destructive` | Remove the SFTP credential configuration. |
| `sftpCredentials.get` | `dromo.api.sftpCredentials.get` | `read` | Retrieve one SFTP credential configuration. |
| `sftpCredentials.list` | `dromo.api.sftpCredentials.list` | `read` | List SFTP credential configurations. |
| `sftpCredentials.test` | `dromo.api.sftpCredentials.test` | `destructive` | Open a test SFTP connection using a saved configuration. |
| `sftpCredentials.update` | `dromo.api.sftpCredentials.update` | `destructive` | Replace a SFTP credential configuration. |
| `uploads.delete` | `dromo.api.uploads.delete` | `destructive` | Permanently delete the upload and its stored results. |
| `uploads.get` | `dromo.api.uploads.get` | `read` | Retrieve upload metadata and the original file link. |
| `uploads.getDownloadUrl` | `dromo.api.uploads.getDownloadUrl` | `read` | Get a short-lived link to the import data. |
| `uploads.list` | `dromo.api.uploads.list` | `read` | List completed uploads using row indexes start and end (defaults 0 and 10000). Returns upload records, errors and the total count. |

## Auth

Backend license key from the Dromo dashboard.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dromo

## License

Apache-2.0
