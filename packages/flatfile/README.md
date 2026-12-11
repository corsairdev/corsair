# @corsair-dev/flatfile

Manage Flatfile environments, spaces, workbooks, sheet records, files, and processing jobs.

## Install

```bash
pnpm add @corsair-dev/flatfile
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `flatfile.api.accounts.get` | `read` | Get the current account in the connected Flatfile environment. |
| `environments.create` | `flatfile.api.environments.create` | `destructive` | Create a new environment. |
| `environments.delete` | `flatfile.api.environments.delete` | `destructive` | Deletes a single environment. |
| `environments.get` | `flatfile.api.environments.get` | `read` | Returns a single environment. |
| `environments.list` | `flatfile.api.environments.list` | `read` | Get all environments. |
| `environments.update` | `flatfile.api.environments.update` | `destructive` | Updates a single environment, to change the name for example. |
| `files.delete` | `flatfile.api.files.delete` | `destructive` | Delete a file in the connected Flatfile environment. |
| `files.download` | `flatfile.api.files.download` | `read` | Download the original file bytes through Flatfile’s authenticated file endpoint. |
| `files.get` | `flatfile.api.files.get` | `read` | Get a file in the connected Flatfile environment. |
| `files.list` | `flatfile.api.files.list` | `read` | List files in the connected Flatfile environment. |
| `files.upload` | `flatfile.api.files.upload` | `destructive` | Upload a file to an environment and space. An import can transfer customer data and trigger processing. |
| `jobs.execute` | `flatfile.api.jobs.execute` | `destructive` | Execute a job and return the job The job can run processing or data transfer configured in the environment. |
| `jobs.get` | `flatfile.api.jobs.get` | `read` | Get a job in the connected Flatfile environment. |
| `jobs.list` | `flatfile.api.jobs.list` | `read` | List jobs in the connected Flatfile environment. |
| `jobs.retry` | `flatfile.api.jobs.retry` | `destructive` | Retry a failt job and return the job The job can run processing or data transfer configured in the environment. |
| `records.deleteMany` | `flatfile.api.records.deleteMany` | `destructive` | Deletes records from a workbook sheet. |
| `records.insert` | `flatfile.api.records.insert` | `destructive` | Adds records to a workbook sheet. |
| `records.list` | `flatfile.api.records.list` | `read` | Returns records from a sheet in a workbook. |
| `records.update` | `flatfile.api.records.update` | `destructive` | Updates existing records in a workbook sheet. |
| `sheets.counts` | `flatfile.api.sheets.counts` | `read` | Returns counts of records from a sheet. |
| `sheets.delete` | `flatfile.api.sheets.delete` | `destructive` | Deletes a specific sheet from a workbook. |
| `sheets.get` | `flatfile.api.sheets.get` | `read` | Returns a sheet in a workbook. |
| `sheets.list` | `flatfile.api.sheets.list` | `read` | Returns sheets in a workbook. |
| `sheets.update` | `flatfile.api.sheets.update` | `destructive` | Update a sheet in the connected Flatfile environment. |
| `spaces.archive` | `flatfile.api.spaces.archive` | `destructive` | Sets archivedAt timestamp on a space. |
| `spaces.create` | `flatfile.api.spaces.create` | `destructive` | Creates a new space based on an existing Space Config. |
| `spaces.delete` | `flatfile.api.spaces.delete` | `destructive` | Delete a space in the connected Flatfile environment. |
| `spaces.get` | `flatfile.api.spaces.get` | `read` | Returns a single space. |
| `spaces.list` | `flatfile.api.spaces.list` | `read` | Returns all spaces for an account or environment. |
| `spaces.unarchive` | `flatfile.api.spaces.unarchive` | `destructive` | Sets archivedAt timestamp on a space to null. |
| `spaces.update` | `flatfile.api.spaces.update` | `destructive` | Update a space, to change the name for example. |
| `workbooks.create` | `flatfile.api.workbooks.create` | `destructive` | Creates a workbook and adds it to a space. |
| `workbooks.delete` | `flatfile.api.workbooks.delete` | `destructive` | Deletes a workbook and all of its record data permanently. |
| `workbooks.get` | `flatfile.api.workbooks.get` | `read` | Returns a single workbook. |
| `workbooks.list` | `flatfile.api.workbooks.list` | `read` | Returns all workbooks matching a filter for an account or space. |
| `workbooks.update` | `flatfile.api.workbooks.update` | `destructive` | Update a workbook in the connected Flatfile environment. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/flatfile

## License

Apache-2.0
