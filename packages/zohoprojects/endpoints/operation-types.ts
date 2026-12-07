// Generated from ZohoProjects's OpenAPI spec (https://projects.zoho.com/api-docs,
// fetched 2026-12-08); zohoprojects-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type ZohoProjectsJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoProjectsJsonValue[]
	| { [key: string]: ZohoProjectsJsonValue | undefined };

export const ZOHOPROJECTS_OPERATION_IDS = [
	'approvers.getDefaultApprover',
	'approvers.updateDefaultApprover',
	'attachments.addAttachmentsToComments',
	'attachments.associateAttachment',
	'attachments.associateAttachments',
	'attachments.associateMultipleAttachments',
	'attachments.attachFiles',
	'attachments.disassociateAttachments',
	'attachments.disassociateMultipleAttachments',
	'attachments.get',
	'attachments.list',
	'attachments.uploadBase64Files',
	'attachments.uploadGlobalAttachments',
	'baseline.create',
	'baseline.getBaselines',
	'baseline.getTaskDetailsFromBaseline',
	'blueprints.executeBlueprintTransition',
	'blueprints.getNextTransitions',
	'blueprints.getTransitionDuringData',
	'blueprints.list',
	'budget.addCurrency',
	'budget.delete',
	'budget.getCurrencySetting',
	'budget.list',
	'budget.update',
	'budget.updateBudgetSetting',
	'bugAssociation.associateBugs2',
	'bugAssociation.disassociateBug',
	'bugAssociation.getAssociatedBugs',
	'bulkRead.createBulkReadJob',
	'bulkRead.getBulkReadFields',
	'bulkTimeLogs.addBulkTimeLog',
	'bulkTimeLogs.bulkDeleteTimeLogsV31',
	'bulkTimeLogs.bulkUpdateTimeLogsV31',
	'bulkTimeLogs.list',
	'bulkTimeLogs.listV3',
	'businessHours.associateOrDisassociateUser',
	'businessHours.create',
	'businessHours.delete',
	'businessHours.get',
	'businessHours.getIanaTimeZones',
	'businessHours.getUsersFromBusinessHours',
	'businessHours.list',
	'businessHours.setDefaultBusinessHours',
	'businessHours.updateBusinessHours',
	'clientsAndCustomers.addCustomersByPortal',
	'clientsAndCustomers.delete',
	'clientsAndCustomers.deleteV3',
	'clientsAndCustomers.getCustomersAll',
	'clientsAndCustomers.getCustomersByClientUser',
	'clientsAndCustomers.list',
	'clientsAndCustomers.update',
	'clientsAndCustomers.updateCustomerProjects',
	'contacts.convertContactToClientUser',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'customDomain.deleteCustomDomain',
	'customDomain.getCustomDomainValidate',
	'customDomain.list',
	'customDomain.postCustomDomain',
	'customDomain.putCustomDomainStatus',
	'customFunctions.executeACustomFunction',
	'customModuleRecords.createARecord',
	'customModuleRecords.createMultipleRecords',
	'customModuleRecords.delete',
	'customModuleRecords.get',
	'customModuleRecords.getEntitiesList',
	'customModuleRecords.getRecordCount',
	'customModuleRecords.restoreARecord',
	'customModuleRecords.trashARecord',
	'customModuleRecords.update',
	'customModuleRecords.updateMultipleRecords',
	'customViews.markViewAsFavouritePortal',
	'customViews.markViewAsFavouriteProject',
	'customViews.setViewAsDefaultPortal',
	'customViews.setViewAsDefaultProject',
	'customViews.unMarkViewAsFavouritePortal',
	'customViews.unmarkViewAsFavouriteProject',
	'dataBackup.getPortalExportHistory',
	'dataBackup.portalExportStatus',
	'dataBackup.schedulePortalExport',
	'documents.getATeamFolderAssociatedToAProject',
	'documents.list',
	'eventComments.addNewEventComment',
	'eventComments.delete',
	'eventComments.get',
	'eventComments.getEventComments',
	'eventComments.update',
	'events.create',
	'events.delete',
	'events.get',
	'events.getEventParticipants',
	'events.list',
	'events.update',
	'extensions.get',
	'extensions.installExtension',
	'extensions.uninstallExtension',
	'extensions.update',
	'extensions.updateExtensionVersion',
	'feedStatus.postProjectStatus',
	'feedStatus.projectStatus',
	'folder.associateFoldersToTheProject',
	'folder.createProjectFolders',
	'folder.delete',
	'folder.disassociateFolders',
	'folder.get',
	'folder.list',
	'folder.update',
	'forumAssociation.associateForumsToTask',
	'forumAssociation.disassociateForumsFromATask',
	'forumAssociation.getForums',
	'forumCategories.addNewCategory',
	'forumCategories.delete',
	'forumCategories.getCategories',
	'forumCategories.update',
	'forumComments.addComment',
	'forumComments.delete',
	'forumComments.get',
	'forumComments.getComments',
	'forumComments.getV3',
	'forumComments.markBestAnswer',
	'forumComments.unmarkBestAnswer',
	'forumComments.update',
	'forumFollowers.followForum',
	'forumFollowers.getFollowersOfAForum',
	'forumFollowers.unfollowForum',
	'forums.create',
	'forums.delete',
	'forums.getTasksOfAForum',
	'forums.list',
	'forums.update',
	'forums.viewForumDetails',
	'holidays.createAHolidayList',
	'holidays.delete',
	'holidays.get',
	'holidays.getAssociatedBusinessHours',
	'holidays.getHolidayLists',
	'holidays.list',
	'holidays.update',
	'issueAttachment.associateAttachments',
	'issueAttachment.dissociateAttachment',
	'issueAttachment.getAttachments',
	'issueComments.addComment',
	'issueComments.delete',
	'issueComments.get',
	'issueComments.getCommentAttachment',
	'issueComments.getComments',
	'issueComments.update',
	'issueCustomViews.get',
	'issueCustomViews.getCustomViews',
	'issueCustomViews.list',
	'issueFollowers.addIssueFollowers',
	'issueFollowers.followanIssue',
	'issueFollowers.getFollowersOfAnIssue',
	'issueFollowers.getFollowersofanIssueV31',
	'issueFollowers.removeFollowers',
	'issueFollowers.unfollowanIssue',
	'issueLinkTypes.createorUpdateLinkType',
	'issueLinkTypes.delete',
	'issueLinkTypes.getLinkTypes',
	'issueLinking.bulkLinkIssues',
	'issueLinking.changeLinkType',
	'issueLinking.createIssueLinkV31',
	'issueLinking.deleteIssueLinksV31',
	'issueLinking.getLinkedIssues',
	'issueLinking.getLinkedIssuesV31',
	'issueLinking.linkIssues',
	'issueLinking.unlinkIssues',
	'issueLinking.update',
	'issueResolution.addResolution',
	'issueResolution.addResolutionV31',
	'issueResolution.deleteResolution',
	'issueResolution.deleteResolutionV31',
	'issueResolution.getResolution',
	'issueResolution.getResolutionV31',
	'issueResolution.updateResolution',
	'issueResolution.updateResolutionV31',
	'issueTaskMapping.associateTasksForAnIssue',
	'issueTaskMapping.bulkAssociateTasks',
	'issueTaskMapping.dissociateTask',
	'issueTaskMapping.getAssociatedIssuesforaTask',
	'issueTaskMapping.getAssociatedTasks',
	'issueTaskMapping.getAssociatedTasksOfIssues',
	'issueTaskMapping.getAssociatedTasksforanIssue',
	'issueTaskMapping.linkTaskstoIssues',
	'issueTaskMapping.unlinkTasksfromIssues',
	'issues.cloneAnIssue',
	'issues.create',
	'issues.delete',
	'issues.get',
	'issues.getIssueActivities',
	'issues.getIssueDescription',
	'issues.getStatusTimelineV31',
	'issues.getStatusTransition',
	'issues.list',
	'issues.listV3',
	'issues.moveAnIssue',
	'issues.update',
	'leaves.addLeaves',
	'leaves.delete',
	'leaves.get',
	'leaves.list',
	'leaves.update',
	'marketplace.deleteProperty',
	'marketplace.getExtensionConfiguration',
	'marketplace.getProperty',
	'marketplace.storeProperty',
	'marketplace.updateProperty',
	'meta.getBlockingwaitingTasks',
	'moduleFields.createOrUpdateField',
	'moduleFields.delete',
	'moduleFields.getAssociatedLayouts',
	'moduleFields.getAssociatedProjects',
	'moduleFields.getFieldInfoForACustomModule',
	'moduleIntegration.getIntegrationDetails',
	'moduleIntegrationField.getModulesFields',
	'moduleIntegrationField.getServices',
	'moduleIntegrationField.getServicesModules',
	'moduleLayouts.createALayout',
	'moduleLayouts.delete',
	'moduleLayouts.disassociateAFieldFromALayout',
	'moduleLayouts.get',
	'moduleLayouts.getAssociatedEntitiesOfLayout',
	'moduleLayouts.getDefaultLayout',
	'moduleLayouts.getLayoutList',
	'moduleLayouts.update',
	'moduleMeta.getModuleFields',
	'moduleOptions.createBulkOptions',
	'moduleOptions.deleteOrDisassociateBulkOptions',
	'moduleOptions.getOptionsListForAField',
	'moduleOptions.updateBulkOptions',
	'moduleSections.createOrUpdateSection',
	'moduleSections.delete',
	'modules.create',
	'modules.delete',
	'modules.get',
	'modules.getConfiguration',
	'modules.getGlobalStatuses',
	'modules.list',
	'modules.moveAModuleToTrash',
	'modules.recoverAModule',
	'modules.update',
	'modules.updateV3',
	'myPermissions.getCurrentUserFieldPermissionDetails',
	'myPermissions.getCurrentUserFieldPermissions',
	'myPermissions.getCurrentUserFieldPermissionsInProject',
	'myPermissions.getCurrentUserPermissionsInProject',
	'payments.getLicenseDetails',
	'permissions.grantAccessForAProfile',
	'permissions.grantFieldAccessForAProfile',
	'permissions.list',
	'permissions.listV3',
	'permissions.listV3Getfieldpermissionforprofiles',
	'permissions.listV3Getpermissionforaprofile',
	'permissions.listV3Getpermissionforprofiles',
	'permissions.revokeAccessForAProfile',
	'permissions.revokeFieldAccessForAProfile',
	'phaseComments.addComment',
	'phaseComments.delete',
	'phaseComments.getComments',
	'phaseComments.update',
	'phaseFollowers.addFollowers',
	'phaseFollowers.getFollowers',
	'phaseFollowers.removeFollowers',
	'phases.clonePhase',
	'phases.create',
	'phases.delete',
	'phases.get',
	'phases.getPhaseActivities',
	'phases.getStatusTransition',
	'phases.list',
	'phases.listV31',
	'phases.movePhase',
	'phases.update',
	'pins.createTimeLogPin',
	'pins.delete',
	'pins.getPinnedTimeLogsPortal',
	'pins.list',
	'pins.update',
	'portals.get',
	'portals.list',
	'profiles.create',
	'profiles.delete',
	'profiles.get',
	'profiles.list',
	'profiles.setDefaultProfile',
	'profiles.update',
	'projectComments.addComment',
	'projectComments.delete',
	'projectComments.get',
	'projectComments.getComments',
	'projectComments.update',
	'projectContacts.associateExistingContacts',
	'projectContacts.deleteMultipleContacts',
	'projectContacts.disassociateContact',
	'projectContacts.getCustomerContactsByProject',
	'projectCustomView.getCustomViewList',
	'projectCustomView.projectsCustomViewDetailsAssociatedFields',
	'projectCustomView.updateProjectsDefaultView',
	'projectCustomView.updateProjectsFavoriteView',
	'projectCustomers.addCustomersByProject',
	'projectCustomers.associateCustomersToProject',
	'projectCustomers.delete',
	'projectCustomers.deleteV3',
	'projectCustomers.getCrmAccountsOfAProject',
	'projectCustomers.getCrmContactsOfAProject',
	'projectCustomers.getCrmDealsAssociatedWithAProject',
	'projectCustomers.getProjectCustomersAll',
	'projectCustomers.getProjectUsersByCustomer',
	'projectCustomers.updatePrimaryCustomer',
	'projectExport.delete',
	'projectExport.exportOrScheduleProjectExport',
	'projectExport.getProjectExportForm',
	'projectExport.getProjectExportsDetails',
	'projectExport.update',
	'projectGroup.createProjectGroup',
	'projectGroup.delete',
	'projectGroup.getUsersProjectGroups',
	'projectGroup.list',
	'projectGroup.update',
	'projectTags.associateTagsToEntity',
	'projectTags.disassociateTagsFromEntity',
	'projectTags.getProjectTags',
	'projectTeams.addTeamInAProject',
	'projectTeams.delete',
	'projectTeams.getProjectsTeams',
	'projectUsers.addClientUserToProject',
	'projectUsers.addUserToProject',
	'projectUsers.delete',
	'projectUsers.get',
	'projectUsers.list',
	'projectUsers.updateUserDetailsInProject',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.getProjectAssociatedModules',
	'projects.list',
	'projects.restoreAProject',
	'projects.trashAProject',
	'projects.update',
	'recordAttachments.getAttachments',
	'recordAttachments.getAttachmentsCount',
	'recordAudit.exportRecordStatusTimeline',
	'recordAudit.get',
	'recordAudit.getRecordEditCount',
	'recordAudit.list',
	'recordAudit.recordStatusTimeline',
	'recordComments.addAComment',
	'recordComments.delete',
	'recordComments.get',
	'recordComments.getCommentsCount',
	'recordComments.list',
	'recordComments.update',
	'recordCustomView.get',
	'recordExport.createPortalExport',
	'recordExport.delete',
	'recordExport.get',
	'recordExport.getPortalExports',
	'recordExport.update',
	'recordExport.updatePortalExportStatus',
	'recordFollowers.addAFollower',
	'recordFollowers.addOrRemoveFollowers',
	'recordFollowers.checkFollower',
	'recordFollowers.getFollowers',
	'recordFollowers.removeAFollower',
	'recordImport.delete',
	'recordImport.get',
	'recordImport.getImportErrorDetails',
	'recordImport.getImportFileDetails',
	'recordImport.getMyImportDetails',
	'recordImport.initiateImport',
	'recordImport.update',
	'resourceSkills.getResourceSkills',
	'resourceSkills.manageResourceSkills',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.setDefaultRole',
	'roles.update',
	'search.list',
	'search.listV3',
	'settings.getTimeLogSettings',
	'settings.getTimeLogSettingsMetaData',
	'settings.updateTimeLogSettings',
	'setup.getTheDateAndTimeSettingsOfThePortal',
	'setup.updateDateAndTimeSettings',
	'skillHistory.getSkillHistory',
	'skillResources.associateOrDissociateSkillResources',
	'skillResources.bulkUpdateResourceSkillLevels',
	'skillResources.getSkillResources',
	'skillResources.updateResourceSkillLevel',
	'skillSettings.updateSkillSetting',
	'skillUsers.associateOrDissociateSkillUsers',
	'skillUsers.bulkUpdateUserSkillLevels',
	'skillUsers.getSkillUsers',
	'skillUsers.updateUserSkillLevel',
	'skills.create',
	'skills.delete',
	'skills.get',
	'skills.list',
	'skills.update',
	'statusTimeline.exportStatusTimeline',
	'statusTimeline.fetchTasksStatusHistoryPortal',
	'statusTimeline.fetchTasksStatusHistoryProject',
	'statusTimeline.list',
	'tags.create',
	'tags.delete',
	'tags.getTagsProjects',
	'tags.list',
	'tags.update',
	'taskAttachment.associateAttachments',
	'taskAttachment.list',
	'taskComments.addComment',
	'taskComments.delete',
	'taskComments.getComments',
	'taskComments.update',
	'taskCustomView.delete',
	'taskCustomView.get',
	'taskCustomView.getTaskCustomViewsInProject',
	'taskCustomView.getV3',
	'taskCustomView.markViewAsFavouritePortal',
	'taskCustomView.markViewAsFavouriteProject',
	'taskCustomView.setViewAsDefaultPortal',
	'taskCustomView.setViewAsDefaultProject',
	'taskCustomView.unMarkViewAsFavouritePortal',
	'taskCustomView.unmarkViewAsFavouriteProject',
	'taskDependency.addTaskDependency',
	'taskDependency.deleteDependency',
	'taskDependency.updateDependency',
	'taskFollowers.addTaskFollowers',
	'taskFollowers.addUpdateTaskFollowers',
	'taskFollowers.getTaskFollowers',
	'taskFollowers.selfFollowATask',
	'taskFollowers.unfollowATask',
	'taskListComments.addComment',
	'taskListComments.delete',
	'taskListComments.get',
	'taskListComments.getComments',
	'taskListComments.update',
	'taskListFollowers.followTaskList',
	'taskListFollowers.getTaskListFollowers',
	'taskListFollowers.unfollowTaskList',
	'taskListTemplates.getTaskListsFromATemplate',
	'taskListTemplates.getTasksFromTaskListTemplate',
	'taskListTemplates.makeTaskListATemplate',
	'taskLists.cloneTaskList',
	'taskLists.closeTaskList',
	'taskLists.createDefaultTasklist',
	'taskLists.createTaskList',
	'taskLists.delete',
	'taskLists.get',
	'taskLists.getTaskListsByPortal',
	'taskLists.list',
	'taskLists.update',
	'tasks.associateBugs',
	'tasks.bulkUpdateTasks',
	'tasks.cloneATask',
	'tasks.convertToSubtask',
	'tasks.convertToTask',
	'tasks.create',
	'tasks.createMultipleTasks',
	'tasks.delete',
	'tasks.get',
	'tasks.getTasksAttachments',
	'tasks.list',
	'tasks.listV3',
	'tasks.makeAsTasklist',
	'tasks.moveTask',
	'tasks.reorderTasks',
	'tasks.taskCountByProject',
	'tasks.update',
	'tasks.uploadPdfLogo',
	'teamFolder.associateTeamFoldersToTheProject',
	'teamFolder.createProjectTeamFolder',
	'teamFolder.delete',
	'teamFolder.disassociateTeamFolder',
	'teamFolder.get',
	'teamFolder.update',
	'teams.create',
	'teams.delete',
	'teams.getTeamUsers',
	'teams.getTeamsProjects',
	'teams.list',
	'teams.update',
	'timeLogOperations.addTimeLog',
	'timeLogOperations.delete',
	'timeLogOperations.get',
	'timeLogOperations.update',
	'timeLogs.get',
	'timers.delete',
	'timers.editTimerNotesByLogId',
	'timers.list',
	'timers.pauseARunningTimerInTheZohoProjectsPortal',
	'timers.pushGenericTimersNotification',
	'timers.resumeAPausedTimerInTheZohoProjectsPortal',
	'timers.retrieveRunningTimersZohoProjectsPortal',
	'timers.startANewTimerForAModule',
	'timers.stopARunningTimerInTheZohoProjectsPortal',
	'timesheetReports.getTimeLogClientReport',
	'timesheetReports.getTimeLogProjectReport',
	'timesheetReports.getTimeLogReportCount',
	'timesheetReports.getTimeLogReportForPortal',
	'timesheetReports.getTimeLogReportForProject',
	'trash.deleteRecords',
	'trash.emptyRecyleBin',
	'trash.getTrashedRecords',
	'trash.moveRecordsToTrash',
	'trash.restoreRecordsFromTrash',
	'userExports.get',
	'userExports.getPortalUserExportHistory',
	'userExports.getProjectUserExportHistory',
	'userExports.getV3',
	'userExports.initiatePortalUserExport',
	'userExports.initiateProjectUserExport',
	'userHierarchy.getSubordinatesOfTheUser',
	'userPermissions.editPermissionsForAUserInProject',
	'userPermissions.getFieldPermissionsForAUserInProject',
	'userPermissions.getFieldPermissionsForUsersInProject',
	'userPermissions.getPermissionsForUserInProject',
	'userPermissions.getPermissionsForUsersInProject',
	'userSkills.getUserSkills',
	'userSkills.manageUserSkills',
	'users.activateAUser',
	'users.activateClientUser',
	'users.addClientUserToPortal',
	'users.create',
	'users.deactivateClientUser',
	'users.deactivateUser',
	'users.delete',
	'users.get',
	'users.getUserAuditLog',
	'users.getUserTeamsById',
	'users.getUsersLicenseDetails',
	'users.list',
	'users.listV3',
	'users.update',
	'users.updateUsersV31',
	'usersInvitationTemplates.createInvitationTemplate',
	'usersInvitationTemplates.delete',
	'usersInvitationTemplates.get',
	'usersInvitationTemplates.list',
	'usersInvitationTemplates.removeDefaultInvitationTemplate',
	'usersInvitationTemplates.setDefaultInvitationTemplate',
	'usersInvitationTemplates.update',
	'workload.createOrUpdateCustomWorkloadReport',
	'workload.getAllocatedWorkDetails',
	'workload.getAllocatedWorkDetailsOfMultipleUsers',
	'workload.getRecordsInAGroup',
	'workload.getRecordsInMultipleGroups',
	'workload.getWorkloadReportGroups',
	'workload.getWorkloadReportMetaDetails',
	'workload.getWorkloadTaskEntityDetails',
	'workload.list',
] as const;

export type ZohoProjectsOperationId =
	(typeof ZOHOPROJECTS_OPERATION_IDS)[number];

export type ZohoProjectsOperationInputs = {
	'approvers.getDefaultApprover': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		user?: number;
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'approvers.updateDefaultApprover': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		user?: string;
		/** Enter the ZPUID of the approver. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		approver?: string;
	};
	'attachments.addAttachmentsToComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		img_file?: FileInput;
	};
	'attachments.associateAttachment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module name. */
		entity_type: string;
		/** Enter the module ID. */
		entity_id: string;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the [WorkDrive Upload Large File… */
		thirdparty_id: Array<string>;
		/** Enter the attachment IDs to associate. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
		attachment_id?: Array<string>;
	};
	'attachments.associateAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an attachment. Obtained from the [Get Attachments API](attachments#attachments-get_project_attachments) - the "id" field in the response corresponds to attachment_id. */
		attachment_id: string;
		/** Name of the entity</br> Available entities: <code>project_comment</code>, <code>status</code>, <code>status_comment</code>, <code>milestone_comment</code>, <code>tasklist_comment</code>, <code>task</code>, <code>task_comment</code>, <code>bug</code>, <code>bug_resolution</code>,… */
		entity_type: string;
		/** Entity Id */
		entity_id: string;
	};
	'attachments.associateMultipleAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique Id's of the attachment You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Name of the Enity */
		entity_type: string;
		/** Entity Id */
		entity_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'attachments.attachFiles': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module name. Accepted values.</br> Available… */
		entity_type: string;
		/** Enter the record ID. */
		entity_id: string;
		/** Enter the folder ID. You can obtain it from the [Get Project Team Folder Details API](documents/team_folder#documents-team_folder-get_project_team_folder_settings) (the "workdrive_folder_id" field in the response) or the [Get Folders API](documents/folder#documents-folder-get_folders_details). */
		folder_id?: string;
		/** Specify the file(s) to be uploaded and associated using form-data. Between 1 and 10 files allowed; maximum size 20500 KB each. */
		upload_file: Array<FileInput>;
	};
	'attachments.disassociateAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an attachment. Obtained from the [Get Attachments API](attachments#attachments-get_project_attachments) - the "id" field in the response corresponds to attachment_id. */
		attachment_id: string;
		/** Enter the module name.</br> Available entities: <code>project_comment</code>, <code>status</code>, <code>status_comment</code>, <code>milestone_comment</code>, <code>tasklist_comment</code>, <code>task</code>, <code>task_comment</code>, <code>bug</code>, <code>bug_resolution</code>,… */
		entity_type: string;
		/** Entity Id */
		entity_id: string;
	};
	'attachments.disassociateMultipleAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique Id's of the attachment You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Name of the Enity */
		entity_type: string;
		/** Entity Id */
		entity_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'attachments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an attachment. Obtained from the [Get Attachments API](attachments#attachments-get_project_attachments) - the "id" field in the response corresponds to attachment_id. */
		attachment_id: string;
	};
	'attachments.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the module name.</br> Available entities: <code>project_comment</code>, <code>status</code>, <code>status_comment</code>, <code>milestone_comment</code>, <code>tasklist_comment</code>, <code>task</code>, <code>task_comment</code>, <code>bug</code>, <code>bug_resolution</code>,… */
		entity_type: string;
		/** Entity Id */
		entity_id: string;
	};
	'attachments.uploadBase64Files': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Specify the WorkDrive location details for the uploaded files. */
		workdrive_info?: {
			/** Specify the folder and file version details. */
			location?: {
				/** Enter the ID of the WorkDrive folder where the files should be uploaded. */
				folder_id: string;
				/** Specify whether to upload the file as a new version of an existing file. */
				new_version?: boolean;
			};
		};
		/** Specify the files to upload as an array of objects containing the file name and Base64 encoded content. */
		upload_files?: Array<{
			/** Enter the file name with the file extension. */
			name: string;
			/** Enter the Base64 encoded content of the file. */
			content: string;
		}>;
	};
	'attachments.uploadGlobalAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Storage and location details of the attachments */
		attachment_details?: {
			/** Attachment storage type</br> <b>Possible Storage Type</b> are <code>zfs</code>, <code>docs</code>, <code>workdrive</code> */
			storage_type?: string;
			/** Location details of the paticular attachment */
			location_details?: {
				/** Enter the folder ID. You can obtain it from the [Get Project Team Folder Details API](documents/team_folder#documents-team_folder-get_project_team_folder_settings) (the "workdrive_folder_id" field in the response) or the [Get Folders API](documents/folder#documents-folder-get_folders_details). */
				folder_id?: string;
				/** Id of the associated project */
				project_id?: string;
				/** Is New Version File Uploaded */
				new_version?: boolean;
				/** Old Name */
				file_name?: string;
				/** Entity Id */
				entity_id?: string;
				/** Name of the entity. */
				entity_type?: string;
			};
		};
		/** Extra Details of the attachment */
		attachments?: Array<{
			/** Attachment Id */
			attachment_id?: string;
			/** Name of the attachment */
			name?: string;
			/** attachment type */
			type?: string;
			/** attachment size */
			size?: number;
			/** preview the attachments */
			preview_url?: string;
			/** download the attachments */
			download_url?: string;
			/** Permanennt URL of the Attachments */
			permanent_url?: string;
			/** Uploading Attachment by */
			created_by?: string;
			/** Attachment created time */
			created_time?: number;
			/** Id of the third Party file */
			third_party_file_id?: string;
			/** Application Domain Name</br> <b>Possible Application Domain</b> are <code>workdrive</code>, <code>extensions</code> */
			app_domain?: string;
			/** Id of the Application */
			app_id?: string;
			/** Version of the Attachment */
			version?: string;
			/** Id of the Entity */
			entity_id?: string;
			/** Type of the Entity */
			entity_type?: string;
			/** Associated by */
			associated_by?: string;
			/** extra data for the attachment */
			extra_data?: {
				/** Set By Record */
				set_by_record?: boolean;
			};
		}>;
		/** Unique Id's of the document */
		document_ids?: Array<string>;
		/** Specify the file(s) to be uploaded using form-data. Up to 10 files allowed; maximum size 128000 KB each. */
		upload_file: Array<FileInput>;
	};
	'baseline.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the baseline. */
		name: string;
	};
	'baseline.getBaselines': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'baseline.getTaskDetailsFromBaseline': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the baseline ID. */
		baselineId: string;
		/** Enter the index. It must be greater than or equal to 0. */
		index?: number;
		/** Enter the range to retrieve. E.g. 10 */
		range?: number;
	};
	'blueprints.executeBlueprintTransition': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a blueprint. Obtained from the [Get Blueprints API](automation/blueprints#automation-blueprints-get_blueprints_list) - the "id" field in the response corresponds to blueprint_id. */
		blueprint_id: string;
		/** Identifier of a transition. Obtained from the [Get Next Available Transitions API](automation/blueprints#automation-blueprints-get_next_transitions) - the "id" field in the response corresponds to transition_id. */
		transition_id: string;
		/** Enter the entity ID */
		entity_id: string;
		/** Specify whether to skip issue validation during transition execution. By default, a transition cannot be executed while the associated task has open issues. Accepted values: <code>true</code> or <code>false</code> */
		skip_bug_validation?: boolean;
		/** Enter the field values to update during the transition. */
		field_values?: Array<{
			/** Enter the field ID You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
			id: string;
			/** Enter the value for the specified field. For a multi-value field, pass the values as a JSON array or a comma-separated list in the string, for example <code>[1752587000000097269]</code>. For attachment fields, pass a JSON array of attachment IDs (numeric) for files uploaded through the Projects… */
			value: string;
			/** Specify whether the given value is related to days. Accepted values: <b>true</b> or <b>false</b> */
			is_days?: boolean;
			/** Enter the attachment IDs to be uploaded. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
			attachment_ids?: string;
		}>;
	};
	'blueprints.getNextTransitions': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the entity ID. */
		entity_id: string;
		/** Enter the module name. Accepted value: <code>Task</code> */
		module_name: string;
	};
	'blueprints.getTransitionDuringData': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a blueprint. Obtained from the [Get Blueprints API](automation/blueprints#automation-blueprints-get_blueprints_list) - the "id" field in the response corresponds to blueprint_id. */
		blueprint_id: string;
		/** Identifier of a transition. Obtained from the [Get Next Available Transitions API](automation/blueprints#automation-blueprints-get_next_transitions) - the "id" field in the response corresponds to transition_id. */
		transition_id: string;
		/** Enter the entity ID. */
		entity_id: string;
		/** Specify whether to skip issue validation during transition execution. By default, a transition cannot be executed while the associated task has open issues. Accepted values: <code>true</code> or <code>false</code> */
		skip_bug_validation?: boolean;
	};
	'blueprints.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module name. Accepted value: <code>Task</code> */
		module_name: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
	};
	'budget.addCurrency': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the currency code. For example, USD, EUR, or AED. */
		currency_code: string;
		/** Enter the display symbol for the currency. For example, $, €, or AED. */
		symbol: string;
		/** Enter the number of decimal places for the currency. Accepted values: 0, 2, or 3. */
		decimal_places: '0' | '2' | '3';
		/** Enter the display format for the currency amount. Accepted values: - No decimals: ###,##0, ###.##0, ### ##0, or #,##,##0 - 2 decimals: ###,##0.00, ###.##0,00, ### ##0,00, or #,##,##0.00 - 3 decimals: ###,##0.000, ###.##0,000, ### ##0,000, or #,##,##0.000 */
		format: string;
		/** Enter the exchange rate relative to the base currency. For example, 3.67 means 1 base unit equals 3.67 of this currency. */
		exchange_rate?: number;
		/** Specify whether to set this as the base currency. Accepted values: true or false. */
		is_base_currency?: boolean;
		/** Enter the conversion type to determine how the exchange rate is updated. Accepted values: 1 (manual) or 2 (live). */
		conversion_type?: '1' | '2';
		/** Enter the exchange rate data as a JSON string. Used for live conversion scenarios. */
		exchange_rate_json?: string;
	};
	'budget.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the currency ID. You can obtain it from the [Get Currency Setting](setup/budget#setup-budget-get_currency_setting) (the "id" field in the response in currency list). */
		currency_id: string;
	};
	'budget.getCurrencySetting': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'budget.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'budget.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the currency ID. You can obtain it from the [Get Currency Setting](setup/budget#setup-budget-get_currency_setting) (the "id" field in the response in currency list). */
		currency_id: string;
		/** Enter the currency code. For example, USD, EUR, or AED. */
		currency_code?: string;
		/** Enter the display symbol for the currency. For example, $, €, or AED. */
		symbol?: string;
		/** Enter the number of decimal places for the currency. Accepted values: 0, 2, or 3. */
		decimal_places: '0' | '2' | '3';
		/** Enter the display format for the currency amount. Accepted values: - No decimals: ###,##0, ###.##0, ### ##0, or #,##,##0 - 2 decimals: ###,##0.00, ###.##0,00, ### ##0,00, or #,##,##0.00 - 3 decimals: ###,##0.000, ###.##0,000, ### ##0,000, or #,##,##0.000 */
		format: string;
		/** Enter the exchange rate relative to the base currency. For example, 3.67 means 1 base unit equals 3.67 of this currency. */
		exchange_rate?: number;
		/** Specify whether to set this as the base currency. Accepted values: true or false. */
		is_base_currency?: boolean;
		/** Enter the conversion type to determine how the exchange rate is updated. Accepted values: 1 (manual) or 2 (live). */
		conversion_type?: '1' | '2';
	};
	'budget.updateBudgetSetting': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Specify whether to enable budget tracking for the portal. Accepted values: true or false. */
		is_budget_enabled: boolean;
		/** Enter the default currency code. For example, USD or EUR. */
		default_currency?: string;
		/** Enter the interval hour to auto-update the budget. Accepted values: 24, 12, 6, 3, or 1. */
		schedule_hour: '24' | '12' | '6' | '3' | '1';
		/** Specify whether to enable budget threshold alerts. Accepted values: true or false. */
		is_threshold_enabled: boolean;
		/** Specify whether to enable budget overrun alerts. Accepted values: true or false. */
		is_budget_exceed_enabled: boolean;
		/** Specify the profiles to grant access to the project budget. */
		profiles: Array<{
			/** Enter the profile IDs to grant budget access. */
			add?: Array<{
				/** Enter the profile ID. */
				id?: number;
			}>;
			/** Enter the profile IDs to revoke budget access. */
			remove?: Array<{
				/** Enter the profile ID. */
				id?: number;
			}>;
			/** Enter the profile ID. */
			id?: number;
		}>;
		/** Specify whether to enable Earned Value Management (EVM) for the portal. Accepted values: true or false. */
		is_evm_enabled: boolean;
		/** Enter the EVM chart view type. Accepted values: weekly or monthly. */
		evm_chart_view: 'weekly' | 'monthly';
		/** Enter the EVM Estimate at Completion (EAC) calculation type. Accepted values: atypical or typical. */
		evm_eac_type: 'atypical' | 'typical';
		/** Specify whether to enable revenue budget tracking. Accepted values: true or false. */
		is_revenue_budget_enabled: boolean;
		/** Specify whether to include non-billable hours in budget calculations. Accepted values: true or false. */
		is_nonbillable_hours_included: boolean;
	};
	'bugAssociation.associateBugs2': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** ID of the bugs to be associated You can obtain it from the [Get Bugs API](issues#issues-get_project_issues) (the "id" field in the response). */
		bug_ids: Array<string>;
	};
	'bugAssociation.disassociateBug': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'bugAssociation.getAssociatedBugs': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'bulkRead.createBulkReadJob': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_ids?: Array<string>;
		/** Enter the module name. Accepted values:… */
		module_name: string;
		/** Specify the export type. Accepted values: initialfetch, syncfetch or deleted. */
		export_type: 'initialfetch' | 'syncfetch' | 'deleted';
		/** Enter the time period for 'syncfetch' export type. E.g. 2025-06-20T10:00:00Z */
		time_period?: string;
		/** Enter a valid callback URL to receive export completion status. */
		follow_url: string;
		/** Enter the field names to include in the export in a comma separated list. */
		fields?: string;
	};
	'bulkRead.getBulkReadFields': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module names in a comma-separated list. Accepted values:… */
		module: string;
	};
	'bulkTimeLogs.addBulkTimeLog': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the list of time log entries to add in bulk. */
		log_object: Array<{
			/** Enter the ID of the project to add the time log. */
			project_id: string;
			/** Enter the ID of the work item. */
			item_id?: string;
			/** Enter the log name. */
			log_name?: string;
			/** Enter the log type. Accepted values: task, bug and general. */
			type: 'task' | 'issue' | 'general';
			/** Enter the date to add Log. */
			date: string;
			/** Enter the billing status of the time log. Accepted values: Billable, Non Billable */
			bill_status: string;
			/** Enter the log hours. */
			hours?: string;
			/** Enter the additional information for the log. */
			notes?: string;
			/** Enter the ID of the owner. */
			owner?: string;
			/** Enter the ZPUID of the owner. */
			owner_zpuid?: string;
			/** Enter the ZPUID of the approver. */
			approver?: string;
			/** Enter the start time of the time log. Accepted values: 12-hour (with AM/PM), 12-hour (without AM/PM), or 24-hour formats. Example: 11:59 PM */
			start_time?: string;
			/** Enter the end time of the time log. Accepted values: 12-hour (with AM/PM), 12-hour (without AM/PM), or 24-hour formats. Example: 11:59 PM */
			end_time?: string;
			/** Enter the details of the custom fields. */
			custom_fields?: {
				UDF_LONG_Timesheet?: number;
				UDF_USER_Timesheet?: number;
				UDF_CHAR_Timesheet?: string;
				UDF_TEXT_Timesheet?: string;
				UDF_ENCRYPT_Timesheet?: string;
				UDF_DATE_Timesheet?: string;
				UDF_DOUBLE_Timesheet?: string;
				UDF_DECIMAL_Timesheet?: string;
				UDF_BOOLEAN_Timesheet?: 'true' | 'false';
				UDF_ENTITY_Timesheet?: string;
			};
			/** Enter the Zoho Sprints log ID to link the time log to a sprint. */
			sprints_logid?: string;
			/** Enter the approval status of the time log. Accepted values: Approved, Unapproved, Rejected */
			status?: string;
			/** Enter the key to uniquely identify the time log entry. */
			unique_key?: string;
			/** Enter the Cost Per Hour. */
			cost_rate_per_hour?: number;
			/** Specify the details to override the time log validation behavior. */
			force_allow?: {
				/** Option to skip the time log overlap restriction */
				overlap?: boolean;
			};
			/** Specify whether the log will be added as draft. Accepted values: true or false. */
			is_draft?: boolean;
		}>;
	};
	'bulkTimeLogs.bulkDeleteTimeLogsV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the details of the time logs to delete. */
		time_logs: Array<{
			/** Enter the log ID. */
			id: string;
			/** Enter the log type. Accepted values: task, issue, general */
			module: 'task' | 'issue' | 'general';
		}>;
	};
	'bulkTimeLogs.bulkUpdateTimeLogsV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the details of the time logs to update. */
		time_logs: Array<{
			/** Enter the ID of the time log to update. */
			id: string;
			/** Enter the date of the time log. Format: YYYY-MM-DD */
			date?: string;
			/** Enter the billing status of the time log. Accepted values: Billable, Non Billable */
			bill_status?: string;
			/** Enter the approval status of the time log. Accepted values: Approved, Unapproved, Rejected */
			approval_status?: string;
			/** Enter the number of hours to log. */
			hours?: string;
			/** Enter any additional notes for the time log. */
			notes?: string;
			/** Enter the owner of the time log. */
			owner?: {
				/** Enter the ZPUID of the time log owner. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: string;
			};
			/** Enter the approver of the time log. */
			approver?: {
				/** Enter the ZPUID of the approver for the time log. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: string;
			};
			/** Enter the start time of the time log in 24-hour format. Example: 13:00 */
			start_time?: string;
			/** Enter the end time of the time log in 24-hour format. Example: 14:00 */
			end_time?: string;
			/** Enter the module associated with the time log. Accepted values: task, issue, general */
			module: 'task' | 'issue' | 'general';
			/** Enter the name of the numeric custom field used during creation. */
			cf_number?: number;
			/** Enter the name of the user picklist custom field used during creation. */
			cf_user_picklist?: number;
			/** Enter the name of the single-line custom field used during creation. */
			cf_single_line?: string;
			/** Enter the name of the multi-line text custom field used during creation. */
			cf_multi_line?: string;
			/** Enter the name of the email custom field used during creation. */
			cf_email?: string;
			/** Enter the name of the date custom field used during creation. */
			cf_date?: string;
			/** Enter the name of the decimal custom field used during creation. */
			cf_decimal?: string;
			/** Enter the name of the checkbox custom field used during creation. */
			cf_check_box?: 'true' | 'false';
			/** Enter the cost per hour for the time log. */
			cost_rate_per_hour?: number;
		}>;
	};
	'bulkTimeLogs.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the view type. Accepted values: day, week, month, customdate, projectspan. Use customdate for a custom date range; the difference between start_date and end_date must not exceed 6 months. When using projectspan, start_date and end_date are ignored. */
		view_type?: 'day' | 'week' | 'month' | 'customdate' | 'projectspan';
		/** Enter the start date of the time log range. Format: YYYY-MM-DD */
		start_date?: string;
		/** Enter the end date of the time log range. Format: YYYY-MM-DD */
		end_date?: string;
		/** Enter the filter criteria to narrow down the time log results. */
		filter?: {
			/** Enter the IDs of the projects to filter the time logs. */
			project?: Array<string>;
			/** Enter the ZPUIDs of the assignees to filter the time logs. */
			assignee?: Array<string>;
			/** Enter the billing types to filter the time logs. */
			billtype?: Array<string>;
			/** Enter the approval types to filter the time logs. */
			approvaltype?: Array<string>;
			/** Enter the time log periods to filter the time logs. */
			tsheetperiod?: Array<string>;
			/** Enter the client company IDs to filter the time logs. */
			clientcompany?: Array<string>;
			/** Enter the time log content to filter the time logs. */
			content?: Array<string>;
			/** Enter the invoice statuses to filter the time logs. */
			invoicestatus?: Array<string>;
			/** Enter the user group IDs to filter the time logs. */
			usergroups?: Array<string>;
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the name of the field. Field name is not supported for Module and Work Item. */
				field_name?: string;
				/** Custom field */
				custom_feild?: string;
				/** Type of custom field */
				field_type?: string;
				/** Enter the condition for the criteria (for example: equals, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern to combine filter conditions (for example: 1 AND 2). */
			pattern?: string;
			/** Custom Field char Type */
			UDF_CHAR_Timesheet?: Array<string>;
			/** Custom Field user Type */
			UDF_USER_Timesheet?: Array<string>;
			/** Custom Field long Type */
			UDF_LONG_Timesheet?: Array<string>;
			/** Custom Field date Type */
			UDF_DATE_Timesheet?: Array<string>;
			/** Custom Field double Type */
			UDF_DOUBLE_Timesheet?: Array<string>;
			/** Custom Field text Type */
			UDF_TEXT_Timesheet?: Array<string>;
			/** Custom Field encrypt Type */
			UDF_ENCRYPT_Timesheet?: Array<string>;
		};
		/** Enter the details of the module. */
		module: {
			/** Enter the ID of the task or issue associated with the time log. */
			id?: string;
			/** Enter the log type. Accepted values: task, issue, and general */
			type: 'task' | 'issue' | 'general';
		};
		/** Enter the custom view ID. You can obtain it from the [Get Task Custom Views API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) (the "id" field in the response). */
		view_id?: string;
		/** Enter the timelog group ID. You can obtain it from the [Get Project Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_project_time_logs) (the "id" field in the response). */
		timelog_group_id?: string;
		/** Enter the source page from which the API is called. Accepted values: timeloggroup_draft, timeloggroup_update, timeloggroup_regenerate */
		frompage?:
			| 'timeloggroup_draft'
			| 'timeloggroup_update'
			| 'timeloggroup_regenerate';
		/** Specify whether to fetch records based on the last modified date instead of log date. Accepted values: true or false. */
		fetch_by_modified_time?: string;
	};
	'bulkTimeLogs.listV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the view type. Accepted values: day, week, month, customdate. Use customdate for a custom date range; the difference between start_date and end_date must not exceed 6 months. */
		view_type?: 'day' | 'week' | 'month' | 'customdate';
		/** Enter the start date of the time log range. Format: YYYY-MM-DD */
		start_date?: string;
		/** Enter the end date of the time log range. Format: YYYY-MM-DD */
		end_date?: string;
		/** Enter the filter criteria to narrow down the time log results. */
		filter?: {
			/** Enter the IDs of the projects to filter the time logs. */
			project?: Array<string>;
			/** Enter the ZPUIDs of the assignees to filter the time logs. */
			assignee?: Array<string>;
			/** Enter the billing types to filter the time logs. */
			billtype?: Array<string>;
			/** Enter the approval types to filter the time logs. */
			approvaltype?: Array<string>;
			/** Enter the time log periods to filter the time logs. */
			tsheetperiod?: Array<string>;
			/** Enter the client company IDs to filter the time logs. */
			clientcompany?: Array<string>;
			/** Enter the time log content to filter the time logs. */
			content?: Array<string>;
			/** Enter the invoice statuses to filter the time logs. */
			invoicestatus?: Array<string>;
			/** Enter the user group IDs to filter the time logs. */
			usergroups?: Array<string>;
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the name of the field. Field name is not supported for Module and Work Item. */
				field_name?: string;
				/** Custom field */
				custom_feild?: string;
				/** Type of custom field */
				field_type?: string;
				/** Enter the condition for the criteria (for example: equals, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern to combine filter conditions (for example: 1 AND 2). */
			pattern?: string;
			/** Custom Field char Type */
			UDF_CHAR_Timesheet?: Array<string>;
			/** Custom Field user Type */
			UDF_USER_Timesheet?: Array<string>;
			/** Custom Field long Type */
			UDF_LONG_Timesheet?: Array<string>;
			/** Custom Field date Type */
			UDF_DATE_Timesheet?: Array<string>;
			/** Custom Field double Type */
			UDF_DOUBLE_Timesheet?: Array<string>;
			/** Custom Field text Type */
			UDF_TEXT_Timesheet?: Array<string>;
			/** Custom Field encrypt Type */
			UDF_ENCRYPT_Timesheet?: Array<string>;
		};
		/** Enter the details of the module. */
		module: {
			/** Enter the ID of the task or issue associated with the time log. */
			id?: string;
			/** Enter the log type. Accepted values: task, issue, and general */
			type: 'task' | 'issue' | 'general';
		};
		/** Enter the custom view ID. */
		view_id?: string;
		/** Specify the logIds You can obtain it from the [Get Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_time_logs) (the "id" field in the response). */
		log_ids?: Array<string>;
		/** Specify whether to fetch records based on the last modified date instead of log date. Accepted values: true or false. */
		fetch_by_modified_time?: string;
	};
	'businessHours.associateOrDisassociateUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a business hour. Obtained from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) - the "id" field in the response corresponds to business-hour_id. */
		business_hour_id: string;
		/** Enter the user IDs to associate. */
		add?: Array<{
			/** Identifier of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid?: string;
		}>;
		/** Enter the user IDs to dissociate. */
		remove?: Array<{
			/** Identifier of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid?: string;
		}>;
		/** Enter the user details to dissociate. */
		delete?: Array<{
			/** Enter the user ID. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid?: string;
		}>;
	};
	'businessHours.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the business hours' name. */
		name: string;
		/** Enter the holiday list details to associate. */
		holiday: {
			/** Identifier of the holiday list. You can obtain it from the [Get Holiday Lists API](setup/holidays#setup-holidays-get_holiday_lists) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the work hour details. */
		working_hours: Array<{
			/** Enter the start time of the day. */
			start_time?: string;
			/** Enter the end time of the day. */
			end_time?: string;
			/** Enter the business days.</br> <b>Accepted values</b>: <code>1</code>,<code>2</code>,<code>3</code>,<code>4</code>,<code>5</code>,<code>6</code>,<code>7</code>. E.g. 1 = Monday, 2 = Tuesday, 7= Sunday. */
			day?: '1' | '2' | '3' | '4' | '5' | '6' | '7';
			/** Enter the break hour details. */
			break_hours?: Array<{
				/** Enter the start time of the break. */
				start_time?: string;
				/** Enter the end time of the break. */
				end_time?: string;
			}>;
		}>;
		/** Enter the work hours type.</br> <b>Accepted values</b>: <code>all_day</code>,<code>same_hours</code>,<code>different_hours</code> */
		working_hours_type: 'all_day' | 'same_hours' | 'different_hours';
	};
	'businessHours.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a business hour. Obtained from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) - the "id" field in the response corresponds to business-hour_id. */
		business_hour_id: string;
	};
	'businessHours.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a business hour. Obtained from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) - the "id" field in the response corresponds to business-hour_id. */
		business_hour_id: string;
	};
	'businessHours.getIanaTimeZones': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the time zone name. */
		search_term?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'businessHours.getUsersFromBusinessHours': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a business hour. Obtained from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) - the "id" field in the response corresponds to business-hour_id. */
		business_hour_id: string;
		/** Enter the user details. */
		search_term?: string;
		/** Specify whether to exclude the matching users with the business hour. */
		skip_matching_users?: boolean;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'businessHours.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the custom field ID. */
				cfid?: number;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the sort order.</br> <b>Accepted values</b>: <code>ASC(field_name)</code> or <code>DESC(field_name)</code> */
		sort_by?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'businessHours.setDefaultBusinessHours': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a business hour. Obtained from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) - the "id" field in the response corresponds to business-hour_id. */
		business_hour_id: string;
	};
	'businessHours.updateBusinessHours': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the business hours' ID. */
		id: string;
		/** Enter the business hours' name. */
		name?: string;
		/** Enter the holiday list details to associate. */
		holiday?: {
			/** Identifier of the holiday list. You can obtain it from the [Get Holiday Lists API](setup/holidays#setup-holidays-get_holiday_lists) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the work hour details. */
		working_hours?: Array<{
			/** Enter the start time of the day. */
			start_time?: string;
			/** Enter the end time of the day. */
			end_time?: string;
			/** Enter the business days.</br> <b>Accepted values</b>: <code>1</code>,<code>2</code>,<code>3</code>,<code>4</code>,<code>5</code>,<code>6</code>,<code>7</code>. E.g. 1 = Monday, 2 = Tuesday, 7= Sunday. */
			day?: '1' | '2' | '3' | '4' | '5' | '6' | '7';
			/** Enter the break hour details. */
			break_hours?: Array<{
				/** Enter the start time of the break. */
				start_time?: string;
				/** Enter the end time of the break. */
				end_time?: string;
			}>;
		}>;
		/** Enter the work hours type.</br> <b>Accepted values</b>: <code>all_day</code>,<code>same_hours</code>,<code>different_hours</code> */
		working_hours_type?: 'all_day' | 'same_hours' | 'different_hours';
	};
	'clientsAndCustomers.addCustomersByPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the customer name. */
		name?: string;
		/** Enter the web address. */
		webaddress?: string;
		/** Enter address line 1. */
		address_first?: string;
		/** Enter address line 2. */
		address_second?: string;
		/** Enter the city. */
		city?: string;
		/** Enter the state. */
		state?: string;
		/** Enter the country. */
		country?: string;
		/** Enter the ZIP code. */
		zipcode?: string;
		/** Enter the customer type. </br>Accepted values: 1 (Business), 2 (Individual). */
		customer_type?: '1' | '2';
	};
	'clientsAndCustomers.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Specify whether to notify the user.</br><b>Accepted values</b> : True or False */
		notify?: boolean;
	};
	'clientsAndCustomers.deleteV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Specify whether to notify the user.</br><b>Accepted values</b> : True or False */
		notify?: boolean;
	};
	'clientsAndCustomers.getCustomersAll': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the sort criteria. </br> Accepted values: <code>ASC(field_name)</code> or <code>DESC(field_name)</code>. </br> Available fields: name, address_first, address_second, city, state, country, zip_code, added_time, updated_time. */
		sort_by?: string;
	};
	'clientsAndCustomers.getCustomersByClientUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the view type. </br>Accepted values: 0 (Inactive), 1 (Active). */
		view_type?: '0' | '1';
		/** Enter the sort order. </br>Accepted values: ASC or DESC. */
		sort?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
	};
	'clientsAndCustomers.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Enter the project status. </br>Accepted values : <code>active</code>,<code>template</code>,<code>archived</code> */
		status?: 'active' | 'template' | 'archived';
		/** Enter the search term. */
		search_term?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'clientsAndCustomers.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Enter the customer name. */
		name?: string;
		/** Enter the web address. */
		webaddress?: string;
		/** Enter address line 1. */
		address_first?: string;
		/** Enter address line 2. */
		address_second?: string;
		/** Enter the city. */
		city?: string;
		/** Enter the state. */
		state?: string;
		/** Enter the country. */
		country?: string;
		/** Enter the ZIP code. */
		zipcode?: string;
		/** Enter the customer type. </br>Accepted values: 1 (Business), 2 (Individual). */
		customer_type?: '1' | '2';
	};
	'clientsAndCustomers.updateCustomerProjects': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Specify whether to select all projects. </br>Accepted values: true or false. */
		select_all?: boolean;
		/** Enter selected project details. */
		selected?: {
			/** Enter the project group IDs. You can obtain it from the [Get Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) (the "id" field in the response). */
			group_ids?: Array<string>;
			/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
			project_ids?: Array<string>;
		};
		/** Enter unselected project details. */
		unselected?: {
			/** Enter the project group IDs. You can obtain it from the [Get Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) (the "id" field in the response). */
			group_ids?: Array<string>;
			/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
			project_ids?: Array<string>;
		};
	};
	'contacts.convertContactToClientUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a contact. Obtained from the [Get Contacts API](contacts#contacts-create_new_contacts) - the "id" field in the response corresponds to contact_id. */
		contact_id: string;
		/** Enter the email ID. */
		email?: string;
		/** Enter the profile ID. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
		profileId?: number;
		/** Enter the invoice rate of the user. E.g. $30 per hour. */
		invoice_rate?: string;
		/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		workprojects?: Array<string>;
		/** Specify whether to select all projects. </br>Accepted values: true or false. */
		all_projects?: boolean;
	};
	'contacts.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the contact details. */
		contacts?: Array<{
			/** Enter the email ID. */
			email?: string;
			/** Enter the first name. */
			first_name?: string;
			/** Enter the last name. */
			last_name?: string;
			/** Enter the invoice rate of the user. E.g. $30 per hour. */
			invoice_rate?: string;
			/** Enter the project IDs. */
			projects?: Array<string>;
			/** Specify whether to select all projects. </br>Accepted values: true or false. */
			all_projects?: boolean;
		}>;
		/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		workprojects?: Array<string>;
		/** Enter the project details */
		bulkprojects?: {
			/** Specify whether all projects should be selected. </br>Accepted values: true, false. */
			select_all?: boolean;
			/** Enter selected project details. */
			selected?: {
				/** Enter the project group IDs. */
				group_ids?: Array<string>;
				/** Enter the project IDs. */
				project_ids?: Array<string>;
			};
			/** Enter unselected project details. */
			unselected?: {
				/** Enter the project group IDs. */
				group_ids?: Array<string>;
				/** Enter the project IDs. */
				project_ids?: Array<string>;
			};
			/** Enter projects with the user’s rate per hour in JSON format.({"Project System ID":"Rate per hour"})</br>E.g. {"21446000000471005":"20","21446000000471111":"20"} */
			rateupdatedprojects?: Record<string, string>;
			/** Enter projects with the user’s cost per hour in JSON format. </br>({"Project System ID":"Cost per hour"})</br>E.g.{"21446000000471005":"15","21446000000471111":"15"} */
			costrateupdatedprojects?: Record<string, string>;
		};
		/** Enter the customer ID. You can obtain it from the [Get Customers API](clients_and_customers#clients_and_customers-get_customers_all) (the "id" field in the response). */
		clientId?: number;
		/** Enter the customer name. */
		clientName?: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		projectId?: number;
		/** Specify whether to select all projects. </br>Accepted values: true or false. */
		all_projects?: boolean;
		/** Specify whether the client is a primary client.</br> <b>Accepted values</b> : yes or no. */
		primaryclient?: 'yes' | 'no';
		/** Enter the customer type. </br>Accepted values: 1 (Business), 2 (Individual). */
		customer_type?: '1' | '2';
		currency_code?: string;
	};
	'contacts.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a contact. Obtained from the [Get Contacts API](contacts#contacts-create_new_contacts) - the "id" field in the response corresponds to contact_id. */
		contact_id: string;
	};
	'contacts.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a contact. Obtained from the [Get Contacts API](contacts#contacts-create_new_contacts) - the "id" field in the response corresponds to contact_id. */
		contact_id: string;
	};
	'contacts.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the search term. */
		search_string?: string;
	};
	'contacts.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a contact. Obtained from the [Get Contacts API](contacts#contacts-create_new_contacts) - the "id" field in the response corresponds to contact_id. */
		contact_id: string;
		/** Enter the email ID. */
		email?: string;
		/** Enter the first name. */
		first_name?: string;
		/** Enter the last name. */
		last_name?: string;
		/** Enter the invoice rate of the user. E.g. $30 per hour. */
		invoice_rate?: string;
		/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		projects?: Array<string>;
		/** Specify whether to select all projects. </br>Accepted values: true or false. */
		all_projects?: boolean;
	};
	'customDomain.deleteCustomDomain': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'customDomain.getCustomDomainValidate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the custom domain name to validate */
		domain: string;
	};
	'customDomain.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'customDomain.postCustomDomain': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the custom domain name. The domain record is stored and the SSL certificate availability is checked. If SSL is not available, an SSL certificate is purchased automatically. SSL certificate provisioning may take up to 7 days. */
		domain: string;
	};
	'customDomain.putCustomDomainStatus': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		is_enabled: boolean;
	};
	'customFunctions.executeACustomFunction': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the custom function. */
		customfunction_id: string;
		/** Enter the additional parameter key-value pairs required for the custom function execution. */
		'Custom Parameter'?: string;
	};
	'customModuleRecords.createARecord': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the record name. */
		name: string;
		/** Enter the record description. */
		description?: string;
		/** Enter the status details of the record. To get the status details, use the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
		};
		/** Enter the layout details of the record. To get the layout details, use the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list). */
		layout?: {
			/** Identifier of the layout. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the project details of the entity. */
		project?: {
			/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
			id?: string;
		};
		/** Specify whether the record is closed. Accepted values : true or false */
		is_closed?: boolean;
		/** Specify whether the record is external. Accepted values : true or false */
		is_external?: boolean;
	};
	'customModuleRecords.createMultipleRecords': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		body?: Array<{
			/** Enter the record name. */
			name: string;
			/** Enter the record description. */
			description?: string;
			/** Enter the status details of the record. To get the status details, use the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			status?: {
				/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
			};
			/** Enter the layout details of the record. To get the layout details, use the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list). */
			layout?: {
				/** Identifier of the layout. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
				id?: string;
			};
			/** Enter the project details of the entity. */
			project?: {
				/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				id?: string;
			};
			/** Specify whether the record is closed. Accepted values : true or false */
			is_closed?: boolean;
			/** Specify whether the record is external. Accepted values : true or false */
			is_external?: boolean;
		}>;
	};
	'customModuleRecords.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'customModuleRecords.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'customModuleRecords.getEntitiesList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the custom field ID. */
				cfid?: number;
				/** Enter the module of the field. */
				module?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
				/** Enter the relative column values for the filter. */
				relative_columns?: Array<{
					/** Enter the custom field ID. */
					cfid?: number;
					/** Enter the field name. */
					field_name?: string;
					/** Specify the time (hours/days) that has to be added or subtracted from the current date. */
					offset?: number;
					/** Enter the unit value. Accepted values: days or hours. */
					unit?: string;
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: string;
					/** Specify whether the relative field is today. Accepted values: true or false. */
					is_this_today?: boolean;
				}>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Specify the sort criteria. Accepted values: ASC(field_name) or DESC(field_name). */
		sort_by?: string;
		/** Enter the custom view ID. */
		view_id?: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
	};
	'customModuleRecords.getRecordCount': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the custom field ID. */
				cfid?: number;
				/** Enter the module of the field. */
				module?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
				/** Enter the relative column values for the filter. */
				relative_columns?: Array<{
					/** Enter the custom field ID. */
					cfid?: number;
					/** Enter the field name. */
					field_name?: string;
					/** Specify the time (hours/days) that has to be added or subtracted from the current date. */
					offset?: number;
					/** Enter the unit value. Accepted values: days or hours. */
					unit?: string;
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: string;
					/** Specify whether the relative field is today. Accepted values: true or false. */
					is_this_today?: boolean;
				}>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the custom view ID. */
		view_id?: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
	};
	'customModuleRecords.restoreARecord': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'customModuleRecords.trashARecord': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'customModuleRecords.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the record name. */
		name?: string;
		/** Enter the record description. */
		description?: string;
		/** Enter the status details of the record. To get the status ID, use the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
		};
		/** Enter the record layout. */
		layout?: {
			/** Identifier of the layout. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the project details of the entity. */
		project?: {
			/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
			id?: string;
		};
		/** Specify whether the record is closed. Accepted values : true or false */
		is_closed?: boolean;
		/** Specify whether the record is external. Accepted values : true or false */
		is_external?: boolean;
	};
	'customModuleRecords.updateMultipleRecords': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		body?: Array<{
			/** Enter the ID of the record to be updated. You can obtain it from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) (the "id" field in the response). */
			id: string;
			/** Enter the record name. */
			name?: string;
			/** Enter the record description. */
			description?: string;
			/** Enter the status details of the record. To get the status ID, use the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			status?: {
				/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
			};
			/** Enter the record layout. */
			layout?: {
				/** Identifier of the layout. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
				id?: string;
			};
			/** Enter the project details of the entity. */
			project?: {
				/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				id?: string;
			};
			/** Specify whether the record is closed. Accepted values : true or false */
			is_closed?: boolean;
			/** Specify whether the record is external. Accepted values : true or false */
			is_external?: boolean;
		}>;
	};
	'customViews.markViewAsFavouritePortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the custom view. */
		customview_id: string;
	};
	'customViews.markViewAsFavouriteProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the custom view. */
		customview_id: string;
	};
	'customViews.setViewAsDefaultPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the custom view. */
		customview_id: string;
		/** Set/Remove this view as default for all users in portal/project */
		for_all_users?: 'true' | 'false';
	};
	'customViews.setViewAsDefaultProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the custom view. */
		customview_id: string;
		/** Set/Remove this view as default for all users in portal/project */
		for_all_users?: 'true' | 'false';
	};
	'customViews.unMarkViewAsFavouritePortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the custom view. */
		customview_id: string;
	};
	'customViews.unmarkViewAsFavouriteProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the custom view. */
		customview_id: string;
	};
	'dataBackup.getPortalExportHistory': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'dataBackup.portalExportStatus': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a portal export. It is returned in the "id" field of the portal export request; no lister exposes it. */
		portal_export_id: string;
	};
	'dataBackup.schedulePortalExport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter a password to secure the downloaded backup file. This code will be required when accessing the exported file. */
		access_code?: string;
	};
	'documents.getATeamFolderAssociatedToAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Specify whether to retrieve only the team folders that are associated with the project. </br>Accepted values: true, false. */
		associated?: boolean;
		/** Enter the action to filter the team folders by. Only team folders on which the specified action is available are returned. </br>Accepted values: view, upload. */
		action?: 'view' | 'upload';
	};
	'documents.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'eventComments.addNewEventComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
		/** Content for the event comment. */
		content: string;
		/** Array of attachment IDs associated with the comment. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'eventComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
		/** Unique, immutable identifier of the comment within the specified event. You can obtain it from the [Get Event Comments API](events/event_comments#events-event_comments-get_event_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'eventComments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an eventcomment. Obtained from the [Get Event Comment by ID API](events/event_comments#events-event_comments-get_event_comment_by_id) - the "id" field in the response corresponds to eventcomment_id. */
		eventcomment_id: string;
	};
	'eventComments.getEventComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
		/** Enter the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
	};
	'eventComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
		/** Unique, immutable identifier of the comment within the specified event. You can obtain it from the [Get Event Comments API](events/event_comments#events-event_comments-get_event_comments) (the "id" field in the response). */
		comment_id: string;
		/** Content for the event comment. */
		content: string;
		/** Array of attachment IDs associated with the comment. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'events.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the title of the event. */
		title: string;
		/** Enter the start date and time in the ISO8601 format. */
		starts_at: string;
		/** Enter the end date and time in the ISO8601 format. */
		ends_at: string;
		/** Specify the reminder duration before the event. */
		remind_before?: string;
		/** Specify the recurrence frequency of the event.</br>Available recurrence types : only once, every day, every week, every month, every year. */
		recurrence_frequency?: string;
		/** Specify the recurrence count for the event. */
		recurrence_count?: number;
		/** Specify the Location of the event. */
		location?: string;
		/** Specify the attendees for the event. */
		attendees: Array<string>;
		/** Enter Attachment IDs for the event. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'events.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
	};
	'events.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
	};
	'events.getEventParticipants': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
		/** Enter the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
	};
	'events.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
		/** Specify the additional filter criteria for the events. */
		filter?: {
			/** Enter the list of filter conditions. The conditions are combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the condition for the criteria, for example contains. */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern that combines the filter conditions, for example 1 AND 2. */
			pattern?: string;
		};
		/** Specify the status of the event. Accepted values: open, completed. */
		status?: 'open' | 'completed';
		/** Enter the IDs of events to retrieve. */
		ids?: string;
	};
	'events.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an event. Obtained from the [Get Project Events API](events#events-get_project_events) - the "id" field in the response corresponds to event_id. */
		event_id: string;
		/** Specify the new title for the event. */
		title?: string;
		/** Enter the start date and time in the ISO8601 format. */
		starts_at?: string;
		/** Enter the end date and time in the ISO8601 format. */
		ends_at?: string;
		/** Specify the reminder duration before the event. */
		remind_before?: string;
		/** Specify the recurrence frequency of the event.</br>Available recurrence types : only once, every day, every week, every month, every year. */
		recurrence_frequency?: string;
		/** Specify the new recurrence count for the event. */
		recurrence_count?: number;
		/** Specify the new Location for the event. */
		location?: string;
		/** Specify the updated list of attendees for the event. */
		attendees?: Array<string>;
		/** Enter the IDs of the attachments to associate with the event. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'extensions.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Details API](extensions#extensions-get_extension_details) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
	};
	'extensions.installExtension': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** The version of the extension to install. */
		version: string;
		/** The UUID of the extension. */
		app_uuid: string;
		/** Array of widget configuration objects for the extension. */
		widgets: Array<{
			/** The display name of the widget. */
			name: string;
			/** Enable or disable the widget.</br>Accepted values: <code>true</code> or <code>false</code>. */
			is_enabled: boolean;
			/** The location where the widget should be rendered.</br>Accepted values: <code>detail_tab</code>, <code>detail_rightpanel</code>, <code>top_band</code>, <code>project_tab</code>, <code>app_settings</code>, <code>attachment_picker</code>. */
			location_name: string;
			/** Array of module IDs to restrict widget visibility. Do not send this key if all modules are selected. */
			modules?: Array<string>;
			/** Array of project IDs to restrict widget visibility. Pass an empty array for all projects. */
			projects?: Array<string>;
			/** Array of user IDs (zpuid) to restrict widget access. Pass an empty array for all users. */
			users?: Array<string>;
		}>;
	};
	'extensions.uninstallExtension': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Details API](extensions#extensions-get_extension_details) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
	};
	'extensions.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a widget. Obtained from the [Get Extension Details API](extensions#extensions-get_extension_details) - the "id" field in the widgets array corresponds to widget_id. */
		widget_id: string;
		/** The display name of the widget. */
		name?: string;
		/** Enable or disable the widget. */
		is_enabled?: boolean;
		/** Set to true to make the widget visible in all projects. */
		all_projects?: boolean;
		/** Array of project IDs to restrict visibility. */
		projects?: Array<string>;
		/** Set to true to make the widget visible in all modules. */
		all_modules?: boolean;
		/** Array of module IDs to restrict visibility.</br>Use the GET /extensions/{id} API to get the <code>allowed_modules</code> for valid module values. */
		modules?: Array<string>;
		/** Set to true to enable the widget for all profiles. */
		all_profiles?: boolean;
		/** Array of profile IDs to restrict access. */
		profiles?: Array<string>;
		/** Set to true to enable the widget for all users. */
		all_users?: boolean;
		/** Array of user IDs (zpuid) to restrict access. */
		users?: Array<string>;
	};
	'extensions.updateExtensionVersion': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Details API](extensions#extensions-get_extension_details) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
	};
	'feedStatus.postProjectStatus': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the status content. */
		content: string;
		/** Enter the flag type. Accepted values: <b>internal</b> (visible only to project users) or <b>external</b> (visible to both project and client users) */
		flag?: 'internal' | 'external';
		/** Enter the tag IDs to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
		tag_ids?: Array<string>;
		/** Enter the IDs of the files to be uploaded. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
	};
	'feedStatus.projectStatus': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
		/** Sort by field. Accepted values: <code>ASC(field_name)</code> or <code>DESC(field_name)</code>. */
		sort_by?: string;
	};
	'folder.associateFoldersToTheProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the folder details to associate with the project. */
		workdrive_folders?: Array<{
			/** Enter the Zoho WorkDrive ID of the folder to associate. You can obtain it from the Zoho WorkDrive API. */
			id: string;
			/** Specify whether to apply customized user permissions to the folder. </br>Accepted values: true, false. */
			is_customized: boolean;
		}>;
		/** Enter the permission details for the folder.</br>To get the default folder permissions, use the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		user_permissions: Array<{
			/** Enter the role, user details, and profile details to add for the folder. */
			add?: Array<{
				/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to add. */
				users?: Array<{
					/** Enter the ZPUID of the user to associate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to add. */
				profiles?: Array<{
					/** Enter the ID of the profile to associate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the role, user details, and profile details to remove from the folder. */
			remove?: Array<{
				/** Enter the Zoho WorkDrive role to remove. </br>Accepted values: organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to remove. */
				users?: Array<{
					/** Enter the ZPUID of the user to disassociate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to remove. */
				profiles?: Array<{
					/** Enter the ID of the profile to disassociate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: organizer, editor, commenter, viewer. */
			workdrive_role?: string;
			/** Enter the user details. */
			users?: Array<{
				/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
			}>;
			/** Enter the profile details. */
			profiles?: Array<{
				/** Enter the ID of the profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			}>;
		}>;
	};
	'folder.createProjectFolders': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the folder. */
		name: string;
		/** Enter the ID of the team folder or folder in which to create the folder.</br>You can obtain it from the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		parent_id: string;
		/** Enter the permission details for the folder.</br>To get the default folder permissions, use the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		user_permissions: Array<{
			/** Enter the role, user details, and profile details to add for the folder. */
			add?: Array<{
				/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to add. */
				users?: Array<{
					/** Enter the ZPUID of the user to associate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to add. */
				profiles?: Array<{
					/** Enter the ID of the profile to associate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the role, user details, and profile details to remove from the folder. */
			remove?: Array<{
				/** Enter the Zoho WorkDrive role to remove. </br>Accepted values: organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to remove. */
				users?: Array<{
					/** Enter the ZPUID of the user to disassociate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to remove. */
				profiles?: Array<{
					/** Enter the ID of the profile to disassociate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: organizer, editor, commenter, viewer. */
			workdrive_role?: string;
			/** Enter the user details. */
			users?: Array<{
				/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
			}>;
			/** Enter the profile details. */
			profiles?: Array<{
				/** Enter the ID of the profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			}>;
		}>;
	};
	'folder.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a folder. Obtained from the [Get Folders Details API](documents/folder#documents-folder-get_folders_details) - the "id" field in the response corresponds to folder_id. */
		folder_id: string;
	};
	'folder.disassociateFolders': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a folder. Obtained from the [Get Folders Details API](documents/folder#documents-folder-get_folders_details) - the "id" field in the response corresponds to folder_id. */
		folder_id: string;
	};
	'folder.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a folder. Obtained from the [Get Folders Details API](documents/folder#documents-folder-get_folders_details) - the "id" field in the response corresponds to folder_id. */
		folder_id: string;
		/** Enter the ID of the project folder or the folder within it whose settings are to be retrieved.</br>You can obtain it from the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		id?: string;
	};
	'folder.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the name of the module whose folders are to be retrieved. */
		module_name?: string;
	};
	'folder.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a folder. Obtained from the [Get Folders Details API](documents/folder#documents-folder-get_folders_details) - the "id" field in the response corresponds to folder_id. */
		folder_id: string;
		/** Enter the permission details for the folder.</br>To get the default folder permissions, use the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		user_permissions: Array<{
			/** Enter the role, user details, and profile details to add for the folder. */
			add?: Array<{
				/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to add. */
				users?: Array<{
					/** Enter the ZPUID of the user to associate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to add. */
				profiles?: Array<{
					/** Enter the ID of the profile to associate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the role, user details, and profile details to remove from the folder. */
			remove?: Array<{
				/** Enter the Zoho WorkDrive role to remove. </br>Accepted values: organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to remove. */
				users?: Array<{
					/** Enter the ZPUID of the user to disassociate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to remove. */
				profiles?: Array<{
					/** Enter the ID of the profile to disassociate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: organizer, editor, commenter, viewer. */
			workdrive_role?: string;
			/** Enter the user details. */
			users?: Array<{
				/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
			}>;
			/** Enter the profile details. */
			profiles?: Array<{
				/** Enter the ID of the profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			}>;
		}>;
	};
	'forumAssociation.associateForumsToTask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the IDs of the forums You can obtain it from the [Get Forums API](forums#forums-get_forums_in_a_project) (the "id" field in the response). */
		forums?: Array<string>;
	};
	'forumAssociation.disassociateForumsFromATask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the IDs of the forums You can obtain it from the [Get Forums API](forums#forums-get_forums_in_a_project) (the "id" field in the response). */
		forums?: Array<string>;
	};
	'forumAssociation.getForums': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
	};
	'forumCategories.addNewCategory': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the category */
		name: string;
	};
	'forumCategories.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a category. Obtained from the [Get Categories API](forums/forum_categories#forums-forum_categories-get_categories) - the "id" field in the response corresponds to category_id. */
		category_id: string;
	};
	'forumCategories.getCategories': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the sort criteria </br> Accepted values: <code>created_time</code>,<code>updated_time</code> */
		sort_by?: 'created_time' | 'updated_time';
		/** Enter the sort order </br> Accepted values: <code>asc</code>,<code>desc</code> */
		sort_order?: 'asc' | 'desc';
		/** Enter the search term to fetch */
		searchTerm?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'forumCategories.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a category. Obtained from the [Get Categories API](forums/forum_categories#forums-forum_categories-get_categories) - the "id" field in the response corresponds to category_id. */
		category_id: string;
		/** Enter the name of the category */
		name: string;
	};
	'forumComments.addComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Enter the comment */
		content: string;
		/** Enter the comment type. Accepted values: <code>question</code>,<code>answer</code>,<code>normal</code> */
		type?: 'question' | 'answer' | 'normal';
		/** Enter the ZPUID of the users to notify You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		notify?: Array<string>;
		/** Enter the ID of the root comment */
		root_id?: string;
		/** Enter the ID of the parent comment */
		parent_id?: string;
		/** Enter the attachment IDs You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'forumComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Unique, immutable identifier of the comment within the specified forum post. You can obtain it from the [Get Comments API](forums/forum_comments#forums-forum_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'forumComments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Unique, immutable identifier of the comment within the specified forum post. You can obtain it from the [Get Comments API](forums/forum_comments#forums-forum_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'forumComments.getComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Enter the sort criteria </br> Accepted values: <code>created_time</code>,<code>updated_time</code> */
		sort_by?: 'created_time' | 'updated_time';
		/** Enter the sort order </br> Accepted values: <code>asc</code>,<code>desc</code> */
		sort_order?: 'asc' | 'desc';
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'forumComments.getV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the forum comment. */
		forumcomment_id: string;
	};
	'forumComments.markBestAnswer': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Unique, immutable identifier of the comment within the specified forum post. You can obtain it from the [Get Comments API](forums/forum_comments#forums-forum_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'forumComments.unmarkBestAnswer': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Unique, immutable identifier of the comment within the specified forum post. You can obtain it from the [Get Comments API](forums/forum_comments#forums-forum_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'forumComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Unique, immutable identifier of the comment within the specified forum post. You can obtain it from the [Get Comments API](forums/forum_comments#forums-forum_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the updated content of the comment. */
		content: string;
		/** Enter the attachment IDs You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the attachment IDs to remove You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		delete_attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'forumFollowers.followForum': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
	};
	'forumFollowers.getFollowersOfAForum': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
	};
	'forumFollowers.unfollowForum': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
	};
	'forums.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the forum title */
		title: string;
		/** Enter the forum content */
		content: string;
		/** Enter the project category ID You can obtain it from the [Get Forum Categories API](forums/forum_categories#forums-forum_categories-get_categories) (the "id" field in the response). */
		category_id: string;
		/** Enter the tags to add to the forum post */
		tags?: Array<string>;
		/** Mark the forum as <b>internal</b> (visible only to project users) or <b>external</b> (visible to both project and client users)</br> Accepted values: <code>internal</code>,<code>external</code> */
		flag?: 'internal' | 'external';
		/** Enter the forum type </br> Accepted values: <code>normal</code>,<code>question</code> */
		type?: 'normal' | 'question';
		/** Specify whether to mark the post as sticky </br> Accepted values: <code>true</code>,<code>false</code> */
		is_sticky?: boolean;
		/** Specify whether to mark the post as announcement </br> Accepted values: <code>true</code>,<code>false</code> */
		is_announcement?: boolean;
		/** Enter the ZPUID of the users to notify You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		notify?: Array<string>;
		/** Enter the attachment IDs You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'forums.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
	};
	'forums.getTasksOfAForum': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'forums.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the sort criteria. Accepted values: </br> <code>created_time</code>,<code>updated_time</code>,<code>last_activity</code> */
		sort_by?: 'created_time' | 'updated_time' | 'last_activity';
		/** Enter the sort order. Accepted values:</br> <code>asc</code>,<code>desc</code> */
		sort_order?: 'asc' | 'desc';
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria to narrow down the forum results. Available fields: title, category, flag (internal, external), tags, type (regular, question and answer), sticky (true, false), announcement (true, false), posted_by (ZUID), commented_by (ZUID) and posted_time. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the condition for the criteria (for example: is, contains). */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern to combine filter conditions (for example: 1 AND 2). */
			pattern?: string;
		};
	};
	'forums.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
		/** Enter the forum title */
		title?: string;
		/** Enter the forum content */
		content?: string;
		/** Enter the project category ID You can obtain it from the [Get Forum Categories API](forums/forum_categories#forums-forum_categories-get_categories) (the "id" field in the response). */
		category_id?: string;
		/** Enter the tags to add to the forum post */
		tags?: Array<string>;
		/** Mark the forum as <b>internal</b> (visible only to project users) or <b>external</b> (visible to both project and client users)</br> Accepted values: <code>internal</code>,<code>external</code> */
		flag?: 'internal' | 'external';
		/** Enter the forum type </br> Accepted values: <code>normal</code>,<code>question</code> */
		type?: 'normal' | 'question';
		/** Specify whether to mark the post as sticky </br> Accepted values: <code>true</code>,<code>false</code> */
		is_sticky?: boolean;
		/** Specify whether to mark the post as announcement </br> Accepted values: <code>true</code>,<code>false</code> */
		is_announcement?: boolean;
		/** Enter the attachment IDs You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the attachment IDs to remove You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		delete_attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'forums.viewForumDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a forum. Obtained from the [Get Forums API](forums#forums-get_forums_in_a_project) - the "id" field in the response corresponds to forum_id. */
		forum_id: string;
	};
	'holidays.createAHolidayList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the holiday list name. */
		name: string;
		/** Specify the holidays in the list. */
		holidays?: Array<{
			/** Enter the holiday ID. You can obtain it from the [Get Holidays API](setup/holidays#setup-holidays-get_holidays_for_a_year) (the "id" field in the response). */
			id?: string;
			/** Enter the holiday name. */
			name?: string;
			/** Enter the holiday date in the 'YYYY-MM-DD' format. */
			holiday_date?: string;
		}>;
		/** Enter the business hours' details to associate. */
		associated_business_hours?: Array<{
			/** Identifier of the business hours configuration. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
			id?: string;
		}>;
	};
	'holidays.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a holiday list. Obtained from the [Get Holiday List API](setup/holidays#setup-holidays-get_holiday_lists) - the "id" field in the response corresponds to holiday-list_id. */
		holiday_list_id: string;
	};
	'holidays.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a holiday list. Obtained from the [Get Holiday List API](setup/holidays#setup-holidays-get_holiday_lists) - the "id" field in the response corresponds to holiday-list_id. */
		holiday_list_id: string;
	};
	'holidays.getAssociatedBusinessHours': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a holiday list. Obtained from the [Get Holiday List API](setup/holidays#setup-holidays-get_holiday_lists) - the "id" field in the response corresponds to holiday-list_id. */
		holiday_list_id: string;
	};
	'holidays.getHolidayLists': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the criteria ID */
				cfid?: number;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the sort order.</br> <b>Accepted values</b>: <code>ASC(field_name)</code> or <code>DESC(field_name)</code> */
		sort_by?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'holidays.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a holiday list. Obtained from the [Get Holiday List API](setup/holidays#setup-holidays-get_holiday_lists) - the "id" field in the response corresponds to holiday-list_id. */
		holiday_list_id: string;
		/** Enter the year. */
		year?: number;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'holidays.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a holiday list. Obtained from the [Get Holiday List API](setup/holidays#setup-holidays-get_holiday_lists) - the "id" field in the response corresponds to holiday-list_id. */
		holiday_list_id: string;
		/** Enter the holiday list name. */
		name: string;
		/** Specify the holidays in the list. */
		holidays?: {
			/** Enter the holiday details to add. */
			add?: Array<{
				/** Enter the holiday ID. You can obtain it from the [Get Holidays API](setup/holidays#setup-holidays-get_holidays_for_a_year) (the "id" field in the response). */
				id?: string;
				/** Enter the holiday name. */
				name?: string;
				/** Enter the holiday date in the 'YYYY-MM-DD' format. */
				holiday_date?: string;
			}>;
			/** Enter the holiday details to update. */
			update?: Array<{
				/** Enter the holiday ID. You can obtain it from the [Get Holidays API](setup/holidays#setup-holidays-get_holidays_for_a_year) (the "id" field in the response). */
				id?: string;
				/** Enter the holiday name. */
				name?: string;
				/** Enter the holiday date in the 'YYYY-MM-DD' format. */
				holiday_date?: string;
			}>;
			/** Enter the holiday details to delete. */
			delete?: Array<{
				/** Enter the holiday ID. You can obtain it from the [Get Holidays API](setup/holidays#setup-holidays-get_holidays_for_a_year) (the "id" field in the response). */
				id?: string;
				/** Enter the holiday name. */
				name?: string;
				/** Enter the holiday date in the 'YYYY-MM-DD' format. */
				holiday_date?: string;
			}>;
		};
		/** Enter the business hours' details. */
		associated_business_hours?: {
			/** Enter the IDs to associate. */
			add?: Array<{
				/** Identifier of the business hours configuration to associate. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the IDs to dissociate. */
			remove?: Array<{
				/** Identifier of the business hours configuration to dissociate. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
				id?: string;
			}>;
		};
	};
	'issueAttachment.associateAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the IDs of the attachments to be associated You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
	};
	'issueAttachment.dissociateAttachment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Identifier of an attachment. Obtained from the [Get Attachments API](attachments#attachments-get_project_attachments) - the "id" field in the response corresponds to attachment_id. */
		attachment_id: string;
	};
	'issueAttachment.getAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter details for attachment extension IDs */
		extension_ids?: Array<string>;
		/** Enter the application type to filter attachments. */
		app_types?: Array<string>;
		/** Enter the sub type. Available types: <b>comments</b>, <b>resolution</b>, or <b>bug</b> */
		sub_type?: string;
	};
	'issueComments.addComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the content of the comment to post on this issue. */
		comment: string;
		/** Enter the ZUIDs of the users to be notified */
		notify_users?: Array<string>;
		/** Enter IDs of the attachments to be associated You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter IDs of the SalesIO chat to be associated This identifier is owned by Zoho SalesIQ; obtain it from the Zoho SalesIQ API. */
		salesiq_chat_id?: string;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'issueComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Unique, immutable identifier of the comment within the specified issue. You can obtain it from the [Get Comments API](issues/issue_comments#issues-issue_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'issueComments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Unique, immutable identifier of the comment within the specified issue. You can obtain it from the [Get Comments API](issues/issue_comments#issues-issue_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'issueComments.getCommentAttachment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the comment ID You can obtain it from the [Get Comments API](issues/issue_comments#issues-issue_comments-get_comments) (the "id" field in the response). */
		comment_id?: string;
	};
	'issueComments.getComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter a page number */
		page?: number;
		/** Enter the number of entries to display per page */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name) */
		sort_by?: string;
		/** Specify filter criteria to narrow down the comments returned. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the custom field ID. Use this for custom fields. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the condition operator for the criteria. Example: is, is_not, contains. */
				criteria_condition?: string;
				/** Enter the values for the condition. Multiple values can be provided. */
				value?: Array<string>;
				/** Enter relative date filter details to filter records based on dynamic time. */
				relative_columns?: Array<{
					/** Enter the custom field ID. Use this for custom fields. */
					cfid?: string;
					/** Enter the offset value to adjust the current date. */
					offset?: number;
					/** Enter the unit. Accepted values: <code>days</code>, <code>hours</code>. */
					unit?: 'days' | 'hours';
					/** Specify how the offset is applied. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the logical pattern to combine the filter conditions. Example: 1 AND 2 OR 3 */
			pattern?: string;
		};
	};
	'issueComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Unique, immutable identifier of the comment within the specified issue. You can obtain it from the [Get Comments API](issues/issue_comments#issues-issue_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the comment content */
		comment: string;
		/** Enter the ZUIDs of the users to notify about this comment update. Maximum 100 users allowed. */
		notify_users?: Array<string>;
		/** Enter IDs of the attachments to be associated You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter IDs of the SalesIO chat to be associated This identifier is owned by Zoho SalesIQ; obtain it from the Zoho SalesIQ API. */
		salesiq_chat_id?: string;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'issueCustomViews.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views API](issues/issue_custom_views#issues-issue_custom_views-get_custom_views) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'issueCustomViews.getCustomViews': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'issueCustomViews.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'issueFollowers.addIssueFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Identifier of the follower. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		follower_ids: Array<string>;
	};
	'issueFollowers.followanIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Enter the follower IDs. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		follower_ids?: Array<string>;
	};
	'issueFollowers.getFollowersOfAnIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issueFollowers.getFollowersofanIssueV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
	};
	'issueFollowers.removeFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issueFollowers.unfollowanIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Enter the follower IDs. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		follower_ids?: Array<string>;
	};
	'issueLinkTypes.createorUpdateLinkType': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Link type ID. If provided, the link type will be updated; otherwise, a new one is created. */
		id?: string;
		/** Enter the link name. */
		link_name: string;
		/** Enter the reverse link name. */
		reverse_link_name: string;
		/** Enable or disable the link type. */
		is_enabled?: boolean;
	};
	'issueLinkTypes.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue link type. Obtained from the [Get Link Types API](issues/issue_link_types#issues-issue_link_types-get_link_types) - the "id" field in the response corresponds to link_type_id. */
		link_type_id: string;
	};
	'issueLinkTypes.getLinkTypes': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'issueLinking.bulkLinkIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the type of relationship between the issues. Example: duplicates, blocks, or is blocked by. */
		link_type: string;
		/** Enter the source issue IDs You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids: Array<string>;
		/** Enter the issue IDs that are to be linked You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		linking_issue_ids: Array<string>;
	};
	'issueLinking.changeLinkType': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Identifier of a link. Obtained from the [Get Link Types API](issues/issue_link_types#issues-issue_link_types-get_link_types) - the "id" field in the response corresponds to link_id. */
		link_id: string;
		/** Enter the type of relationship between the issues. Example: duplicates, blocks, or is blocked by. */
		link_type: string;
		/** Enter the IDs of the issues to link to this issue. Maximum 100 issues allowed. You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids?: Array<string>;
	};
	'issueLinking.createIssueLinkV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the ID or name of the link type. */
		link_type: {
			/** Enter the ID of the link type. You can obtain it from the [Get Link Types API](issues/issue_link_types#issues-issue_link_types-get_link_types). */
			id?: string;
			/** Enter the name of the link type. */
			name?: string;
		};
		/** Enter the source issue IDs. You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		source_issue_ids: Array<string>;
		/** Enter the issue IDs that are to be linked. You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		linking_issue_ids: Array<string>;
	};
	'issueLinking.deleteIssueLinksV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Array of link IDs to delete */
		link_ids: Array<string>;
	};
	'issueLinking.getLinkedIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issueLinking.getLinkedIssuesV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Page number for pagination */
		page?: number;
		/** Number of records per page */
		per_page?: number;
	};
	'issueLinking.linkIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the type of relationship between the issues. Example: duplicates, blocks, or is blocked by. */
		link_type: string;
		/** Enter the IDs of the issues to link to this issue. Maximum 100 issues allowed. You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids?: Array<string>;
	};
	'issueLinking.unlinkIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Identifier of a link. Obtained from the [Get Link Types API](issues/issue_link_types#issues-issue_link_types-get_link_types) - the "id" field in the response corresponds to link_id. */
		link_id: string;
		body?: ZohoProjectsJsonValue;
	};
	'issueLinking.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a link. Obtained from the [Get Link Types API](issues/issue_link_types#issues-issue_link_types-get_link_types) - the "id" field in the response corresponds to link_id. */
		link_id: string;
		/** Enter the ID of the new link type. */
		id?: string;
		/** Enter the name of the new link type. */
		name?: string;
	};
	'issueResolution.addResolution': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the resolution details describing how the issue was resolved. */
		resolution: string;
		/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
		status_id?: string;
		/** Enter the value for a character-type custom field. The field name must follow the UDF_NCHAR naming convention. */
		UDF_NCHAR?: string;
		/** Enter the user ID for a user-type custom field. The field name must follow the UDF_NUSER naming convention. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		UDF_NUSER?: string;
		/** Enter the IDs of attachments to include with the resolution. Maximum 100 attachments allowed. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'issueResolution.addResolutionV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Enter the resolution content. */
		resolution: string;
		/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
		status_id?: string;
		/** Enter the attachment IDs. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
	};
	'issueResolution.deleteResolution': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issueResolution.deleteResolutionV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
	};
	'issueResolution.getResolution': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issueResolution.getResolutionV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
	};
	'issueResolution.updateResolution': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the updated resolution details for this issue. */
		resolution: string;
		/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
		status_id?: string;
		/** Enter the value for a character-type custom field. The field name must follow the UDF_NCHAR naming convention. */
		UDF_NCHAR?: string;
		/** Enter the user ID for a user-type custom field. The field name must follow the UDF_NUSER naming convention. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		UDF_NUSER?: string;
		/** Enter the IDs of attachments to include with the updated resolution. Maximum 100 attachments allowed. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'issueResolution.updateResolutionV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Enter the resolution content. */
		resolution: string;
		/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
		status_id?: string;
		/** Enter the attachment IDs. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
	};
	'issueTaskMapping.associateTasksForAnIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the task IDs to associate with the issue You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_ids: Array<string>;
	};
	'issueTaskMapping.bulkAssociateTasks': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the IDs of the issues You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids: Array<string>;
		/** Enter the task IDs to associate with the issues You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_ids: Array<string>;
	};
	'issueTaskMapping.dissociateTask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'issueTaskMapping.getAssociatedIssuesforaTask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Specify the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
	};
	'issueTaskMapping.getAssociatedTasks': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the starting index for paginating through associated tasks. Example: 0 */
		sindex?: string;
	};
	'issueTaskMapping.getAssociatedTasksOfIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the issue IDs. You can obtain it from the [Get Issues by Portal API](issues#issues-get_issues_by_portal) (the "id" field in the response). */
		issue_ids?: Array<string>;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'issueTaskMapping.getAssociatedTasksforanIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Specify the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
	};
	'issueTaskMapping.linkTaskstoIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the task IDs. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_ids: Array<string>;
		/** Enter the issue IDs. You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids: Array<string>;
	};
	'issueTaskMapping.unlinkTasksfromIssues': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the task IDs. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_ids: Array<string>;
		/** Enter the issue IDs. You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids: Array<string>;
	};
	'issues.cloneAnIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issues.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the issue */
		name: string;
		/** Enter the description of the issue */
		description?: string;
		/** Specify the reporter of the issue */
		created_by?: {
			/** Enter the email ID of the reporter */
			email?: string;
			/** Enter the name of the reporter */
			name?: string;
			/** Enter the ZUID You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
			zuid?: string;
			/** Enter the ZPUID You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			zpuid?: string;
		};
		/** Specify the flag type of the issue. Accepted values: <b>Internal</b> or <b>External</b> */
		flag?: 'Internal' | 'External';
		/** Specify the team associated with the issue */
		associated_teams?: {
			/** Identifier of the team. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
			id: string;
		};
		/** Specify the assignee of the issue */
		assignee?: {
			/** Enter the ID of the user You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			zpuid: string;
		};
		/** Enter the status of the issue */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id: string;
		};
		/** Enter the due date for the issue in ISO 8601 format. Example: 2025-12-31T00:00:00+05:30 */
		due_date?: string;
		/** Specify the Release Milestone of the issue */
		release_milestone?: {
			/** Identifier of the release milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id: string;
		};
		/** Specify the Affected Milestone of the issue */
		affected_milestone?: {
			/** Identifier of the affected milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id: string;
		};
		/** Specify the severity level of the issue. Example: Critical, Major, or Minor. */
		severity?: {
			/** Identifier of the picklist option. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		};
		/** Specify how consistently this issue can be reproduced. Example: Always, Sometimes, or Rarely. */
		is_it_reproducible?: {
			/** Identifier of the picklist option. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		};
		/** Specify the classification of the issue */
		classification?: {
			/** Identifier of the picklist option. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		};
		/** Specify the module of the project that this issue is related to. */
		module?: {
			/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
			id: string;
		};
		/** Enter the IDs of attachments to associate You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. You can pass up to 50 IDs. To get the thirdPartyId, refer to the [WorkDrive API](https://workdrive.zoho.com/apidocs/v1/filesfolders/uploadlargefile) User… */
		thirdparty_id?: Array<string>;
		/** Enter the IDs of the tags to associate You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
		tags?: Array<{
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id: string;
		}>;
		/** Enter the IDs of the users to follow the issue You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		followers?: Array<{
			/** ZPUID of the user to follow the issue. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			zpuid: string;
		}>;
		/** Configure a reminder for this issue to alert assignees or followers before or on the due date. */
		reminder?: {
			/** Enter the reminder frequency. Accepted values: daily, on_due_date, before_due_date, or custom_date. */
			type: 'daily' | 'on_due_date' | 'before_due_date' | 'custom_date';
			/** Enter the custom datetime to remind */
			custom_reminder_date?: string;
			/** Enter the number of days before the due date to remind the user */
			days_before?: number;
			/** Enter the time of day to send the reminder. Example: 09:00 AM. */
			time?: string;
			/** Enter the IDs of users to notify when the reminder is triggered. Maximum 100 users allowed. */
			notify_users: Array<{
				/** ZPUID of the user to notify. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid: string;
			}>;
			/** Enter the specific date and time to trigger the reminder, in ISO 8601 format. Required when type is <code>custom_date</code>. */
			reminder_custom_date?: string;
		};
		/** Enter the billing rate per hour for the assignee working on this issue. */
		rate_per_hour?: number;
		/** Enter the internal cost per hour for the assignee working on this issue. */
		cost_rate_per_hour?: number;
		/** Enter integration related details */
		integrations?: {
			zoho_sprints?: {
				/** Identifier of the Zoho Sprints work item. This identifier is owned by Zoho Sprints; obtain it from the Zoho Sprints API. */
				sprint_item_id: string;
				/** Identifier of the Zoho Sprints sprint. This identifier is owned by Zoho Sprints; obtain it from the Zoho Sprints API. */
				sprint_id: string;
				/** Identifier of the Zoho Sprints epic. This identifier is owned by Zoho Sprints; obtain it from the Zoho Sprints API. */
				epic_id: string;
				point: string;
			};
			zoho_cliq?: {
				/** Identifier of the Zoho Cliq message. This identifier is owned by Zoho Cliq; obtain it from the Zoho Cliq API. */
				message_id: string;
				/** Identifier of the Zoho Cliq channel. This identifier is owned by Zoho Cliq; obtain it from the Zoho Cliq API. */
				channel_id: string;
				/** Identifier of the Zoho Cliq notification message. This identifier is owned by Zoho Cliq; obtain it from the Zoho Cliq API. */
				notification_message_id: string;
			};
			/** Enter Zoho SalesIQ integration details */
			zoho_salesiq?: {
				/** Enter the Zoho SalesIQ Chat Id This identifier is owned by Zoho SalesIQ; obtain it from the Zoho SalesIQ API. */
				chat_id: string;
				/** Enter the Zoho SalesIQ Chat Name */
				chat_name: string;
				/** Enter the Zoho SalesIQ Chat Number */
				chat_number: string;
				/** Enter the Zoho SalesIQ Thread Id This identifier is owned by Zoho SalesIQ; obtain it from the Zoho SalesIQ API. */
				thread_id: string;
			};
			/** Enter Mail integration details */
			mail?: {
				mail_id: string;
				/** Identifier of the Zoho Mail account. This identifier is owned by Zoho Mail; obtain it from the Zoho Mail API. */
				account_id?: string;
				attachment_metainfo?: Array<{
					/** Identifier of the Zoho Mail attachment. This identifier is owned by Zoho Mail; obtain it from the Zoho Mail API. */
					id?: string;
					attachment_index?: number;
					file_name: string;
				}>;
				attachment_size?: number;
				mail_type?: string;
				mail_link?: string;
			};
		};
	};
	'issues.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
	};
	'issues.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
	};
	'issues.getIssueActivities': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the page number to retrieve issue activities */
		page?: number;
		/** Enter the number of entries to display per page */
		per_page?: number;
		/** Enter the sort order for the results */
		sort_by?: string;
		/** Specify filter criteria to narrow down the activity log entries. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the custom field ID. Use this for custom fields. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the condition operator for the criteria. Example: is, is_not, contains. */
				criteria_condition?: string;
				/** Enter the values for the condition. Multiple values can be provided. */
				value?: Array<string>;
				/** Enter relative date filter details to filter records based on dynamic time. */
				relative_columns?: Array<{
					/** Enter the custom field ID. Use this for custom fields. */
					cfid?: string;
					/** Enter the offset value to adjust the current date. */
					offset?: number;
					/** Enter the unit. Accepted values: <code>days</code>, <code>hours</code>. */
					unit?: 'days' | 'hours';
					/** Specify how the offset is applied. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the logical pattern to combine the filter conditions. Example: 1 AND 2 OR 3 */
			pattern?: string;
		};
	};
	'issues.getIssueDescription': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issues.getStatusTimelineV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
	};
	'issues.getStatusTransition': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
	};
	'issues.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter a page number */
		page: number;
		/** Enter the number of entries to be included per page */
		per_page: number;
		/** Enter the sort order. Accepted values: <b>created_time</b>, <b>due_date</b> or <b>modified_time</b> */
		sort_by?: string;
		/** Enter the custom view ID. You can obtain it from the [Get Task Custom Views API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) (the "id" field in the response). */
		view_id?: string;
		/** Enter the issue IDs to retrieve You can obtain it from the [Get Issues API](issues#issues-get_project_issues) (the "id" field in the response). */
		issue_ids?: string;
		/** Specify the filter criteria for the issues */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the custom field ID. Use this for custom fields. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the condition operator for the criteria. Example: is, is_not, contains. */
				criteria_condition?: string;
				/** Enter the values for the condition. Multiple values can be provided. */
				value?: Array<string>;
				/** Enter relative date filter details to filter records based on dynamic time. */
				relative_columns?: Array<{
					/** Enter the custom field ID. Use this for custom fields. */
					cfid?: string;
					/** Enter the offset value to adjust the current date. */
					offset?: number;
					/** Enter the unit. Accepted values: <code>days</code>, <code>hours</code>. */
					unit?: 'days' | 'hours';
					/** Specify how the offset is applied. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the logical pattern to combine the filter conditions. Example: 1 AND 2 OR 3 */
			pattern?: string;
		};
	};
	'issues.listV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter a page number */
		page: number;
		/** Enter the number of entries to be included per page */
		per_page: number;
		/** Enter the sort order. Accepted values: <b>created_time</b>, <b>due_date</b> or <b>modified_time</b> */
		sort_by?: string;
		/** Enter the ID of a custom view to apply its saved filters and column settings. */
		view_id?: string;
		/** Enter the issue IDs to retrieve You can obtain it from the [Get Issues by Portal API](issues#issues-get_issues_by_portal) (the "id" field in the response). */
		issue_ids?: string;
		/** Specify the filter criteria for the issues */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the custom field ID. Use this for custom fields. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the condition operator for the criteria. Example: is, is_not, contains. */
				criteria_condition?: string;
				/** Enter the values for the condition. Multiple values can be provided. */
				value?: Array<string>;
				/** Enter relative date filter details to filter records based on dynamic time. */
				relative_columns?: Array<{
					/** Enter the custom field ID. Use this for custom fields. */
					cfid?: string;
					/** Enter the offset value to adjust the current date. */
					offset?: number;
					/** Enter the unit. Accepted values: <code>days</code>, <code>hours</code>. */
					unit?: 'days' | 'hours';
					/** Specify how the offset is applied. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the logical pattern to combine the filter conditions. Example: 1 AND 2 OR 3 */
			pattern?: string;
		};
	};
	'issues.moveAnIssue': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a bug. Obtained from the [Get Bugs API](issues#issues-get_issues_by_portal) - the "id" field in the response corresponds to bug_id. */
		bug_id: string;
		/** Enter the project ID to which the issue should be moved You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		to_project: string;
	};
	'issues.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an issue. Obtained from the [Get Issues API](issues#issues-get_project_issues) - the "id" field in the response corresponds to issue_id. */
		issue_id: string;
		/** Enter the name of the issue */
		name?: string;
		/** Enter the description of the issue */
		description?: string;
		/** Specify the flag type of the issue. Accepted values: <b>Internal</b> or <b>External</b> */
		flag?: 'Internal' | 'External';
		/** Specify the team associated with the issue */
		associated_teams?: {
			/** Enter the ID or enter <b>null</b> to clear the value You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
			id: string;
		};
		/** Specify the assignee of the issue */
		assignee?: {
			/** Enter the ID of the user You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			zpuid: string;
		};
		/** Enter the status of the issue */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id: string;
		};
		/** Enter the updated due date for the issue in ISO 8601 format. Example: 2025-12-31T00:00:00+05:30 */
		due_date?: string;
		/** Update the tags associated with this issue. Use add to attach new tags or remove to detach existing ones. */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
		/** Specify the Release Milestone of the issue */
		release_milestone?: {
			/** Enter the ID or enter <b>null</b> to clear the value You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id: string;
		};
		/** Specify the Affected Milestone of the issue */
		affected_milestone?: {
			/** Enter the ID or enter <b>null</b> to clear the value You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id: string;
		};
		/** Specify the severity of the issue */
		severity?: {
			/** Identifier of the picklist option. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		};
		/** Specify if the issue is reproducible */
		is_it_reproducible?: {
			/** Identifier of the picklist option. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		};
		/** Specify the classification of the issue */
		classification?: {
			/** Identifier of the picklist option. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		};
		/** Specify the module of the issue */
		module?: {
			/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
			id: string;
		};
		/** Enter the updated billing rate per hour for the assignee working on this issue. */
		rate_per_hour?: number;
		/** Enter the cost per hour for the assignee working on this issue. */
		cost_rate_per_hour?: number;
	};
	'leaves.addLeaves': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		body?: Array<{
			/** Enter the ZPUID of the user in JSONObject. */
			user: {
				/** Identifier of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: string;
			};
			/** Enter the Leave type. A maximum of 100 characters can be added. */
			type: string;
			/** Enter the start date of the leave. E.g. 2024-07-02T10:00:00Z */
			from_date: string;
			/** Enter the end date of the leave. E.g. 2024-07-02T10:00:00Z */
			to_date: string;
			/** Enter the reason for the leave. A maximum of 250 characters can be added. */
			reason?: string;
			/** Enter the reference ID. A maximum of 250 characters can be added. */
			reference_id?: string;
		}>;
	};
	'leaves.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a leave. Obtained from the [Get Leave API](leaves#leaves-get_all_leaves) - the "id" field in the response corresponds to leave_id. */
		leave_id: string;
	};
	'leaves.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a leave. Obtained from the [Get Leave API](leaves#leaves-get_all_leaves) - the "id" field in the response corresponds to leave_id. */
		leave_id: string;
	};
	'leaves.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name.Available Fields zpuids, from_date, to_date */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
	};
	'leaves.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a leave. Obtained from the [Get Leave API](leaves#leaves-get_all_leaves) - the "id" field in the response corresponds to leave_id. */
		leave_id: string;
		/** Enter the ZPUID of the user in JSONObject. */
		user: {
			/** Identifier of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid?: string;
		};
		/** Enter the Leave type. A maximum of 100 characters can be added. */
		type: string;
		/** Enter the start date of the leave. E.g. 2024-07-02T10:00:00Z */
		from_date: string;
		/** Enter the end date of the leave. E.g. 2024-07-02T10:00:00Z */
		to_date: string;
		/** Enter the reason for the leave. A maximum of 250 characters can be added. */
		reason?: string;
		/** Enter the reference ID. A maximum of 250 characters can be added. */
		reference_id?: string;
	};
	'marketplace.deleteProperty': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Configuration API](setup/marketplace#setup-marketplace-get_extension_configuration) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
		body?: Array<{
			/** Enter the property ID. */
			id: string;
			/** Enter the property type. Accepted values: entity or app. */
			type: 'app' | 'entity';
			/** Enter entity details if the type is entity. */
			entity?: {
				/** Identifier of the custom module record. You can obtain it from the [Get Records API](custom_module_records#custom_module_records-get_entities_list) (the "id" field in the response). */
				id: string;
				/** Enter the entity type. */
				type: string;
				/** Enter the project ID You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				project_id: string;
			};
		}>;
	};
	'marketplace.getExtensionConfiguration': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Configuration API](setup/marketplace#setup-marketplace-get_extension_configuration) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
		/** Specify the configuration level. Accepted values: user or organization. */
		authorize_level?: string;
	};
	'marketplace.getProperty': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Configuration API](setup/marketplace#setup-marketplace-get_extension_configuration) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
		/** Enter the property key. */
		key: string;
		/** Enter the property type. Accepted values: entity or app. */
		type: 'app' | 'entity';
		/** Enter the entity details if the type is entity. */
		entity?: {
			/** Enter the entity ID. */
			id: string;
			/** Enter the entity type. */
			type: string;
			/** Enter the project ID */
			project_id: string;
		};
		page?: number;
		per_page?: number;
	};
	'marketplace.storeProperty': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Configuration API](setup/marketplace#setup-marketplace-get_extension_configuration) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
		body?: Array<{
			/** Enter the property key. */
			key: string;
			/** Enter the value to store. */
			value: string;
			/** Enter the extension type. Accepted values: entity or app. */
			type: 'app' | 'entity';
			/** Enter the entity details if the type is entity. */
			entity?: {
				/** Identifier of the custom module record. You can obtain it from the [Get Records API](custom_module_records#custom_module_records-get_entities_list) (the "id" field in the response). */
				id: string;
				/** Enter the entity type. */
				type: string;
				/** Enter the project ID You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				project_id: string;
			};
			/** Enter the number of occurrences. */
			count?: number;
		}>;
	};
	'marketplace.updateProperty': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an extension. Obtained from the [Get Extension Configuration API](setup/marketplace#setup-marketplace-get_extension_configuration) - the "id" field in the response corresponds to extension_id. */
		extension_id: string;
		body?: Array<{
			/** Enter the property ID. */
			id: string;
			/** Enter the new value. */
			value: string;
			/** Enter the property type. Accepted values: entity or app. */
			type: 'app' | 'entity';
			/** Enter the entity details if the type is entity. */
			entity?: {
				/** Identifier of the custom module record. You can obtain it from the [Get Records API](custom_module_records#custom_module_records-get_entities_list) (the "id" field in the response). */
				id: string;
				/** Enter the entity type. */
				type: string;
				/** Enter the project ID You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				project_id: string;
			};
			/** Enter the number of occurrences. */
			count?: number;
		}>;
	};
	'meta.getBlockingwaitingTasks': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'moduleFields.createOrUpdateField': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the layout ID. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
		layout_id?: string;
		/** Enter the section ID. */
		section_id?: string;
		/** Specify the position of the section in the layout. */
		position?: {
			/** Enter the entity ID before which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			before_id?: string;
			/** Enter the entity ID after which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			after_id?: string;
			/** Specify the exact position of the section in the layout. */
			exact_position?: number;
			/** Specify the location. Accepted values : <code>first</code>,<code>last</code> */
			known_position?: 'first' | 'last';
		};
		/** Enter the field ID to update. Omit it to create a new field. */
		id?: string;
		/** Enter the field name. */
		display_name?: string;
		/** Enter the field type, for example singleline or picklist. */
		field_type?: string;
		/** Enter the data type. */
		data_type?: string;
		/** Enter the field property. */
		field_property?: {
			/** Enter the description of the field. */
			description?: string;
			/** Specify whether the field contains personally identifiable information (PII). Accepted values: true or false. */
			is_pii?: boolean;
			/** Specify whether the field should be encrypted. Accepted values: true or false. */
			is_encrypted?: boolean;
			/** Enter contextual properties of the field. */
			context_property?: {
				/** Enter the default value of the field. */
				default_value?: string;
				/** Specify whether the field should be mandatory.Accepted values: true or false. */
				is_mandatory?: boolean;
				/** Specify whether the field contains additional information to display. Accepted values: true or false. */
				has_info?: boolean;
				/** Specify the permission level of this field. Accepted values: <code>all_users</code>,<code>direct_user</code>,<code>client_user</code>. */
				permission?: 'all_users' | 'direct_user' | 'client_user';
				/** Specify whether the field should be included in resolution. Accepted values: true or false. */
				is_added_to_resolution?: boolean;
				/** Specify whether the field should be shown in public form (Web to Entity Form). Accepted values: true or false. */
				is_added_to_public_form?: boolean;
			};
			/** Enter the metadata of the field type. */
			field_type_properties?: {
				/** Specify how the currency is determined. Accepted values: project_currency, field_currency. */
				currencylist_type?: 'project_currency' | 'field_currency';
				/** Enter the currency type of this field. */
				currency_value?: string;
				/** Specify the precision of this field. Accepted values : <code>0</code>,<code>1</code>,<code>2</code>,<code>3</code>,<code>4</code>,<code>5</code>,<code>6</code>,<code>7</code> */
				precision_value?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7';
				/** Specify the user list type for this field. */
				userlist_type?: 'all_users' | 'selected_users' | 'selected_roles';
				/** Enter the target module. */
				target_module?: {
					/** API Name */
					api_name?: string;
				};
				/** Enter the target field details. */
				target_fields?: Array<string>;
				/** Enter the project selection type. */
				project_selection_type?:
					| 'all_projects'
					| 'current_project'
					| 'selected_projects';
				/** Enter the selected projects. */
				selected_projects?: Array<string>;
				/** Specify whether the related list is enabled. Accepted values: true or false. */
				is_related_list_enabled?: boolean;
				/** Enter the related list name. */
				related_list_name?: string;
				/** Enter the related list field details. */
				related_list_columns?: Array<string>;
				/** Enter the integration service name */
				service?: string;
				/** Enter the integration service module name */
				module?: string;
				/** Enter the integration service fields name */
				fields?: string;
				/** Enter the lookup field name. */
				field?: string;
				/** Enter the formula output format. Accepted values : <code>NONE</code>,<code>SINGLELINE</code>,<code>MULTILINE</code>,<code>INTEGER</code>,<code>DECIMAL</code>,<code>CURRENCY</code>,<code>PERCENTAGE</code>,<code>DAY</code>,<code>TIME</code>,<code>BOOLEAN</code>,<code>DATE</code>. */
				output_format?:
					| 'NONE'
					| 'SINGLELINE'
					| 'MULTILINE'
					| 'INTEGER'
					| 'DECIMAL'
					| 'CURRENCY'
					| 'PERCENTAGE'
					| 'DAY'
					| 'TIME'
					| 'BOOLEAN'
					| 'DATE';
				/** Enter the formula executed value precision. Accepted values : <code>0</code>,<code>1</code>,<code>2</code>,<code>3</code>,<code>4</code>,<code>5</code>,<code>6</code>,<code>7</code>,<code>8</code>. */
				output_precision?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
				/** Enter the formula value. */
				formula_value?: string;
				/** Enter the formula output currency symbol. */
				output_currency_symbol?: string;
				/** Enter the formula return type. Accepted values : <code>SINGLELINE</code>,<code>MULTILINE</code>,<code>INTEGER</code>,<code>DECIMAL</code>,<code>CHAR</code>,<code>BOOLEAN</code>,<code>DATE</code>. */
				return_type?:
					| 'SINGLELINE'
					| 'MULTILINE'
					| 'INTEGER'
					| 'DECIMAL'
					| 'CHAR'
					| 'BOOLEAN'
					| 'DATE';
				/** Enter the formula data type. Accepted values : <code>CHAR</code>,<code>TEXT</code>,<code>LONG</code>,<code>DOUBLE</code>,<code>BOOLEAN</code>,<code>DATE</code>. */
				data_type?: 'CHAR' | 'TEXT' | 'LONG' | 'DOUBLE' | 'BOOLEAN' | 'DATE';
				/** Specify the min length of Char field. */
				min_length?: number;
				/** Specify the max length of Char field. */
				max_length?: number;
				/** Specify whether this is status field. */
				status?: boolean;
				/** linked module name for summary field */
				summary_linked_module_name?: string;
				/** linked module id for summary field You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
				summary_linked_module_id?: string;
				/** linked module field id for summary field You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
				summary_linked_module_field_id?: string;
				/** linked module function for summary field */
				summary_linked_module_function?: string;
				/** linked module return type for summary field */
				summary_linked_module_returntype?: string;
				summary_linked_module_extradata?: {
					data_from?: string;
					include_current_data?: boolean;
				};
				/** summary executed value precision */
				summary_precision?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
				/** summary output currency */
				summary_currency_symbol?: string;
			};
		};
	};
	'moduleFields.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a field. Obtained from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) - the "id" field in the response corresponds to field_id. */
		field_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'moduleFields.getAssociatedLayouts': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a field. Obtained from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) - the "id" field in the response corresponds to field_id. */
		field_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the filter criteria to refine the results. Use it to combine multiple filter conditions. */
		filter?: {
			/** Specify the layouts to exclude. */
			ignore?: Array<{
				/** Enter the role IDs. */
				id: string;
			}>;
			/** Specify the search term. */
			search_term?: string;
		};
		/** Specify the page of associated layouts */
		page?: number;
		/** Specify the range of associated layouts */
		per_page?: number;
	};
	'moduleFields.getAssociatedProjects': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a field. Obtained from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) - the "id" field in the response corresponds to field_id. */
		field_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Specify the search term. */
			search_term?: string;
			/** Specify whether only active project(s) */
			is_active_project?: boolean;
			/** Specify whether the user should be in the project(s) */
			is_user_associated_project?: boolean;
		};
		/** Specify the page of associated projects */
		page?: number;
		/** Specify the range of associated projects */
		per_page?: number;
	};
	'moduleFields.getFieldInfoForACustomModule': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the filter criteria to refine the results. Use it to combine multiple filter conditions. */
		filter?: {
			/** Specify whether the field is mandatory. Accepted values: true or false. */
			is_mandatory?: boolean;
			/** Specify whether the field is renamed. Accepted values: true or false. */
			is_renamed?: boolean;
			/** Specify whether the field is default. Accepted values: true or false. */
			is_default?: boolean;
			/** Specify whether the field is unassociated. Accepted values: true or false. */
			is_unassociated?: boolean;
			/** Specify whether the association info needed. Accepted values: true or false. */
			is_association_info_needed?: boolean;
			/** Specify whether the list of fields needed for formula fields. Accepted values: true or false. */
			is_formula_based_list?: boolean;
			/** Enter the layout ID. */
			layout_id?: string;
			/** Enter the project ID. */
			project_id?: string;
			/** Enter the field IDs. */
			field_ids?: Array<string>;
			/** Enter the field API names. */
			fields?: Array<string>;
			/** Enter a keyword to search fields by name. */
			search_term?: string;
		};
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'moduleIntegration.getIntegrationDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the api name or module id. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the entity ID's (comma separated). */
		entity_ids?: string;
	};
	'moduleIntegrationField.getModulesFields': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a service. Obtained from the [Get Service API](module_meta/module_integration_field#module_meta-module_integration_field-get_services) - the "id" field in the response corresponds to service_id. */
		service_id: string;
		/** Identifier of a module. Obtained from the [Get Module API](module_meta/modules#module_meta-modules-get_modules) - the "id" field in the response corresponds to module_id. */
		module_id: string;
	};
	'moduleIntegrationField.getServices': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'moduleIntegrationField.getServicesModules': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a service. Obtained from the [Get Service API](module_meta/module_integration_field#module_meta-module_integration_field-get_services) - the "id" field in the response corresponds to service_id. */
		service_id: string;
	};
	'moduleLayouts.createALayout': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the layout name. */
		name: string;
		/** Enter the layout type. */
		type?: 'public' | 'private';
		/** Specify the layout to be cloned. */
		reference?: {
			/** Enter the ID of an existing layout to clone its structure. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the associated entities details. */
		associated_entities?: Array<{
			/** Enter the associated entity ID. */
			id: string;
		}>;
	};
	'moduleLayouts.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'moduleLayouts.disassociateAFieldFromALayout': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Identifier of a field. Obtained from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) - the "id" field in the response corresponds to field_id. */
		field_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'moduleLayouts.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'moduleLayouts.getAssociatedEntitiesOfLayout': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the filter criteria to refine the results. Use it to combine multiple filter conditions. */
		filter?: {
			/** Enter the ignored entity IDs. */
			ignore?: Array<{
				/** Enter the role IDs. */
				id: number;
			}>;
			/** Specify whether the entity is unassociated. Accepted values: true or false. */
			is_unassociated?: boolean;
			/** Enter the search term. */
			search_term?: string;
		};
		/** Specify the page of associated entities */
		page: number;
		/** Specify the range of associated entities */
		per_page: number;
	};
	'moduleLayouts.getDefaultLayout': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'moduleLayouts.getLayoutList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the index of the layouts. */
		index?: number;
		/** Enter the range of the layouts. */
		range?: number;
		/** Enter the page number. */
		page: number;
		/** Enter the number of entries to be displayed per page. */
		per_page: number;
		/** Enter the filter criteria to refine the results. Use it to combine multiple filter conditions. */
		filter?: {
			/** Specify whether to include the association details. Accepted values: true or false. */
			is_association_info_needed?: boolean;
			/** Specify whether current user profile is associated. Accepted values: true or false. */
			is_current_user_profile_associated?: boolean;
			/** Enter the search term. */
			search_term?: string;
			/** Specify whether current user profile is associated. Accepted values : <code>project</code>,<code>layout</code>,<code>id</code>. */
			search_by?: 'project' | 'layout' | 'id';
		};
	};
	'moduleLayouts.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the layout name. */
		name: string;
		/** Enter the layout type. */
		type?: 'public' | 'private';
		/** Enter the associated entities details. */
		associated_entities?: Array<{
			/** Enter the associated entity ID. */
			id: string;
		}>;
	};
	'moduleMeta.getModuleFields': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a module. Obtained from the [Get Module API](module_meta/modules#module_meta-modules-get_modules) - the "id" field in the response corresponds to module_id. */
		module_id: string;
	};
	'moduleOptions.createBulkOptions': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
		field: string;
		/** Enter the layout ID. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
		layout_id?: string;
		/** Specify the position of the option in the layout. */
		position?: {
			/** Enter the entity ID before which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			before_id?: string;
			/** Enter the entity ID after which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			after_id?: string;
			/** Specify the exact position of the section in the layout. */
			exact_position?: number;
			/** Specify the location. Accepted values : <code>first</code>,<code>last</code> */
			known_position?: 'first' | 'last';
		};
		/** Enter the role ID details. */
		roles?: Array<{
			/** Enter the role IDs. You can obtain it from the [Get Roles API](roles#roles-get_all_portal_roles) (the "id" field in the response). */
			id: string;
		}>;
		/** Enter the user ID details. */
		users?: Array<{
			/** Enter the user IDs. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid: string;
		}>;
		/** Enter the status ID details. */
		statuses?: Array<{
			/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
			/** Enter the status name. */
			name?: string;
			/** Enter the status color. */
			color?: string;
			/** Specify whether the status is closed type. Accepted values: true or false. */
			is_closed_type?: boolean;
			/** Specify the next available status details. */
			transitions?: Array<{
				/** Identifier of the blueprint transition. */
				id: string;
			}>;
		}>;
		/** Specify the custom options with the ID and value. */
		custom_options?: Array<{
			/** Enter the custom option ID. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id?: string;
			/** Enter the custom option value. */
			value?: string;
		}>;
	};
	'moduleOptions.deleteOrDisassociateBulkOptions': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
		field: string;
		/** Enter the layout ID. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
		layout_id?: string;
		/** Enter the role ID details. */
		roles?: Array<{
			/** Enter the role IDs. You can obtain it from the [Get Roles API](roles#roles-get_all_portal_roles) (the "id" field in the response). */
			id: string;
		}>;
		/** Enter the user ID details. */
		users?: Array<{
			/** Enter the user IDs. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid: string;
		}>;
		/** Enter the status ID details. */
		statuses?: Array<{
			/** Enter the role IDs. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id: string;
		}>;
		/** Specify the custom options with the ID and value. */
		custom_options?: Array<{
			/** Enter the role IDs. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id: string;
		}>;
	};
	'moduleOptions.getOptionsListForAField': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the field name or ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
		field: string;
		/** Enter the filter criteria to refine the results. Use it to combine multiple filter conditions. */
		filter?: {
			/** Enter the project ID. */
			project_id?: string;
			/** Enter the layout ID. */
			layout_id?: string;
			/** Specify whether the field is unassociated. Accepted values: true or false. */
			is_unassociated?: boolean;
			/** Enter the filter criteria. */
			option_type_filter?: {
				/** Enter the criteria information. */
				criteria?: Array<{
					/** Enter the module of the field. */
					module?: string;
					/** Enter the field name. */
					field_name?: string;
					/** Enter the module name. */
					module_name?: string;
					/** Enter the criteria condition. */
					criteria_condition?: string;
					/** Enter the criteria values. */
					value?: Array<string>;
				}>;
				/** Specify the filter pattern */
				pattern?: string;
			};
			/** Enter the API name. */
			options?: Array<string>;
			/** Enter the search term. */
			search_term?: string;
			/** Specify whether the user is client user. Accepted values: true or false. */
			is_client_user?: boolean;
		};
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'moduleOptions.updateBulkOptions': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
		field: string;
		/** Enter the layout ID. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
		layout_id?: string;
		/** Specify the position of the option in the layout. */
		position?: {
			/** Enter the entity ID before which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			before_id?: string;
			/** Enter the entity ID after which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			after_id?: string;
			/** Specify the exact position of the section in the layout. */
			exact_position?: number;
			/** Specify the location. Accepted values : <code>first</code>,<code>last</code> */
			known_position?: 'first' | 'last';
		};
		/** Enter the role ID details. */
		roles?: Array<{
			/** Enter the role IDs. You can obtain it from the [Get Roles API](roles#roles-get_all_portal_roles) (the "id" field in the response). */
			id: string;
		}>;
		/** Enter the user ID details. */
		users?: Array<{
			/** Enter the user IDs. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid: string;
		}>;
		/** Enter the status ID details. */
		statuses?: Array<{
			/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
			/** Enter the status name. */
			name?: string;
			/** Enter the status color. */
			color?: string;
			/** Specify whether the status is closed type. Accepted values: true or false. */
			is_closed_type?: boolean;
			/** Specify the next available status details. */
			transitions?: Array<{
				/** Identifier of the blueprint transition. */
				id: string;
			}>;
		}>;
		/** Specify the custom options with the ID and value. */
		custom_options?: Array<{
			/** Enter the custom option ID. You can obtain it from the [Get Options API](module_meta/module_options#module_meta-module_options-get_options_list_for_a_field) (the "id" field in the response). */
			id?: string;
			/** Enter the custom option value. */
			value?: string;
		}>;
	};
	'moduleSections.createOrUpdateSection': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Specify the position of the section in the layout. */
		position?: {
			/** Enter the entity ID before which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			before_id?: string;
			/** Enter the entity ID after which the section will be placed. You can obtain it from the [Get Tasks by Portal API](tasks#tasks-get_tasks_by_portal) (the "id" field in the response). */
			after_id?: string;
			/** Specify the exact position of the section in the layout. */
			exact_position?: number;
			/** Specify the location. Accepted values : <code>first</code>,<code>last</code> */
			known_position?: 'first' | 'last';
		};
		/** Enter the section ID. */
		id?: string;
		/** Enter the section name. */
		name: string;
	};
	'moduleSections.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a layout. Obtained from the [Get Associated Layouts API](module_meta/module_fields#module_meta-module_fields-get_associated_layouts) - the "id" field in the response corresponds to layout_id. */
		layout_id: string;
		/** Identifier of a section. Obtained from the [Get Sections API](module_meta/module_sections#module_meta-module_sections-create_or_update_section) - the "id" field in the response corresponds to section_id. */
		section_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'modules.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the singular display name of the module. */
		singular_name?: string;
		/** Enter the plural display name of the module. */
		plural_name?: string;
		/** Enter the icon class of the module. */
		icon_class?: string;
		/** Specify whether the module is global or project-specific. Accepted values: true or false. */
		is_global_module?: boolean;
		/** Specify whether this project module to be shown in the all projects. Accepted values: true or false. */
		is_all_projects?: boolean;
		/** Specify whether this project module to be shown in the overview. Accepted values: true or false. */
		is_overview_needed?: boolean;
		/** Enter the project association details. */
		projects?: Array<{
			/** Enter the role options. */
			project: {
				/** Enter the role IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				id: string;
			};
			/** Specify whether the project is associated. Accepted values : true or false */
			is_selected?: boolean;
		}>;
	};
	'modules.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the deleted module in the recycle bin. Obtained from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) - the "id" field of a deleted module corresponds to bin_id.' */
		bin_id: string;
	};
	'modules.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a module. Obtained from the [Get Module API](module_meta/modules#module_meta-modules-get_modules) - the "id" field in the response corresponds to module_id. */
		module_id: string;
	};
	'modules.getConfiguration': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
	};
	'modules.getGlobalStatuses': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter filter criteria to refine results. Use only one filter attribute per request. */
		filter?: {
			/** Enter the status IDs to retrieve specific statuses. */
			status_ids?: Array<string>;
			/** Enter the status names to retrieve specific statuses. */
			status_names?: Array<string>;
			/** Enter the search term to filter statuses by name. */
			search_term?: string;
		};
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'modules.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the filter criteria to refine the results. Use it to combine multiple filter conditions. */
		filter?: {
			/** Specify if only the customized modules should be included. */
			is_customized?: boolean;
			/** Specify if only the default modules should be included. */
			is_default?: boolean;
			/** Specify if only the web tab modules should be included. */
			is_web_tab?: boolean;
		};
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'modules.moveAModuleToTrash': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a module. Obtained from the [Get Module API](module_meta/modules#module_meta-modules-get_modules) - the "id" field in the response corresponds to module_id. */
		module_id: string;
	};
	'modules.recoverAModule': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the deleted module in the recycle bin. Obtained from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) - the "id" field of a deleted module corresponds to bin_id.' */
		bin_id: string;
	};
	'modules.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a module. Obtained from the [Get Module API](module_meta/modules#module_meta-modules-get_modules) - the "id" field in the response corresponds to module_id. */
		module_id: string;
		/** Enter the singular display name of the module. */
		singular_name?: string;
		/** Enter the plural display name of the module. */
		plural_name?: string;
		/** Enter the icon class of the module. */
		icon_class?: string;
		/** Specify whether this project module to be shown in the all projects. Accepted values: true or false. */
		is_all_projects?: boolean;
		/** Specify whether this project module to be shown in the overview. Accepted values: true or false. */
		is_overview_needed?: boolean;
		/** Enter the custom module properties to update. */
		module_property?: {
			/** Specify the layout type of the module. Accepted values are <code>private</code>,<code>public</code> */
			default_layout_type?: 'private' | 'public';
		};
	};
	'modules.updateV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a module. Obtained from the [Get Module API](module_meta/modules#module_meta-modules-get_modules) - the "id" field in the response corresponds to module_id. */
		module_id: string;
		/** Status to apply to the module. Use "activate" to enable the module in the portal and "deactivate" to disable it. */
		status: 'activate' | 'deactivate';
	};
	'myPermissions.getCurrentUserFieldPermissionDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		/** Enter the module name. */
		modules: string;
	};
	'myPermissions.getCurrentUserFieldPermissions': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
	};
	'myPermissions.getCurrentUserFieldPermissionsInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		/** Enter the module name. */
		modules: string;
	};
	'myPermissions.getCurrentUserPermissionsInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
	};
	'payments.getLicenseDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'permissions.grantAccessForAProfile': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
		body?: Array<{
			/** Enter the module name. */
			module: string;
			/** Specify the permissions. E.g. view_related, create, edit_owned, delete_all. */
			actions: Array<string>;
		}>;
	};
	'permissions.grantFieldAccessForAProfile': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		body?: Array<{
			/** Enter the module name. */
			module: string;
			/** Specify the permissions. E.g. view_related, create, edit_owned, delete_all. */
			actions: Array<string>;
			/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
			field_id: string;
		}>;
	};
	'permissions.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Category of custom module permissions to retrieve. Use "custom" for module level actions and "fields" for field level permissions. */
		cm_access_records: 'custom' | 'fields';
		/** IDs of the profiles to fetch. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
		profile_ids: string;
	};
	'permissions.listV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		/** Enter the module name. */
		modules: string;
	};
	'permissions.listV3Getfieldpermissionforprofiles': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		/** Enter the profile IDs. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
		profile_ids: string;
		/** Enter the module name. */
		modules: string;
	};
	'permissions.listV3Getpermissionforaprofile': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
	};
	'permissions.listV3Getpermissionforprofiles': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
		/** Enter the profile IDs. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
		profile_ids: string;
	};
	'permissions.revokeAccessForAProfile': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
		body?: Array<{
			/** Enter the module name. */
			module: string;
			/** Specify the permissions. E.g. view_related, create, edit_owned, delete_all. */
			actions: Array<string>;
		}>;
	};
	'permissions.revokeFieldAccessForAProfile': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		body?: Array<{
			/** Enter the module name. */
			module: string;
			/** Specify the permissions. E.g. view_related, create, edit_owned, delete_all. */
			actions: Array<string>;
			/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
			field_id: string;
		}>;
	};
	'phaseComments.addComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the comment content */
		content: string;
		/** Enter the IDs of the users to be notified You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		notify?: Array<string>;
		/** Enter the IDs of the attachments to associate You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'phaseComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Unique, immutable identifier of the comment within the specified phase. You can obtain it from the [Get Comments API](phases/phase_comments#phases-phase_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'phaseComments.getComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the sort order type. Accepted values: <b>ascending</b> or <b>descending</b> */
		sort_order?: 'ascending' | 'descending';
		/** Enter the specific page number to retrieve */
		page?: number;
		/** Enter the number of entries to display per page */
		per_page?: number;
	};
	'phaseComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Unique, immutable identifier of the comment within the specified phase. You can obtain it from the [Get Comments API](phases/phase_comments#phases-phase_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the comment content */
		content: string;
		/** Enter the IDs of the users to be notified You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		notify?: Array<string>;
		/** Enter the IDs of the attachments to associate You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'phaseFollowers.addFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the ZPUID of the users You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		followers: Array<string>;
	};
	'phaseFollowers.getFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the page number. */
		page: number;
		/** Enter the number of entries to be displayed per page. */
		per_page: number;
	};
	'phaseFollowers.removeFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the ZPUID of the users You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		followers: Array<string>;
	};
	'phases.clonePhase': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
	};
	'phases.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the phase. */
		name: string;
		/** Specify the flag type of the phase. Accepted values: <b>Internal</b> or <b>External</b>. */
		flag?: 'internal' | 'external';
		/** Specify the owner of the phase. */
		owner?: {
			/** Enter the ID of the user. */
			zpuid: string;
		};
		/** Specify the status of the phase. */
		status?: {
			/** Enter the ID of the status. */
			id: string;
		};
		/** Enter the start date of the phase, in ISO 8601 format (YYYY-MM-DD). */
		start_date?: string;
		/** Enter the end date of the phase, in ISO 8601 format (YYYY-MM-DD). */
		end_date?: string;
		/** Specify the IDs of the tags to be associated with the phase. */
		tags?: Array<{
			/** Enter the ID of the tag. */
			id: string;
		}>;
		/** Enter the hex color code to be used for the phase's Gantt bar. */
		color?: string;
		/** Specify the position at which the phase is to be placed. */
		position?: {
			/** Enter the ID of the phase before which the phase will be placed. */
			before_id?: string;
			/** Enter the ID of the phase after which the phase will be placed. */
			after_id?: string;
			/** Specify the exact position of the phase. */
			exact_position?: number;
			/** Specify the location. Accepted values: <code>first</code>, <code>last</code>. */
			known_position?: 'first' | 'last';
		};
		/** Specify the template settings of the phase. Applicable only when the project is of type <b>template</b>. */
		template_settings?: {
			/** Enter the number of days after which the phase should start. */
			start_after?: number;
			/** Enter the frequency for the start after date. Accepted values: <code>days</code>, <code>weeks</code>, or <code>months</code>. */
			frequency_unit?: 'days' | 'weeks' | 'months';
			/** Enter the duration of the phase. */
			duration?: number;
		};
		/** Enter the budget details of the phase. Applicable only when budget is enabled at both the portal and project level. */
		budget_info?: {
			/** Enter the cost budget of the phase. */
			cost_budget?: {
				/** Enter the cost budget amount. */
				amount?: number;
			};
			/** Enter the cost budget threshold for the budget. */
			cost_budget_threshold?: {
				/** Enter the cost budget threshold amount. */
				amount?: number;
			};
			/** Enter the revenue budget of the phase. */
			revenue_budget?: {
				/** Enter the revenue budget amount. */
				amount?: number;
			};
			/** Enter the hourly budget of the phase. */
			hourly_budget?: string;
			/** Enter the hourly budget threshold for the phase. */
			hourly_budget_threshold?: string;
		};
	};
	'phases.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the phase within the specified project. You can obtain it from the [Get Project Phases API](phases#phases-get_project_phases) (the "id" field in the response). */
		phase_id: string;
	};
	'phases.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the phase within the specified project. You can obtain it from the [Get Project Phases API](phases#phases-get_project_phases) (the "id" field in the response). */
		phase_id: string;
	};
	'phases.getPhaseActivities': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to display per page */
		per_page?: number;
	};
	'phases.getStatusTransition': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
	};
	'phases.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: <code>ASC(field_name)</code> or <code>DESC(field_name)</code>. */
		sort_by?: string;
		/** Enter the ID of the custom view. */
		view_id?: string;
		/** Enter the filter criteria for the phases. */
		filter?: {
			/** Enter the list of filter conditions. */
			criteria?: Array<{
				/** Enter the custom field ID. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the condition (for example: equals, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the condition. */
				value?: Array<string>;
				/** Enter relative date filter details. */
				relative_columns?: Array<{
					/** Enter the custom field ID. */
					cfid?: string;
					/** Enter the offset value to adjust the current date. */
					offset?: number;
					/** Enter the unit. Accepted values: <code>days</code>, <code>hours</code>. */
					unit?: 'days' | 'hours';
					/** Specify how the offset is applied. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the logical pattern to combine criteria. */
			pattern?: string;
		};
		/** Enter the specific phase IDs to fetch. */
		phase_ids?: string;
	};
	'phases.listV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: <code>ASC(field_name)</code> or <code>DESC(field_name)</code>. */
		sort_by?: string;
		/** Enter the ID of the custom view. */
		view_id?: string;
		/** Enter the filter criteria for the phases. */
		filter?: {
			/** Enter the list of filter conditions. */
			criteria?: Array<{
				/** Enter the custom field ID. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the condition (for example: equals, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the condition. */
				value?: Array<string>;
				/** Enter relative date filter details. */
				relative_columns?: Array<{
					/** Enter the custom field ID. */
					cfid?: string;
					/** Enter the offset value to adjust the current date. */
					offset?: number;
					/** Enter the unit. Accepted values: <code>days</code>, <code>hours</code>. */
					unit?: 'days' | 'hours';
					/** Specify how the offset is applied. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the logical pattern to combine criteria. */
			pattern?: string;
		};
		/** Enter the specific phase IDs to fetch. */
		phase_ids?: string;
	};
	'phases.movePhase': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the milestone. You can obtain it from the [Get Milestones API](phases#phases-get_phases) (the "id" field in the response). */
		milestone_id: string;
		/** Enter the ID of the project to which the phase should move You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		to_project?: string;
	};
	'phases.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the phase within the specified project. You can obtain it from the [Get Project Phases API](phases#phases-get_project_phases) (the "id" field in the response). */
		phase_id: string;
		/** Enter the name of the phase. */
		name?: string;
		/** Specify the flag type of the phase. Accepted values: <b>Internal</b> or <b>External</b>. */
		flag?: 'internal' | 'external';
		/** Specify the owner of the phase. */
		owner?: {
			/** Enter the ID of the user. */
			zpuid: string;
		};
		/** Specify the status of the phase. */
		status?: {
			/** Enter the ID of the status. */
			id: string;
		};
		/** Enter the start date of the phase, in ISO 8601 format (YYYY-MM-DD). */
		start_date?: string;
		/** Enter the end date of the phase, in ISO 8601 format (YYYY-MM-DD). */
		end_date?: string;
		/** Enter the date on which the phase was completed, in ISO 8601 format (YYYY-MM-DD). Accepted only when the phase is in closed status type. */
		completed_date?: string;
		/** Specify the IDs of the tags to be associated with the phase. */
		tags?: Array<{
			/** Enter the ID of the tag. */
			id: string;
		}>;
		/** Enter the hex color code to be used for the phase's Gantt bar. */
		color?: string;
		/** Specify the position at which the phase is to be placed. */
		position?: {
			/** Enter the ID of the phase before which the phase will be placed. */
			before_id?: string;
			/** Enter the ID of the phase after which the phase will be placed. */
			after_id?: string;
			/** Specify the exact position of the phase. */
			exact_position?: number;
			/** Specify the location. Accepted values: <code>first</code>, <code>last</code>. */
			known_position?: 'first' | 'last';
		};
		/** Specify the template settings of the phase. Applicable only when the project is of type <b>template</b>. */
		template_settings?: {
			/** Enter the number of days after which the phase should start. */
			start_after?: number;
			/** Enter the frequency for the start after date. Accepted values: <code>days</code>, <code>weeks</code>, or <code>months</code>. */
			frequency_unit?: 'days' | 'weeks' | 'months';
			/** Enter the duration of the phase. */
			duration?: number;
		};
		/** Enter the budget details of the phase. Applicable only when budget is enabled at both the portal and project level. */
		budget_info?: {
			/** Enter the cost budget of the phase. */
			cost_budget?: {
				/** Enter the cost budget amount. */
				amount?: number;
			};
			/** Enter the cost budget threshold for the budget. */
			cost_budget_threshold?: {
				/** Enter the cost budget threshold amount. */
				amount?: number;
			};
			/** Enter the revenue budget of the phase. */
			revenue_budget?: {
				/** Enter the revenue budget amount. */
				amount?: number;
			};
			/** Enter the hourly budget of the phase. */
			hourly_budget?: string;
			/** Enter the hourly budget threshold for the phase. */
			hourly_budget_threshold?: string;
		};
	};
	'pins.createTimeLogPin': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
		/** Enter the item to pin: its ID and its type. For a general time log, the ID is the project ID and gen_log_title is required. */
		module?: {
			/** Enter the ID of the task, the issue, or the project for a general time log. */
			id?: string;
			/** Enter the item type. Accepted values: task, issue or general. */
			type?: 'task' | 'issue' | 'general';
			/** Enter the title of the general time log. Required when type is general. */
			gen_log_title?: string;
		};
		/** Specify whether time log is billable. Accepted values: true or false. */
		is_billing?: boolean;
		/** Enter the ZPUID of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		zpuid?: string;
		/** Enter the sequence for the pinned time logs. */
		sequence?: number;
	};
	'pins.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a pin. Obtained from the [Get Pins API](time_logs/pins#time_logs-pins-get_pinned_time_logs_portal) - the "id" field in the response corresponds to pin_id. */
		pin_id: string;
	};
	'pins.getPinnedTimeLogsPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the pin ID. */
		pinId?: string;
	};
	'pins.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		userId?: string;
	};
	'pins.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a pin. Obtained from the [Get Pins API](time_logs/pins#time_logs-pins-get_pinned_time_logs_portal) - the "id" field in the response corresponds to pin_id. */
		pin_id: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
		/** Enter the item to pin: its ID and its type. For a general time log, the ID is the project ID and gen_log_title is required. */
		module?: {
			/** Enter the ID of the task, the issue, or the project for a general time log. */
			id?: string;
			/** Enter the item type. Accepted values: task, issue or general. */
			type?: 'task' | 'issue' | 'general';
			/** Enter the title of the general time log. Required when type is general. */
			gen_log_title?: string;
		};
		/** Specify whether time log is billable. Accepted values: true or false. */
		is_billing?: boolean;
		/** Enter the ZPUID of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		zpuid?: string;
		/** Enter the sequence for the pinned time logs. */
		sequence?: number;
	};
	'portals.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'portals.list': {
		/** Specify the status of the portals to return. Accepted values: <code>active</code> or <code>inactive</code>. Omit to return portals of every status. */
		status?: 'active' | 'inactive';
		/** Specify the environment of the portals to return. Accepted values: <code>sandbox</code> or <code>production</code>. Omit to return portals from every environment. */
		environment?: 'sandbox' | 'production';
	};
	'profiles.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the profile name. */
		name: string;
		/** Enter the profile type. </br>Accepted values: Normal or Client. */
		type?: '0' | '3' | 'normal' | 'client';
		/** Specify whether the profile should be marked as default.</br> Accepted values: true or false. */
		is_primary?: boolean;
		/** Enter the ID of an existing profile to clone from, if applicable. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
		clone_from?: string;
	};
	'profiles.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Enter the ID of the alternate profile.</br>If provided, users with the profile being deleted will be migrated to this alternate profile.</br>If left blank, users will be migrated to the default profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the… */
		alternate_profile?: number;
	};
	'profiles.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
	};
	'profiles.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the sort order. </br>Accepted values: ASC(field_name) or DESC(field_name). </br>Available fields: name, type, created_by, created_time, last_updated_by, last_updated_time, default_profile, system_defined. */
		sort_by?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria to narrow down the profile results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the condition for the criteria (for example: is, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern to combine filter conditions (for example: 1 AND 2). */
			pattern?: string;
		};
		/** Enter the profile IDs. */
		ids?: string;
	};
	'profiles.setDefaultProfile': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
	};
	'profiles.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a profile. Obtained from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) - the "id" field in the response corresponds to profile_id. */
		profile_id: string;
		/** Enter the updated profile name. */
		name: string;
		/** Specify whether the profile should be marked as default. Accepted values: true or false. */
		is_primary?: boolean;
	};
	'projectComments.addComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the comment. */
		content: string;
		/** Specify the attachment Id's. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'projectComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the comment within the specified project. You can obtain it from the [Get Comments API](projects/project_comments#projects-project_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'projectComments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the comment within the specified project. You can obtain it from the [Get Comments API](projects/project_comments#projects-project_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'projectComments.getComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
		/** Sorts by ascending<code>ASC</code> or descending<code>DESC</code> based on <b>created_time</b> or <b>last_updated_time</b> */
		sort_by?: string;
	};
	'projectComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the comment within the specified project. You can obtain it from the [Get Comments API](projects/project_comments#projects-project_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the comment */
		content: string;
		/** Specify the attachment Id's. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
		/** Specify the ID of the deleted attachment. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		delete_attachment_ids?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'projectContacts.associateExistingContacts': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the contact IDs. You can obtain it from the [Get Project Contacts API](contacts/project_contacts#contacts-project_contacts-get_customer_contacts_by_project) (the "id" field in the response). */
		contactIds?: Array<string>;
	};
	'projectContacts.deleteMultipleContacts': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the contact IDs. You can obtain it from the [Get Project Contacts API](contacts/project_contacts#contacts-project_contacts-get_customer_contacts_by_project) (the "id" field in the response). */
		contactIds?: Array<string>;
	};
	'projectContacts.disassociateContact': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a contact. Obtained from the [Get Contacts API](contacts#contacts-create_new_contacts) - the "id" field in the response corresponds to contact_id. */
		contact_id: string;
	};
	'projectContacts.getCustomerContactsByProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the search term. */
		search_string?: string;
	};
	'projectCustomView.getCustomViewList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Specify the project type. Accepted values : <code>0</code>,<code>1</code>,<code>2</code> */
		project_type?: '0' | '1' | '2';
	};
	'projectCustomView.projectsCustomViewDetailsAssociatedFields': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom View List API](projects/project_custom_view#projects-project_custom_view-get_custom_view_list) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
		/** Specify whether to show all fields. Accepted values: true or false. */
		is_showfields?: boolean;
		/** Specify the project type. Accepted values : <code>active</code>,<code>archive</code>,<code>template</code> */
		project_type: 'active' | 'archive' | 'template';
	};
	'projectCustomView.updateProjectsDefaultView': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom View List API](projects/project_custom_view#projects-project_custom_view-get_custom_view_list) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
		/** Pass the value as true or false. */
		is_anchored?: boolean;
	};
	'projectCustomView.updateProjectsFavoriteView': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom View List API](projects/project_custom_view#projects-project_custom_view-get_custom_view_list) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
		/** Pass the value as true or false. */
		is_favourite?: boolean;
	};
	'projectCustomers.addCustomersByProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the customer name. */
		name?: string;
		/** Enter the web address. */
		webaddress?: string;
		/** Enter address line 1. */
		address_first?: string;
		/** Enter address line 2. */
		address_second?: string;
		/** Enter the city. */
		city?: string;
		/** Enter the state. */
		state?: string;
		/** Enter the country. */
		country?: string;
		/** Enter the ZIP code. */
		zipcode?: string;
		/** Enter the customer type. </br>Accepted values: 1 (Business), 2 (Individual). */
		customer_type?: '1' | '2';
	};
	'projectCustomers.associateCustomersToProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the Customer IDs You can obtain it from the [Get Project Customers API](clients_and_customers/project_customers#clients_and_customers-project_customers-get_project_customers_all) (the "id" field in the response). */
		id: string;
		/** Specify whether the customer is a primary customer.</br> <b>Accepted values</b> : True or False. */
		is_primary_client?: boolean;
	};
	'projectCustomers.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Specify whether to notify the user.</br><b>Accepted values</b> : True or False */
		notify?: boolean;
	};
	'projectCustomers.deleteV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a client. Obtained from the [Get Clients API](clients_and_customers#clients_and_customers-get_customers) - the "id" field in the response corresponds to client_id. */
		client_id: string;
		/** Specify whether to notify the user.</br><b>Accepted values</b> : True or False */
		notify?: boolean;
	};
	'projectCustomers.getCrmAccountsOfAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'projectCustomers.getCrmContactsOfAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'projectCustomers.getCrmDealsAssociatedWithAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'projectCustomers.getProjectCustomersAll': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the sort criteria. </br> Accepted values: <code>ASC(field_name)</code> or <code>DESC(field_name)</code>. </br> Available fields: name, address_first, address_second, city, state, country, zip_code, added_to_project_time, updated_in_project_time. */
		sort_by?: string;
	};
	'projectCustomers.getProjectUsersByCustomer': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the view type.</br>Accepted values : 0 (Inactive), 1 (Active). */
		view_type?: '0' | '1';
		/** Enter the sort criteria.</br>E.g. last_accessed_time:desc */
		sort?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'projectCustomers.updatePrimaryCustomer': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a primary client. You can obtain it from the [Get Customers API](clients_and_customers#clients_and_customers-get_customers_all) (the "id" field in the response). */
		primary_client_id: string;
	};
	'projectExport.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a project export. Obtained from the [Get Project Exports Details API](projects/project_export#projects-project_export-get_project_exports_details) - the "id" field in the response corresponds to export_id. */
		export_id: string;
	};
	'projectExport.exportOrScheduleProjectExport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the export ID */
		export_id?: string;
		/** Enter the export file format. Accepted values: <code>csv</code>,<code>xlsx</code> */
		file_format?: 'csv' | 'xlsx';
		/** Specify the fields to include in the export */
		selected_fields?: Array<string>;
		/** Specify whether to include export details. Accepted values : <code>true</code>,<code>false</code> */
		is_file_info_needed?: 'true' | 'false';
		/** Enter the filter criteria for the export. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the custom field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
				/** Enter the relative column values for the filter. */
				relative_columns?: Array<{
					/** Enter the custom field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
					cfid?: string;
					/** Enter the field name. */
					field_name?: string;
					/** Specify the time (hours/days) that has to be added or subtracted from the current date. */
					offset?: number;
					/** Enter the unit value. Accepted values: days or hours. */
					unit?: 'days' | 'hours';
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
					/** Specify whether the relative field is today. Accepted values: true or false. */
					is_this_today?: boolean;
				}>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the schedule details for the export */
		schedule_info?: {
			/** Enter the schedule name. */
			name?: string;
			/** Enter the schedule date and time. (ISO format). */
			schedule_datetime?: string;
			/** Enter the repetition type of the schedule Accepted values: 1 for Once, 2 for Hourly, 3 for Daily, 4 for Weekly, 5 for Monthly and 6 for Minute-based. */
			repetative_type?: number;
			/** Enter the time span for the specified repeat type. */
			time_span?: number;
			/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
			days_of_week?: Array<string>;
			/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1-4 for First to Fourth Week of Month, 5 for Last Week of Month. */
			repeat_on_type?: number;
			/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1-31, for Day of Week: 1-7. */
			repeat_on_value?: string;
			/** Enter the end type. Accepted values: 0 for None, 1 for Date, 2 for Count. */
			ends_after_type?: number;
			/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
			ends_after_value?: string;
			/** Enter the skip type for scheduling on holidays. Accepted values: 1 for Skip, 2 for Execute, 3 for Prepone, 4 for Postpone. */
			skip_type?: number;
			/** Enter user details to be notified. */
			mail_to_user?: {
				/** Enter the ZPUIDs of the users. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: Array<string>;
			};
		};
		/** Enter the access code */
		access_code?: string;
		/** Enter the grouping criteria. Accepted values : <code>users</code>,<code>date</code>,<code>client</code>,<code>project</code> */
		group_by?: 'users' | 'date' | 'client' | 'project';
		/** Specify whether the scheduled export is active or inactive */
		scheduler_status?: boolean;
		/** Enter the project type. Accepted values : <code>active</code>,<code>archived</code>,<code>both</code> */
		project_type?: 'active' | 'archived' | 'both';
		/** Enter the custom view details */
		view?: {
			/** Enter the custom view ID. */
			id: string;
			/** Enter the custom view name. */
			name?: string;
		};
		/** Specify mandatory fields to include in the export. */
		required_fields?: Array<{
			/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
			id?: string;
			/** Enter the field API name. */
			api_name?: string;
		}>;
		/** Specify whether export extension is enabled. */
		is_extension_enabled?: boolean;
		/** Enter the extension configuration details */
		extensions?: {
			/** Identifier of the extension app. */
			app_id: string;
			custom_data?: string;
			display_data?: string;
		};
	};
	'projectExport.getProjectExportForm': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the custom view ID. */
		view_id?: string;
		/** Enter the export ID. */
		export_id?: string;
		/** Specify the form opening action. Accepted values: <code>add</code>,<code>edit</code>,<code>clone</code> */
		mode?: 'add' | 'edit' | 'clone';
	};
	'projectExport.getProjectExportsDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the export type. Accepted values: <code>portal</code>,<code>all</code> */
		view?: 'portal' | 'all';
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the custom field ID. */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
				/** Enter the relative column values for the filter. */
				relative_columns?: Array<{
					/** Enter the custom field ID. */
					cfid?: string;
					/** Enter the field name. */
					field_name?: string;
					/** Specify the time (hours/days) that has to be added or subtracted from the current date. */
					offset?: number;
					/** Enter the unit value. Accepted values: days or hours. */
					unit?: 'days' | 'hours';
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
					/** Specify whether the relative field is today. Accepted values: true or false. */
					is_this_today?: boolean;
				}>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Specify whether to retrieve details of the completed exports Accepted values - <code>true</code>,<code>false</code> */
		is_completed: 'true' | 'false';
	};
	'projectExport.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a project export. Obtained from the [Get Project Exports Details API](projects/project_export#projects-project_export-get_project_exports_details) - the "id" field in the response corresponds to export_id. */
		export_id: string;
		/** Enter the export file format. Accepted values: <code>csv</code>,<code>xlsx</code> */
		file_format: 'csv' | 'xlsx';
		/** Specify the fields to include in the export */
		selected_fields?: Array<string>;
		/** Specify whether to include export details. Accepted values: true or false. */
		is_file_info_needed?: boolean;
		/** Enter the filter criteria for the export */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the custom field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
				cfid?: string;
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
				/** Enter the relative column values for the filter. */
				relative_columns?: Array<{
					/** Enter the custom field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
					cfid?: string;
					/** Enter the field name. */
					field_name?: string;
					/** Specify the time (hours/days) that has to be added or subtracted from the current date. */
					offset?: number;
					/** Enter the unit value. Accepted values: days or hours. */
					unit?: 'days' | 'hours';
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
					/** Specify whether the relative field is today. Accepted values: true or false. */
					is_this_today?: boolean;
				}>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the schedule details for the export */
		schedule_info?: {
			/** Enter the schedule name. */
			name?: string;
			/** Enter the schedule date and time. (ISO format). */
			schedule_datetime?: string;
			/** Enter the repetition type of the schedule Accepted values: 1 for Once, 2 for Hourly, 3 for Daily, 4 for Weekly, 5 for Monthly and 6 for Minute-based. */
			repetative_type?: number;
			/** Enter the time span for the specified repeat type. */
			time_span?: number;
			/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
			days_of_week?: Array<string>;
			/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1-4 for First to Fourth Week of Month, 5 for Last Week of Month. */
			repeat_on_type?: number;
			/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1-31, for Day of Week: 1-7. */
			repeat_on_value?: string;
			/** Enter the end type. Accepted values: 0 for None, 1 for Date, 2 for Count. */
			ends_after_type?: number;
			/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
			ends_after_value?: string;
			/** Enter the skip type for scheduling on holidays. Accepted values: 1 for Skip, 2 for Execute, 3 for Prepone, 4 for Postpone. */
			skip_type?: number;
			/** Enter user details to be notified. */
			mail_to_user?: {
				/** Enter the ZPUIDs of the users. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: Array<string>;
			};
		};
		/** Enter the access cod */
		access_code?: string;
		/** Enter the grouping criteria. Accepted values : <code>users</code>,<code>date</code>,<code>client</code>,<code>project</code> */
		group_by?: 'users' | 'date' | 'client' | 'project';
		/** Specify whether the scheduled export is active or inactive */
		scheduler_status?: boolean;
		/** Enter the project type. Accepted values : <code>active</code>,<code>archived</code>,<code>both</code> */
		project_type?: 'active' | 'archived' | 'both';
		/** Enter the custom view details */
		view?: {
			/** Enter the custom view ID. */
			id: string;
			/** Enter the custom view name. */
			name?: string;
		};
		/** Specify mandatory fields to include in the export. */
		required_fields?: Array<{
			/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
			id?: string;
			/** Enter the field API name. */
			api_name?: string;
		}>;
		/** Specify whether export extension is enabled. */
		is_extension_enabled?: boolean;
		/** Enter the extension configuration details. */
		extensions?: {
			/** Identifier of the extension app. */
			app_id: string;
			custom_data?: string;
			display_data?: string;
		};
	};
	'projectGroup.createProjectGroup': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project group name. */
		name?: string;
		/** Enter the project group type. </br>Accepted values: public or private. */
		type?: 'public' | 'private';
		/** Enter a prefix of the project group. */
		prefix?: string;
	};
	'projectGroup.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a project group. Obtained from the [Get User's Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) - the "id" field in the response corresponds to project-group_id. */
		project_group_id: string;
	};
	'projectGroup.getUsersProjectGroups': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'projectGroup.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'projectGroup.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a project group. Obtained from the [Get User's Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) - the "id" field in the response corresponds to project-group_id. */
		project_group_id: string;
		/** Enter the project group name. */
		name?: string;
		/** Enter the project group type. </br>Accepted values: public or private. */
		type?: 'public' | 'private';
		/** Enter a prefix of the project group. */
		prefix?: string;
	};
	'projectTags.associateTagsToEntity': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the tag ID. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
		tag_id: string;
		/** Enter the module ID. */
		entity_id: string;
		/** Enter the module type.</br>Accepted values: 2(Project), 3(Milestone), 4(Tasklist), 5(Task), 6(Issues), 7(Forum), 8(Status). */
		entityType: number;
	};
	'projectTags.disassociateTagsFromEntity': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the tag ID. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
		tag_id: string;
		/** Enter the module ID. */
		entity_id: string;
		/** Enter the module type. </br>Accepted values: 2(Project), 3(Milestone), 4(Tasklist), 5(Task), 6(Issues), 7(Forum), 8(Status). */
		entityType: number;
	};
	'projectTags.getProjectTags': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
	};
	'projectTeams.addTeamInAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the team IDs to add. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
		team_ids: Array<string>;
		/** Specify whether to notify the users.</br> <b>Accepted values</b>: <code>true</code>,<code>false</code> */
		notify?: 'true' | 'false';
	};
	'projectTeams.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a dissociate team. You can obtain it from the [Get Teams API](teams#teams-get_team_details) (the "id" field in the response). */
		dissociate_team_id: string;
	};
	'projectTeams.getProjectsTeams': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the team ID. */
		id?: string;
		/** Enter a search term to filter teams by name. */
		search_term?: string;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the time to retrieve teams added to the project at or after this time. */
		last_modified_time?: string;
		/** Enter the sort order.</br> <b>Accepted values</b>: <code>ASC(field_name)</code> or <code>DESC(field_name)</code> */
		sort_by?: string;
	};
	'projectUsers.addClientUserToProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the client user details. */
		userdetails?: Array<{
			/** Enter the email address of the client user. */
			email_id?: string;
			/** Enter the ID of the profile to assign to the client user. */
			profile_id?: string;
			/** Enter the ID of the role to assign to the client user. */
			role_id?: string;
			/** Enter the invoice rate of the user. E.g. $30 per hour. */
			rate?: string;
			/** Enter the cost per hour of the user. E.g. $20 per hour. */
			cost_rate_per_hour?: string;
			/** Enter the revenue budget of the project. E.g. $10,000. */
			revenue_budget?: string;
			/** Enter the project cost. E.g. $8,000 */
			cost_budget?: string;
			/** Enter the project budget threshold E.g. $10,000. */
			budget_threshold?: string;
			hourly_budget?: string;
			hourly_budget_threshold?: string;
		}>;
		/** Specify Whether to notify users.</br>Accepted values: True or False */
		notify?: boolean;
	};
	'projectUsers.addUserToProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the details of the users to add to the project. */
		userdetails?: Array<{
			/** Enter the email ID. */
			email_id?: string;
			/** Enter the ID of the profile to assign to the user. */
			profile_id?: string;
			/** Enter the ID of the role to assign to the user. */
			role_id?: string;
			/** Enter the invoice rate of the user. E.g. $30 per hour. */
			rate?: string;
			/** Enter the cost per hour of the user. E.g. $20 per hour. */
			cost_rate_per_hour?: string;
			/** Enter the revenue budget of the project. E.g. $10,000. */
			revenue_budget?: string;
			/** Enter the project cost. E.g. $8,000 */
			cost_budget?: string;
			/** Enter the project budget threshold E.g. $10,000. */
			budget_threshold?: string;
			hourly_budget?: string;
			hourly_budget_threshold?: string;
		}>;
		/** Specify Whether to notify users.</br>Accepted values: True or False */
		notify?: boolean;
	};
	'projectUsers.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Specify whether to notify the user.</br> <b>Accepted values</b>: <code>true</code>,<code>false</code> */
		notify: 'true' | 'false';
	};
	'projectUsers.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
	};
	'projectUsers.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the user type.</br>Accepted values are <code>portal_user</code>,<code>client_user</code>,<code>client_contact</code> */
		type?: 'portal_user' | 'client_user' | 'client_contact';
		/** Enter the view type.</br>Accepted values are… */
		view_type?:
			| 'active'
			| 'inactive'
			| 'active_read_only'
			| 'inactive_read_only'
			| 'subordinates_active'
			| 'direct_reporters_active'
			| 'activate_user_request'
			| 'sandboxdevelopers'
			| 'inactive_lite_user'
			| 'active_lite_user'
			| 'project_viewers_active';
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name). Available fields: first_name, last_name, portal_profile, role, project_rate, project_cost_rate, business_hours, added_to_project_time, updated_in_project_time, last_accessed_on. */
		sort_by?: string;
	};
	'projectUsers.updateUserDetailsInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Enter the invoice rate, e.g., $30 per hour. */
		invoice?: string;
		/** Enter the cost per hour, e.g., $15 per hour. */
		costrate?: string;
		/** Enter the profile ID of the user. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
		profile_id?: number;
	};
	'projects.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project name. */
		name: string;
		/** Enter the project description. */
		description?: string;
		/** Enter the project type. Accepted values : <code>active</code>,<code>template</code> */
		project_type?: 'active' | 'template';
		/** Enter the project owner. */
		owner?: {
			/** Enter the user IDs. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid: string;
		};
		/** Specify whether the project is public. Accepted values : true or false */
		is_public_project?: boolean;
		/** Enter the start date of the project (YYYY-MM-DD). */
		start_date?: string;
		/** Enter the end date of the project (YYYY-MM-DD). */
		end_date?: string;
		/** Enter the status of the project. */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
		};
		/** Enter the project layout details. */
		layout?: {
			/** Identifier of the layout. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the source from which the project is added. Accepted values : <code>web</code>,<code>api</code> */
		added_via?: 'web' | 'api';
		/** Specify whether the project is roll-up project. Accepted values : true or false */
		is_rollup_project?: boolean;
		/** Enter the project budget details. */
		budget_info?: {
			/** Enter the billing method. Accepted values : <code>project_hours</code>,<code>staff_hours</code>,<code>fixed_cost</code>,<code>issue_hours</code>,<code>task_or_issue_hours</code> */
			billing_method?:
				| 'project_hours'
				| 'staff_hours'
				| 'fixed_cost'
				| 'issue_hours'
				| 'task_or_issue_hours';
			/** Enter the budget type. Accepted values : <code>none</code>,<code>based_on_project</code>,<code>based_on_milestone</code>,<code>based_on_task</code>,<code>based_on_user</code> */
			budget_type?:
				| 'none'
				| 'based_on_project'
				| 'based_on_milestone'
				| 'based_on_task'
				| 'based_on_user';
			/** Enter the tracking method. Accepted values : <code>project_hours</code>,<code>staff_hours</code>,<code>issue_hours</code>,<code>task_or_issue_hours</code> */
			tracking_method?:
				| 'project_hours'
				| 'staff_hours'
				| 'issue_hours'
				| 'task_or_issue_hours';
			/** Enter the currency type. */
			currency?: string;
			/** Enter the budget details for the project. */
			cost_budget?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the hourly budget details. */
			hourly_budget?: string;
			/** Enter the rate per hour. */
			rate_per_hour?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the budget threshold details. */
			cost_budget_threshold?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the hourly budget threshold details. */
			hourly_budget_threshold?: string;
			/** Enter the fixed cost. */
			fixed_cost?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the cost per hour details of the project. */
			cost_per_hour?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the revenue budget. */
			revenue_budget?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the budget threshold details. */
			budget_threshold?: {
				/** Enter the amount. */
				amount?: number;
			};
		};
		/** Enter the project group details. */
		project_group?: {
			/** Identifier of the project group. You can obtain it from the [Get Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the sub-module settings, to declare sub-module related configurations. */
		sub_module_settings?: {
			/** Specify the sub-module layouts. */
			sub_module_layouts_configuration?: Record<string, ZohoProjectsJsonValue>;
		};
		/** Enter the tags for the project. */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
			id?: string;
		}>;
		/** Enter the template ID or existing project ID that this new project should be copied from. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		copy_from?: number;
		/** Enter the business hours ID. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
		business_hours_id?: string;
		/** Enter the value for a project custom field. Replace `<field_name>` with the custom field's API name in snake_case, as listed in the [Custom Fields Guide](/guides/custom-fields). Note: The type is shown as `String` by default since most basic custom fields accept string values. The actual… */
		'<field_name>'?: string;
	};
	'projects.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'projects.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'projects.getProjectAssociatedModules': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'projects.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria to retrieve specific projects. The filter is a JSON object containing a list of conditions (criteria) and a logical pattern that defines how those conditions are combined. */
		filter?: {
			/** A list of filter conditions. Each condition specifies a field, a condition type, and a value to match. Multiple conditions can be combined using the pattern field. Each condition is referenced by its position (starting from 1) in the pattern. */
			criteria?: Array<{
				/** The unique ID of the field to filter on. Use the field ID returned by the module meta API. Either cfid or field_name can be used to identify the field. For example: 4000000000542 for Project Name. */
				cfid?: number;
				/** Enter the field name. */
				field_name?: string;
				/** The filter condition to apply on the field. Supported conditions vary by field type. Text fields: contains, not_contains, starts_with, ends_with, is, is_not, is_empty, is_not_empty. Date fields: is, is_not, between, not_between, less_than, greater_than, today, yesterday, tomorrow, this_week,… */
				criteria_condition?: string;
				/** The values to match against for the given condition. Pass as a JSON array. For single-value conditions like contains or is, pass one element (e.g., ["website"]). For range conditions like between, pass two elements (e.g., ["2024-01-01", "2024-12-31"]). For conditions like today, is_empty, or… */
				value?: Array<string>;
				/** Used for dynamic date comparisons instead of fixed values. Compares the filtered date field against another date field or today with an offset. For example, to filter projects where start_date is before today - 2 days, use cfid: 0, prior: before, unit: days, offset: 2. When relative_columns is… */
				relative_columns?: Array<{
					/** The unique ID of the reference field to compare against. Use 0 to refer to the current date (today). Either cfid or field_name can be used. */
					cfid?: number;
					/** The API name of the reference field to compare against. Use 0 to refer to the current date (today). Either field_name or cfid can be used. */
					field_name?: string;
					/** The numeric offset to add or subtract from the reference field or today. For example, 2 with unit as days means 2 days. */
					offset?: number;
					/** The time unit for the offset. Accepted values: days or hours. */
					unit?: string;
					/** The direction of the offset relative to the reference field. before / subtract subtracts the offset. after / add adds the offset. Accepted values: before, after, add, or subtract. */
					prior?: string;
				}>;
			}>;
			/** The logical expression that defines how the criteria conditions are combined. Use condition numbers (starting from 1) with AND / OR operators and parentheses for grouping. For example: 1 for a single condition, 1 AND 2 for both conditions, 1 OR 2 for either condition, (1 OR 2) AND 3 for grouped… */
			pattern?: string;
		};
		/** Specify the sort order for the results. Use the field API name wrapped in ASC() for ascending or DESC() for descending order. For example: ASC(start_date) to sort by start date ascending, DESC(created_time) to sort by creation time descending. */
		sort_by?: string;
		/** The ID of a saved custom view to apply. When provided, the saved view's filter criteria, columns, and sort order are applied. If a filter is also provided, the filter conditions are combined (AND) with the custom view's criteria. */
		view_id?: string;
	};
	'projects.restoreAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'projects.trashAProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
	};
	'projects.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the Project name. */
		name?: string;
		/** Enter the project description. */
		description?: string;
		/** Enter the project type. Accepted values : <code>active</code>,<code>template</code>,<code>archived</code> */
		project_type?: 'active' | 'template' | 'archived';
		/** Enter the project owner. */
		owner?: {
			/** Enter the user IDs. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			zpuid: string;
		};
		/** Specify whether the project is public. Accepted values : true or false */
		is_public_project?: boolean;
		/** Enter the start date of the project (YYYY-MM-DD). */
		start_date?: string;
		/** Enter the end date of the project (YYYY-MM-DD). */
		end_date?: string;
		/** Enter the completed time of the project */
		completed_time?: string;
		/** Enter the status of the project. */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
		};
		/** Enter the project layout details. */
		layout?: {
			/** Identifier of the layout. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the source from which the project is added. Accepted values : <code>web</code>,<code>api</code> */
		added_via?: 'web' | 'api';
		/** Specify whether the project is rollup project. Accepted values : true or false */
		is_rollup_project?: boolean;
		/** Enter the project budget details. */
		budget_info?: {
			/** Enter the billing method. Accepted values : <code>project_hours</code>,<code>staff_hours</code>,<code>fixed_cost</code>,<code>issue_hours</code>,<code>task_or_issue_hours</code> */
			billing_method?:
				| 'project_hours'
				| 'staff_hours'
				| 'fixed_cost'
				| 'issue_hours'
				| 'task_or_issue_hours';
			/** Enter the budget type. Accepted values : <code>none</code>,<code>based_on_project</code>,<code>based_on_milestone</code>,<code>based_on_task</code>,<code>based_on_user</code> */
			budget_type?:
				| 'none'
				| 'based_on_project'
				| 'based_on_milestone'
				| 'based_on_task'
				| 'based_on_user';
			/** Enter the tracking method. Accepted values : <code>project_hours</code>,<code>staff_hours</code>,<code>issue_hours</code>,<code>task_or_issue_hours</code> */
			tracking_method?:
				| 'project_hours'
				| 'staff_hours'
				| 'issue_hours'
				| 'task_or_issue_hours';
			/** Enter the currency type. */
			currency?: string;
			/** Enter the budget details for the project. */
			cost_budget?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the hourly budget details. */
			hourly_budget?: string;
			/** Enter the rate per hour. */
			rate_per_hour?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the budget threshold details. */
			cost_budget_threshold?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the hourly budget threshold details. */
			hourly_budget_threshold?: string;
			/** Enter the fixed cost. */
			fixed_cost?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the cost per hour details of the project. */
			cost_per_hour?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the revenue budget. */
			revenue_budget?: {
				/** Enter the amount. */
				amount?: number;
			};
		};
		/** Enter the project group details */
		project_group?: {
			/** Identifier of the project group. You can obtain it from the [Get Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the tags for the project. */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
		/** Enter the color of the project. */
		color?: string;
		/** Enter the business hours ID. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
		business_hours_id?: string;
		/** Enter the value for a project custom field. Replace `<field_name>` with the custom field's API name in snake_case, as listed in the [Custom Fields Guide](/guides/custom-fields). Note: The type is shown as `String` by default since most basic custom fields accept string values. The actual… */
		'<field_name>'?: string;
	};
	'recordAttachments.getAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
	};
	'recordAttachments.getAttachmentsCount': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordAudit.exportRecordStatusTimeline': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordAudit.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Identifier of an edit. Obtained from the [Get All Edits of a Record API](custom_module_records/record_audit#custom_module_records-record_audit-get_all_edits_of_a_record) - the "id" field in the response corresponds to edit_id. */
		edit_id: string;
	};
	'recordAudit.getRecordEditCount': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordAudit.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'recordAudit.recordStatusTimeline': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordComments.addAComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the comment. */
		content: string;
		/** Enter the attachment details. */
		attachments?: Array<{
			/** Specify the follower details to add. */
			add?: Array<{
				/** Enter the attachment ID. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
				attachment_id?: string;
			}>;
			/** Specify the follower to remove. */
			remove?: Array<{
				/** Enter the attachment ID. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
				attachment_id?: string;
			}>;
			/** Enter the attachment ID. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
			attachment_id?: string;
		}>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'recordComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Unique, immutable identifier of the comment within the specified record. You can obtain it from the [Get All Comments API](custom_module_records/record_comments#custom_module_records-record_comments-get_all_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'recordComments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Unique, immutable identifier of the comment within the specified record. You can obtain it from the [Get All Comments API](custom_module_records/record_comments#custom_module_records-record_comments-get_all_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'recordComments.getCommentsCount': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordComments.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Specify the sort criteria. Accepted values: ASC(field_name) or DESC(field_name) */
		sort_by?: string;
	};
	'recordComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Unique, immutable identifier of the comment within the specified record. You can obtain it from the [Get All Comments API](custom_module_records/record_comments#custom_module_records-record_comments-get_all_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the comment. */
		content: string;
		/** Enter the attachment details. */
		attachments?: Array<{
			/** Specify the follower details to add. */
			add?: Array<{
				/** Enter the attachment ID. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
				attachment_id?: string;
			}>;
			/** Specify the follower to remove. */
			remove?: Array<{
				/** Enter the attachment ID. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
				attachment_id?: string;
			}>;
			/** Enter the attachment ID. You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
			attachment_id?: string;
		}>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'recordCustomView.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the custom view. You can obtain it from the [Get Custom View API](custom_module_records/record_custom_view#custom_module_records-record_custom_view-get_custom_view_detail). */
		view_id: string;
		/** Enter the module API name or ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module: string;
		/** Enter the project ID. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
	};
	'recordExport.createPortalExport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the export ID. Pass it to reuse the configuration of an existing export instead of defining one from scratch. */
		export_id?: string;
		/** Enter the export file format. Accepted values: csv, xlsx, or pdf */
		file_format?: 'csv' | 'xlsx' | 'pdf';
		/** Specify the fields to include in the export. Pass the API name of each field. */
		selected_fields?: Array<string>;
		/** Specify whether to export all project items in a single sheet. Accepted values : true or false */
		all_project_items_in_single_sheet?: boolean;
		/** Enter the filter criteria for the export. */
		filter?: {
			/** Enter the pattern. It combines the criteria entries by their 1-based position. */
			pattern: string;
			/** Enter the criteria. */
			criteria: Array<{
				/** Enter the module. Pass the API name of the module the field belongs to. */
				module?: string;
				/** Enter the field name (api name). */
				field_name?: string;
				/** Enter the condition. For the conditions available per field type, refer to the [Filter Guide](filter-guide). */
				condition?: string;
				/** Enter the value array. */
				value?: Array<string>;
				/** Enter the relative columns. Use these to filter a date field against the current date instead of a fixed value. */
				relative_columns?: Array<{
					/** Enter the module. Pass the API name of the module the field belongs to. */
					module?: string;
					/** Enter the field name (api name). */
					field_name?: string;
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
					/** Enter the unit. Accepted values: days or hours. */
					unit?: 'days' | 'hours';
					/** Enter the offset value. Accepted values : 0 to 100000 */
					offset?: number;
					/** Specify whether the relative field is today. Accepted values : true or false */
					is_this_today?: boolean;
				}>;
			}>;
		};
		/** Enter the schedule details for the export. Pass this to create a recurring export instead of a one-time one. */
		schedule_info?: {
			/** Enter the schedule name. */
			name?: string;
			/** Enter the schedule date and time. (ISO format). */
			schedule_datetime?: string;
			/** Enter the repetition type of the schedule Accepted values: 1 for Once, 2 for Hourly, 3 for Daily, 4 for Weekly, 5 for Monthly and 6 for Minute-based. */
			repetative_type?: number;
			/** Enter the time span for the specified repeat type. */
			time_span?: number;
			/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
			days_of_week?: Array<string>;
			/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1-4 for First to Fourth Week of Month, 5 for Last Week of Month. */
			repeat_on_type?: number;
			/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1-31, for Day of Week: 1-7. */
			repeat_on_value?: string;
			/** Enter the end type. Accepted values: 0 for None, 1 for Date, 2 for Count. */
			ends_after_type?: number;
			/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
			ends_after_value?: string;
			/** Enter the skip type for scheduling on holidays. Accepted values: 1 for Skip, 2 for Execute, 3 for Prepone, 4 for Postpone. */
			skip_type?: number;
			/** Enter user details to be notified. */
			mail_to_user?: {
				/** Enter the ZPUIDs of the users. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: Array<string>;
			};
		};
		/** Enter the access code. It protects the exported file and must be at least 6 characters. */
		access_code?: string;
		/** Specify whether the scheduled export is active or inactive. Accepted values : true or false */
		scheduler_status?: boolean;
		/** Enter the project type. Accepted values : active, archived, or both */
		project_type?: 'active' | 'archived' | 'both';
		/** Enter the custom view details. */
		view?: {
			/** Identifier of the custom view. You can obtain it from the [Get Custom View API](custom_module_records/record_custom_view#custom_module_records-record_custom_view-get_custom_view_detail). */
			id: string;
			/** Enter the custom view name. */
			name?: string;
		};
		/** Enter the project ID to scope the export to a single project. Omit it to export across the portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Specify whether to include export details. Accepted values : true or false */
		is_file_info_needed?: boolean;
	};
	'recordExport.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of a record export. Obtained from the [Get Portal Exports API](custom_module_records/record_export#custom_module_records-record_export-get_portal_exports) - the "id" field in the response corresponds to export_id. */
		export_id: string;
		/** Enter the project ID to retrieve its export form metadata. */
		project_id?: number;
	};
	'recordExport.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of a record export. Obtained from the [Get Portal Exports API](custom_module_records/record_export#custom_module_records-record_export-get_portal_exports) - the "id" field in the response corresponds to export_id. */
		export_id: string;
		/** Enter the project ID to retrieve its export form metadata. */
		project_id?: number;
	};
	'recordExport.getPortalExports': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the project ID to retrieve its export form metadata. */
		project_id?: number;
		/** Enter the view type. Accepted values: portal or all */
		view?: 'portal' | 'all';
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the API name of the field. */
				api_name?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Specify whether to retrieve completed export details. Accepted values: true or false */
		is_completed: 'true' | 'false';
	};
	'recordExport.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of a record export. Obtained from the [Get Portal Exports API](custom_module_records/record_export#custom_module_records-record_export-get_portal_exports) - the "id" field in the response corresponds to export_id. */
		export_id: string;
		/** Enter the export file format. Accepted values: csv, xlsx, or pdf */
		file_format: 'csv' | 'xlsx' | 'pdf';
		/** Specify the fields to include in the export. Pass the API name of each field. */
		selected_fields?: Array<string>;
		/** Specify whether to export all project items in a single sheet. Accepted values : true or false */
		all_project_items_in_single_sheet?: boolean;
		/** Enter the filter criteria for the export. */
		filter?: {
			/** Enter the pattern. It combines the criteria entries by their 1-based position. */
			pattern: string;
			/** Enter the criteria. */
			criteria: Array<{
				/** Enter the module. Pass the API name of the module the field belongs to. */
				module?: string;
				/** Enter the field name (api name). */
				field_name?: string;
				/** Enter the condition. For the conditions available per field type, refer to the [Filter Guide](filter-guide). */
				condition?: string;
				/** Enter the value array. */
				value?: Array<string>;
				/** Enter the relative columns. Use these to filter a date field against the current date instead of a fixed value. */
				relative_columns?: Array<{
					/** Enter the module. Pass the API name of the module the field belongs to. */
					module?: string;
					/** Enter the field name (api name). */
					field_name?: string;
					/** Specify whether the criteria should be applied before or after the current date. Accepted values: before, after, add, or subtract. */
					prior?: 'before' | 'after' | 'add' | 'subtract';
					/** Enter the unit. Accepted values: days or hours. */
					unit?: 'days' | 'hours';
					/** Enter the offset value. Accepted values : 0 to 100000 */
					offset?: number;
					/** Specify whether the relative field is today. Accepted values : true or false */
					is_this_today?: boolean;
				}>;
			}>;
		};
		/** Enter the schedule details for the export. Pass this to create a recurring export instead of a one-time one. */
		schedule_info?: {
			/** Enter the schedule name. */
			name?: string;
			/** Enter the schedule date and time. (ISO format). */
			schedule_datetime?: string;
			/** Enter the repetition type of the schedule Accepted values: 1 for Once, 2 for Hourly, 3 for Daily, 4 for Weekly, 5 for Monthly and 6 for Minute-based. */
			repetative_type?: number;
			/** Enter the time span for the specified repeat type. */
			time_span?: number;
			/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
			days_of_week?: Array<string>;
			/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1-4 for First to Fourth Week of Month, 5 for Last Week of Month. */
			repeat_on_type?: number;
			/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1-31, for Day of Week: 1-7. */
			repeat_on_value?: string;
			/** Enter the end type. Accepted values: 0 for None, 1 for Date, 2 for Count. */
			ends_after_type?: number;
			/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
			ends_after_value?: string;
			/** Enter the skip type for scheduling on holidays. Accepted values: 1 for Skip, 2 for Execute, 3 for Prepone, 4 for Postpone. */
			skip_type?: number;
			/** Enter user details to be notified. */
			mail_to_user?: {
				/** Enter the ZPUIDs of the users. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: Array<string>;
			};
		};
		/** Enter the access code. It protects the exported file and must be at least 6 characters. */
		access_code?: string;
		/** Specify whether the scheduled export is active or inactive. Accepted values : true or false */
		scheduler_status?: boolean;
		/** Enter the project type. Accepted values : active, archived, or both */
		project_type?: 'active' | 'archived' | 'both';
		/** Enter the custom view details. */
		view?: {
			/** Identifier of the custom view. You can obtain it from the [Get Custom View API](custom_module_records/record_custom_view#custom_module_records-record_custom_view-get_custom_view_detail). */
			id: string;
			/** Enter the custom view name. */
			name?: string;
		};
		/** Enter the project ID to scope the export to a single project. Omit it to export across the portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Specify whether to include export details. Accepted values : true or false */
		is_file_info_needed?: boolean;
	};
	'recordExport.updatePortalExportStatus': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of a record export. Obtained from the [Get Portal Exports API](custom_module_records/record_export#custom_module_records-record_export-get_portal_exports) - the "id" field in the response corresponds to export_id. */
		export_id: string;
		/** Enter the status. Accepted values : on or off */
		status: 'on' | 'off';
		/** Enter the project ID to retrieve its export form metadata. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
	};
	'recordFollowers.addAFollower': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordFollowers.addOrRemoveFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Specify the follower details to add. */
		add?: Array<{
			/** Enter the ZPUID of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid?: string;
		}>;
		/** Specify the follower details to remove. */
		remove?: Array<{
			/** Enter the ZPUID of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid?: string;
		}>;
		/** Enter the ZPUID of the user to update. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		zpuid?: string;
	};
	'recordFollowers.checkFollower': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordFollowers.getFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'recordFollowers.removeAFollower': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
	};
	'recordImport.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an import job. Obtained from the [Initiate Import API](custom_module_records/record_import#custom_module_records-record_import-initiate_import) - the "id" field in the response corresponds to import_id. */
		import_id: string;
	};
	'recordImport.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an import job. Obtained from the [Initiate Import API](custom_module_records/record_import#custom_module_records-record_import-initiate_import) - the "id" field in the response corresponds to import_id. */
		import_id: string;
	};
	'recordImport.getImportErrorDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an import job. Obtained from the [Initiate Import API](custom_module_records/record_import#custom_module_records-record_import-initiate_import) - the "id" field in the response corresponds to import_id. */
		import_id: string;
		/** Enter the index of the import error record detail. */
		index?: number;
		/** Enter the range of the import error record detail. */
		range?: number;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'recordImport.getImportFileDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an import job. Obtained from the [Initiate Import API](custom_module_records/record_import#custom_module_records-record_import-initiate_import) - the "id" field in the response corresponds to import_id. */
		import_id: string;
	};
	'recordImport.getMyImportDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the Project ID. */
		project_id?: string;
		/** Enter the filter criteria. */
		filter?: Record<string, ZohoProjectsJsonValue>;
		/** Enter the index of the import record. */
		index?: number;
		/** Enter the range of the import record. */
		range?: number;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'recordImport.initiateImport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Enter the Project ID. */
		project_id?: number;
		/** Attach the file to be imported. One file allowed; maximum size 128000 KB. */
		upload_file: FileInput;
	};
	'recordImport.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of the module. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id: string;
		/** Identifier of an import job. Obtained from the [Initiate Import API](custom_module_records/record_import#custom_module_records-record_import-initiate_import) - the "id" field in the response corresponds to import_id. */
		import_id: string;
		/** Enter the progress. Accepted values : file_uploaded, scheduled, sheet_selected, field_mapped, users_mapped, status_mapped, layout_mapped, import_scheduled */
		progress?:
			| 'file_uploaded'
			| 'scheduled'
			| 'sheet_selected'
			| 'field_mapped'
			| 'users_mapped'
			| 'status_mapped'
			| 'layout_mapped'
			| 'import_scheduled';
		/** Enter the date format. */
		date_format?: string;
		/** Specify if the invalid records should be rejected. */
		is_reject_invalid_records?: boolean;
		/** Enter the field mapping details. */
		field_mapping?: Array<{
			/** Enter the column index. */
			column_num: number;
			/** Enter the API name. */
			api_name: string;
		}>;
		/** Enter the user mapping details. */
		user_mapping?: Array<{
			/** Enter the user name in the sheet. */
			sheet_user_name: string;
			/** Enter the ZPUID of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			zpuid: string;
		}>;
		/** Enter the status mapping details. */
		status_mapping?: Array<{
			/** Enter the status name in the sheet. */
			sheet_status: string;
			/** Enter the status ID. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			status_id: string;
		}>;
		/** Enter the layout mapping details. */
		layout_mapping?: Array<{
			/** Enter the layout name in the sheet. */
			sheet_layout: string;
			/** Enter the layout ID. You can obtain it from the [Get Layouts API](module_meta/module_layouts#module_meta-module_layouts-get_layout_list) (the "id" field in the response). */
			layout_id: string;
		}>;
		/** Enter the extra data. */
		extra_data?: {
			/** Enter the selected sheet number. */
			selected_sheet_index?: number;
			/** Enter the header row number. */
			header_row_number?: number;
			/** Enter the user column numbers. */
			user_column_numbers?: number;
			/** Enter the status column numbers. */
			status_column_numbers?: number;
		};
		/** Enter the sheet information. */
		sheet_info?: {
			/** Enter the selected sheet number. */
			selected_sheet_index?: number;
			/** Enter the header row number. */
			header_row_no?: number;
		};
	};
	'resourceSkills.getResourceSkills': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a resource. You can obtain it from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "zpuid" field of a resource in the response). */
		resource_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of skills to retrieve per page. */
		per_page?: number;
	};
	'resourceSkills.manageResourceSkills': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a resource. You can obtain it from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "zpuid" field of a resource in the response). */
		resource_id: string;
		/** Specify the list of skills to associate with the resource. */
		add?: Array<{
			/** Enter the skill ID to associate. */
			id: string;
			/** Enter the proficiency level for the resource. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. Defaults to <code>beginner</code> if not specified. */
			level?: 'beginner' | 'intermediate' | 'advanced';
		}>;
		/** Specify the list of skills to disassociate from the resource. */
		remove?: Array<{
			/** Enter the skill ID to remove. */
			id: string;
		}>;
	};
	'roles.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the role name. */
		name: string;
		/** Enter the sequence number for the role. */
		sequence?: number;
		/** Specify whether the role is default.</br>Accepted values: True or False. */
		is_primary?: boolean;
	};
	'roles.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a role. Obtained from the [Get Roles API](roles#roles-get_all_portal_roles) - the "id" field in the response corresponds to role_id. */
		role_id: string;
		/** Enter the ID of the alternate role.</br>If provided, users with the role being deleted will be migrated to this alternate role.</br>If left blank, users will be migrated to the default role. You can obtain it from the [Get Roles API](roles#roles-get_all_portal_roles) (the "id" field in the… */
		alternate_role?: number;
	};
	'roles.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a role. Obtained from the [Get Roles API](roles#roles-get_all_portal_roles) - the "id" field in the response corresponds to role_id. */
		role_id: string;
	};
	'roles.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the sort order. </br>Accepted values: <code>ASC(field_name)</code> or <code>DESC(field_name)</code>.</br>Available fields: name, type, created_by, created_time, last_updated_by, default_role, last_updated_time */
		sort_by?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the role IDs. */
		ids?: string;
	};
	'roles.setDefaultRole': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a role. Obtained from the [Get Roles API](roles#roles-get_all_portal_roles) - the "id" field in the response corresponds to role_id. */
		role_id: string;
	};
	'roles.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a role. Obtained from the [Get Roles API](roles#roles-get_all_portal_roles) - the "id" field in the response corresponds to role_id. */
		role_id: string;
		/** Enter the role name. */
		name: string;
		/** Enter the sequence number for the role. */
		sequence?: number;
		/** Specify whether the role is default.</br>Accepted values: True or False. */
		is_primary?: boolean;
	};
	'search.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the search term. */
		search_term: string;
		/** Enter the module name. Accepted values for default modules: <code>all</code>, <code>projects</code>, <code>milestones</code>, <code>tasklists</code>, <code>tasks</code>, <code>bugs</code>, <code>forums</code>, <code>events</code>, <code>status</code>. For custom modules, enter the API name of… */
		module: string;
		/** Specify the module status. </br> Accepted values: <code>all</code>,<code>active</code>,<code>archived</code>,<code>template</code> */
		status: 'all' | 'active' | 'archived' | 'template';
	};
	'search.listV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the search term. */
		search_term: string;
		/** Enter the module name. Accepted values for default modules: <code>all</code>, <code>milestones</code>, <code>tasklists</code>, <code>tasks</code>, <code>bugs</code>, <code>forums</code>, <code>events</code>, <code>status</code>. For custom modules, enter the API name of the custom module. You… */
		module: string;
	};
	'settings.getTimeLogSettings': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'settings.getTimeLogSettingsMetaData': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'settings.updateTimeLogSettings': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Time Log User Restriction! Available Inputs are : <code>owners</code>,<code>everyone</code>,<code>teams</code> */
		allow_timelog_for?: 'owners' | 'everyone' | 'teams';
		/** Specify whether to restrict time logging for closed tasks and issues. Accepted values: true or false */
		closed_entity_restriction?: boolean;
		/** Specify whether to restrict running multiple timers simultaneously. Accepted values: true or false */
		multi_timer_restriction?: boolean;
		/** Specify whether to restrict time logging based on task work hours. Accepted values: true or false */
		workhour_restriction?: boolean;
		/** Specify whether to restrict time logging based on task completion percentage. Accepted values: true or false */
		completion_pct_restriction?: boolean;
		/** Specify whether to restrict time logging based on task or issue start and end dates. Accepted values: true or false */
		entity_date_restriction?: boolean;
		/** Specify whether to allow time logging for unassigned tasks and issues. Accepted values: true or false */
		allow_unassigned_entity_logs?: boolean;
		/** Specify whether to restrict time logging based on Zoho People check-in and check-out time. Accepted values: true or false */
		zpeople_attendance_restriction?: boolean;
		/** Restriction Based on Project Status */
		project_status_restriction?: {
			/** Is Project Status Restriction Enabled? */
			is_enabled?: boolean;
			/** Restricted Project Statuses */
			restricted_statuses?: Array<{
				/** Added Restricted Status Id's */
				add?: Array<{
					/** Identifier of the project status to restrict. */
					id?: string;
				}>;
				/** Removed Restricted Status Id's */
				remove?: Array<{
					/** Identifier of the project status to stop restricting. */
					id?: string;
				}>;
			}>;
		};
		/** Specify whether to restrict time logging based on IP address. Accepted values: true or false */
		ip_based_restriction?: boolean;
		/** Allowed IP Addresses as JSON Object */
		allowed_ips?: {
			/** IP restriction type! Available Inputs are : <code>single</code>,<code>range</code>,<code>current_ip</code> */
			type?: 'single' | 'range' | 'current_ip';
			/** Single IP address */
			ip?: string;
			/** Range start IP address */
			from?: string;
			/** Range end IP address */
			to?: string;
		};
		/** Restricted Profile IDs as JSON Array for timer */
		timer_restricted_profiles?: Array<string>;
		/** Enter the restriction settings for time logs. */
		restrict_timelogs?: {
			/** Specify whether to restrict time logging on weekends. Accepted values: true or false */
			weekend?: boolean;
			/** Specify whether to restrict time logging on holidays. Accepted values: true or false */
			holiday?: boolean;
			/** Specify whether to restrict time logging on Zoho People leave days. Accepted values: true or false */
			zpeople_leave?: boolean;
		};
		/** Enter the configuration settings for time logs. */
		timelog_configuration?: {
			/** A type that can be log add! Available types are : <code>both</code>,<code>manual</code>,<code>timer</code> */
			log_type?: 'both' | 'manual' | 'timer';
			/** Specify whether to enable time logging for tasks. Accepted values: true or false */
			is_tasklog_enabled?: boolean;
			/** Specify whether to enable time logging for issues. Accepted values: true or false */
			is_issuelog_enabled?: boolean;
			/** Specify whether to enable general time logging. Accepted values: true or false */
			is_generallog_enabled?: boolean;
		};
		/** Time Log Overlap Restriction! Available Inputs are : <code>allow</code>,<code>warn</code>,<code>restrict</code> */
		overlap_restriction?: 'allow' | 'warn' | 'restrict';
		/** Enter the period restriction settings for time logging. */
		period_settings?: {
			/** Log Past Time! Available Types are : <code>allow</code>,<code>not_allow</code>,<code>customize</code> */
			past_log?: 'allow' | 'not_allow' | 'customize';
			/** Log Future Time! Available Types are : <code>allow</code>,<code>not_allow</code>,<code>customize</code> */
			future_log?: 'allow' | 'not_allow' | 'customize';
			/** If Log Past Time is Don't Allow or Customize, allow to editing timesheets! */
			is_editlog_restricted?: boolean;
			/** Enter the customized period settings for time log restrictions. */
			period_customized_data?: {
				/** Allowed past time log value! Custom range allowed 3 years from the current date */
				past_value?: number;
				/** Allowed past time log unit! Available units are : <code>day</code>,<code>week</code>,<code>month</code> */
				past_unit?: 'day' | 'week' | 'month';
				/** Allowed future time log value! Custom range allowed 3 years from the current date */
				future_value?: number;
				/** Allowed past time log unit! Available units are : <code>day</code>,<code>week</code>,<code>month</code> */
				future_unit?: 'day' | 'week' | 'month';
			};
			/** Enter the users to exclude from past log period restrictions. */
			past_log_excluded_users?: Array<{
				/** Added Users Id's */
				add?: Array<{
					/** Identifier of the user to associate. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Removed Users Id's */
				remove?: Array<{
					/** Identifier of the user to dissociate. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Identifier of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				zpuid?: string;
			}>;
		};
		/** Log Hour Limit for Daily and Weekly */
		loghour_restriction?: {
			/** Is Loghour Limit Enabled? */
			is_enabled?: boolean;
			/** Enter the maximum number of hours allowed per day. */
			max_per_day?: string;
			/** Enter the maximum number of hours allowed per week. */
			max_per_week?: string;
		};
		/** Enter the reminder settings for time logging. */
		reminder?: {
			/** Is Timelog Reminder Enabled? */
			is_enabled?: boolean;
			/** Enter the threshold value in minutes for triggering reminders. */
			threshold?: number;
			/** Enter the daily reminder settings for time logging. */
			daily_reminder?: {
				/** Specify the minutes to set reminder */
				minutes?: number;
				/** Details of the condition to set reminder! Available Conditions are : <code>before_start_of_business_hours</code>,<code>before_end_of_business_hours</code>,<code>off</code> */
				condition?:
					| 'before_start_of_business_hours'
					| 'before_end_of_business_hours'
					| 'off';
				/** Run Timer for setting up reminder</br> Available Field are : <code>true</code>,<code>false</code> */
				notify_running_timers?: 'true' | 'false';
			};
			/** Enter the weekly reminder settings for time logging. */
			weekly_reminder?: {
				/** Specify the minutes to set reminder */
				minutes?: number;
				/** Details of the condition to set reminder! Available Conditions are : <code>before_start_of_business_week</code>,<code>before_end_of_business_week</code>,<code>off</code> */
				condition?:
					| 'before_start_of_business_week'
					| 'before_end_of_business_week'
					| 'off';
			};
			/** Enter the users or profiles to exclude from reminder notifications. */
			exclude_reminder_for?: {
				/** Enter the users to exclude from reminder notifications. */
				users?: {
					/** Added Users/Profiles Id's */
					add?: Array<string>;
					/** Removed Users/Profiles Id's */
					remove?: Array<string>;
				};
				/** Enter the profiles to exclude from reminder notifications. */
				profiles?: {
					/** Added Users/Profiles Id's */
					add?: Array<string>;
					/** Removed Users/Profiles Id's */
					remove?: Array<string>;
				};
			};
		};
		/** Timelog Approval Settings */
		approval?: {
			/** Is Time Log Approval Enabled? */
			is_enabled?: boolean;
			/** Approvers can Approve! Approval Types are : <code>all</code>,<code>directreports</code>,<code>subordinates</code>,<code>allowed_approvers</code>,<code>timeloggroup</code> */
			type?:
				| 'all'
				| 'directreports'
				| 'subordinates'
				| 'allowed_approvers'
				| 'timeloggroup';
			/** Specify whether to enable automatic approval for time logs. Accepted values: true or false */
			is_auto_approval?: boolean;
			/** Email Notification for log hours approver! */
			email_notification?: {
				/** Specify whether to enable email notifications for approvers. Accepted values: true or false */
				is_enabled?: boolean;
				/** Frequency of the Email Notification! Available inpus are : <code>daily</code>,<code>weekly</code>,<code>monthly</code> */
				frequency?: 'daily' | 'weekly' | 'monthly';
				/** Time of the Email Notification! Time Format HH:MM */
				time?: string;
			};
			/** Default approver for timelog group */
			default_approver?: {
				/** Approval type for default approver */
				level_type?: string;
				/** Value of default approver */
				values?: Array<string>;
			};
			/** Allow current timesheet approver to edit time logs */
			approver_allow_edit?: boolean;
			/** Allow timesheet creation with only a single user */
			multi_user_creation?: boolean;
			/** Approval type for recurring approvers */
			recurring_auto_approval?: string;
			/** Auto approve levels where timesheet creator can approve */
			creator_auto_approval?: boolean;
			/** Timesheet approval notification settings */
			timeloggroup_mailnotification?: {
				/** Is mail notification required for submitted timesheets? */
				submitted_mailnotification?: boolean;
				/** Is mail notification required for recalled timesheets? */
				recall_mailnotification?: boolean;
				/** Is mail notification necessary for past approvers? */
				pastapprovers_mailnotification?: boolean;
			};
		};
		/** Specify whether to enable draft mode for timesheets. Accepted values: true or false */
		is_draft_enabled?: boolean;
	};
	'setup.getTheDateAndTimeSettingsOfThePortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'setup.updateDateAndTimeSettings': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Date format */
		date_format?: string;
		/** Date format */
		time_format?: string;
		/** First week of year that includes - 1 for first day of the year, 2 for first Thursday, 3 for first full week */
		first_week_of_year?: 'first_day' | 'first_thursday' | 'full_week';
		/** First Day of the week with Monday starting as 1 and Sunday ending as 7 matching with java.time.DayOfWeek */
		first_day_of_week?: 'sunday' | 'monday' | 'saturday';
	};
	'skillHistory.getSkillHistory': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Enter the pagination token returned in the <code>next_token</code> response header to fetch the next page of history entries. Tokens are valid for 6 hours. */
		token?: string;
	};
	'skillResources.associateOrDissociateSkillResources': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Specify the list of resources to associate with the skill. */
		add?: Array<{
			resource?: {
				/** Enter the ZPUID of the resource to associate. */
				zpuid: string;
			};
			/** Enter the proficiency level for the resource. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. Defaults to <code>beginner</code> if not specified. */
			level?: 'beginner' | 'intermediate' | 'advanced';
		}>;
		/** Specify the list of resources to dissociate from the skill. */
		remove?: Array<{
			resource?: {
				/** Enter the ZPUID of the resource to dissociate. */
				zpuid: string;
			};
		}>;
	};
	'skillResources.bulkUpdateResourceSkillLevels': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Specify the list of resources whose skill level should be updated. Maximum 100 resources per request. */
		resources: Array<{
			/** Enter the ZPUID of the resource. */
			zpuid: number;
		}>;
		/** Enter the proficiency level for the resource. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. */
		level: 'beginner' | 'intermediate' | 'advanced';
	};
	'skillResources.getSkillResources': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of resources to retrieve per page. */
		per_page?: number;
	};
	'skillResources.updateResourceSkillLevel': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Identifier of a resource. You can obtain it from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "zpuid" field of a resource in the response). */
		resource_id: string;
		/** Enter the new proficiency level for the resource. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. */
		level: 'beginner' | 'intermediate' | 'advanced';
	};
	'skillSettings.updateSkillSetting': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Specify whether to enable or disable the Skill feature for the portal. Accepted values: <code>true</code>, <code>false</code> */
		is_skill_enabled: boolean;
	};
	'skillUsers.associateOrDissociateSkillUsers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Specify the list of users to associate with the skill. */
		add?: Array<{
			user?: {
				/** Enter the ZPUID of the user to associate. */
				zpuid: string;
			};
			/** Enter the proficiency level for the user. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. Defaults to <code>beginner</code> if not specified. */
			level?: 'beginner' | 'intermediate' | 'advanced';
		}>;
		/** Specify the list of users to dissociate from the skill. */
		remove?: Array<{
			user?: {
				/** Enter the ZPUID of the user to dissociate. */
				zpuid: string;
			};
		}>;
	};
	'skillUsers.bulkUpdateUserSkillLevels': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Specify the list of users whose skill level should be updated. Maximum 100 users per request. */
		users: Array<{
			/** Enter the ZPUID of the user. */
			zpuid: number;
		}>;
		/** Enter the proficiency level for the user. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. */
		level: 'beginner' | 'intermediate' | 'advanced';
	};
	'skillUsers.getSkillUsers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of users to retrieve per page. */
		per_page?: number;
	};
	'skillUsers.updateUserSkillLevel': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Identifier of a portal user. You can obtain it from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "zpuid" field in the response). */
		user_id: string;
		/** Enter the new proficiency level for the user. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. */
		level: 'beginner' | 'intermediate' | 'advanced';
	};
	'skills.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the name of the skill. Must be unique within the portal. */
		name: string;
		/** Enter the description of the skill. */
		description?: string;
	};
	'skills.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
	};
	'skills.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
	};
	'skills.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of skills to retrieve per page. */
		per_page?: number;
		/** Specify the sort order for the results. </br> Accepted values: <code>ASC(created_time)</code>, <code>DESC(created_time)</code>, <code>ASC(last_updated_time)</code>, <code>DESC(last_updated_time)</code> */
		sort_by?: string;
		/** Specify the filter criteria to narrow down skill results. */
		filter?: {
			/** Specify the logical combination of criteria using <code>and</code> or <code>or</code>, optionally grouped with parentheses. Example: <code>(1 and 2) or 3</code>. */
			pattern?: string;
			/** Specify the list of filter criteria. */
			criteria?: Array<{
				/** Enter the field name to filter on. Accepted values: <code>name</code>, <code>description</code>, <code>created_by</code>, <code>created_time</code>, <code>last_updated_by</code>, <code>last_updated_time</code>, <code>level</code>, <code>user</code>. */
				field_name: string;
				/** Enter the comparison condition. Accepted values: <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>less_than</code>, <code>greater_than</code>, <code>less_than_or_equal</code>,… */
				criteria_condition: string;
				/** Enter the filter value or an array of values depending on the condition. */
				value?: Array<string>;
			}>;
		};
	};
	'skills.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a skill. You can obtain it from the [Get Skills API](skills#skills-get_skills) (the "id" field in the response). */
		skill_id: string;
		/** Enter the new name for the skill. Must be unique within the portal. */
		name?: string;
		/** Enter the new description for the skill. */
		description?: string;
	};
	'statusTimeline.exportStatusTimeline': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'statusTimeline.fetchTasksStatusHistoryPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Fetch results by last modified time */
		last_modified_time?: number;
	};
	'statusTimeline.fetchTasksStatusHistoryProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Fetch results by last modified time */
		last_modified_time?: number;
	};
	'statusTimeline.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'tags.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the tag information. */
		tags: Array<{
			/** Enter the tag name. */
			name?: string;
			/** Enter the color code. */
			color_class?: string;
			/** Enter the tag ID. */
			id?: string;
		}>;
	};
	'tags.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a tag. Obtained from the [Get Tags API](tags#tags-get_all_tags) - the "id" field in the response corresponds to tag_id. */
		tag_id: string;
	};
	'tags.getTagsProjects': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		index?: number;
		range?: string;
		/** Id's of the tags You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
		tag_ids?: Array<string>;
	};
	'tags.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
	};
	'tags.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a tag. Obtained from the [Get Tags API](tags#tags-get_all_tags) - the "id" field in the response corresponds to tag_id. */
		tag_id: string;
		/** Enter the tag information. */
		tags?: {
			/** Enter the tag name. */
			name?: string;
			/** Enter the color code. */
			color_class?: string;
			/** Enter the tag ID. */
			id?: string;
		};
		/** Enter the tag name. */
		name?: string;
		/** Enter the color code. */
		color_class?: string;
		/** Enter the tag ID. */
		id?: string;
	};
	'taskAttachment.associateAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Id of the files to be associated with the task You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachment_ids?: Array<string>;
	};
	'taskAttachment.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Identifier of the marketplace extension. */
		extension_ids?: Array<string>;
		/** application Type */
		app_types?: Array<string>;
	};
	'taskComments.addComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the comment. */
		comment: string;
		/** Enter the attachment IDs. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. This identifier is owned by Zoho WorkDrive; obtain it from the Zoho WorkDrive API. */
		thirdparty_id?: Array<string>;
	};
	'taskComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Unique, immutable identifier of the comment within the specified task. You can obtain it from the [Get Comments API](tasks/task_comments#tasks-task_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'taskComments.getComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name) */
		sort_by?: string;
	};
	'taskComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Unique, immutable identifier of the comment within the specified task. You can obtain it from the [Get Comments API](tasks/task_comments#tasks-task_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the comment. */
		comment: string;
		/** Enter the attachment IDs. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. This identifier is owned by Zoho WorkDrive; obtain it from the Zoho WorkDrive API. */
		thirdparty_id?: Array<string>;
	};
	'taskCustomView.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskCustomView.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskCustomView.getTaskCustomViewsInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Specify the sort order for the results. Accepted values: <code>ASC(created_time)</code>, <code>DESC(created_time)</code>, <code>ASC(last_updated_time)</code>, <code>DESC(last_updated_time)</code>. */
		sort_by?: string;
		/** view type of custom views - predefined_views|my_views|custom_views|favourite_views|default_view|i_created|shared_with_me */
		view_type?:
			| 'predefined_views'
			| 'my_views'
			| 'custom_views'
			| 'favourite_views'
			| 'default_view'
			| 'i_created'
			| 'shared_with_me';
	};
	'taskCustomView.getV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskCustomView.markViewAsFavouritePortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskCustomView.markViewAsFavouriteProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskCustomView.setViewAsDefaultPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
		/** Set/Remove this view as default for all users in portal/project */
		for_all_users?: 'true' | 'false';
	};
	'taskCustomView.setViewAsDefaultProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
		/** Set/Remove this view as default for all users in portal/project */
		for_all_users?: 'true' | 'false';
	};
	'taskCustomView.unMarkViewAsFavouritePortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskCustomView.unmarkViewAsFavouriteProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a customview. Obtained from the [Get Custom Views (Project) API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) - the "id" field in the response corresponds to customview_id. */
		customview_id: string;
	};
	'taskDependency.addTaskDependency': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the details of the predecessor task. */
		predecessor_task: {
			/** Enter the ID of the predecessor task. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the details of the successor task. */
		successor_task: {
			/** Enter the ID of the successor task. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the type of dependency between the tasks. </br> Accepted values: <code>FS</code>, <code>FF</code>, <code>SF</code>, <code>SS</code>, <code>AutoSet</code> */
		dependency_type?: 'FS' | 'SS' | 'SF' | 'FF' | 'AutoSet';
		/** Specify the dependency link type. </br> Accepted values: <code>0</code> for Hard Link, <code>1</code> for Soft Link */
		link_type?: '0' | '1';
		/** Enter the lag details to apply between the predecessor and successor tasks. */
		lag?: {
			/** Enter the lag value. */
			value?: string;
			/** Specify the unit for the lag. </br> Accepted values: <code>days</code>, <code>hrs</code> */
			type?: 'days' | 'hrs';
		};
	};
	'taskDependency.deleteDependency': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the predecessor task details. */
		predecessor_task: {
			/** Enter the successor task ID. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the successor task details. */
		successor_task: {
			/** Enter the successor task ID. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the dependency type. Accepted values: FS, FF, SF or SS. */
		dependency_type?: 'FS' | 'SS' | 'SF' | 'FF' | 'AutoSet';
		/** Specify the dependency link type. Accepted values: 0 - Hard Link or 1 - Soft Link. */
		link_type?: '0' | '1';
		/** Enter the lag details. */
		lag?: {
			/** Enter the lag value. */
			value?: string;
			/** Enter the lag type. Accepted values: days or hrs. */
			type?: 'days' | 'hrs';
		};
	};
	'taskDependency.updateDependency': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the details of the predecessor task. */
		predecessor_task: {
			/** Enter the ID of the predecessor task. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the details of the successor task. */
		successor_task: {
			/** Enter the ID of the successor task. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the type of dependency between the tasks. </br> Accepted values: <code>FS</code>, <code>FF</code>, <code>SF</code>, <code>SS</code>, <code>AutoSet</code> */
		dependency_type?: 'FS' | 'SS' | 'SF' | 'FF' | 'AutoSet';
		/** Specify the dependency link type. </br> Accepted values: <code>0</code> for Hard Link, <code>1</code> for Soft Link */
		link_type?: '0' | '1';
		/** Enter the lag details to apply between the predecessor and successor tasks. */
		lag?: {
			/** Enter the lag value. */
			value?: string;
			/** Specify the unit for the lag. </br> Accepted values: <code>days</code>, <code>hrs</code> */
			type?: 'days' | 'hrs';
		};
	};
	'taskFollowers.addTaskFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the follower details. */
		followers: Array<{
			/** ZPUID of the follower You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			zpuid: string;
		}>;
	};
	'taskFollowers.addUpdateTaskFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Array of Users ZPUID's to be add or remove as followers */
		followers: Array<{
			/** ZPUID of the follower to be added */
			add?: Array<{
				/** ZPUID of the follower You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid: string;
			}>;
			/** ZPUID of the follower to be removed */
			remove?: Array<{
				/** ZPUID of the follower You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid: string;
			}>;
		}>;
	};
	'taskFollowers.getTaskFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'taskFollowers.selfFollowATask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'taskFollowers.unfollowATask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'taskListComments.addComment': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Enter the comment. */
		comment: string;
		/** Enter the attachment IDs. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'taskListComments.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Unique, immutable identifier of the comment within the specified task. You can obtain it from the [Get Multiple Comments API](task_lists/task_list_comments#task_lists-task_list_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'taskListComments.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Unique, immutable identifier of the comment within the specified task. You can obtain it from the [Get Multiple Comments API](task_lists/task_list_comments#task_lists-task_list_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
	};
	'taskListComments.getComments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name) */
		sort_by?: string;
	};
	'taskListComments.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Unique, immutable identifier of the comment within the specified task. You can obtain it from the [Get Multiple Comments API](task_lists/task_list_comments#task_lists-task_list_comments-get_comments) (the "id" field in the response). */
		comment_id: string;
		/** Enter the comment. */
		comment: string;
		/** Enter the attachment IDs. You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. Up to 50 IDs can be passed in a single request. To retrieve the resource ID, refer to the ([WorkDrive Upload Large File… */
		thirdparty_id?: Array<string>;
	};
	'taskListFollowers.followTaskList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
	};
	'taskListFollowers.getTaskListFollowers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'taskListFollowers.unfollowTaskList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
	};
	'taskListTemplates.getTaskListsFromATemplate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'taskListTemplates.getTasksFromTaskListTemplate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'taskListTemplates.makeTaskListATemplate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
	};
	'taskLists.cloneTaskList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Specify the task list that should be copied. */
		source_tasklist?: {
			/** Enter the ID of the source task list or task list template. You can obtain it from the [Get Task Lists API](task_lists#task_lists-get_all_project_task_lists) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the destination phase. */
		milestone?: {
			/** Enter the phase ID. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the task list flag. */
		flag?: 'internal' | 'external';
		/** Enter the date shift configuration in ISO 8601 format to adjust task dates when copying the task list. */
		shift_date?: string;
		/** Specify whether dependent task lists should also be copied along with the source task list. Accepted values: true or false. */
		include_dependent_tasklists?: boolean;
		/** Specify the mapping between source task list statuses and destination project statuses when the source statuses are not available in the destination project layout.<br> <br> If mapping to the existing status: Enter the ID in both old_status and new_status. <br> <br> If creating and mapping new… */
		status_mapping?: Array<{
			/** Specify the source task list status to be mapped. Only the ID attribute is required. */
			old_status?: {
				/** Enter the status ID of the source project. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
			};
			/** Specify the destination status for mapping. Provide ID, when mapping to an existing status, or specify name, color, and type to create a new status during cloning. */
			new_status?: {
				/** Enter the status ID of the destination project. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
				/** Enter the status name. */
				name?: string;
				/** Specify the color configured for the destination status. */
				color?: string;
				/** Specify the status type. Accepted values : Open or Closed. */
				type?: 'open' | 'closed';
			};
		}>;
		/** Specify tags to add or remove during task list creation. */
		tags?: Array<{
			/** Enter the tag details that should be added to the new task list. */
			add?: Array<{
				/** Enter the tag ID. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the tag details that should be removed from the task list. */
			remove?: Array<{
				/** Enter the tag ID. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
	};
	'taskLists.closeTaskList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
	};
	'taskLists.createDefaultTasklist': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Set the task list flag. Accepted values: <code>internal</code>,<code>external</code> . */
		flag: 'internal' | 'external';
	};
	'taskLists.createTaskList': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the task list */
		name: string;
		/** Enter the associated milestone ID. */
		milestone?: {
			/** Identifier of the milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id?: string;
		};
		/** Set the task list flag. Accepted values: <code>internal</code>,<code>external</code> . */
		flag?: 'internal' | 'external';
		/** Specify the status of the task list. Accepted values: <code>active</code> or <code>completed</code>. */
		status?: 'active' | 'completed';
		/** Specify the tags to associate with this task list. Use <code>add</code> to attach new tags or <code>remove</code> to detach existing ones. */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
	};
	'taskLists.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
	};
	'taskLists.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
	};
	'taskLists.getTaskListsByPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter filter criteria. */
		filter?: {
			/** Enter the criteria information */
			criteria?: Array<{
				/** Enter the API name of the field to filter by. */
				field_name?: string;
				/** Specify the operator used to compare the criteria field against the specified value. Example: is, is_not, contains. */
				criteria_condition?: string;
				/** Enter one or more values to match against the filter field. */
				value?: Array<string>;
				/** Specify the module to apply this filter condition to. Accepted values: tasklist, milestone, projects, task or phase. */
				module_name?: 'tasklist' | 'milestone' | 'projects' | 'task' | 'phase';
			}>;
			/** Enter the logical pattern to combine the filter conditions. Example: 1 AND 2 OR 3. */
			pattern?: string;
		};
		/** Enter the page number to retrieve. Default: 1. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name) */
		sort_by?: string;
		/** Enter the custom view ID. */
		view_id?: string;
	};
	'taskLists.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information */
			criteria?: Array<{
				/** Enter the API name of the field to filter by. */
				field_name?: string;
				/** Specify the operator used to compare the criteria field against the specified value. Example: is, is_not, contains. */
				criteria_condition?: string;
				/** Enter one or more values to match against the filter field. */
				value?: Array<string>;
				/** Specify the module to apply this filter condition to. Accepted values: tasklist, milestone, projects, task or phase. */
				module_name?: 'tasklist' | 'milestone' | 'projects' | 'task' | 'phase';
			}>;
			/** Enter the logical pattern to combine the filter conditions. Example: 1 AND 2 OR 3. */
			pattern?: string;
		};
		/** Enter the page number to retrieve. Default: 1. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name) */
		sort_by?: string;
		/** Enter the custom view ID. You can obtain it from the [Get Task Custom Views API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) (the "id" field in the response). */
		view_id?: string;
	};
	'taskLists.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a tasklist. Obtained from the [Get Tasklists API](task_lists/task_list_templates#task_lists-task_list_templates-get_task_lists_from_a_template) - the "id" field in the response corresponds to tasklist_id. */
		tasklist_id: string;
		/** Enter the task list name. */
		name?: string;
		/** Specify the milestone to associate with this task list. Enter the milestone ID. */
		milestone?: {
			/** Identifier of the milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id?: string;
		};
		/** Specify the visibility of the task list. Accepted values: <code>internal</code> (hidden from client users) or <code>external</code> (visible to client users). */
		flag?: 'internal' | 'external';
		/** Specify the status of the task list. Accepted values: <code>active</code> or <code>completed</code>. */
		status?: 'active' | 'completed';
		/** Update the tags associated with this task list. Use <code>add</code> to attach new tags or <code>remove</code> to detach existing ones. */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
		/** Enter the color of the tasklist. */
		color?: string;
	};
	'tasks.associateBugs': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** ID of the bugs to be associated You can obtain it from the [Get Bugs API](issues#issues-get_project_issues) (the "id" field in the response). */
		bug_ids?: Array<string>;
	};
	'tasks.bulkUpdateTasks': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the task details to update. */
		tasks?: Array<{
			/** Enter the task name */
			name?: string;
			/** Enter the task description */
			description?: string;
			/** Enter the task status details if not provided default open will be taken */
			status?: {
				/** Enter the status id You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
			};
			/** Enter the task priority Possible values are <code>none</code>,<code>low</code>,<code>medium</code>,<code>high</code> */
			priority?: 'none' | 'low' | 'medium' | 'high';
			/** Enter the start date of the task */
			start_date?: string;
			/** Enter the end date of the task */
			end_date?: string;
			/** Enter the duration of the task */
			duration?: {
				/** Enter the task duration value */
				value: string;
				/** Enter the duration type Possible values are <code>days</code>,<code>hours</code> */
				type: 'days' | 'hours';
			};
			/** Enter the task completion percentage */
			completion_percentage?: number;
			/** Enter the billing type for the task Possible values are <code>none</code>,<code>billable</code>,<code>non_billable</code> */
			billing_type?: 'none' | 'billable' | 'non_billable';
			/** Enter the IDs of files to be uploaded You can obtain it from the [Get Task Attachments API](tasks#tasks-get_tasks_attachments) (the "attachment_id" field in the response). */
			attachments?: Array<string>;
			/** Enter the task owner name and work details */
			owners_and_work?: {
				/** Enter the task owner name */
				owners?: Array<{
					/** Add task owner */
					add?: Array<{
						/** Enter the ZPUID of the owner You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
						zpuid?: string;
						/** Enter the work hours for the User */
						work_values?: string;
					}>;
					/** Remove task owner */
					remove?: Array<{
						/** Enter the ZPUID of the owner You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
						zpuid?: string;
					}>;
				}>;
				/** Enter the work hours type Accepted values: <code>flexible</code>,<code>standard</code> */
				work_type?: 'flexible' | 'standard';
				/** Enter the unit for the task Accepted values: <code>hours_per_day</code>,<code>hours</code> */
				unit?: string;
				/** Specify whether to copy the task duration Accepted values: <code>true</code>,<code>false</code> */
				copy_task_duration?: 'true' | 'false';
				/** Specify whether to update user work with latest business hours. Accepted values: <code>true</code>,<code>false</code> */
				refresh_business_hours?: 'true' | 'false';
			};
			/** Enter the tags for the task */
			tags?: Array<{
				/** Enter the tags for the entity. */
				add?: Array<{
					/** Enter the tag id You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
					id?: number;
				}>;
				/** Enter the tags for the entity. */
				remove?: Array<{
					/** Enter the tags id You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
					id?: number;
				}>;
				/** Enter the tags id You can obtain it from the [Get Tags API](tags#tags-get_all_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Add or remove teams associated with the task */
			teams?: Array<{
				/** Enter the teams for the entity. */
				add?: Array<{
					/** Enter the team id You can obtain it from the [Get Teams API](teams#teams-get_team_details) (the "id" field in the response). */
					id?: number;
				}>;
				/** Enter the teams for the entity. */
				remove?: Array<{
					/** Enter the team id You can obtain it from the [Get Teams API](teams#teams-get_team_details) (the "id" field in the response). */
					id?: number;
				}>;
				/** Enter the team id You can obtain it from the [Get Teams API](teams#teams-get_team_details) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the Budget details of the task */
			budget_info?: {
				/** Enter the rate per hour. */
				rate_per_hour?: number;
				/** Enter the budget value. */
				budget?: string;
				/** Enter the budget threshold. */
				threshold?: string;
				/** Enter the hourly budget value. */
				hourly_budget?: string;
				/** Enter the hourly budget threshold. */
				hourly_budget_threshold?: string;
				/** Enter the revenue budget. */
				revenue_budget?: number;
				/** Enter the cost per hour. */
				cost_rate_per_hour?: number;
			};
			/** Enter the color of the task. */
			color?: string;
		}>;
	};
	'tasks.cloneATask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the number of instances to be created */
		no_of_instances: number;
	};
	'tasks.convertToSubtask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the ID of the parent task under which the task will be nested as a subtask. */
		parent_id: string;
		/** Specify the placement of the converted subtask among the parent task's existing subtasks. If omitted, the task is placed at the end of the parent task's subtask list. */
		positional_info?: {
			/** Enter the ID of the task that should immediately precede the converted subtask. */
			previous_task_id?: string;
			/** Enter the ID of the task that should immediately follow the converted subtask. */
			next_task_id?: string;
		};
	};
	'tasks.convertToTask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Specify the placement of the converted root task within the task list. If omitted, the task is placed at the end of the task list. */
		positional_info?: {
			/** Enter the ID of the task that should immediately precede the converted root task in the task list. */
			previous_task_id?: string;
			/** Enter the ID of the task that should immediately follow the converted root task in the task list. */
			next_task_id?: string;
		};
	};
	'tasks.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the milestone details to associate with the task. */
		milestone?: {
			/** Identifier of the milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the task list details. Uses the general task list when task list details are not provided; the project must have a general task list or an exception is thrown. To create one, use the [Create Default Task List](task_lists#task_lists-create_default_tasklist) */
		tasklist?: {
			/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Enter parent task details if sub task is need to be created */
		parental_info?: {
			/** Parent task id of the sub task You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			parent_task_id?: string;
		};
		/** Enter the task name */
		name: string;
		/** Enter the task description */
		description?: string;
		/** Enter the task status details if not provided default open will be taken */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
		};
		/** Enter the task priority Possible values are <code>none</code>,<code>low</code>,<code>medium</code>,<code>high</code> */
		priority?: 'none' | 'low' | 'medium' | 'high';
		/** Enter the start after of the task */
		start_after?: {
			/** Enter the task start after value */
			value?: string;
			/** Enter the start after unit Possible values are <code>days</code>,<code>weeks</code>,<code>months</code>,<code>hrs</code> */
			unit?: 'days' | 'weeks' | 'months' | 'hrs';
		};
		/** Enter the start date of the task in ISO 8601 format. Use <code>yyyy-MM-dd'T'HH:mm:ss'Z'</code> for UTC or <code>yyyy-MM-dd'T'HH:mm:ss[+|-]HH:mm</code> for other time zones. */
		start_date?: string;
		/** Enter the end date of the task in ISO 8601 format. Use <code>yyyy-MM-dd'T'HH:mm:ss'Z'</code> for UTC or <code>yyyy-MM-dd'T'HH:mm:ss[+|-]HH:mm</code> for other time zones. */
		end_date?: string;
		/** Enter the duration of the task */
		duration?: {
			/** Enter the task duration value */
			value: string;
			/** Enter the duration type Possible values are <code>days</code>,<code>hours</code> */
			type: 'days' | 'hours';
		};
		/** Enter the task completion percentage */
		completion_percentage?: number;
		/** Enter the billing type for the task Possible values are <code>none</code>,<code>billable</code>,<code>non_billable</code> */
		billing_type?: 'none' | 'billable' | 'non_billable';
		/** Enter the IDs of files to be uploaded You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. You can pass up to 50 IDs. To get the thirdPartyId, refer to the [WorkDrive API](https://workdrive.zoho.com/apidocs/v1/filesfolders/uploadlargefile) User… */
		thirdparty_id?: Array<string>;
		/** Enter the task owner name and work details */
		owners_and_work?: {
			/** Enter the task owner name */
			owners?: Array<{
				/** Add task owner */
				add?: Array<{
					/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
					/** Enter the ZUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
					zuid?: string;
					/** Enter the E-Mail of the owner */
					email?: string;
					/** Enter the work hours allocated to the owner. The format depends on <code>work_type</code> and <code>unit</code>.</br> Standard: a string, <code>HH:MM</code> for <code>hours</code> or <code>hours_per_day</code>, or 0 to 100 for <code>%_per_day</code> or <code>%</code>.</br> Flexible: a JSON array… */
					work_values?: string;
				}>;
				/** Remove task owner */
				remove?: Array<{
					/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
					/** Enter the ZUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
					zuid?: string;
					/** Enter the E-Mail of the owner */
					email?: string;
				}>;
				/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
				/** Enter the ZUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
				zuid?: string;
				/** Enter the E-Mail of the owner */
				email?: string;
				/** Enter the work hours allocated to the owner. The format depends on <code>work_type</code> and <code>unit</code>.</br> Standard: a string, <code>HH:MM</code> for <code>hours</code> or <code>hours_per_day</code>, or 0 to 100 for <code>%_per_day</code> or <code>%</code>.</br> Flexible: a JSON array… */
				work_values?: string;
			}>;
			/** Enter the work hours type Accepted values: <code>flexible</code>,<code>standard</code> */
			work_type?: 'flexible' | 'standard';
			/** Specify the unit for work hours. Accepted values depend on <code>work_type</code>. For <code>standard</code>: <code>hours</code>, <code>hours_per_day</code>, <code>%_per_day</code>. For <code>flexible</code>: <code>hours</code>, <code>%</code>. */
			unit?: string;
			/** Specify whether to copy the task duration Accepted values: <code>true</code>,<code>false</code> */
			copy_task_duration?: 'true' | 'false';
			/** Specify whether to update user work with latest business hours. Accepted values: <code>true</code>,<code>false</code> */
			refresh_business_hours?: 'true' | 'false';
		};
		/** Enter the tags for the task */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
		/** Add or remove teams associated with the task */
		teams?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the team to associate. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the team to dissociate. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the team. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
			id?: string;
		}>;
		/** Enter recurrence details of the task */
		recurrence?: {
			/** Enter the recurrence frequency Possible values are <code>none</code>,<code>daily</code>,<code>weekly</code>,<code>monthly</code>,<code>yearly</code>,<code>after</code> */
			frequency?: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'after';
			/** Enter the recurrence interval */
			interval?: number;
			/** Specify when the recurrence ends (eg, after a certain number of occurrences) */
			end_after_occurrences?: string;
			/** Specify if the recurrence should adjust to the previous business day Possible values are <code>true</code>,<code>false</code> */
			set_to_previous_businessday?: 'true' | 'false';
			/** Specify if the next recurrence should trigger after task closure Possible values are <code>true</code>,<code>false</code> */
			next_recurrence_after_close?: 'true' | 'false';
			/** Specify when the next recurrence should be triggered. Accepted values: <code>on_schedule</code>, <code>on_complete</code>, <code>first_to_occur</code>. */
			trigger_type?: 'on_schedule' | 'on_complete' | 'first_to_occur';
			/** Enter the schedule details for date-based recurrence. Provide either <code>date_based</code> or <code>scheduler_based</code>, not both. */
			date_based?: {
				/** Enter the schedule name. */
				name?: string;
				/** Enter the schedule date and time. */
				schedule_datetime?: string;
				/** Enter the repetition type of the schedule Accepted values:once, hourly, daily, weekly, monthly, minute-based and yearly. */
				repetative_type?: 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';
				/** Enter the time span for the specified repeat type. */
				time_span?: number;
				/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
				days_of_week?: Array<string>;
				/** Enter the months of the year on which the recurrence should run. For example, 1 for January and 12 for December. */
				months_of_year?: Array<string>;
				/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1 to 4 for First to Fourth Week of Month, 5 for Last Week of Month. */
				repeat_on_type?: number;
				/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1 to 31, for Day of Week: 1 to 7. */
				repeat_on_value?: string;
				/** Enter the end type. Accepted values: none, date, count. */
				ends_after_type?: 'none' | 'date' | 'count';
				/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
				ends_after_value?: string;
				/** Enter the skip type for scheduling on holidays. Accepted values: skip, execute, prepone, postpone. */
				skip_type?: 'skip' | 'execute' | 'prepone' | 'postpone';
				mail_to_user?: {
					/** zpuids You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: Array<string>;
				};
				/** Enter the duration type. */
				duration_type?: 'hours' | 'days';
				/** Enter the duration value. */
				no_of_duration?: number;
				/** Enter the field name or empty for custom date based scheduler. */
				field_name?: string;
				/** If user gives time and date taken from fields then pass this. */
				time?: string;
			};
			/** Enter the schedule details for time-based recurrence. Provide either <code>date_based</code> or <code>scheduler_based</code>, not both. */
			scheduler_based?: {
				/** Enter the schedule name. */
				name?: string;
				/** Enter the schedule date and time. */
				schedule_datetime?: string;
				/** Enter the repetition type of the schedule Accepted values:once, hourly, daily, weekly, monthly, minute-based and yearly. */
				repetative_type?: 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';
				/** Enter the time span for the specified repeat type. */
				time_span?: number;
				/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
				days_of_week?: Array<string>;
				/** Enter the months of the year on which the recurrence should run. For example, 1 for January and 12 for December. */
				months_of_year?: Array<string>;
				/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1 to 4 for First to Fourth Week of Month, 5 for Last Week of Month. */
				repeat_on_type?: number;
				/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1 to 31, for Day of Week: 1 to 7. */
				repeat_on_value?: string;
				/** Enter the end type. Accepted values: none, date, count. */
				ends_after_type?: 'none' | 'date' | 'count';
				/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
				ends_after_value?: string;
				/** Enter the skip type for scheduling on holidays. Accepted values: skip, execute, prepone, postpone. */
				skip_type?: 'skip' | 'execute' | 'prepone' | 'postpone';
				mail_to_user?: {
					/** zpuids You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: Array<string>;
				};
				/** Enter the duration type. */
				duration_type?: 'hours' | 'days';
				/** Enter the duration value. */
				no_of_duration?: number;
				/** Enter the field name or empty for custom date based scheduler. */
				field_name?: string;
				/** If user gives time and date taken from fields then pass this. */
				time?: string;
			};
			/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
			retain_comments?: 'true' | 'false';
			/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
			retain_subtasks?: 'true' | 'false';
			/** Specify which task properties should be carried over to the next occurrence. */
			retain_config?: {
				/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				comments?: 'true' | 'false';
				/** Specify if billing type should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				billing_type?: 'true' | 'false';
				/** Specify if followers should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				followers?: 'true' | 'false';
				/** Specify if description should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				description?: 'true' | 'false';
				/** Specify if subtasks should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				subtasks?: 'true' | 'false';
				/** Specify if tags should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				tags?: 'true' | 'false';
				/** Specify if attachments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				attachments?: 'true' | 'false';
				/** Specify if teams should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				teams?: 'true' | 'false';
			};
		};
		/** Enter the Reminder details of the task */
		reminder?: {
			/** Enter the reminder criteria. */
			reminder_criteria: 'none' | 'daily' | 'on' | 'before' | 'after';
			/** Enter the field type. */
			field_type?: string;
			/** Enter the reminder date. */
			custom_date?: string;
			/** Enter the number of days or hours. */
			no_of_duration?: string;
			/** Enter the reminder time. */
			time?: string;
			/** Specify whether the duration is date or time based. */
			duration_type?: 'days' | 'hours';
			/** Enter the email template ID to notify users. */
			emailtemplate_id?: string;
			/** Enter the user details to notify. */
			reminder_notify_users: Array<{
				/** Enter the reminder notification type. */
				type: string;
				/** Enter the values based on the notification type. */
				values: Array<string>;
			}>;
		};
		/** Enter the Budget details of the task */
		budget_info?: {
			/** Enter the rate per hour. */
			rate_per_hour?: number;
			/** Enter the budget value. */
			budget?: string;
			/** Enter the budget threshold amount. An alert is triggered when the budget usage reaches this value. */
			threshold?: string;
			/** Enter the hourly budget value. */
			hourly_budget?: string;
			/** Enter the hourly budget threshold. */
			hourly_budget_threshold?: string;
			/** Enter the revenue budget. */
			revenue_budget?: number;
			/** Enter the cost per hour. */
			cost_rate_per_hour?: number;
		};
		/** Enter the value for a task custom field. Replace `<field_name>` with the custom field's API name in snake_case, as listed in the [Custom Fields Guide](/guides/custom-fields). Note: The type is shown as `String` by default since most basic custom fields accept string values. The actual expected… */
		'<field_name>'?: string;
	};
	'tasks.createMultipleTasks': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter associated task data */
		tasks?: Array<{
			/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
			/** Enter the task list details.</br>Uses the general task list when task list details are not provided; the project must have a general task list or an exception is thrown.</br>To create one, use the [Create Default Task List](task_lists#task_lists-create_default_tasklist) */
			tasklist?: {
				/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
				id?: string;
			};
			/** Enter parent task details if sub task is need to be created */
			parental_info?: {
				/** Parent task id of the sub task You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
				parent_task_id?: string;
			};
			/** Enter the task name */
			name: string;
			/** Enter the task description */
			description?: string;
			/** Enter the task status details if not provided default open will be taken */
			status?: {
				/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
			};
			/** Enter the task priority Possible values are <code>none</code>,<code>low</code>,<code>medium</code>,<code>high</code> */
			priority?: 'none' | 'low' | 'medium' | 'high';
			/** Enter the start date of the task */
			start_date?: string;
			/** Enter the end date of the task */
			end_date?: string;
			/** Enter the duration of the task */
			duration?: {
				/** Enter the task duration value */
				value: string;
				/** Enter the duration type Possible values are <code>days</code>,<code>hours</code> */
				type: 'days' | 'hours';
			};
			/** Enter the task completion percentage */
			completion_percentage?: number;
			/** Enter the billing type for the task Possible values are <code>none</code>,<code>billable</code>,<code>non_billable</code> */
			billing_type?: 'none' | 'billable' | 'non_billable';
			/** Enter the IDs of files to be uploaded You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
			attachments?: Array<string>;
			/** Enter the task owner name and work details */
			owners_and_work?: {
				/** Enter the task owner name */
				owners?: Array<{
					/** Add task owner */
					add?: Array<{
						/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
						zpuid?: string;
						/** Enter the work hours allocated to the owner. The format depends on <code>work_type</code> and <code>unit</code>.</br> Standard: a string, <code>HH:MM</code> for <code>hours</code> or <code>hours_per_day</code>, or 0 to 100 for <code>%_per_day</code> or <code>%</code>.</br> Flexible: a JSON array… */
						work_values?: string;
					}>;
					/** Remove task owner */
					remove?: Array<{
						/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
						zpuid?: string;
					}>;
					/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
					/** Enter the work hours allocated to the owner. The format depends on <code>work_type</code> and <code>unit</code>.</br> Standard: a string, <code>HH:MM</code> for <code>hours</code> or <code>hours_per_day</code>, or 0 to 100 for <code>%_per_day</code> or <code>%</code>.</br> Flexible: a JSON array… */
					work_values?: string;
					/** Enter the ZUID of the owner. */
					zuid?: string;
					/** Enter the email address of the owner. */
					email?: string;
				}>;
				/** Enter the work hours type Accepted values: <code>flexible</code>,<code>standard</code> */
				work_type?: 'flexible' | 'standard';
				/** Specify the unit for work hours. Accepted values depend on <code>work_type</code>. For <code>standard</code>: <code>hours</code>, <code>hours_per_day</code>, <code>%_per_day</code>. For <code>flexible</code>: <code>hours</code>, <code>%</code>. */
				unit?: string;
				/** Specify whether to copy the task duration Accepted values: <code>true</code>,<code>false</code> */
				copy_task_duration?: 'true' | 'false';
				/** Specify whether to update user work with latest business hours. Accepted values: <code>true</code>,<code>false</code> */
				refresh_business_hours?: 'true' | 'false';
			};
			/** Enter the tags for the task */
			tags?: Array<{
				/** Enter the resource for the entity. */
				add?: Array<{
					/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
					id?: string;
				}>;
				/** Enter the resource for the entity. */
				remove?: Array<{
					/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
					id?: string;
				}>;
				/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Add or remove teams associated with the task */
			teams?: Array<{
				/** Enter the resource for the entity. */
				add?: Array<{
					/** Identifier of the team to associate. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
					id?: string;
				}>;
				/** Enter the resource for the entity. */
				remove?: Array<{
					/** Identifier of the team to dissociate. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
					id?: string;
				}>;
				/** Identifier of the team. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter recurrence details of the task */
			recurrence?: {
				/** Enter the recurrence frequency Possible values are <code>none</code>,<code>daily</code>,<code>weekly</code>,<code>monthly</code>,<code>yearly</code> */
				frequency: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
				/** Enter the recurrence interval */
				interval?: number;
				/** Specify when the recurrence ends (eg, after a certain number of occurrences) */
				end_after_occurrences?: string;
				/** Specify if the recurrence should adjust to the previous business day Possible values are <code>true</code>,<code>false</code> */
				set_to_previous_businessday?: 'true' | 'false';
				/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				retain_comments?: 'true' | 'false';
				/** Specify if subtasks should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				retain_subtasks?: 'true' | 'false';
				/** Specify if the next recurrence should trigger after task closure Possible values are <code>true</code>,<code>false</code> */
				next_recurrence_after_close?: 'true' | 'false';
				/** Enter the trigger type. Accepted values: <code>on_schedule</code>,<code>on_complete</code>,<code>first_to_occur</code> */
				trigger_type?: 'on_schedule' | 'on_complete' | 'first_to_occur';
				/** Scheduler details for date based recurrence. */
				date_based?: {
					/** Enter the schedule name. */
					name?: string;
					/** Enter the schedule date and time in ISO 8601 format. */
					schedule_datetime?: string;
					/** Enter the repetition type of the schedule. Accepted values: once, hourly, daily, weekly, monthly, minute-based and yearly. */
					repetative_type?: string;
					/** Enter the time span for the specified repeat type. */
					time_span?: number;
					/** Enter the days of the week. For example, 1 for Monday and 7 for Sunday. */
					days_of_week?: Array<number>;
					/** Enter the months of the year. */
					months_of_year?: Array<number>;
					/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1 to 4 for the First to Fourth Week of the Month, 5 for the Last Week of the Month. */
					repeat_on_type?: number;
					/** Enter the repeat-on value based on the repeat-on type. Accepted values: 1 to 31 for a Specific Day, 1 to 7 for a Day of the Week. */
					repeat_on_value?: string;
					/** Enter the end type. Accepted values: none, date, count. */
					ends_after_type?: string;
					/** Enter the end after value based on the end after type, as an ISO date or a positive integer. */
					ends_after_value?: string;
					/** Enter the skip type for scheduling on holidays. Accepted values: skip, execute, prepone, postpone. */
					skip_type?: string;
					/** Enter the users to be notified. */
					mail_to_user?: {
						/** Enter the ZPUIDs of the users to notify. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
						zpuid?: Array<string>;
					};
					/** Enter the duration type. */
					duration_type?: 'hours' | 'days';
					/** Enter the duration value. */
					no_of_duration?: number;
					/** Enter the field name, or leave it empty for a custom date based schedule. */
					field_name?: string;
					/** Enter the time when the date is taken from a field. */
					time?: string;
				};
				/** Scheduler details for schedule based recurrence. */
				scheduler_based?: {
					/** Enter the schedule name. */
					name?: string;
					/** Enter the schedule date and time in ISO 8601 format. */
					schedule_datetime?: string;
					/** Enter the repetition type of the schedule. Accepted values: once, hourly, daily, weekly, monthly, minute-based and yearly. */
					repetative_type?: string;
					/** Enter the time span for the specified repeat type. */
					time_span?: number;
					/** Enter the days of the week. For example, 1 for Monday and 7 for Sunday. */
					days_of_week?: Array<number>;
					/** Enter the months of the year. */
					months_of_year?: Array<number>;
					/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1 to 4 for the First to Fourth Week of the Month, 5 for the Last Week of the Month. */
					repeat_on_type?: number;
					/** Enter the repeat-on value based on the repeat-on type. Accepted values: 1 to 31 for a Specific Day, 1 to 7 for a Day of the Week. */
					repeat_on_value?: string;
					/** Enter the end type. Accepted values: none, date, count. */
					ends_after_type?: string;
					/** Enter the end after value based on the end after type, as an ISO date or a positive integer. */
					ends_after_value?: string;
					/** Enter the skip type for scheduling on holidays. Accepted values: skip, execute, prepone, postpone. */
					skip_type?: string;
					/** Enter the users to be notified. */
					mail_to_user?: {
						/** Enter the ZPUIDs of the users to notify. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
						zpuid?: Array<string>;
					};
					/** Enter the duration type. */
					duration_type?: 'hours' | 'days';
					/** Enter the duration value. */
					no_of_duration?: number;
					/** Enter the field name, or leave it empty for a custom date based schedule. */
					field_name?: string;
					/** Enter the time when the date is taken from a field. */
					time?: string;
				};
				/** Task properties to retain in each recurrence. */
				retain_config?: {
					/** Specify if comments should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					comments?: 'true' | 'false';
					/** Specify if the billing type should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					billing_type?: 'true' | 'false';
					/** Specify if followers should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					followers?: 'true' | 'false';
					/** Specify if the description should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					description?: 'true' | 'false';
					/** Specify if subtasks should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					subtasks?: 'true' | 'false';
					/** Specify if tags should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					tags?: 'true' | 'false';
					/** Specify if attachments should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					attachments?: 'true' | 'false';
					/** Specify if teams should be retained in the recurrence. Possible values are <code>true</code>,<code>false</code> */
					teams?: 'true' | 'false';
				};
			};
			/** Enter the Reminder details of the task */
			reminder?: {
				/** Specify when the reminder should be triggered. Accepted values: <code>none</code>, <code>daily</code>, <code>on</code>, <code>before</code>, <code>after</code>. */
				reminder_criteria: 'none' | 'daily' | 'on' | 'before' | 'after';
				/** Specify the date field the reminder is based on. */
				field_type?: string;
				/** Enter the custom date on which the reminder should trigger, in ISO 8601 date format. */
				custom_date?: string;
				/** Enter the number of days or hours. */
				no_of_duration?: string;
				/** Enter the time at which the reminder should trigger. */
				time?: string;
				/** Specify whether the duration is date or time based. */
				duration_type?: 'days' | 'hours';
				/** Enter the email template ID to notify users. */
				emailtemplate_id?: string;
				/** Enter the user details to notify. */
				reminder_notify_users: Array<{
					/** Enter the reminder notification type. */
					type: string;
					/** Enter the values based on the notification type. */
					values: Array<string>;
				}>;
			};
			/** Enter the Budget details of the task */
			budget_info?: {
				/** Enter the rate per hour. */
				rate_per_hour?: number;
				/** Enter the budget value. */
				budget?: string;
				/** Enter the budget threshold amount. An alert is triggered when the budget usage reaches this value. */
				threshold?: string;
				/** Enter the hourly budget value. */
				hourly_budget?: string;
				/** Enter the hourly budget threshold in <code>HH:MM</code> format. An alert is triggered when the logged hours reach this value. */
				hourly_budget_threshold?: string;
				/** Enter the revenue budget. */
				revenue_budget?: number;
				/** Enter the cost per hour. */
				cost_rate_per_hour?: number;
			};
		}>;
		/** Skip any mandatory fields. Accepted values: true or false */
		skip_mandatory_parameters?: boolean;
	};
	'tasks.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'tasks.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
	};
	'tasks.getTasksAttachments': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Id's of the project */
		project_task_map?: Record<string, ZohoProjectsJsonValue>;
	};
	'tasks.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
		/** Specify the filter criteria to apply to the task list. */
		filter?: {
			/** Enter the criteria information */
			criteria?: Array<{
				/** Enter the API name of the field to filter on. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module). */
				field_name?: string;
				/** Specify the operator used to compare the field against the specified value. For example, <code>is</code>, <code>is_not</code>, <code>contains</code>. */
				criteria_condition?: string;
				/** Enter one or more values to match against the filter field. */
				value?: Array<string>;
				/** Enter the module name */
				module_name?: 'tasklist' | 'milestone' | 'projects' | 'task' | 'phase';
			}>;
			/** Enter the logical pattern to combine the filter conditions. For example, <code>1 AND 2 OR 3</code>. */
			pattern?: string;
		};
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name). Fields you can sort by include <code>id</code>, <code>name</code>, <code>start_date</code>, <code>end_date</code>, <code>completion_percentage</code>, <code>created_time</code>, <code>last_modified_time</code>,… */
		sort_by?: string;
		/** Enter the custom view ID. You can obtain it from the [Get Task Custom Views API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) (the "id" field in the response). */
		view_id?: string;
		/** Enter the start date of the task */
		last_modified_time?: string;
	};
	'tasks.listV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
		/** Specify the filter criteria to apply to the task list. */
		filter?: {
			/** Enter the criteria information */
			criteria?: Array<{
				/** Enter the API name of the field to filter on. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module). */
				field_name?: string;
				/** Specify the operator used to compare the field against the specified value. For example, <code>is</code>, <code>is_not</code>, <code>contains</code>. */
				criteria_condition?: string;
				/** Enter one or more values to match against the filter field. */
				value?: Array<string>;
				/** Enter the module name */
				module_name?: 'tasklist' | 'milestone' | 'projects' | 'task' | 'phase';
			}>;
			/** Enter the logical pattern to combine the filter conditions. For example, <code>1 AND 2 OR 3</code>. */
			pattern?: string;
		};
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name). Fields you can sort by include <code>id</code>, <code>name</code>, <code>start_date</code>, <code>end_date</code>, <code>completion_percentage</code>, <code>created_time</code>, <code>last_modified_time</code>,… */
		sort_by?: string;
		/** Enter the custom view ID. */
		view_id?: string;
		/** Enter the start date of the task */
		last_modified_time?: string;
	};
	'tasks.makeAsTasklist': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the name of the task list */
		name: string;
		/** Enter the associated milestone ID. */
		milestone?: {
			/** Identifier of the milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
			id?: string;
		};
		/** Set the task list flag. Accepted values: <code>internal</code>,<code>external</code> . */
		flag?: 'internal' | 'external';
		/** Enter the status of the task list. */
		status?: 'active' | 'completed';
		/** Enter the tag details. */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
	};
	'tasks.moveTask': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Identifier of the target task list. You can obtain it from the [Get Task Lists API](task_lists#task_lists-get_all_project_task_lists) (the "id" field in the response). */
		target_tasklist_id?: string;
		/** Identifier of the target milestone. You can obtain it from the [Get Project Milestones API](phases#phases-get_project_phases) (the "id" field in the response). */
		target_milestone_id?: string;
		/** Status Mapping if status not available in the moved layout */
		status_mapping?: Array<{
			/** Enter the source status details to map from. */
			old_status?: {
				/** Identifier of the current status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
				/** Status Name */
				name?: string;
				/** status colour */
				color?: string;
				/** Specify the type of the status. Accepted values: <code>open</code>, <code>closed</code>. */
				type?: 'open' | 'closed';
			};
			/** Enter the destination status details to map to. */
			new_status?: {
				/** Identifier of the new status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
				id?: string;
				/** Status Name */
				name?: string;
				/** status colour */
				color?: string;
				/** Specify the type of the status. Accepted values: <code>open</code>, <code>closed</code>. */
				type?: 'open' | 'closed';
			};
		}>;
	};
	'tasks.reorderTasks': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the ID of the task before which this task should be placed. Provide only one of <code>before</code>, <code>after</code>, or <code>position</code>. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		before?: string;
		/** Enter the ID of the task after which this task should be placed. Provide only one of <code>before</code>, <code>after</code>, or <code>position</code>. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		after?: string;
		/** Relative placement of the task within the task list. Accepted values: <code>first</code> or <code>last</code>. Ignored if <code>before</code> or <code>after</code> is specified (those take precedence). Applies only to top-level tasks; has no effect on subtasks. If none of <code>before</code>,… */
		position?: 'first' | 'last';
	};
	'tasks.taskCountByProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Id of the Custom View You can obtain it from the [Get Task Custom Views API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) (the "id" field in the response). */
		view_id?: string;
		/** Specify the filter criteria to apply to the task count. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Specify the operator used to compare the field against the specified value. For example, <code>is</code>, <code>is_not</code>, <code>contains</code>. */
				criteria_condition?: string;
				/** Enter one or more values to match against the filter field. */
				value?: Array<string>;
				/** Enter the relative date conditions to apply to the filter. */
				relative_columns?: Array<{
					/** Enter the ID of the custom field. */
					cfid?: number;
					/** Enter the API name of the field. */
					field_name?: string;
					/** Enter the number of days or hours to add or subtract from the current date. */
					offset?: number;
					/** Specify the unit for the offset. Accepted values: days, hours */
					unit?: string;
					/** Specify the direction of the offset relative to the current date. Accepted values: before, after, add, subtract */
					prior?: string;
					/** Specify whether the relative date field should resolve to today. Accepted values: true, false */
					is_this_today?: boolean;
				}>;
			}>;
			/** Enter the logical pattern to combine the filter conditions. For example, <code>1 AND 2 OR 3</code>. */
			pattern?: string;
		};
		/** Enter the criteria. */
		criteria?: string;
	};
	'tasks.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
		task_id: string;
		/** Enter the task list details. Uses the general task list when task list details are not provided; the project must have a general task list or an exception is thrown. To create one, use the [Create Default Task List](task_lists#task_lists-create_default_tasklist) */
		tasklist?: {
			/** Unique, immutable identifier of the task within the specified project. You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			id?: string;
		};
		/** Enter parent task details if sub task is need to be created */
		parental_info?: {
			/** Parent task id of the sub task You can obtain it from the [Get Tasks API](tasks#tasks-get_tasks_by_project) (the "id" field in the response). */
			parent_task_id?: string;
		};
		/** Enter the task name */
		name?: string;
		/** Enter the task description */
		description?: string;
		/** Enter the task status details if not provided default open will be taken */
		status?: {
			/** Identifier of the status. You can obtain it from the [Get Global Statuses API](module_meta/modules#module_meta-modules-get_global_statuses). */
			id?: string;
		};
		/** Enter the task priority Possible values are <code>none</code>,<code>low</code>,<code>medium</code>,<code>high</code> */
		priority?: 'none' | 'low' | 'medium' | 'high';
		/** Enter the start date of the task in ISO 8601 format. Use <code>yyyy-MM-dd'T'HH:mm:ss'Z'</code> for UTC or <code>yyyy-MM-dd'T'HH:mm:ss[+|-]HH:mm</code> for other time zones. */
		start_date?: string;
		/** Enter the end date of the task in ISO 8601 format. Use <code>yyyy-MM-dd'T'HH:mm:ss'Z'</code> for UTC or <code>yyyy-MM-dd'T'HH:mm:ss[+|-]HH:mm</code> for other time zones. */
		end_date?: string;
		/** Enter the duration of the task */
		duration?: {
			/** Enter the task duration value */
			value: string;
			/** Enter the duration type Possible values are <code>days</code>,<code>hours</code> */
			type: 'days' | 'hours';
		};
		/** Enter the task completion percentage */
		completion_percentage?: number;
		/** Enter the billing type for the task Possible values are <code>none</code>,<code>billable</code>,<code>non_billable</code> */
		billing_type?: 'none' | 'billable' | 'non_billable';
		/** Enter the IDs of files to be uploaded You can obtain it from the [Get Project Attachments API](attachments#attachments-get_project_attachments) (the "attachment_id" field in the response). */
		attachments?: Array<string>;
		/** Enter the WorkDrive resource IDs of the files to associate. The WorkDrive resource ID is different from the attachment ID in Zoho Projects. You can pass up to 50 IDs. To get the thirdPartyId, refer to the [WorkDrive API](https://workdrive.zoho.com/apidocs/v1/filesfolders/uploadlargefile) User… */
		thirdparty_id?: Array<string>;
		/** Enter the task owner name and work details */
		owners_and_work?: {
			/** Enter the task owner name */
			owners?: Array<{
				/** Add task owner */
				add?: Array<{
					/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
					/** Enter the ZUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
					zuid?: string;
					/** Enter the E-Mail of the owner */
					email?: string;
					/** Enter the work hours allocated to the owner. The format depends on <code>work_type</code> and <code>unit</code>.</br> Standard: a string, <code>HH:MM</code> for <code>hours</code> or <code>hours_per_day</code>, or 0 to 100 for <code>%_per_day</code> or <code>%</code>.</br> Flexible: a JSON array… */
					work_values?: string;
				}>;
				/** Remove task owner */
				remove?: Array<{
					/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
					/** Enter the ZUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
					zuid?: string;
					/** Enter the E-Mail of the owner */
					email?: string;
				}>;
				/** Enter the ZPUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
				/** Enter the ZUID of the owner You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "zuid" field in the response). */
				zuid?: string;
				/** Enter the E-Mail of the owner */
				email?: string;
				/** Enter the work hours allocated to the owner. The format depends on <code>work_type</code> and <code>unit</code>.</br> Standard: a string, <code>HH:MM</code> for <code>hours</code> or <code>hours_per_day</code>, or 0 to 100 for <code>%_per_day</code> or <code>%</code>.</br> Flexible: a JSON array… */
				work_values?: string;
			}>;
			/** Enter the work hours type Accepted values: <code>flexible</code>,<code>standard</code> */
			work_type?: 'flexible' | 'standard';
			/** Specify the unit for work hours. Accepted values depend on <code>work_type</code>. For <code>standard</code>: <code>hours</code>, <code>hours_per_day</code>, <code>%_per_day</code>. For <code>flexible</code>: <code>hours</code>, <code>%</code>. */
			unit?: string;
			/** Specify whether to copy the task duration Accepted values: <code>true</code>,<code>false</code> */
			copy_task_duration?: 'true' | 'false';
			/** Specify whether to update user work with latest business hours. Accepted values: <code>true</code>,<code>false</code> */
			refresh_business_hours?: 'true' | 'false';
		};
		/** Enter the tags for the task */
		tags?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the tag to associate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the tag to dissociate. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the tag. You can obtain it from the [Get Project Tags API](tags/project_tags#tags-project_tags-get_project_tags) (the "id" field in the response). */
			id?: string;
		}>;
		/** Add or remove teams associated with the task */
		teams?: Array<{
			/** Enter the resource for the entity. */
			add?: Array<{
				/** Identifier of the team to associate. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
				id?: string;
			}>;
			/** Enter the resource for the entity. */
			remove?: Array<{
				/** Identifier of the team to dissociate. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
				id?: string;
			}>;
			/** Identifier of the team. You can obtain it from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) (the "id" field in the response). */
			id?: string;
		}>;
		/** Enter the recurrence details for the task. To remove recurrence from the task, pass an empty object. */
		recurrence?: {
			/** Enter the recurrence frequency Possible values are <code>none</code>,<code>daily</code>,<code>weekly</code>,<code>monthly</code>,<code>yearly</code>,<code>after</code> */
			frequency?: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'after';
			/** Enter the recurrence interval */
			interval?: number;
			/** Specify when the recurrence ends (eg, after a certain number of occurrences) */
			end_after_occurrences?: string;
			/** Specify if the recurrence should adjust to the previous business day Possible values are <code>true</code>,<code>false</code> */
			set_to_previous_businessday?: 'true' | 'false';
			/** Specify if the next recurrence should trigger after task closure Possible values are <code>true</code>,<code>false</code> */
			next_recurrence_after_close?: 'true' | 'false';
			/** Specify when the next recurrence should be triggered. Accepted values: <code>on_schedule</code>, <code>on_complete</code>, <code>first_to_occur</code>. */
			trigger_type?: 'on_schedule' | 'on_complete' | 'first_to_occur';
			/** Enter the schedule details for date-based recurrence. Provide either <code>date_based</code> or <code>scheduler_based</code>, not both. */
			date_based?: {
				/** Enter the schedule name. */
				name?: string;
				/** Enter the schedule date and time. */
				schedule_datetime?: string;
				/** Enter the repetition type of the schedule Accepted values:once, hourly, daily, weekly, monthly, minute-based and yearly. */
				repetative_type?: 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';
				/** Enter the time span for the specified repeat type. */
				time_span?: number;
				/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
				days_of_week?: Array<string>;
				/** Enter the months of the year on which the recurrence should run. For example, 1 for January and 12 for December. */
				months_of_year?: Array<string>;
				/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1 to 4 for First to Fourth Week of Month, 5 for Last Week of Month. */
				repeat_on_type?: number;
				/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1 to 31, for Day of Week: 1 to 7. */
				repeat_on_value?: string;
				/** Enter the end type. Accepted values: none, date, count. */
				ends_after_type?: 'none' | 'date' | 'count';
				/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
				ends_after_value?: string;
				/** Enter the skip type for scheduling on holidays. Accepted values: skip, execute, prepone, postpone. */
				skip_type?: 'skip' | 'execute' | 'prepone' | 'postpone';
				mail_to_user?: {
					/** zpuids You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: Array<string>;
				};
				/** Enter the duration type. */
				duration_type?: 'hours' | 'days';
				/** Enter the duration value. */
				no_of_duration?: number;
				/** Enter the field name or empty for custom date based scheduler. */
				field_name?: string;
				/** If user gives time and date taken from fields then pass this. */
				time?: string;
			};
			/** Enter the schedule details for time-based recurrence. Provide either <code>date_based</code> or <code>scheduler_based</code>, not both. */
			scheduler_based?: {
				/** Enter the schedule name. */
				name?: string;
				/** Enter the schedule date and time. */
				schedule_datetime?: string;
				/** Enter the repetition type of the schedule Accepted values:once, hourly, daily, weekly, monthly, minute-based and yearly. */
				repetative_type?: 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';
				/** Enter the time span for the specified repeat type. */
				time_span?: number;
				/** Enter the days of the week. E.g: 1 for Monday, 7 for Sunday. */
				days_of_week?: Array<string>;
				/** Enter the months of the year on which the recurrence should run. For example, 1 for January and 12 for December. */
				months_of_year?: Array<string>;
				/** Enter the repeat-on type. Accepted values: 0 for Specific Day, 1 to 4 for First to Fourth Week of Month, 5 for Last Week of Month. */
				repeat_on_type?: number;
				/** Enter the repeat-on value based on the repeat-on type. Accepted values: For Specific Day: 1 to 31, for Day of Week: 1 to 7. */
				repeat_on_value?: string;
				/** Enter the end type. Accepted values: none, date, count. */
				ends_after_type?: 'none' | 'date' | 'count';
				/** Enter the end after value based on the end after type in ISO format or enter a positive integer. */
				ends_after_value?: string;
				/** Enter the skip type for scheduling on holidays. Accepted values: skip, execute, prepone, postpone. */
				skip_type?: 'skip' | 'execute' | 'prepone' | 'postpone';
				mail_to_user?: {
					/** zpuids You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: Array<string>;
				};
				/** Enter the duration type. */
				duration_type?: 'hours' | 'days';
				/** Enter the duration value. */
				no_of_duration?: number;
				/** Enter the field name or empty for custom date based scheduler. */
				field_name?: string;
				/** If user gives time and date taken from fields then pass this. */
				time?: string;
			};
			/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
			retain_comments?: 'true' | 'false';
			/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
			retain_subtasks?: 'true' | 'false';
			/** Specify which task properties should be carried over to the next occurrence. */
			retain_config?: {
				/** Specify if comments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				comments?: 'true' | 'false';
				/** Specify if billing type should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				billing_type?: 'true' | 'false';
				/** Specify if followers should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				followers?: 'true' | 'false';
				/** Specify if description should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				description?: 'true' | 'false';
				/** Specify if subtasks should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				subtasks?: 'true' | 'false';
				/** Specify if tags should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				tags?: 'true' | 'false';
				/** Specify if attachments should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				attachments?: 'true' | 'false';
				/** Specify if teams should be retained in the recurrence Possible values are <code>true</code>,<code>false</code> */
				teams?: 'true' | 'false';
			};
		};
		/** Enter the Reminder details of the task */
		reminder?: {
			/** Specify when the reminder should be triggered. Accepted values: <code>none</code>, <code>daily</code>, <code>on</code>, <code>before</code>, <code>after</code>. */
			reminder_criteria: 'none' | 'daily' | 'on' | 'before' | 'after';
			/** Specify the date field the reminder is based on. */
			field_type?: string;
			/** Enter the custom date on which the reminder should trigger, in ISO 8601 date format. */
			custom_date?: string;
			/** Enter the number of days or hours. */
			no_of_duration?: string;
			/** Enter the reminder time. */
			time?: string;
			/** Specify whether the duration is date or time based. */
			duration_type?: 'days' | 'hours';
			/** Enter the email template ID to notify users. */
			emailtemplate_id?: string;
			/** Enter the user details to notify. */
			reminder_notify_users: Array<{
				/** Enter the reminder notification type. */
				type: string;
				/** Enter the values based on the notification type. */
				values: Array<string>;
			}>;
		};
		/** Enter the Budget details of the task */
		budget_info?: {
			/** Enter the rate per hour. */
			rate_per_hour?: number;
			/** Enter the budget value. */
			budget?: string;
			/** Enter the budget threshold amount. An alert is triggered when the budget usage reaches this value. */
			threshold?: string;
			/** Enter the hourly budget value. */
			hourly_budget?: string;
			/** Enter the hourly budget threshold in <code>HH:MM</code> format. An alert is triggered when the logged hours reach this value. */
			hourly_budget_threshold?: string;
			/** Enter the revenue budget. */
			revenue_budget?: number;
			/** Enter the cost per hour. */
			cost_rate_per_hour?: number;
		};
		/** Enter the color of the task. */
		color?: string;
		/** Enter the value for a task custom field. Replace `<field_name>` with the custom field's API name in snake_case, as listed in the [Custom Fields Guide](/guides/custom-fields). Note: The type is shown as `String` by default since most basic custom fields accept string values. The actual expected… */
		'<field_name>'?: string;
		/** Specify whether to forcefully remove the lag from task dependencies. Accepted values: <code>true</code>, <code>false</code>. */
		remove_dependency_lag?: boolean;
	};
	'tasks.uploadPdfLogo': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		uploadlogo?: FileInput;
	};
	'teamFolder.associateTeamFoldersToTheProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the Zoho WorkDrive IDs of the team folders to associate with the project. You can obtain them from the Zoho WorkDrive API. */
		workdrive_team_folder_ids: Array<string>;
		/** Enter the Zoho WorkDrive IDs of the folders to associate with the project. You can obtain them from the Zoho WorkDrive API. */
		workdrive_folder_ids?: Array<string>;
		/** Enter the permission details for the team folder.</br>To get the default team folder permissions, use the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		user_permissions: Array<{
			/** Enter the role, user details, and profile details to add for the team folder. */
			add?: Array<{
				/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to add. */
				users?: Array<{
					/** Enter the ZPUID of the user to associate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to add. */
				profiles?: Array<{
					/** Enter the ID of the profile to associate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the role, user details, and profile details to remove from the team folder. */
			remove?: Array<{
				/** Enter the Zoho WorkDrive role to remove. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to remove. */
				users?: Array<{
					/** Enter the ZPUID of the user to disassociate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to remove. */
				profiles?: Array<{
					/** Enter the ID of the profile to disassociate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
			workdrive_role?: string;
			/** Enter the user details. */
			users?: Array<{
				/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
			}>;
			/** Enter the profile details. */
			profiles?: Array<{
				/** Enter the ID of the profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			}>;
		}>;
	};
	'teamFolder.createProjectTeamFolder': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the name of the team folder. */
		name: string;
		/** Enter the description of the team folder. */
		description?: string;
		/** Enter the permission details for the team folder.</br>To get the default team folder permissions, use the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		user_permissions: Array<{
			/** Enter the role, user details, and profile details to add for the team folder. */
			add?: Array<{
				/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to add. */
				users?: Array<{
					/** Enter the ZPUID of the user to associate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to add. */
				profiles?: Array<{
					/** Enter the ID of the profile to associate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the role, user details, and profile details to remove from the team folder. */
			remove?: Array<{
				/** Enter the Zoho WorkDrive role to remove. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to remove. */
				users?: Array<{
					/** Enter the ZPUID of the user to disassociate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to remove. */
				profiles?: Array<{
					/** Enter the ID of the profile to disassociate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
			workdrive_role?: string;
			/** Enter the user details. */
			users?: Array<{
				/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
			}>;
			/** Enter the profile details. */
			profiles?: Array<{
				/** Enter the ID of the profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			}>;
		}>;
	};
	'teamFolder.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a teamfolder. Obtained from the [Get Project Team Folder Details API](documents/team_folder#documents-team_folder-get_project_team_folder_settings) - the "id" field in the response corresponds to teamfolder_id. */
		teamfolder_id: string;
	};
	'teamFolder.disassociateTeamFolder': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a teamfolder. Obtained from the [Get Project Team Folder Details API](documents/team_folder#documents-team_folder-get_project_team_folder_settings) - the "id" field in the response corresponds to teamfolder_id. */
		teamfolder_id: string;
	};
	'teamFolder.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a teamfolder. Obtained from the [Get Project Team Folder Details API](documents/team_folder#documents-team_folder-get_project_team_folder_settings) - the "id" field in the response corresponds to teamfolder_id. */
		teamfolder_id: string;
	};
	'teamFolder.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a teamfolder. Obtained from the [Get Project Team Folder Details API](documents/team_folder#documents-team_folder-get_project_team_folder_settings) - the "id" field in the response corresponds to teamfolder_id. */
		teamfolder_id: string;
		/** Enter the permission details for the team folder.</br>To get the default team folder permissions, use the [Get Project Team Folder Details API](documents#documents-get_project_team_folder_details) */
		user_permissions: Array<{
			/** Enter the role, user details, and profile details to add for the team folder. */
			add?: Array<{
				/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to add. */
				users?: Array<{
					/** Enter the ZPUID of the user to associate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to add. */
				profiles?: Array<{
					/** Enter the ID of the profile to associate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the role, user details, and profile details to remove from the team folder. */
			remove?: Array<{
				/** Enter the Zoho WorkDrive role to remove. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
				workdrive_role?: string;
				/** Enter the user details to remove. */
				users?: Array<{
					/** Enter the ZPUID of the user to disassociate. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
					zpuid?: string;
				}>;
				/** Enter the profile details to remove. */
				profiles?: Array<{
					/** Enter the ID of the profile to disassociate. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
					id?: string;
				}>;
			}>;
			/** Enter the Zoho WorkDrive role to assign. </br>Accepted values: admin, organizer, editor, commenter, viewer. */
			workdrive_role?: string;
			/** Enter the user details. */
			users?: Array<{
				/** Enter the ZPUID of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
				zpuid?: string;
			}>;
			/** Enter the profile details. */
			profiles?: Array<{
				/** Enter the ID of the profile. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			}>;
		}>;
	};
	'teams.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the name of the team. */
		name: string;
		/** Enter the IDs of the projects. */
		project_ids: {
			/** Enter the IDs of the projects to associate with the team. */
			add?: Array<string>;
			/** Enter the IDs to dissociate. */
			remove?: Array<string>;
		};
		/** Enter the IDs of the users. */
		user_ids: {
			/** Enter the IDs of the users to add to the team. */
			add?: Array<string>;
			/** Enter the IDs to dissociate. */
			remove?: Array<string>;
		};
		/** Enter the ID of the team lead. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		lead: string;
		/** Enter the team's email address. */
		email?: string;
		/** Specify whether to notify the users.</br> <b>Accepted values</b>: <code>true</code>,<code>false</code> */
		notify?: 'true' | 'false';
		/** Enter thirdparty record details. */
		thirdparty?: {
			/** ThirdParty module ID */
			tp_module_id?: string;
			/** ThirdParty entity details */
			entity: {
				/** ThirdParty record/entity id You can obtain it from the [Get Records API](custom_module_records#custom_module_records-get_entities_list) (the "id" field in the response). */
				id: string;
				/** ThirdParty record/entity name */
				name: string;
			};
		};
	};
	'teams.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a team. Obtained from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) - the "id" field in the response corresponds to team_id. */
		team_id: string;
	};
	'teams.getTeamUsers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the team IDs. You can obtain it from the [Get Teams API](teams#teams-get_team_details) (the "id" field in the response). */
		team_ids?: Array<string>;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the time to retrieve users added to the teams at or after this time. */
		last_modified_time?: string;
	};
	'teams.getTeamsProjects': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the team IDs. You can obtain it from the [Get Teams API](teams#teams-get_team_details) (the "id" field in the response). */
		team_ids?: Array<string>;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the time to retrieve projects associated with the teams at or after this time. */
		last_modified_time?: string;
	};
	'teams.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the team ID. */
		id?: string;
		/** Enter a search term to filter teams by name. */
		search_term?: string;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the last modified time to retrieve teams created or modified at or after this time. */
		last_modified_time?: string;
		/** Enter the sort order.</br> <b>Accepted values</b>: <code>ASC(field_name)</code> or <code>DESC(field_name)</code> */
		sort_by?: string;
	};
	'teams.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a team. Obtained from the [Get Project Teams API](teams/project_teams#teams-project_teams-get_projects_teams) - the "id" field in the response corresponds to team_id. */
		team_id: string;
		/** Enter the name of the team. */
		name?: string;
		/** Enter the project IDs to update the team's project associations. */
		project_ids?: {
			/** Enter the IDs of the projects to associate with the team. */
			add?: Array<string>;
			/** Enter the IDs of the projects to dissociate from the team. */
			remove?: Array<string>;
		};
		/** Enter the user IDs to update the team's member associations. */
		user_ids?: {
			/** Enter the IDs of the users to add to the team. */
			add?: Array<string>;
			/** Enter the IDs of the users to remove from the team. */
			remove?: Array<string>;
		};
		/** Enter the ID of the team lead. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		lead?: number;
		/** Enter the team's email address. */
		email?: string;
		/** Specify whether to notify the users.</br> <b>Accepted values</b>: <code>true</code>,<code>false</code> */
		notify?: 'true' | 'false';
	};
	'timeLogOperations.addTimeLog': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the log name. */
		log_name?: string;
		/** Enter the date to add Log. */
		date: string;
		/** Enter the billing status of the time log. Accepted values: Billable, Non Billable */
		bill_status: string;
		/** Enter the log hours. */
		hours?: string;
		/** Enter the additional information for the log. */
		notes?: string;
		/** Enter the ZPUID of the owner. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		owner_zpuid?: string;
		/** Enter the ZPUID of the approver. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		approver?: string;
		/** Enter the start time of the time log. Accepted values: 12-hour (with AM/PM), 12-hour (without AM/PM), or 24-hour formats. Example: 11:59 PM */
		start_time?: string;
		/** Enter the end time of the time log. Accepted values: 12-hour (with AM/PM), 12-hour (without AM/PM), or 24-hour formats. Example: 11:59 PM */
		end_time?: string;
		/** Enter the details of the module. */
		module: {
			/** Enter the module ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
			id?: string;
			/** Enter the log type. Accepted values: task, issue, and general */
			type: 'task' | 'issue' | 'general';
		};
		/** Enter the details of the custom fields. */
		custom_fields?: {
			UDF_LONG_Timesheet?: number;
			/** Identifier of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			UDF_USER_Timesheet?: number;
			UDF_CHAR_Timesheet?: string;
			UDF_TEXT_Timesheet?: string;
			UDF_ENCRYPT_Timesheet?: string;
			UDF_DATE_Timesheet?: string;
			UDF_DOUBLE_Timesheet?: string;
			UDF_DECIMAL_Timesheet?: string;
			UDF_BOOLEAN_Timesheet?: 'true' | 'false';
			UDF_ENTITY_Timesheet?: string;
		};
		/** Enter Zoho Sprints Log ID. This identifier is owned by Zoho Sprints; obtain it from the Zoho Sprints API. */
		sprints_logid?: string;
		/** Enter the approval status of the time log. Accepted values: Approved, Unapproved, Rejected */
		status?: string;
		/** Enter the Cost Per Hour. */
		cost_rate_per_hour?: number;
		/** Specify whether the time log is added from a timer. Accepted values: true or false */
		for_timer?: boolean;
	};
	'timeLogOperations.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a log. Obtained from the [Get Project Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_project_time_logs) - the "id" field in the response corresponds to log_id. */
		log_id: string;
		/** Enter the module type. Accepted values: task, issue, general */
		module: 'task' | 'issue' | 'general';
	};
	'timeLogOperations.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a log. Obtained from the [Get Project Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_project_time_logs) - the "id" field in the response corresponds to log_id. */
		log_id: string;
		/** Type </br>Available Types are <code>task</code>,<code>issue</code>,<code>general</code> */
		type: 'task' | 'issue' | 'general';
	};
	'timeLogOperations.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a log. Obtained from the [Get Project Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_project_time_logs) - the "id" field in the response corresponds to log_id. */
		log_id: string;
		/** Enter the log name. */
		log_name?: string;
		/** Enter the date to update the log. */
		date?: string;
		/** Enter the billing status of the time log. Accepted values: Billable, Non Billable */
		bill_status?: string;
		/** Enter the approval status of the time log. Accepted values: Approved, Unapproved, Rejected */
		approval_status?: string;
		/** Enter the log hours. */
		hours?: string;
		/** Enter the additional information for the log. */
		notes?: string;
		/** Enter the ZPUID of the owner. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		owner_zpuid?: string;
		/** Enter the ZPUID of the approver. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		approver?: string;
		/** Enter the start time of the time log. Accepted values: 12-hour (with AM/PM), 12-hour (without AM/PM), or 24-hour formats. Example: 11:59 PM */
		start_time?: string;
		/** Enter the end time of the time log. Accepted values: 12-hour (with AM/PM), 12-hour (without AM/PM), or 24-hour formats. Example: 11:59 PM */
		end_time?: string;
		/** Enter the details of the module. */
		module: {
			/** Enter the module ID. You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
			id?: string;
			/** Enter the log type. Accepted values: task, issue, and general */
			type: 'task' | 'issue' | 'general';
		};
		/** Enter the details of the custom fields. */
		custom_fields?: {
			UDF_LONG_Timesheet?: number;
			/** Identifier of the user. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
			UDF_USER_Timesheet?: number;
			UDF_CHAR_Timesheet?: string;
			UDF_TEXT_Timesheet?: string;
			UDF_ENCRYPT_Timesheet?: string;
			UDF_DATE_Timesheet?: string;
			UDF_DOUBLE_Timesheet?: string;
			UDF_DECIMAL_Timesheet?: string;
			UDF_BOOLEAN_Timesheet?: 'true' | 'false';
			UDF_ENTITY_Timesheet?: string;
		};
		/** Enter additional time entry details to log alongside the main entry. */
		extra_data?: {
			start_time?: string;
			end_time?: string;
			notes?: string;
		};
		/** Enter the Cost Per Hour. */
		cost_rate_per_hour?: number;
		/** Specify whether the time log is saved as a draft. Accepted values: true or false */
		is_draft?: 'true' | 'false';
	};
	'timeLogs.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of a new. */
		new_id: string;
		/** Type </br>Available Types are <code>task</code>,<code>issue</code>,<code>general</code> */
		type: 'task' | 'issue' | 'general';
	};
	'timers.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a timer. Obtained from the [Get Running Timers API](time_logs/timers#time_logs-timers-retrieve_running_timers_zoho_projects_portal) - the "id" field in the response corresponds to timer_id. */
		timer_id: string;
	};
	'timers.editTimerNotesByLogId': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the timesheet (timelog group). */
		timesheet_id: string;
		/** Enter the timer information. */
		updated_notes?: string;
		/** Enter the position order of the notes. E.g. 1, 2, 3. */
		notes_pos?: number;
		work_item_type: 'task' | 'issue';
	};
	'timers.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of the timesheet (timelog group). */
		timesheet_id: string;
		work_item_type: 'task' | 'issue';
	};
	'timers.pauseARunningTimerInTheZohoProjectsPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a timer. Obtained from the [Get Running Timers API](time_logs/timers#time_logs-timers-retrieve_running_timers_zoho_projects_portal) - the "id" field in the response corresponds to timer_id. */
		timer_id: string;
		/** Enter the timer information. */
		notes?: string;
		/** Enter the module type. E.g., task,issue,general. */
		type?: 'task' | 'issue' | 'general';
		/** Enter the log ID. You can obtain it from the [Get Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_time_logs) (the "id" field in the response). */
		log_id?: string;
		/** Enter the entity ID */
		entity_id?: string;
	};
	'timers.pushGenericTimersNotification': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		notification_for?: string;
		notification_content?: string;
		notification_action?: string;
	};
	'timers.resumeAPausedTimerInTheZohoProjectsPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a timer. Obtained from the [Get Running Timers API](time_logs/timers#time_logs-timers-retrieve_running_timers_zoho_projects_portal) - the "id" field in the response corresponds to timer_id. */
		timer_id: string;
		/** Enter the timer information. */
		notes?: string;
		/** Enter the module type. E.g., task,issue,general. */
		type?: 'task' | 'issue' | 'general';
		/** Enter the log ID. You can obtain it from the [Get Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_time_logs) (the "id" field in the response). */
		log_id?: string;
		/** Enter the entity ID */
		entity_id?: string;
	};
	'timers.retrieveRunningTimersZohoProjectsPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the timer type. Available timer types are all|generic|task|issue|empty */
		type?: 'all' | 'generic' | 'task' | 'issue' | 'empty';
		/** Specify whether to retrieve timers of all users. Accepted values: true or false. */
		for_all?: string;
		/** Specify whether to retrieve timers of archived projects. Accepted values: true or false. */
		include_archived_projects?: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the number of records to retrieve. */
		range?: number;
		/** Enter the timer ID or entity ID to filter results. When provided, only the current user's timer for that ID is retrieved. */
		entity_id?: number;
	};
	'timers.startANewTimerForAModule': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the ID of the entity to start a timer for */
		entity_id?: string;
		/** Enter the project ID You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
		/** Specify the module ID You can obtain it from the [Get Modules API](module_meta/modules#module_meta-modules-get_modules) (the "id" field in the response). */
		module_id?: string;
		/** Specify whether to check for existing timers. Accepted values: true or false. */
		check_existing_timers?: 'true' | 'false';
		/** Enter the module name of the entity. Accepted values: tasks, bugs. Not required if module_id is provided or for a generic timer. */
		module_name?: 'tasks' | 'bugs';
	};
	'timers.stopARunningTimerInTheZohoProjectsPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a timer. Obtained from the [Get Running Timers API](time_logs/timers#time_logs-timers-retrieve_running_timers_zoho_projects_portal) - the "id" field in the response corresponds to timer_id. */
		timer_id: string;
		/** Enter the ID of the work item to be associated with the time log. */
		item_id?: string;
		/** Enter the log name */
		log_name?: string;
		/** Enter the date to add log. If not specified, the value is automatically set based on timer created time. */
		date?: string;
		/** Enter the log ID You can obtain it from the [Get Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_time_logs) (the "id" field in the response). */
		log_id?: string;
		/** Enter the project ID You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
		/** Enter the log type. Accepted values: task, issue, and general. */
		type?: string;
		/** Enter the log hours. If not specified, the value is automatically set based on total time spent. */
		hours?: string;
		/** Enter the start time. If not specified, the value is automatically set based on timer created time. */
		start_time?: string;
		/** Enter the end time. If not specified, the value is automatically set based on stop api initiation time. */
		end_time?: string;
		/** Enter the additional information for the log */
		notes?: string;
		/** Specify the billing status of the time log. Accepted values: Billable, Non Billable. If not specified, the value is automatically set based on the billing configuration of the associated project. */
		bill_status?: string;
		force_allow?: {
			/** Option to skip the time log overlap restriction */
			overlap?: boolean;
		};
		/** Enter the ZPUID of the approver.<br>If not specified, the value is automatically set based approval configuration. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		approver?: number;
	};
	'timesheetReports.getTimeLogClientReport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the index of the record */
		index?: number;
		/** Enter the number of records to retrieve. */
		range?: number;
		/** Type of view</br> Available view types are <code>day</code>,<code>week</code>,<code>month</code>,<code>customdate</code>,<code>fullreport</code> */
		view_type?: 'day' | 'week' | 'month' | 'customdate' | 'fullreport';
		/** Enter the start date. */
		start_date: string;
		/** Enter the end date. */
		end_date?: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Project Id Detials */
			project?: Array<string>;
			/** Asignee Details */
			assignee?: Array<string>;
			/** Bill Type */
			billtype?: Array<string>;
			/** approval type */
			approvaltype?: Array<string>;
			/** period of the timesheet */
			tsheetperiod?: Array<string>;
			/** client company details */
			clientcompany?: Array<string>;
			/** Cotent Information */
			content?: Array<string>;
			/** Invoice Status */
			invoicestatus?: Array<string>;
			/** user groups */
			usergroups?: Array<string>;
			/** Criteria Details */
			criteria?: Array<{
				/** Name of the field */
				field_name?: string;
				/** Custom field */
				custom_feild?: string;
				/** Type of custom field */
				field_type?: string;
				/** Criteria condition details */
				criteria_condition?: string;
				/** Criteria Condition Value */
				value?: Array<string>;
			}>;
			/** Pattern Details */
			pattern?: string;
			/** Custom Field char Type */
			UDF_CHAR_Timesheet?: Array<string>;
			/** Custom Field user Type */
			UDF_USER_Timesheet?: Array<string>;
			/** Custom Field long Type */
			UDF_LONG_Timesheet?: Array<string>;
			/** Custom Field date Type */
			UDF_DATE_Timesheet?: Array<string>;
			/** Custom Field double Type */
			UDF_DOUBLE_Timesheet?: Array<string>;
			/** Custom Field text Type */
			UDF_TEXT_Timesheet?: Array<string>;
			/** Custom Field encrypt Type */
			UDF_ENCRYPT_Timesheet?: Array<string>;
		};
		/** Enter the custom view ID. */
		view_id?: string;
	};
	'timesheetReports.getTimeLogProjectReport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the number of records to retrieve. */
		range?: number;
		/** Type of view</br>Available view types are <code>day</code>,<code>week</code>,<code>month</code>,<code>customdate</code>,<code>fullreport</code> */
		view_type?: 'day' | 'week' | 'month' | 'customdate' | 'fullreport';
		/** Enter the start date. */
		start_date: string;
		/** Enter the end date. */
		end_date?: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Project Id Detials */
			project?: Array<string>;
			/** Asignee Details */
			assignee?: Array<string>;
			/** Bill Type */
			billtype?: Array<string>;
			/** approval type */
			approvaltype?: Array<string>;
			/** period of the timesheet */
			tsheetperiod?: Array<string>;
			/** client company details */
			clientcompany?: Array<string>;
			/** Cotent Information */
			content?: Array<string>;
			/** Invoice Status */
			invoicestatus?: Array<string>;
			/** user groups */
			usergroups?: Array<string>;
			/** Criteria Details */
			criteria?: Array<{
				/** Name of the field */
				field_name?: string;
				/** Custom field */
				custom_feild?: string;
				/** Type of custom field */
				field_type?: string;
				/** Criteria condition details */
				criteria_condition?: string;
				/** Criteria Condition Value */
				value?: Array<string>;
			}>;
			/** Pattern Details */
			pattern?: string;
			/** Custom Field char Type */
			UDF_CHAR_Timesheet?: Array<string>;
			/** Custom Field user Type */
			UDF_USER_Timesheet?: Array<string>;
			/** Custom Field long Type */
			UDF_LONG_Timesheet?: Array<string>;
			/** Custom Field date Type */
			UDF_DATE_Timesheet?: Array<string>;
			/** Custom Field double Type */
			UDF_DOUBLE_Timesheet?: Array<string>;
			/** Custom Field text Type */
			UDF_TEXT_Timesheet?: Array<string>;
			/** Custom Field encrypt Type */
			UDF_ENCRYPT_Timesheet?: Array<string>;
		};
	};
	'timesheetReports.getTimeLogReportCount': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the report type.</br> Accepted values: <code>user</code>,<code>module</code> */
		report_type: 'user' | 'module';
		/** Enter the view type.</br> Accepted values: <code>day</code>,<code>week</code>,<code>month</code> */
		view_type?: 'day' | 'week' | 'month';
		/** Enter the start date.</br> Format: YYYY-MM-DD */
		start_date?: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the project IDs */
			project?: Array<string>;
			/** Enter the ZPUID IDs */
			assignee?: Array<string>;
			/** Enter the billing types */
			billtype?: Array<string>;
			/** Enter the approval types */
			approvaltype?: Array<string>;
			/** Enter the period of the time log */
			tsheetperiod?: Array<string>;
			/** Enter the client company details */
			clientcompany?: Array<string>;
			/** Enter the time log information */
			content?: Array<string>;
			/** Enter the invoice status */
			invoicestatus?: Array<string>;
			/** Enter user groups */
			usergroups?: Array<string>;
			/** Enter criteria details */
			criteria?: Array<{
				/** Enter the custom field ID */
				cfid?: string;
				/** Enter the field name */
				field_name?: string;
				/** Enter the custom field name */
				custom_field?: string;
				/** Enter the custom field type */
				field_type?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria condition value */
				value?: Array<string>;
				/** Enter relative column details */
				relative_columns?: Array<{
					/** Enter the custom field ID */
					cfid?: string;
					/** Enter the time (hours/days) that has to be added or subtracted from the current date */
					offset?: number;
					/** Enter the unit (days, hours) */
					unit?: 'days' | 'hours';
					/** Specify whether the criteria should be applied before or after the current date */
					prior?: 'before' | 'after' | 'add' | 'subtract';
				}>;
			}>;
			/** Enter the pattern details */
			pattern?: string;
			/** Enter the single-line custom field name. <br> Please provide the single-line field name used during creation */
			cf_single_line?: Array<string>;
			/** Enter the user picklist custom field name */
			cf_user_picklist?: Array<string>;
			/** Enter the numeric custom field name. <br> Please provide the numeric field name used during creation */
			cf_number?: Array<string>;
			/** Enter the date custom field name. <br> Please provide the date field name used during creation */
			cf_date?: Array<string>;
			/** Enter the decimal custom field name. <br> Please provide the decimal field name used during creation */
			cf_decimal?: Array<string>;
			/** Enter the multi-line text custom field name. <br> Please provide the multi-line text field name used during creation */
			cf_multi_line?: Array<string>;
			/** Enter the email custom field name. <br> Please provide the email field name used during creation */
			cf_email?: Array<string>;
		};
		/** Enter the custom view ID. */
		view_id?: string;
		/** Enter the project ID to get report count for a specific project. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: string;
		/** Custom date range for report */
		custom_range?: {
			/** Start date of custom range.</br> Format: YYYY-MM-DD */
			start_date?: string;
			/** End date of custom range.</br> Format: YYYY-MM-DD */
			end_date?: string;
		};
		/** Decides whether the count is of dependant entities. When false, the count is of the entity the report paginates by: users for the user report, projects for the portal level module report. */
		is_module_based_pagination?: boolean;
	};
	'timesheetReports.getTimeLogReportForPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Report Type</br> Available Report Type are <code>user</code>,<code>module</code> */
		report_type: 'user' | 'module';
		/** Type of view</br> Available View Type are regex */
		view_type?: 'day' | 'week' | 'month';
		/** Enter the start date. */
		start_date?: string;
		/** Enter the filter criteria to narrow down the report results. */
		filter?: {
			/** Enter the IDs of the projects to filter the report. */
			project?: Array<string>;
			/** Enter the ZPUID of the assignees to filter the report. */
			assignee?: Array<string>;
			/** Enter the billing types to filter the report. */
			billtype?: Array<string>;
			/** Enter the approval types to filter the report. */
			approvaltype?: Array<string>;
			/** Enter the time log periods to filter the report. */
			tsheetperiod?: Array<string>;
			/** Enter the client company IDs to filter the report. */
			clientcompany?: Array<string>;
			/** Enter the time log content to filter the report. */
			content?: Array<string>;
			/** Enter the invoice statuses to filter the report. */
			invoicestatus?: Array<string>;
			/** Enter the user group IDs to filter the report. */
			usergroups?: Array<string>;
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Name of the field */
				field_name?: string;
				/** Custom field */
				custom_feild?: string;
				/** Type of custom field */
				field_type?: string;
				/** Enter the condition for the criteria (for example: equals, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern to combine filter conditions (for example: 1 AND 2). */
			pattern?: string;
			/** Custom Field char Type */
			UDF_CHAR_Timesheet?: Array<string>;
			/** Custom Field user Type */
			UDF_USER_Timesheet?: Array<string>;
			/** Custom Field long Type */
			UDF_LONG_Timesheet?: Array<string>;
			/** Custom Field date Type */
			UDF_DATE_Timesheet?: Array<string>;
			/** Custom Field double Type */
			UDF_DOUBLE_Timesheet?: Array<string>;
			/** Custom Field text Type */
			UDF_TEXT_Timesheet?: Array<string>;
			/** Custom Field encrypt Type */
			UDF_ENCRYPT_Timesheet?: Array<string>;
		};
		/** Enter the ID of the custom view to apply to the report. */
		view_id?: string;
		/** Custom date range for report */
		custom_range?: {
			/** Enter the start date of the custom range. Format: YYYY-MM-DD */
			start_date?: string;
			/** End date of custom range */
			end_date?: string;
		};
		/** Decides whether pagination occurs based on dependant entity. */
		is_module_based_pagination?: boolean;
	};
	'timesheetReports.getTimeLogReportForProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Specify the Report Type</br> Available Report Type are <code>user</code>,<code>module</code> */
		report_type: 'user' | 'module';
		/** Type of view</br> Available view types are <code>day</code>,<code>week</code>,<code>month</code> */
		view_type?: 'day' | 'week' | 'month';
		/** Enter the start date. */
		start_date?: string;
		/** Enter the filter criteria to narrow down the report results. */
		filter?: {
			/** Enter the IDs of the projects to filter the report. */
			project?: Array<string>;
			/** Enter the ZPUIDs of the assignees to filter the report. */
			assignee?: Array<string>;
			/** Enter the billing types to filter the report. */
			billtype?: Array<string>;
			/** Enter the approval types to filter the report. */
			approvaltype?: Array<string>;
			/** Enter the time log periods to filter the report. */
			tsheetperiod?: Array<string>;
			/** Enter the client company IDs to filter the report. */
			clientcompany?: Array<string>;
			/** Enter the time log content to filter the report. */
			content?: Array<string>;
			/** Enter the invoice statuses to filter the report. */
			invoicestatus?: Array<string>;
			/** Enter the user group IDs to filter the report. */
			usergroups?: Array<string>;
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Name of the field */
				field_name?: string;
				/** Custom field */
				custom_feild?: string;
				/** Type of custom field */
				field_type?: string;
				/** Enter the condition for the criteria (for example: equals, contains, greater_than). */
				criteria_condition?: string;
				/** Enter the values for the criteria condition. Multiple values can be provided. */
				value?: Array<string>;
			}>;
			/** Enter the logical pattern to combine filter conditions (for example: 1 AND 2). */
			pattern?: string;
			/** Custom Field char Type */
			UDF_CHAR_Timesheet?: Array<string>;
			/** Custom Field user Type */
			UDF_USER_Timesheet?: Array<string>;
			/** Custom Field long Type */
			UDF_LONG_Timesheet?: Array<string>;
			/** Custom Field date Type */
			UDF_DATE_Timesheet?: Array<string>;
			/** Custom Field double Type */
			UDF_DOUBLE_Timesheet?: Array<string>;
			/** Custom Field text Type */
			UDF_TEXT_Timesheet?: Array<string>;
			/** Custom Field encrypt Type */
			UDF_ENCRYPT_Timesheet?: Array<string>;
		};
		/** Enter the custom view ID. You can obtain it from the [Get Task Custom Views API](tasks/task_custom_view#tasks-task_custom_view-get_task_custom_views_in_project) (the "id" field in the response). */
		view_id?: string;
		/** Enter the timelog group ID. You can obtain it from the [Get Project Time Logs API](time_logs/bulk_time_logs#time_logs-bulk_time_logs-get_all_project_time_logs) (the "id" field in the response). */
		timelog_group_id?: string;
		/** Custom date range for report */
		custom_range?: {
			/** Enter the start date of the custom range. Format: YYYY-MM-DD */
			start_date?: string;
			/** Enter the end date of the custom range. Format: YYYY-MM-DD */
			end_date?: string;
		};
		/** Enter the source page from which the report is being accessed. Accepted values: timeloggroup_draft, timeloggroup_update, timeloggroup_regenerate */
		frompage?:
			| 'timeloggroup_draft'
			| 'timeloggroup_update'
			| 'timeloggroup_regenerate';
		/** Decides whether pagination occurs based on dependant entity. */
		is_module_based_pagination?: boolean;
	};
	'trash.deleteRecords': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		body?: Array<{
			/** Enter the module</br> type. Accepted values: <code>phases</code>,<code>tasklists</code>,<code>tasks</code>,<code>issues</code> */
			module: string;
			/** Enter the list of record IDs */
			items?: Array<string>;
		}>;
	};
	'trash.emptyRecyleBin': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'trash.getTrashedRecords': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. Accepted values: <b>trashed_time</b> or <b>name</b> */
		sort_by?: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the custom field ID to filter on. Used when field_name is not given; predefined field IDs are not accepted. */
				cfid?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
	};
	'trash.moveRecordsToTrash': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the module</br> type. Accepted values: <code>phases</code>,<code>tasklists</code>,<code>tasks</code>,<code>issues</code> */
		module: string;
		/** Enter the list of record IDs */
		items?: Array<string>;
	};
	'trash.restoreRecordsFromTrash': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		body?: Array<{
			/** Enter the module</br> type. Accepted values: <code>phases</code>,<code>tasklists</code>,<code>tasks</code>,<code>issues</code> */
			module: string;
			/** Enter the list of record IDs */
			items?: Array<string>;
		}>;
	};
	'userExports.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an export. Obtained from the [Get Portal User Export History API](users/user_exports#users-user_exports-get_portal_user_export_history) - the "id" field in the response corresponds to export_id. */
		export_id: string;
	};
	'userExports.getPortalUserExportHistory': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the export type to retrieve the corresponding export history. Accepted values: portal_users, all_project_users, portal_clientusers, all_project_clientusers, portal_clients, all_project_clients, portal_contacts, all_project_contacts, portal_allclients */
		type:
			| 'portal_users'
			| 'all_project_users'
			| 'portal_clientusers'
			| 'all_project_clientusers'
			| 'portal_clients'
			| 'all_project_clients'
			| 'portal_contacts'
			| 'all_project_contacts'
			| 'portal_allclients';
		/** Enter the page number to fetch a particular page of results. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
	};
	'userExports.getProjectUserExportHistory': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the export type. Accepted values: project_users, project_clientusers, project_clients, project_contacts, project_allclients */
		type:
			| 'project_users'
			| 'project_clientusers'
			| 'project_clients'
			| 'project_contacts'
			| 'project_allclients';
		/** Enter the page number to fetch a particular page of results. */
		page?: number;
		/** Specify the number of entries per page. */
		per_page?: number;
	};
	'userExports.getV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an export. Obtained from the [Get Portal User Export History API](users/user_exports#users-user_exports-get_portal_user_export_history) - the "id" field in the response corresponds to export_id. */
		export_id: string;
	};
	'userExports.initiatePortalUserExport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the export type</br> <b>Accepted values</b> :… */
		type:
			| 'portal_users'
			| 'all_project_users'
			| 'portal_clientusers'
			| 'all_project_clientusers'
			| 'portal_clients'
			| 'all_project_clients'
			| 'portal_contacts'
			| 'all_project_contacts'
			| 'portal_allclients';
		/** Enter the file format to export.</br> <b>Accepted values</b> : <code>csv</code>,<code>xlsx</code> */
		format: 'csv' | 'xlsx';
		/** Enter the encryption password. */
		access_code?: string;
	};
	'userExports.initiateProjectUserExport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Enter the export type</br> <b>Accepted values</b> : <code>project_users</code>,<code>project_clientusers</code>,<code>project_clients</code>,<code>project_contacts</code>,<code>project_allclients</code> */
		type:
			| 'project_users'
			| 'project_clientusers'
			| 'project_clients'
			| 'project_contacts'
			| 'project_allclients';
		/** Enter the file format to export.</br> <b>Accepted values</b> : <code>csv</code>,<code>xlsx</code> */
		format: 'csv' | 'xlsx';
		/** Enter the encryption password. */
		access_code?: string;
	};
	'userHierarchy.getSubordinatesOfTheUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
	};
	'userPermissions.editPermissionsForAUserInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		body?: Array<{
			/** Enter the module name. */
			module: string;
			/** Specify the permissions. E.g. view_related, create, edit_owned, delete_all. */
			actions: Array<string>;
			/** Enter the field ID. You can obtain it from the [Get Fields API](module_meta/module_fields#module_meta-module_fields-get_field_info_for_a_custom_module) (the "id" field in the response). */
			field_id?: string;
			/** Specify the category. Accepted values: records, others, portal, settings, integrations, fields, or custom. */
			type: string;
			/** Enter the operation name. E.g. grant, revoke. */
			operation: 'grant' | 'revoke';
		}>;
	};
	'userPermissions.getFieldPermissionsForAUserInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		/** Enter the module name. */
		modules: string;
	};
	'userPermissions.getFieldPermissionsForUsersInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Category of field level permissions to retrieve or change. Use "fields" for task and general module fields, "bugfields" for issue fields, and "flp" for the field level permission summary. The "modules" query parameter is required for "fields" and "bugfields", and optional for "flp". */
		access_fields: 'fields' | 'bugfields' | 'flp';
		/** IDs of the users to fetch. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		user_ids: string;
		/** Enter the module name. */
		modules: string;
	};
	'userPermissions.getPermissionsForUserInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
	};
	'userPermissions.getPermissionsForUsersInProject': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Unique, immutable identifier of the project within the specified portal. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id: string;
		/** Category of module permissions to retrieve or change. Use "any" for every category, "records" for record level modules, or a single module name such as "task", "issue", "timelog", "milestone" or "dashboard". */
		access_records:
			| 'records'
			| 'others'
			| 'portal'
			| 'settings'
			| 'integrations'
			| 'globalreport'
			| 'projectreport'
			| 'custom'
			| 'project'
			| 'task'
			| 'timelog'
			| 'milestone'
			| 'issue'
			| 'dashboard'
			| 'any';
		/** IDs of the users to fetch. You can obtain it from the [Get Project Users API](users/project_users#users-project_users-get_all_users) (the "id" field in the response). */
		user_ids?: string;
	};
	'userSkills.getUserSkills': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a portal user. You can obtain it from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "zpuid" field in the response). */
		user_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of skills to retrieve per page. */
		per_page?: number;
	};
	'userSkills.manageUserSkills': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a portal user. You can obtain it from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "zpuid" field in the response). */
		user_id: string;
		/** Specify the list of skills to associate with the user. */
		add?: Array<{
			/** Enter the skill ID to associate. */
			id: string;
			/** Enter the proficiency level for the user. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code>. Defaults to <code>beginner</code> if not specified. */
			level?: 'beginner' | 'intermediate' | 'advanced';
		}>;
		/** Specify the list of skills to dissociate from the user. */
		remove?: Array<{
			/** Enter the skill ID to remove. */
			id: string;
		}>;
	};
	'users.activateAUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Specify whether to notify the user about the activation. </br>Accepted values: true or false. */
		notify: 'true' | 'false';
	};
	'users.activateClientUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client user. Obtained from the [Get All Portal Users, Client Users, and Contacts API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to client-user_id. */
		client_user_id: string;
		/** Specify whether to notify the user about the activation.</br>Accepted values: True or False. */
		notify: 'true' | 'false';
	};
	'users.addClientUserToPortal': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the client user details. */
		userdetails: Array<{
			/** Enter the email ID of the client user. */
			email_id?: string;
			/** Enter Email template ID based on this invitation mail will be sent */
			email_template?: number;
			/** Enter the profile ID of the client user. */
			profile_id?: string;
			/** Enter the customer name. */
			company_name?: string;
			/** Enter the customer type */
			customer_type?: number;
			/** Enter the customer ID. */
			company_id?: string;
			/** Enter the IDs of the projects to assign to the client user. */
			project_ids?: Array<string>;
			/** Enter the project assignment details for the client user. */
			bulk_projects?: {
				/** Specify whether all projects should be selected. </br>Accepted values: true, false. */
				select_all?: boolean;
				/** Enter the details of the selected projects to assign to the client user. */
				selected?: {
					/** Enter the IDs of the project groups to assign to the client user. */
					group_ids?: Array<string>;
					/** Enter the IDs of the projects to assign to the client user. */
					project_ids?: Array<string>;
				};
				/** Enter the details of the projects to exclude from the client user's assignment. */
				unselected?: {
					/** Enter the IDs of the project groups to exclude from the client user's assignment. */
					group_ids?: Array<string>;
					/** Enter the IDs of the projects to exclude from the client user's assignment. */
					project_ids?: Array<string>;
				};
				/** Enter projects with the user’s rate per hour in JSON format.({"Project System ID":"Rate per hour"})</br>E.g. {"21446000000471005":"20","21446000000471111":"20"} */
				rateupdatedprojects?: Record<string, string>;
				/** Enter projects with the user’s cost per hour in JSON format. </br>({"Project System ID":"Cost per hour"})</br>E.g.{"21446000000471005":"15","21446000000471111":"15"} */
				costrateupdatedprojects?: Record<string, string>;
			};
			/** Enter the rate per hour. E.g. $50 per hour. */
			rate?: string;
			/** Enter the project details to include. */
			include_projects?: string;
			/** Enter the cost per hour. E.g. $30 per hour */
			cost_rate_per_hour?: string;
			/** Enter the revenue budget of the project E.g. $10,000 */
			revenue_budget?: string;
			/** Enter the project cost. E.g.$8,000 */
			cost_budget?: string;
			/** Enter the budget threshold of the project E.g. $10,000 */
			budget_threshold?: string;
			/** Enter the hourly budget for the client user. */
			hourly_budget?: string;
			/** Enter the hourly budget threshold for the client user. */
			hourly_budget_threshold?: string;
		}>;
		/** Specify whether to convert existing contact users to client users.</br>Accepted valuess: True or False. */
		force_add?: 'true' | 'false';
	};
	'users.create': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the details of the users to add to the portal. */
		userdetails: Array<{
			/** Enter the email ID. */
			email_id?: string;
			/** Enter Email template ID based on this invitation mail will be sent */
			email_template?: number;
			/** Enter the ID of the role to assign to the user. */
			role_id?: string;
			/** Enter the ID of the profile to assign to the user. */
			profile_id?: string;
			/** Enter the IDs of the projects to assign to the user. */
			project_ids?: Array<string>;
			/** Enter the project assignment details for the user. */
			bulk_projects?: {
				/** Specify whether all projects should be selected. </br>Accepted values: true, false. */
				select_all?: boolean;
				/** Enter the details of the selected projects to assign to the user. */
				selected?: {
					/** Enter the IDs of the project groups to assign to the user. */
					group_ids?: Array<string>;
					/** Enter the IDs of the projects to assign to the user. */
					project_ids?: Array<string>;
				};
				/** Enter the details of the projects to exclude from the user's assignment. */
				unselected?: {
					/** Enter the IDs of the project groups to exclude from the user's assignment. */
					group_ids?: Array<string>;
					/** Enter the IDs of the projects to exclude from the user's assignment. */
					project_ids?: Array<string>;
				};
				/** Enter projects with the user’s rate per hour in JSON format.({"Project System ID":"Rate per hour"})</br>E.g. {"21446000000471005":"20","21446000000471111":"20"} */
				rateupdatedprojects?: Record<string, string>;
				/** Enter projects with the user’s cost per hour in JSON format. </br>({"Project System ID":"Cost per hour"})</br>E.g.{"21446000000471005":"15","21446000000471111":"15"} */
				costrateupdatedprojects?: Record<string, string>;
			};
			/** Enter the rate per hour of the user. E.g. $50 per hour */
			rate?: string;
			/** Enter the cost per hour of the user. E.g. $30 per hour */
			cost_rate_per_hour?: string;
			/** Enter the revenue budget of the project. E.g. $10,000 */
			revenue_budget?: string;
			/** Enter the project cost. E.g. $8,000 */
			cost_budget?: string;
			/** Enter the project budget threshold. E.g. $8,000 */
			budget_threshold?: string;
			/** Project Details that need to be included */
			include_projects?: string;
			/** Enter the portal level invoice rate of the user. */
			applyportalrate?: string;
			/** Specify the reporting manager. */
			reporting_manager?: number;
			/** Specify the reporting manager. */
			reporting_to?: number;
			/** Hourly budget for user */
			hourly_budget?: string;
			/** Hourly budget threshold for user */
			hourly_budget_threshold?: string;
			/** The business hours id of the user. */
			business_hours_id?: string;
		}>;
	};
	'users.deactivateClientUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a client user. Obtained from the [Get All Portal Users, Client Users, and Contacts API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to client-user_id. */
		client_user_id: string;
		/** Specify whether to notify the client user about the deactivation.</br>Accepted values: True or False. */
		notify: 'true' | 'false';
	};
	'users.deactivateUser': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Specify whether to notify the user about the deactivation.</br>Accepted values: True or False. */
		notify: 'true' | 'false';
	};
	'users.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Specify whether to notify the user.</br> <b>Accepted values</b>: <code>true</code>,<code>false</code> */
		notify: 'true' | 'false';
		/** Enter the reporting manager of the user. */
		reporting_manager?: number;
		/** Enter the reporting manager of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		reporting_to?: number;
	};
	'users.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
	};
	'users.getUserAuditLog': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Enter the token to fetch the next set of audit log entries. The token is returned as next_token in the previous response. */
		next_token?: string;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the field name. */
				field_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'users.getUserTeamsById': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'users.getUsersLicenseDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
	};
	'users.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the user type. </br>Accepted values are <code>portal_user</code>,<code>client_user</code>,<code>client_contact</code> */
		type?: 'portal_user' | 'client_user' | 'client_contact';
		/** Enter the view type.</br>Accepted values are… */
		view_type?:
			| 'active'
			| 'inactive'
			| 'active_read_only'
			| 'inactive_read_only'
			| 'subordinates_active'
			| 'direct_reporters_active'
			| 'activate_user_request'
			| 'sandboxdevelopers'
			| 'inactive_lite_user'
			| 'active_lite_user';
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the filter criteria. */
		filter?: {
			/** Enter the criteria information. */
			criteria?: Array<{
				/** Enter the module of the field. */
				module?: string;
				/** Enter the field name. */
				field_name?: string;
				/** Enter the module name. */
				module_name?: string;
				/** Enter the criteria condition. */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the sort criteria. Accepted values: ASC(field_name) or DESC(field_name). Available fields: first_name, last_name, portal_profile, role, rate_per_hour, cost_rate_per_hour, business_hours, added_time, updated_time, last_accessed_on, and the api_name of a custom field. */
		sort_by?: string;
	};
	'users.listV3': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Enter the status of the projects to retrieve. Accepted values: active, archived */
		status?: 'active' | 'archived';
		/** Enter a search term to filter the projects. */
		search_term?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
	};
	'users.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an user. Obtained from the [Get Users API](users#users-get_all_portal_users_client_users_and_contacts) - the "id" field in the response corresponds to user_id. */
		user_id: string;
		/** Enter the profile details. */
		portal_profile?: {
			/** Enter the profile ID. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the role details. */
		role?: {
			/** Enter the role ID. You can obtain it from the [Get Roles API](roles#roles-get_all_portal_roles) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the reporting manager details. */
		reporting_to?: {
			/** Enter the reporting manager ID. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the business hours details. */
		business_hours?: {
			/** Enter the business hours ID. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
			id?: string;
		};
		/** Enter the project details */
		bulk_projects?: {
			/** Specify whether all projects should be selected. </br>Accepted values: true, false. */
			select_all?: boolean;
			/** Enter selected project details. */
			selected?: {
				/** Enter the project group IDs. You can obtain it from the [Get Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) (the "id" field in the response). */
				group_ids?: Array<string>;
				/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				project_ids?: Array<string>;
			};
			/** Enter unselected project details. */
			unselected?: {
				/** Enter the project group IDs. You can obtain it from the [Get Project Groups API](projects/project_group#projects-project_group-get_users_project_groups) (the "id" field in the response). */
				group_ids?: Array<string>;
				/** Enter the project IDs. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
				project_ids?: Array<string>;
			};
			/** Enter projects with the user’s rate per hour in JSON format.({"Project System ID":"Rate per hour"})</br>E.g. {"21446000000471005":"20","21446000000471111":"20"} */
			rateupdatedprojects?: Record<string, string>;
			/** Enter projects with the user’s cost per hour in JSON format. </br>({"Project System ID":"Cost per hour"})</br>E.g.{"21446000000471005":"15","21446000000471111":"15"} */
			costrateupdatedprojects?: Record<string, string>;
		};
		/** Enter the budget details. */
		budget?: {
			/** Enter the invoice rate, e.g., $30 per hour. */
			rate_per_hour?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Enter the cost per hour, e.g., $15 per hour. */
			cost_rate_per_hour?: {
				/** Enter the amount. */
				amount?: number;
			};
			/** Date from which changes to Cost Per Hour should take effect. */
			cost_effective_from_date?: string;
		};
		/** Specify whether the user rate applies at the portal level. </br>Accepted values: true, false */
		apply_portal_rate?: 'true' | 'false';
		/** Specify whether the user should be notified about updates. </br>Accepted values: true, false. */
		notify?: boolean;
		/** Enter the skill association details for the user. */
		skills?: Array<{
			/** Enter the skills to associate with the user. */
			add?: Array<{
				/** Enter the skill ID. */
				id: string;
				/** Enter the proficiency level of the skill. Accepted values: <code>beginner</code>, <code>intermediate</code>, <code>advanced</code> */
				level?: 'beginner' | 'intermediate' | 'advanced';
			}>;
			/** Enter the skills to dissociate from the user. */
			remove?: Array<{
				/** Enter the skill ID. */
				id: string;
			}>;
		}>;
	};
	'users.updateUsersV31': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the user details. */
		users: Array<{
			/** Enter the ZPUID of the user. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
			id: string;
			/** Enter the profile details. */
			portal_profile?: {
				/** Enter the profile ID. You can obtain it from the [Get Profiles API](profiles#profiles-get_all_portal_profiles) (the "id" field in the response). */
				id?: string;
			};
			/** Enter the role details. */
			role?: {
				/** Enter the role ID. You can obtain it from the [Get Roles API](roles#roles-get_all_portal_roles) (the "id" field in the response). */
				id?: string;
			};
			/** Enter the reporting manager details. */
			reporting_to?: {
				/** Enter the reporting manager ID. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
				id?: string;
			};
			/** Enter the business hours details. */
			business_hours?: {
				/** Enter the business hours ID. You can obtain it from the [Get Business Hours API](setup/business_hours#setup-business_hours-get_business_hours) (the "id" field in the response). */
				id?: string;
			};
			/** Enter the budget details. */
			budget?: {
				/** Enter the invoice rate, e.g., $30 per hour. */
				rate_per_hour?: {
					/** Enter the amount. */
					amount?: number;
				};
				/** Enter the cost per hour, e.g., $15 per hour. */
				cost_rate_per_hour?: {
					/** Enter the amount. */
					amount?: number;
				};
				/** Date from which changes to Cost Per Hour should take effect. */
				cost_effective_from_date?: string;
			};
		}>;
	};
	'usersInvitationTemplates.createInvitationTemplate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Specify whether the invitation template is default. Accepted values: true or false. */
		is_default?: boolean;
		/** Enter the module name. Accepted values: <code>Users</code>,<code>Clients</code>. */
		module_name?: 'Users' | 'Clients';
		/** Enter the template name. */
		name?: string;
		/** Enter the subject of the invitation email. */
		subject?: string;
		/** Enter the email content. */
		content?: string;
	};
	'usersInvitationTemplates.delete': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an email template. Obtained from the [Get Email Templates API](users/users_invitation_templates#users-users_invitation_templates-get_all_invitation_templates) - the "id" field in the response corresponds to email-template_id. */
		email_template_id: string;
	};
	'usersInvitationTemplates.get': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an email template. Obtained from the [Get Email Templates API](users/users_invitation_templates#users-users_invitation_templates-get_all_invitation_templates) - the "id" field in the response corresponds to email-template_id. */
		email_template_id: string;
	};
	'usersInvitationTemplates.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter a search term to filter the invitation templates. */
		search_term?: string;
		/** Enter the page number. */
		page?: number;
		/** Enter the number of entries to be displayed per page. */
		per_page?: number;
		/** Enter the sort criteria. */
		sort_by?: string;
	};
	'usersInvitationTemplates.removeDefaultInvitationTemplate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an email template. Obtained from the [Get Email Templates API](users/users_invitation_templates#users-users_invitation_templates-get_all_invitation_templates) - the "id" field in the response corresponds to email-template_id. */
		email_template_id: string;
	};
	'usersInvitationTemplates.setDefaultInvitationTemplate': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an email template. Obtained from the [Get Email Templates API](users/users_invitation_templates#users-users_invitation_templates-get_all_invitation_templates) - the "id" field in the response corresponds to email-template_id. */
		email_template_id: string;
	};
	'usersInvitationTemplates.update': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an email template. Obtained from the [Get Email Templates API](users/users_invitation_templates#users-users_invitation_templates-get_all_invitation_templates) - the "id" field in the response corresponds to email-template_id. */
		email_template_id: string;
		/** Specify whether the invitation template is default. Accepted values: true or false. */
		is_default?: boolean;
		/** Enter the module name. Accepted values: <code>Users</code>,<code>Clients</code>. */
		module_name?: 'Users' | 'Clients';
		/** Enter the updated name of the invitation template. */
		name?: string;
		/** Enter the updated subject of the invitation email. */
		subject?: string;
		/** Enter the updated content of the invitation email. */
		content?: string;
	};
	'workload.createOrUpdateCustomWorkloadReport': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the view ID (Required for update). */
		id?: string;
		/** Enter the module name. */
		module: string;
		/** Enter the name of the custom workload report. */
		name?: string;
		/** Enter the description of the report. */
		description?: string;
		/** Specify the access type for the report view.</br>Accepted values : <code>only_to_me</code>,<code>public</code>,<code>shared</code>,<code>internal</code> */
		view_access_type?: 'only_to_me' | 'public' | 'shared' | 'internal';
		/** Specify the project access type.</br>Accepted values : <code>all_projects</code>,<code>specific_project</code>,<code>selected_projects</code> */
		project_access_type?:
			| 'all_projects'
			| 'specific_project'
			| 'selected_projects';
		/** Specify whether this report is globally accessible. */
		is_globally_accessible?: boolean;
		/** Specify the filter criteria configuration for the report. */
		determiner?: {
			/** Enter the criteria pattern. */
			pattern: string;
			/** Specify the list of filter conditions. */
			criteria: Array<{
				/** Enter the module name. */
				module?: string;
				/** Enter the field name. */
				field_name: string;
				/** Enter the condition for the criteria. */
				condition: string;
				/** Enter the value array for the criteria. */
				value?: Array<string>;
			}>;
		};
		/** Specify the project details to associate with the report. */
		project?: {
			/** Enter the project ID. */
			id: string;
		};
		/** Specify the list of users to share the report with. */
		shared_users?: Array<{
			/** Enter the user ID. */
			zpuid: string;
		}>;
		/** Specify the list of projects to share the report with. */
		shared_projects?: Array<{
			/** Enter the project ID. */
			id?: string;
		}>;
		/** Specify the grouping details for the report. */
		group_by?: Array<{
			/** Enter the field name.</br>Accepted values : <code>users</code>,<code>teams</code>,<code>profiles</code>,<code>roles</code>,<code>reporting_manager</code>,<code>user_type</code> */
			field_name: string;
			/** Enter the module name.</br>Accepted values : <code>users</code>,<code>workload</code> */
			module: 'users' | 'workload';
			/** Enter the sort order.</br>Accepted values : <code>asc</code>,<code>desc</code> */
			sort_by: 'asc' | 'desc';
		}>;
		/** Specify the view period configuration for the report. */
		view_period?: {
			/** Enter the time period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
			time_period: 'days' | 'weeks' | 'months';
			/** Enter the time period type.</br>Accepted values : <code>relative</code>,<code>absolute</code> */
			time_period_type: 'relative' | 'absolute';
			/** Enter the relative time period.</br>Accepted values :… */
			relative_time_period?:
				| 'last_7_days'
				| 'next_7_days'
				| 'current_week'
				| 'last_week'
				| 'next_week'
				| 'current_month'
				| 'last_month'
				| 'next_month'
				| 'last_3_months'
				| 'next_3_months'
				| 'last_7_weeks'
				| 'next_7_weeks'
				| 'last_6_months'
				| 'next_6_months'
				| 'last_180_days'
				| 'next_180_days'
				| 'last_15_weeks'
				| 'last_25_weeks'
				| 'next_15_weeks'
				| 'next_25_weeks';
			/** Enter the report start date in YYYY-MM-DD format. */
			absolute_start_date?: string;
			/** Enter the report end date in YYYY-MM-DD format. */
			absolute_end_date?: string;
		};
		/** Specify the display preferences for the report. */
		report_preference?: {
			/** Enter the legend type.</br>Accepted values :… */
			legend:
				| 'nolegend'
				| 'allocatedhrs'
				| 'allocatedpercent'
				| 'availablehrs'
				| 'availablepercent'
				| 'allocatedminutes'
				| 'availableminutes'
				| 'allocatedmandays'
				| 'availablemandays'
				| 'allocatedmanweeks'
				| 'availablemanweeks';
			/** Enter the view type.</br>Accepted values : <code>bar</code>,<code>heatmap</code>,<code>timeline</code> */
			view_type: 'bar' | 'heatmap' | 'timeline';
			/** Enter the bar type.</br>Accepted values : <code>gantt</code>,<code>timeline</code> */
			bar_type: 'gantt' | 'timeline';
			/** Specify additional display configuration options. */
			show_option?: {
				/** Specify whether to show the project title.</br>Accepted values : <code>true</code>,<code>false</code> */
				project_title: 'true' | 'false';
				/** Specify whether to show the task title.</br>Accepted values : <code>true</code>,<code>false</code> */
				task_title: 'true' | 'false';
			};
			/** Enter the report based on.</br>Accepted values : <code>users</code>,<code>teams</code> */
			report_based_on: 'users' | 'teams';
		};
	};
	'workload.getAllocatedWorkDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an owner. You can obtain it from the [Get Portal Users API](users#users-get_all_portal_users_client_users_and_contacts) (the "id" field in the response). */
		owner_id: string;
		/** Enter the project ID (Not required for global reports). You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the token to fetch the next set of owners. */
		next_token?: string;
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Enter the report based on value.</br>Accepted values : <code>users</code>,<code>teams</code> */
		report_based_on?: 'users' | 'teams';
		/** Enter the custom view ID. */
		view_id?: number;
	};
	'workload.getAllocatedWorkDetailsOfMultipleUsers': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project ID (Not required for global reports). You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the entity IDs. */
		grouped_ids?: Array<string>;
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Enter the report based on value.</br>Accepted values : <code>users</code>,<code>teams</code> */
		report_based_on?: 'users' | 'teams';
		/** Enter the custom view ID. */
		view_id?: number;
	};
	'workload.getRecordsInAGroup': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of a group in the workload report. You can obtain it from the [Get Workload Report Groups API](reports/workload#reports-workload-get_workload_report_groups) (the "id" field in the response). */
		group_id: string;
		/** Enter the project ID (Not required for global reports). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Specify the grouping criteria for the report data. */
		group_by: {
			/** Enter the field name.</br>Accepted values : <code>users</code>,<code>teams</code>,<code>profiles</code>,<code>roles</code>,<code>reporting_manager</code>,<code>user_type</code> */
			field_name: string;
			/** Enter the module name.</br>Accepted values : <code>users</code>,<code>workload</code> */
			module: 'users' | 'workload';
			/** Enter the sort order.</br>Accepted values : <code>asc</code>,<code>desc</code> */
			sort_by: 'asc' | 'desc';
		};
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the search term to look up specific records. */
		search_term?: string;
		/** Enter the custom view ID. */
		view_id?: number;
		/** Enter the token to fetch the next set of owners. */
		next_token?: string;
	};
	'workload.getRecordsInMultipleGroups': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project ID (Not required for global reports). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Specify the grouping criteria for the report data. */
		group_by: {
			/** Enter the field name.</br>Accepted values : <code>users</code>,<code>teams</code>,<code>profiles</code>,<code>roles</code>,<code>reporting_manager</code>,<code>user_type</code> */
			field_name: string;
			/** Enter the module name.</br>Accepted values : <code>users</code>,<code>workload</code> */
			module: 'users' | 'workload';
			/** Enter the sort order.</br>Accepted values : <code>asc</code>,<code>desc</code> */
			sort_by: 'asc' | 'desc';
		};
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Specify the list of groups to retrieve owners for. */
		group_ids?: Array<{
			/** Enter the group ID. */
			id: number;
			/** Enter the associated owner count. */
			count: number;
		}>;
		/** Enter the search term to look up specific records. */
		search_term?: string;
		/** Enter the custom view ID. */
		view_id?: number;
	};
	'workload.getWorkloadReportGroups': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project ID (Not required for global reports). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Specify the grouping criteria for the report data. */
		group_by?: {
			/** Enter the field name.</br>Accepted values : <code>users</code>,<code>teams</code>,<code>profiles</code>,<code>roles</code>,<code>reporting_manager</code>,<code>user_type</code> */
			field_name: string;
			/** Enter the module name.</br>Accepted values : <code>users</code>,<code>workload</code> */
			module: 'users' | 'workload';
			/** Enter the sort order.</br>Accepted values : <code>asc</code>,<code>desc</code> */
			sort_by: 'asc' | 'desc';
		};
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the search term to look up specific records. */
		search_term?: string;
		/** Enter the custom view ID. */
		view_id: number;
	};
	'workload.getWorkloadReportMetaDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project ID (Not required for global reports). You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Enter the custom view ID. */
		view_id?: number;
	};
	'workload.getWorkloadTaskEntityDetails': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Identifier of an entity. Obtained from the [Get Entities API](custom_module_records#custom_module_records-get_entities_list) - the "id" field in the response corresponds to entity_id. */
		entity_id: string;
		/** Enter the project ID of the task. You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the report based on value.</br>Accepted values : <code>users</code>,<code>teams</code> */
		report_based_on?: 'users' | 'teams';
		/** Enter the custom view ID. */
		view_id?: number;
	};
	'workload.list': {
		/** Unique, immutable identifier of the portal in Zoho Projects. You can obtain it from the [Get Portals API](portals#portals-get_all_portals) (the "id" field in the response). */
		portal_id: string;
		/** Enter the project ID (Not required for global reports). You can obtain it from the [Get Projects API](projects#projects-get_all_projects) (the "id" field in the response). */
		project_id?: number;
		/** Enter the start date of the chart. */
		from_date?: string;
		/** Enter the end date of the chart. */
		to_date?: string;
		/** Enter the index of the record. */
		index?: number;
		/** Enter the range of the record. */
		range?: number;
		/** Enter the page number to retrieve. */
		page?: number;
		/** Enter the number of entries to display per page. */
		per_page?: number;
		/** Enter the filter criteria to narrow down results. */
		filter?: {
			/** Enter the list of filter conditions. Each condition is combined using the pattern. */
			criteria?: Array<{
				/** Enter the field name. Accepted values: <code>project_id</code>, <code>owner</code>, <code>created_by</code>, <code>allocation</code>, <code>status</code>, <code>skill_set</code>, <code>role</code>, <code>resource_type</code>, <code>project_status</code>, <code>project_group</code>,… */
				field_name?: string;
				/** Enter the criteria condition. Accepted values include <code>is</code>, <code>is_not</code>, <code>contains</code>, <code>not_contains</code>, <code>starts_with</code>, <code>ends_with</code>, <code>between</code>, <code>less_than</code>, <code>greater_than</code>, <code>all_open</code> and… */
				criteria_condition?: string;
				/** Enter the criteria values. */
				value?: Array<string>;
			}>;
			/** Specify the filter pattern */
			pattern?: string;
		};
		/** Specify whether to fetch the details of unassigned user only.</br>Accepted values : <code>true</code>,<code>false</code> */
		fetch_unassignee?: boolean;
		/** Enter the entity IDs. */
		grouped_ids?: Array<string>;
		/** Enter the search term to look up specific records. */
		search_term?: string;
		/** Enter the sort order.</br>Accepted values : <code>asc</code>,<code>desc</code> */
		sort_order?: 'asc' | 'desc';
		/** Enter the view period.</br>Accepted values : <code>days</code>,<code>weeks</code>,<code>months</code> */
		time_period?: 'days' | 'weeks' | 'months';
		/** Enter the report based on value.</br>Accepted values : <code>users</code>,<code>teams</code> */
		report_based_on?: 'users' | 'teams';
		/** Enter the custom view ID. */
		view_id?: number;
	};
};

export type ZohoProjectsOperationOutputs = {
	'approvers.getDefaultApprover': ZohoProjectsJsonValue;
	'approvers.updateDefaultApprover': ZohoProjectsJsonValue;
	'attachments.addAttachmentsToComments': ZohoProjectsJsonValue;
	'attachments.associateAttachment': {
		attachment?: Array<{
			attachment_id?: string | null;
			name?: string | null;
			type?: string | null;
			size?: string | null;
			third_party_file_id?: string | null;
			entity_id?: string | null;
			entity_type?: string | null;
			app_domain?: string | null;
			app_id?: string | null;
			app_name?: string | null;
			created_by?: string | null;
			created_time?: string | null;
			associated_by?: string | null;
			associated_time_long?: string | null;
			uploadedZpuid?: string | null;
			trashed?: boolean | null;
		}> | null;
	};
	'attachments.associateAttachments':
		| {
				attachment?: Array<{
					created_time?: string | null;
					associated_time_long?: string | null;
					third_party_file_id?: string | null;
					app_domain?: string | null;
					type?: string | null;
					entity_id?: string | null;
					created_by?: string | null;
					uploadedZpuid?: string | null;
					app_name?: string | null;
					permanent_url?: string | null;
					entity_type?: string | null;
					size?: string | null;
					associated_by?: string | null;
					entityName?: string | null;
					attachment_id?: string | null;
					name?: string | null;
					app_id?: string | null;
					trashed?: boolean | null;
				}> | null;
		  }
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'attachments.associateMultipleAttachments': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.attachFiles': {
		attachment?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			size?: string | null;
			/** User who uploaded the attachment. */
			created_by?: {
				/** Portal user ID of the uploader. */
				zpuid?: string | null;
				/** Full name of the uploader. */
				name?: string | null;
				/** First name of the uploader. */
				first_name?: string | null;
				/** Last name of the uploader. Empty when not set. */
				last_name?: string | null;
				/** Email address of the uploader. */
				email?: string | null;
				/** Zoho user ID of the uploader. */
				zuid?: string | null;
			} | null;
			created_time?: string | null;
			associated_time_long?: string | null;
			permanent_url?: string | null;
			download_url?: string | null;
		}> | null;
	};
	'attachments.disassociateAttachments': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.disassociateMultipleAttachments': ZohoProjectsJsonValue;
	'attachments.get': {
		attachment?: Array<{
			created_time?: string | null;
			associated_time_long?: string | null;
			third_party_file_id?: string | null;
			app_domain?: string | null;
			type?: string | null;
			entity_id?: string | null;
			created_by?: string | null;
			uploadedZpuid?: string | null;
			app_name?: string | null;
			permanent_url?: string | null;
			size?: string | null;
			attachment_id?: string | null;
			name?: string | null;
			app_id?: string | null;
			trashed?: boolean | null;
		}> | null;
	};
	'attachments.list': {
		attachment?: Array<{
			created_time?: string | null;
			associated_time_long?: string | null;
			third_party_file_id?: string | null;
			app_domain?: string | null;
			type?: string | null;
			entity_id?: string | null;
			created_by?: string | null;
			uploadedZpuid?: string | null;
			app_name?: string | null;
			permanent_url?: string | null;
			entity_type?: string | null;
			size?: string | null;
			associated_by?: string | null;
			attachment_id?: string | null;
			name?: string | null;
			associated_by_name?: string | null;
			app_id?: string | null;
			trashed?: boolean | null;
		}> | null;
	};
	'attachments.uploadBase64Files': {
		attachments?: Array<{
			/** Details of the user who uploaded the attachment */
			uploaded_by?: {
				/** Zoho Projects user Id of the user */
				zpuid?: string | null;
				/** Name of the user */
				name?: string | null;
			} | null;
			/** Uploaded time in ISO 8601 format (UTC) */
			uploaded_time?: string | null;
			/** Permanent URL of the attachment */
			permanent_url?: string | null;
			/** Id of the file in the third party storage */
			third_party_file_id?: string | null;
			/** Size of the attachment in bytes */
			size?: number | null;
			/** Name of the attachment */
			name?: string | null;
			/** Unique Id of the attachment */
			id?: string | null;
			/** Content type of the attachment */
			type?: string | null;
			/** Preview URL of the attachment */
			preview_url?: string | null;
			/** Download URL of the attachment */
			download_url?: string | null;
		}> | null;
	};
	'attachments.uploadGlobalAttachments': {
		attachment?: Array<{
			created_time?: string | null;
			associated_time_long?: string | null;
			third_party_file_id?: string | null;
			app_domain?: string | null;
			type?: string | null;
			entity_id?: string | null;
			created_by?: string | null;
			uploadedZpuid?: string | null;
			app_name?: string | null;
			permanent_url?: string | null;
			size?: string | null;
			associated_by?: string | null;
			attachment_id?: string | null;
			name?: string | null;
			app_id?: string | null;
			trashed?: boolean | null;
		}> | null;
	};
	'baseline.create': ZohoProjectsJsonValue;
	'baseline.getBaselines': ZohoProjectsJsonValue;
	'baseline.getTaskDetailsFromBaseline': ZohoProjectsJsonValue;
	'blueprints.executeBlueprintTransition': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'blueprints.getNextTransitions': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'blueprints.getTransitionDuringData': {
		/** Fields to fill in during the transition. */
		fields?: Array<{
			/** ID of the field. */
			id?: string | null;
			/** Type of the during-transition field. */
			during_field_type?: string | null;
			/** Current values of the field. */
			field_value?: Array<{
				/** ID of the value. */
				id?: number | null;
				/** Display value. */
				value?: string | null;
			}> | null;
			/** Whether the field must be filled to complete the transition. */
			is_mandatory?: boolean | null;
			/** Whether the field is prefilled with its current value. */
			is_prefill_value?: boolean | null;
			/** Properties of the field, such as its API name, type and edit rules. */
			field_property?: Record<string, ZohoProjectsJsonValue> | null;
		}> | null;
	};
	'blueprints.list': {
		blueprints?: Array<{
			is_enabled?: boolean | null;
			sequence?: number | null;
			created_time?: string | null;
			modified_time?: string | null;
			has_drafted?: boolean | null;
			is_published?: boolean | null;
			name?: string | null;
			modified_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: string | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			id?: string | null;
			created_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: string | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			layout_details?: Array<{
				layout_id?: string | null;
				layout_name?: string | null;
			}> | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
	};
	'budget.addCurrency': {
		currency?: {
			base_currency?: {
				symbol?: string | null;
				currency_name?: string | null;
				exchange_rate?: string | null;
				format_key?: string | null;
				format?: string | null;
				is_base_currency?: boolean | null;
				currency_id?: string | null;
				currency_code?: string | null;
				decimal_places?: string | null;
				is_delete?: boolean | null;
			} | null;
			is_manual_conversion?: boolean | null;
			currency_list?: Array<{
				symbol?: string | null;
				currency_name?: string | null;
				exchange_rate?: string | null;
				format_key?: string | null;
				format?: string | null;
				is_base_currency?: boolean | null;
				currency_id?: string | null;
				currency_code?: string | null;
				decimal_places?: string | null;
				is_delete?: boolean | null;
			}> | null;
		} | null;
	};
	'budget.delete': Array<{
		currency?: {
			base_currency?: {
				symbol?: string | null;
				currency_name?: string | null;
				exchange_rate?: string | null;
				format_key?: string | null;
				format?: string | null;
				is_base_currency?: boolean | null;
				currency_id?: string | null;
				currency_code?: string | null;
				decimal_places?: string | null;
				is_delete?: boolean | null;
			} | null;
			is_manual_conversion?: boolean | null;
			currency_list?: Array<{
				symbol?: string | null;
				currency_name?: string | null;
				exchange_rate?: string | null;
				format_key?: string | null;
				format?: string | null;
				is_base_currency?: boolean | null;
				currency_id?: string | null;
				currency_code?: string | null;
				decimal_places?: string | null;
				is_delete?: boolean | null;
			}> | null;
		} | null;
	}>;
	'budget.getCurrencySetting': {
		currency?: {
			has_budget_permission?: boolean | null;
		} | null;
	};
	'budget.list': {
		budget?: {
			is_revenue_budget_enabled?: boolean | null;
			profiles?: Array<{
				name?: string | null;
				id?: string | null;
				has_budget_permission?: boolean | null;
			}> | null;
			last_sync_time?: string | null;
			evm_eac_type?: number | null;
			is_multi_currency_enabled?: boolean | null;
			schedule_hours?: number | null;
			is_nonbillable_hours_included?: boolean | null;
			is_additional_schedules_enabled?: boolean | null;
			project_owner?: {
				name?: string | null;
				id?: string | null;
				has_budget_permission?: boolean | null;
			} | null;
			is_budget_enabled?: boolean | null;
			is_revenue_budget_available?: boolean | null;
			is_budget_exceed_enabled?: boolean | null;
			is_threshold_enabled?: boolean | null;
			has_budget_permission?: boolean | null;
			is_evm_enabled?: boolean | null;
			evm_chart_view?: number | null;
		} | null;
	};
	'budget.update': {
		currency?: {
			base_currency?: {
				symbol?: string | null;
				currency_name?: string | null;
				exchange_rate?: string | null;
				format_key?: string | null;
				format?: string | null;
				is_base_currency?: boolean | null;
				currency_id?: string | null;
				currency_code?: string | null;
				decimal_places?: string | null;
				is_delete?: boolean | null;
			} | null;
			is_manual_conversion?: boolean | null;
			currency_list?: Array<{
				symbol?: string | null;
				currency_name?: string | null;
				exchange_rate?: string | null;
				format_key?: string | null;
				format?: string | null;
				is_base_currency?: boolean | null;
				currency_id?: string | null;
				currency_code?: string | null;
				decimal_places?: string | null;
				is_delete?: boolean | null;
			}> | null;
		} | null;
	};
	'budget.updateBudgetSetting':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'bugAssociation.associateBugs2': {
		is_task_bug_mapped?: boolean | null;
	};
	'bugAssociation.disassociateBug': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'bugAssociation.getAssociatedBugs': {
		associated_bugs?: Array<{
			issue?: {
				assignee_zpuid?: string | null;
				status_id?: string | null;
				status_name?: string | null;
				name?: string | null;
				id?: string | null;
				assignee?: string | null;
				key?: string | null;
			} | null;
			prefix?: string | null;
			project?: {
				id?: string | null;
			} | null;
		}> | null;
	};
	'bulkRead.createBulkReadJob': Array<Record<string, ZohoProjectsJsonValue>>;
	'bulkRead.getBulkReadFields': {
		modules?: Array<{
			is_custom?: boolean | null;
			module_name?: string | null;
			display_name?: string | null;
			fields?: Array<{
				name?: string | null;
				is_custom_field?: boolean | null;
				key?: string | null;
			}> | null;
		}> | null;
	};
	'bulkTimeLogs.addBulkTimeLog': Record<string, ZohoProjectsJsonValue>;
	'bulkTimeLogs.bulkDeleteTimeLogsV31': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'bulkTimeLogs.bulkUpdateTimeLogsV31': Record<string, ZohoProjectsJsonValue>;
	'bulkTimeLogs.list': Record<string, ZohoProjectsJsonValue>;
	'bulkTimeLogs.listV3': Record<string, ZohoProjectsJsonValue>;
	'businessHours.associateOrDisassociateUser': Record<
		string,
		ZohoProjectsJsonValue
	>;
	'businessHours.create': Record<string, ZohoProjectsJsonValue>;
	'businessHours.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'businessHours.get': Record<string, ZohoProjectsJsonValue>;
	'businessHours.getIanaTimeZones': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'businessHours.getUsersFromBusinessHours': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
		users?: Array<{
			name?: string | null;
			id?: string | null;
			email?: string | null;
			zuid?: string | null;
		}> | null;
	};
	'businessHours.list': Record<string, ZohoProjectsJsonValue>;
	'businessHours.setDefaultBusinessHours': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'businessHours.updateBusinessHours': {
		id?: string | null;
		name?: string | null;
		working_hours_type?: string | null;
		working_hours?: Array<{
			id?: string | null;
			day?: string | null;
			start_time?: string | null;
			end_time?: string | null;
		}> | null;
		is_default?: boolean | null;
		holiday?: {
			id?: string | null;
			name?: string | null;
		} | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
		} | null;
		created_time?: string | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
		} | null;
		updated_time?: string | null;
		version?: string | null;
		effective_from?: string | null;
	};
	'clientsAndCustomers.addCustomersByPortal': {
		clients?: Array<{
			zipcode?: string | null;
			address_second?: string | null;
			city?: string | null;
			address_first?: string | null;
			name?: string | null;
			id?: string | null;
			webaddress?: string | null;
		}> | null;
	};
	'clientsAndCustomers.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'clientsAndCustomers.deleteV3': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'clientsAndCustomers.getCustomersAll': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		customers?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			updated_time?: string | null;
			added_time?: string | null;
			/** Number of client users associated with the customer. */
			associated_user_count?: number | null;
			/** Number of contacts associated with the customer. */
			associated_contact_count?: number | null;
		}> | null;
	};
	'clientsAndCustomers.getCustomersByClientUser': {
		/** Customers with their client users. */
		clients?: Array<{
			/** Identifier of the linked Zoho CRM account. */
			zohocrm_account_id?: string | null;
			/** Name of the customer. */
			name?: string | null;
			/** Identifier of the customer. */
			id?: string | null;
			/** Client users of the customer. */
			users?: Array<{
				/** Time the user was last updated. */
				updated_time?: string | null;
				/** Cost rate of the user. */
				costRate?: string | null;
				/** Time the user was added. */
				added_time?: string | null;
				/** Whether the user is active. */
				is_active?: boolean | null;
				/** Time the invitation was sent. */
				time_of_request?: string | null;
				/** Whether the user has accepted the invitation. */
				is_confirmed?: boolean | null;
				/** Profile of the user. */
				profile?: {
					/** Name of the profile. */
					name?: string | null;
					/** Identifier of the profile. */
					id?: string | null;
					/** Type of the profile. */
					type?: string | null;
					/** Whether the profile is a default profile. */
					is_default?: boolean | null;
				} | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Display name of the user. */
				display_name?: string | null;
				/** Zoho user ID of the user. */
				zuid?: string | null;
				/** Cost per hour of the user. */
				cost_per_hour?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** Type of the user. */
				user_type?: string | null;
				/** Identifier of the user in the portal. */
				id?: string | null;
				/** Invoice rate of the user. */
				invoice?: string | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Email address of the user. */
				email?: string | null;
				/** Status of the user. */
				status?: string | null;
				/** Identifier of the linked Zoho CRM contact. */
				zohocrm_contact_id?: string | null;
			}> | null;
		}> | null;
		/** Pagination details. */
		page_info?: {
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether more records are available. */
			has_next_page?: boolean | null;
			/** Total number of client users. */
			count?: number | null;
			/** Total number of customers. */
			total_clients?: number | null;
			/** Total number of contacts. */
			total_contacts?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Total number of users. */
			total_users?: number | null;
		} | null;
	};
	'clientsAndCustomers.list': {
		/** Projects associated with the customer. */
		projects?: Array<{
			/** Project number. */
			number?: number | null;
			/** Whether the customer is the primary customer of the project. */
			is_primary_client?: boolean | null;
			/** Name of the project. */
			name?: string | null;
			/** Whether the project is a strict project. */
			is_strict_project?: boolean | null;
			/** Identifier of the project. */
			id?: string | null;
			/** Status of the project. */
			status?: string | null;
			/** Project group the project belongs to. */
			group?: {
				/** Prefix of the project group. */
				prefix?: string | null;
				/** Name of the project group. */
				name?: string | null;
				/** Identifier of the project group. */
				id?: string | null;
				/** Whether the project group is the default group. */
				is_default?: boolean | null;
				/** Type of the project group. */
				type?: string | null;
			} | null;
		}> | null;
		/** Pagination details. */
		page_info?: {
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether more records are available. */
			has_next_page?: boolean | null;
			/** Current page number. */
			page?: number | null;
		} | null;
	};
	'clientsAndCustomers.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'clientsAndCustomers.updateCustomerProjects': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.convertContactToClientUser': Record<string, ZohoProjectsJsonValue>;
	'contacts.create': {
		contacts?: Array<{
			id?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			invoice_rate?: string | null;
			clientId?: string | null;
			crm_contactId?: string | null;
			displayName?: string | null;
		}> | null;
	};
	'contacts.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': {
		PROFILES?: Array<{
			created_time?: string | null;
			updated_time?: string | null;
			is_primary?: boolean | null;
			created_user?: string | null;
			updated_time_format?: string | null;
			created_by_zpuid?: string | null;
			is_default?: boolean | null;
			type?: number | null;
			created_by?: string | null;
			name?: string | null;
			updated_by?: string | null;
			id?: string | null;
			is_client?: boolean | null;
			updated_by_zpuid?: string | null;
			updated_user?: string | null;
		}> | null;
		INVOICE_RATE?: string | null;
		NEW_CLIENT_ALLOWED?: boolean | null;
		PROJECTS?: Array<{
			PROJNUMBER?: string | null;
			PROJID?: string | null;
			PROJNAME?: string | null;
			ISADDED?: boolean | null;
		}> | null;
		LAST_NAME?: string | null;
		ISINVINTEG?: boolean | null;
		FIRST_NAME?: string | null;
		DISPLAY_NAME?: string | null;
		CLIENT_ID?: string | null;
		REDIRECTURL?: string | null;
		EMAIL_ID?: string | null;
		CONTACT_ID?: string | null;
		total_nonviewable_projects?: number | null;
	};
	'contacts.list': Array<{
		id?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		invoice_rate?: string | null;
		clientId?: string | null;
		crm_contactId?: string | null;
		displayName?: string | null;
	}>;
	'contacts.update': {
		id?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		invoice_rate?: string | null;
		clientId?: string | null;
		crm_contactId?: string | null;
		projects?: Array<ZohoProjectsJsonValue> | null;
		displayName?: string | null;
	};
	'customDomain.deleteCustomDomain':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'customDomain.getCustomDomainValidate': {
		has_ssl_certificate?: boolean | null;
		status?: string | null;
	};
	'customDomain.list': {
		has_ssl_certificate?: boolean | null;
		status?: string | null;
		domain?: string | null;
	};
	'customDomain.postCustomDomain': {
		has_ssl_certificate?: boolean | null;
		status?: string | null;
	};
	'customDomain.putCustomDomainStatus':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'customFunctions.executeACustomFunction': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'customModuleRecords.createARecord': ZohoProjectsJsonValue;
	'customModuleRecords.createMultipleRecords': {
		entities?: Array<{
			id?: string | null;
			is_external?: boolean | null;
			comments_count?: number | null;
			attachments_count?: number | null;
		}> | null;
		error?: Array<{
			index?: number | null;
			name?: string | null;
			status_code?: number | null;
			title?: string | null;
			error_type?: string | null;
			details?: Array<{
				message?: string | null;
				field_name?: string | null;
			}> | null;
		}> | null;
	};
	'customModuleRecords.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'customModuleRecords.get': {
		id?: string | null;
		is_closed?: boolean | null;
		comments_count?: number | null;
		attachments_count?: number | null;
	};
	'customModuleRecords.getEntitiesList': Array<{
		id?: string | null;
		name?: string | null;
		created_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_time?: string | null;
		updated_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		status?: {
			id?: string | null;
			name?: string | null;
			color?: string | null;
			color_hexcode?: string | null;
			is_closed_type?: boolean | null;
		} | null;
		layout?: {
			id?: string | null;
			name?: string | null;
			is_default?: boolean | null;
			type?: string | null;
		} | null;
		project?: {
			id?: string | null;
			key?: string | null;
			name?: string | null;
			project_type?: string | null;
			business_hours_id?: string | null;
			budget_info?: Record<string, ZohoProjectsJsonValue> | null;
		} | null;
		is_closed?: boolean | null;
		is_external?: boolean | null;
		comments_count?: number | null;
		attachments_count?: number | null;
	}>;
	'customModuleRecords.getRecordCount': {
		total_count?: number | null;
	};
	'customModuleRecords.restoreARecord': ZohoProjectsJsonValue;
	'customModuleRecords.trashARecord':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'customModuleRecords.update': ZohoProjectsJsonValue;
	'customModuleRecords.updateMultipleRecords': {
		entities?: Array<{
			id?: string | null;
			is_external?: boolean | null;
			comments_count?: number | null;
			attachments_count?: number | null;
		}> | null;
		error?: Array<{
			index?: number | null;
			id?: string | null;
			name?: string | null;
			status_code?: number | null;
			title?: string | null;
			error_type?: string | null;
			details?: Array<{
				message?: string | null;
			}> | null;
		}> | null;
	};
	'customViews.markViewAsFavouritePortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'customViews.markViewAsFavouriteProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'customViews.setViewAsDefaultPortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'customViews.setViewAsDefaultProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'customViews.unMarkViewAsFavouritePortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'customViews.unmarkViewAsFavouriteProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'dataBackup.getPortalExportHistory': Record<string, ZohoProjectsJsonValue>;
	'dataBackup.portalExportStatus': Record<string, ZohoProjectsJsonValue>;
	'dataBackup.schedulePortalExport': Record<string, ZohoProjectsJsonValue>;
	'documents.getATeamFolderAssociatedToAProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'documents.list': ZohoProjectsJsonValue;
	'eventComments.addNewEventComment': {
		updated_on?: string | null;
		event_id?: string | null;
		attachments?: Array<ZohoProjectsJsonValue> | null;
		created_on?: string | null;
		project_id?: string | null;
		added_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		addedvia?: string | null;
		id?: string | null;
		content?: string | null;
	};
	'eventComments.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'eventComments.get': ZohoProjectsJsonValue;
	'eventComments.getEventComments': Array<
		Record<string, ZohoProjectsJsonValue>
	>;
	'eventComments.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'events.create': {
		updated_on?: string | null;
		starts_at?: string | null;
		add_to_office365?: boolean | null;
		is_open?: boolean | null;
		attendees?: Array<{
			zpuid?: string | null;
			full_name?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		}> | null;
		addedvia?: string | null;
		title?: string | null;
		created_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		remind_before?: string | null;
		duration?: {
			duration?: string | null;
			hours?: string | null;
			minutes?: string | null;
			days?: string | null;
			duration_milli?: string | null;
		} | null;
		recurrence?: {
			name?: string | null;
			count?: string | null;
			type?: string | null;
			frequency?: string | null;
		} | null;
		addEventToO365?: boolean | null;
		project_id?: string | null;
		created_on?: string | null;
		comment_mail_id?: string | null;
		updated_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		location?: string | null;
		id?: string | null;
		ends_at?: string | null;
	};
	'events.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'events.get': {
		updated_on?: string | null;
		starts_at?: string | null;
		add_to_office365?: boolean | null;
		is_open?: boolean | null;
		attendees?: Array<{
			zpuid?: string | null;
			full_name?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		}> | null;
		addedvia?: string | null;
		title?: string | null;
		created_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		remind_before?: string | null;
		duration?: {
			duration?: string | null;
			hours?: string | null;
			minutes?: string | null;
			days?: string | null;
			duration_milli?: string | null;
		} | null;
		recurrence?: {
			name?: string | null;
			count?: string | null;
			type?: string | null;
			frequency?: string | null;
		} | null;
		addEventToO365?: boolean | null;
		project_id?: string | null;
		created_on?: string | null;
		comment_mail_id?: string | null;
		updated_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		location?: string | null;
		id?: string | null;
		ends_at?: string | null;
	};
	'events.getEventParticipants': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		users?: Array<{
			user_type?: string | null;
			last_name?: string | null;
			id?: string | null;
			first_name?: string | null;
			email?: string | null;
			zuid?: string | null;
		}> | null;
	};
	'events.list': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		events?: Array<{
			updated_on?: string | null;
			starts_at?: string | null;
			updatedby?: {
				user_type?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: string | null;
			} | null;
			add_to_office365?: boolean | null;
			is_open?: boolean | null;
			title?: string | null;
			remind_before?: string | null;
			duration?: {
				duration?: string | null;
				hours?: string | null;
				minutes?: string | null;
				days?: string | null;
				duration_milli?: string | null;
			} | null;
			recurrence?: {
				name?: string | null;
				count?: string | null;
				type?: string | null;
				frequency?: string | null;
			} | null;
			addEventToO365?: boolean | null;
			created_on?: string | null;
			createdby?: {
				user_type?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: string | null;
			} | null;
			comment_mail_id?: string | null;
			location?: string | null;
			id?: string | null;
			ends_at?: string | null;
		}> | null;
	};
	'events.update': {
		updated_on?: string | null;
		starts_at?: string | null;
		add_to_office365?: boolean | null;
		is_open?: boolean | null;
		attendees?: Array<{
			zpuid?: string | null;
			full_name?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		}> | null;
		addedvia?: string | null;
		title?: string | null;
		created_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		remind_before?: string | null;
		duration?: {
			duration?: string | null;
			hours?: string | null;
			minutes?: string | null;
			days?: string | null;
			duration_milli?: string | null;
		} | null;
		recurrence?: {
			name?: string | null;
			count?: string | null;
			type?: string | null;
			frequency?: string | null;
		} | null;
		addEventToO365?: boolean | null;
		project_id?: string | null;
		created_on?: string | null;
		comment_mail_id?: string | null;
		updated_by?: {
			invoiceRate?: string | null;
			zpuid?: string | null;
			full_name?: string | null;
			role?: string | null;
			roleId?: string | null;
			name?: string | null;
			last_name?: string | null;
			id?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			email?: string | null;
		} | null;
		location?: string | null;
		id?: string | null;
		ends_at?: string | null;
	};
	'extensions.get': {
		id?: string | null;
		display_name?: string | null;
		is_enabled?: boolean | null;
		is_private?: boolean | null;
		version?: string | null;
		app_uuid?: string | null;
		connections_available?: boolean | null;
		params_available?: boolean | null;
		triggers?: Record<string, ZohoProjectsJsonValue> | null;
		functions?: Record<string, ZohoProjectsJsonValue> | null;
		widgets?: Array<{
			id?: string | null;
			name?: string | null;
			original_name?: string | null;
			location_name?: string | null;
			location_display_name?: string | null;
			is_enabled?: boolean | null;
			all_projects?: boolean | null;
			all_modules?: boolean | null;
			all_profiles?: boolean | null;
			all_users?: boolean | null;
			projects?: Array<string> | null;
			modules?: Array<string> | null;
			profiles?: Array<string> | null;
			users?: Array<string> | null;
			allowed_modules?: Array<string> | null;
			url?: string | null;
		}> | null;
	};
	'extensions.installExtension': {
		id?: string | null;
		display_name?: string | null;
		is_enabled?: boolean | null;
		is_private?: boolean | null;
		version?: string | null;
		app_uuid?: string | null;
		connections_available?: boolean | null;
		params_available?: boolean | null;
		widgets?: Array<{
			id?: string | null;
			name?: string | null;
			location_name?: string | null;
			is_enabled?: boolean | null;
			all_projects?: boolean | null;
			all_modules?: boolean | null;
			all_profiles?: boolean | null;
			all_users?: boolean | null;
			modules?: Array<string> | null;
			projects?: Array<string> | null;
			users?: Array<string> | null;
			url?: string | null;
		}> | null;
	};
	'extensions.uninstallExtension':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'extensions.update': {
		id?: string | null;
		display_name?: string | null;
		is_enabled?: boolean | null;
		is_private?: boolean | null;
		version?: string | null;
		app_uuid?: string | null;
		widgets?: Array<{
			id?: string | null;
			name?: string | null;
			location_name?: string | null;
			is_enabled?: boolean | null;
			all_projects?: boolean | null;
			all_modules?: boolean | null;
			all_profiles?: boolean | null;
			all_users?: boolean | null;
			projects?: Array<string> | null;
			modules?: Array<string> | null;
			profiles?: Array<string> | null;
			users?: Array<string> | null;
			project_name?: string | null;
			url?: string | null;
		}> | null;
	};
	'extensions.updateExtensionVersion': {
		id?: string | null;
		display_name?: string | null;
		is_enabled?: boolean | null;
		version?: string | null;
		app_uuid?: string | null;
		widgets?: Array<{
			id?: string | null;
			name?: string | null;
			location_name?: string | null;
			is_enabled?: boolean | null;
			all_projects?: boolean | null;
			all_modules?: boolean | null;
			all_profiles?: boolean | null;
			all_users?: boolean | null;
			url?: string | null;
		}> | null;
	};
	'feedStatus.postProjectStatus': ZohoProjectsJsonValue;
	'feedStatus.projectStatus': ZohoProjectsJsonValue;
	'folder.associateFoldersToTheProject': ZohoProjectsJsonValue;
	'folder.createProjectFolders': ZohoProjectsJsonValue;
	'folder.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'folder.disassociateFolders':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'folder.get': ZohoProjectsJsonValue;
	'folder.list': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'folder.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forumAssociation.associateForumsToTask': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forumAssociation.disassociateForumsFromATask': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forumAssociation.getForums': {
		forums?: Array<{
			comment_count?: number | null;
			created_time?: string | null;
			flag?: string | null;
			last_modified_time?: string | null;
			mail_to?: string | null;
			link?: {
				self_url?: string | null;
			} | null;
			last_modified_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				business_hours_id?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: string | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			type?: string | null;
			is_sticky_post?: boolean | null;
			title?: string | null;
			content?: string | null;
			task_count?: number | null;
			last_activity_time?: string | null;
			added_via?: string | null;
			project_id?: string | null;
			is_announcement_post?: boolean | null;
			followers_count?: number | null;
			posted_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				business_hours_id?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: string | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			id?: string | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
		}> | null;
		/** Pagination details of the list. */
		page_info?: {
			/** Current page number. */
			page?: number | null;
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether another page of records exists. */
			has_next_page?: boolean | null;
		} | null;
	};
	'forumCategories.addNewCategory': {
		categories?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'forumCategories.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forumCategories.getCategories': Record<string, ZohoProjectsJsonValue>;
	'forumCategories.update': {
		categories?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'forumComments.addComment': Record<string, ZohoProjectsJsonValue>;
	'forumComments.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forumComments.get': Record<string, ZohoProjectsJsonValue>;
	'forumComments.getComments': Record<string, ZohoProjectsJsonValue>;
	'forumComments.getV3': {
		status_code?: number | null;
		response?: {
			forum_comments?: Array<{
				created_time?: string | null;
				is_best_answer?: boolean | null;
				attachments?: Array<ZohoProjectsJsonValue> | null;
				last_modified_time?: string | null;
				level?: string | null;
				status_info?: string | null;
				last_modified_by?: {
					zpuid?: string | null;
					name?: string | null;
					last_name?: string | null;
					id?: string | null;
					is_client_user?: boolean | null;
					first_name?: string | null;
					email?: string | null;
				} | null;
				type?: string | null;
				content?: string | null;
				forum_id?: string | null;
				added_via?: string | null;
				posted_by?: {
					zpuid?: string | null;
					name?: string | null;
					last_name?: string | null;
					id?: string | null;
					is_client_user?: boolean | null;
					first_name?: string | null;
					email?: string | null;
				} | null;
				id?: string | null;
			}> | null;
		} | null;
	};
	'forumComments.markBestAnswer': Record<string, ZohoProjectsJsonValue>;
	'forumComments.unmarkBestAnswer': Record<string, ZohoProjectsJsonValue>;
	'forumComments.update': Record<string, ZohoProjectsJsonValue>;
	'forumFollowers.followForum': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forumFollowers.getFollowersOfAForum': Record<string, ZohoProjectsJsonValue>;
	'forumFollowers.unfollowForum': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forums.create': Record<string, ZohoProjectsJsonValue>;
	'forums.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'forums.getTasksOfAForum': Record<string, ZohoProjectsJsonValue>;
	'forums.list': Record<string, ZohoProjectsJsonValue>;
	'forums.update': Record<string, ZohoProjectsJsonValue>;
	'forums.viewForumDetails': Record<string, ZohoProjectsJsonValue>;
	'holidays.createAHolidayList': {
		id?: string | null;
		name?: string | null;
		created_time?: string | null;
		updated_time?: string | null;
	};
	'holidays.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'holidays.get': Record<string, ZohoProjectsJsonValue>;
	'holidays.getAssociatedBusinessHours': {
		associated_business_hours?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'holidays.getHolidayLists': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
		list_view_fields?: {
			all?: Array<{
				is_removable?: boolean | null;
				isLookupField?: boolean | null;
				is_encrypted?: boolean | null;
				is_custom_edit?: boolean | null;
				column_name?: string | null;
				is_editable?: boolean | null;
				is_default_field?: boolean | null;
				is_resolution?: boolean | null;
				display_name?: string | null;
				is_default?: boolean | null;
				field_properties?: Record<string, ZohoProjectsJsonValue> | null;
				table_name?: string | null;
				is_default_unassociated?: boolean | null;
				min_char?: number | null;
				cfid?: string | null;
				is_editform_only?: boolean | null;
				is_pii?: boolean | null;
				field_type_integer?: number | null;
				max_char?: number | null;
				data_type_integer?: number | null;
				field_type?: string | null;
			}> | null;
			column_size?: Record<string, ZohoProjectsJsonValue> | null;
			selected?: Array<{
				is_removable?: boolean | null;
				isLookupField?: boolean | null;
				is_encrypted?: boolean | null;
				is_custom_edit?: boolean | null;
				column_name?: string | null;
				is_editable?: boolean | null;
				is_default_field?: boolean | null;
				is_resolution?: boolean | null;
				display_name?: string | null;
				is_default?: boolean | null;
				field_properties?: Record<string, ZohoProjectsJsonValue> | null;
				table_name?: string | null;
				is_default_unassociated?: boolean | null;
				min_char?: number | null;
				cfid?: string | null;
				is_editform_only?: boolean | null;
				is_pii?: boolean | null;
				field_type_integer?: number | null;
				max_char?: number | null;
				data_type_integer?: number | null;
				field_type?: string | null;
			}> | null;
		} | null;
		holiday_list?: Array<{
			created_time?: string | null;
			updated_time?: string | null;
			name?: string | null;
			updated_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				id?: string | null;
			} | null;
			associated_business_hours?: Array<{
				name?: string | null;
				id?: string | null;
			}> | null;
			id?: string | null;
			created_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				id?: string | null;
			} | null;
			associated_business_hour_count?: string | null;
		}> | null;
	};
	'holidays.list': {
		holidays?: Array<{
			created_time?: string | null;
			updated_time?: string | null;
			holiday_date?: string | null;
			name?: string | null;
			id?: string | null;
			holiday_list_id?: string | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
	};
	'holidays.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueAttachment.associateAttachments': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueAttachment.dissociateAttachment': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueAttachment.getAttachments': ZohoProjectsJsonValue;
	'issueComments.addComment': ZohoProjectsJsonValue;
	'issueComments.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueComments.get': ZohoProjectsJsonValue;
	'issueComments.getCommentAttachment': ZohoProjectsJsonValue;
	'issueComments.getComments': ZohoProjectsJsonValue;
	'issueComments.update': ZohoProjectsJsonValue;
	'issueCustomViews.get': ZohoProjectsJsonValue;
	'issueCustomViews.getCustomViews': {
		shared_views?: Array<{
			custom_view_id?: string | null;
			module_id?: string | null;
			name?: string | null;
			description?: string | null;
			access_type?: string | null;
			project_access_type?: string | null;
			is_custom_column?: boolean | null;
			is_default?: boolean | null;
			custom_view_owner?: string | null;
			is_favourite?: boolean | null;
			is_anchored?: boolean | null;
			is_editable?: boolean | null;
			is_deletable?: boolean | null;
			overview_access?: boolean | null;
		}> | null;
		favourites?: Array<{
			custom_view_id?: string | null;
			module_id?: string | null;
			name?: string | null;
			description?: string | null;
			access_type?: string | null;
			project_access_type?: string | null;
			is_custom_column?: boolean | null;
			is_default?: boolean | null;
			custom_view_owner?: string | null;
			is_favourite?: boolean | null;
			is_anchored?: boolean | null;
			is_editable?: boolean | null;
			is_deletable?: boolean | null;
			overview_access?: boolean | null;
		}> | null;
		default_views?: Array<{
			custom_view_id?: string | null;
			module_id?: string | null;
			name?: string | null;
			description?: string | null;
			access_type?: string | null;
			project_access_type?: string | null;
			is_custom_column?: boolean | null;
			is_default?: boolean | null;
			custom_view_owner?: string | null;
			is_favourite?: boolean | null;
			is_anchored?: boolean | null;
			is_editable?: boolean | null;
			is_deletable?: boolean | null;
			overview_access?: boolean | null;
		}> | null;
		custom_views?: Array<{
			custom_view_id?: string | null;
			module_id?: string | null;
			name?: string | null;
			description?: string | null;
			access_type?: string | null;
			project_access_type?: string | null;
			is_custom_column?: boolean | null;
			is_default?: boolean | null;
			custom_view_owner?: string | null;
			is_favourite?: boolean | null;
			is_anchored?: boolean | null;
			is_editable?: boolean | null;
			is_deletable?: boolean | null;
			overview_access?: boolean | null;
		}> | null;
	};
	'issueCustomViews.list': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueFollowers.addIssueFollowers': ZohoProjectsJsonValue;
	'issueFollowers.followanIssue': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueFollowers.getFollowersOfAnIssue': ZohoProjectsJsonValue;
	'issueFollowers.getFollowersofanIssueV31': ZohoProjectsJsonValue;
	'issueFollowers.removeFollowers': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueFollowers.unfollowanIssue': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueLinkTypes.createorUpdateLinkType': ZohoProjectsJsonValue;
	'issueLinkTypes.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueLinkTypes.getLinkTypes': ZohoProjectsJsonValue;
	'issueLinking.bulkLinkIssues': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueLinking.changeLinkType':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'issueLinking.createIssueLinkV31': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueLinking.deleteIssueLinksV31': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueLinking.getLinkedIssues': ZohoProjectsJsonValue;
	'issueLinking.getLinkedIssuesV31': ZohoProjectsJsonValue;
	'issueLinking.linkIssues': ZohoProjectsJsonValue;
	'issueLinking.unlinkIssues': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueLinking.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueResolution.addResolution': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueResolution.addResolutionV31': ZohoProjectsJsonValue;
	'issueResolution.deleteResolution': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueResolution.deleteResolutionV31': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueResolution.getResolution': ZohoProjectsJsonValue;
	'issueResolution.getResolutionV31': ZohoProjectsJsonValue;
	'issueResolution.updateResolution': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueResolution.updateResolutionV31': ZohoProjectsJsonValue;
	'issueTaskMapping.associateTasksForAnIssue': ZohoProjectsJsonValue;
	'issueTaskMapping.bulkAssociateTasks': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueTaskMapping.dissociateTask': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueTaskMapping.getAssociatedIssuesforaTask': ZohoProjectsJsonValue;
	'issueTaskMapping.getAssociatedTasks': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueTaskMapping.getAssociatedTasksOfIssues': {
		/** Tasks associated with the requested issues. */
		associated_tasks?: Array<{
			/** ID of the associated task. */
			id?: string | null;
			/** Name of the associated task. */
			title?: string | null;
			/** ID of the issue the task is associated with. */
			issue_id?: string | null;
		}> | null;
		/** Pagination details of the result. */
		page_info?: {
			/** Current page number. */
			page?: number | null;
			/** Number of entries per page. */
			per_page?: number | null;
			/** Number of entries returned in this page. */
			count?: number | null;
			/** Whether more entries are available on the next page. */
			has_next_page?: boolean | null;
		} | null;
	};
	'issueTaskMapping.getAssociatedTasksforanIssue': ZohoProjectsJsonValue;
	'issueTaskMapping.linkTaskstoIssues': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issueTaskMapping.unlinkTasksfromIssues': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issues.cloneAnIssue': ZohoProjectsJsonValue;
	'issues.create': {
		id?: string | null;
		prefix?: string | null;
		name?: string | null;
		project?: {
			id?: string | null;
			name?: string | null;
		} | null;
		flag?: string | null;
		created_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		status?: {
			id?: string | null;
			name?: string | null;
			color?: string | null;
			color_hexcode?: string | null;
			is_closed_type?: boolean | null;
		} | null;
		assignee?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		last_updated_time?: string | null;
		severity?: {
			id?: string | null;
			value?: string | null;
		} | null;
		classification?: {
			id?: string | null;
			value?: string | null;
		} | null;
		is_it_reproducible?: {
			id?: string | null;
			value?: string | null;
		} | null;
		module?: {
			id?: string | null;
			value?: string | null;
		} | null;
		added_via?: string | null;
	};
	'issues.delete': ZohoProjectsJsonValue;
	'issues.get': ZohoProjectsJsonValue;
	'issues.getIssueActivities': ZohoProjectsJsonValue;
	'issues.getIssueDescription': ZohoProjectsJsonValue;
	'issues.getStatusTimelineV31': ZohoProjectsJsonValue;
	'issues.getStatusTransition': ZohoProjectsJsonValue;
	'issues.list': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
		issues?: Array<{
			id?: string | null;
			prefix?: string | null;
			name?: string | null;
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			flag?: string | null;
			created_time?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			status?: {
				id?: string | null;
				name?: string | null;
				color?: string | null;
				color_hexcode?: string | null;
				is_closed_type?: boolean | null;
			} | null;
			assignee?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			last_updated_time?: string | null;
			severity?: {
				id?: string | null;
				value?: string | null;
			} | null;
			classification?: {
				id?: string | null;
				value?: string | null;
			} | null;
			is_it_reproducible?: {
				id?: string | null;
				value?: string | null;
			} | null;
			module?: {
				id?: string | null;
				value?: string | null;
			} | null;
			rate_per_hour?: number | null;
			cost_per_hour?: number | null;
			added_via?: string | null;
		}> | null;
	};
	'issues.listV3': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
		issues?: Array<{
			id?: string | null;
			prefix?: string | null;
			name?: string | null;
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			flag?: string | null;
			created_time?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			status?: {
				id?: string | null;
				name?: string | null;
				color?: string | null;
				color_hexcode?: string | null;
				is_closed_type?: boolean | null;
			} | null;
			assignee?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			last_updated_time?: string | null;
			severity?: {
				id?: string | null;
				value?: string | null;
			} | null;
			classification?: {
				id?: string | null;
				value?: string | null;
			} | null;
			is_it_reproducible?: {
				id?: string | null;
				value?: string | null;
			} | null;
			module?: {
				id?: string | null;
				value?: string | null;
			} | null;
			rate_per_hour?: number | null;
			cost_per_hour?: number | null;
			added_via?: string | null;
		}> | null;
	};
	'issues.moveAnIssue': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'issues.update': ZohoProjectsJsonValue;
	'leaves.addLeaves': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'leaves.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'leaves.get': {
		leaves?: Array<{
			reason?: string | null;
			created_time?: string | null;
			reference_id?: string | null;
			from_date?: string | null;
			to_date?: string | null;
			id?: string | null;
			type?: string | null;
			user?: {
				zpuid?: string | null;
				name?: string | null;
				last_name?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: number | null;
			} | null;
		}> | null;
	};
	'leaves.list': {
		leaves?: Array<{
			reason?: string | null;
			created_time?: string | null;
			reference_id?: string | null;
			from_date?: string | null;
			to_date?: string | null;
			id?: string | null;
			type?: string | null;
			user?: {
				zpuid?: string | null;
				name?: string | null;
				last_name?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: number | null;
			} | null;
		}> | null;
		page_info?: {
			/** Current page number. */
			page?: number | null;
			/** Number of entries per page. */
			per_page?: number | null;
			/** Whether more pages are available. */
			has_next_page?: boolean | null;
		} | null;
	};
	'leaves.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'marketplace.deleteProperty': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'marketplace.getExtensionConfiguration': {
		configs?: Array<ZohoProjectsJsonValue> | null;
	};
	'marketplace.getProperty': Record<string, ZohoProjectsJsonValue>;
	'marketplace.storeProperty': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'marketplace.updateProperty': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'meta.getBlockingwaitingTasks': {
		dependency_status?: string | null;
		tasks?: Array<{
			prefix?: string | null;
			name?: string | null;
			id?: string | null;
			tasklist?: {
				id?: string | null;
			} | null;
		}> | null;
	};
	'moduleFields.createOrUpdateField':
		| {
				id?: string | null;
				field_name?: string | null;
				display_name?: string | null;
				field_type?: string | null;
				is_default?: boolean | null;
				field_property?: {
					field_type_properties?: {
						max_options_allowed?: number | null;
						max_options_select?: number | null;
						options_type?: string | null;
					} | null;
					context_property?: {
						default_value?: string | null;
						is_mandatory?: boolean | null;
						has_info?: boolean | null;
					} | null;
					is_pii?: boolean | null;
					is_encrypted?: boolean | null;
					metadata_property?: {
						is_property_mutable?: boolean | null;
						is_removable?: boolean | null;
						is_mandate_enabled?: boolean | null;
						has_field_level_permission?: boolean | null;
					} | null;
					scope?: string | null;
				} | null;
				is_deactivated?: boolean | null;
		  }
		| {
				is_default?: boolean | null;
				field_property?: {
					is_pii?: boolean | null;
					is_encrypted?: boolean | null;
					scope?: string | null;
					description?: string | null;
					field_type_properties?: {
						max_length?: number | null;
					} | null;
					context_property?: {
						is_mandatory?: boolean | null;
						has_info?: boolean | null;
					} | null;
				} | null;
				id?: string | null;
				display_name?: string | null;
				field_type?: string | null;
				field_name?: string | null;
		  };
	'moduleFields.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'moduleFields.getAssociatedLayouts': Array<
		Record<string, ZohoProjectsJsonValue>
	>;
	'moduleFields.getAssociatedProjects': Array<{
		id?: string | null;
		name?: string | null;
	}>;
	'moduleFields.getFieldInfoForACustomModule': Array<{
		id?: string | null;
		field_name?: string | null;
		display_name?: string | null;
		field_type?: string | null;
		is_default?: boolean | null;
		field_property?: {
			field_type_properties?: {
				date_storage_type?: string | null;
			} | null;
			context_property?: {
				is_mandatory?: boolean | null;
				has_info?: boolean | null;
			} | null;
			is_pii?: boolean | null;
			is_encrypted?: boolean | null;
			metadata_property?: {
				is_property_mutable?: boolean | null;
				is_removable?: boolean | null;
				is_mandate_enabled?: boolean | null;
				has_field_level_permission?: boolean | null;
			} | null;
			scope?: string | null;
		} | null;
		is_deactivated?: boolean | null;
	}>;
	'moduleIntegration.getIntegrationDetails': ZohoProjectsJsonValue;
	'moduleIntegrationField.getModulesFields': {
		data?: Array<{
			api_name?: string | null;
			data_type?: string | null;
			display_name?: string | null;
			json_type?: string | null;
		}> | null;
	};
	'moduleIntegrationField.getServices': {
		data?: Array<{
			api_name?: string | null;
			display_name?: string | null;
		}> | null;
	};
	'moduleIntegrationField.getServicesModules': {
		data?: Array<{
			api_name?: string | null;
			display_name?: string | null;
		}> | null;
	};
	'moduleLayouts.createALayout': {
		name?: string | null;
		id?: string | null;
		is_default?: boolean | null;
		type?: string | null;
	};
	'moduleLayouts.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'moduleLayouts.disassociateAFieldFromALayout': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'moduleLayouts.get': {
		id?: string | null;
		name?: string | null;
		is_default?: boolean | null;
		type?: string | null;
		sections?: Array<{
			id?: string | null;
			is_default?: boolean | null;
			fields?: Array<{
				id?: string | null;
				field_name?: string | null;
				display_name?: string | null;
				field_type?: string | null;
				is_default?: boolean | null;
				field_property?: {
					field_type_properties?: {
						max_length?: number | null;
					} | null;
					context_property?: {
						is_mandatory?: boolean | null;
						has_info?: boolean | null;
					} | null;
					is_pii?: boolean | null;
					is_encrypted?: boolean | null;
					metadata_property?: {
						is_property_mutable?: boolean | null;
						is_removable?: boolean | null;
						is_mandate_enabled?: boolean | null;
						has_field_level_permission?: boolean | null;
					} | null;
					scope?: string | null;
				} | null;
				is_deactivated?: boolean | null;
			}> | null;
			is_rename_enabled?: boolean | null;
			is_field_association_enabled?: boolean | null;
			is_reorder_enabled?: boolean | null;
			is_removable?: boolean | null;
		}> | null;
	};
	'moduleLayouts.getAssociatedEntitiesOfLayout': Array<
		Record<string, ZohoProjectsJsonValue>
	>;
	'moduleLayouts.getDefaultLayout': {
		id?: string | null;
		name?: string | null;
		is_default?: boolean | null;
		type?: string | null;
	};
	'moduleLayouts.getLayoutList': Array<{
		/** Total number of associated entities. Always use this for the total. */
		associated_entities_count?: number | null;
		/** A preview subset of the associated entities, returned only when the is_association_info_needed filter is set. Its length is capped by an internal limit and is not part of the contract: do not assume a fixed number of elements. Use associated_entities_count for the total and… */
		associated_entities?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
		}> | null;
		id?: string | null;
		name?: string | null;
		is_default?: boolean | null;
		type?: string | null;
	}>;
	'moduleLayouts.update': ZohoProjectsJsonValue;
	'moduleMeta.getModuleFields': {
		fields?: Array<{
			api_name?: string | null;
			id?: string | null;
			display_name?: string | null;
			type?: string | null;
		}> | null;
	};
	'moduleOptions.createBulkOptions':
		| ZohoProjectsJsonValue
		| Record<string, ZohoProjectsJsonValue>;
	'moduleOptions.deleteOrDisassociateBulkOptions': {
		custom_options?: Array<ZohoProjectsJsonValue> | null;
	};
	'moduleOptions.getOptionsListForAField': Array<{
		id?: string | null;
		value?: string | null;
	}>;
	'moduleOptions.updateBulkOptions': {
		custom_options?: Array<{
			id?: string | null;
			value?: string | null;
		}> | null;
	};
	'moduleSections.createOrUpdateSection':
		| ZohoProjectsJsonValue
		| Record<string, ZohoProjectsJsonValue>;
	'moduleSections.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'modules.create': Record<string, ZohoProjectsJsonValue>;
	'modules.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'modules.get': {
		id?: string | null;
		api_name?: string | null;
		singular_name?: string | null;
		plural_name?: string | null;
		icon_class?: string | null;
		type?: string | null;
		status?: string | null;
		is_global_module?: boolean | null;
		is_all_projects?: boolean | null;
		is_all_profiles?: boolean | null;
		tabName?: string | null;
		module_name?: string | null;
		is_overview_needed?: boolean | null;
		module_property?: {
			search_module_id?: string | null;
			is_indexed_module?: boolean | null;
			default_layout_type?: string | null;
		} | null;
	};
	'modules.getConfiguration': {
		/** Field types that can be added to the module. */
		supported_field_types?: Array<string> | null;
		datatype_limitations?: Array<{
			data_type?: string | null;
			allowed_fields?: string | null;
			used_fields?: string | null;
			deactivated_fields?: string | null;
			shared_field_types?: Array<{
				field_type?: string | null;
				allowed_fields?: string | null;
				used_fields?: string | null;
			}> | null;
		}> | null;
	};
	'modules.getGlobalStatuses': ZohoProjectsJsonValue;
	'modules.list': Array<{
		id?: string | null;
		api_name?: string | null;
		singular_name?: string | null;
		icon_class?: string | null;
		type?: string | null;
		status?: string | null;
		is_global_module?: boolean | null;
		is_all_projects?: boolean | null;
		is_all_profiles?: boolean | null;
		/** Whether the module is shown in the project overview. Same value as is_overview_needed. */
		overviewNeeded?: boolean | null;
		tabName?: string | null;
		module_name?: string | null;
		is_overview_needed?: boolean | null;
		module_property?: {
			search_module_id?: string | null;
			is_indexed_module?: boolean | null;
			default_layout_type?: string | null;
		} | null;
	}>;
	'modules.moveAModuleToTrash': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'modules.recoverAModule': ZohoProjectsJsonValue;
	'modules.update': Record<string, ZohoProjectsJsonValue>;
	'modules.updateV3': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'myPermissions.getCurrentUserFieldPermissionDetails': Array<{
		zpuid?: string | null;
		module?: string | null;
		api_name?: string | null;
		module_display_name?: string | null;
		field_id?: string | null;
		actions?: Array<string> | null;
		is_mandatory?: boolean | null;
		module_id?: string | null;
		key_ref?: string | null;
		display_name?: string | null;
		field_category?: string | null;
		field_type?: string | null;
		module_type?: string | null;
		/** Whether the field is hidden from the user. */
		is_hidden?: boolean | null;
	}>;
	'myPermissions.getCurrentUserFieldPermissions': Array<{
		module?: string | null;
		actions?: Array<ZohoProjectsJsonValue> | null;
	}>;
	'myPermissions.getCurrentUserFieldPermissionsInProject': Array<{
		zpuid?: string | null;
		module?: string | null;
		api_name?: string | null;
		module_display_name?: string | null;
		field_id?: string | null;
		actions?: Array<string> | null;
		project_id?: string | null;
		module_id?: string | null;
		display_name?: string | null;
		field_category?: string | null;
		field_type?: string | null;
		module_type?: string | null;
		/** Whether the field is hidden from the user. */
		is_hidden?: boolean | null;
		/** Reference key of the field, in the form module.field. */
		key_ref?: string | null;
	}>;
	'myPermissions.getCurrentUserPermissionsInProject': Array<{
		module?: string | null;
		actions?: Array<ZohoProjectsJsonValue> | null;
	}>;
	'payments.getLicenseDetails': {
		license?: {
			zoid?: string | null;
			company_name?: string | null;
			owner?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				full_name?: string | null;
			} | null;
			org_created_time?: string | null;
			expiry_date?: string | null;
			plan?: {
				frequency?: string | null;
				project_plan?: string | null;
				bug_plan?: string | null;
				is_trial_enabled?: boolean | null;
			} | null;
			addons?: Array<{
				name?: string | null;
				value?: number | null;
			}> | null;
			credits?: Array<{
				name?: string | null;
				total?: number | null;
				used?: number | null;
				purchased?: number | null;
			}> | null;
			users?: {
				portal_users?: {
					allowed?: number | null;
					active?: number | null;
					inactive?: number | null;
				} | null;
				client?: {
					allowed?: number | null;
					active?: number | null;
					inactive?: number | null;
				} | null;
				readonly?: {
					allowed?: number | null;
					active?: number | null;
					inactive?: number | null;
				} | null;
				lite?: {
					allowed?: number | null;
					active?: number | null;
					inactive?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'permissions.grantAccessForAProfile':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'permissions.grantFieldAccessForAProfile':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'permissions.list': ZohoProjectsJsonValue;
	'permissions.listV3': Array<{
		module?: string | null;
		api_name?: string | null;
		module_display_name?: string | null;
		field_id?: string | null;
		actions?: Array<ZohoProjectsJsonValue> | null;
		is_hidden?: boolean | null;
		module_id?: string | null;
		key_ref?: string | null;
		display_name?: string | null;
		field_category?: string | null;
		field_type?: string | null;
		module_type?: string | null;
	}>;
	'permissions.listV3Getfieldpermissionforprofiles': Record<
		string,
		Array<{
			module?: string | null;
			api_name?: string | null;
			module_display_name?: string | null;
			field_id?: string | null;
			actions?: Array<string> | null;
			is_hidden?: boolean | null;
			module_id?: string | null;
			key_ref?: string | null;
			display_name?: string | null;
			field_category?: string | null;
			field_type?: string | null;
			module_type?: string | null;
		}>
	>;
	'permissions.listV3Getpermissionforaprofile': Array<{
		module?: string | null;
		actions?: Array<ZohoProjectsJsonValue> | null;
	}>;
	'permissions.listV3Getpermissionforprofiles': {
		number?: Array<{
			module?: string | null;
			actions?: string | null;
		}> | null;
	};
	'permissions.revokeAccessForAProfile':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'permissions.revokeFieldAccessForAProfile':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'phaseComments.addComment': ZohoProjectsJsonValue;
	'phaseComments.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'phaseComments.getComments': ZohoProjectsJsonValue;
	'phaseComments.update': ZohoProjectsJsonValue;
	'phaseFollowers.addFollowers': {
		followers?: Array<{
			zpuid?: string | null;
			name?: string | null;
			last_name?: string | null;
			first_name?: string | null;
			email?: string | null;
			zuid?: string | null;
		}> | null;
	};
	'phaseFollowers.getFollowers': Record<string, ZohoProjectsJsonValue>;
	'phaseFollowers.removeFollowers': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'phases.clonePhase': {
		id?: string | null;
	};
	'phases.create': ZohoProjectsJsonValue;
	'phases.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'phases.get': ZohoProjectsJsonValue;
	'phases.getPhaseActivities': Record<string, ZohoProjectsJsonValue>;
	'phases.getStatusTransition': Array<{
		updated_status?: {
			color?: string | null;
			name?: string | null;
			id?: string | null;
			is_closed?: boolean | null;
		} | null;
		updated_on?: string | null;
		updated_by?: {
			zpuid?: string | null;
			id?: string | null;
			display_name?: string | null;
			email?: string | null;
		} | null;
		previous_status?: {
			color?: string | null;
			name?: string | null;
			id?: string | null;
		} | null;
	}>;
	'phases.list': ZohoProjectsJsonValue;
	'phases.listV31': ZohoProjectsJsonValue;
	'phases.movePhase': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'phases.update': ZohoProjectsJsonValue;
	'pins.createTimeLogPin': ZohoProjectsJsonValue;
	'pins.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'pins.getPinnedTimeLogsPortal': ZohoProjectsJsonValue;
	'pins.list': ZohoProjectsJsonValue;
	'pins.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'portals.get': {
		portal_details?: {
			owner?: {
				zpuid?: string | null;
				full_name?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: number | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			business_details?: {
				start_time?: string | null;
				weekends?: Array<ZohoProjectsJsonValue> | null;
				time_format?: string | null;
				working_days?: Array<ZohoProjectsJsonValue> | null;
				week_start_day?: string | null;
				end_time?: string | null;
				week_start_year?: string | null;
				date_format?: string | null;
			} | null;
			logo_url?: string | null;
			timezone?: string | null;
			name?: string | null;
			id?: number | null;
			plan_details?: {
				projects_service_plan?: string | null;
				bugtracker_service_plan?: string | null;
			} | null;
			org_name?: string | null;
			is_customdomain_enabled?: boolean | null;
		} | null;
	};
	'portals.list': {
		/** The portals accessible to the current user that match the requested filters. */
		portals?: Array<{
			/** Unique, immutable identifier of the portal. Pass this value as <code>portal_id</code> in every portal-scoped API. */
			id?: string | null;
			/** Name of the portal as it appears in its URL. */
			name?: string | null;
			/** Environment the portal belongs to. Either <code>production</code> or <code>sandbox</code>. */
			environment?: string | null;
			/** Web address of the portal. */
			url?: string | null;
			/** Address of the portal logo image. Falls back to the default Zoho Projects logo when the portal has no custom logo. */
			logo_url?: string | null;
			/** IANA time zone of the portal. Every date and time returned by the portal-scoped APIs is expressed in this zone. */
			timezone?: string | null;
			/** Indicates whether this is the default portal of the current user. Change it with the [Update Portal Details API](portals#portals_update_portal_details). */
			is_default_portal?: boolean | null;
			/** Registered company or organization name of the portal. */
			company_name?: string | null;
			/** Profile held by the current user in this portal, which determines the permissions available to them. */
			profile?: {
				/** Display name of the profile, for example Portal Owner, Admin or Employee. */
				name?: string | null;
				/** Unique identifier of the profile. */
				id?: string | null;
			} | null;
			/** Owner of the portal. */
			owner?: {
				/** Zoho account identifier of the portal owner. */
				zuid?: number | null;
				/** Zoho Projects user identifier of the portal owner. Use this value wherever a user id is required. */
				zpuid?: string | null;
				/** Name of the portal owner. */
				name?: string | null;
				/** First name of the portal owner. */
				first_name?: string | null;
				/** Last name of the portal owner. Empty when the owner has no last name recorded. */
				last_name?: string | null;
				/** First and last name of the portal owner combined. */
				full_name?: string | null;
				/** Email address of the portal owner. */
				email?: string | null;
			} | null;
			/** Subscription plans active on the portal. */
			plan_details?: {
				/** Plan the portal is subscribed to for Zoho Projects, for example Free, Premium or Enterprise. */
				project_plan?: string | null;
				/** Plan the portal is subscribed to for the issue tracker, for example Free, Premium or Enterprise. */
				bug_plan?: string | null;
			} | null;
		}> | null;
	};
	'profiles.create': {
		is_primary?: boolean | null;
		name?: string | null;
		is_customized?: boolean | null;
		id?: string | null;
		type?: string | null;
		is_default?: boolean | null;
	};
	'profiles.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'profiles.get': {
		/** Profile ID. */
		id?: string | null;
		/** Profile name. */
		name?: string | null;
		/** Profile type code. */
		type?: string | null;
		/** Whether the profile is system defined. */
		is_default?: boolean | null;
		/** Whether the profile is marked as the default profile. */
		is_primary?: boolean | null;
	};
	'profiles.list': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
		} | null;
		profiles?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			is_default?: boolean | null;
			is_primary?: boolean | null;
		}> | null;
	};
	'profiles.setDefaultProfile': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'profiles.update':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'projectComments.addComment': ZohoProjectsJsonValue;
	'projectComments.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectComments.get': ZohoProjectsJsonValue;
	'projectComments.getComments': {
		/** Comments posted on the project. */
		comments?: Array<Record<string, ZohoProjectsJsonValue>> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
			sort_order?: Array<{
				ascending?: boolean | null;
			}> | null;
		} | null;
	};
	'projectComments.update': ZohoProjectsJsonValue;
	'projectContacts.associateExistingContacts': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectContacts.deleteMultipleContacts': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectContacts.disassociateContact': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectContacts.getCustomerContactsByProject': Array<{
		id?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		invoice_rate?: string | null;
		clientId?: string | null;
		crm_contactId?: string | null;
		displayName?: string | null;
	}>;
	'projectCustomView.getCustomViewList': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomView.projectsCustomViewDetailsAssociatedFields': ZohoProjectsJsonValue;
	'projectCustomView.updateProjectsDefaultView': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomView.updateProjectsFavoriteView': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomers.addCustomersByProject': {
		clients?: Array<{
			customer_type?: string | null;
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'projectCustomers.associateCustomersToProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomers.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomers.deleteV3': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectCustomers.getCrmAccountsOfAProject': {
		accounts?: Array<{
			client_company?: {
				name?: string | null;
				id?: string | null;
			} | null;
			name?: string | null;
			id?: string | null;
		}> | null;
		info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
	};
	'projectCustomers.getCrmContactsOfAProject': {
		contacts?: Array<ZohoProjectsJsonValue> | null;
		info?: {
			per_page?: number | null;
			has_next_page?: string | null;
			page?: number | null;
		} | null;
	};
	'projectCustomers.getCrmDealsAssociatedWithAProject': {
		/** Zoho CRM deals associated with the project. */
		deals?: Array<{
			/** Owner of the deal in Zoho CRM. */
			owner?: {
				/** Name of the deal owner. */
				name?: string | null;
				/** Identifier of the deal owner in Zoho CRM. */
				id?: string | null;
				/** Email address of the deal owner. */
				email?: string | null;
			} | null;
			/** Name of the deal. */
			name?: string | null;
			/** Identifier of the deal in Zoho CRM. */
			id?: string | null;
			/** Zoho CRM account the deal belongs to. */
			account?: {
				/** Name of the account. */
				name?: string | null;
				/** Identifier of the account in Zoho CRM. */
				id?: string | null;
			} | null;
		}> | null;
		/** Pagination details. */
		info?: {
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether more records are available, as the text true or false. */
			has_next_page?: string | null;
			/** Current page number. */
			page?: number | null;
		} | null;
	};
	'projectCustomers.getProjectCustomersAll': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		customers?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			is_primary?: boolean | null;
			associated_user_count?: number | null;
		}> | null;
	};
	'projectCustomers.getProjectUsersByCustomer': {
		/** Customers with their client users. */
		clients?: Array<{
			/** Whether the customer is the primary customer of the project. */
			is_primary?: boolean | null;
			/** Identifier of the linked Zoho CRM account. */
			zohocrm_account_id?: string | null;
			/** Name of the customer. */
			name?: string | null;
			/** Identifier of the customer. */
			id?: string | null;
			/** Client users of the customer. */
			users?: Array<{
				/** Cost rate of the user. */
				costRate?: string | null;
				/** Time the user was added. */
				added_time?: string | null;
				/** Whether the user is active. */
				is_active?: boolean | null;
				/** Time the invitation was sent. */
				time_of_request?: string | null;
				/** Whether the user has accepted the invitation. */
				is_confirmed?: boolean | null;
				/** Profile of the user. */
				profile?: {
					/** Name of the profile. */
					name?: string | null;
					/** Identifier of the profile. */
					id?: string | null;
					/** Type of the profile. */
					type?: string | null;
					/** Whether the profile is a default profile. */
					is_default?: boolean | null;
				} | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Display name of the user. */
				display_name?: string | null;
				/** Cost per hour of the user. */
				cost_per_hour?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** Type of the user. */
				user_type?: string | null;
				/** Identifier of the user in the portal. */
				id?: string | null;
				/** Invoice rate of the user. */
				invoice?: string | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Email address of the user. */
				email?: string | null;
				/** Status of the user. */
				status?: string | null;
				/** Budget details of the user in the project. */
				budget?: {
					/** Billing rate per hour of the user. */
					rate_per_hour?: string | null;
					/** Cost per hour of the user. */
					cost_per_hour?: string | null;
					/** Budget type of the user. */
					type?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Pagination details. */
		page_info?: {
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether more records are available. */
			has_next_page?: boolean | null;
			/** Total number of client users. */
			count?: number | null;
			/** Total number of customers. */
			total_clients?: number | null;
			/** Total number of contacts. */
			total_contacts?: number | null;
			/** Current page number. */
			page?: number | null;
			/** Total number of users. */
			total_users?: number | null;
		} | null;
	};
	'projectCustomers.updatePrimaryCustomer': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectExport.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectExport.exportOrScheduleProjectExport': ZohoProjectsJsonValue;
	'projectExport.getProjectExportForm': ZohoProjectsJsonValue;
	'projectExport.getProjectExportsDetails': ZohoProjectsJsonValue;
	'projectExport.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroup.createProjectGroup': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		created_on?: string | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_on?: string | null;
	};
	'projectGroup.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroup.getUsersProjectGroups': {
		'project-groups'?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'projectGroup.list': {
		'project-groups'?: Array<{
			sequence?: string | null;
			has_edit_access?: boolean | null;
			prefix?: string | null;
			associated_projects?: string | null;
			name?: string | null;
			id?: string | null;
			type?: string | null;
			is_default?: boolean | null;
		}> | null;
	};
	'projectGroup.update': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		created_on?: string | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_on?: string | null;
	};
	'projectTags.associateTagsToEntity': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectTags.disassociateTagsFromEntity': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectTags.getProjectTags': {
		column_size?: Record<string, ZohoProjectsJsonValue> | null;
		page_info?: {
			per_page?: string | null;
			has_next_page?: string | null;
			count?: string | null;
			page?: string | null;
			sort_by?: Array<{
				field_names?: Array<ZohoProjectsJsonValue> | null;
				order_by?: string | null;
			}> | null;
		} | null;
		tags?: Array<{
			updated_time?: string | null;
			created_time?: string | null;
			usage_count?: number | null;
			name?: string | null;
			updated_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			id?: string | null;
			created_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				name?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
				email?: string | null;
			} | null;
			color_class?: string | null;
		}> | null;
		filter_fields?: Array<{
			is_removable?: boolean | null;
			is_custom_edit?: boolean | null;
			is_default_field?: boolean | null;
			table_name?: string | null;
			is_default_unassociated?: boolean | null;
			min_char?: number | null;
			cfid?: number | null;
			is_editform_only?: boolean | null;
			is_pii?: boolean | null;
			max_char?: number | null;
			moduleId?: number | null;
			data_type_integer?: number | null;
			isLookupField?: boolean | null;
			is_encrypted?: boolean | null;
			isCompositeField?: boolean | null;
			column_name?: string | null;
			is_editable?: boolean | null;
			is_resolution?: boolean | null;
			display_name?: string | null;
			is_default?: boolean | null;
			field_properties?: Record<string, ZohoProjectsJsonValue> | null;
			sequence?: number | null;
			field_type_integer?: number | null;
			isNullable?: boolean | null;
			isCriteriaCallbackNeeded?: boolean | null;
			field_type?: string | null;
		}> | null;
		column_order?: Array<{
			is_removable?: boolean | null;
			is_custom_edit?: boolean | null;
			is_default_field?: boolean | null;
			table_name?: string | null;
			is_default_unassociated?: boolean | null;
			min_char?: number | null;
			cfid?: number | null;
			is_editform_only?: boolean | null;
			is_pii?: boolean | null;
			max_char?: number | null;
			moduleId?: number | null;
			data_type_integer?: number | null;
			isLookupField?: boolean | null;
			is_encrypted?: boolean | null;
			isCompositeField?: boolean | null;
			column_name?: string | null;
			is_editable?: boolean | null;
			is_resolution?: boolean | null;
			display_name?: string | null;
			is_default?: boolean | null;
			field_properties?: Record<string, ZohoProjectsJsonValue> | null;
			sequence?: number | null;
			field_type_integer?: number | null;
			isNullable?: boolean | null;
			isCriteriaCallbackNeeded?: boolean | null;
			field_type?: string | null;
		}> | null;
	};
	'projectTeams.addTeamInAProject': {
		/** Teams. */
		teams?: Array<{
			/** Time the team was created. */
			created_time?: string | null;
			/** Whether the team email address is verified. */
			email_verified?: boolean | null;
			/** Time the team was last updated. */
			last_updated_time?: string | null;
			/** Name of the team. */
			name?: string | null;
			/** User who last updated the team. */
			updated_by?: {
				/** Portal user ID of the user. */
				zpuid?: string | null;
				/** Name of the user. */
				name?: string | null;
				/** Zoho user ID of the user. */
				zuid?: string | null;
			} | null;
			/** Identifier of the team. */
			id?: string | null;
			/** User who created the team. */
			created_by?: {
				/** Portal user ID of the user. */
				zpuid?: string | null;
				/** Name of the user. */
				name?: string | null;
				/** Zoho user ID of the user. */
				zuid?: string | null;
			} | null;
			/** Lead of the team. */
			lead?: {
				/** Portal user ID of the team lead. */
				zpuid?: string | null;
				/** Name of the team lead. */
				name?: string | null;
				/** Zoho user ID of the team lead. */
				zuid?: string | null;
			} | null;
			/** Email address of the team. */
			email?: string | null;
		}> | null;
	};
	'projectTeams.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectTeams.getProjectsTeams': {
		teams?: Array<{
			created_time?: string | null;
			email_verified?: boolean | null;
			last_updated_time?: string | null;
			name?: string | null;
			updated_by?: {
				zpuid?: string | null;
				name?: string | null;
				zuid?: string | null;
			} | null;
			id?: string | null;
			created_by?: {
				zpuid?: string | null;
				name?: string | null;
				zuid?: string | null;
			} | null;
			lead?: {
				zpuid?: string | null;
				name?: string | null;
				zuid?: string | null;
			} | null;
			email?: string | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
	};
	'projectUsers.addClientUserToProject': Record<string, ZohoProjectsJsonValue>;
	'projectUsers.addUserToProject': Record<string, ZohoProjectsJsonValue>;
	'projectUsers.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projectUsers.get': {
		id?: string | null;
		zuid?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		email?: string | null;
		user_type?: string | null;
		is_confirmed?: boolean | null;
		status?: string | null;
		portal_profile?: {
			id?: string | null;
			name?: string | null;
			is_default?: boolean | null;
		} | null;
		project_profile?: {
			id?: string | null;
			name?: string | null;
			type?: string | null;
		} | null;
		role?: {
			id?: string | null;
			name?: string | null;
		} | null;
		reporting_to?: {
			full_name?: string | null;
			last_name?: string | null;
			id?: string | null;
			first_name?: string | null;
			zuid?: string | null;
		} | null;
		business_hours?: {
			id?: string | null;
			name?: string | null;
		} | null;
		added_time?: string | null;
		last_accessed_on?: string | null;
		budget?: {
			project_cost_rate?: {
				/** Currency code of the rate. */
				currency_code?: string | null;
				/** Rate formatted with the currency symbol. */
				formatted_amount?: string | null;
				/** Identifier of the currency. */
				currency_id?: string | null;
				/** Rate amount. */
				amount?: number | null;
			} | null;
			budget?: string | null;
			hourly_budget?: string | null;
		} | null;
		is_resend_invite?: boolean | null;
	};
	'projectUsers.list': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		users?: Array<{
			business_hours?: {
				name?: string | null;
				id?: string | null;
			} | null;
			project_profile?: {
				name?: string | null;
				is_customized?: boolean | null;
				id?: string | null;
				type?: string | null;
			} | null;
			updated_in_project_time?: string | null;
			role?: {
				name?: string | null;
				id?: string | null;
				type?: number | null;
			} | null;
			added_to_project_time?: string | null;
			is_confirmed?: boolean | null;
			last_name?: string | null;
			/** Reporting manager of the user. */
			reporting_to?: {
				/** Full name of the reporting manager. */
				full_name?: string | null;
				/** Last name of the reporting manager. */
				last_name?: string | null;
				/** User ID of the reporting manager. */
				id?: string | null;
				/** First name of the reporting manager. */
				first_name?: string | null;
				/** Zoho user ID of the reporting manager. */
				zuid?: string | null;
			} | null;
			zuid?: string | null;
			last_accessed_on?: string | null;
			is_resend_invite?: boolean | null;
			full_name?: string | null;
			user_type?: string | null;
			portal_profile?: {
				name?: string | null;
				id?: string | null;
				type?: string | null;
				is_default?: boolean | null;
			} | null;
			id?: string | null;
			first_name?: string | null;
			email?: string | null;
			status?: string | null;
			budget?: {
				project_rate?: {
					amount?: number | null;
					formatted_amount?: string | null;
					currency_code?: string | null;
					currency_id?: string | null;
				} | null;
				/** Hourly budget of the user in the project, in hh:mm format. */
				hourly_budget?: string | null;
			} | null;
		}> | null;
	};
	'projectUsers.updateUserDetailsInProject': ZohoProjectsJsonValue;
	'projects.create': ZohoProjectsJsonValue;
	'projects.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': ZohoProjectsJsonValue;
	'projects.getProjectAssociatedModules': {
		modules?: Array<{
			/** The unique identifier of the module. */
			module_id?: string | null;
			/** The system name of the module. */
			module_name?: string | null;
			/** The display name of the module. */
			display_name?: string | null;
		}> | null;
	};
	'projects.list': ZohoProjectsJsonValue;
	'projects.restoreAProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projects.trashAProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'projects.update': {
		id?: string | null;
		key?: string | null;
		name?: string | null;
		project_type?: string | null;
		description?: string | null;
		owner?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		is_public_project?: boolean | null;
		start_date?: string | null;
		end_date?: string | null;
		completed_time?: string | null;
		is_strict_project?: boolean | null;
		created_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		modified_time?: string | null;
		updated_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		status?: {
			id?: string | null;
			name?: string | null;
			color?: string | null;
			color_hexcode?: string | null;
			is_closed_type?: boolean | null;
		} | null;
		layout?: {
			id?: string | null;
			name?: string | null;
			is_default?: boolean | null;
			type?: string | null;
		} | null;
		business_hours_id?: string | null;
		is_rollup_project?: boolean | null;
		budget_info?: {
			billing_method?: string | null;
			budget_type?: string | null;
			currency?: string | null;
			cost_budget?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			hourly_budget?: string | null;
			rate_per_hour?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			cost_budget_threshold?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			hourly_budget_threshold?: string | null;
			fixed_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			tracking_method?: string | null;
			cost_per_hour?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			revenue_budget?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			planned_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			actual_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			forecasted_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			planned_hours?: string | null;
			actual_hours?: string | null;
			remaining_hours?: string | null;
			forecasted_hours?: string | null;
			planned_value?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			earned_value?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			schedule_variance?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			cost_variance?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			bcy_planned_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			bcy_actual_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			bcy_forecasted_cost?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			bcy_planned_value?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			bcy_earned_value?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			planned_revenue?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			actual_revenue?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
			forecasted_revenue?: {
				currency_code?: string | null;
				formatted_amount?: string | null;
				amount?: number | null;
			} | null;
		} | null;
		project_group?: {
			id?: string | null;
			name?: string | null;
			type?: string | null;
		} | null;
		percent_complete?: number | null;
		tasks?: {
			open_count?: number | null;
			closed_count?: number | null;
		} | null;
		issues?: {
			open_count?: number | null;
			closed_count?: number | null;
		} | null;
		milestones?: {
			open_count?: number | null;
			closed_count?: number | null;
		} | null;
		is_completed?: boolean | null;
		date_std_lay_proj?: string | null;
		single_line_test_1446?: string | null;
		check_box_sample_11sep?: boolean | null;
		is_equal_no_of_unit_and_cost_formula?: boolean | null;
		check_box_19sep_cview_lay?: boolean | null;
	};
	'recordAttachments.getAttachments': {
		comment_attachments?: Array<ZohoProjectsJsonValue> | null;
		total_attachments_count?: number | null;
		third_party_attachments?: Array<ZohoProjectsJsonValue> | null;
	};
	'recordAttachments.getAttachmentsCount': ZohoProjectsJsonValue;
	'recordAudit.exportRecordStatusTimeline': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'recordAudit.get': {
		activities?: Array<{
			action_time?: string | null;
			activity?: string | null;
			extra_data?: string | null;
			edits?: Array<{
				old_value?: string | null;
				field_type?: string | null;
				new_value?: string | null;
				field_name?: string | null;
			}> | null;
			name?: string | null;
			id?: string | null;
			entity_id?: string | null;
			user?: {
				name?: string | null;
				id?: number | null;
			} | null;
			activity_state?: string | null;
		}> | null;
	};
	'recordAudit.getRecordEditCount': {
		count?: number | null;
	};
	'recordAudit.list': {
		activities?: Array<{
			action_time?: string | null;
			activity?: string | null;
			extra_data?: string | null;
			edits?: Array<{
				old_value?: string | null;
				field_type?: string | null;
				new_value?: string | null;
				field_name?: string | null;
			}> | null;
			name?: string | null;
			id?: string | null;
			entity_id?: string | null;
			user?: {
				name?: string | null;
				id?: number | null;
			} | null;
			activity_state?: string | null;
		}> | null;
	};
	'recordAudit.recordStatusTimeline': ZohoProjectsJsonValue;
	'recordComments.addAComment': ZohoProjectsJsonValue;
	'recordComments.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'recordComments.get': ZohoProjectsJsonValue;
	'recordComments.getCommentsCount': {
		/** Total number of comments on the record. */
		comments_count?: string | null;
	};
	'recordComments.list': {
		/** Comments on the record. */
		comments?: Array<{
			/** ID of the comment. */
			id?: string | null;
			/** Text of the comment. */
			content?: string | null;
			/** User who added the comment. */
			created_by?: {
				/** ZUID of the user. */
				id?: string | null;
				/** ZPUID of the user in the portal. */
				zpuid?: string | null;
				/** Display name of the user. */
				name?: string | null;
				/** Email address of the user. */
				email?: string | null;
				/** Whether the user is a client user. */
				is_client_user?: boolean | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** ID of the business hours assigned to the user. */
				business_hours_id?: string | null;
			} | null;
			/** Files attached to the comment. */
			attachments?: Array<Record<string, ZohoProjectsJsonValue>> | null;
			/** Time the comment was added, in ISO 8601 format. */
			created_time?: string | null;
			/** Time the comment was last updated, in ISO 8601 format. */
			updated_time?: string | null;
			/** User who last updated the comment. */
			updatedBy?: {
				/** ZUID of the user. */
				id?: string | null;
				/** ZPUID of the user in the portal. */
				zpuid?: string | null;
				/** Display name of the user. */
				name?: string | null;
				/** Email address of the user. */
				email?: string | null;
				/** Whether the user is a client user. */
				is_client_user?: boolean | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** ID of the business hours assigned to the user. */
				business_hours_id?: string | null;
			} | null;
			/** Time the comment was deleted, in ISO 8601 format. */
			deletedTime?: string | null;
			/** ID of the comment. */
			commentId?: string | null;
		}> | null;
		pageInfo?: {
			per_page?: string | null;
			has_next_page?: boolean | null;
			count?: string | null;
			page?: string | null;
		} | null;
	};
	'recordComments.update': ZohoProjectsJsonValue;
	'recordCustomView.get': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		view_access_type?: string | null;
		project_access_type?: string | null;
		is_view_specific_columns?: boolean | null;
		is_default_view?: boolean | null;
		is_globally_accessible?: boolean | null;
		determiner?: Record<string, ZohoProjectsJsonValue> | null;
		/** Users the view is shared with. */
		shared_users?: Array<{
			/** ZUID of the user. */
			zuid?: number | null;
			/** ZPUID of the user in the portal. */
			zpuid?: string | null;
			/** Display name of the user. */
			name?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** First name of the user. */
			first_name?: string | null;
			/** Last name of the user. */
			last_name?: string | null;
			/** Full name of the user. */
			full_name?: string | null;
		}> | null;
		/** Projects the view is shared with. */
		shared_projects?: Array<{
			/** ID of the project. */
			id?: string | null;
			/** Project key. */
			key?: string | null;
			/** Name of the project. */
			name?: string | null;
			/** Status type of the project, for example ACTIVE. */
			project_type?: string | null;
			/** ID of the business hours used by the project. */
			business_hours_id?: string | null;
		}> | null;
		created_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_time?: string | null;
		updated_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
	};
	'recordExport.createPortalExport': ZohoProjectsJsonValue;
	'recordExport.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'recordExport.get': ZohoProjectsJsonValue;
	'recordExport.getPortalExports': ZohoProjectsJsonValue;
	'recordExport.update': ZohoProjectsJsonValue;
	'recordExport.updatePortalExportStatus': ZohoProjectsJsonValue;
	'recordFollowers.addAFollower': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'recordFollowers.addOrRemoveFollowers': Array<{
		follower?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			business_hours_id?: string | null;
		} | null;
		type?: string | null;
	}>;
	'recordFollowers.checkFollower': {
		is_user?: boolean | null;
	};
	'recordFollowers.getFollowers': {
		/** Users who follow the record. */
		followers?: Array<{
			/** Details of the following user. */
			follower?: {
				/** ZUID of the user. */
				id?: string | null;
				/** ZPUID of the user in the portal. */
				zpuid?: string | null;
				/** Display name of the user. */
				name?: string | null;
				/** Email address of the user. */
				email?: string | null;
				/** Whether the user is a client user. */
				is_client_user?: boolean | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** ID of the business hours assigned to the user. */
				business_hours_id?: string | null;
			} | null;
			/** How the user follows the record, for example explicit. */
			type?: string | null;
		}> | null;
		pageInfo?: {
			per_page?: string | null;
			has_next_page?: boolean | null;
			count?: string | null;
			page?: string | null;
		} | null;
	};
	'recordFollowers.removeAFollower':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'recordImport.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'recordImport.get': Record<string, ZohoProjectsJsonValue>;
	'recordImport.getImportErrorDetails': ZohoProjectsJsonValue;
	'recordImport.getImportFileDetails': Record<string, ZohoProjectsJsonValue>;
	'recordImport.getMyImportDetails': Array<
		Record<string, ZohoProjectsJsonValue>
	>;
	'recordImport.initiateImport': Record<string, ZohoProjectsJsonValue>;
	'recordImport.update': Record<string, ZohoProjectsJsonValue>;
	'resourceSkills.getResourceSkills': {
		skills?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			created_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			created_on?: string | null;
			updated_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			updated_on?: string | null;
			user_count?: number | null;
			users?: Array<{
				user?: {
					zpuid?: string | null;
					full_name?: string | null;
					is_resource?: boolean | null;
				} | null;
				level?: string | null;
			}> | null;
		}> | null;
	};
	'resourceSkills.manageResourceSkills': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'roles.create': {
		is_primary?: boolean | null;
		name?: string | null;
		id?: string | null;
		type?: string | null;
	};
	'roles.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'roles.get': {
		is_primary?: boolean | null;
		name?: string | null;
		id?: string | null;
		type?: string | null;
	};
	'roles.list': {
		roles?: Array<{
			is_primary?: boolean | null;
			name?: string | null;
			id?: string | null;
			type?: string | null;
		}> | null;
		page_info?: {
			per_page?: string | null;
			has_next_page?: string | null;
			count?: string | null;
			page?: string | null;
		} | null;
	};
	'roles.setDefaultRole': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'roles.update':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'search.list': {
		/** Total number of matching records. */
		count?: number | null;
		/** Matching records, one object per result. */
		results?: Array<Record<string, ZohoProjectsJsonValue>> | null;
	};
	'search.listV3': ZohoProjectsJsonValue;
	'settings.getTimeLogSettings': Record<string, ZohoProjectsJsonValue>;
	'settings.getTimeLogSettingsMetaData': Record<string, ZohoProjectsJsonValue>;
	'settings.updateTimeLogSettings': Record<string, ZohoProjectsJsonValue>;
	'setup.getTheDateAndTimeSettingsOfThePortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'setup.updateDateAndTimeSettings': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillHistory.getSkillHistory': Array<{
		id?: string | null;
		action_time?: string | null;
		operation?: string | null;
		entity?: string | null;
		action_by?: {
			id?: string | null;
			full_name?: string | null;
			email?: string | null;
			zpuid?: string | null;
		} | null;
		source?: string | null;
		/** User the change applies to, when the entry was recorded from that user's skill page. Omitted otherwise. */
		target_user?: {
			id?: string | null;
			full_name?: string | null;
			email?: string | null;
			zpuid?: string | null;
		} | null;
		/** Details of the change. The keys of each entry depend on the operation. */
		changes?: Array<Record<string, ZohoProjectsJsonValue>> | null;
	}>;
	'skillResources.associateOrDissociateSkillResources': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillResources.bulkUpdateResourceSkillLevels': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillResources.getSkillResources': {
		resources?: Array<{
			user?: {
				zpuid?: string | null;
				full_name?: string | null;
				is_resource?: boolean | null;
			} | null;
			level?: string | null;
		}> | null;
	};
	'skillResources.updateResourceSkillLevel': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillSettings.updateSkillSetting': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillUsers.associateOrDissociateSkillUsers': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillUsers.bulkUpdateUserSkillLevels': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skillUsers.getSkillUsers': {
		users?: Array<{
			user?: {
				zpuid?: string | null;
				full_name?: string | null;
				email?: string | null;
				is_resource?: boolean | null;
			} | null;
			level?: string | null;
		}> | null;
	};
	'skillUsers.updateUserSkillLevel': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skills.create': {
		skill?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			created_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			created_on?: string | null;
			updated_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			updated_on?: string | null;
			user_count?: number | null;
			users?: Array<{
				user?: {
					zpuid?: string | null;
					full_name?: string | null;
					email?: string | null;
					is_resource?: boolean | null;
				} | null;
				level?: string | null;
			}> | null;
		} | null;
	};
	'skills.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'skills.get': {
		skill?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			created_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			created_on?: string | null;
			updated_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			updated_on?: string | null;
			user_count?: number | null;
			users?: Array<{
				user?: {
					zpuid?: string | null;
					full_name?: string | null;
					email?: string | null;
					is_resource?: boolean | null;
				} | null;
				level?: string | null;
			}> | null;
		} | null;
	};
	'skills.list': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
			total_skills?: number | null;
			total_associated_users?: number | null;
			total_associated_resources?: number | null;
			skill_limit?: number | null;
		} | null;
		skills?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			created_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			created_on?: string | null;
			updated_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			updated_on?: string | null;
		}> | null;
	};
	'skills.update': {
		skill?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			created_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			created_on?: string | null;
			updated_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			updated_on?: string | null;
			user_count?: number | null;
			users?: Array<{
				user?: {
					zpuid?: string | null;
					full_name?: string | null;
					email?: string | null;
					is_resource?: boolean | null;
				} | null;
				level?: string | null;
			}> | null;
		} | null;
	};
	'statusTimeline.exportStatusTimeline': ZohoProjectsJsonValue;
	'statusTimeline.fetchTasksStatusHistoryPortal': Array<ZohoProjectsJsonValue>;
	'statusTimeline.fetchTasksStatusHistoryProject': Array<{
		name?: string | null;
		status_history?: Array<{
			updated_on?: string | null;
			updated_status?: {
				name?: string | null;
				id?: string | null;
				type?: string | null;
			} | null;
			updated_by?: {
				name?: string | null;
				id?: string | null;
				email?: string | null;
				zp_id?: string | null;
			} | null;
			transition_time?: {
				duration?: string | null;
				duration_in_millis?: string | null;
			} | null;
			previous_status?: {
				name?: string | null;
				id?: string | null;
				type?: string | null;
			} | null;
		}> | null;
		project?: {
			id?: string | null;
		} | null;
		id?: string | null;
		status?: {
			name?: string | null;
			id?: string | null;
			type?: string | null;
		} | null;
	}>;
	'statusTimeline.list': ZohoProjectsJsonValue;
	'tags.create': {
		tags?: Array<{
			id?: string | null;
			name?: string | null;
			usage_count?: number | null;
			color_hexcode?: string | null;
		}> | null;
	};
	'tags.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'tags.getTagsProjects': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': {
		column_size?: Record<string, ZohoProjectsJsonValue> | null;
		column_order?: Array<string> | null;
		filter_fields?: Array<Record<string, ZohoProjectsJsonValue>> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		tags?: Array<{
			id?: string | null;
			name?: string | null;
			usage_count?: number | null;
			created_by?: {
				id?: string | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				full_name?: string | null;
			} | null;
			color_hexcode?: string | null;
		}> | null;
	};
	'tags.update': {
		tags?: {
			usage_count?: number | null;
			name?: string | null;
			id?: string | null;
			color_class?: string | null;
		} | null;
	};
	'taskAttachment.associateAttachments': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskAttachment.list': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskComments.addComment': Array<{
		id?: string | null;
		comment?: string | null;
		attachments?: Array<ZohoProjectsJsonValue> | null;
		created_time?: string | null;
		updated_time?: string | null;
		added_via?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		sprints_id?: string | null;
		desk_id?: string | null;
		crm_id?: string | null;
	}>;
	'taskComments.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskComments.getComments': {
		/** Comments on the task. */
		comments?: Array<{
			/** ID of the comment. */
			id?: string | null;
			/** Text of the comment. */
			comment?: string | null;
			/** Time the comment was added. */
			created_time?: string | null;
			/** Time the comment was last updated. */
			updated_time?: string | null;
			/** Source the comment was added from. */
			added_via?: string | null;
			/** Attachments on the comment. */
			attachments?: Array<Record<string, ZohoProjectsJsonValue>> | null;
			/** Linked Zoho Sprints ID, or -1 when none. */
			sprints_id?: string | null;
			/** Linked Zoho CRM ID, or -1 when none. */
			crm_id?: string | null;
			/** Linked Zoho Desk ID, or -1 when none. */
			desk_id?: string | null;
			/** User who added the comment. */
			created_by?: {
				/** Portal user ID. */
				zpuid?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** Display name of the user. */
				name?: string | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Zoho user ID. */
				id?: string | null;
				/** Whether the user is a client user. */
				is_client_user?: boolean | null;
				/** Email address of the user. */
				email?: string | null;
			} | null;
			/** User who last updated the comment. */
			updated_by?: {
				/** Portal user ID. */
				zpuid?: string | null;
				/** Full name of the user. */
				full_name?: string | null;
				/** Display name of the user. */
				name?: string | null;
				/** First name of the user. */
				first_name?: string | null;
				/** Last name of the user. */
				last_name?: string | null;
				/** Zoho user ID. */
				id?: string | null;
				/** Whether the user is a client user. */
				is_client_user?: boolean | null;
				/** Email address of the user. */
				email?: string | null;
			} | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
			sort_by?: Array<{
				field_names?: Array<string> | null;
				order_by?: string | null;
			}> | null;
		} | null;
	};
	'taskComments.update': Array<{
		id?: string | null;
		comment?: string | null;
		attachments?: Array<ZohoProjectsJsonValue> | null;
		created_time?: string | null;
		updated_time?: string | null;
		added_via?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		sprints_id?: string | null;
		desk_id?: string | null;
		crm_id?: string | null;
	}>;
	'taskCustomView.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskCustomView.get': ZohoProjectsJsonValue;
	'taskCustomView.getTaskCustomViewsInProject': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
		} | null;
		views?: Array<{
			id?: string | null;
			name?: string | null;
			view_type?: string | null;
			is_mytasks_view_enabled?: boolean | null;
			created_time?: string | null;
			last_modified_time?: string | null;
			is_default_view?: boolean | null;
			is_default_view_for_all_users?: boolean | null;
			is_favourite?: boolean | null;
			has_edit_permission?: boolean | null;
		}> | null;
	};
	'taskCustomView.getV3': ZohoProjectsJsonValue;
	'taskCustomView.markViewAsFavouritePortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskCustomView.markViewAsFavouriteProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskCustomView.setViewAsDefaultPortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskCustomView.setViewAsDefaultProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskCustomView.unMarkViewAsFavouritePortal': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskCustomView.unmarkViewAsFavouriteProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskDependency.addTaskDependency': ZohoProjectsJsonValue;
	'taskDependency.deleteDependency': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskDependency.updateDependency': ZohoProjectsJsonValue;
	'taskFollowers.addTaskFollowers': {
		/** Users added as followers. */
		followers?: Array<{
			/** Portal user ID of the follower. */
			zpuid?: string | null;
			/** Full name of the follower. */
			name?: string | null;
			/** First name of the follower. */
			first_name?: string | null;
			/** Last name of the follower. */
			last_name?: string | null;
			/** Email address of the follower. */
			email?: string | null;
			/** Zoho user ID of the follower. */
			zuid?: string | null;
		}> | null;
		/** Users that could not be added, with the reason. */
		errors?: Array<{
			/** Name of the input field that failed. */
			field_name?: string | null;
			/** Value that was rejected. */
			field_value?: string | null;
			/** Reason the value was rejected. */
			message?: string | null;
			/** Key of the error message. */
			message_key?: string | null;
		}> | null;
	};
	'taskFollowers.addUpdateTaskFollowers': ZohoProjectsJsonValue;
	'taskFollowers.getTaskFollowers': ZohoProjectsJsonValue;
	'taskFollowers.selfFollowATask': ZohoProjectsJsonValue;
	'taskFollowers.unfollowATask': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskListComments.addComment': Array<{
		id?: string | null;
		comment?: string | null;
		attachments?: Array<ZohoProjectsJsonValue> | null;
		created_time?: string | null;
		updated_time?: string | null;
		added_via?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
	}>;
	'taskListComments.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskListComments.get': {
		id?: string | null;
		comment?: string | null;
		attachments?: Array<ZohoProjectsJsonValue> | null;
		created_time?: string | null;
		updated_time?: string | null;
		added_via?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
	};
	'taskListComments.getComments': {
		comments?: Array<{
			id?: string | null;
			comment?: string | null;
			attachments?: Array<ZohoProjectsJsonValue> | null;
			created_time?: string | null;
			updated_time?: string | null;
			added_via?: string | null;
			created_by?: {
				id?: string | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				last_name?: string | null;
				full_name?: string | null;
			} | null;
			updated_by?: {
				id?: string | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				is_client_user?: boolean | null;
				first_name?: string | null;
				last_name?: string | null;
				full_name?: string | null;
			} | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
			sort_by?: Array<{
				field_names?: Array<string> | null;
				order_by?: string | null;
			}> | null;
		} | null;
	};
	'taskListComments.update': Array<{
		id?: string | null;
		comment?: string | null;
		attachments?: Array<ZohoProjectsJsonValue> | null;
		created_time?: string | null;
		updated_time?: string | null;
		added_via?: string | null;
		created_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_by?: {
			id?: string | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			is_client_user?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
	}>;
	'taskListFollowers.followTaskList': {
		followers?: {
			zpuid?: string | null;
			name?: string | null;
			last_name?: string | null;
			first_name?: string | null;
			email?: string | null;
			zuid?: number | null;
		} | null;
	};
	'taskListFollowers.getTaskListFollowers': {
		followers?: Array<{
			zpuid?: string | null;
			name?: string | null;
			last_name?: string | null;
			first_name?: string | null;
			email?: string | null;
			zuid?: number | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			page?: number | null;
		} | null;
	};
	'taskListFollowers.unfollowTaskList': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskListTemplates.getTaskListsFromATemplate': {
		task_list_templates?: Array<{
			sequence?: number | null;
			created_time?: string | null;
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'taskListTemplates.getTasksFromTaskListTemplate': {
		task_templates?: Array<{
			/** Identifier of the task template. */
			id?: string | null;
			/** Title of the task template. */
			title?: string | null;
			/** Nesting level of the task template. 0 for a top-level task. */
			depth?: number | null;
			/** Duration of the task template. */
			duration?: string | null;
			/** Unit of the duration, such as days or hours. */
			duration_type?: string | null;
			/** Whether the task template has subtasks, as the text true or false. */
			is_parent?: string | null;
			/** Position of the task template in the task list template. */
			sequence?: number | null;
			/** Identifier of the top-level task template. Returned for subtasks only. */
			root_id?: string | null;
			/** Identifier of the parent task template. Returned for subtasks only. */
			parent_id?: string | null;
			/** Description of the task template. Returned when one is set. */
			description?: string | null;
			/** Number of units after which the task starts. */
			start_after?: string | null;
			/** Unit of start_after, such as days. */
			start_after_frequency?: string | null;
		}> | null;
	};
	'taskListTemplates.makeTaskListATemplate': {
		id?: string | null;
		name?: string | null;
		created_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
	};
	'taskLists.cloneTaskList': {
		id?: string | null;
		name?: string | null;
		milestone?: {
			id?: string | null;
			name?: string | null;
		} | null;
		flag?: string | null;
		status?: string | null;
		created_via?: string | null;
		created_time?: string | null;
		last_updated_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		sequence?: {
			milestone_sequence?: number | null;
			project_sequence?: number | null;
		} | null;
		tags?: Array<{
			id?: string | null;
			name?: string | null;
			color_class?: string | null;
			color_hexcode?: string | null;
		}> | null;
		meta_info?: {
			is_completed?: boolean | null;
			is_rolled?: boolean | null;
			is_general?: boolean | null;
			has_comments?: boolean | null;
			is_none_milestone_tasklist?: boolean | null;
		} | null;
	};
	'taskLists.closeTaskList': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'taskLists.createDefaultTasklist': {
		sequence?: number | null;
		flag?: string | null;
		name?: string | null;
		id?: string | null;
		is_default?: boolean | null;
	};
	'taskLists.createTaskList': {
		created_time?: string | null;
		sequence?: {
			project_sequence?: number | null;
			milestone_sequence?: number | null;
		} | null;
		flag?: string | null;
		milestone?: {
			name?: string | null;
			id?: string | null;
		} | null;
		last_updated_time?: string | null;
		created_via?: string | null;
		meta_info?: {
			is_rolled?: boolean | null;
			has_comments?: boolean | null;
			is_general?: boolean | null;
			is_completed?: boolean | null;
			is_none_milestone_tasklist?: boolean | null;
		} | null;
		name?: string | null;
		id?: string | null;
		created_by?: {
			zpuid?: string | null;
			name?: string | null;
			last_name?: string | null;
			first_name?: string | null;
			email?: string | null;
			zuid?: number | null;
		} | null;
		status?: string | null;
		/** Color code of the task list, in hexadecimal. */
		color?: string | null;
	};
	'taskLists.delete': ZohoProjectsJsonValue;
	'taskLists.get': {
		id?: string | null;
		name?: string | null;
		milestone?: {
			id?: string | null;
			name?: string | null;
		} | null;
		flag?: string | null;
		status?: string | null;
		/** Color code of the task list, in hexadecimal. */
		color?: string | null;
		created_via?: string | null;
		created_time?: string | null;
		last_updated_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		sequence?: {
			milestone_sequence?: number | null;
			project_sequence?: number | null;
		} | null;
		project?: {
			id?: string | null;
			name?: string | null;
		} | null;
		meta_info?: {
			is_completed?: boolean | null;
			is_rolled?: boolean | null;
			is_general?: boolean | null;
			has_comments?: boolean | null;
			is_none_milestone_tasklist?: boolean | null;
		} | null;
	};
	'taskLists.getTaskListsByPortal': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
			sort_by?: string | null;
		} | null;
		tasklists?: Array<{
			id?: string | null;
			name?: string | null;
			milestone?: {
				id?: string | null;
				name?: string | null;
			} | null;
			flag?: string | null;
			status?: string | null;
			/** Color code of the task list, in hexadecimal. */
			color?: string | null;
			created_time?: string | null;
			last_updated_time?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			sequence?: {
				milestone_sequence?: number | null;
				project_sequence?: number | null;
			} | null;
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			meta_info?: {
				is_completed?: boolean | null;
				is_rolled?: boolean | null;
				is_general?: boolean | null;
				has_comments?: boolean | null;
				is_none_milestone_tasklist?: boolean | null;
				count_info?: {
					filtered_task_count?: number | null;
					open_task_count?: number | null;
					closed_task_count?: number | null;
				} | null;
			} | null;
		}> | null;
	};
	'taskLists.list': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
			sort_by?: string | null;
		} | null;
		tasklists?: Array<{
			id?: string | null;
			name?: string | null;
			milestone?: {
				id?: string | null;
				name?: string | null;
			} | null;
			flag?: string | null;
			status?: string | null;
			/** Color code of the task list, in hexadecimal. */
			color?: string | null;
			created_time?: string | null;
			last_updated_time?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			sequence?: {
				milestone_sequence?: number | null;
				project_sequence?: number | null;
			} | null;
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			meta_info?: {
				is_completed?: boolean | null;
				is_rolled?: boolean | null;
				is_general?: boolean | null;
				has_comments?: boolean | null;
				is_none_milestone_tasklist?: boolean | null;
				count_info?: {
					filtered_task_count?: number | null;
					open_task_count?: number | null;
					closed_task_count?: number | null;
				} | null;
			} | null;
		}> | null;
	};
	'taskLists.update': {
		created_time?: string | null;
		sequence?: {
			project_sequence?: number | null;
			milestone_sequence?: number | null;
		} | null;
		flag?: string | null;
		milestone?: {
			name?: string | null;
			id?: string | null;
		} | null;
		last_updated_time?: string | null;
		created_via?: string | null;
		meta_info?: {
			is_rolled?: boolean | null;
			has_comments?: boolean | null;
			is_general?: boolean | null;
			is_completed?: boolean | null;
			is_none_milestone_tasklist?: boolean | null;
		} | null;
		name?: string | null;
		id?: string | null;
		created_by?: {
			zpuid?: string | null;
			name?: string | null;
			last_name?: string | null;
			first_name?: string | null;
			email?: string | null;
			zuid?: number | null;
		} | null;
		status?: string | null;
		/** Color code of the task list, in hexadecimal. */
		color?: string | null;
	};
	'tasks.associateBugs': ZohoProjectsJsonValue;
	'tasks.bulkUpdateTasks': ZohoProjectsJsonValue;
	'tasks.cloneATask': ZohoProjectsJsonValue;
	'tasks.convertToSubtask': {
		/** Task list the converted subtask belongs to. */
		tasklist?: {
			/** Identifier of the task list. */
			id?: string | null;
			/** Name of the task list. */
			name?: string | null;
		} | null;
		/** Identifier of the converted subtask. */
		id?: string | null;
		/** Human readable task code shown in the Zoho Projects UI. */
		prefix?: string | null;
		/** Name of the converted subtask. */
		name?: string | null;
		/** Status the converted subtask currently holds. */
		status?: {
			/** Identifier of the status. */
			id?: string | null;
			/** Name of the status. */
			name?: string | null;
			/** Colour assigned to the status. */
			color?: string | null;
			/** Hexadecimal colour code assigned to the status. */
			color_hexcode?: string | null;
			/** Indicates whether the status is treated as a closed status. */
			is_closed_type?: boolean | null;
		} | null;
		/** Placement of the converted subtask among its siblings. */
		sequence?: {
			/** Position of the converted subtask within the parent task's subtask list. */
			sequence?: number | null;
		} | null;
		/** Nesting level of the converted subtask in the task hierarchy. A root task has depth 0. */
		depth?: number | null;
		/** Position of the converted subtask within the task hierarchy. */
		parental_info?: {
			/** Identifier of the task directly above the converted subtask. */
			parent_task_id?: string | null;
			/** Identifier of the task at the top of the converted subtask's hierarchy. */
			root_task_id?: string | null;
		} | null;
		/** Associations the converted subtask currently carries. */
		association_info?: {
			/** Indicates whether the task has subtasks of its own. */
			has_subtasks?: boolean | null;
			/** Indicates whether the task has attachments. */
			has_attachments?: boolean | null;
			/** Indicates whether the task has comments. */
			has_comments?: boolean | null;
			/** Indicates whether the task has a reminder. */
			has_reminder?: boolean | null;
			/** Indicates whether the task is associated with a forum post. */
			has_forums?: boolean | null;
			/** Indicates whether the task recurs. */
			has_recurrence?: boolean | null;
		} | null;
		/** Time at which the task was last modified, in ISO 8601 format. */
		last_modified_time?: string | null;
		/** Indicates whether the task is completed. */
		is_completed?: boolean | null;
	};
	'tasks.convertToTask': {
		/** Task list the converted root task belongs to. */
		tasklist?: {
			/** Identifier of the task list. */
			id?: string | null;
			/** Name of the task list. */
			name?: string | null;
		} | null;
		/** Identifier of the converted root task. */
		id?: string | null;
		/** Human readable task code shown in the Zoho Projects UI. */
		prefix?: string | null;
		/** Name of the converted root task. */
		name?: string | null;
		/** Status the converted root task currently holds. */
		status?: {
			/** Identifier of the status. */
			id?: string | null;
			/** Name of the status. */
			name?: string | null;
			/** Colour assigned to the status. */
			color?: string | null;
			/** Hexadecimal colour code assigned to the status. */
			color_hexcode?: string | null;
			/** Indicates whether the status is treated as a closed status. */
			is_closed_type?: boolean | null;
		} | null;
		/** Placement of the converted root task among its siblings. */
		sequence?: {
			/** Position of the converted root task within the task list. */
			sequence?: number | null;
		} | null;
		/** Nesting level of the converted task in the task hierarchy. A root task has depth 0. */
		depth?: number | null;
		/** Position of the converted task within the task hierarchy. Both members are null once the task is a root task. */
		parental_info?: {
			/** Identifier of the task directly above this task, or null when the task is a root task. */
			parent_task_id?: ZohoProjectsJsonValue | null;
			/** Identifier of the task at the top of this task's hierarchy, or null when the task is itself a root task. */
			root_task_id?: ZohoProjectsJsonValue | null;
		} | null;
		/** Associations the converted root task currently carries. */
		association_info?: {
			/** Indicates whether the task has subtasks of its own. */
			has_subtasks?: boolean | null;
			/** Indicates whether the task has attachments. */
			has_attachments?: boolean | null;
			/** Indicates whether the task has comments. */
			has_comments?: boolean | null;
			/** Indicates whether the task has a reminder. */
			has_reminder?: boolean | null;
			/** Indicates whether the task is associated with a forum post. */
			has_forums?: boolean | null;
			/** Indicates whether the task recurs. */
			has_recurrence?: boolean | null;
		} | null;
		/** Time at which the task was last modified, in ISO 8601 format. */
		last_modified_time?: string | null;
		/** Indicates whether the task is completed. */
		is_completed?: boolean | null;
	};
	'tasks.create': {
		project?: {
			id?: string | null;
			name?: string | null;
		} | null;
		milestone?: {
			id?: string | null;
			name?: string | null;
		} | null;
		tasklist?: {
			id?: string | null;
			name?: string | null;
		} | null;
		id?: string | null;
		prefix?: string | null;
		name?: string | null;
		status?: {
			id?: string | null;
			name?: string | null;
			color?: string | null;
			color_hexcode?: string | null;
			is_closed_type?: boolean | null;
		} | null;
		priority?: string | null;
		owners_and_work?: {
			work_type?: string | null;
			total_work?: string | null;
			unit?: string | null;
			copy_task_duration?: boolean | null;
			owners?: Array<{
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				work_values?: string | null;
			}> | null;
			refresh_business_hours?: boolean | null;
		} | null;
		duration?: {
			value?: string | null;
			type?: string | null;
		} | null;
		completion_percentage?: number | null;
		sequence?: {
			sequence?: number | null;
		} | null;
		depth?: number | null;
		created_time?: string | null;
		last_modified_time?: string | null;
		is_completed?: boolean | null;
		created_via?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		updated_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		billing_type?: string | null;
		log_hours?: {
			billable_hours?: string | null;
			non_billable_hours?: string | null;
			total_hours?: string | null;
		} | null;
		association_info?: {
			has_reminder?: boolean | null;
			has_recurrence?: boolean | null;
			has_comments?: boolean | null;
			has_attachments?: boolean | null;
			has_forums?: boolean | null;
			has_subtasks?: boolean | null;
		} | null;
	};
	'tasks.createMultipleTasks': {
		tasks?: Array<{
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			milestone?: {
				id?: string | null;
				name?: string | null;
			} | null;
			tasklist?: {
				id?: string | null;
				name?: string | null;
			} | null;
			id?: string | null;
			prefix?: string | null;
			name?: string | null;
			description?: string | null;
			status?: {
				id?: string | null;
				name?: string | null;
				color?: string | null;
				color_hexcode?: string | null;
				is_closed_type?: boolean | null;
			} | null;
			priority?: string | null;
			owners_and_work?: {
				work_type?: string | null;
				total_work?: string | null;
				unit?: string | null;
				copy_task_duration?: boolean | null;
				owners?: Array<{
					zuid?: number | null;
					zpuid?: string | null;
					name?: string | null;
					email?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					work_values?: string | null;
				}> | null;
				refresh_business_hours?: boolean | null;
			} | null;
			duration?: {
				value?: string | null;
				type?: string | null;
			} | null;
			completion_percentage?: number | null;
			sequence?: {
				sequence?: number | null;
			} | null;
			depth?: number | null;
			created_time?: string | null;
			last_modified_time?: string | null;
			is_completed?: boolean | null;
			created_via?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			billing_type?: string | null;
			log_hours?: {
				billable_hours?: string | null;
				non_billable_hours?: string | null;
				total_hours?: string | null;
			} | null;
			association_info?: {
				has_reminder?: boolean | null;
				has_recurrence?: boolean | null;
				has_comments?: boolean | null;
				has_attachments?: boolean | null;
				has_forums?: boolean | null;
				has_subtasks?: boolean | null;
			} | null;
			check_box?: boolean | null;
			checkboxfiled?: boolean | null;
		}> | null;
	};
	'tasks.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': {
		tasklist?: {
			id?: string | null;
		} | null;
		id?: string | null;
		prefix?: string | null;
		name?: string | null;
		description?: string | null;
		status?: {
			id?: string | null;
			name?: string | null;
			color?: string | null;
			color_hexcode?: string | null;
			is_closed_type?: boolean | null;
		} | null;
		priority?: string | null;
		owners_and_work?: {
			work_type?: string | null;
			total_work?: string | null;
			unit?: string | null;
			copy_task_duration?: boolean | null;
			owners?: Array<{
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				work_values?: string | null;
			}> | null;
		} | null;
		duration?: {
			value?: string | null;
			type?: string | null;
		} | null;
		completion_percentage?: number | null;
		sequence?: {
			sequence?: number | null;
		} | null;
		depth?: number | null;
		created_time?: string | null;
		last_modified_time?: string | null;
		is_completed?: boolean | null;
		created_via?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		billing_type?: string | null;
		budget_info?: {
			exchange_rate?: number | null;
		} | null;
	};
	'tasks.getTasksAttachments': ZohoProjectsJsonValue;
	'tasks.list': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
		} | null;
		tasks?: Array<{
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			milestone?: {
				id?: string | null;
				name?: string | null;
			} | null;
			tasklist?: {
				id?: string | null;
				name?: string | null;
			} | null;
			id?: string | null;
			prefix?: string | null;
			name?: string | null;
			description?: string | null;
			status?: {
				id?: string | null;
				name?: string | null;
				color?: string | null;
				color_hexcode?: string | null;
				is_closed_type?: boolean | null;
			} | null;
			priority?: string | null;
			owners_and_work?: {
				work_type?: string | null;
				total_work?: string | null;
				unit?: string | null;
				copy_task_duration?: boolean | null;
				owners?: Array<{
					zuid?: number | null;
					zpuid?: string | null;
					name?: string | null;
					email?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					work_values?: string | null;
				}> | null;
				refresh_business_hours?: boolean | null;
			} | null;
			duration?: {
				value?: string | null;
				type?: string | null;
			} | null;
			completion_percentage?: number | null;
			sequence?: {
				sequence?: number | null;
			} | null;
			depth?: number | null;
			created_time?: string | null;
			last_modified_time?: string | null;
			is_completed?: boolean | null;
			created_via?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			updated_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			billing_type?: string | null;
			log_hours?: {
				billable_hours?: string | null;
				non_billable_hours?: string | null;
				total_hours?: string | null;
			} | null;
			association_info?: {
				has_reminder?: boolean | null;
				has_recurrence?: boolean | null;
				has_comments?: boolean | null;
				has_attachments?: boolean | null;
				has_forums?: boolean | null;
				has_subtasks?: boolean | null;
			} | null;
			start_after?: {
				value?: string | null;
				unit?: string | null;
			} | null;
		}> | null;
	};
	'tasks.listV3': {
		page_info?: {
			page?: number | null;
			per_page?: number | null;
			page_count?: number | null;
			has_next_page?: boolean | null;
		} | null;
		tasks?: Array<{
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			milestone?: {
				id?: string | null;
				name?: string | null;
			} | null;
			tasklist?: {
				id?: string | null;
				name?: string | null;
			} | null;
			id?: string | null;
			prefix?: string | null;
			name?: string | null;
			description?: string | null;
			status?: {
				id?: string | null;
				name?: string | null;
				color?: string | null;
				color_hexcode?: string | null;
				is_closed_type?: boolean | null;
			} | null;
			priority?: string | null;
			owners_and_work?: {
				work_type?: string | null;
				total_work?: string | null;
				unit?: string | null;
				copy_task_duration?: boolean | null;
				owners?: Array<{
					zuid?: number | null;
					zpuid?: string | null;
					name?: string | null;
					email?: string | null;
					first_name?: string | null;
					last_name?: string | null;
				}> | null;
				refresh_business_hours?: boolean | null;
			} | null;
			start_date?: string | null;
			end_date?: string | null;
			completed_on?: string | null;
			duration?: {
				value?: string | null;
				type?: string | null;
			} | null;
			completion_percentage?: number | null;
			sequence?: {
				sequence?: number | null;
			} | null;
			depth?: number | null;
			created_time?: string | null;
			last_modified_time?: string | null;
			is_completed?: boolean | null;
			created_via?: string | null;
			created_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			updated_by?: {
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			billing_type?: string | null;
			budget_info?: {
				rate_per_hour?: string | null;
			} | null;
			log_hours?: {
				billable_hours?: string | null;
				non_billable_hours?: string | null;
				total_hours?: string | null;
			} | null;
			association_info?: {
				has_reminder?: boolean | null;
				has_recurrence?: boolean | null;
				has_comments?: boolean | null;
				has_attachments?: boolean | null;
				has_forums?: boolean | null;
				has_subtasks?: boolean | null;
			} | null;
			integrations?: {
				zoho_desk?: {
					task_id?: string | null;
					desk_task_id?: string | null;
					ticket_id?: string | null;
					ticket_number?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'tasks.makeAsTasklist': ZohoProjectsJsonValue;
	'tasks.moveTask': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.reorderTasks': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.taskCountByProject': {
		task_count?: string | null;
	};
	'tasks.update': {
		project?: {
			id?: string | null;
			name?: string | null;
		} | null;
		milestone?: {
			id?: string | null;
			name?: string | null;
		} | null;
		tasklist?: {
			id?: string | null;
			name?: string | null;
		} | null;
		id?: string | null;
		prefix?: string | null;
		name?: string | null;
		status?: {
			id?: string | null;
			name?: string | null;
			color?: string | null;
			color_hexcode?: string | null;
			is_closed_type?: boolean | null;
		} | null;
		priority?: string | null;
		owners_and_work?: {
			work_type?: string | null;
			total_work?: string | null;
			unit?: string | null;
			copy_task_duration?: boolean | null;
			owners?: Array<{
				zuid?: number | null;
				zpuid?: string | null;
				name?: string | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				work_values?: string | null;
			}> | null;
			refresh_business_hours?: boolean | null;
		} | null;
		duration?: {
			value?: string | null;
			type?: string | null;
		} | null;
		completion_percentage?: number | null;
		sequence?: {
			sequence?: number | null;
		} | null;
		depth?: number | null;
		created_time?: string | null;
		last_modified_time?: string | null;
		is_completed?: boolean | null;
		created_via?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		updated_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		billing_type?: string | null;
		log_hours?: {
			billable_hours?: string | null;
			non_billable_hours?: string | null;
			total_hours?: string | null;
		} | null;
		association_info?: {
			has_reminder?: boolean | null;
			has_recurrence?: boolean | null;
			has_comments?: boolean | null;
			has_attachments?: boolean | null;
			has_forums?: boolean | null;
			has_subtasks?: boolean | null;
		} | null;
	};
	'tasks.uploadPdfLogo': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'teamFolder.associateTeamFoldersToTheProject': ZohoProjectsJsonValue;
	'teamFolder.createProjectTeamFolder': ZohoProjectsJsonValue;
	'teamFolder.delete':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'teamFolder.disassociateTeamFolder':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'teamFolder.get': ZohoProjectsJsonValue;
	'teamFolder.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'teams.create': {
		created_time?: string | null;
		email_verified?: boolean | null;
		last_updated_time?: string | null;
		meta?: {
			chat_available?: boolean | null;
			sample_user?: Array<{
				zpuid?: string | null;
				name?: string | null;
				zuid?: string | null;
			}> | null;
			associated_users_count?: string | null;
		} | null;
		name?: string | null;
		updated_by?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		id?: string | null;
		created_by?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		lead?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		email?: string | null;
	};
	'teams.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'teams.getTeamUsers': {
		/** Users of the teams. */
		team_users?: Array<{
			/** Portal user ID of the user. */
			zpuid?: string | null;
			/** Name of the user. */
			name?: string | null;
			/** Identifiers of the teams the user belongs to. */
			associated_teams?: Array<string> | null;
			/** Zoho user ID of the user. */
			zuid?: string | null;
		}> | null;
		/** Pagination details. */
		page_info?: {
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether more records are available. */
			has_next_page?: boolean | null;
			/** Total number of records. */
			count?: number | null;
			/** Current page number. */
			page?: number | null;
		} | null;
	};
	'teams.getTeamsProjects': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		team_projects?: Array<{
			id?: string | null;
			name?: string | null;
			associated_teams?: Array<string> | null;
		}> | null;
	};
	'teams.list': {
		/** Teams. */
		teams?: Array<{
			/** Time the team was created. */
			created_time?: string | null;
			/** Whether the team email address is verified. */
			email_verified?: boolean | null;
			/** Time the team was last updated. */
			last_updated_time?: string | null;
			/** Name of the team. */
			name?: string | null;
			/** User who last updated the team. */
			updated_by?: {
				/** Portal user ID of the user. */
				zpuid?: string | null;
				/** Name of the user. */
				name?: string | null;
				/** Zoho user ID of the user. */
				zuid?: string | null;
			} | null;
			/** Identifier of the team. */
			id?: string | null;
			/** User who created the team. */
			created_by?: {
				/** Portal user ID of the user. */
				zpuid?: string | null;
				/** Name of the user. */
				name?: string | null;
				/** Zoho user ID of the user. */
				zuid?: string | null;
			} | null;
			/** Lead of the team. */
			lead?: {
				/** Portal user ID of the team lead. */
				zpuid?: string | null;
				/** Name of the team lead. */
				name?: string | null;
				/** Zoho user ID of the team lead. */
				zuid?: string | null;
			} | null;
			/** Email address of the team. */
			email?: string | null;
		}> | null;
		/** Pagination details. */
		page_info?: {
			/** Number of records per page. */
			per_page?: number | null;
			/** Whether more records are available. */
			has_next_page?: boolean | null;
			/** Total number of records. */
			count?: number | null;
			/** Current page number. */
			page?: number | null;
		} | null;
	};
	'teams.update': ZohoProjectsJsonValue;
	'timeLogOperations.addTimeLog': Record<string, ZohoProjectsJsonValue>;
	'timeLogOperations.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'timeLogOperations.get': {
		date?: string | null;
		module_detail?: {
			prefix?: string | null;
			name?: string | null;
			id?: string | null;
			type?: string | null;
		} | null;
		notes?: string | null;
		cf_single_line?: string | null;
		log_notes?: string | null;
		cf_currency?: {
			amount?: string | null;
			formatted_amount?: string | null;
			currency_id?: string | null;
			currency_code?: string | null;
		} | null;
		project?: {
			name?: string | null;
			id?: string | null;
		} | null;
		cf_date?: string | null;
		cf_pick_list?: string | null;
		type?: string | null;
		added_by?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		cf_phone?: string | null;
		cf_user_pick_list?: {
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			zuid?: string | null;
		} | null;
		billing_status?: string | null;
		id?: string | null;
		cf_multi_line?: string | null;
		owner?: {
			zpuid?: string | null;
			image_url?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		approver?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		created_time?: string | null;
		last_modified_time?: string | null;
		approval?: {
			status?: string | null;
		} | null;
		end_time?: string | null;
		cf_url?: string | null;
		cf_email?: string | null;
		start_time?: string | null;
		log_hour?: string | null;
	};
	'timeLogOperations.update': {
		date?: string | null;
		module_detail?: {
			prefix?: string | null;
			name?: string | null;
			id?: string | null;
			type?: string | null;
		} | null;
		notes?: string | null;
		cf_single_line?: string | null;
		cf_currency?: {
			amount?: string | null;
			formatted_amount?: string | null;
			currency_id?: string | null;
			currency_code?: string | null;
		} | null;
		project?: {
			name?: string | null;
			id?: string | null;
		} | null;
		cf_date?: string | null;
		cf_pick_list?: string | null;
		type?: string | null;
		added_by?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		cf_phone?: string | null;
		cf_user_pick_list?: {
			zpuid?: string | null;
			image_url?: string | null;
			name?: string | null;
			email?: string | null;
			zuid?: string | null;
		} | null;
		billing_status?: string | null;
		id?: string | null;
		cf_multi_line?: string | null;
		owner?: {
			zpuid?: string | null;
			image_url?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		approver?: {
			zpuid?: string | null;
			name?: string | null;
			zuid?: string | null;
		} | null;
		created_time?: string | null;
		last_modified_time?: string | null;
		approval?: {
			zpuid?: string | null;
			name?: string | null;
			time?: string | null;
			zuid?: string | null;
			status?: string | null;
		} | null;
		end_time?: string | null;
		cf_url?: string | null;
		cf_email?: string | null;
		start_time?: string | null;
		log_hour?: string | null;
	};
	'timeLogs.get': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'timers.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'timers.editTimerNotesByLogId': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'timers.list': ZohoProjectsJsonValue;
	'timers.pauseARunningTimerInTheZohoProjectsPortal': ZohoProjectsJsonValue;
	'timers.pushGenericTimersNotification': ZohoProjectsJsonValue;
	'timers.resumeAPausedTimerInTheZohoProjectsPortal': ZohoProjectsJsonValue;
	'timers.retrieveRunningTimersZohoProjectsPortal': {
		timer?: Array<Record<string, ZohoProjectsJsonValue>> | null;
		is_multi_timer_allowed?: boolean | null;
	};
	'timers.startANewTimerForAModule': ZohoProjectsJsonValue;
	'timers.stopARunningTimerInTheZohoProjectsPortal': ZohoProjectsJsonValue;
	'timesheetReports.getTimeLogClientReport': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'timesheetReports.getTimeLogProjectReport': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'timesheetReports.getTimeLogReportCount': ZohoProjectsJsonValue;
	'timesheetReports.getTimeLogReportForPortal': Array<ZohoProjectsJsonValue>;
	'timesheetReports.getTimeLogReportForProject': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'trash.deleteRecords': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'trash.emptyRecyleBin': ZohoProjectsJsonValue;
	'trash.getTrashedRecords': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		trash?: Array<{
			entity_type?: string | null;
			module?: {
				name?: string | null;
				id?: string | null;
			} | null;
			name?: string | null;
			trashed_time?: string | null;
			trashed_by?: {
				zpuid?: string | null;
				full_name?: string | null;
				name?: string | null;
				last_name?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: number | null;
			} | null;
			id?: string | null;
		}> | null;
	};
	'trash.moveRecordsToTrash': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'trash.restoreRecordsFromTrash':
		| Array<{
				error?: Array<{
					status_code?: string | null;
					method?: string | null;
					error_type?: string | null;
					details?: Array<{
						resources?: Array<{
							id?: string | null;
							title?: string | null;
						}> | null;
						module_name?: string | null;
						message?: string | null;
						message_key?: string | null;
					}> | null;
					title?: string | null;
				}> | null;
		  }>
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'userExports.get': Record<string, ZohoProjectsJsonValue>;
	'userExports.getPortalUserExportHistory': {
		exports?: Array<{
			created_time?: string | null;
			exported_by?: {
				full_name?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: string | null;
			} | null;
			format?: string | null;
			id?: string | null;
			type?: string | null;
			status?: string | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
	};
	'userExports.getProjectUserExportHistory': {
		exports?: Array<{
			created_time?: string | null;
			exported_by?: {
				full_name?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: string | null;
			} | null;
			format?: string | null;
			project?: {
				number?: string | null;
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			type?: string | null;
			status?: string | null;
		}> | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
	};
	'userExports.getV3': Record<string, ZohoProjectsJsonValue>;
	'userExports.initiatePortalUserExport': {
		id?: string | null;
		message?: string | null;
		status?: string | null;
	};
	'userExports.initiateProjectUserExport': {
		id?: string | null;
		message?: string | null;
		status?: string | null;
	};
	'userHierarchy.getSubordinatesOfTheUser': {
		parent?: {
			user_status?: {
				is_active?: string | null;
				last_updated_time?: string | null;
				type?: string | null;
				is_confirmed_user?: string | null;
			} | null;
			basic_info?: {
				zpuid?: string | null;
				role?: {
					name?: string | null;
					id?: string | null;
				} | null;
				profile?: {
					name?: string | null;
					id?: string | null;
				} | null;
				last_name?: string | null;
				profile_image_url?: string | null;
				display_name?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: string | null;
			} | null;
			total_reports?: string | null;
			direct_reports?: string | null;
			level?: string | null;
		} | null;
		descendants?: Array<{
			user_status?: {
				is_active?: boolean | null;
				last_updated_time?: string | null;
				type?: number | null;
				is_confirmed_user?: boolean | null;
			} | null;
			basic_info?: {
				zpuid?: string | null;
				role?: {
					name?: string | null;
					id?: string | null;
				} | null;
				profile?: {
					name?: string | null;
					id?: string | null;
				} | null;
				last_name?: string | null;
				profile_image_url?: string | null;
				display_name?: string | null;
				first_name?: string | null;
				email?: string | null;
				zuid?: string | null;
			} | null;
			total_reports?: number | null;
			direct_reports?: number | null;
			level?: number | null;
		}> | null;
	};
	'userPermissions.editPermissionsForAUserInProject':
		| ZohoProjectsJsonValue
		| {
				/** ZohoProjects accepted the call; it answered with no body. */ success: true;
		  };
	'userPermissions.getFieldPermissionsForAUserInProject': ZohoProjectsJsonValue;
	'userPermissions.getFieldPermissionsForUsersInProject': Record<
		string,
		Array<{
			zpuid?: string | null;
			module?: string | null;
			api_name?: string | null;
			module_display_name?: string | null;
			field_id?: string | null;
			actions?: Array<string> | null;
			project_id?: string | null;
			is_hidden?: boolean | null;
			module_id?: string | null;
			key_ref?: string | null;
			display_name?: string | null;
			field_category?: string | null;
			field_type?: string | null;
			module_type?: string | null;
		}>
	>;
	'userPermissions.getPermissionsForUserInProject': ZohoProjectsJsonValue;
	'userPermissions.getPermissionsForUsersInProject': Record<
		string,
		Array<{
			zpuid?: string | null;
			module?: string | null;
			actions?: Array<string> | null;
			project_id?: string | null;
		}>
	>;
	'userSkills.getUserSkills': {
		skills?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			created_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			created_on?: string | null;
			updated_by?: {
				id?: string | null;
				full_name?: string | null;
				email?: string | null;
				zpuid?: string | null;
			} | null;
			updated_on?: string | null;
			user_count?: number | null;
			users?: Array<{
				user?: {
					zpuid?: string | null;
					full_name?: string | null;
					email?: string | null;
					is_resource?: boolean | null;
				} | null;
				level?: string | null;
			}> | null;
		}> | null;
	};
	'userSkills.manageUserSkills': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'users.activateAUser': ZohoProjectsJsonValue;
	'users.activateClientUser': ZohoProjectsJsonValue;
	'users.addClientUserToPortal': Record<string, ZohoProjectsJsonValue>;
	'users.create': Record<string, ZohoProjectsJsonValue>;
	'users.deactivateClientUser': ZohoProjectsJsonValue;
	'users.deactivateUser': ZohoProjectsJsonValue;
	'users.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		id?: string | null;
		zuid?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		email?: string | null;
		user_type?: string | null;
		is_confirmed?: boolean | null;
		status?: string | null;
		portal_profile?: {
			id?: string | null;
			name?: string | null;
			is_default?: boolean | null;
		} | null;
		role?: {
			id?: string | null;
			name?: string | null;
		} | null;
		reporting_to?: {
			full_name?: string | null;
			last_name?: string | null;
			id?: string | null;
			first_name?: string | null;
			zuid?: string | null;
		} | null;
		business_hours?: {
			id?: string | null;
			name?: string | null;
		} | null;
		added_time?: string | null;
		updated_time?: string | null;
		last_accessed_on?: string | null;
		budget?: {
			cost_rate_per_hour?: {
				/** Currency code of the rate. */
				currency_code?: string | null;
				/** Rate formatted with the currency symbol. */
				formatted_amount?: string | null;
				/** Identifier of the currency. */
				currency_id?: string | null;
				/** Rate amount. */
				amount?: number | null;
			} | null;
		} | null;
		is_resend_invite?: boolean | null;
	};
	'users.getUserAuditLog': {
		audit_logs?: Array<{
			action_time?: string | null;
			id?: string | null;
			action_by?: {
				zpuid?: string | null;
				zuid?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				display_name?: string | null;
				email?: string | null;
			} | null;
			activity?: string | null;
			field_name?: string | null;
			module?: string | null;
			action?: string | null;
			project?: {
				id?: string | null;
				name?: string | null;
			} | null;
			audit_scope?: string | null;
			changes?: Array<{
				cfid?: string | null;
				is_encrypted?: boolean | null;
				old_value?: string | null;
				display_name?: string | null;
				new_value?: string | null;
			}> | null;
		}> | null;
		next_token?: string | null;
	};
	'users.getUserTeamsById': {
		teams?: Array<{
			name?: string | null;
			id?: string | null;
		}> | null;
	};
	'users.getUsersLicenseDetails': ZohoProjectsJsonValue;
	'users.list': {
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		users?: Array<{
			business_hours?: {
				name?: string | null;
				id?: string | null;
			} | null;
			updated_time?: string | null;
			role?: {
				name?: string | null;
				id?: string | null;
				type?: number | null;
			} | null;
			added_time?: string | null;
			is_confirmed?: boolean | null;
			last_name?: string | null;
			/** Reporting manager of the user. */
			reporting_to?: {
				/** Full name of the reporting manager. */
				full_name?: string | null;
				/** Last name of the reporting manager. */
				last_name?: string | null;
				/** User ID of the reporting manager. */
				id?: string | null;
				/** First name of the reporting manager. */
				first_name?: string | null;
				/** Zoho user ID of the reporting manager. */
				zuid?: string | null;
			} | null;
			zuid?: string | null;
			last_accessed_on?: string | null;
			is_resend_invite?: boolean | null;
			full_name?: string | null;
			user_type?: string | null;
			portal_profile?: {
				name?: string | null;
				id?: string | null;
				type?: string | null;
				is_default?: boolean | null;
			} | null;
			id?: string | null;
			first_name?: string | null;
			email?: string | null;
			status?: string | null;
			budget?: {
				rate_per_hour?: {
					amount?: number | null;
					formatted_amount?: string | null;
					currency_code?: string | null;
					/** Identifier of the currency. */
					currency_id?: string | null;
				} | null;
				cost_rate_per_hour?: {
					amount?: number | null;
					formatted_amount?: string | null;
					currency_code?: string | null;
					/** Identifier of the currency. */
					currency_id?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'users.listV3': Record<string, ZohoProjectsJsonValue>;
	'users.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'users.updateUsersV31': Record<string, ZohoProjectsJsonValue>;
	'usersInvitationTemplates.createInvitationTemplate': {
		id?: string | null;
		name?: string | null;
		module_name?: string | null;
		subject?: string | null;
		is_default?: boolean | null;
	};
	'usersInvitationTemplates.delete': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'usersInvitationTemplates.get': {
		id?: string | null;
		name?: string | null;
		module_name?: string | null;
		subject?: string | null;
		content?: string | null;
		is_default?: boolean | null;
	};
	'usersInvitationTemplates.list': {
		meta?: {
			logo_url?: string | null;
			limit?: {
				clients?: number | null;
				users?: number | null;
			} | null;
		} | null;
		page_info?: {
			per_page?: number | null;
			has_next_page?: boolean | null;
			count?: number | null;
			page?: number | null;
		} | null;
		email_templates?: Array<{
			subject?: string | null;
			name?: string | null;
			id?: string | null;
			module_name?: string | null;
			is_default?: boolean | null;
		}> | null;
	};
	'usersInvitationTemplates.removeDefaultInvitationTemplate': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'usersInvitationTemplates.setDefaultInvitationTemplate': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'usersInvitationTemplates.update': {
		/** ZohoProjects accepted the call; it answered with no body. */
		success: true;
	};
	'workload.createOrUpdateCustomWorkloadReport': {
		id?: string | null;
		name?: string | null;
		view_access_type?: string | null;
		project_access_type?: string | null;
		is_view_specific_columns?: boolean | null;
		is_default_view?: boolean | null;
		is_globally_accessible?: boolean | null;
		determiner?: {
			pattern?: string | null;
			criteria?: Array<{
				field_name?: string | null;
				condition?: string | null;
				value?: Array<string> | null;
			}> | null;
		} | null;
		shared_users?: Array<Record<string, ZohoProjectsJsonValue>> | null;
		shared_projects?: Array<Record<string, ZohoProjectsJsonValue>> | null;
		created_time?: string | null;
		created_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
		updated_time?: string | null;
		updated_by?: {
			zuid?: number | null;
			zpuid?: string | null;
			name?: string | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
		} | null;
	};
	'workload.getAllocatedWorkDetails': {
		id?: string | null;
		next_token?: string | null;
		entity_details?: Array<{
			id?: string | null;
			name?: string | null;
			is_parent?: boolean | null;
			custom_status_id?: string | null;
			start_date?: string | null;
			end_date?: string | null;
			duration?: string | null;
			percent_complete?: string | null;
			is_duration_work?: boolean | null;
			is_closed?: boolean | null;
			work_type?: string | null;
			is_cascade_work?: boolean | null;
			item_number?: string | null;
			day_work?: Array<{
				date?: string | null;
				work?: string | null;
			}> | null;
			project_id?: string | null;
			duration_hours?: string | null;
			business_hour_id?: string | null;
			total_work?: string | null;
		}> | null;
	};
	'workload.getAllocatedWorkDetailsOfMultipleUsers': Array<{
		id?: string | null;
		next_token?: string | null;
		entity_details?: Array<{
			id?: string | null;
			name?: string | null;
			is_parent?: boolean | null;
			custom_status_id?: string | null;
			start_date?: string | null;
			end_date?: string | null;
			duration?: string | null;
			percent_complete?: string | null;
			is_duration_work?: boolean | null;
			is_closed?: boolean | null;
			work_type?: string | null;
			is_cascade_work?: boolean | null;
			item_number?: string | null;
			day_work?: Array<{
				date?: string | null;
				work?: string | null;
			}> | null;
			project_id?: string | null;
			duration_hours?: string | null;
			business_hour_id?: string | null;
			total_work?: string | null;
		}> | null;
	}>;
	'workload.getRecordsInAGroup': {
		filter?: string | null;
		business_hours?: {
			default_id?: string | null;
			details?: Array<{
				holidays?: Array<Record<string, ZohoProjectsJsonValue>> | null;
				working_day_availability?: {
					number?: number | null;
				} | null;
				name?: string | null;
				id?: string | null;
				version?: number | null;
			}> | null;
		} | null;
		parents_with_owners?: Array<{
			parent_id?: string | null;
			owners?: Array<{
				secondary_id?: string | null;
				work?: {
					overall_allocation?: string | null;
					total_availability?: number | null;
					total_work?: number | null;
					total_date_work?: Array<Record<string, ZohoProjectsJsonValue>> | null;
					project_date_work?: Array<{
						overall_allocation?: string | null;
						total_work?: number | null;
						id?: string | null;
						date_work?: Array<Record<string, ZohoProjectsJsonValue>> | null;
					}> | null;
				} | null;
				business_hours_id?: string | null;
				name?: string | null;
				count?: {
					users_count?: number | null;
					entity_count?: number | null;
					project_entity_count?: {
						number?: number | null;
					} | null;
					recurring_entity_count?: number | null;
				} | null;
				id?: string | null;
				is_resource?: boolean | null;
			}> | null;
		}> | null;
		page_info?: {
			index?: number | null;
			range?: number | null;
			has_next?: boolean | null;
		} | null;
	};
	'workload.getRecordsInMultipleGroups': {
		filter?: string | null;
		business_hours?: {
			default_id?: string | null;
			details?: Array<{
				holidays?: Array<Record<string, ZohoProjectsJsonValue>> | null;
				working_day_availability?: {
					number?: number | null;
				} | null;
				name?: string | null;
				id?: string | null;
				version?: number | null;
			}> | null;
		} | null;
		parents_with_owners?: Array<{
			parent_id?: string | null;
			owners?: Array<{
				secondary_id?: string | null;
				work?: {
					overall_allocation?: string | null;
					total_availability?: number | null;
					total_work?: number | null;
					total_date_work?: Array<{
						date?: string | null;
						allocation?: string | null;
						work?: number | null;
					}> | null;
					project_date_work?: Array<{
						overall_allocation?: string | null;
						total_work?: number | null;
						id?: string | null;
						date_work?: Array<{
							date?: string | null;
							allocation?: string | null;
							work?: number | null;
						}> | null;
					}> | null;
				} | null;
				business_hours_id?: string | null;
				name?: string | null;
				count?: {
					users_count?: number | null;
					entity_count?: number | null;
					project_entity_count?: {
						number?: number | null;
					} | null;
					recurring_entity_count?: number | null;
				} | null;
				id?: string | null;
				is_resource?: boolean | null;
			}> | null;
		}> | null;
		page_info?: {
			index?: number | null;
			range?: number | null;
			has_next?: boolean | null;
		} | null;
	};
	'workload.getWorkloadReportGroups': {
		parents?: Array<{
			secondary_id?: string | null;
			name?: string | null;
			associated_user_count?: number | null;
			id?: string | null;
			is_resource?: boolean | null;
		}> | null;
	};
	'workload.getWorkloadReportMetaDetails': {
		group_by_field_details?: {
			group_by_fields?: Array<{
				display_name?: string | null;
				selected?: boolean | null;
				field_name?: string | null;
			}> | null;
			group_by_custom_fields?: string | null;
			group_by?: string | null;
		} | null;
		project_id?: string | null;
		user_range?: number | null;
		user_premission_details?: {
			assign_to_self?: boolean | null;
			assign_to_others?: boolean | null;
		} | null;
		task_title?: boolean | null;
		project_title?: boolean | null;
		chart_details?: {
			end_date?: string | null;
			previous_date?: string | null;
			unit?: string | null;
			legend?: string | null;
			to_view?: string | null;
			empty_message?: string | null;
			range?: string | null;
			view_type?: string | null;
			bar_type?: string | null;
			start_date?: string | null;
			next_date?: string | null;
		} | null;
	};
	'workload.getWorkloadTaskEntityDetails': Array<{
		id?: string | null;
		entity_details?: Array<{
			id?: string | null;
			name?: string | null;
			is_parent?: boolean | null;
			custom_status_id?: string | null;
			start_date?: string | null;
			end_date?: string | null;
			duration?: string | null;
			percent_complete?: string | null;
			is_duration_work?: boolean | null;
			is_closed?: boolean | null;
			work_type?: string | null;
			is_cascade_work?: boolean | null;
			item_number?: string | null;
			day_work?: Array<{
				date?: string | null;
				work?: string | null;
			}> | null;
			project_id?: string | null;
			duration_hours?: string | null;
			business_hour_id?: string | null;
			total_work?: string | null;
		}> | null;
	}>;
	'workload.list': {
		business_hours?: {
			default_id?: string | null;
			details?: Array<{
				holidays?: Array<Record<string, ZohoProjectsJsonValue>> | null;
				working_day_availability?: {
					number?: number | null;
				} | null;
				id?: string | null;
			}> | null;
		} | null;
		page_info?: {
			index?: number | null;
			range?: number | null;
			has_next?: boolean | null;
		} | null;
		owners?: Array<{
			secondary_id?: string | null;
			work?: {
				overall_allocation?: string | null;
				total_availability?: number | null;
				total_work?: number | null;
				total_date_work?: Array<{
					date?: string | null;
					allocation?: string | null;
					work?: number | null;
				}> | null;
				project_date_work?: Array<{
					total_work?: number | null;
					id?: string | null;
					date_work?: Array<{
						date?: string | null;
						allocation?: string | null;
						work?: number | null;
					}> | null;
				}> | null;
			} | null;
			business_hours_id?: string | null;
			name?: string | null;
			count?: {
				users_count?: number | null;
				entity_count?: number | null;
				project_entity_count?: {
					number?: number | null;
				} | null;
				recurring_entity_count?: number | null;
			} | null;
			id?: string | null;
			is_resource?: boolean | null;
		}> | null;
		group_by_selection?: string | null;
	};
};
