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
| `rows.add` | `glide.api.rows.add` | `write` | Add rows to a Big Table. People who use the app see them. The IDs come back in the same order. Glide counts 0.01 updates for each row, and an update above the plan costs $0.02. |
| `rows.addFromStash` | `glide.api.rows.addFromStash` | `destructive` | Add the rows of a stash to a Big Table, up to about 250,000. People who use the app see them. The IDs come back in the same order. Glide counts 0.01 updates for each row, and an update above the plan costs $0.02: 250,000 rows can cost $50. |
| `rows.delete` | `glide.api.rows.delete` | `destructive` | Delete a row. Glide does not say so if the row does not exist. Glide counts 0.01 updates for each row, and an update above the plan costs $0.02. |
| `rows.get` | `glide.api.rows.get` | `read` | Read one row by its ID. Glide counts 0.001 updates for it. |
| `rows.list` | `glide.api.rows.list` | `read` | Read rows of a Big Table. Pass continuation back for more, until it is missing: a page can hold fewer rows than the limit. Glide counts 0.001 updates for each row, and an update above the plan costs $0.02, so a million rows can cost $20. |
| `rows.update` | `glide.api.rows.update` | `write` | Change a row. Columns you leave out stay. The row ID comes from rows.add, or from the rows of rows.list if they show one. Glide counts 0.01 updates for each row, and an update above the plan costs $0.02. |
| `stashes.delete` | `glide.api.stashes.delete` | `destructive` | Delete a stash with all rows in it. Tables that already got the rows keep them. |
| `stashes.put` | `glide.api.stashes.put` | `write` | Save a part of a large set of rows for later. No table changes, and nothing is charged, until you pass the stash to rows.addFromStash, tables.createFromStash or tables.overwrite. Glide deletes a stash within 48 hours. |
| `tables.create` | `glide.api.tables.create` | `write` | Create a Big Table, with or without rows. Glide says that creating a table is free, but not whether its rows are. Glide counts 0.01 updates for each row elsewhere, and an update above the plan costs $0.02. |
| `tables.createFromStash` | `glide.api.tables.createFromStash` | `destructive` | Create a Big Table with the rows of a stash, up to about 8 million. Glide says that creating a table is free, but not whether its rows are. Glide counts 0.01 updates for each row, and an update above the plan costs $0.02: 8 million rows could cost $1,600. |
| `tables.getVersion` | `glide.api.tables.getVersion` | `read` | Read the version of a table, to see whether its data changed. It costs nothing. |
| `tables.importFromUrl` | `glide.api.tables.importFromUrl` | `destructive` | Create a Big Table from a CSV or TSV file at a public address, whatever its size. Glide says that creating a table is free, but not whether its rows are. Glide counts 0.01 updates for each row elsewhere, and an update above the plan costs $0.02. |
| `tables.list` | `glide.api.tables.list` | `read` | List the Big Tables of the team. |
| `tables.overwrite` | `glide.api.tables.overwrite` | `destructive` | Delete all rows of a Big Table and put new ones in. An empty list of rows clears the table. User-specific columns are cleared too, and a schema replaces the columns. If you read the rows, change them and write them back, send the version you read: Glide strongly recommends it against data loss. Glide counts 0.01 updates for each row, and an update above the plan costs $0.02: 8 million rows can cost $1,600. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/glide

## License

Apache-2.0
