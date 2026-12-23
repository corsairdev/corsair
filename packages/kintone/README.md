# @corsair-dev/kintone

Read and write Kintone records, comments, files, app settings and spaces (102 operations).

## Install

```bash
pnpm add @corsair-dev/kintone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appPreview.addFields` | `kintone.api.appPreview.addFields` | `write` | Adds fields to a form of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.addPlugins` | `kintone.api.appPreview.addPlugins` | `write` | Adds Plug-ins to an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.create` | `kintone.api.appPreview.create` | `write` | Creates a preview App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.deleteFields` | `kintone.api.appPreview.deleteFields` | `destructive` | Deletes fields from a form of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.deploy` | `kintone.api.appPreview.deploy` | `destructive` | Updates the settings of a pre-live App to the live App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getAcl` | `kintone.api.appPreview.getAcl` | `read` | Gets the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getActions` | `kintone.api.appPreview.getActions` | `read` | Gets the Action settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getAdminNotes` | `kintone.api.appPreview.getAdminNotes` | `read` | Gets notes for app administrator and their settings. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getCustomize` | `kintone.api.appPreview.getCustomize` | `read` | Gets the JavaScript and CSS Customization settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getDeployStatus` | `kintone.api.appPreview.getDeployStatus` | `read` | Gets the deployment status of the App settings for multiple Apps. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getFieldAcl` | `kintone.api.appPreview.getFieldAcl` | `read` | Gets the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getFields` | `kintone.api.appPreview.getFields` | `read` | Gets the list of fields and field settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getForm` | `kintone.api.appPreview.getForm` | `read` | Retrieves the form details of an app. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getGeneralNotifications` | `kintone.api.appPreview.getGeneralNotifications` | `read` | Gets the General Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getLayout` | `kintone.api.appPreview.getLayout` | `read` | Gets the field layout info of a form in an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getPlugins` | `kintone.api.appPreview.getPlugins` | `read` | Gets the list of Plug-ins added to an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getProcess` | `kintone.api.appPreview.getProcess` | `read` | Gets the process management settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getRecordAcl` | `kintone.api.appPreview.getRecordAcl` | `read` | Gets the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getRecordNotifications` | `kintone.api.appPreview.getRecordNotifications` | `read` | Gets the Per Record Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getReminderNotifications` | `kintone.api.appPreview.getReminderNotifications` | `read` | Gets the Reminder Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getReports` | `kintone.api.appPreview.getReports` | `read` | Gets the Graph settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getSettings` | `kintone.api.appPreview.getSettings` | `read` | Gets the description, name, icon, revision and color theme of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.getViews` | `kintone.api.appPreview.getViews` | `read` | Gets the View settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateAcl` | `kintone.api.appPreview.updateAcl` | `destructive` | Updates the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateActions` | `kintone.api.appPreview.updateActions` | `write` | Updates the Action settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateAdminNotes` | `kintone.api.appPreview.updateAdminNotes` | `write` | Update the notes for App administrators and their settings. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateCustomize` | `kintone.api.appPreview.updateCustomize` | `destructive` | Updates the JavaScript and CSS Customization settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateFieldAcl` | `kintone.api.appPreview.updateFieldAcl` | `destructive` | Updates the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateFields` | `kintone.api.appPreview.updateFields` | `write` | Updates the field settings of fields in a form of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateGeneralNotifications` | `kintone.api.appPreview.updateGeneralNotifications` | `write` | Updates the General Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateLayout` | `kintone.api.appPreview.updateLayout` | `write` | Updates the field layout info of a form in an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateProcess` | `kintone.api.appPreview.updateProcess` | `write` | Updates the process management settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateRecordAcl` | `kintone.api.appPreview.updateRecordAcl` | `destructive` | Updates the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateRecordNotifications` | `kintone.api.appPreview.updateRecordNotifications` | `write` | Updates the Per Record Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateReminderNotifications` | `kintone.api.appPreview.updateReminderNotifications` | `write` | Updates the Reminder Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateReports` | `kintone.api.appPreview.updateReports` | `write` | Updates the Graph settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateSettings` | `kintone.api.appPreview.updateSettings` | `write` | Updates the description, name, icon, revision and color theme of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `appPreview.updateViews` | `kintone.api.appPreview.updateViews` | `write` | Updates the View settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.get` | `kintone.api.apps.get` | `read` | Gets general information of an App, including the name, description, related Space, creator and updater information. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getAcl` | `kintone.api.apps.getAcl` | `read` | Gets the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getActions` | `kintone.api.apps.getActions` | `read` | Gets the Action settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getAdminNotes` | `kintone.api.apps.getAdminNotes` | `read` | Gets notes for app administrator and their settings. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getCustomize` | `kintone.api.apps.getCustomize` | `read` | Gets the JavaScript and CSS Customization settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getFieldAcl` | `kintone.api.apps.getFieldAcl` | `read` | Gets the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getFields` | `kintone.api.apps.getFields` | `read` | Gets the list of fields and field settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getForm` | `kintone.api.apps.getForm` | `read` | Retrieves the form details of an app. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getGeneralNotifications` | `kintone.api.apps.getGeneralNotifications` | `read` | Gets the General Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getLayout` | `kintone.api.apps.getLayout` | `read` | Gets the field layout info of a form in an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getPlugins` | `kintone.api.apps.getPlugins` | `read` | Gets the list of Plug-ins added to an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getProcess` | `kintone.api.apps.getProcess` | `read` | Gets the process management settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getRecordAcl` | `kintone.api.apps.getRecordAcl` | `read` | Gets the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getRecordNotifications` | `kintone.api.apps.getRecordNotifications` | `read` | Gets the Per Record Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getReminderNotifications` | `kintone.api.apps.getReminderNotifications` | `read` | Gets the Reminder Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getReports` | `kintone.api.apps.getReports` | `read` | Gets the Graph settings of the App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getSettings` | `kintone.api.apps.getSettings` | `read` | Gets the description, name, icon, revision and color theme of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.getStatistics` | `kintone.api.apps.getStatistics` | `read` | Get apps statistics. Lists each app with its record count, storage use, daily API request count, field, webhook and API token counts, space and last changes. Wide Course only (cybozu.dev); other plans answer 403 CB_NO02 "No privilege to proceed." |
| `apps.getViews` | `kintone.api.apps.getViews` | `read` | Gets the View settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.list` | `kintone.api.apps.list` | `read` | Gets general information of multiple Apps, including the name, description, related Space, creator and updater information. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.move` | `kintone.api.apps.move` | `destructive` | Changes the Space where an App belongs to. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.updateAcl` | `kintone.api.apps.updateAcl` | `destructive` | Updates the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.updateFieldAcl` | `kintone.api.apps.updateFieldAcl` | `destructive` | Updates the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `apps.updateRecordAcl` | `kintone.api.apps.updateRecordAcl` | `destructive` | Updates the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space. |
| `bulk.run` | `kintone.api.bulk.run` | `destructive` | Runs multiple API requests sequentially to multiple Apps. Pass guestSpaceId for an App or Space in a guest space. |
| `comments.create` | `kintone.api.comments.create` | `destructive` | Add a comment to a record in an App. Other users with access to the record see the comment; mentions notify the people named. Pass guestSpaceId for an App or Space in a guest space. |
| `comments.delete` | `kintone.api.comments.delete` | `destructive` | Delete a comment in a record in an app. Pass guestSpaceId for an App or Space in a guest space. |
| `comments.list` | `kintone.api.comments.list` | `read` | Retrieves multiple comments from a record in an app. Pass guestSpaceId for an App or Space in a guest space. |
| `cursors.create` | `kintone.api.cursors.create` | `read` | Adds a cursor so that large amount of records can be obtained from an App. Pass guestSpaceId for an App or Space in a guest space. |
| `cursors.delete` | `kintone.api.cursors.delete` | `destructive` | Deletes a cursor by specifying the cursor ID. Pass guestSpaceId for an App or Space in a guest space. |
| `cursors.getRecords` | `kintone.api.cursors.getRecords` | `read` | Retrieves multiple records from an App by specifying the cursor ID. Pass guestSpaceId for an App or Space in a guest space. |
| `files.download` | `kintone.api.files.download` | `read` | Downloads files from an attachment field in an app. Pass guestSpaceId for an App or Space in a guest space. |
| `files.upload` | `kintone.api.files.upload` | `write` | Uploads a file to Kintone. Pass guestSpaceId for an App or Space in a guest space. |
| `guests.add` | `kintone.api.guests.add` | `destructive` | Adds Guest users to Kintone. Kintone emails each guest an invitation. Pass guestSpaceId for an App or Space in a guest space. |
| `guests.deleteMany` | `kintone.api.guests.deleteMany` | `destructive` | Deletes a Guest user from Kintone. Pass guestSpaceId for an App or Space in a guest space. |
| `plugins.install` | `kintone.api.plugins.install` | `destructive` | Imports a plug-in into Kintone. Pass guestSpaceId for an App or Space in a guest space. |
| `plugins.list` | `kintone.api.plugins.list` | `read` | Gets the list of plug-ins imported into Kintone. Pass guestSpaceId for an App or Space in a guest space. |
| `plugins.listApps` | `kintone.api.plugins.listApps` | `read` | Gets Apps that have the specified plug-In added. Pass guestSpaceId for an App or Space in a guest space. |
| `plugins.listRequired` | `kintone.api.plugins.listRequired` | `read` | Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps. Pass guestSpaceId for an App or Space in a guest space. |
| `plugins.uninstall` | `kintone.api.plugins.uninstall` | `destructive` | Uninstalls a plug-in from the Kintone environment. Pass guestSpaceId for an App or Space in a guest space. |
| `plugins.update` | `kintone.api.plugins.update` | `destructive` | Updates an imported plug-in in Kintone. Pass guestSpaceId for an App or Space in a guest space. |
| `records.create` | `kintone.api.records.create` | `write` | Adds 1 record to an App. Pass guestSpaceId for an App or Space in a guest space. |
| `records.createMany` | `kintone.api.records.createMany` | `write` | Adds multiple records to an App. Pass guestSpaceId for an App or Space in a guest space. |
| `records.deleteMany` | `kintone.api.records.deleteMany` | `destructive` | Deletes multiple records in an app. Pass guestSpaceId for an App or Space in a guest space. |
| `records.evaluateAcl` | `kintone.api.records.evaluateAcl` | `read` | Evaluates the API users permission's for records and fields within an App. Pass guestSpaceId for an App or Space in a guest space. |
| `records.get` | `kintone.api.records.get` | `read` | Retrieves details of 1 record from an App by specifying the App ID and Record ID. Pass guestSpaceId for an App or Space in a guest space. |
| `records.list` | `kintone.api.records.list` | `read` | Retrieves details of multiple records from an App by specifying the App ID and a query string. Seen live: a `like` search can miss records written a moment earlier (right after records.createMany it counted 1 of 3 new records, and all 3 a second later); read again after a short wait. Pass guestSpaceId for an App or Space in a guest space. |
| `records.update` | `kintone.api.records.update` | `write` | Updates details of 1 record in an App by specifying its record number, or a different unique key. Pass guestSpaceId for an App or Space in a guest space. |
| `records.updateAssignees` | `kintone.api.records.updateAssignees` | `destructive` | Updates the Assignees of a Record status, that was set with the Process Management feature. Assigns the record to people under Process Management. Pass guestSpaceId for an App or Space in a guest space. |
| `records.updateMany` | `kintone.api.records.updateMany` | `write` | Updates details of multiple records in an App, by specifying their record numbers, or their unique keys. Pass guestSpaceId for an App or Space in a guest space. |
| `records.updateStatus` | `kintone.api.records.updateStatus` | `destructive` | Updates the Status of a record of an App, that was set with the Process Management feature. Moves the record along its Process Management workflow, which can assign it to other people. Pass guestSpaceId for an App or Space in a guest space. |
| `records.updateStatuses` | `kintone.api.records.updateStatuses` | `destructive` | Updates the Statuses of Multiple records of an App, that were set with the Process Management feature. Moves up to 100 records along their Process Management workflow, which can assign them to other people. Pass guestSpaceId for an App or Space in a guest space. |
| `search.run` | `kintone.api.search.run` | `read` | Searches across Kintone, including App records and Thread posts. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.createFromTemplate` | `kintone.api.spaces.createFromTemplate` | `destructive` | Creates a Space from a Space template. Adds the listed members to the new space. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.delete` | `kintone.api.spaces.delete` | `destructive` | Deletes a Space. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.get` | `kintone.api.spaces.get` | `read` | Gets information of a Space. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.getStatistics` | `kintone.api.spaces.getStatistics` | `read` | Get spaces statistics. Lists each space with its member and administrator counts, privacy, guest flag and last changes. Wide Course only (cybozu.dev); other plans answer 403 CB_NO02 "No privilege to proceed." |
| `spaces.listMembers` | `kintone.api.spaces.listMembers` | `read` | Gets the list of Space Members of a Space. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.update` | `kintone.api.spaces.update` | `destructive` | Updates the settings of a Space. isPrivate: false opens the space to every user in the Kintone environment. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.updateBody` | `kintone.api.spaces.updateBody` | `write` | Updates the body of a Space. Pass guestSpaceId for an App or Space in a guest space. |
| `spaces.updateMembers` | `kintone.api.spaces.updateMembers` | `destructive` | Updates the Members of a Space. Pass guestSpaceId for an App or Space in a guest space. |
| `threads.addComment` | `kintone.api.threads.addComment` | `destructive` | Adds a comment to a Thread of a Space. Space members see the comment; mentions notify the people named. Pass guestSpaceId for an App or Space in a guest space. |
| `threads.create` | `kintone.api.threads.create` | `destructive` | Adds a Thread in a Space. Space members see the new thread. Pass guestSpaceId for an App or Space in a guest space. |
| `threads.update` | `kintone.api.threads.update` | `write` | Updates a Thread of a Space. Pass guestSpaceId for an App or Space in a guest space. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kintone

## License

Apache-2.0
