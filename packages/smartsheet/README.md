# @corsair-dev/smartsheet

Manage Smartsheet sheets, rows, columns, reports, dashboards, workspaces, users and webhooks (182 operations).

## Install

```bash
pnpm add @corsair-dev/smartsheet
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alternateEmails.add` | `smartsheet.api.alternateEmails.add` | `destructive` | Add alternate emails. Adds one or more alternate email addresses for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise plans with this feature activated by Support can use this method. |
| `alternateEmails.delete` | `smartsheet.api.alternateEmails.delete` | `destructive` | Delete alternate email. Deletes the specified alternate email address for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method. |
| `alternateEmails.get` | `smartsheet.api.alternateEmails.get` | `read` | Get alternate email. Gets the specified alternate email. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method. |
| `alternateEmails.list` | `smartsheet.api.alternateEmails.list` | `read` | List alternate emails. Gets a list of the alternate emails for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method. |
| `alternateEmails.makePrimary` | `smartsheet.api.alternateEmails.makePrimary` | `destructive` | Make alternate email primary. Makes the specified alternate email address to become the primary email address for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method. |
| `attachments.attachToComment` | `smartsheet.api.attachments.attachToComment` | `write` | Attach file or URL to comment. Attaches a file to the comment. The URL can be any of the following: * Normal URL (attachmentType "LINK") * Box.com URL (attachmentType "BOX_COM") * Dropbox URL (attachmentType "DROPBOX") * Egnyte URL (attachmentType "EGNYTE") * Evernote URL (attachmentType "EVERNOTE") * Google Drive URL (attachmentType "GOOGLE_DRIVE") * OneDrive URL (attachmentType "ONEDRIVE") > **Important:** Smartsheet Gov allows only the following attachment types: > - BOX_COM > - FILE > - GOOGLE_DRIVE > - LINK > - ONEDRIVE > **Important:** The file size limit is 30mb. Sends the file itself; |
| `attachments.attachToRow` | `smartsheet.api.attachments.attachToRow` | `write` | Attach file or URL to row. Attaches a file to the row. The URL can be any of the following: * Normal URL (attachmentType "LINK") * Box.com URL (attachmentType "BOX_COM") * Dropbox URL (attachmentType "DROPBOX") * Egnyte URL (attachmentType "EGNYTE") * Evernote URL (attachmentType "EVERNOTE") * Google Drive URL (attachmentType "GOOGLE_DRIVE") * OneDrive URL (attachmentType "ONEDRIVE") > **Important:** Smartsheet Gov allows only the following attachment types: > - BOX_COM > - FILE > - GOOGLE_DRIVE > - LINK > - ONEDRIVE > **Important:** The file size limit is 30mb. Sends the file itself; the file |
| `attachments.attachToSheet` | `smartsheet.api.attachments.attachToSheet` | `write` | Attach file or URL to sheet. Attaches a file to the sheet. The URL can be any of the following: * Normal URL (attachmentType "LINK") * Box.com URL (attachmentType "BOX_COM") * Dropbox URL (attachmentType "DROPBOX") * Egnyte URL (attachmentType "EGNYTE") * Evernote URL (attachmentType "EVERNOTE") * Google Drive URL (attachmentType "GOOGLE_DRIVE") * OneDrive URL (attachmentType "ONEDRIVE") > **Important:** Smartsheet Gov allows only the following attachment types: > - BOX_COM > - FILE > - GOOGLE_DRIVE > - LINK > - ONEDRIVE > **Important:** The file size limit is 30mb. Sends the file itself; the |
| `attachments.delete` | `smartsheet.api.attachments.delete` | `destructive` | Delete attachment. Deletes the attachment specified in the URL. |
| `attachments.deleteVersions` | `smartsheet.api.attachments.deleteVersions` | `destructive` | Delete all versions. Deletes all versions of the attachment corresponding to the specified attachmentId. For attachments with multiple versions, this effectively deletes the attachment from the object that it’s attached to. |
| `attachments.get` | `smartsheet.api.attachments.get` | `read` | Get attachment. Fetches a temporary URL that allows you to download an attachment. The urlExpiresInMillis attribute tells you how long the URL is valid. |
| `attachments.listOnDiscussion` | `smartsheet.api.attachments.listOnDiscussion` | `read` | List discussion attachments. Gets a list of all attachments that are in the discussion. > **Note:** For pagination guidance, refer to Pagination. |
| `attachments.listOnRow` | `smartsheet.api.attachments.listOnRow` | `read` | List row attachments. Gets a list of all attachments that are on the row, including row and discussion-level attachments. > **Note:** For pagination guidance, refer to Pagination. |
| `attachments.listOnSheet` | `smartsheet.api.attachments.listOnSheet` | `read` | List attachments. Gets a list of all attachments that are on the sheet, including sheet, row, and discussion-level attachments. > **Note:** For pagination guidance, refer to Pagination. |
| `attachments.listVersions` | `smartsheet.api.attachments.listVersions` | `read` | List versions. Gets a list of all versions of the given attachmentId in order from newest to oldest. > **Note:** For pagination guidance, refer to Pagination. |
| `attachments.uploadVersion` | `smartsheet.api.attachments.uploadVersion` | `write` | Attach new version. Uploads a new version of a file to a sheet or row. This operation can be performed using a simple upload or a multipart upload. Sends the file itself; the file name goes in Content-Disposition. |
| `automationRules.delete` | `smartsheet.api.automationRules.delete` | `destructive` | Delete an automation rule. Deletes an automation rule. |
| `automationRules.get` | `smartsheet.api.automationRules.get` | `read` | Get an automation rule. Returns the specified automation rule, including any action values. |
| `automationRules.list` | `smartsheet.api.automationRules.list` | `read` | List all automation rules. Returns all automation rules associated with the specified sheet. Multistep workflows are not returned via the API. |
| `automationRules.update` | `smartsheet.api.automationRules.update` | `write` | Update an automation rule. Updates an existing automation rule. When sending an AutomationRule, you must always specify **action.type** and it must match the existing rule type. |
| `cells.addImage` | `smartsheet.api.cells.addImage` | `write` | Add image to cell. Uploads an image to the specified cell within a sheet. |
| `cells.getHistory` | `smartsheet.api.cells.getHistory` | `read` | List cell history. Gets the cell modification history. > **Note:** Fetching cell history is resource-intensive and is limited to **30 requests per minute per API token**. |
| `columns.add` | `smartsheet.api.columns.add` | `write` | Add columns. Inserts one or more columns into the specified sheet. > **Note:** This operation can also be performed using a simple upload or a multipart upload. |
| `columns.delete` | `smartsheet.api.columns.delete` | `destructive` | Delete column. Deletes the specified column. |
| `columns.get` | `smartsheet.api.columns.get` | `read` | Get column. Gets the definition of the specified column. > **Note:** If you need to get the values of individual cells within the column, use Get sheet or Get row. |
| `columns.list` | `smartsheet.api.columns.list` | `read` | List columns. Gets a list of all columns belonging to the specified sheet. > **Note:** For pagination guidance, refer to Pagination. |
| `columns.update` | `smartsheet.api.columns.update` | `write` | Update column. Updates properties of the column, moves the column, or renames the column. > **Important:** > > - You cannot change the `type` of a Primary Column. |
| `comments.create` | `smartsheet.api.comments.create` | `write` | Create a comment. Adds a comment to a discussion. To create a comment with an attachment please use "multipart/form-data" content type. |
| `comments.delete` | `smartsheet.api.comments.delete` | `destructive` | Delete a comment. Deletes the comment specified in the URL. |
| `comments.get` | `smartsheet.api.comments.get` | `read` | Get a comment. Gets the comment specified by commentId. |
| `comments.update` | `smartsheet.api.comments.update` | `write` | Edit a comment. Updates the text of a comment. NOTE: Only the user that created the comment is permitted to update it. |
| `contacts.get` | `smartsheet.api.contacts.get` | `read` | Get contact. Gets the specified contact. |
| `contacts.list` | `smartsheet.api.contacts.list` | `read` | List contacts. Gets a list of the user's Smartsheet contacts. > **Note:** For pagination guidance, refer to Pagination. |
| `crossSheetReferences.create` | `smartsheet.api.crossSheetReferences.create` | `write` | Create cross-sheet references. Adds a cross-sheet reference between two sheets and defines the data range for formulas. Each distinct data range requires a new cross-sheet reference. |
| `crossSheetReferences.get` | `smartsheet.api.crossSheetReferences.get` | `read` | Get cross-sheet reference. Gets the cross-sheet reference specified in the URL. |
| `crossSheetReferences.list` | `smartsheet.api.crossSheetReferences.list` | `read` | List cross-sheet references. Lists all cross-sheet references for the sheet. > **Note:** For pagination guidance, refer to Pagination. |
| `dashboards.copy` | `smartsheet.api.dashboards.copy` | `write` | Copy dashboard. Creates a copy of the specified dashboard. |
| `dashboards.delete` | `smartsheet.api.dashboards.delete` | `destructive` | Delete dashboard. Deletes the dashboard specified in the URL. |
| `dashboards.get` | `smartsheet.api.dashboards.get` | `read` | Get Dashboard. Gets the specified dashboard. |
| `dashboards.getPath` | `smartsheet.api.dashboards.getPath` | `read` | Get dashboard path. Gets the hierarchical path of the dashboard, showing its location within folders and workspace, if workspace-level access is provided |
| `dashboards.getPublishStatus` | `smartsheet.api.dashboards.getPublishStatus` | `read` | Get dashboard publish status. Gets the dashboard 'publish' settings. |
| `dashboards.list` | `smartsheet.api.dashboards.list` | `read` | List dashboards. Gets a list of all dashboards that the user has access to. > **Note:** For pagination guidance, refer to Token-based pagination. |
| `dashboards.move` | `smartsheet.api.dashboards.move` | `write` | Move dashboard. Moves the specified dashboard to a new location. |
| `dashboards.setPublishStatus` | `smartsheet.api.dashboards.setPublishStatus` | `destructive` | Set dashboard publish status. Publishes or unpublishes a dashboard. |
| `dashboards.update` | `smartsheet.api.dashboards.update` | `write` | Update dashboard. Updates (renames) the specified dashboard. |
| `dataClassification.getSettings` | `smartsheet.api.dataClassification.getSettings` | `read` | Get classification settings. > **Who can use this?** > > **Plans:** Enterprise (requires Smartsheet Safeguard), Platinum Advance Gets the classification settings for a plan, including published classification labels, guidelines, manual change permissions, and downgrade approval configuration. Provide either `planId`, or both `assetType` and `assetId`: - To get the settings for a plan, send `planId`. |
| `discussions.create` | `smartsheet.api.discussions.create` | `write` | Create discussion. Creates a new discussion on a sheet. To create a discussion with an attachment please use "multipart/form-data" content type. |
| `discussions.createOnRow` | `smartsheet.api.discussions.createOnRow` | `write` | Create a discussion on a row. Creates a new discussion on a row. To create a discussion with an attachment please use "multipart/form-data" content type. |
| `discussions.delete` | `smartsheet.api.discussions.delete` | `destructive` | Delete a discussion. Deletes the discussion specified in the URL. |
| `discussions.get` | `smartsheet.api.discussions.get` | `read` | Get discussion. Gets the discussion specified by discussionId. |
| `discussions.list` | `smartsheet.api.discussions.list` | `read` | List discussions. Gets a list of all discussions associated with the specified sheet. Remember that discussions are containers for the conversation thread. |
| `discussions.listOnRow` | `smartsheet.api.discussions.listOnRow` | `read` | List discussions with a row. Gets a list of all discussions associated with the specified row. Remember that discussions are containers for the conversation thread. |
| `events.list` | `smartsheet.api.events.list` | `read` | List events. Fetches events for System Admin users. This includes actions such as creating, updating, loading, deleting, and more of items such as sheets, reports, dashboards, attachments, and users in your Smartsheet organization account. |
| `events.listFiltered` | `smartsheet.api.events.listFiltered` | `read` | List filtered events. Fetches events related to given sheets and workspaces for non-admin users. See Event types for the complete event listing, details, and example objects. |
| `favorites.add` | `smartsheet.api.favorites.add` | `write` | Add favorites. Adds one or more favorite items for the current user. This operation supports both single-object and bulk semantics. |
| `favorites.delete` | `smartsheet.api.favorites.delete` | `destructive` | Delete favorite. Deletes a single favorite from the user's list of favorite items by type and ID. |
| `favorites.deleteMany` | `smartsheet.api.favorites.deleteMany` | `destructive` | Delete multiple favorites. Deletes all favorites with the same type for the user. |
| `favorites.get` | `smartsheet.api.favorites.get` | `read` | Is favorite. Checks whether an item has been tagged as a favorite for the current user by type and ID. |
| `favorites.list` | `smartsheet.api.favorites.list` | `read` | Get favorites. Gets a list of all of the user's favorite items. > **Note:** For pagination guidance, refer to Pagination. |
| `folders.copy` | `smartsheet.api.folders.copy` | `write` | Copy folder. Copies a folder. > **Important:** This operation doesn't copy cell history. |
| `folders.createFolder` | `smartsheet.api.folders.createFolder` | `write` | Create folder. Creates a new folder inside an existing folder. |
| `folders.delete` | `smartsheet.api.folders.delete` | `destructive` | Delete folder. Deletes a folder. |
| `folders.getMetadata` | `smartsheet.api.folders.getMetadata` | `read` | Get folder metadata. Gets the metadata of a folder. |
| `folders.getPath` | `smartsheet.api.folders.getPath` | `read` | Get folder path. Gets the hierarchical path of the folder, showing its location within folders and workspace, if workspace-level access is provided |
| `folders.listChildren` | `smartsheet.api.folders.listChildren` | `read` | List folder children. Retrieves a paginated list of immediate child resources within a specified folder. **Key Characteristics** - **Shallow representation:** It returns metadata for the direct children only, rather than the full content or nested sub-structures. |
| `folders.move` | `smartsheet.api.folders.move` | `write` | Move folder. Moves a folder. |
| `folders.update` | `smartsheet.api.folders.update` | `write` | Update folder. Updates a folder. |
| `groups.addMembers` | `smartsheet.api.groups.addMembers` | `destructive` | Add group members. Adds one or more members to a group. **_This operation supports both single-object and bulk semantics. |
| `groups.create` | `smartsheet.api.groups.create` | `write` | Add group. Creates a new group. **_This operation is only available to group administrators and system administrators._** |
| `groups.delete` | `smartsheet.api.groups.delete` | `destructive` | Delete group. Deletes the group specified in the URL. **_This operation is only available to group administrators and system administrators._** |
| `groups.get` | `smartsheet.api.groups.get` | `read` | Get group. Gets information about an array of Group Members for the group specified in the URL. |
| `groups.list` | `smartsheet.api.groups.list` | `read` | List org groups. Gets a list of all groups in an organization account. To fetch the members of an individual group, use the Get Group operation. |
| `groups.removeMember` | `smartsheet.api.groups.removeMember` | `destructive` | Delete group members. Removes a member from a group. **_This operation is only available to group administrators and system administrators._** |
| `groups.update` | `smartsheet.api.groups.update` | `write` | Update group. Updates the Group specified in the URL. **_This operation is only available to group administrators and system administrators._** |
| `images.listUrls` | `smartsheet.api.images.listUrls` | `read` | List image URLs. Posts an array of Image Url objects that can be used to retrieve the specified cell images. |
| `proofs.attachFile` | `smartsheet.api.proofs.attachFile` | `write` | Attach file to proof. Attaches a file to the proof. > **Important:** The file size limit is 30mb. |
| `proofs.create` | `smartsheet.api.proofs.create` | `write` | Create proof. Creates a proof on a row. |
| `proofs.createDiscussion` | `smartsheet.api.proofs.createDiscussion` | `write` | Create proof discussion. Creates a discussion on a proof. |
| `proofs.createVersion` | `smartsheet.api.proofs.createVersion` | `write` | Create proof version. Creates a proof version. Proof ID must be for the original proof. Sends the file itself; the file name goes in Content-Disposition. |
| `proofs.delete` | `smartsheet.api.proofs.delete` | `destructive` | Delete proof. Deletes the proof including all versions. The proofId must be for the original version. |
| `proofs.deleteRequests` | `smartsheet.api.proofs.deleteRequests` | `destructive` | Delete proof requests. Deletes all proof requests in a proof. |
| `proofs.deleteVersion` | `smartsheet.api.proofs.deleteVersion` | `destructive` | Delete proof version. Deletes a proof version. Proof ID must be a current version proof ID. |
| `proofs.get` | `smartsheet.api.proofs.get` | `read` | Get proof. Gets the proof specified in the URL. Returns the proof, which is optionally populated with discussion and attachment objects. |
| `proofs.list` | `smartsheet.api.proofs.list` | `read` | List proofs. Gets a list of all proofs for a given sheet. > **Note:** For pagination guidance, refer to Pagination. |
| `proofs.listAttachments` | `smartsheet.api.proofs.listAttachments` | `read` | List proof attachments. Gets a list of all attachments that are in the proof, excluding discussion-level attachments in the proof. > **Note:** For pagination guidance, refer to Pagination. |
| `proofs.listDiscussions` | `smartsheet.api.proofs.listDiscussions` | `read` | List proof discussions. Gets a list of all discussions that are in the proof. > **Note:** For pagination guidance, refer to Pagination. |
| `proofs.listRequestActions` | `smartsheet.api.proofs.listRequestActions` | `read` | List proof request actions. Gets a summarized list of all request actions associated with the specified proof. > **Note:** For pagination guidance, refer to Pagination. |
| `proofs.listVersions` | `smartsheet.api.proofs.listVersions` | `read` | List proof versions. Gets a list of all versions of the given proofId in order from newest to oldest. > **Note:** For pagination guidance, refer to Pagination. |
| `proofs.sendRequests` | `smartsheet.api.proofs.sendRequests` | `destructive` | Create proof request. Creates a proof request. |
| `proofs.update` | `smartsheet.api.proofs.update` | `write` | Update proof status. Sets the proof status as either complete or incomplete. |
| `reports.addColumns` | `smartsheet.api.reports.addColumns` | `write` | Add report columns. Add columns to a report specified by a report ID. The source sheet columns are matched in these ways: - [`type`, `title`] for **regular columns** - [`type`, `systemColumnType`] for **system columns** - [`type=TEXT_NUMBER`, `sheetNameColumn=true`] for the special **sheet name report column** **Note:** All indexes of the columns must be equal. |
| `reports.addScope` | `smartsheet.api.reports.addScope` | `write` | Add report scope. Adds source sheets for inclusion in the specified report by specifying individual sheets or their parent workspaces. Specifying a workspace creates a dynamic scope—-the report automatically includes all sheets in that workspace and updates whenever sheets are added or removed from it. |
| `reports.create` | `smartsheet.api.reports.create` | `write` | Create report. Creates a new report from scratch in the specified destination, using the provided scope, columns and report definition. |
| `reports.delete` | `smartsheet.api.reports.delete` | `destructive` | Delete report. Deletes a report based on the specified ID |
| `reports.deleteColumn` | `smartsheet.api.reports.deleteColumn` | `destructive` | Delete report column. Deletes the specified column from the report. > **Note:** The primary column in row reports and the sheet name column in summary reports cannot be deleted. |
| `reports.get` | `smartsheet.api.reports.get` | `read` | Get report. Gets a report based on the specified ID |
| `reports.getColumn` | `smartsheet.api.reports.getColumn` | `read` | Get report column. Gets the specified column in the report. |
| `reports.getDefinition` | `smartsheet.api.reports.getDefinition` | `read` | Get report definition. Gets the definition (filters, grouping criteria, summarizing criteria, and sorting criteria) for the specified report. |
| `reports.getPath` | `smartsheet.api.reports.getPath` | `read` | Get report path. Gets the hierarchical path of the report, showing its location within folders and workspace, if workspace-level access is provided |
| `reports.getPublishStatus` | `smartsheet.api.reports.getPublishStatus` | `read` | Gets a report's publish settings. Get a Report's publish settings based on the specified ID |
| `reports.getScope` | `smartsheet.api.reports.getScope` | `read` | List report scope. Lists the scope (source sheets and workspaces) for the specified report. > **Note:** For pagination guidance, refer to Token-based pagination. |
| `reports.list` | `smartsheet.api.reports.list` | `read` | List reports. List all Reports accessible to the user. > **Note:** For pagination guidance, refer to Pagination. |
| `reports.listColumns` | `smartsheet.api.reports.listColumns` | `read` | List report columns. Lists the columns for the specified report. > **Note:** For pagination guidance, refer to Token-based pagination. |
| `reports.removeScope` | `smartsheet.api.reports.removeScope` | `destructive` | Remove report scope. Removes source sheets from the specified report by specifying individual sheets or their parent workspaces. |
| `reports.sendEmail` | `smartsheet.api.reports.sendEmail` | `destructive` | Send report via email. Sends the report as a PDF attachment via email to the designated recipients |
| `reports.setPublishStatus` | `smartsheet.api.reports.setPublishStatus` | `destructive` | Set a report's publish status. Sets the publish status of the report and returns the new status, including the URL of any enabled publishing. |
| `reports.updateColumn` | `smartsheet.api.reports.updateColumn` | `write` | Update report column. Updates the specified column in the report. |
| `reports.updateDefinition` | `smartsheet.api.reports.updateDefinition` | `write` | Update report definition. Create or entirely replace the definition for the specified report. |
| `rows.add` | `smartsheet.api.rows.add` | `write` | Add rows. Inserts one or more rows into the sheet specified in the URL. If you want to insert the rows in any position but the default, use location-specifiers (that is, `toTop`, `toBottom`, `parentId`, `siblingId`, `above`, `indent`, `outdent`). |
| `rows.copy` | `smartsheet.api.rows.copy` | `write` | Copy rows to another sheet. Copies rows from the sheet specified in the URL to (the bottom of) another sheet. |
| `rows.deleteMany` | `smartsheet.api.rows.deleteMany` | `destructive` | Delete rows. Deletes one or more rows from the sheet specified in the URL. |
| `rows.get` | `smartsheet.api.rows.get` | `read` | Get row. Gets the sheet row specified by the sheet and row IDs. |
| `rows.move` | `smartsheet.api.rows.move` | `write` | Move rows to another sheet. Moves rows from the sheet specified in the URL to (the bottom of) another sheet. |
| `rows.sendEmail` | `smartsheet.api.rows.sendEmail` | `destructive` | Send rows via email. Sends one or more rows via email. |
| `rows.sort` | `smartsheet.api.rows.sort` | `write` | Sort rows in sheet. Sorts the rows of a sheet, either in ascending or descending order. |
| `rows.update` | `smartsheet.api.rows.update` | `write` | Update rows. Updates cell values in the specified rows, expands/collapses the specified rows, or modifies the position of specified rows (including indenting/outdenting). For detailed information about changing row positions, see location-specifier attributes. |
| `search.run` | `smartsheet.api.search.run` | `read` | Search everything. Searches all sheets that the user can access, for the specified text. > **Important:** If you have't used the public API in a while, we will need to provision your data. |
| `serverInfo.get` | `smartsheet.api.serverInfo.get` | `read` | Gets application constants. |
| `shares.create` | `smartsheet.api.shares.create` | `destructive` | Share asset. Shares an asset with the specified users and/or groups. **One (and only one) of the following is required (alongside accessLevel)**: - email - groupId |
| `shares.delete` | `smartsheet.api.shares.delete` | `destructive` | Delete asset share. Deletes the share for a specified asset. |
| `shares.get` | `smartsheet.api.shares.get` | `read` | Get asset share. Retrieves a specific share for the specified asset. |
| `shares.list` | `smartsheet.api.shares.list` | `read` | List asset shares. Retrieves a list of all users and groups to whom the specified asset is shared, and their access level. This operation supports query string parameters for pagination of results. |
| `shares.update` | `smartsheet.api.shares.update` | `destructive` | Update asset share. Updates the share for a specified asset. > **Note:** This operation doesn't support asset ownership transfer. |
| `sheets.copy` | `smartsheet.api.sheets.copy` | `write` | Copy sheet. Creates a copy of the specified sheet. By default, the copy includes only the sheet structure. |
| `sheets.createInFolder` | `smartsheet.api.sheets.createInFolder` | `write` | Create sheet in folder. Creates a sheet from scratch or from the specified template in the specified folder. |
| `sheets.createInWorkspace` | `smartsheet.api.sheets.createInWorkspace` | `write` | Create sheet in workspace. Creates a sheet from scratch or from the specified template at the top-level of the specified workspace. For subfolders, use Create Sheet in Folder. |
| `sheets.delete` | `smartsheet.api.sheets.delete` | `destructive` | Delete sheet. Deletes the sheet specified in the URL. |
| `sheets.get` | `smartsheet.api.sheets.get` | `read` | Get sheet. Gets a sheet in the format specified, based on the sheet Id. |
| `sheets.getPath` | `smartsheet.api.sheets.getPath` | `read` | Get sheet path. Gets the hierarchical path of the sheet, showing its location within folders and workspace, if workspace-level access is provided |
| `sheets.getPublishStatus` | `smartsheet.api.sheets.getPublishStatus` | `read` | Get sheet publish status. Gets the sheet's 'Publish' settings. |
| `sheets.getVersion` | `smartsheet.api.sheets.getVersion` | `read` | Get sheet version. Gets the sheet version without loading the entire sheet. The following actions increment sheet version: * add/modify cell value * add/modify discussion/comment * add/modify row * add/remove/update version attachment * cell updated via cell link * change formatting |
| `sheets.importIntoFolder` | `smartsheet.api.sheets.importIntoFolder` | `write` | Import sheet into folder. Imports CSV or XLSX data into a new sheet in the specified folder. Note the following: * Both sheetName and the file name must use ASCII characters. |
| `sheets.importIntoWorkspace` | `smartsheet.api.sheets.importIntoWorkspace` | `write` | Import sheet into workspace. Imports CSV or XLSX data into a new sheet in the specified workspace. Note the following: * Both sheetName and the file name must use ASCII characters. |
| `sheets.list` | `smartsheet.api.sheets.list` | `read` | List sheets. Lists sheets that the user has access to. The list contains an abbreviated Sheet object for each sheet. |
| `sheets.listOrg` | `smartsheet.api.sheets.listOrg` | `read` | List org sheets. Gets a summarized list of all sheets owned by the members of the organization account. > **Who can use this operation?** > > **Permissions:** System Admin * **_You may use the query string parameter numericDates with a value of true to enable strict parsing of dates in numeric format. |
| `sheets.move` | `smartsheet.api.sheets.move` | `write` | Move sheet. Moves the specified sheet to a new location. When a sheet that is shared to one or more users and/or groups is moved into or out of a workspace, those sheet-level shares are preserved. |
| `sheets.search` | `smartsheet.api.sheets.search` | `read` | Search sheet. Gets a list of the user's search results in a sheet, based on a query. The list contains an abbreviated row object for each query-matching row in the sheet. |
| `sheets.sendEmail` | `smartsheet.api.sheets.sendEmail` | `destructive` | Send sheet via email. Sends the sheet as a PDF attachment via email to the designated recipients. |
| `sheets.setDataClassification` | `smartsheet.api.sheets.setDataClassification` | `write` | Set sheet data classification. > **Who can use this?** > > **Plans:** Enterprise (requires Smartsheet Safeguard), Platinum Advance > **Permissions:** Sheet admin Sets or updates the data classification on a sheet. The value must match one of the classification labels a plan admin has published in Admin Center. |
| `sheets.setPublishStatus` | `smartsheet.api.sheets.setPublishStatus` | `destructive` | Set sheet publish status. Sets the publish status of the sheet and returns the new status, including the URLs of any enabled publishings. |
| `sheets.update` | `smartsheet.api.sheets.update` | `write` | Update sheet. Updates the sheet specified in the URL. To modify sheet contents, see Add Rows, Update Rows, Add Columns, and Update Column. |
| `summaryFields.add` | `smartsheet.api.summaryFields.add` | `write` | Add summary fields. Creates one or more summary fields for the specified sheet. |
| `summaryFields.addImage` | `smartsheet.api.summaryFields.addImage` | `write` | Add image to sheet summary. Adds an image to the summary field. |
| `summaryFields.deleteMany` | `smartsheet.api.summaryFields.deleteMany` | `destructive` | Delete summary fields. Deletes summary fields from the specified sheet. |
| `summaryFields.getSummary` | `smartsheet.api.summaryFields.getSummary` | `read` | Get sheet summary. Returns object containing array of summary fields. Allows for pagination of results. |
| `summaryFields.list` | `smartsheet.api.summaryFields.list` | `read` | Get summary fields. Returns object containing array of summary fields. > **Note:** For pagination guidance, refer to Pagination. |
| `summaryFields.update` | `smartsheet.api.summaryFields.update` | `write` | Update summary fields. Updates the summary fields for the given sheet. |
| `updateRequests.delete` | `smartsheet.api.updateRequests.delete` | `destructive` | Delete an update request. Terminates the future scheduled delivery of the update request specified in the URL. |
| `updateRequests.deleteSent` | `smartsheet.api.updateRequests.deleteSent` | `destructive` | Delete sent update request. Deletes the specified sent update request. **Delete operation is supported only when the specified sent update request is in the pending status. |
| `updateRequests.get` | `smartsheet.api.updateRequests.get` | `read` | Get an update request. Gets the specified update request for the sheet that has a future schedule. The rowIds and columnIds in the returned UpdateRequest object represent the list at the time the update request was created or last modified. |
| `updateRequests.getSent` | `smartsheet.api.updateRequests.getSent` | `read` | Get sent update request. Gets the specified sent update request on the sheet. |
| `updateRequests.list` | `smartsheet.api.updateRequests.list` | `read` | List update requests. Gets a summarized list of all update requests that have future schedules associated with the specified sheet. Only the following fields are returned in the response: * **id** * **ccMe** * **createdAt** * **message** * **modifiedAt** * **schedule** * **sendTo** * **sentBy** * **subject** > **Note:** For pagination guidance, refer to Pagination. |
| `updateRequests.listSent` | `smartsheet.api.updateRequests.listSent` | `read` | Lists sent update requests. Lists summarized sent update requests on the sheet. For comprehensive details on a sent update request, refer to Get sent update request. |
| `updateRequests.send` | `smartsheet.api.updateRequests.send` | `destructive` | Create an update request. Creates an update request for the specified rows within the sheet. An email notification (containing a link to the update request) is sent to the specified recipients according to the specified schedule. |
| `updateRequests.update` | `smartsheet.api.updateRequests.update` | `destructive` | Update an update request. Changes the specified update request for the sheet. **Making changes to update requests that do not have future scheduled delivery is not allowed.** The UpdateRequest object in the request body must specify one or more of the following attributes: * **ccMe:** Boolean * **columnIds:** number[] * **includeAttachments:** Boolean * **includeDiscussions:** Boolean * **message:** string * **schedule:** Schedule object * **sendTo:** Recipient[] * **subject:** string If an error occurs because the request specified one or more *alternate email addresses*, please retry using t |
| `users.add` | `smartsheet.api.users.add` | `destructive` | Add user. Adds a user to the organization account. > **Who can use this operation?** > > **Permissions:** System Admin If successful, and user auto provisioning (UAP) is on, and user matches the auto provisioning rules, user is added to the org. |
| `users.deactivate` | `smartsheet.api.users.deactivate` | `destructive` | Deactivate user. Deactivates the user associated with the current Smartsheet plan, blocking the user from using Smartsheet in any way. Deactivating a user does not affect their existing permissions on owned or shared items. |
| `users.downgrade` | `smartsheet.api.users.downgrade` | `destructive` | Downgrade user. Downgrades the user associated with the specified Smartsheet plan. Downgrading a user does not affect their existing permissions on owned or shared items. |
| `users.get` | `smartsheet.api.users.get` | `read` | Get user. Gets the user specified in the URL. For **System Admins**, the following UserProfile attributes are included in the response): * `admin` * `customWelcomeScreenViewed` (only returned when an Enterprise user has viewed the Custom Welcome Screen) * `groupAdmin` * `lastLogin` (only returned if the user has logged in) * `licensedSheetCreator` * `resourceViewer` * `sheetCount` (**Sunset**) - The `sheetCount` attribute now holds the value `-1` and is included only if the retrieved user's `status` is `ACTIVE`. |
| `users.getMe` | `smartsheet.api.users.getMe` | `read` | Get current user. Gets the current user. For **System Admins**, the following UserProfile attributes are included in the response: * `customWelcomeScreenViewed` (only included when an Enterprise user has viewed the Custom Welcome Screen) * `lastLogin` (only included if the user has logged in) * `sheetCount` (**Sunset**) - The `sheetCount` attribute now holds the value `-1` and is included only if the retrieved user's `status` is `ACTIVE`. |
| `users.list` | `smartsheet.api.users.list` | `read` | List users. Gets a list of users in the organization account. To filter by email, use the optional email query string parameter to specify a list of users' email addresses. |
| `users.listPlans` | `smartsheet.api.users.listPlans` | `read` | List user plans. List plans to which the user belongs. > **Note:** For pagination guidance, refer to Token-based pagination. |
| `users.reactivate` | `smartsheet.api.users.reactivate` | `write` | Reactivate user. Reactivates the user associated with the current Smartsheet plan, restoring the user's access to Smartsheet, owned items, and shared items. Optionally, with Enterprise Plan Manager (EPM) enabled, you can specify the ID of a user within your managed plan hierarchy. |
| `users.remove` | `smartsheet.api.users.remove` | `destructive` | Remove user from organization. Removes the user from your organization. > **Who can use this operation?** > > **Permissions:** System Admin > **Important:** To remove a user from your plan, refer to Remove user from plan. |
| `users.removeFromPlan` | `smartsheet.api.users.removeFromPlan` | `destructive` | Remove user from plan. Deactivates the user's membership to the plan. In the plan, the user maintains ownership of items but has read-only access to those items and shared items. |
| `users.update` | `smartsheet.api.users.update` | `write` | Update user. Updates attributes of the specified user. > **Who can use this operation?** > > **Permissions:** System Admin. |
| `users.updateProfileImage` | `smartsheet.api.users.updateProfileImage` | `write` | Update user profile image. Uploads an image to the user profile. Uploading a profile image differs from Adding an Image to a Cell in the following ways: * A **Content-Length** header is not required * Allowable file types are limited to: gif, jpg, and png * Maximum file size is determined by the following rules: * If you have not defined a custom size and the image is larger than 1050 x 1050 pixels, Smartsheet scales the image down to 1050 x 1050 * If you have defined a custom size, Smartsheet uses that as the file size max * If the image is not square, Smartsheet uses a solid color to pad the |
| `users.upgrade` | `smartsheet.api.users.upgrade` | `destructive` | Upgrade user. Upgrades the user associated with the specified Smartsheet plan. A user can be upgraded to the following seat types: * GUEST - only external users can be upgraded to this seat type. |
| `webhooks.create` | `smartsheet.api.webhooks.create` | `write` | Create webhook. Creates a new Webhook. > **Important:** On creation, a webhook is inactive by default. |
| `webhooks.delete` | `smartsheet.api.webhooks.delete` | `destructive` | Delete webhook. Permanently deletes the specified webhook. > **Important:** This operation permanently deletes the webhook. |
| `webhooks.get` | `smartsheet.api.webhooks.get` | `read` | Get webhook. Gets a matching webhook based on the specified ID. |
| `webhooks.list` | `smartsheet.api.webhooks.list` | `read` | List webhooks. Gets the list of all *webhooks* that the user owns (if a user-generated token was used to make the request) or the list of all webhooks associated with the third-party app (if a third-party app made the request). Items in the response are ordered by API creation date (most recent first). |
| `webhooks.resetSharedSecret` | `smartsheet.api.webhooks.resetSharedSecret` | `destructive` | Reset shared secret. Resets the shared secret for the specified webhook. You can improve security by using this operation to rotate an API client webhooks' shared secrets at periodic intervals. |
| `webhooks.update` | `smartsheet.api.webhooks.update` | `write` | Update webhook. Updates the matching Webhook. > **Important:** If you set `enabled` to `true`, the behavior and result depend on the webhook's `status` and may trigger a webhook verification or, in some cases, cause an error. |
| `workspaces.copy` | `smartsheet.api.workspaces.copy` | `write` | Copy workspace. Copies a workspace. To copy elements beyond the workspace structure, use the `include` query parameter. |
| `workspaces.create` | `smartsheet.api.workspaces.create` | `write` | Create workspace. Creates a new workspace. |
| `workspaces.createFolder` | `smartsheet.api.workspaces.createFolder` | `write` | Create folder in workspace. Creates a new folder in the workspace. |
| `workspaces.delete` | `smartsheet.api.workspaces.delete` | `destructive` | Delete workspace. Deletes a workspace. |
| `workspaces.getMetadata` | `smartsheet.api.workspaces.getMetadata` | `read` | Get workspace metadata. Gets the metadata of a workspace. |
| `workspaces.list` | `smartsheet.api.workspaces.list` | `read` | List workspaces. Retrieves a list of workspaces that the user has access to. It returns metadata for the workspaces only and doesn't include nested sub-structures. |
| `workspaces.listChildren` | `smartsheet.api.workspaces.listChildren` | `read` | List workspace children. Retrieves a paginated list of immediate child resources within a specified workspace. **Key Characteristics** - **Shallow representation:** It returns metadata for the direct children only, rather than the full content or nested sub-structures. |
| `workspaces.update` | `smartsheet.api.workspaces.update` | `write` | Update workspace. Updates a workspace. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/smartsheet

## License

Apache-2.0
