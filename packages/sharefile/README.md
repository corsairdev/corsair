# @corsair-dev/sharefile

Manage ShareFile V3 folders, files, groups, user access, metadata and secure shares.

## Install

```bash
pnpm add @corsair-dev/sharefile
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessControls.clone` | `sharefile.api.accessControls.clone` | `destructive` | Recursively clones multiple access controls for multiple principals in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients. |
| `accessControls.create` | `sharefile.api.accessControls.create` | `destructive` | Creates a new Access Controls entry for a given Item. Access controls can only define a single Principal, which can be either a Group or User. The 'Principal' element is specified as an object - you should populate either the URL or the ID reference. If CanDownload is set to true, CanView will automatically be set to true. If CanDownload is set to false, CanDelete will be set to false. In order for a user/group to be able to manage permissions, they must be able to upload, download, and delete. Otherwise it will be set to false. This endpoint can return an AsyncOperation if the request is to be fulfilled asynchronously This operation can change access to shared content or notify the affected recipients. |
| `accessControls.delete` | `sharefile.api.accessControls.delete` | `destructive` | Deletes an AccessControl entry by itemID and principalID. This method does not return any object, a 204 (No Content) response indicates success. This operation can change access to shared content or notify the affected recipients. |
| `accessControls.deleteMany` | `sharefile.api.accessControls.deleteMany` | `destructive` | Delete multiple access controls in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients. |
| `accessControls.deleteManyForPrincipal` | `sharefile.api.accessControls.deleteManyForPrincipal` | `destructive` | Delete multiple access controls for principal in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients. |
| `accessControls.get` | `sharefile.api.accessControls.get` | `read` | Retrieves a single Access Control entry for a given Item and Principal. |
| `accessControls.list` | `sharefile.api.accessControls.list` | `read` | Retrieves the Access Control List for a given Item. |
| `accessControls.setMany` | `sharefile.api.accessControls.setMany` | `destructive` | All the AccessControls are created or updated for a single Item identified by the Item id in the URI. AccessControl.Item Ids are not allowed. If an AccessControl doesn't specify NotifyUser or NotifyMessage property their values are inherited from the corresponding top-level properties. The Principal can be identified by Id or Email (Users). If a User with the specified email does not exist it will be created. Defaults for NotifyUser and Recursive are false. See AccessControlsBulkParams for other details. This operation can change access to shared content or notify the affected recipients. |
| `accessControls.setManyForPrincipal` | `sharefile.api.accessControls.setManyForPrincipal` | `destructive` | Update multiple access controls for a single principal in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients. |
| `accessControls.update` | `sharefile.api.accessControls.update` | `destructive` | Updates an existing Access Controls of a given Item. The Principal element cannot be modified, it is provided in the Body to identity the AccessControl element to be modified. You can provide an ID, Email or URL on the Principal object. This endpoint can return an AsyncOperation if the request is to be fulfilled asynchronously This operation can change access to shared content or notify the affected recipients. |
| `accounts.get` | `sharefile.api.accounts.get` | `read` | Retrieves information about the Account defined in the call subdomain. |
| `accounts.getAddressBook` | `sharefile.api.accounts.getAddressBook` | `read` | Retrieves an address book from the account. Address Books are the contacts of Employees and Clients, maintained on a personal or account-wide basis (shared). |
| `accounts.getBranding` | `sharefile.api.accounts.getBranding` | `read` | Retrievs Branding information about the subdomain account. This operation does not require authentication. |
| `accounts.getClients` | `sharefile.api.accounts.getClients` | `read` | Retrieves the list of Clients in the Account. Clients are restricted users of an Account, that can receive and send files to Employees, but have no other permissions besides basic sharing with Employees. |
| `accounts.getEmployees` | `sharefile.api.accounts.getEmployees` | `read` | Retrieves the list of Employees in the Account Employees are named users in the Account. |
| `accounts.getFolderAccessControlDomains` | `sharefile.api.accounts.getFolderAccessControlDomains` | `read` | Retrieve the list of domains that are allowed or disallowed to have access to folders. Whether the list is an allow or disallow list is configured by the AccessControlType property. |
| `accounts.getOutlookInformation` | `sharefile.api.accounts.getOutlookInformation` | `read` | Get Outlook Information in the connected ShareFile account. |
| `accounts.getPreferences` | `sharefile.api.accounts.getPreferences` | `read` | Get Account Preferences in the connected ShareFile account. |
| `accounts.getProductDefaults` | `sharefile.api.accounts.getProductDefaults` | `read` | Get Account Product Defaults in the connected ShareFile account. |
| `asyncOperations.cancel` | `sharefile.api.asyncOperations.cancel` | `write` | Cancels a single Async operation record. |
| `asyncOperations.cancelBatch` | `sharefile.api.asyncOperations.cancelBatch` | `write` | Cancel an Async Operation batch - all unfinished Async Operation records in that batch will be moved to Cancelled state. |
| `asyncOperations.delete` | `sharefile.api.asyncOperations.delete` | `destructive` | Cancels a single Async operation record (same as /Cancel). |
| `asyncOperations.get` | `sharefile.api.asyncOperations.get` | `read` | Retrieve a single Async Op record by ID. |
| `asyncOperations.getGetBatch` | `sharefile.api.asyncOperations.getGetBatch` | `read` | Retrieves an AsyncOperation containing batch progress by Operation Batch ID. |
| `asyncOperations.getGetByBatch` | `sharefile.api.asyncOperations.getGetByBatch` | `read` | Retrieves all AsyncOperations on the specified batch. |
| `asyncOperations.getGetByFolder` | `sharefile.api.asyncOperations.getGetByFolder` | `read` | Retrieves all AsyncOperations associated with the calling user and the Item ID. |
| `capabilities.list` | `sharefile.api.capabilities.list` | `read` | Retrieves the capability list of a given provider. |
| `favoriteFolders.delete` | `sharefile.api.favoriteFolders.delete` | `destructive` | Removes a favorite folder from a user's list. |
| `favoriteFolders.get` | `sharefile.api.favoriteFolders.get` | `read` | Retrieve a single Favorite Folder from a give user. |
| `favoriteFolders.getForItem` | `sharefile.api.favoriteFolders.getForItem` | `read` | Retrieves a Favorite Folder representation of a given parent Item. |
| `favoriteFolders.getForUser` | `sharefile.api.favoriteFolders.getForUser` | `read` | Retrieves a single Favorite Folder. |
| `favoriteFolders.list` | `sharefile.api.favoriteFolders.list` | `read` | Retrieves the list of Favorite folders for a given user. |
| `favorites.create` | `sharefile.api.favorites.create` | `write` | Alias and DisplayPostion are not mandatory, the API assigns them if not provided. |
| `favorites.delete` | `sharefile.api.favorites.delete` | `destructive` | Remove the given Favorite Item for a User in the connected ShareFile account. |
| `favorites.get` | `sharefile.api.favorites.get` | `read` | Get a single Favorite Item for a User with a given streamid of the Item in the connected ShareFile account. |
| `favorites.list` | `sharefile.api.favorites.list` | `read` | Get a list of all Favorite Items marked by the user in the connected ShareFile account. |
| `favorites.replace` | `sharefile.api.favorites.replace` | `write` | The DisplayPosition and Alias for each Item should be unique. |
| `folders.create` | `sharefile.api.folders.create` | `write` | Creates a new Folder. The POST body must contain the serialized object. For top-level folders, use Items/Folder. The Zone object may only be provided for top-level folders. The Zone object must contain a zone ID. |
| `folderTemplates.delete` | `sharefile.api.folderTemplates.delete` | `destructive` | Removes a folder template. |
| `folderTemplates.get` | `sharefile.api.folderTemplates.get` | `read` | Returns folder template with the specified ID. |
| `folderTemplates.list` | `sharefile.api.folderTemplates.list` | `read` | Returns all folder templates for the current account. |
| `groupContacts.addMany` | `sharefile.api.groupContacts.addMany` | `write` | Adds a list of contacts to a group The contact list may contain either contact ID (same as User ID) or Email. |
| `groupContacts.list` | `sharefile.api.groupContacts.list` | `read` | Retrieves the Contacts navigation property of a Group. |
| `groupContacts.removeMany` | `sharefile.api.groupContacts.removeMany` | `destructive` | Removes contacts from a group The contact list may contain either contact ID (same as User ID) or Email. This method will ignore missing references in the provided list - i.e., if an email in the contacts list is not present in the group, it will be ignored. The method will not enforce that ID and Email match inside a single Contact instance: Id will be looked up first, then Email. |
| `groups.create` | `sharefile.api.groups.create` | `write` | Creates a new group. The Post body must include the specification of the group. |
| `groups.delete` | `sharefile.api.groups.delete` | `destructive` | Removes a single Group by id. |
| `groups.get` | `sharefile.api.groups.get` | `read` | Retrives a single Group by id. |
| `groups.list` | `sharefile.api.groups.list` | `read` | Retrieves all Distribution Groups this user has permissions to View in this account. |
| `groups.listForUser` | `sharefile.api.groups.listForUser` | `read` | Returns all groups the user is associated. This is currently limited to the authenticated user. |
| `groups.update` | `sharefile.api.groups.update` | `write` | Updates an existing group. This operation will ignore the provided clients list. Use the \\Contacts navigation link to add/remove elements from a group. |
| `itemChildren.list` | `sharefile.api.itemChildren.list` | `read` | Handler for the Children navigation property of a given Item. A 302 redirection is returned if the folder is a SymbolicLink. The redirection will enumerate the children of the remote connector. |
| `items.checkIn` | `sharefile.api.items.checkIn` | `write` | Unlock a locked file. This operation is only implemented in Sharepoint providers (/sp). |
| `items.checkOut` | `sharefile.api.items.checkOut` | `write` | Locks a file. This operation is only implemented in Sharepoint providers (/sp). |
| `items.checkPreviewable` | `sharefile.api.items.checkPreviewable` | `read` | Check if Items would be previewable when created with a specific Parent in the connected ShareFile account. |
| `items.copy` | `sharefile.api.items.copy` | `write` | Copies an item to a new target Folder. If the target folder is in another zone, the operation will return an AsyncOperation record instead. Clients may query the /AsyncOperation Entity to determine operation progress and result. |
| `items.delete` | `sharefile.api.items.delete` | `destructive` | Removes an item in the connected ShareFile account. |
| `items.deleteMany` | `sharefile.api.items.deleteMany` | `destructive` | All items in bulk delete must be children of the same parent, identified in the URI. |
| `items.discardCheckout` | `sharefile.api.items.discardCheckout` | `destructive` | Discards the existing lock on the file This operation is only implemented in Sharepoint providers (/sp). |
| `items.get` | `sharefile.api.items.get` | `read` | Returns a single Item. Special Id's:home, favorites, allshared, connectors, box, top. home - Return home folder. favorites - Return parent favorite item; use .../Items(favorites)/Children to get the favorite folders. allshared - Return parent Shared Folders item; use .../Items(allshared)/Children to get the shared folders. connectors - Return parent Connectors item; use .../Items(connectors)/Children to get indiviual connectors. box - Return the FileBox folder. top - Returns the Top item; use .../Items(top)/Children to get the home, favorites, and shared folders as well as the connectors. |
| `items.getBreadcrumbs` | `sharefile.api.items.getBreadcrumbs` | `read` | Retrieves the path from an item from the root. The return list is a Feed of Items, with the top-level folder at the first position. If this item is in a Connection path, the breadcrumbs may contain URL reference back to the parent account - and the Item in the feed will contain just the URL reference. |
| `items.getByDlpStatus` | `sharefile.api.items.getByDlpStatus` | `read` | Get Items by Data Loss Prevention scan status in the connected ShareFile account. |
| `items.getByPath` | `sharefile.api.items.getByPath` | `read` | Retrieves an item from its path. The path is of format /foldername/foldername/filename This call may redirect the client to another API provider, if the path contains a symbolic link. |
| `items.getByRelativePath` | `sharefile.api.items.getByRelativePath` | `read` | Retrieves an item from its path, relative to the provided ID. The path is of format /foldername/foldername/filename This call may redirect the client to another API provider, if the path contains a symbolic link. |
| `items.getChildren` | `sharefile.api.items.getChildren` | `read` | Retrieves the Symbolic Links of the provided Connector Group type. Connector Groups define classes of external data connectors - such as SharePoint, Network Shares. Symbolic Links represent a single Connector point to such classes - for example, a single SharePoint site, or a network share drive. |
| `items.getDeletedChildren` | `sharefile.api.items.getDeletedChildren` | `read` | Get a collection of recoverable/deleted items in a folder in the connected ShareFile account. |
| `items.getHome` | `sharefile.api.items.getHome` | `read` | Returns home folder for current user. Note that home folders are not available for client users, or if the account doesn't have the "My Files & Folders" feature enabled. |
| `items.getInfo` | `sharefile.api.items.getInfo` | `read` | Returns the effective Access Controls for the current authenticated user for the selected folder - i.e., the resulting set of Access Controls for the Item/User context. |
| `items.getParent` | `sharefile.api.items.getParent` | `read` | Retrieves the Parent navigation property of a single Item. |
| `items.getTree` | `sharefile.api.items.getTree` | `read` | Retrieves a folder list structure tailored for TreeView navigation - used by clients to create folder trees for specific operations. This operation will enforce a specific $select and $expand operators. You can provide additional $expand, for example Children, which is not added by default. The $select operator will apply to the expanded objects as well. You can also specify additional $select elements. [swagger-compliant]. |
| `items.getUserDeletedItems` | `sharefile.api.items.getUserDeletedItems` | `read` | Get a collection of recoverable/deleted items for a user in the connected ShareFile account. |
| `items.search` | `sharefile.api.items.search` | `read` | Search for Items matching the criteria of the query parameter. |
| `items.searchAdvanced` | `sharefile.api.items.searchAdvanced` | `read` | Search for Items matching the criteria of the query parameter. Paging.PageNumber and Paging.PageSize are deprecated. Default values for Paging.Count is 50 and Paging.Skip is 0. |
| `items.searchAdvancedSimple` | `sharefile.api.items.searchAdvancedSimple` | `read` | Search for Items matching the criteria of the query parameter. Paging.PageNumber and Paging.PageSize are deprecated. |
| `items.searchInFolder` | `sharefile.api.items.searchInFolder` | `read` | Search for Items matching the criteria of the query parameter. |
| `items.update` | `sharefile.api.items.update` | `write` | Updates an Item object. Please note that for a Folder, the Name and FileName properties must be consistent. If a new Name is provided, the FileName will also be updated with the new name, and viceversa. If both Name and FileName are provided, FileName is disregarded and Name will be used to update both properties. |
| `itemVersions.list` | `sharefile.api.itemVersions.list` | `read` | Retrieves the versions of a given Stream. The ID parameter must be a StreamID, otherwise an empty list is returned. StreamID is a property of all Items, representing the "Stream", ie., the collection of all versions of a file. In contrast, an Item ID represents a single version of a file. For example, when users upload or modify an existing file, a new Item is created with the same StreamID. All default Item enumerations return only the latest version of a given stream. Use this method to retrieve previous versions of a given stream. This method carries a default OData $top parameter of 20. If more versions are required, specify the $top query option with the desired parameter. |
| `links.create` | `sharefile.api.links.create` | `write` | Creates a new Link in the connected ShareFile account. |
| `links.update` | `sharefile.api.links.update` | `write` | Updates a Link object. |
| `metadata.delete` | `sharefile.api.metadata.delete` | `destructive` | Deletes a single Metadata entry that has a specified Name for a given Item. Fails if an entry with the given name doesn't exist for this Item. |
| `metadata.deleteForItem` | `sharefile.api.metadata.deleteForItem` | `destructive` | Deletes a single Metadata entry that has a specified Name for a given Item. Fails if an entry with the given name doesn't exist for this Item. |
| `metadata.get` | `sharefile.api.metadata.get` | `read` | Retrieves a single Metadata entry that has a given Name for a given Item. Note:. |
| `metadata.list` | `sharefile.api.metadata.list` | `read` | Retrieves the Metadata List for a given Item. |
| `notes.create` | `sharefile.api.notes.create` | `write` | Creates a new Note in the connected ShareFile account. |
| `notes.update` | `sharefile.api.notes.update` | `write` | Updates a Note object. |
| `reports.get` | `sharefile.api.reports.get` | `read` | Returns a single report specified by id. The Records property is expandable. |
| `reports.getGetJsonData` | `sharefile.api.reports.getGetJsonData` | `read` | Get the JSON data for a report. |
| `reports.getRecent` | `sharefile.api.reports.getRecent` | `read` | Returns the most recent reports run for the current account. 10 reports are returned unless otherwise specified. |
| `reports.getRecord` | `sharefile.api.reports.getRecord` | `read` | Returns a single record. |
| `reports.getRecords` | `sharefile.api.reports.getRecords` | `read` | Returns all records for a single report. |
| `reports.getRecurring` | `sharefile.api.reports.getRecurring` | `read` | Returns all recurring reports for the current account. |
| `reports.list` | `sharefile.api.reports.list` | `read` | Returns all the reports configured for the current account. By expanding the Records property, a list of all ReportRecords can be accessed as well. |
| `shareItems.get` | `sharefile.api.shareItems.get` | `read` | Retrieve a single Item in the Send Share. |
| `shareItems.list` | `sharefile.api.shareItems.list` | `read` | Retrieve the list of Items (files and folders) in the Send Share. |
| `shareRecipients.create` | `sharefile.api.shareRecipients.create` | `destructive` | Creates a Recipient User for a Share that requires user information This operation can change access to shared content or notify the affected recipients. |
| `shareRecipients.deleteAlias` | `sharefile.api.shareRecipients.deleteAlias` | `destructive` | Deletes a share alias for the specified share ID and user email. This removes the user's access to the share. This operation can change access to shared content or notify the affected recipients. |
| `shareRecipients.get` | `sharefile.api.shareRecipients.get` | `read` | Retrieve a single Share Recipient identified by the alias id. |
| `shareRecipients.list` | `sharefile.api.shareRecipients.list` | `read` | Retrieve the list of Recipients in the share. Recipients represent the target users of the Share, containing access information, such as number of times that user downloaded files from the share. Each Recipient is identified by an Alias, which is an unique ID given to each user - allowing tracking of downloads for non-authenticated users. |
| `shares.create` | `sharefile.api.shares.create` | `destructive` | Creates a new Send or Request Share. Expiration date: - if not specified the default is 30 days - "9999-12-31" disables share expiration. This operation can change access to shared content or notify the affected recipients. |
| `shares.delete` | `sharefile.api.shares.delete` | `destructive` | Removes an existing Share This operation can change access to shared content or notify the affected recipients. |
| `shares.get` | `sharefile.api.shares.get` | `read` | Retrieve a single Share entity. Public share access will now require authentication for programmatic access for better security. If the Share is expired the endpoint will respond with 404 Not Found, unless `includeExpired` is set to true. The creator of the Share will fetch an expired Share, regardless of the `includeExpired` value. |
| `shares.getInbox` | `sharefile.api.shares.getInbox` | `read` | Retrieve all outstanding Shares in the inbox. |
| `shares.list` | `sharefile.api.shares.list` | `read` | Retrieve all outstanding Shares of the authenticated user. |
| `shares.request` | `sharefile.api.shares.request` | `destructive` | Sends an Email to the specified list of addresses, containing a link to upload to the specified folder. The default number of expiration days is 30. Setting it to -1 disables share expiration. Note that the Emails parameter expectd an array of strings, rather than nested JSON objects. This operation can change access to shared content or notify the affected recipients. |
| `shares.resend` | `sharefile.api.shares.resend` | `destructive` | Resends an Email to the specified list of addresses, containing a link to a Send or Request Share This operation can change access to shared content or notify the affected recipients. |
| `shares.send` | `sharefile.api.shares.send` | `destructive` | Sends an Email to the specified list of addresses, containing a link to the specified Items. The default number of expiration days is 30. Setting it to -1 disables share expiration. Note that the Emails and Items parameters expect an array of strings, rather than nested JSON objects. This operation can change access to shared content or notify the affected recipients. |
| `shares.update` | `sharefile.api.shares.update` | `destructive` | Modifies an existing Share. If Items are specified they are added to the share by default. If appendItemsFeed is set to false, the specified Items will replace any existing ones instead. This operation can change access to shared content or notify the affected recipients. |
| `users.createClient` | `sharefile.api.users.createClient` | `destructive` | Creates a new Client User and associates it to an Account. |
| `users.delete` | `sharefile.api.users.delete` | `destructive` | Removes an user in the connected ShareFile account. |
| `users.getAllSharedFolders` | `sharefile.api.users.getAllSharedFolders` | `read` | Retrieve the list of shared folders the authenticated user has access to. |
| `users.getAllSharedFoldersForUsers` | `sharefile.api.users.getAllSharedFoldersForUsers` | `read` | Retrieve the list of shared folders the specified user has access to. |
| `users.getBox` | `sharefile.api.users.getBox` | `read` | Get User's FileBox children in the connected ShareFile account. |
| `users.getCurrent` | `sharefile.api.users.getCurrent` | `read` | Retrieve a single user, by ID or email, or the currently authenticated user. A user can retrieve another user when * (1) The current user has AdminManageEmployees role * OR * (2) The current user has CanManageUsers role and the other user is a client. Users without these permissions can retrieve minimal user info from the endpoint https://account.sf-api.com/sf/v3/Users. |
| `users.getFileBox` | `sharefile.api.users.getFileBox` | `read` | Get User's FileBox folder in the connected ShareFile account. |
| `users.getHomeFolder` | `sharefile.api.users.getHomeFolder` | `read` | Returns a user's home folder. |
| `users.getInbox` | `sharefile.api.users.getInbox` | `read` | Retrieve all outstanding Shares in the inbox. |
| `users.getInboxMetadata` | `sharefile.api.users.getInboxMetadata` | `read` | Returns metadata of the inbox. |
| `users.getNetworkShareConnectors` | `sharefile.api.users.getNetworkShareConnectors` | `read` | Retrieve the connector folders that are associated with a network share service. |
| `users.getPreferences` | `sharefile.api.users.getPreferences` | `read` | Retrieves the User preferences record - all user-selected prefernces, such as timezone, time format, sort preferences, etc. |
| `users.getSentMessages` | `sharefile.api.users.getSentMessages` | `read` | Returns sent messages for the given user. |
| `users.getSharepointConnectors` | `sharefile.api.users.getSharepointConnectors` | `read` | Retrieve the connector folders that are associated with a sharepoint service. |
| `users.getTopFolders` | `sharefile.api.users.getTopFolders` | `read` | Get User's top Folder in the connected ShareFile account. |
| `users.getTopFoldersForUsers` | `sharefile.api.users.getTopFoldersForUsers` | `read` | Retrieve the top-level folders for this user. This method requires the account to be in the new UI model of "My Files", "Shared", "Connectors", "Favorites" tab - otherwise it will return an empty list (new UX model is the default since May 2013). |
| `users.me` | `sharefile.api.users.me` | `read` | Get Current User Info in the connected ShareFile account. |
| `users.resendWelcome` | `sharefile.api.users.resendWelcome` | `destructive` | Resends the 'welcome' email to the given user. This endpoint has been deprecated in favor of "Send Welcome Notification," but it will continue to be supported in the current version of the Api. |
| `users.sendWelcome` | `sharefile.api.users.sendWelcome` | `destructive` | Sends a Welcome email to the given User. An optional custom message can be added to the standard email. |
| `users.update` | `sharefile.api.users.update` | `destructive` | Modifies an existing user object. |
| `webhookSubscriptions.create` | `sharefile.api.webhookSubscriptions.create` | `destructive` | The above example subscribes `https://webhook.com` endpoint to be called when a File Upload, Update, Download or Delete event happened for folder `fo123`. Note: Context Resource Id is required for all but the account context. The MasterAdmin role is required to create account context subscriptions. |
| `webhookSubscriptions.delete` | `sharefile.api.webhookSubscriptions.delete` | `destructive` | Deletes a WebhookSubscription based on id in the connected ShareFile account. |
| `webhookSubscriptions.get` | `sharefile.api.webhookSubscriptions.get` | `read` | Gets a WebhookSubscription based on id in the connected ShareFile account. |
| `webhookSubscriptions.list` | `sharefile.api.webhookSubscriptions.list` | `read` | Gets all webhook subscriptions for the current user in the connected ShareFile account. |
| `workflows.get` | `sharefile.api.workflows.get` | `read` | Get a workflow by id in the connected ShareFile account. |
| `workflows.getInitiated` | `sharefile.api.workflows.getInitiated` | `read` | Restrictions: * Skip must be a multiple of 25. * Top must be 25. It's preferred to not supply this. * Sort is only supported for LastUpdatedDate and Due. |
| `workflows.getLink` | `sharefile.api.workflows.getLink` | `read` | Only the latest version of each major browser is supported. |
| `workflows.getShared` | `sharefile.api.workflows.getShared` | `read` | Restrictions: * Skip must be a multiple of 25. * Top must be 25. It's preferred to not supply this. * Sort is only supported for LastUpdatedDate and Due. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 12 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sharefile

## License

Apache-2.0
