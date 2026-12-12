# @corsair-dev/workdayadaptiveplanning

Discover financial planning metadata, export model and version data, and create accounts, levels, and dimensions.

## Install

```bash
pnpm add @corsair-dev/workdayadaptiveplanning
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `workdayadaptiveplanning.api.accounts.create` | `write` | Create a GL, custom, or assumption account beneath the specified parent account. |
| `accounts.list` | `workdayadaptiveplanning.api.accounts.list` | `read` | List GL, custom, and assumption account metadata visible for the requested version or sheet. |
| `data.export` | `workdayadaptiveplanning.api.data.export` | `read` | Export values from a selected plan or actuals version, optionally filtered by account, level, or time span. |
| `data.exportModeledSheet` | `workdayadaptiveplanning.api.data.exportModeledSheet` | `read` | Export modeled-sheet rows for a specified version and sheet, with optional paging and time filters. |
| `dimensions.create` | `workdayadaptiveplanning.api.dimensions.create` | `write` | Create a model dimension using a name and optional display label. |
| `dimensions.createValue` | `workdayadaptiveplanning.api.dimensions.createValue` | `write` | Create a value within an existing dimension and assign optional attributes. |
| `dimensions.list` | `workdayadaptiveplanning.api.dimensions.list` | `read` | List model dimensions and optionally filter by version or dimension IDs and include dimension values. |
| `dimensions.listFamilies` | `workdayadaptiveplanning.api.dimensions.listFamilies` | `read` | List the dimension families configured in the planning instance. |
| `levels.create` | `workdayadaptiveplanning.api.levels.create` | `write` | Create an organization level beneath an existing parent level, with optional model attributes. |
| `levels.list` | `workdayadaptiveplanning.api.levels.list` | `read` | List organization levels with optional version and sheet context. |
| `model.getCalendar` | `workdayadaptiveplanning.api.model.getCalendar` | `read` | Retrieve calendar metadata for the planning instance, including configured time structures. |
| `model.getTime` | `workdayadaptiveplanning.api.model.getTime` | `read` | Retrieve model time strata and periods with optional legacy and locale fields. |
| `model.getTransactionDefinition` | `workdayadaptiveplanning.api.model.getTransactionDefinition` | `read` | Retrieve the columns and metadata configured for transaction data in the planning instance. |
| `model.listAttributes` | `workdayadaptiveplanning.api.model.listAttributes` | `read` | List custom model attributes and associated attribute values in the planning instance. |
| `model.listCurrencies` | `workdayadaptiveplanning.api.model.listCurrencies` | `read` | List the currencies currently enabled in the planning instance. |
| `model.listInstances` | `workdayadaptiveplanning.api.model.listInstances` | `read` | List the planning instances and optionally limit the results to instances accessible to the authenticated user. |
| `model.listLocales` | `workdayadaptiveplanning.api.model.listLocales` | `read` | List locales configured for Workday Adaptive Planning. |
| `sheets.getDefinition` | `workdayadaptiveplanning.api.sheets.getDefinition` | `read` | Retrieve a modeled or cube sheet definition by ID, including columns or model dimensions. |
| `sheets.list` | `workdayadaptiveplanning.api.sheets.list` | `read` | List sheets accessible to the current user in the selected planning instance. |
| `versions.list` | `workdayadaptiveplanning.api.versions.list` | `read` | List plan and actuals versions visible to the authenticated integration user. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/workdayadaptiveplanning

## License

Apache-2.0
