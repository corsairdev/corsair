# @corsair-dev/smartsuite

Run work in SmartSuite: solutions, tables, fields, records, comments, files, views, members and teams.

## Install

```bash
pnpm add @corsair-dev/smartsuite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.assign` | `smartsuite.api.comments.assign` | `destructive` | Add a comment to a record and assign it to a member, who gets it as a task. |
| `comments.create` | `smartsuite.api.comments.create` | `destructive` | Add a comment to a record, or answer one. Members who can see the record can read it, and its followers may get a notification. |
| `comments.list` | `smartsuite.api.comments.list` | `read` | List the comments on a record, a table or a solution. Without any of them you get all comments of the workspace. |
| `fields.create` | `smartsuite.api.fields.create` | `write` | Add a field at the end of a table. The reply is empty: read the field with tables.get. |
| `fields.createMany` | `smartsuite.api.fields.createMany` | `write` | Add several fields to a table. Files, formulas, checklists and some other types only work one at a time. |
| `fields.delete` | `smartsuite.api.fields.delete` | `destructive` | Delete a field with its values in all records. |
| `fields.update` | `smartsuite.api.fields.update` | `destructive` | Change a field. Send it whole, with every setting from tables.get: settings you leave out are lost. Changing the type changes the stored values. Without set_is_migrating such a change succeeds and changes nothing. |
| `files.attach` | `smartsuite.api.files.attach` | `destructive` | Put files from public links in a files field of a record. SmartSuite does not say whether files already in the field stay, so read the record first. |
| `files.createPublicUrl` | `smartsuite.api.files.createPublicUrl` | `destructive` | Get a public link to a file. Anyone with the link can open the file, for 20 years. |
| `members.list` | `smartsuite.api.members.list` | `read` | List the people in the workspace. |
| `members.update` | `smartsuite.api.members.update` | `destructive` | Change any field of a member, including email, role and status, which decide who gets in and what they can do. |
| `members.updateProfile` | `smartsuite.api.members.updateProfile` | `write` | Change the profile of a member: job, department, texts, language or social links. |
| `records.create` | `smartsuite.api.records.create` | `write` | Add a record to a table. Automations of the workspace can run, and assigning someone can notify them. |
| `records.createMany` | `smartsuite.api.records.createMany` | `write` | Add up to 25 records. SmartSuite does not check here that required fields are filled. Automations of the workspace can run, and assigning someone can notify them. |
| `records.delete` | `smartsuite.api.records.delete` | `destructive` | Move a record to the trash. records.restore brings it back. |
| `records.deleteMany` | `smartsuite.api.records.deleteMany` | `destructive` | Move up to 25 records to the trash. records.restore brings them back. Compare the IDs in the reply with yours: SmartSuite skips unknown ones without an error on updates, and does not say what it does here. |
| `records.get` | `smartsuite.api.records.get` | `read` | Read one record. Fields without a value are left out. |
| `records.list` | `smartsuite.api.records.list` | `read` | List or search the records of a table. Filter and sort by field slug, which tables.get shows. No records can also mean a wrong slug or comparison in the filter. |
| `records.listDeleted` | `smartsuite.api.records.listDeleted` | `read` | List the deleted records of a solution. records.restore brings one back. |
| `records.replace` | `smartsuite.api.records.replace` | `destructive` | Replace a record. Every field you leave out is cleared. records.update keeps them. Automations of the workspace can run, and assigning someone can notify them. |
| `records.replaceMany` | `smartsuite.api.records.replaceMany` | `destructive` | Replace up to 25 records. Every field you leave out is cleared in each of them. Compare the IDs in the reply with yours: SmartSuite skips unknown ones without an error. Automations of the workspace can run, and assigning someone can notify them. |
| `records.restore` | `smartsuite.api.records.restore` | `write` | Bring a deleted record back. SmartSuite adds "(Restored)" to its title. |
| `records.update` | `smartsuite.api.records.update` | `write` | Change a record. Fields you leave out stay. A list you send, such as people, links or choices, is sent as the whole value: SmartSuite does not say that it adds to the stored one. Automations of the workspace can run, and assigning someone can notify them. |
| `records.updateMany` | `smartsuite.api.records.updateMany` | `write` | Change up to 25 records. Fields you leave out stay. A list you send, such as people, links or choices, is sent as the whole value: SmartSuite does not say that it adds to the stored one. IDs that do not exist are skipped without an error, so compare the IDs in the reply. Automations of the workspace can run, and assigning someone can notify them. |
| `solutions.copyToWorkspace` | `smartsuite.api.solutions.copyToWorkspace` | `destructive` | Copy a solution to another workspace, where other people can see it. |
| `solutions.create` | `smartsuite.api.solutions.create` | `write` | Create an empty solution. |
| `solutions.duplicate` | `smartsuite.api.solutions.duplicate` | `write` | Copy a solution within the workspace. The reply is empty: find the copy with solutions.list. SmartSuite does not say whether its automations are copied switched on, so check them there. |
| `solutions.get` | `smartsuite.api.solutions.get` | `read` | Read one solution with its permissions and counts. |
| `solutions.isNameFree` | `smartsuite.api.solutions.isNameFree` | `read` | Check whether a solution name is still free. |
| `solutions.list` | `smartsuite.api.solutions.list` | `read` | List the solutions of the workspace. |
| `tables.create` | `smartsuite.api.tables.create` | `write` | Create a table in a solution, with at least one field. |
| `tables.get` | `smartsuite.api.tables.get` | `read` | Read a table with its fields. Records use the slug of each field. |
| `tables.list` | `smartsuite.api.tables.list` | `read` | List the tables of the workspace or of one solution, with their fields. |
| `teams.create` | `smartsuite.api.teams.create` | `destructive` | Create a team. Its members get the access that solutions give the team. |
| `teams.list` | `smartsuite.api.teams.list` | `read` | List the teams of the workspace with their members. |
| `views.create` | `smartsuite.api.views.create` | `write` | Create a view of a table. is_private keeps it to yourself. |
| `views.createShared` | `smartsuite.api.views.createShared` | `destructive` | Create a view of a table and share it by a public link without a password. Set a password in SmartSuite itself, so it is not kept with the approval. |
| `views.listRecords` | `smartsuite.api.views.listRecords` | `read` | Read the records that a view shows, with its filter and sort. |
| `webhooks.create` | `smartsuite.api.webhooks.create` | `destructive` | Collect record changes of a solution, and ping an address of yours. If this waits for approval, the whole address is stored with the request. The ping only says that something changed: read it with webhooks.listEvents. |
| `webhooks.delete` | `smartsuite.api.webhooks.delete` | `destructive` | Delete a webhook with all events it collected. |
| `webhooks.get` | `smartsuite.api.webhooks.get` | `read` | Read one webhook with its state. |
| `webhooks.list` | `smartsuite.api.webhooks.list` | `read` | List the webhooks of a solution. SmartSuite does not sign them. |
| `webhooks.listEvents` | `smartsuite.api.webhooks.listEvents` | `read` | Read the record changes a webhook collected, with new and old values. Read them once every 7 days, or SmartSuite switches the webhook off and later deletes it. |
| `webhooks.update` | `smartsuite.api.webhooks.update` | `destructive` | Change a webhook. Send it whole, with its address: SmartSuite refuses a part, and replies show only the host of the address. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/smartsuite

## License

Apache-2.0
