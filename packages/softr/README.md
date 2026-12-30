# @corsair-dev/softr

Softr plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/softr
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `databases.create` | `softr.api.databases.create` | `write` | Create a Softr database |
| `databases.delete` | `softr.api.databases.delete` | `destructive` | Delete a Softr database |
| `databases.get` | `softr.api.databases.get` | `read` | Get a Softr database |
| `databases.list` | `softr.api.databases.list` | `read` | List Softr databases |
| `databases.update` | `softr.api.databases.update` | `write` | Update a Softr database |
| `fields.create` | `softr.api.fields.create` | `write` | Create a table field |
| `fields.delete` | `softr.api.fields.delete` | `destructive` | Delete a table field |
| `fields.get` | `softr.api.fields.get` | `read` | Get a table field |
| `fields.update` | `softr.api.fields.update` | `write` | Update a table field |
| `records.create` | `softr.api.records.create` | `write` | Create a table record |
| `records.delete` | `softr.api.records.delete` | `destructive` | Delete a table record |
| `records.get` | `softr.api.records.get` | `read` | Get a table record |
| `records.list` | `softr.api.records.list` | `read` | List records in a table |
| `records.search` | `softr.api.records.search` | `read` | Search records in a table |
| `records.update` | `softr.api.records.update` | `write` | Update a table record |
| `tables.create` | `softr.api.tables.create` | `write` | Create a Softr table |
| `tables.delete` | `softr.api.tables.delete` | `destructive` | Delete a Softr table |
| `tables.get` | `softr.api.tables.get` | `read` | Get a Softr table |
| `tables.list` | `softr.api.tables.list` | `read` | List tables in a database |
| `tables.update` | `softr.api.tables.update` | `write` | Update a Softr table |
| `tables.views` | `softr.api.tables.views` | `read` | List views on a table |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/softr

## License

Apache-2.0
