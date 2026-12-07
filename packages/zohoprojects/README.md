# @corsair-dev/zohoprojects

Zoho Projects API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohoprojects
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `approvers.getDefaultApprover` | `zohoprojects.api.approvers.getDefaultApprover` | `read` | Retrieve the default approver of the user in a project. |
| `approvers.updateDefaultApprover` | `zohoprojects.api.approvers.updateDefaultApprover` | `write` | Modify the default time log approver of the user in a project. |
| `attachments.addAttachmentsToComments` | `zohoprojects.api.attachments.addAttachmentsToComments` | `write` | Upload files within a comment. |
| `attachments.associateAttachment` | `zohoprojects.api.attachments.associateAttachment` | `write` | Associate an uploaded file with a specific module's entity in Zoho Projects. |
| `attachments.associateAttachments` | `zohoprojects.api.attachments.associateAttachments` | `write` | Associate attachments for all entities. |
| `attachments.associateMultipleAttachments` | `zohoprojects.api.attachments.associateMultipleAttachments` | `write` | Associate Multiple attachments for all entities. |
| `attachments.attachFiles` | `zohoprojects.api.attachments.attachFiles` | `write` | Upload one or more files and associate them with a record (entity) in the Zoho Projects portal. |
| `attachments.disassociateAttachments` | `zohoprojects.api.attachments.disassociateAttachments` | `destructive` | Disassociate for all entities. |
| `attachments.disassociateMultipleAttachments` | `zohoprojects.api.attachments.disassociateMultipleAttachments` | `destructive` | Disassociate Multiple attachments for all entities. |
| `attachments.get` | `zohoprojects.api.attachments.get` | `read` | Get attachments details by attachment id. |
| `attachments.list` | `zohoprojects.api.attachments.list` | `read` | Get attachments details by Entity id. |
| `attachments.uploadBase64Files` | `zohoprojects.api.attachments.uploadBase64Files` | `write` | Upload files to Zoho WorkDrive from Zoho Projects using Base64 encoded content. |
| `attachments.uploadGlobalAttachments` | `zohoprojects.api.attachments.uploadGlobalAttachments` | `write` | Upload one or more files to the Zoho Projects portal. |
| `baseline.create` | `zohoprojects.api.baseline.create` | `write` | Create a baseline based on the current schedules in a project. |
| `baseline.getBaselines` | `zohoprojects.api.baseline.getBaselines` | `read` | Retrieve all baselines from a project. |
| `baseline.getTaskDetailsFromBaseline` | `zohoprojects.api.baseline.getTaskDetailsFromBaseline` | `read` | Retrieve task details captured under a specific baseline. |
| `blueprints.executeBlueprintTransition` | `zohoprojects.api.blueprints.executeBlueprintTransition` | `destructive` | Execute transition in a blueprint. |
| `blueprints.getNextTransitions` | `zohoprojects.api.blueprints.getNextTransitions` | `read` | Retrieve actions that are set to execute after transition. |
| `blueprints.getTransitionDuringData` | `zohoprojects.api.blueprints.getTransitionDuringData` | `read` | Retrieve data of the action that is set to execute during the transition. |
| `blueprints.list` | `zohoprojects.api.blueprints.list` | `read` | Retrieve details of all blueprints from the Zoho Projects portal. |
| `budget.addCurrency` | `zohoprojects.api.budget.addCurrency` | `write` | Add a new currency to the organisation. |
| `budget.delete` | `zohoprojects.api.budget.delete` | `destructive` | Remove a currency configured for the Zoho Projects portal. |
| `budget.getCurrencySetting` | `zohoprojects.api.budget.getCurrencySetting` | `read` | Retrieve the currency settings configured for the Zoho Projects portal. |
| `budget.list` | `zohoprojects.api.budget.list` | `read` | Retrieve the budget settings configured for the Zoho Projects portal. |
| `budget.update` | `zohoprojects.api.budget.update` | `write` | Update an existing currency configured for the Zoho Projects portal. |
| `budget.updateBudgetSetting` | `zohoprojects.api.budget.updateBudgetSetting` | `write` | Update the budget settings configured for the Zoho Projects portal. |
| `bugAssociation.associateBugs2` | `zohoprojects.api.bugAssociation.associateBugs2` | `write` | Associate bugs to a task. |
| `bugAssociation.disassociateBug` | `zohoprojects.api.bugAssociation.disassociateBug` | `destructive` | Disassociate bug from a task. |
| `bugAssociation.getAssociatedBugs` | `zohoprojects.api.bugAssociation.getAssociatedBugs` | `read` | Get Associated Bugs from a task. |
| `bulkRead.createBulkReadJob` | `zohoprojects.api.bulkRead.createBulkReadJob` | `write` | Create a bulk read job to export records of a module from the Zoho Projects portal. |
| `bulkRead.getBulkReadFields` | `zohoprojects.api.bulkRead.getBulkReadFields` | `read` | Retrieve the field metadata for the specified modules from the Zoho Projects portal. |
| `bulkTimeLogs.addBulkTimeLog` | `zohoprojects.api.bulkTimeLogs.addBulkTimeLog` | `write` | Add multiple time log entries to a specific portal. |
| `bulkTimeLogs.bulkDeleteTimeLogsV31` | `zohoprojects.api.bulkTimeLogs.bulkDeleteTimeLogsV31` | `destructive` | Remove multiple time log entries from a specific portal. |
| `bulkTimeLogs.bulkUpdateTimeLogsV31` | `zohoprojects.api.bulkTimeLogs.bulkUpdateTimeLogsV31` | `write` | Update multiple time log entries in the Zoho Projects portal. |
| `bulkTimeLogs.list` | `zohoprojects.api.bulkTimeLogs.list` | `read` | Retrieve all time logs from a project. |
| `bulkTimeLogs.listV3` | `zohoprojects.api.bulkTimeLogs.listV3` | `read` | Retrieve all time logs from the Zoho Projects portal. |
| `businessHours.associateOrDisassociateUser` | `zohoprojects.api.businessHours.associateOrDisassociateUser` | `write` | Associate/disassociate user from the business hours. |
| `businessHours.create` | `zohoprojects.api.businessHours.create` | `write` | Create a business calendar in the Zoho Projects portal. |
| `businessHours.delete` | `zohoprojects.api.businessHours.delete` | `destructive` | Remove a business calendar from the Zoho Projects portal. |
| `businessHours.get` | `zohoprojects.api.businessHours.get` | `read` | Retrieve details of the business hours using its ID. |
| `businessHours.getIanaTimeZones` | `zohoprojects.api.businessHours.getIanaTimeZones` | `read` | Retrieve the list of IANA timezones from the Zoho Projects portal. |
| `businessHours.getUsersFromBusinessHours` | `zohoprojects.api.businessHours.getUsersFromBusinessHours` | `read` | Retrieve the list of users associated to the business hours from the Zoho Projects portal. |
| `businessHours.list` | `zohoprojects.api.businessHours.list` | `read` | Retrieve the list of business hours from the Zoho Projects portal. |
| `businessHours.setDefaultBusinessHours` | `zohoprojects.api.businessHours.setDefaultBusinessHours` | `write` | Set default business hours in the Zoho Projects portal. |
| `businessHours.updateBusinessHours` | `zohoprojects.api.businessHours.updateBusinessHours` | `write` | Modify the work hours by archiving the business hours and creating a new one in the Zoho Projects portal. |
| `clientsAndCustomers.addCustomersByPortal` | `zohoprojects.api.clientsAndCustomers.addCustomersByPortal` | `write` | Add customers to the Zoho Projects portal. |
| `clientsAndCustomers.delete` | `zohoprojects.api.clientsAndCustomers.delete` | `destructive` | Remove the client company from the Zoho Projects portal. |
| `clientsAndCustomers.deleteV3` | `zohoprojects.api.clientsAndCustomers.deleteV3` | `destructive` | Remove a client user from the Zoho Projects portal. |
| `clientsAndCustomers.getCustomersAll` | `zohoprojects.api.clientsAndCustomers.getCustomersAll` | `read` | Retrieve customer details from the Zoho Projects portal. |
| `clientsAndCustomers.getCustomersByClientUser` | `zohoprojects.api.clientsAndCustomers.getCustomersByClientUser` | `read` | Retrieve customers and client users from the Zoho Projects portal. |
| `clientsAndCustomers.list` | `zohoprojects.api.clientsAndCustomers.list` | `read` | Retrieve all projects associated with a customer from the Zoho Projects portal. |
| `clientsAndCustomers.update` | `zohoprojects.api.clientsAndCustomers.update` | `write` | Modify customer details in the Zoho Projects portal. |
| `clientsAndCustomers.updateCustomerProjects` | `zohoprojects.api.clientsAndCustomers.updateCustomerProjects` | `write` | Modify the projects associated with customer in the Zoho Projects portal. |
| `contacts.convertContactToClientUser` | `zohoprojects.api.contacts.convertContactToClientUser` | `write` | Convert contact to a client user in the Zoho Projects portal. |
| `contacts.create` | `zohoprojects.api.contacts.create` | `write` | Create new contacts in the Zoho Projects portal. |
| `contacts.delete` | `zohoprojects.api.contacts.delete` | `destructive` | Remove a contact from the Zoho Projects portal. |
| `contacts.get` | `zohoprojects.api.contacts.get` | `read` | Retrieve details of a contact from the Zoho Projects portal. |
| `contacts.list` | `zohoprojects.api.contacts.list` | `read` | Retrieve all contacts from the Zoho Projects portal. |
| `contacts.update` | `zohoprojects.api.contacts.update` | `write` | Update a contact in the Zoho Projects portal. |
| `customDomain.deleteCustomDomain` | `zohoprojects.api.customDomain.deleteCustomDomain` | `destructive` | Remove the custom domain configuration from the Zoho Projects portal. |
| `customDomain.getCustomDomainValidate` | `zohoprojects.api.customDomain.getCustomDomainValidate` | `read` | Validate custom domain configuration. |
| `customDomain.list` | `zohoprojects.api.customDomain.list` | `read` | Retrieve custom domain details for the portal. |
| `customDomain.postCustomDomain` | `zohoprojects.api.customDomain.postCustomDomain` | `write` | Add a custom domain for the portal. |
| `customDomain.putCustomDomainStatus` | `zohoprojects.api.customDomain.putCustomDomainStatus` | `write` | Update the custom domain status. |
| `customFunctions.executeACustomFunction` | `zohoprojects.api.customFunctions.executeACustomFunction` | `destructive` | Execute a custom function in the Zoho Projects portal. |
| `customModuleRecords.createARecord` | `zohoprojects.api.customModuleRecords.createARecord` | `write` | Create a record in a custom module. |
| `customModuleRecords.createMultipleRecords` | `zohoprojects.api.customModuleRecords.createMultipleRecords` | `write` | Create multiple records in a custom module. |
| `customModuleRecords.delete` | `zohoprojects.api.customModuleRecords.delete` | `destructive` | Remove a record permanently from the recycle bin. |
| `customModuleRecords.get` | `zohoprojects.api.customModuleRecords.get` | `read` | Retrieve details of a specific record. |
| `customModuleRecords.getEntitiesList` | `zohoprojects.api.customModuleRecords.getEntitiesList` | `read` | Retrieve the list of records from a module. |
| `customModuleRecords.getRecordCount` | `zohoprojects.api.customModuleRecords.getRecordCount` | `read` | Retrieve the count of records from a module. |
| `customModuleRecords.restoreARecord` | `zohoprojects.api.customModuleRecords.restoreARecord` | `write` | Restore the trashed record from recycle bin. |
| `customModuleRecords.trashARecord` | `zohoprojects.api.customModuleRecords.trashARecord` | `destructive` | Move a record to recycle bin within Zoho Projects portal. |
| `customModuleRecords.update` | `zohoprojects.api.customModuleRecords.update` | `write` | Modify details of an existing record. |
| `customModuleRecords.updateMultipleRecords` | `zohoprojects.api.customModuleRecords.updateMultipleRecords` | `write` | Modify details of multiple existing records in a custom module. |
| `customViews.markViewAsFavouritePortal` | `zohoprojects.api.customViews.markViewAsFavouritePortal` | `write` | Mark a time log custom view as favourite across portal. |
| `customViews.markViewAsFavouriteProject` | `zohoprojects.api.customViews.markViewAsFavouriteProject` | `write` | Mark a time log custom view as favourite in a project. |
| `customViews.setViewAsDefaultPortal` | `zohoprojects.api.customViews.setViewAsDefaultPortal` | `write` | Set a time log custom view as the default view across the portal. |
| `customViews.setViewAsDefaultProject` | `zohoprojects.api.customViews.setViewAsDefaultProject` | `write` | Set a time log custom view as the default view in a project. |
| `customViews.unMarkViewAsFavouritePortal` | `zohoprojects.api.customViews.unMarkViewAsFavouritePortal` | `write` | Unmark a time log custom view as favourite across portal. |
| `customViews.unmarkViewAsFavouriteProject` | `zohoprojects.api.customViews.unmarkViewAsFavouriteProject` | `write` | Unmark a time log custom view as favourite in a project. |
| `dataBackup.getPortalExportHistory` | `zohoprojects.api.dataBackup.getPortalExportHistory` | `read` | Retrieve the history of portal data backups. |
| `dataBackup.portalExportStatus` | `zohoprojects.api.dataBackup.portalExportStatus` | `read` | Retrieve the status of a portal data backup. |
| `dataBackup.schedulePortalExport` | `zohoprojects.api.dataBackup.schedulePortalExport` | `write` | Schedule a data backup for the portal. |
| `documents.getATeamFolderAssociatedToAProject` | `zohoprojects.api.documents.getATeamFolderAssociatedToAProject` | `read` | Retrieve the team folders that are associated with a project. |
| `documents.list` | `zohoprojects.api.documents.list` | `read` | Retrieve the team folders and folders of a project. |
| `eventComments.addNewEventComment` | `zohoprojects.api.eventComments.addNewEventComment` | `write` | Add a comment to a specific event in a project. |
| `eventComments.delete` | `zohoprojects.api.eventComments.delete` | `destructive` | Delete a comment associated with an event in a project within the Zoho Projects portal. |
| `eventComments.get` | `zohoprojects.api.eventComments.get` | `read` | Retrieve the details of a specific event comment using its comment ID. |
| `eventComments.getEventComments` | `zohoprojects.api.eventComments.getEventComments` | `read` | Retrieve all comments on a specific event in a project. |
| `eventComments.update` | `zohoprojects.api.eventComments.update` | `write` | Update an existing comment associated with an event in a project within the Zoho Projects portal. |
| `events.create` | `zohoprojects.api.events.create` | `write` | Add a new event to a specific project. |
| `events.delete` | `zohoprojects.api.events.delete` | `destructive` | Remove a specific event from a project. |
| `events.get` | `zohoprojects.api.events.get` | `read` | Retrieve the details of a specific event in a project. |
| `events.getEventParticipants` | `zohoprojects.api.events.getEventParticipants` | `read` | Retrieve all participants of a specific event in a portal. |
| `events.list` | `zohoprojects.api.events.list` | `read` | Retrieve all events associated with a specific project. |
| `events.update` | `zohoprojects.api.events.update` | `write` | Update details of an event in the Zoho Projects portal. |
| `extensions.get` | `zohoprojects.api.extensions.get` | `read` | Retrieve the details of a specific extension by its ID. |
| `extensions.installExtension` | `zohoprojects.api.extensions.installExtension` | `write` | Install an extension in the Zoho Projects portal. |
| `extensions.uninstallExtension` | `zohoprojects.api.extensions.uninstallExtension` | `destructive` | Uninstall an extension from the Zoho Projects portal. |
| `extensions.update` | `zohoprojects.api.extensions.update` | `write` | Update the details of an extension widget such as name, visibility, modules, projects, profiles, and users. |
| `extensions.updateExtensionVersion` | `zohoprojects.api.extensions.updateExtensionVersion` | `write` | Update the extension to the latest available version. |
| `feedStatus.postProjectStatus` | `zohoprojects.api.feedStatus.postProjectStatus` | `write` | Create a new status in a project. |
| `feedStatus.projectStatus` | `zohoprojects.api.feedStatus.projectStatus` | `read` | Retrieve the status from a project. |
| `folder.associateFoldersToTheProject` | `zohoprojects.api.folder.associateFoldersToTheProject` | `write` | Associate folders with a project. |
| `folder.createProjectFolders` | `zohoprojects.api.folder.createProjectFolders` | `write` | Create a folder in a project. |
| `folder.delete` | `zohoprojects.api.folder.delete` | `destructive` | Delete a folder from a project. |
| `folder.disassociateFolders` | `zohoprojects.api.folder.disassociateFolders` | `destructive` | Disassociate a folder from a project. |
| `folder.get` | `zohoprojects.api.folder.get` | `read` | Retrieve the settings of a folder in a project. |
| `folder.list` | `zohoprojects.api.folder.list` | `read` | Retrieve the folder details of a portal. |
| `folder.update` | `zohoprojects.api.folder.update` | `write` | Modify the settings of a folder in a project. |
| `forumAssociation.associateForumsToTask` | `zohoprojects.api.forumAssociation.associateForumsToTask` | `write` | Link one or more forums to a task. |
| `forumAssociation.disassociateForumsFromATask` | `zohoprojects.api.forumAssociation.disassociateForumsFromATask` | `destructive` | Disassociate multiple forums from a task. |
| `forumAssociation.getForums` | `zohoprojects.api.forumAssociation.getForums` | `read` | Retrieve multiple forums from a task. |
| `forumCategories.addNewCategory` | `zohoprojects.api.forumCategories.addNewCategory` | `write` | Add a new category for forums in a specific project. |
| `forumCategories.delete` | `zohoprojects.api.forumCategories.delete` | `destructive` | Delete a forum category from a specific project. |
| `forumCategories.getCategories` | `zohoprojects.api.forumCategories.getCategories` | `read` | Retrieve all forum categories in a specific project. |
| `forumCategories.update` | `zohoprojects.api.forumCategories.update` | `write` | Update a forum category in a specific project. |
| `forumComments.addComment` | `zohoprojects.api.forumComments.addComment` | `write` | Add a comment to a specific forum in a project. |
| `forumComments.delete` | `zohoprojects.api.forumComments.delete` | `destructive` | Delete a comment from a specific forum in a project. |
| `forumComments.get` | `zohoprojects.api.forumComments.get` | `read` | Retrieve a specific comment from a forum in a project. |
| `forumComments.getComments` | `zohoprojects.api.forumComments.getComments` | `read` | Retrieve all comments from a specific forum in a project. |
| `forumComments.getV3` | `zohoprojects.api.forumComments.getV3` | `read` | Retrieve the details of a specific forum comment using its comment ID. |
| `forumComments.markBestAnswer` | `zohoprojects.api.forumComments.markBestAnswer` | `write` | Mark a specific comment as the best answer in a forum. |
| `forumComments.unmarkBestAnswer` | `zohoprojects.api.forumComments.unmarkBestAnswer` | `destructive` | Remove the best answer designation from a specific comment in a forum. |
| `forumComments.update` | `zohoprojects.api.forumComments.update` | `write` | Update a comment in a specific forum in a project. |
| `forumFollowers.followForum` | `zohoprojects.api.forumFollowers.followForum` | `write` | Follow a specific forum in a project to receive notifications. |
| `forumFollowers.getFollowersOfAForum` | `zohoprojects.api.forumFollowers.getFollowersOfAForum` | `read` | Retrieve all followers of a specific forum in a project. |
| `forumFollowers.unfollowForum` | `zohoprojects.api.forumFollowers.unfollowForum` | `write` | Unfollow a specific forum in a project to stop receiving notifications. |
| `forums.create` | `zohoprojects.api.forums.create` | `write` | Add a new forum to a specific project. |
| `forums.delete` | `zohoprojects.api.forums.delete` | `destructive` | Delete a forum from a specific project. |
| `forums.getTasksOfAForum` | `zohoprojects.api.forums.getTasksOfAForum` | `read` | Retrieve all tasks associated with a specific forum in a project. |
| `forums.list` | `zohoprojects.api.forums.list` | `read` | Retrieve all forums in a specific project. |
| `forums.update` | `zohoprojects.api.forums.update` | `write` | Update a forum in a specific project. |
| `forums.viewForumDetails` | `zohoprojects.api.forums.viewForumDetails` | `read` | Retrieve the details of a specific forum in a project. |
| `holidays.createAHolidayList` | `zohoprojects.api.holidays.createAHolidayList` | `write` | Create a holiday list in the Zoho Projects portal. |
| `holidays.delete` | `zohoprojects.api.holidays.delete` | `destructive` | Remove a holiday list from the Zoho Projects portal. |
| `holidays.get` | `zohoprojects.api.holidays.get` | `read` | Retrieve holiday list details using its ID. |
| `holidays.getAssociatedBusinessHours` | `zohoprojects.api.holidays.getAssociatedBusinessHours` | `read` | Retrieve business hours associated with the holiday list. |
| `holidays.getHolidayLists` | `zohoprojects.api.holidays.getHolidayLists` | `read` | Retrieve holiday lists from the Zoho Projects portal. |
| `holidays.list` | `zohoprojects.api.holidays.list` | `read` | Retrieve holidays for the specified year from the Zoho Projects portal. |
| `holidays.update` | `zohoprojects.api.holidays.update` | `write` | Modify the details of an holiday list in the Zoho Projects portal. |
| `issueAttachment.associateAttachments` | `zohoprojects.api.issueAttachment.associateAttachments` | `write` | Associate attachments with an issue. |
| `issueAttachment.dissociateAttachment` | `zohoprojects.api.issueAttachment.dissociateAttachment` | `destructive` | Dissociate an attachment from an issue. |
| `issueAttachment.getAttachments` | `zohoprojects.api.issueAttachment.getAttachments` | `read` | Retrieve all attachments of an issue. |
| `issueComments.addComment` | `zohoprojects.api.issueComments.addComment` | `write` | Add a comment to an issue. |
| `issueComments.delete` | `zohoprojects.api.issueComments.delete` | `destructive` | Remove a comment from an issue. |
| `issueComments.get` | `zohoprojects.api.issueComments.get` | `read` | Retrieve a specific comment on an issue. |
| `issueComments.getCommentAttachment` | `zohoprojects.api.issueComments.getCommentAttachment` | `read` | Retrieve attachments of a comment. |
| `issueComments.getComments` | `zohoprojects.api.issueComments.getComments` | `read` | Retrieve all comments of an issue. |
| `issueComments.update` | `zohoprojects.api.issueComments.update` | `write` | Update a comment on an issue. |
| `issueCustomViews.get` | `zohoprojects.api.issueCustomViews.get` | `read` | Retrieve the details of a custom view along with its fields. |
| `issueCustomViews.getCustomViews` | `zohoprojects.api.issueCustomViews.getCustomViews` | `read` | Retrieve custom views of a project. |
| `issueCustomViews.list` | `zohoprojects.api.issueCustomViews.list` | `read` | Retrieve custom views of the portal. |
| `issueFollowers.addIssueFollowers` | `zohoprojects.api.issueFollowers.addIssueFollowers` | `write` | Receive updates or notifications about the issue in a project. |
| `issueFollowers.followanIssue` | `zohoprojects.api.issueFollowers.followanIssue` | `write` | Add or update followers to an issue in a project. |
| `issueFollowers.getFollowersOfAnIssue` | `zohoprojects.api.issueFollowers.getFollowersOfAnIssue` | `read` | Retrieve the followers of an issue in a project. |
| `issueFollowers.getFollowersofanIssueV31` | `zohoprojects.api.issueFollowers.getFollowersofanIssueV31` | `read` | Retrieve followers of an issue in a project. |
| `issueFollowers.removeFollowers` | `zohoprojects.api.issueFollowers.removeFollowers` | `destructive` | Remove followers from an issue in a project. |
| `issueFollowers.unfollowanIssue` | `zohoprojects.api.issueFollowers.unfollowanIssue` | `write` | Remove followers from an issue in a project. |
| `issueLinking.bulkLinkIssues` | `zohoprojects.api.issueLinking.bulkLinkIssues` | `write` | Link multiple issues at once in a project. |
| `issueLinking.changeLinkType` | `zohoprojects.api.issueLinking.changeLinkType` | `write` | Modify the link type between two linked issues. |
| `issueLinking.createIssueLinkV31` | `zohoprojects.api.issueLinking.createIssueLinkV31` | `write` | Link multiple issues at once in a project. |
| `issueLinking.deleteIssueLinksV31` | `zohoprojects.api.issueLinking.deleteIssueLinksV31` | `destructive` | Unlink multiple issues at once in a project. |
| `issueLinking.getLinkedIssues` | `zohoprojects.api.issueLinking.getLinkedIssues` | `read` | Retrieve all linked issues of an issue. |
| `issueLinking.getLinkedIssuesV31` | `zohoprojects.api.issueLinking.getLinkedIssuesV31` | `read` | Retrieve all the linked issues to a specific issue. |
| `issueLinking.linkIssues` | `zohoprojects.api.issueLinking.linkIssues` | `write` | Establish a link between multiple issues. |
| `issueLinking.unlinkIssues` | `zohoprojects.api.issueLinking.unlinkIssues` | `destructive` | Remove the link between issues in a project. |
| `issueLinking.update` | `zohoprojects.api.issueLinking.update` | `write` | Change the link type between two issues. |
| `issueLinkTypes.createorUpdateLinkType` | `zohoprojects.api.issueLinkTypes.createorUpdateLinkType` | `write` | Create or update a link type in a project. |
| `issueLinkTypes.delete` | `zohoprojects.api.issueLinkTypes.delete` | `destructive` | Delete a link type in a project. |
| `issueLinkTypes.getLinkTypes` | `zohoprojects.api.issueLinkTypes.getLinkTypes` | `read` | Get all link types for a project. |
| `issueResolution.addResolution` | `zohoprojects.api.issueResolution.addResolution` | `write` | Add the resolution to an issue. |
| `issueResolution.addResolutionV31` | `zohoprojects.api.issueResolution.addResolutionV31` | `write` | Add resolution of an issue. |
| `issueResolution.deleteResolution` | `zohoprojects.api.issueResolution.deleteResolution` | `destructive` | Remove the resolution of an issue. |
| `issueResolution.deleteResolutionV31` | `zohoprojects.api.issueResolution.deleteResolutionV31` | `destructive` | Remove the resolution of an issue. |
| `issueResolution.getResolution` | `zohoprojects.api.issueResolution.getResolution` | `read` | Retrieve the resolution of an issue. |
| `issueResolution.getResolutionV31` | `zohoprojects.api.issueResolution.getResolutionV31` | `read` | Get resolution of an issue. |
| `issueResolution.updateResolution` | `zohoprojects.api.issueResolution.updateResolution` | `write` | Modify the resolution of an issue. |
| `issueResolution.updateResolutionV31` | `zohoprojects.api.issueResolution.updateResolutionV31` | `write` | Update resolution of an issue. |
| `issues.cloneAnIssue` | `zohoprojects.api.issues.cloneAnIssue` | `write` | Clone an issue in a project. |
| `issues.create` | `zohoprojects.api.issues.create` | `write` | Create an issue in a project. |
| `issues.delete` | `zohoprojects.api.issues.delete` | `destructive` | Remove an issue from a project. |
| `issues.get` | `zohoprojects.api.issues.get` | `read` | Retrieve details of an issue in a project. |
| `issues.getIssueActivities` | `zohoprojects.api.issues.getIssueActivities` | `read` | Retrieve activities performed on issues in a project. |
| `issues.getIssueDescription` | `zohoprojects.api.issues.getIssueDescription` | `read` | Retrieve the description of the issue in a project. |
| `issues.getStatusTimelineV31` | `zohoprojects.api.issues.getStatusTimelineV31` | `read` | Retrieve the status transitions history of an issue. |
| `issues.getStatusTransition` | `zohoprojects.api.issues.getStatusTransition` | `read` | Retrieve the status transitions history of an issue. |
| `issues.list` | `zohoprojects.api.issues.list` | `read` | Retrieve all issues from a project. |
| `issues.listV3` | `zohoprojects.api.issues.listV3` | `read` | Retrieve all issues from the portal. |
| `issues.moveAnIssue` | `zohoprojects.api.issues.moveAnIssue` | `write` | Move an issue to another project. |
| `issues.update` | `zohoprojects.api.issues.update` | `write` | Modify an issue in a project. |
| `issueTaskMapping.associateTasksForAnIssue` | `zohoprojects.api.issueTaskMapping.associateTasksForAnIssue` | `write` | Associate tasks with a specific issue. |
| `issueTaskMapping.bulkAssociateTasks` | `zohoprojects.api.issueTaskMapping.bulkAssociateTasks` | `write` | Associate multiple tasks with multiple issues in a project. |
| `issueTaskMapping.dissociateTask` | `zohoprojects.api.issueTaskMapping.dissociateTask` | `destructive` | Remove task association from an issue. |
| `issueTaskMapping.getAssociatedIssuesforaTask` | `zohoprojects.api.issueTaskMapping.getAssociatedIssuesforaTask` | `read` | Retrieve issues associated to a specific task. |
| `issueTaskMapping.getAssociatedTasks` | `zohoprojects.api.issueTaskMapping.getAssociatedTasks` | `read` | Retrieve the tasks associated with an issue. |
| `issueTaskMapping.getAssociatedTasksforanIssue` | `zohoprojects.api.issueTaskMapping.getAssociatedTasksforanIssue` | `read` | Retrieve tasks associated to a specific issue. |
| `issueTaskMapping.getAssociatedTasksOfIssues` | `zohoprojects.api.issueTaskMapping.getAssociatedTasksOfIssues` | `read` | Retrieve the tasks associated with issues. |
| `issueTaskMapping.linkTaskstoIssues` | `zohoprojects.api.issueTaskMapping.linkTaskstoIssues` | `write` | Link multiple tasks to multiple issues in a project. |
| `issueTaskMapping.unlinkTasksfromIssues` | `zohoprojects.api.issueTaskMapping.unlinkTasksfromIssues` | `destructive` | Unlink multiple tasks from multiple issues in a project. |
| `leaves.addLeaves` | `zohoprojects.api.leaves.addLeaves` | `write` | Create a leave in the Zoho Projects portal. |
| `leaves.delete` | `zohoprojects.api.leaves.delete` | `destructive` | Remove a leave from the Zoho Projects portal. |
| `leaves.get` | `zohoprojects.api.leaves.get` | `read` | Retrieve specific leave details from the Zoho Projects portal. |
| `leaves.list` | `zohoprojects.api.leaves.list` | `read` | Retrieve all the leaves from the Zoho Projects portal. |
| `leaves.update` | `zohoprojects.api.leaves.update` | `write` | Update the leave details in the Zoho Projects portal. |
| `marketplace.deleteProperty` | `zohoprojects.api.marketplace.deleteProperty` | `destructive` | Remove the entity or app property from the extension. |
| `marketplace.getExtensionConfiguration` | `zohoprojects.api.marketplace.getExtensionConfiguration` | `read` | Retrieve the configuration of the extension. |
| `marketplace.getProperty` | `zohoprojects.api.marketplace.getProperty` | `read` | Retrieve all entity or app properties from an extension. |
| `marketplace.storeProperty` | `zohoprojects.api.marketplace.storeProperty` | `write` | Store all the entity or app properties of the extension. |
| `marketplace.updateProperty` | `zohoprojects.api.marketplace.updateProperty` | `write` | Modify the entity or app property in an extension. |
| `meta.getBlockingwaitingTasks` | `zohoprojects.api.meta.getBlockingwaitingTasks` | `read` | Retrieve details of a blocking waiting tasks for a given task. |
| `moduleFields.createOrUpdateField` | `zohoprojects.api.moduleFields.createOrUpdateField` | `write` | Create a new field or update an existing field in a module layout. |
| `moduleFields.delete` | `zohoprojects.api.moduleFields.delete` | `destructive` | Remove a field from the custom module. |
| `moduleFields.getAssociatedLayouts` | `zohoprojects.api.moduleFields.getAssociatedLayouts` | `read` | Retrieve the associated layouts of a field. |
| `moduleFields.getAssociatedProjects` | `zohoprojects.api.moduleFields.getAssociatedProjects` | `read` | Retrieve the associated projects of a field. |
| `moduleFields.getFieldInfoForACustomModule` | `zohoprojects.api.moduleFields.getFieldInfoForACustomModule` | `read` | Retrieve the list of fields available in a module along with their metadata such as API name, display name, and field type. |
| `moduleIntegration.getIntegrationDetails` | `zohoprojects.api.moduleIntegration.getIntegrationDetails` | `read` | Retrieve the integration details of a module from the Zoho Projects portal. |
| `moduleIntegrationField.getModulesFields` | `zohoprojects.api.moduleIntegrationField.getModulesFields` | `read` | Retrieve fields from an external service module. |
| `moduleIntegrationField.getServices` | `zohoprojects.api.moduleIntegrationField.getServices` | `read` | Retrieve external services available for integration fields. |
| `moduleIntegrationField.getServicesModules` | `zohoprojects.api.moduleIntegrationField.getServicesModules` | `read` | Retrieve modules available within an external service. |
| `moduleLayouts.createALayout` | `zohoprojects.api.moduleLayouts.createALayout` | `write` | Create a new layout in a module. |
| `moduleLayouts.delete` | `zohoprojects.api.moduleLayouts.delete` | `destructive` | Remove a layout from the module. |
| `moduleLayouts.disassociateAFieldFromALayout` | `zohoprojects.api.moduleLayouts.disassociateAFieldFromALayout` | `destructive` | Remove a specific field from a layout. |
| `moduleLayouts.get` | `zohoprojects.api.moduleLayouts.get` | `read` | Retrieve the complete details of a layout including sections and associated fields. |
| `moduleLayouts.getAssociatedEntitiesOfLayout` | `zohoprojects.api.moduleLayouts.getAssociatedEntitiesOfLayout` | `read` | Retrieve the entities associated with a layout. |
| `moduleLayouts.getDefaultLayout` | `zohoprojects.api.moduleLayouts.getDefaultLayout` | `read` | Retrieve the default layout configured for a module. |
| `moduleLayouts.getLayoutList` | `zohoprojects.api.moduleLayouts.getLayoutList` | `read` | Retrieve the list of layouts available in a module. |
| `moduleLayouts.update` | `zohoprojects.api.moduleLayouts.update` | `write` | Modify the details of an existing layout. |
| `moduleMeta.getModuleFields` | `zohoprojects.api.moduleMeta.getModuleFields` | `read` | Retrieve the list of fields available in a module along with their metadata such as API name, display name, and field type. |
| `moduleOptions.createBulkOptions` | `zohoprojects.api.moduleOptions.createBulkOptions` | `write` | Create bulk options for a field in a custom module. |
| `moduleOptions.deleteOrDisassociateBulkOptions` | `zohoprojects.api.moduleOptions.deleteOrDisassociateBulkOptions` | `destructive` | Remove or disassociate bulk options for a field. |
| `moduleOptions.getOptionsListForAField` | `zohoprojects.api.moduleOptions.getOptionsListForAField` | `read` | Retrieve available options for a field. |
| `moduleOptions.updateBulkOptions` | `zohoprojects.api.moduleOptions.updateBulkOptions` | `write` | Update existing options for a field. |
| `modules.create` | `zohoprojects.api.modules.create` | `write` | Create a new custom module in the Zoho Projects portal. |
| `modules.delete` | `zohoprojects.api.modules.delete` | `destructive` | Remove a module from the trash permanently. |
| `modules.get` | `zohoprojects.api.modules.get` | `read` | Retrieve the details of a specific module using its ID or API name. |
| `modules.getConfiguration` | `zohoprojects.api.modules.getConfiguration` | `read` | Retrieve field configuration details for a module, including supported field types and field limits. |
| `modules.getGlobalStatuses` | `zohoprojects.api.modules.getGlobalStatuses` | `read` | Retrieve the list of global statuses configured for a module along with their metadata such as status ID, name, color, type, and sequence order. |
| `modules.list` | `zohoprojects.api.modules.list` | `read` | Retrieve a list of modules available in the portal along with their configuration details. |
| `modules.moveAModuleToTrash` | `zohoprojects.api.modules.moveAModuleToTrash` | `destructive` | Move a module to Trash. |
| `modules.recoverAModule` | `zohoprojects.api.modules.recoverAModule` | `write` | Restore a module from the trash. |
| `modules.update` | `zohoprojects.api.modules.update` | `write` | Modify the configuration of an existing module. |
| `modules.updateV3` | `zohoprojects.api.modules.updateV3` | `write` | Activate or deactivate a module. |
| `moduleSections.createOrUpdateSection` | `zohoprojects.api.moduleSections.createOrUpdateSection` | `write` | Add or update a section in the layout. |
| `moduleSections.delete` | `zohoprojects.api.moduleSections.delete` | `destructive` | Remove a section from a layout. |
| `myPermissions.getCurrentUserFieldPermissionDetails` | `zohoprojects.api.myPermissions.getCurrentUserFieldPermissionDetails` | `read` | Retrieve field permissions of the current user. |
| `myPermissions.getCurrentUserFieldPermissions` | `zohoprojects.api.myPermissions.getCurrentUserFieldPermissions` | `read` | Retrieve field permission details of the current user. |
| `myPermissions.getCurrentUserFieldPermissionsInProject` | `zohoprojects.api.myPermissions.getCurrentUserFieldPermissionsInProject` | `read` | Retrieve field permission details of the current user in a project. |
| `myPermissions.getCurrentUserPermissionsInProject` | `zohoprojects.api.myPermissions.getCurrentUserPermissionsInProject` | `read` | Retrieve project permission details of the current user. |
| `payments.getLicenseDetails` | `zohoprojects.api.payments.getLicenseDetails` | `read` | Retrieve the license details for the current portal. |
| `permissions.grantAccessForAProfile` | `zohoprojects.api.permissions.grantAccessForAProfile` | `write` | Grant module permission for a profile. |
| `permissions.grantFieldAccessForAProfile` | `zohoprojects.api.permissions.grantFieldAccessForAProfile` | `write` | Grant module field permission for a profile. |
| `permissions.list` | `zohoprojects.api.permissions.list` | `read` | Get permissions on a module for many Profile. |
| `permissions.listV3` | `zohoprojects.api.permissions.listV3` | `read` | Retrieve field permission details of a profile. |
| `permissions.listV3Getfieldpermissionforprofiles` | `zohoprojects.api.permissions.listV3Getfieldpermissionforprofiles` | `read` | Retrieve field permission details of multiple profiles. |
| `permissions.listV3Getpermissionforaprofile` | `zohoprojects.api.permissions.listV3Getpermissionforaprofile` | `read` | Retrieve module permission details of a profile. |
| `permissions.listV3Getpermissionforprofiles` | `zohoprojects.api.permissions.listV3Getpermissionforprofiles` | `read` | Retrieve module permission details of multiple profiles. |
| `permissions.revokeAccessForAProfile` | `zohoprojects.api.permissions.revokeAccessForAProfile` | `write` | Remove module permissions for a profile. |
| `permissions.revokeFieldAccessForAProfile` | `zohoprojects.api.permissions.revokeFieldAccessForAProfile` | `write` | Remove module field permission for a profile. |
| `phaseComments.addComment` | `zohoprojects.api.phaseComments.addComment` | `write` | Add a comment to a phase. |
| `phaseComments.delete` | `zohoprojects.api.phaseComments.delete` | `destructive` | Remove a comment on a phase. |
| `phaseComments.getComments` | `zohoprojects.api.phaseComments.getComments` | `read` | Get all the comments on a phase. |
| `phaseComments.update` | `zohoprojects.api.phaseComments.update` | `write` | Update a comment on a phase. |
| `phaseFollowers.addFollowers` | `zohoprojects.api.phaseFollowers.addFollowers` | `write` | Add followers to update about the phase. |
| `phaseFollowers.getFollowers` | `zohoprojects.api.phaseFollowers.getFollowers` | `read` | Retrieve followers of a phase. |
| `phaseFollowers.removeFollowers` | `zohoprojects.api.phaseFollowers.removeFollowers` | `destructive` | Remove followers from a phase. |
| `phases.clonePhase` | `zohoprojects.api.phases.clonePhase` | `write` | Clone a phase within a project. |
| `phases.create` | `zohoprojects.api.phases.create` | `write` | Create a phase in a project. |
| `phases.delete` | `zohoprojects.api.phases.delete` | `destructive` | Trash a phase from a project. |
| `phases.get` | `zohoprojects.api.phases.get` | `read` | Retrieve details of a phase. |
| `phases.getPhaseActivities` | `zohoprojects.api.phases.getPhaseActivities` | `read` | Get activities performed on a phase. |
| `phases.getStatusTransition` | `zohoprojects.api.phases.getStatusTransition` | `read` | Retrieve the status transition history of a phase. |
| `phases.list` | `zohoprojects.api.phases.list` | `read` | Retrieve phases from a project. |
| `phases.listV31` | `zohoprojects.api.phases.listV31` | `read` | Retrieve all phases from the portal. |
| `phases.movePhase` | `zohoprojects.api.phases.movePhase` | `write` | Move a phase to another project. |
| `phases.update` | `zohoprojects.api.phases.update` | `write` | Update a phase in a project. |
| `pins.createTimeLogPin` | `zohoprojects.api.pins.createTimeLogPin` | `write` | Pin a time log in the Zoho Projects Portal. |
| `pins.delete` | `zohoprojects.api.pins.delete` | `destructive` | Remove a pinned time log from the Zoho Projects portal. |
| `pins.getPinnedTimeLogsPortal` | `zohoprojects.api.pins.getPinnedTimeLogsPortal` | `read` | Retrieve all pinned entries from the time logs weekly form for a specific portal. |
| `pins.list` | `zohoprojects.api.pins.list` | `read` | Retrieve all pinned entries from the time logs weekly form for a specific project. |
| `pins.update` | `zohoprojects.api.pins.update` | `write` | Update an existing pinned entry in the time logs for a portal. |
| `portals.get` | `zohoprojects.api.portals.get` | `read` | Retrieve a specific detail of the Zoho Projects portal. |
| `portals.list` | `zohoprojects.api.portals.list` | `read` | Retrieve all portals accessible to the current user, along with their details. |
| `profiles.create` | `zohoprojects.api.profiles.create` | `write` | Create a new profile in a specific portal. |
| `profiles.delete` | `zohoprojects.api.profiles.delete` | `destructive` | Remove a specific profile from a portal. |
| `profiles.get` | `zohoprojects.api.profiles.get` | `read` | Retrieve the details of a specific profile in a portal. |
| `profiles.list` | `zohoprojects.api.profiles.list` | `read` | Retrieve all profiles in a specific portal. |
| `profiles.setDefaultProfile` | `zohoprojects.api.profiles.setDefaultProfile` | `write` | Set a specific profile as the default profile in a portal. |
| `profiles.update` | `zohoprojects.api.profiles.update` | `write` | Modify the details of a specific profile in a portal. |
| `projectComments.addComment` | `zohoprojects.api.projectComments.addComment` | `write` | Add a comment to a project. |
| `projectComments.delete` | `zohoprojects.api.projectComments.delete` | `destructive` | Delete Comment in a Project. |
| `projectComments.get` | `zohoprojects.api.projectComments.get` | `read` | Fetch Single Comment Detail. |
| `projectComments.getComments` | `zohoprojects.api.projectComments.getComments` | `read` | Retrieve comments from a project. |
| `projectComments.update` | `zohoprojects.api.projectComments.update` | `write` | Modify an existing comment. |
| `projectContacts.associateExistingContacts` | `zohoprojects.api.projectContacts.associateExistingContacts` | `write` | Associate existing contacts with a project. |
| `projectContacts.deleteMultipleContacts` | `zohoprojects.api.projectContacts.deleteMultipleContacts` | `destructive` | Remove contacts from a project. |
| `projectContacts.disassociateContact` | `zohoprojects.api.projectContacts.disassociateContact` | `destructive` | Disassociate a contact from a project. |
| `projectContacts.getCustomerContactsByProject` | `zohoprojects.api.projectContacts.getCustomerContactsByProject` | `read` | Retrieve all customer contacts associated with a project. |
| `projectCustomers.addCustomersByProject` | `zohoprojects.api.projectCustomers.addCustomersByProject` | `write` | Create new customer within a project in the Zoho Projects portal. |
| `projectCustomers.associateCustomersToProject` | `zohoprojects.api.projectCustomers.associateCustomersToProject` | `write` | Associate customers to a project. |
| `projectCustomers.delete` | `zohoprojects.api.projectCustomers.delete` | `destructive` | Remove a client user from the project. |
| `projectCustomers.deleteV3` | `zohoprojects.api.projectCustomers.deleteV3` | `destructive` | Remove a customer from the project. |
| `projectCustomers.getCrmAccountsOfAProject` | `zohoprojects.api.projectCustomers.getCrmAccountsOfAProject` | `read` | Retrieve CRM accounts associated with a project. |
| `projectCustomers.getCrmContactsOfAProject` | `zohoprojects.api.projectCustomers.getCrmContactsOfAProject` | `read` | Retrieve CRM contacts associated with a project. |
| `projectCustomers.getCrmDealsAssociatedWithAProject` | `zohoprojects.api.projectCustomers.getCrmDealsAssociatedWithAProject` | `read` | Retrieve CRM deals associated with a project in the Zoho Projects portal. |
| `projectCustomers.getProjectCustomersAll` | `zohoprojects.api.projectCustomers.getProjectCustomersAll` | `read` | Retrieve details of customers associated with a project. |
| `projectCustomers.getProjectUsersByCustomer` | `zohoprojects.api.projectCustomers.getProjectUsersByCustomer` | `read` | Retrieve customers and client users associated with a project. |
| `projectCustomers.updatePrimaryCustomer` | `zohoprojects.api.projectCustomers.updatePrimaryCustomer` | `write` | Modify the primary customer for a project. |
| `projectCustomView.getCustomViewList` | `zohoprojects.api.projectCustomView.getCustomViewList` | `read` | Retrieve the custom views available for a specific project. |
| `projectCustomView.projectsCustomViewDetailsAssociatedFields` | `zohoprojects.api.projectCustomView.projectsCustomViewDetailsAssociatedFields` | `read` | Retrieve the details of a project custom view, along with its associated fields. |
| `projectCustomView.updateProjectsDefaultView` | `zohoprojects.api.projectCustomView.updateProjectsDefaultView` | `write` | Mark a custom view as the default view for a project. |
| `projectCustomView.updateProjectsFavoriteView` | `zohoprojects.api.projectCustomView.updateProjectsFavoriteView` | `write` | Mark a custom view as a favorite view for a project. |
| `projectExport.delete` | `zohoprojects.api.projectExport.delete` | `destructive` | Remove a project export from the Zoho Projects portal. |
| `projectExport.exportOrScheduleProjectExport` | `zohoprojects.api.projectExport.exportOrScheduleProjectExport` | `write` | Create a project export in the Zoho Projects portal. |
| `projectExport.getProjectExportForm` | `zohoprojects.api.projectExport.getProjectExportForm` | `read` | Retrieve the Project export form from the Zoho Projects portal. |
| `projectExport.getProjectExportsDetails` | `zohoprojects.api.projectExport.getProjectExportsDetails` | `read` | Retrieve the details of project exports from the Zoho Projects portal. |
| `projectExport.update` | `zohoprojects.api.projectExport.update` | `write` | Modify the details of an existing project export in the Zoho Projects portal. |
| `projectGroup.createProjectGroup` | `zohoprojects.api.projectGroup.createProjectGroup` | `write` | Add a new project group in the Zoho Projects portal. |
| `projectGroup.delete` | `zohoprojects.api.projectGroup.delete` | `destructive` | Remove a project group from the Zoho Projects portal. |
| `projectGroup.getUsersProjectGroups` | `zohoprojects.api.projectGroup.getUsersProjectGroups` | `read` | Retrieve project groups associated with a user. |
| `projectGroup.list` | `zohoprojects.api.projectGroup.list` | `read` | Retrieve all project groups from the Zoho Projects portal. |
| `projectGroup.update` | `zohoprojects.api.projectGroup.update` | `write` | Update details of a project group. |
| `projects.create` | `zohoprojects.api.projects.create` | `write` | Create a new project in the Zoho Projects portal. |
| `projects.delete` | `zohoprojects.api.projects.delete` | `destructive` | Remove a project from the trash permanently. |
| `projects.get` | `zohoprojects.api.projects.get` | `read` | Retrieve details of a project. |
| `projects.getProjectAssociatedModules` | `zohoprojects.api.projects.getProjectAssociatedModules` | `read` | Get Project Associated Modules Details. |
| `projects.list` | `zohoprojects.api.projects.list` | `read` | Retrieve a list of all projects from the Zoho Projects portal. |
| `projects.restoreAProject` | `zohoprojects.api.projects.restoreAProject` | `write` | Restore a project from the trash. |
| `projects.trashAProject` | `zohoprojects.api.projects.trashAProject` | `write` | Move a project to the trash. |
| `projects.update` | `zohoprojects.api.projects.update` | `write` | Modify details of an existing project. |
| `projectTags.associateTagsToEntity` | `zohoprojects.api.projectTags.associateTagsToEntity` | `write` | Associate tags with a module in a project. |
| `projectTags.disassociateTagsFromEntity` | `zohoprojects.api.projectTags.disassociateTagsFromEntity` | `write` | Remove associated tags from a module in a project. |
| `projectTags.getProjectTags` | `zohoprojects.api.projectTags.getProjectTags` | `read` | Retrieve tags from a project. |
| `projectTeams.addTeamInAProject` | `zohoprojects.api.projectTeams.addTeamInAProject` | `write` | Add an existing team to a specific project. |
| `projectTeams.delete` | `zohoprojects.api.projectTeams.delete` | `destructive` | Remove a specific team from a project. |
| `projectTeams.getProjectsTeams` | `zohoprojects.api.projectTeams.getProjectsTeams` | `read` | Retrieve all teams associated with a specific project. |
| `projectUsers.addClientUserToProject` | `zohoprojects.api.projectUsers.addClientUserToProject` | `write` | Add a client user to a specific project. |
| `projectUsers.addUserToProject` | `zohoprojects.api.projectUsers.addUserToProject` | `write` | Add a user to a specific project. |
| `projectUsers.delete` | `zohoprojects.api.projectUsers.delete` | `destructive` | Remove a specific user from a project. |
| `projectUsers.get` | `zohoprojects.api.projectUsers.get` | `read` | Retrieve details of a project user from the Zoho Projects portal. |
| `projectUsers.list` | `zohoprojects.api.projectUsers.list` | `read` | Retrieve all users from a project. |
| `projectUsers.updateUserDetailsInProject` | `zohoprojects.api.projectUsers.updateUserDetailsInProject` | `write` | Modify the details of a specific user in a project. |
| `recordAttachments.getAttachments` | `zohoprojects.api.recordAttachments.getAttachments` | `read` | Retrieve all attachments of a record. |
| `recordAttachments.getAttachmentsCount` | `zohoprojects.api.recordAttachments.getAttachmentsCount` | `read` | Retrieve the count of attachments from a record. |
| `recordAudit.exportRecordStatusTimeline` | `zohoprojects.api.recordAudit.exportRecordStatusTimeline` | `write` | Exports status timeline of a record. |
| `recordAudit.get` | `zohoprojects.api.recordAudit.get` | `read` | Retrieve edits made to a record using a specific audit ID. |
| `recordAudit.getRecordEditCount` | `zohoprojects.api.recordAudit.getRecordEditCount` | `read` | Retrieve the total number of edits made to a record within a module. |
| `recordAudit.list` | `zohoprojects.api.recordAudit.list` | `read` | Retrieve all changes made to a record. |
| `recordAudit.recordStatusTimeline` | `zohoprojects.api.recordAudit.recordStatusTimeline` | `read` | Retrieve the status timeline of a record. |
| `recordComments.addAComment` | `zohoprojects.api.recordComments.addAComment` | `write` | Add a comment to a record. |
| `recordComments.delete` | `zohoprojects.api.recordComments.delete` | `destructive` | Remove a comment from a record. |
| `recordComments.get` | `zohoprojects.api.recordComments.get` | `read` | Retrieve the details of a specific comment from a record. |
| `recordComments.getCommentsCount` | `zohoprojects.api.recordComments.getCommentsCount` | `read` | Retrieve the total number of comments for a record. |
| `recordComments.list` | `zohoprojects.api.recordComments.list` | `read` | Retrieve all comments for a record. |
| `recordComments.update` | `zohoprojects.api.recordComments.update` | `write` | Modify details of an existing comment in a record. |
| `recordCustomView.get` | `zohoprojects.api.recordCustomView.get` | `read` | Get detail of the custom view. |
| `recordExport.createPortalExport` | `zohoprojects.api.recordExport.createPortalExport` | `write` | Create a Custom Module export in the Zoho Projects portal. |
| `recordExport.delete` | `zohoprojects.api.recordExport.delete` | `destructive` | Remove a portal-level Custom Module export. |
| `recordExport.get` | `zohoprojects.api.recordExport.get` | `read` | Retrieve the details of a specific portal-level Custom Module export, including its file format, selected fields, filter criteria, schedule and notified users. |
| `recordExport.getPortalExports` | `zohoprojects.api.recordExport.getPortalExports` | `read` | Retrieve scheduled and completed exports for a portal-level Custom Module. |
| `recordExport.update` | `zohoprojects.api.recordExport.update` | `write` | Modify a portal-level Custom Module export. |
| `recordExport.updatePortalExportStatus` | `zohoprojects.api.recordExport.updatePortalExportStatus` | `write` | Toggle a portal-level Custom Module scheduled export on or off. |
| `recordFollowers.addAFollower` | `zohoprojects.api.recordFollowers.addAFollower` | `write` | Add a follower to the record. |
| `recordFollowers.addOrRemoveFollowers` | `zohoprojects.api.recordFollowers.addOrRemoveFollowers` | `write` | Add or remove multiple followers for a record. |
| `recordFollowers.checkFollower` | `zohoprojects.api.recordFollowers.checkFollower` | `read` | Verify whether the user is a follower. |
| `recordFollowers.getFollowers` | `zohoprojects.api.recordFollowers.getFollowers` | `read` | Retrieve the list of followers from the record. |
| `recordFollowers.removeAFollower` | `zohoprojects.api.recordFollowers.removeAFollower` | `destructive` | Remove a follower from the record. |
| `recordImport.delete` | `zohoprojects.api.recordImport.delete` | `destructive` | Remove an import entry from the table. |
| `recordImport.get` | `zohoprojects.api.recordImport.get` | `read` | Retrieve the details of an import operation. |
| `recordImport.getImportErrorDetails` | `zohoprojects.api.recordImport.getImportErrorDetails` | `read` | Retrieve the error details of the import operation. |
| `recordImport.getImportFileDetails` | `zohoprojects.api.recordImport.getImportFileDetails` | `read` | Retrieve the details of the uploaded files for mapping in import operation. |
| `recordImport.getMyImportDetails` | `zohoprojects.api.recordImport.getMyImportDetails` | `read` | Retrieve the list of import operations. |
| `recordImport.initiateImport` | `zohoprojects.api.recordImport.initiateImport` | `write` | Initiate an import operation for a module by uploading a file. |
| `recordImport.update` | `zohoprojects.api.recordImport.update` | `write` | Modify the details of an import operation. |
| `resourceSkills.getResourceSkills` | `zohoprojects.api.resourceSkills.getResourceSkills` | `read` | Retrieve all skills associated with a specific resource along with their proficiency levels. |
| `resourceSkills.manageResourceSkills` | `zohoprojects.api.resourceSkills.manageResourceSkills` | `write` | Associate or disassociate skills for a specific resource in a single request. |
| `roles.create` | `zohoprojects.api.roles.create` | `write` | Create a new role in the Zoho Projects portal. |
| `roles.delete` | `zohoprojects.api.roles.delete` | `destructive` | Remove a role from a Zoho Projects portal. |
| `roles.get` | `zohoprojects.api.roles.get` | `read` | Retrieve the details of a role from the Zoho Projects portal. |
| `roles.list` | `zohoprojects.api.roles.list` | `read` | Retrieves all roles from the Zoho Projects portal. |
| `roles.setDefaultRole` | `zohoprojects.api.roles.setDefaultRole` | `write` | Set the default role in the Zoho Projects portal. |
| `roles.update` | `zohoprojects.api.roles.update` | `write` | Modify the existing role in the Zoho Projects portal. |
| `search.list` | `zohoprojects.api.search.list` | `read` | Retrieve search results from the Zoho Projects portal. |
| `search.listV3` | `zohoprojects.api.search.listV3` | `read` | Retrieve search results from a project. |
| `settings.getTimeLogSettings` | `zohoprojects.api.settings.getTimeLogSettings` | `read` | Retrieve the time log settings for a specific portal. |
| `settings.getTimeLogSettingsMetaData` | `zohoprojects.api.settings.getTimeLogSettingsMetaData` | `read` | Retrieve the metadata for time log settings in a specific portal. |
| `settings.updateTimeLogSettings` | `zohoprojects.api.settings.updateTimeLogSettings` | `write` | Modify the time log settings of a project. |
| `setup.getTheDateAndTimeSettingsOfThePortal` | `zohoprojects.api.setup.getTheDateAndTimeSettingsOfThePortal` | `read` | Get the date and time settings of the portal. |
| `setup.updateDateAndTimeSettings` | `zohoprojects.api.setup.updateDateAndTimeSettings` | `write` | Update date and time settings for the portal. |
| `skillHistory.getSkillHistory` | `zohoprojects.api.skillHistory.getSkillHistory` | `read` | Retrieve the audit history for a specific skill, including user associations, level updates, and field edits. |
| `skillResources.associateOrDissociateSkillResources` | `zohoprojects.api.skillResources.associateOrDissociateSkillResources` | `write` | Add or remove resources from a specific skill in a single request. |
| `skillResources.bulkUpdateResourceSkillLevels` | `zohoprojects.api.skillResources.bulkUpdateResourceSkillLevels` | `write` | Update the proficiency level of multiple resources for a skill in a single request. |
| `skillResources.getSkillResources` | `zohoprojects.api.skillResources.getSkillResources` | `read` | Retrieve all resources associated with a specific skill along with their proficiency levels. |
| `skillResources.updateResourceSkillLevel` | `zohoprojects.api.skillResources.updateResourceSkillLevel` | `write` | Update the proficiency level of a specific resource for a skill. |
| `skills.create` | `zohoprojects.api.skills.create` | `write` | Create a new skill in the portal that can be associated with users and resources. |
| `skills.delete` | `zohoprojects.api.skills.delete` | `destructive` | Permanently delete a skill from the portal. |
| `skills.get` | `zohoprojects.api.skills.get` | `read` | Retrieve the details of a specific skill, including its associated users and resources. |
| `skills.list` | `zohoprojects.api.skills.list` | `read` | Retrieve all skills in a portal along with their associated users, resources, and proficiency levels. |
| `skills.update` | `zohoprojects.api.skills.update` | `write` | Update the name or description of an existing skill. |
| `skillSettings.updateSkillSetting` | `zohoprojects.api.skillSettings.updateSkillSetting` | `write` | Enable or disable the Skill feature for the portal. |
| `skillUsers.associateOrDissociateSkillUsers` | `zohoprojects.api.skillUsers.associateOrDissociateSkillUsers` | `write` | Add or remove portal users from a specific skill in a single request. |
| `skillUsers.bulkUpdateUserSkillLevels` | `zohoprojects.api.skillUsers.bulkUpdateUserSkillLevels` | `write` | Update the proficiency level of multiple portal users for a skill in a single request. |
| `skillUsers.getSkillUsers` | `zohoprojects.api.skillUsers.getSkillUsers` | `read` | Retrieve all portal users associated with a specific skill along with their proficiency levels. |
| `skillUsers.updateUserSkillLevel` | `zohoprojects.api.skillUsers.updateUserSkillLevel` | `write` | Update the proficiency level of a specific portal user for a skill. |
| `statusTimeline.exportStatusTimeline` | `zohoprojects.api.statusTimeline.exportStatusTimeline` | `write` | Export the status timeline of tasks from a portal. |
| `statusTimeline.fetchTasksStatusHistoryPortal` | `zohoprojects.api.statusTimeline.fetchTasksStatusHistoryPortal` | `read` | Retrieve the status history of all tasks across a portal. |
| `statusTimeline.fetchTasksStatusHistoryProject` | `zohoprojects.api.statusTimeline.fetchTasksStatusHistoryProject` | `read` | Retrieve the status history of all tasks in a project. |
| `statusTimeline.list` | `zohoprojects.api.statusTimeline.list` | `read` | Retrieve the status change timeline for a task. |
| `tags.create` | `zohoprojects.api.tags.create` | `write` | Create new tags in the Zoho Projects portal. |
| `tags.delete` | `zohoprojects.api.tags.delete` | `destructive` | Remove a tag from the Zoho Projects portal. |
| `tags.getTagsProjects` | `zohoprojects.api.tags.getTagsProjects` | `read` | Get associated projects for tags. |
| `tags.list` | `zohoprojects.api.tags.list` | `read` | Retrieve all tags from the Zoho Projects portal. |
| `tags.update` | `zohoprojects.api.tags.update` | `write` | Update a tag in the Zoho Projects portal. |
| `taskAttachment.associateAttachments` | `zohoprojects.api.taskAttachment.associateAttachments` | `write` | Associate attachments to a task. |
| `taskAttachment.list` | `zohoprojects.api.taskAttachment.list` | `read` | Get all attachments of a Task. |
| `taskComments.addComment` | `zohoprojects.api.taskComments.addComment` | `write` | Add a new comment to a task. |
| `taskComments.delete` | `zohoprojects.api.taskComments.delete` | `destructive` | Remove a comment from a task. |
| `taskComments.getComments` | `zohoprojects.api.taskComments.getComments` | `read` | Retrieve all comments from a task. |
| `taskComments.update` | `zohoprojects.api.taskComments.update` | `write` | Modify a comment in a task. |
| `taskCustomView.delete` | `zohoprojects.api.taskCustomView.delete` | `destructive` | Remove a task custom view from the Zoho Projects portal. |
| `taskCustomView.get` | `zohoprojects.api.taskCustomView.get` | `read` | Retrieve the details of a custom task view. |
| `taskCustomView.getTaskCustomViewsInProject` | `zohoprojects.api.taskCustomView.getTaskCustomViewsInProject` | `read` | Retrieve all task custom views available in a project. |
| `taskCustomView.getV3` | `zohoprojects.api.taskCustomView.getV3` | `read` | Get portal Custom View Details. |
| `taskCustomView.markViewAsFavouritePortal` | `zohoprojects.api.taskCustomView.markViewAsFavouritePortal` | `write` | Set a custom view as a favourite at the portal level. |
| `taskCustomView.markViewAsFavouriteProject` | `zohoprojects.api.taskCustomView.markViewAsFavouriteProject` | `write` | Set a custom view as a favourite for a project. |
| `taskCustomView.setViewAsDefaultPortal` | `zohoprojects.api.taskCustomView.setViewAsDefaultPortal` | `write` | Set a custom view as the default view at the portal level. |
| `taskCustomView.setViewAsDefaultProject` | `zohoprojects.api.taskCustomView.setViewAsDefaultProject` | `write` | Set a custom task view as the default view for a project. |
| `taskCustomView.unMarkViewAsFavouritePortal` | `zohoprojects.api.taskCustomView.unMarkViewAsFavouritePortal` | `write` | Remove a custom view from favorites at the portal level. |
| `taskCustomView.unmarkViewAsFavouriteProject` | `zohoprojects.api.taskCustomView.unmarkViewAsFavouriteProject` | `write` | Remove a custom view from the favorite views for a project. |
| `taskDependency.addTaskDependency` | `zohoprojects.api.taskDependency.addTaskDependency` | `write` | Create a dependency between two tasks in a project. |
| `taskDependency.deleteDependency` | `zohoprojects.api.taskDependency.deleteDependency` | `destructive` | Remove a task dependency between tasks in a project. |
| `taskDependency.updateDependency` | `zohoprojects.api.taskDependency.updateDependency` | `write` | Modify the dependency between tasks in a project. |
| `taskFollowers.addTaskFollowers` | `zohoprojects.api.taskFollowers.addTaskFollowers` | `write` | Add followers to a task. |
| `taskFollowers.addUpdateTaskFollowers` | `zohoprojects.api.taskFollowers.addUpdateTaskFollowers` | `write` | API to add or update followers to a given task. |
| `taskFollowers.getTaskFollowers` | `zohoprojects.api.taskFollowers.getTaskFollowers` | `read` | Retrieve followers for a task. |
| `taskFollowers.selfFollowATask` | `zohoprojects.api.taskFollowers.selfFollowATask` | `write` | Follow a task in a project. |
| `taskFollowers.unfollowATask` | `zohoprojects.api.taskFollowers.unfollowATask` | `write` | API to unfollow a given task. |
| `taskListComments.addComment` | `zohoprojects.api.taskListComments.addComment` | `write` | Add a comment to a task list. |
| `taskListComments.delete` | `zohoprojects.api.taskListComments.delete` | `destructive` | Remove a comment from a task list. |
| `taskListComments.get` | `zohoprojects.api.taskListComments.get` | `read` | Retrieve a specific comment from a task list. |
| `taskListComments.getComments` | `zohoprojects.api.taskListComments.getComments` | `read` | Retrieve multiple comments from a task list. |
| `taskListComments.update` | `zohoprojects.api.taskListComments.update` | `write` | Modify a comment in a task list. |
| `taskListFollowers.followTaskList` | `zohoprojects.api.taskListFollowers.followTaskList` | `write` | Follow a task list to receive updates and notifications. |
| `taskListFollowers.getTaskListFollowers` | `zohoprojects.api.taskListFollowers.getTaskListFollowers` | `read` | Retrieve the list of followers for a specific task list. |
| `taskListFollowers.unfollowTaskList` | `zohoprojects.api.taskListFollowers.unfollowTaskList` | `write` | Unfollow a task list to stop receiving its notifications. |
| `taskLists.cloneTaskList` | `zohoprojects.api.taskLists.cloneTaskList` | `write` | Create a task list in the specified project by cloning an existing task list from a project, project template, or task template. |
| `taskLists.closeTaskList` | `zohoprojects.api.taskLists.closeTaskList` | `write` | Modify status of the task list as closed in a project. |
| `taskLists.createDefaultTasklist` | `zohoprojects.api.taskLists.createDefaultTasklist` | `write` | Create Default tasklist for a Project. |
| `taskLists.createTaskList` | `zohoprojects.api.taskLists.createTaskList` | `write` | Add a Task list to the project. |
| `taskLists.delete` | `zohoprojects.api.taskLists.delete` | `destructive` | Remove a task list from the project. |
| `taskLists.get` | `zohoprojects.api.taskLists.get` | `read` | Retrieve the details of a specific task list. |
| `taskLists.getTaskListsByPortal` | `zohoprojects.api.taskLists.getTaskListsByPortal` | `read` | Retrieve task lists from the Zoho Projects portal. |
| `taskLists.list` | `zohoprojects.api.taskLists.list` | `read` | Retrieve task lists associated with a specific project. |
| `taskLists.update` | `zohoprojects.api.taskLists.update` | `write` | Modify details of the task list in a project. |
| `taskListTemplates.getTaskListsFromATemplate` | `zohoprojects.api.taskListTemplates.getTaskListsFromATemplate` | `read` | Retrieves task lists that are associated with a template in the Zoho Projects portal. |
| `taskListTemplates.getTasksFromTaskListTemplate` | `zohoprojects.api.taskListTemplates.getTasksFromTaskListTemplate` | `read` | Retrieve tasks from a task list template. |
| `taskListTemplates.makeTaskListATemplate` | `zohoprojects.api.taskListTemplates.makeTaskListATemplate` | `write` | Convert a task list into a template in a project. |
| `tasks.associateBugs` | `zohoprojects.api.tasks.associateBugs` | `write` | Associate bugs to a task. |
| `tasks.bulkUpdateTasks` | `zohoprojects.api.tasks.bulkUpdateTasks` | `write` | Modify multiple tasks at once in the Zoho Projects portal. |
| `tasks.cloneATask` | `zohoprojects.api.tasks.cloneATask` | `write` | Clone a task to create multiple instances within the project. |
| `tasks.convertToSubtask` | `zohoprojects.api.tasks.convertToSubtask` | `write` | Convert a task into a subtask under a specified parent task in the project. |
| `tasks.convertToTask` | `zohoprojects.api.tasks.convertToTask` | `write` | Convert a subtask into a root task in the project. |
| `tasks.create` | `zohoprojects.api.tasks.create` | `write` | Add a task to the project. |
| `tasks.createMultipleTasks` | `zohoprojects.api.tasks.createMultipleTasks` | `write` | Add a task to the project. |
| `tasks.delete` | `zohoprojects.api.tasks.delete` | `destructive` | Remove a task from the project. |
| `tasks.get` | `zohoprojects.api.tasks.get` | `read` | Retrieve the details of a specific task in a project. |
| `tasks.getTasksAttachments` | `zohoprojects.api.tasks.getTasksAttachments` | `read` | Get Tasks Attachments. |
| `tasks.list` | `zohoprojects.api.tasks.list` | `read` | Retrieve all tasks from a specific project. |
| `tasks.listV3` | `zohoprojects.api.tasks.listV3` | `read` | Retrieve all tasks across the Zoho Projects portal. |
| `tasks.makeAsTasklist` | `zohoprojects.api.tasks.makeAsTasklist` | `write` | to make the parent task as Tasklist. |
| `tasks.moveTask` | `zohoprojects.api.tasks.moveTask` | `write` | Move a task to a different task list or milestone within a project. |
| `tasks.reorderTasks` | `zohoprojects.api.tasks.reorderTasks` | `write` | Update the order of tasks within a task list. |
| `tasks.taskCountByProject` | `zohoprojects.api.tasks.taskCountByProject` | `read` | Displays the total number of tasks associated with each project. |
| `tasks.update` | `zohoprojects.api.tasks.update` | `write` | Modify details of the task in a project. |
| `tasks.uploadPdfLogo` | `zohoprojects.api.tasks.uploadPdfLogo` | `write` | Upload PDF Logo in Zoho Projects. |
| `teamFolder.associateTeamFoldersToTheProject` | `zohoprojects.api.teamFolder.associateTeamFoldersToTheProject` | `write` | Associate existing team folders with a project. |
| `teamFolder.createProjectTeamFolder` | `zohoprojects.api.teamFolder.createProjectTeamFolder` | `write` | Create a team folder in a project. |
| `teamFolder.delete` | `zohoprojects.api.teamFolder.delete` | `destructive` | Delete a team folder from a project. |
| `teamFolder.disassociateTeamFolder` | `zohoprojects.api.teamFolder.disassociateTeamFolder` | `destructive` | Disassociate a team folder from a project. |
| `teamFolder.get` | `zohoprojects.api.teamFolder.get` | `read` | Retrieve the team folder settings of a project. |
| `teamFolder.update` | `zohoprojects.api.teamFolder.update` | `write` | Modify the settings of a team folder in a project. |
| `teams.create` | `zohoprojects.api.teams.create` | `write` | Create a new team in a specific portal. |
| `teams.delete` | `zohoprojects.api.teams.delete` | `destructive` | Remove a specific team from a portal. |
| `teams.getTeamsProjects` | `zohoprojects.api.teams.getTeamsProjects` | `read` | Retrieve all projects associated with teams in a specific portal. |
| `teams.getTeamUsers` | `zohoprojects.api.teams.getTeamUsers` | `read` | Retrieve all users across teams in a specific portal. |
| `teams.list` | `zohoprojects.api.teams.list` | `read` | Retrieve all teams in a specific portal. |
| `teams.update` | `zohoprojects.api.teams.update` | `write` | Modify the details of a specific team in a portal. |
| `timeLogOperations.addTimeLog` | `zohoprojects.api.timeLogOperations.addTimeLog` | `write` | Add a time log to a project. |
| `timeLogOperations.delete` | `zohoprojects.api.timeLogOperations.delete` | `destructive` | Remove the time log from a project. |
| `timeLogOperations.get` | `zohoprojects.api.timeLogOperations.get` | `read` | Retrieve time log details from a project. |
| `timeLogOperations.update` | `zohoprojects.api.timeLogOperations.update` | `write` | Modify the time log in a project. |
| `timeLogs.get` | `zohoprojects.api.timeLogs.get` | `read` | Retrieve time log details from a project. |
| `timers.delete` | `zohoprojects.api.timers.delete` | `destructive` | Remove a timer entry from the Zoho Projects portal. |
| `timers.editTimerNotesByLogId` | `zohoprojects.api.timers.editTimerNotesByLogId` | `write` | Modify the notes for a timer associated with a specific time log entry in a project. |
| `timers.list` | `zohoprojects.api.timers.list` | `read` | Retrieve timer details for a specific time log entry in a project. |
| `timers.pauseARunningTimerInTheZohoProjectsPortal` | `zohoprojects.api.timers.pauseARunningTimerInTheZohoProjectsPortal` | `write` | Pause a running timer in the Zoho Projects portal. |
| `timers.pushGenericTimersNotification` | `zohoprojects.api.timers.pushGenericTimersNotification` | `write` | Push generic timers notification. |
| `timers.resumeAPausedTimerInTheZohoProjectsPortal` | `zohoprojects.api.timers.resumeAPausedTimerInTheZohoProjectsPortal` | `write` | Resume a paused timer in the Zoho Projects portal. |
| `timers.retrieveRunningTimersZohoProjectsPortal` | `zohoprojects.api.timers.retrieveRunningTimersZohoProjectsPortal` | `read` | Retrieve all running timers from the Zoho Projects portal. |
| `timers.startANewTimerForAModule` | `zohoprojects.api.timers.startANewTimerForAModule` | `write` | Start a new timer for a module. |
| `timers.stopARunningTimerInTheZohoProjectsPortal` | `zohoprojects.api.timers.stopARunningTimerInTheZohoProjectsPortal` | `write` | Stop a running timer in the Zoho Projects portal. |
| `timesheetReports.getTimeLogClientReport` | `zohoprojects.api.timesheetReports.getTimeLogClientReport` | `read` | Get time log client report. |
| `timesheetReports.getTimeLogProjectReport` | `zohoprojects.api.timesheetReports.getTimeLogProjectReport` | `read` | Get time log project report. |
| `timesheetReports.getTimeLogReportCount` | `zohoprojects.api.timesheetReports.getTimeLogReportCount` | `read` | Retrieve time log report count. |
| `timesheetReports.getTimeLogReportForPortal` | `zohoprojects.api.timesheetReports.getTimeLogReportForPortal` | `read` | Retrieve time log reports from the Zoho Projects portal. |
| `timesheetReports.getTimeLogReportForProject` | `zohoprojects.api.timesheetReports.getTimeLogReportForProject` | `read` | Retrieve time log reports from a project. |
| `trash.deleteRecords` | `zohoprojects.api.trash.deleteRecords` | `destructive` | Remove records from the recycle bin permanently. |
| `trash.emptyRecyleBin` | `zohoprojects.api.trash.emptyRecyleBin` | `destructive` | Delete all records from the recycle bin permanently. |
| `trash.getTrashedRecords` | `zohoprojects.api.trash.getTrashedRecords` | `read` | Retrieve records that have been moved to the recycle bin. |
| `trash.moveRecordsToTrash` | `zohoprojects.api.trash.moveRecordsToTrash` | `write` | Move records to the recycle bin. |
| `trash.restoreRecordsFromTrash` | `zohoprojects.api.trash.restoreRecordsFromTrash` | `write` | Restore records from the recycle bin. |
| `userExports.get` | `zohoprojects.api.userExports.get` | `read` | Retrieve the details of a specific project user export using its export ID. |
| `userExports.getPortalUserExportHistory` | `zohoprojects.api.userExports.getPortalUserExportHistory` | `read` | Retrieve the export history of portal users from the past 15 days. |
| `userExports.getProjectUserExportHistory` | `zohoprojects.api.userExports.getProjectUserExportHistory` | `read` | Retrieve the export history of project users from the past 15 days. |
| `userExports.getV3` | `zohoprojects.api.userExports.getV3` | `read` | Retrieve the details of a specific portal user export using its export ID. |
| `userExports.initiatePortalUserExport` | `zohoprojects.api.userExports.initiatePortalUserExport` | `write` | Export the portal users from the Zoho Projects portal. |
| `userExports.initiateProjectUserExport` | `zohoprojects.api.userExports.initiateProjectUserExport` | `write` | Export all users in a specific project. |
| `userHierarchy.getSubordinatesOfTheUser` | `zohoprojects.api.userHierarchy.getSubordinatesOfTheUser` | `read` | Retrieve all subordinates of a specific user in a portal. |
| `userPermissions.editPermissionsForAUserInProject` | `zohoprojects.api.userPermissions.editPermissionsForAUserInProject` | `write` | Modify project permissions for a user. |
| `userPermissions.getFieldPermissionsForAUserInProject` | `zohoprojects.api.userPermissions.getFieldPermissionsForAUserInProject` | `read` | Retrieve field permission details of a user in a project. |
| `userPermissions.getFieldPermissionsForUsersInProject` | `zohoprojects.api.userPermissions.getFieldPermissionsForUsersInProject` | `read` | Retrieve module field permissions of multiple users in a project. |
| `userPermissions.getPermissionsForUserInProject` | `zohoprojects.api.userPermissions.getPermissionsForUserInProject` | `read` | Retrieve project permission details of the user. |
| `userPermissions.getPermissionsForUsersInProject` | `zohoprojects.api.userPermissions.getPermissionsForUsersInProject` | `read` | Retrieve module permission details of a user in a project. |
| `users.activateAUser` | `zohoprojects.api.users.activateAUser` | `write` | Activate a specific user in a portal. |
| `users.activateClientUser` | `zohoprojects.api.users.activateClientUser` | `write` | Activate a specific client user in a portal. |
| `users.addClientUserToPortal` | `zohoprojects.api.users.addClientUserToPortal` | `write` | Add a new client user to the Zoho Projects portal. |
| `users.create` | `zohoprojects.api.users.create` | `write` | Add a new user to the Zoho Projects portal. |
| `users.deactivateClientUser` | `zohoprojects.api.users.deactivateClientUser` | `write` | Deactivate a specific client user in a portal. |
| `users.deactivateUser` | `zohoprojects.api.users.deactivateUser` | `write` | Deactivate a specific user in a portal. |
| `users.delete` | `zohoprojects.api.users.delete` | `destructive` | Remove a specific user from a portal. |
| `users.get` | `zohoprojects.api.users.get` | `read` | Retrieve details of a user from the Zoho Projects portal. |
| `users.getUserAuditLog` | `zohoprojects.api.users.getUserAuditLog` | `read` | Retrieve audit details of a user from the Zoho Projects portal. |
| `users.getUsersLicenseDetails` | `zohoprojects.api.users.getUsersLicenseDetails` | `read` | Retrieve the license details of portal and client users in a specific portal. |
| `users.getUserTeamsById` | `zohoprojects.api.users.getUserTeamsById` | `read` | Retrieve the details of the teams associated with a user. |
| `users.list` | `zohoprojects.api.users.list` | `read` | Retrieve all users, client users, and contacts from the Zoho Projects portal. |
| `users.listV3` | `zohoprojects.api.users.listV3` | `read` | Retrieve all projects associated with a specific user in a portal. |
| `users.update` | `zohoprojects.api.users.update` | `write` | Modify the details of an existing user in the Zoho Projects portal. |
| `users.updateUsersV31` | `zohoprojects.api.users.updateUsersV31` | `write` | Modify the details of existing users in the Zoho Projects portal. |
| `usersInvitationTemplates.createInvitationTemplate` | `zohoprojects.api.usersInvitationTemplates.createInvitationTemplate` | `write` | Create a new invitation template in the Zoho Projects portal. |
| `usersInvitationTemplates.delete` | `zohoprojects.api.usersInvitationTemplates.delete` | `destructive` | Remove a specific invitation template from the Zoho Projects portal. |
| `usersInvitationTemplates.get` | `zohoprojects.api.usersInvitationTemplates.get` | `read` | Retrieve the details of a specific invitation template in a portal. |
| `usersInvitationTemplates.list` | `zohoprojects.api.usersInvitationTemplates.list` | `read` | Retrieve all invitation templates from a portal. |
| `usersInvitationTemplates.removeDefaultInvitationTemplate` | `zohoprojects.api.usersInvitationTemplates.removeDefaultInvitationTemplate` | `destructive` | Remove the invitation template as the default. |
| `usersInvitationTemplates.setDefaultInvitationTemplate` | `zohoprojects.api.usersInvitationTemplates.setDefaultInvitationTemplate` | `write` | Set the invitation template as the default one. |
| `usersInvitationTemplates.update` | `zohoprojects.api.usersInvitationTemplates.update` | `write` | Update a specific invitation template in a portal. |
| `userSkills.getUserSkills` | `zohoprojects.api.userSkills.getUserSkills` | `read` | Retrieve all skills associated with a specific portal user along with their proficiency levels. |
| `userSkills.manageUserSkills` | `zohoprojects.api.userSkills.manageUserSkills` | `write` | Associate or dissociate skills for a specific portal user in a single request. |
| `workload.createOrUpdateCustomWorkloadReport` | `zohoprojects.api.workload.createOrUpdateCustomWorkloadReport` | `write` | Create or Update a custom workload report in the Zoho projects portal. |
| `workload.getAllocatedWorkDetails` | `zohoprojects.api.workload.getAllocatedWorkDetails` | `read` | Retrieve allocated work details of an existing user or resource from the Zoho Projects portal. |
| `workload.getAllocatedWorkDetailsOfMultipleUsers` | `zohoprojects.api.workload.getAllocatedWorkDetailsOfMultipleUsers` | `read` | Retrieve allocated work details of multiple users or resources from the Zoho Projects portal. |
| `workload.getRecordsInAGroup` | `zohoprojects.api.workload.getRecordsInAGroup` | `read` | Retrieve the list of records that belong to a specific group in the workload report. |
| `workload.getRecordsInMultipleGroups` | `zohoprojects.api.workload.getRecordsInMultipleGroups` | `read` | Retrieve the list of records across multiple groups in the workload report. |
| `workload.getWorkloadReportGroups` | `zohoprojects.api.workload.getWorkloadReportGroups` | `read` | Retrieve the groups from the workload report. |
| `workload.getWorkloadReportMetaDetails` | `zohoprojects.api.workload.getWorkloadReportMetaDetails` | `read` | Retrieve workload report meta details from the Zoho projects portal. |
| `workload.getWorkloadTaskEntityDetails` | `zohoprojects.api.workload.getWorkloadTaskEntityDetails` | `read` | Retrieve the workload details of a task from the Zoho Projects portal. |
| `workload.list` | `zohoprojects.api.workload.list` | `read` | Retrieve workload report details from the Zoho projects portal. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohoprojects

## License

Apache-2.0
