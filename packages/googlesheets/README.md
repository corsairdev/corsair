# @corsair-dev/googlesheets

Google sheets plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/googlesheets
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `sheets.appendOrUpdateRow` | `googlesheets.api.sheets.appendOrUpdateRow` | `write` | Append a new row or update an existing one |
| `sheets.appendRow` | `googlesheets.api.sheets.appendRow` | `write` | Append a new row to a sheet |
| `sheets.clearSheet` | `googlesheets.api.sheets.clearSheet` | `destructive` | Clear all data from a sheet |
| `sheets.createSheet` | `googlesheets.api.sheets.createSheet` | `write` | Add a new sheet tab to a spreadsheet |
| `sheets.deleteRowsOrColumns` | `googlesheets.api.sheets.deleteRowsOrColumns` | `destructive` | Delete rows or columns from a sheet |
| `sheets.deleteSheet` | `googlesheets.api.sheets.deleteSheet` | `destructive` | Delete a sheet tab and all its data [DESTRUCTIVE · IRREVERSIBLE] |
| `sheets.getRows` | `googlesheets.api.sheets.getRows` | `read` | Read rows from a sheet |
| `sheets.listSheetsInSpreadsheet` | `googlesheets.api.sheets.listSheetsInSpreadsheet` | `read` | List all sheet tabs in a spreadsheet |
| `sheets.updateRow` | `googlesheets.api.sheets.updateRow` | `write` | Update an existing row in a sheet |
| `spreadsheets.create` | `googlesheets.api.spreadsheets.create` | `write` | Create a new spreadsheet |
| `spreadsheets.delete` | `googlesheets.api.spreadsheets.delete` | `destructive` | Permanently delete a spreadsheet [DESTRUCTIVE · IRREVERSIBLE] |
| `spreadsheets.list` | `googlesheets.api.spreadsheets.list` | `read` | List all spreadsheets in Google Drive |
| `values.append` | `googlesheets.api.values.append` | `write` | Add rows of cells after the last row of a table (Sheet1 or Sheet1!A:C) in one call. |
| `values.batchGet` | `googlesheets.api.values.batchGet` | `read` | Read several ranges in one call. |
| `values.batchUpdate` | `googlesheets.api.values.batchUpdate` | `write` | Write rows to several ranges, or several tabs, in one request. |
| `values.clear` | `googlesheets.api.values.clear` | `destructive` | Empty a range's values; formatting stays. |
| `values.get` | `googlesheets.api.values.get` | `read` | Read a range in A1 notation (Sheet1!A1:D50, or Sheet1 for the whole tab) as rows of cells. |
| `values.update` | `googlesheets.api.values.update` | `write` | Write rows of cells to a range in one call: values is a list of rows, so 100 rows are one write, not 100. Formulas work with USER_ENTERED (the default). |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googlesheets

## License

Apache-2.0
