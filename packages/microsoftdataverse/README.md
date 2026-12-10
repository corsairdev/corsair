# @corsair-dev/microsoftdataverse

Read, create, update and delete rows in any Microsoft Dataverse table (Dynamics 365 Sales, Customer Service, Power Apps), run FetchXML, Dataverse search, functions and actions, and read table metadata.

## Install

```bash
pnpm add @corsair-dev/microsoftdataverse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.run` | `microsoftdataverse.api.actions.run` | `destructive` | Run a Dataverse action (POST): a built-in message such as SendEmail, WinOpportunity, QualifyLead, Merge, GrantAccess, ExecuteWorkflow or CloseIncident, or a custom API. Unbound, bound to a table (`entitySet`) or bound to a row (`entitySet` + `id`). Actions can send email, share rows, start workflows and change many rows at once, so each run needs approval. Returns the action's documented response, or `{ success: true }` when it has none. |
| `columns.list` | `microsoftdataverse.api.columns.list` | `read` | List a table's columns (EntityDefinitions(LogicalName=…)/Attributes): logical and schema names, type, display name, required level and whether each can be set on create or update. |
| `columns.listOptions` | `microsoftdataverse.api.columns.listOptions` | `read` | Read the values and labels of a choice, multi-select choice, status, state or Yes/No column (the column's OptionSet, and its global choice when it uses one). Use the numbers it returns when you filter or write the column. |
| `files.delete` | `microsoftdataverse.api.files.delete` | `destructive` | Delete the file or image stored in a row's file or image column (DELETE /<entitySet>(<id>)/<column>). The file can't be restored. |
| `files.download` | `microsoftdataverse.api.files.download` | `read` | Download the file or image stored in a row's file or image column (GET /<entitySet>(<id>)/<column>/$value), in one request. Image columns return the 144 x 144 thumbnail unless `fullSize` is set and the column keeps full-size images. |
| `files.upload` | `microsoftdataverse.api.files.upload` | `destructive` | Upload a file (under 128 MB) to a row's file or image column in one request (PATCH with `application/octet-stream`, the name in `x-ms-file-name`). A file already in the column is replaced and can't be restored. |
| `functions.run` | `microsoftdataverse.api.functions.run` | `read` | Run a Dataverse function (GET), which reads without changing data: RetrieveUserPrivileges, RetrieveRecordChangeHistory, RetrievePrincipalAccess, InitializeFrom, CalculateRollupField and the like, or a custom API defined as a function. Parameters go as aliases (`Name(Target=@Target)?@Target=…`). GetFileSasUrl is refused: its link opens the file without signing in. |
| `optionSets.get` | `microsoftdataverse.api.optionSets.get` | `read` | Get a global choice (GlobalOptionSetDefinitions(Name=…)) with its values and labels. |
| `optionSets.list` | `microsoftdataverse.api.optionSets.list` | `read` | List the environment's global choices (GlobalOptionSetDefinitions): name, type, display name. |
| `organization.get` | `microsoftdataverse.api.organization.get` | `read` | Get the environment (RetrieveCurrentOrganization): organization id, unique and friendly name, version, environment id, geo, state and its service endpoints. |
| `organization.getVersion` | `microsoftdataverse.api.organization.getVersion` | `read` | Get the Dataverse version of the environment (RetrieveVersion). |
| `records.associate` | `microsoftdataverse.api.records.associate` | `write` | Link two rows through a collection-valued navigation property (POST /<entitySet>(<id>)/<navigationProperty>/$ref), for one-to-many and many-to-many relationships. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.create` | `microsoftdataverse.api.records.create` | `write` | Create a row in a table (POST /<entitySet>) and return it (`Prefer: return=representation`). Set lookups with `<navigation property>@odata.bind`. Duplicate detection runs only when `detectDuplicates` is set. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.createMany` | `microsoftdataverse.api.records.createMany` | `write` | Create up to 1,000 rows of one table in one call (the CreateMultiple message), and return their ids. Not every standard table supports it; all elastic tables do. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.delete` | `microsoftdataverse.api.records.delete` | `destructive` | Delete a row by id or alternate key (DELETE /<entitySet>(<key>)). Related rows are deleted, unlinked or kept as each relationship's cascade setting says. Pass `etag` to delete only an unchanged row. |
| `records.deleteMany` | `microsoftdataverse.api.records.deleteMany` | `destructive` | Delete up to 1,000 rows of an elastic table in one call (the DeleteMultiple message). Standard tables refuse it ("DeleteMultiple has not yet been implemented"); delete their rows one by one with records.delete. |
| `records.disassociate` | `microsoftdataverse.api.records.disassociate` | `write` | Remove a link between two rows (DELETE /<entitySet>(<id>)/<navigationProperty>(<relatedId>)/$ref), or clear a single-valued lookup (no `relatedId`). Neither row is deleted. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.get` | `microsoftdataverse.api.records.get` | `read` | Get one row by id or alternate key (GET /<entitySet>(<key>)), with `select` columns and `expand`ed related rows. Lookups come back as `_<column>_value` ids; `formattedValues` adds labels and display values. |
| `records.list` | `microsoftdataverse.api.records.list` | `read` | Query a table's rows with OData (GET /<entitySet>): `select`, `filter`, `orderby`, `expand`, `top`, `count`, and `apply` for aggregates. Returns 100 rows a page unless `maxPageSize` or `top` says otherwise (Dataverse's own default is 5,000); pass `@odata.nextLink` back as `nextLink` for the next page. |
| `records.listChanges` | `microsoftdataverse.api.records.listChanges` | `read` | Read what changed in a table since the last call (`Prefer: odata.track-changes`). The first call returns every row and an `@odata.deltaLink`; calling with that `deltaLink` returns only rows created or changed since, and deleted rows as `{ "id", "reason": "deleted" }`. The table needs change tracking turned on (tables.get `ChangeTrackingEnabled`). |
| `records.listRelated` | `microsoftdataverse.api.records.listRelated` | `read` | List the rows linked to a row through a collection-valued navigation property (GET /<entitySet>(<key>)/<navigationProperty>): an account's contacts, a case's tasks. Pages like records.list. |
| `records.queryFetchXml` | `microsoftdataverse.api.records.queryFetchXml` | `read` | Run a FetchXML query (GET /<entitySet>?fetchXml=…): joins (`link-entity`), aggregates and conditions OData can't express. Returns 5,000 rows at most per page; page with the `page` and `paging-cookie` attributes on `<fetch>`, using `@Microsoft.Dynamics.CRM.fetchxmlpagingcookie` from the previous answer. |
| `records.update` | `microsoftdataverse.api.records.update` | `write` | Change columns of an existing row by id or alternate key (PATCH with `If-Match: *`, so a missing row is a 404, never created) and return the row. Pass `etag` to change it only if no one else did. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.updateMany` | `microsoftdataverse.api.records.updateMany` | `write` | Change up to 1,000 rows of one table in one call (the UpdateMultiple message); each row carries its key. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.upsert` | `microsoftdataverse.api.records.upsert` | `write` | Create or change a row by id or alternate key (PATCH without `If-Match`): Dataverse changes the row if it exists and creates it if not. `createOnly` refuses an existing row. Returns the row. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `records.upsertMany` | `microsoftdataverse.api.records.upsertMany` | `write` | Create or change up to 1,000 rows of one table in one call (the UpsertMultiple message), each identified by its primary or alternate key. Refuses the tables that hold users, security roles, teams, business units, workflows, webhooks and plug-in steps, connection references, environment variables, custom APIs and solutions (see the overview). |
| `relationships.list` | `microsoftdataverse.api.relationships.list` | `read` | List a table's relationships: one-to-many, many-to-one or many-to-many, with the navigation property names that `expand`, records.listRelated and records.associate take. |
| `search.autocomplete` | `microsoftdataverse.api.search.autocomplete` | `read` | Complete what a user is typing from Dataverse search (searchautocomplete). The environment needs Dataverse search turned on. |
| `search.query` | `microsoftdataverse.api.search.query` | `read` | Search rows across tables with Dataverse search (searchquery): relevance-ranked results with highlights, facets and a count; simple or Lucene syntax. Returns 50 results unless `top` is set (100 at most); page with `skip`. The environment needs Dataverse search turned on, and only tables and columns configured for search are searched. |
| `search.suggest` | `microsoftdataverse.api.search.suggest` | `read` | Suggest rows as a user types (searchsuggest, 3 characters or more): matching text and the row it came from. The environment needs Dataverse search turned on. |
| `tables.countRows` | `microsoftdataverse.api.tables.countRows` | `read` | Count the rows in one or more tables (RetrieveTotalRecordCount). The counts are a snapshot Dataverse takes once a day, not live. |
| `tables.get` | `microsoftdataverse.api.tables.get` | `read` | Get one table's definition (EntityDefinitions(LogicalName=…)): entity set name, primary id and name columns, type, change tracking, and optionally its columns and alternate keys. |
| `tables.list` | `microsoftdataverse.api.tables.list` | `read` | List the environment's tables (EntityDefinitions): logical, schema and entity set names, display name, primary id and name columns, whether custom, activity or elastic. Use it to find the `entitySet` the record operations take. |
| `users.getCurrent` | `microsoftdataverse.api.users.getCurrent` | `read` | Get the signed-in user or application user (WhoAmI): user id, business unit id and organization id. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftdataverse

## License

Apache-2.0
