# @corsair-dev/glide

Read and change the data behind Glide apps: Big Tables, rows, bulk imports, jobs and file uploads.

## Install

```bash
pnpm add @corsair-dev/glide
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.upload` | `glide.api.files.upload` | `destructive` | Upload a file or an image to a Glide app and get its address. Anyone with the address can open the file. Save it in a row: Glide deletes files that no table uses within 30 days. |
| `jobs.get` | `glide.api.jobs.get` | `read` | Read whether a background job is finished, and its result. |
| `rows.add` | `glide.api.rows.add` | `write` | Add rows to a Big Table. People who use the app see them. The IDs come back in the same order. |
| `rows.delete` | `glide.api.rows.delete` | `destructive` | Delete a row. Glide does not say so if the row does not exist. |
| `rows.get` | `glide.api.rows.get` | `read` | Read one row by its ID. |
| `rows.list` | `glide.api.rows.list` | `read` | Read rows of a Big Table. Pass continuation back for more, until it is missing: a page can hold fewer rows than the limit. |
| `rows.update` | `glide.api.rows.update` | `write` | Change a row. Columns you leave out stay. |
| `stashes.delete` | `glide.api.stashes.delete` | `destructive` | Delete a stash with all rows in it. Tables that already got the rows keep them. |
| `stashes.put` | `glide.api.stashes.put` | `write` | Save a part of a large set of rows for later. No table changes until you pass the stash to rows.add, tables.create or tables.overwrite. |
| `tables.create` | `glide.api.tables.create` | `write` | Create a Big Table, with or without rows. |
| `tables.getVersion` | `glide.api.tables.getVersion` | `read` | Read the version of a table, to see whether its data changed. It costs nothing. |
| `tables.importFromUrl` | `glide.api.tables.importFromUrl` | `write` | Create a Big Table from a CSV or TSV file at a public address. |
| `tables.list` | `glide.api.tables.list` | `read` | List the Big Tables of the team. |
| `tables.overwrite` | `glide.api.tables.overwrite` | `destructive` | Delete all rows of a Big Table and put new ones in. An empty list of rows clears the table. User-specific columns are cleared too, and a schema replaces the columns. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/glide

## License

Apache-2.0
