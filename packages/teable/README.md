# @corsair-dev/teable

Read and change the tables, records, fields, views, comments and automations in Teable.

## Install

```bash
pnpm add @corsair-dev/teable
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `teable.api.account.get` | `read` | Read the user this connection acts as. |
| `automations.delete` | `teable.api.automations.delete` | `destructive` | Delete an automation. |
| `automations.get` | `teable.api.automations.get` | `read` | Read one automation with its steps. The settings of the steps are left out, because they can hold tokens and passwords. |
| `automations.getRun` | `teable.api.automations.getRun` | `read` | Read the steps of one run with their status, output and error. The input of each step is left out, because it can hold tokens and passwords. An output can hold one too, if the step fetched it. |
| `automations.list` | `teable.api.automations.list` | `read` | List the automations of a project and whether they are on. The settings of the steps are left out, because they can hold tokens and passwords. |
| `automations.listRuns` | `teable.api.automations.listRuns` | `read` | List the runs of an automation, newest first. |
| `automations.rerun` | `teable.api.automations.rerun` | `destructive` | Run a failed automation run again. Steps such as emails are sent again, unless it starts after them. |
| `automations.setActive` | `teable.api.automations.setActive` | `destructive` | Turn an automation on or off. When it is on it runs by itself and can send messages. Turning it on also publishes its unpublished changes. |
| `bases.create` | `teable.api.bases.create` | `write` | Create an empty project in a space. |
| `bases.delete` | `teable.api.bases.delete` | `destructive` | Move a project and all its tables to the trash. Restoring it is only possible in the Teable app. |
| `bases.duplicate` | `teable.api.bases.duplicate` | `destructive` | Copy a project into a space. Everyone in that space can open the copy, with the records if you include them. |
| `bases.get` | `teable.api.bases.get` | `read` | Read one project. |
| `bases.getPermissions` | `teable.api.bases.getPermissions` | `read` | Read what this connection may do in a project. |
| `bases.list` | `teable.api.bases.list` | `read` | List every project (base) the account can open, with its space and role. |
| `bases.listCollaborators` | `teable.api.bases.listCollaborators` | `read` | List the people and departments that can open a project, with their roles. |
| `bases.listInSpace` | `teable.api.bases.listInSpace` | `read` | List the projects in one space. |
| `bases.listUsers` | `teable.api.bases.listUsers` | `read` | List the users of a project with their IDs, for user fields and mentions. |
| `bases.update` | `teable.api.bases.update` | `write` | Change the name or icon of a project. |
| `comments.addReaction` | `teable.api.comments.addReaction` | `destructive` | React to a comment with an emoji. Teable notifies its author. |
| `comments.count` | `teable.api.comments.count` | `read` | Count the comments on several records. |
| `comments.create` | `teable.api.comments.create` | `destructive` | Comment on a record. Teable notifies the people who follow or are mentioned in the comments of the record, by email too if they have that on. |
| `comments.delete` | `teable.api.comments.delete` | `destructive` | Delete your own comment. |
| `comments.follow` | `teable.api.comments.follow` | `write` | Get notified about comments on a record. |
| `comments.list` | `teable.api.comments.list` | `read` | List the comments on a record. |
| `comments.removeReaction` | `teable.api.comments.removeReaction` | `write` | Take back your reaction to a comment. |
| `comments.unfollow` | `teable.api.comments.unfollow` | `write` | Stop notifications about comments on a record. |
| `comments.update` | `teable.api.comments.update` | `destructive` | Replace the text of your own comment. Teable notifies the people who follow or are mentioned in the comments of the record, by email too if they have that on. |
| `dashboards.create` | `teable.api.dashboards.create` | `write` | Create an empty dashboard. |
| `dashboards.delete` | `teable.api.dashboards.delete` | `destructive` | Delete a dashboard with its charts. The tables stay. |
| `dashboards.get` | `teable.api.dashboards.get` | `read` | Read one dashboard with its layout and the charts on it. |
| `dashboards.list` | `teable.api.dashboards.list` | `read` | List the dashboards of a project. |
| `dashboards.rename` | `teable.api.dashboards.rename` | `write` | Rename a dashboard. |
| `fields.convert` | `teable.api.fields.convert` | `destructive` | Change the type or settings of a field. Values that do not fit the new type are lost. Send the whole field: settings you leave out go back to their defaults, and a select option that is missing from choices disappears from every record. It takes no aiConfig, so an AI field can lose its AI setup. |
| `fields.create` | `teable.api.fields.create` | `write` | Add a field to a table. An aiConfig is not accepted here, because it fills cells with paid AI. |
| `fields.delete` | `teable.api.fields.delete` | `destructive` | Remove a field and its values from every record. |
| `fields.duplicate` | `teable.api.fields.duplicate` | `write` | Copy a field with its values. |
| `fields.fillWithAi` | `teable.api.fields.fillWithAi` | `destructive` | Fill an AI field for the records of a table or view. It uses the AI credits of the space and can replace values. mode emptyOnly leaves filled cells alone. |
| `fields.get` | `teable.api.fields.get` | `read` | Read one field. |
| `fields.list` | `teable.api.fields.list` | `read` | List the fields of a table with their types, IDs and settings. |
| `fields.listDependents` | `teable.api.fields.listDependents` | `read` | List the fields, views and automations that use the given fields, before you delete them. |
| `fields.stopFill` | `teable.api.fields.stopFill` | `write` | Stop an AI fill that is running on a field. |
| `fields.update` | `teable.api.fields.update` | `write` | Change the name or description of a field. A new name breaks requests that use the old one. |
| `folders.create` | `teable.api.folders.create` | `write` | Create a folder in a project. |
| `folders.delete` | `teable.api.folders.delete` | `destructive` | Delete a folder. It can move every table, dashboard and automation in it to the trash, also ones you cannot see. The reference of Teable says they move up one level, its server says they go to the trash. Move them out first with nodes.move. |
| `folders.rename` | `teable.api.folders.rename` | `write` | Rename a folder. The folder ID is resourceId in nodes.list. |
| `nodes.get` | `teable.api.nodes.get` | `read` | Read one item of the project tree. |
| `nodes.list` | `teable.api.nodes.list` | `read` | List the tables, dashboards, automations, apps and folders of a project in one flat list. |
| `nodes.move` | `teable.api.nodes.move` | `destructive` | Move an item into a folder, or place it before or after another one. In a folder that has a public link, it can become public too. |
| `notifications.send` | `teable.api.notifications.send` | `destructive` | Send an in-app notification to the person who signed in. It works for OAuth apps only. |
| `records.clickButton` | `teable.api.records.clickButton` | `destructive` | Press a button field. It starts the automation behind the button, which can send messages or change data. |
| `records.create` | `teable.api.records.create` | `write` | Add up to 1,000 records. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it. |
| `records.delete` | `teable.api.records.delete` | `destructive` | Delete one record. The Teable reference calls this permanent. trash.listItems shows whether it can still be restored. |
| `records.deleteMany` | `teable.api.records.deleteMany` | `destructive` | Delete the named records. The Teable reference calls this permanent. trash.listItems shows whether they can still be restored. |
| `records.duplicate` | `teable.api.records.duplicate` | `write` | Copy a record. If a user field has notifications on, Teable tells each person in the copied record, by email too. Automations of the table can run on it. |
| `records.fillWithAi` | `teable.api.records.fillWithAi` | `destructive` | Fill one cell of an AI field. It uses the AI credits of the space and replaces the value. |
| `records.get` | `teable.api.records.get` | `read` | Read one record. |
| `records.getHistory` | `teable.api.records.getHistory` | `read` | List the changes of one record with the values before and after. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `records.list` | `teable.api.records.list` | `read` | List records, filtered, sorted and searched. A filter on a field that does not exist is ignored, so check the field ID before you change or delete what this returns. Page with skip, or with nextCursor from extra. A take of more than 100 is refused for personal access tokens made since September 10, 2026. |
| `records.listFieldUsers` | `teable.api.records.listFieldUsers` | `read` | List the people chosen in a user field across the table. |
| `records.listHistory` | `teable.api.records.listHistory` | `read` | List the changes of all records in a table with the values before and after. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `records.resetButton` | `teable.api.records.resetButton` | `write` | Set the click count of a button field back to zero, so it can be pressed again. |
| `records.submitForm` | `teable.api.records.submitForm` | `destructive` | Send in a form view as a person would. It adds a record and runs the automations that wait for the form, which can send messages. |
| `records.update` | `teable.api.records.update` | `write` | Change some fields of a record. Fields you leave out keep their values. A list, such as a multiple select or several links, is replaced as a whole. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it. |
| `records.updateMany` | `teable.api.records.updateMany` | `write` | Change some fields of several records at once. Fields you leave out keep their values. A list, such as a multiple select or several links, is replaced as a whole. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it. |
| `records.uploadAttachment` | `teable.api.records.uploadAttachment` | `write` | Add a file to an attachment field of a record. It is added after the files that are already there. Automations of the table can run on it. |
| `records.upsert` | `teable.api.records.upsert` | `destructive` | Sync records from another source by a unique field, such as an order number. Records without a match are created. For a match, update overwrites the fields you send, ignore skips it, and error refuses the whole request. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it. |
| `routines.activate` | `teable.api.routines.activate` | `destructive` | Turn on an AI routine. It then runs on its schedule, uses AI credits and can change data. |
| `routines.get` | `teable.api.routines.get` | `read` | Read one AI routine. |
| `routines.getRun` | `teable.api.routines.getRun` | `read` | Read one run of an AI routine. |
| `routines.list` | `teable.api.routines.list` | `read` | List the AI routines of a project with their schedule and status. |
| `routines.listRuns` | `teable.api.routines.listRuns` | `read` | List the runs of an AI routine, newest first. |
| `routines.pause` | `teable.api.routines.pause` | `destructive` | Pause an AI routine. Its scheduled runs stop. |
| `routines.runNow` | `teable.api.routines.runNow` | `destructive` | Run an AI routine now. It uses AI credits and can change data. |
| `spaces.create` | `teable.api.spaces.create` | `write` | Create a space. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.delete` | `teable.api.spaces.delete` | `destructive` | Move a space with all its projects to the trash. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.invite` | `teable.api.spaces.invite` | `destructive` | Invite people to a space by email. They get access to all its projects, and a new seat can cost money. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.list` | `teable.api.spaces.list` | `read` | List the spaces the account belongs to. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.listCollaborators` | `teable.api.spaces.listCollaborators` | `read` | List the people and departments of a space with their roles. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.removeCollaborator` | `teable.api.spaces.removeCollaborator` | `destructive` | Take a person or department out of a space. They lose access to its projects. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.rename` | `teable.api.spaces.rename` | `write` | Rename a space. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.search` | `teable.api.spaces.search` | `read` | Find projects, tables, views, fields, records and automations by name in a space. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `spaces.setRole` | `teable.api.spaces.setRole` | `destructive` | Change the role of a person or department in a space. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `tables.create` | `teable.api.tables.create` | `write` | Create a table, with fields, views and first records if you send them. Without fields Teable adds its default ones. |
| `tables.delete` | `teable.api.tables.delete` | `destructive` | Move a table with its records to the trash. trash.restore brings it back while Teable keeps it. Fields in other tables that link to it are converted: tables.listDependents names them. |
| `tables.duplicate` | `teable.api.tables.duplicate` | `write` | Copy a table, with or without its records. |
| `tables.get` | `teable.api.tables.get` | `read` | Read one table. |
| `tables.getPermissions` | `teable.api.tables.getPermissions` | `read` | Read what this connection may do with a table, its views, fields and records. |
| `tables.list` | `teable.api.tables.list` | `read` | List the tables of a project. |
| `tables.listDependents` | `teable.api.tables.listDependents` | `read` | List the fields in other tables that would break or change if this table were deleted. |
| `tables.rename` | `teable.api.tables.rename` | `write` | Change the name of a table. |
| `tables.setDescription` | `teable.api.tables.setDescription` | `write` | Change the description of a table. null removes it. |
| `tables.setIcon` | `teable.api.tables.setIcon` | `write` | Change the icon of a table. null removes it. |
| `totals.countByGroup` | `teable.api.totals.countByGroup` | `read` | Count records per group, such as per status. A filter on a field that does not exist is ignored, and every record counts. |
| `totals.countRecords` | `teable.api.totals.countRecords` | `read` | Count the records of a table or view, with a filter if you send one. A filter on a field that does not exist is ignored, and every record counts. |
| `totals.get` | `teable.api.totals.get` | `read` | Calculate sums, averages, counts and other totals of fields, for the whole table or per group. A filter on a field that does not exist is ignored, and every record counts. |
| `trash.listItems` | `teable.api.trash.listItems` | `read` | List what is in the trash of a project (tables and more) or of a table (records, fields, views). |
| `trash.listRecords` | `teable.api.trash.listRecords` | `read` | List the deleted records in one trash item. |
| `trash.restore` | `teable.api.trash.restore` | `destructive` | Put something from the trash back where it was. Restoring brings back its records, links and automations. |
| `views.create` | `teable.api.views.create` | `write` | Create a view. It starts private to the project: views.share makes a public link. |
| `views.delete` | `teable.api.views.delete` | `destructive` | Delete a view. The records stay. |
| `views.duplicate` | `teable.api.views.duplicate` | `write` | Copy a view. The copy has no public link, even if the original has one. |
| `views.get` | `teable.api.views.get` | `read` | Read one view with its filter, sort, grouping and columns. |
| `views.list` | `teable.api.views.list` | `read` | List the views of a table. |
| `views.refreshShare` | `teable.api.views.refreshShare` | `destructive` | Give the public link of a view a new address. Everyone needs the new link, and the old one should stop working. Check that it does if that is why you change it. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `views.rename` | `teable.api.views.rename` | `write` | Change the name of a view. |
| `views.setColumns` | `teable.api.views.setColumns` | `destructive` | Show, hide, order or resize fields in a view. A field you make visible also appears on a public link to the view. |
| `views.setDescription` | `teable.api.views.setDescription` | `write` | Change the description of a view. |
| `views.setFilter` | `teable.api.views.setFilter` | `destructive` | Replace the filter of a view. null removes it, which shows every record. People who use the view, and a public link to it, see the change at once. |
| `views.setGrouping` | `teable.api.views.setGrouping` | `write` | Replace the grouping of a view. null removes it. |
| `views.setLocked` | `teable.api.views.setLocked` | `write` | Lock a view so that others cannot change its setup, or unlock one that someone locked on purpose. |
| `views.setSort` | `teable.api.views.setSort` | `write` | Replace the sort of a view. null removes it. |
| `views.share` | `teable.api.views.share` | `destructive` | Make a public link for a view. Anyone with the link can see its records. The page is https://app.teable.ai/share/ followed by the shareId and /view. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `views.unshare` | `teable.api.views.unshare` | `destructive` | Turn off the public link of a view. OAuth apps cannot ask for this right, so it needs a personal access token. |
| `views.updateShare` | `teable.api.views.updateShare` | `destructive` | Change what the public link of a view allows. Settings you leave out stay, the password too: the plugin reads them first, because Teable would clear them. Teable can not refuse an outdated change, so two changes at the same moment can undo each other: make one at a time, and look at the result with views.get when others work on the link. includeHiddenField shows hidden fields to anyone with the link. Without a password, anyone with the link can open it. OAuth apps cannot ask for this right, so it needs a personal access token. |

## Auth

Your own Teable OAuth app by default. Use `teable({ authType: 'managed' })` to let people sign in with Teable through Corsair Hub, with no app to register, or `teable({ authType: 'api_key' })` for a personal access token.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/teable

## License

Apache-2.0
