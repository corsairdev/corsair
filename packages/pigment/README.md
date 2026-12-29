# @corsair-dev/pigment

Discover financial planning models, run configured imports and Data Flows, and exchange CSV exports and Application files.

## Install

```bash
pnpm add @corsair-dev/pigment
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dataFlows.getStatus` | `pigment.api.dataFlows.getStatus` | `read` | Check the state of a Data Flow execution by execution ID. |
| `dataFlows.list` | `pigment.api.dataFlows.list` | `read` | List Data Flows in an Application using a Data Flows API key. |
| `dataFlows.trigger` | `pigment.api.dataFlows.trigger` | `destructive` | Run a configured Data Flow and return its execution ID for polling. |
| `exports.downloadList` | `pigment.api.exports.downloadList` | `read` | Download a List Block in CSV format with the supplied export options. |
| `exports.downloadMetric` | `pigment.api.exports.downloadMetric` | `read` | Download a Metric Block in CSV format with the supplied export options. |
| `exports.downloadTable` | `pigment.api.exports.downloadTable` | `read` | Download a Table Block in CSV format with the supplied export options. |
| `exports.downloadView` | `pigment.api.exports.downloadView` | `read` | Download the CSV for a saved View with an optional field delimiter. |
| `files.download` | `pigment.api.files.download` | `read` | Download the original content of a file in the selected Application. |
| `files.list` | `pigment.api.files.list` | `read` | List files in an Application and use the returned cursor to continue. |
| `files.upload` | `pigment.api.files.upload` | `write` | Upload a file to an Application and return the newly created file metadata. |
| `imports.getStatus` | `pigment.api.imports.getStatus` | `read` | Check an import execution and optionally request the detailed import report. |
| `imports.trigger` | `pigment.api.imports.trigger` | `destructive` | Start a saved integration or Pigment Metric or List import and return the import ID. |
| `imports.triggerLooker` | `pigment.api.imports.triggerLooker` | `destructive` | Run an existing Looker import configuration and return the import ID. |
| `imports.uploadCsv` | `pigment.api.imports.uploadCsv` | `destructive` | Send raw CSV bytes to a saved upload configuration and return the import ID. |
| `metadata.listApplications` | `pigment.api.metadata.listApplications` | `read` | List Applications visible to the owner of the Modeling Metadata API key. |
| `metadata.listBlocks` | `pigment.api.metadata.listBlocks` | `read` | List Blocks available in the specified Application of the workspace. |
| `metadata.listImportConfigurations` | `pigment.api.metadata.listImportConfigurations` | `read` | Find saved import configurations attached to a Block by its Application and Block IDs. |
| `metadata.listSnapshots` | `pigment.api.metadata.listSnapshots` | `read` | List Application snapshots visible to the owner of the Modeling Metadata API key. |
| `metadata.listViews` | `pigment.api.metadata.listViews` | `read` | List saved Views in the specified Block of an Application. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pigment

## License

Apache-2.0
