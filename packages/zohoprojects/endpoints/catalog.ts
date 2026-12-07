// Generated with endpoints/operation-types.ts from ZohoProjects's OpenAPI spec:
// one entry per operation in zohoprojects-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohoprojectsSchemaEntry } from './openapi-schema';
import { createZohoProjectsOperation as op } from './operations';

export const zohoprojectsEndpointsNested = {
	approvers: {
		getDefaultApprover: op('approvers.getDefaultApprover'),
		updateDefaultApprover: op('approvers.updateDefaultApprover'),
	},
	attachments: {
		addAttachmentsToComments: op('attachments.addAttachmentsToComments'),
		associateAttachment: op('attachments.associateAttachment'),
		associateAttachments: op('attachments.associateAttachments'),
		associateMultipleAttachments: op(
			'attachments.associateMultipleAttachments',
		),
		attachFiles: op('attachments.attachFiles'),
		disassociateAttachments: op('attachments.disassociateAttachments'),
		disassociateMultipleAttachments: op(
			'attachments.disassociateMultipleAttachments',
		),
		get: op('attachments.get'),
		list: op('attachments.list'),
		uploadBase64Files: op('attachments.uploadBase64Files'),
		uploadGlobalAttachments: op('attachments.uploadGlobalAttachments'),
	},
	baseline: {
		create: op('baseline.create'),
		getBaselines: op('baseline.getBaselines'),
		getTaskDetailsFromBaseline: op('baseline.getTaskDetailsFromBaseline'),
	},
	blueprints: {
		executeBlueprintTransition: op('blueprints.executeBlueprintTransition'),
		getNextTransitions: op('blueprints.getNextTransitions'),
		getTransitionDuringData: op('blueprints.getTransitionDuringData'),
		list: op('blueprints.list'),
	},
	budget: {
		addCurrency: op('budget.addCurrency'),
		delete: op('budget.delete'),
		getCurrencySetting: op('budget.getCurrencySetting'),
		list: op('budget.list'),
		update: op('budget.update'),
		updateBudgetSetting: op('budget.updateBudgetSetting'),
	},
	bugAssociation: {
		associateBugs2: op('bugAssociation.associateBugs2'),
		disassociateBug: op('bugAssociation.disassociateBug'),
		getAssociatedBugs: op('bugAssociation.getAssociatedBugs'),
	},
	bulkRead: {
		createBulkReadJob: op('bulkRead.createBulkReadJob'),
		getBulkReadFields: op('bulkRead.getBulkReadFields'),
	},
	bulkTimeLogs: {
		addBulkTimeLog: op('bulkTimeLogs.addBulkTimeLog'),
		bulkDeleteTimeLogsV31: op('bulkTimeLogs.bulkDeleteTimeLogsV31'),
		bulkUpdateTimeLogsV31: op('bulkTimeLogs.bulkUpdateTimeLogsV31'),
		list: op('bulkTimeLogs.list'),
		listV3: op('bulkTimeLogs.listV3'),
	},
	businessHours: {
		associateOrDisassociateUser: op(
			'businessHours.associateOrDisassociateUser',
		),
		create: op('businessHours.create'),
		delete: op('businessHours.delete'),
		get: op('businessHours.get'),
		getIanaTimeZones: op('businessHours.getIanaTimeZones'),
		getUsersFromBusinessHours: op('businessHours.getUsersFromBusinessHours'),
		list: op('businessHours.list'),
		setDefaultBusinessHours: op('businessHours.setDefaultBusinessHours'),
		updateBusinessHours: op('businessHours.updateBusinessHours'),
	},
	clientsAndCustomers: {
		addCustomersByPortal: op('clientsAndCustomers.addCustomersByPortal'),
		delete: op('clientsAndCustomers.delete'),
		deleteV3: op('clientsAndCustomers.deleteV3'),
		getCustomersAll: op('clientsAndCustomers.getCustomersAll'),
		getCustomersByClientUser: op(
			'clientsAndCustomers.getCustomersByClientUser',
		),
		list: op('clientsAndCustomers.list'),
		update: op('clientsAndCustomers.update'),
		updateCustomerProjects: op('clientsAndCustomers.updateCustomerProjects'),
	},
	contacts: {
		convertContactToClientUser: op('contacts.convertContactToClientUser'),
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	customDomain: {
		deleteCustomDomain: op('customDomain.deleteCustomDomain'),
		getCustomDomainValidate: op('customDomain.getCustomDomainValidate'),
		list: op('customDomain.list'),
		postCustomDomain: op('customDomain.postCustomDomain'),
		putCustomDomainStatus: op('customDomain.putCustomDomainStatus'),
	},
	customFunctions: {
		executeACustomFunction: op('customFunctions.executeACustomFunction'),
	},
	customModuleRecords: {
		createARecord: op('customModuleRecords.createARecord'),
		createMultipleRecords: op('customModuleRecords.createMultipleRecords'),
		delete: op('customModuleRecords.delete'),
		get: op('customModuleRecords.get'),
		getEntitiesList: op('customModuleRecords.getEntitiesList'),
		getRecordCount: op('customModuleRecords.getRecordCount'),
		restoreARecord: op('customModuleRecords.restoreARecord'),
		trashARecord: op('customModuleRecords.trashARecord'),
		update: op('customModuleRecords.update'),
		updateMultipleRecords: op('customModuleRecords.updateMultipleRecords'),
	},
	customViews: {
		markViewAsFavouritePortal: op('customViews.markViewAsFavouritePortal'),
		markViewAsFavouriteProject: op('customViews.markViewAsFavouriteProject'),
		setViewAsDefaultPortal: op('customViews.setViewAsDefaultPortal'),
		setViewAsDefaultProject: op('customViews.setViewAsDefaultProject'),
		unMarkViewAsFavouritePortal: op('customViews.unMarkViewAsFavouritePortal'),
		unmarkViewAsFavouriteProject: op(
			'customViews.unmarkViewAsFavouriteProject',
		),
	},
	dataBackup: {
		getPortalExportHistory: op('dataBackup.getPortalExportHistory'),
		portalExportStatus: op('dataBackup.portalExportStatus'),
		schedulePortalExport: op('dataBackup.schedulePortalExport'),
	},
	documents: {
		getATeamFolderAssociatedToAProject: op(
			'documents.getATeamFolderAssociatedToAProject',
		),
		list: op('documents.list'),
	},
	eventComments: {
		addNewEventComment: op('eventComments.addNewEventComment'),
		delete: op('eventComments.delete'),
		get: op('eventComments.get'),
		getEventComments: op('eventComments.getEventComments'),
		update: op('eventComments.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		getEventParticipants: op('events.getEventParticipants'),
		list: op('events.list'),
		update: op('events.update'),
	},
	extensions: {
		get: op('extensions.get'),
		installExtension: op('extensions.installExtension'),
		uninstallExtension: op('extensions.uninstallExtension'),
		update: op('extensions.update'),
		updateExtensionVersion: op('extensions.updateExtensionVersion'),
	},
	feedStatus: {
		postProjectStatus: op('feedStatus.postProjectStatus'),
		projectStatus: op('feedStatus.projectStatus'),
	},
	folder: {
		associateFoldersToTheProject: op('folder.associateFoldersToTheProject'),
		createProjectFolders: op('folder.createProjectFolders'),
		delete: op('folder.delete'),
		disassociateFolders: op('folder.disassociateFolders'),
		get: op('folder.get'),
		list: op('folder.list'),
		update: op('folder.update'),
	},
	forumAssociation: {
		associateForumsToTask: op('forumAssociation.associateForumsToTask'),
		disassociateForumsFromATask: op(
			'forumAssociation.disassociateForumsFromATask',
		),
		getForums: op('forumAssociation.getForums'),
	},
	forumCategories: {
		addNewCategory: op('forumCategories.addNewCategory'),
		delete: op('forumCategories.delete'),
		getCategories: op('forumCategories.getCategories'),
		update: op('forumCategories.update'),
	},
	forumComments: {
		addComment: op('forumComments.addComment'),
		delete: op('forumComments.delete'),
		get: op('forumComments.get'),
		getComments: op('forumComments.getComments'),
		getV3: op('forumComments.getV3'),
		markBestAnswer: op('forumComments.markBestAnswer'),
		unmarkBestAnswer: op('forumComments.unmarkBestAnswer'),
		update: op('forumComments.update'),
	},
	forumFollowers: {
		followForum: op('forumFollowers.followForum'),
		getFollowersOfAForum: op('forumFollowers.getFollowersOfAForum'),
		unfollowForum: op('forumFollowers.unfollowForum'),
	},
	forums: {
		create: op('forums.create'),
		delete: op('forums.delete'),
		getTasksOfAForum: op('forums.getTasksOfAForum'),
		list: op('forums.list'),
		update: op('forums.update'),
		viewForumDetails: op('forums.viewForumDetails'),
	},
	holidays: {
		createAHolidayList: op('holidays.createAHolidayList'),
		delete: op('holidays.delete'),
		get: op('holidays.get'),
		getAssociatedBusinessHours: op('holidays.getAssociatedBusinessHours'),
		getHolidayLists: op('holidays.getHolidayLists'),
		list: op('holidays.list'),
		update: op('holidays.update'),
	},
	issueAttachment: {
		associateAttachments: op('issueAttachment.associateAttachments'),
		dissociateAttachment: op('issueAttachment.dissociateAttachment'),
		getAttachments: op('issueAttachment.getAttachments'),
	},
	issueComments: {
		addComment: op('issueComments.addComment'),
		delete: op('issueComments.delete'),
		get: op('issueComments.get'),
		getCommentAttachment: op('issueComments.getCommentAttachment'),
		getComments: op('issueComments.getComments'),
		update: op('issueComments.update'),
	},
	issueCustomViews: {
		get: op('issueCustomViews.get'),
		getCustomViews: op('issueCustomViews.getCustomViews'),
		list: op('issueCustomViews.list'),
	},
	issueFollowers: {
		addIssueFollowers: op('issueFollowers.addIssueFollowers'),
		followanIssue: op('issueFollowers.followanIssue'),
		getFollowersOfAnIssue: op('issueFollowers.getFollowersOfAnIssue'),
		getFollowersofanIssueV31: op('issueFollowers.getFollowersofanIssueV31'),
		removeFollowers: op('issueFollowers.removeFollowers'),
		unfollowanIssue: op('issueFollowers.unfollowanIssue'),
	},
	issueLinkTypes: {
		createorUpdateLinkType: op('issueLinkTypes.createorUpdateLinkType'),
		delete: op('issueLinkTypes.delete'),
		getLinkTypes: op('issueLinkTypes.getLinkTypes'),
	},
	issueLinking: {
		bulkLinkIssues: op('issueLinking.bulkLinkIssues'),
		changeLinkType: op('issueLinking.changeLinkType'),
		createIssueLinkV31: op('issueLinking.createIssueLinkV31'),
		deleteIssueLinksV31: op('issueLinking.deleteIssueLinksV31'),
		getLinkedIssues: op('issueLinking.getLinkedIssues'),
		getLinkedIssuesV31: op('issueLinking.getLinkedIssuesV31'),
		linkIssues: op('issueLinking.linkIssues'),
		unlinkIssues: op('issueLinking.unlinkIssues'),
		update: op('issueLinking.update'),
	},
	issueResolution: {
		addResolution: op('issueResolution.addResolution'),
		addResolutionV31: op('issueResolution.addResolutionV31'),
		deleteResolution: op('issueResolution.deleteResolution'),
		deleteResolutionV31: op('issueResolution.deleteResolutionV31'),
		getResolution: op('issueResolution.getResolution'),
		getResolutionV31: op('issueResolution.getResolutionV31'),
		updateResolution: op('issueResolution.updateResolution'),
		updateResolutionV31: op('issueResolution.updateResolutionV31'),
	},
	issueTaskMapping: {
		associateTasksForAnIssue: op('issueTaskMapping.associateTasksForAnIssue'),
		bulkAssociateTasks: op('issueTaskMapping.bulkAssociateTasks'),
		dissociateTask: op('issueTaskMapping.dissociateTask'),
		getAssociatedIssuesforaTask: op(
			'issueTaskMapping.getAssociatedIssuesforaTask',
		),
		getAssociatedTasks: op('issueTaskMapping.getAssociatedTasks'),
		getAssociatedTasksOfIssues: op(
			'issueTaskMapping.getAssociatedTasksOfIssues',
		),
		getAssociatedTasksforanIssue: op(
			'issueTaskMapping.getAssociatedTasksforanIssue',
		),
		linkTaskstoIssues: op('issueTaskMapping.linkTaskstoIssues'),
		unlinkTasksfromIssues: op('issueTaskMapping.unlinkTasksfromIssues'),
	},
	issues: {
		cloneAnIssue: op('issues.cloneAnIssue'),
		create: op('issues.create'),
		delete: op('issues.delete'),
		get: op('issues.get'),
		getIssueActivities: op('issues.getIssueActivities'),
		getIssueDescription: op('issues.getIssueDescription'),
		getStatusTimelineV31: op('issues.getStatusTimelineV31'),
		getStatusTransition: op('issues.getStatusTransition'),
		list: op('issues.list'),
		listV3: op('issues.listV3'),
		moveAnIssue: op('issues.moveAnIssue'),
		update: op('issues.update'),
	},
	leaves: {
		addLeaves: op('leaves.addLeaves'),
		delete: op('leaves.delete'),
		get: op('leaves.get'),
		list: op('leaves.list'),
		update: op('leaves.update'),
	},
	marketplace: {
		deleteProperty: op('marketplace.deleteProperty'),
		getExtensionConfiguration: op('marketplace.getExtensionConfiguration'),
		getProperty: op('marketplace.getProperty'),
		storeProperty: op('marketplace.storeProperty'),
		updateProperty: op('marketplace.updateProperty'),
	},
	meta: {
		getBlockingwaitingTasks: op('meta.getBlockingwaitingTasks'),
	},
	moduleFields: {
		createOrUpdateField: op('moduleFields.createOrUpdateField'),
		delete: op('moduleFields.delete'),
		getAssociatedLayouts: op('moduleFields.getAssociatedLayouts'),
		getAssociatedProjects: op('moduleFields.getAssociatedProjects'),
		getFieldInfoForACustomModule: op(
			'moduleFields.getFieldInfoForACustomModule',
		),
	},
	moduleIntegration: {
		getIntegrationDetails: op('moduleIntegration.getIntegrationDetails'),
	},
	moduleIntegrationField: {
		getModulesFields: op('moduleIntegrationField.getModulesFields'),
		getServices: op('moduleIntegrationField.getServices'),
		getServicesModules: op('moduleIntegrationField.getServicesModules'),
	},
	moduleLayouts: {
		createALayout: op('moduleLayouts.createALayout'),
		delete: op('moduleLayouts.delete'),
		disassociateAFieldFromALayout: op(
			'moduleLayouts.disassociateAFieldFromALayout',
		),
		get: op('moduleLayouts.get'),
		getAssociatedEntitiesOfLayout: op(
			'moduleLayouts.getAssociatedEntitiesOfLayout',
		),
		getDefaultLayout: op('moduleLayouts.getDefaultLayout'),
		getLayoutList: op('moduleLayouts.getLayoutList'),
		update: op('moduleLayouts.update'),
	},
	moduleMeta: {
		getModuleFields: op('moduleMeta.getModuleFields'),
	},
	moduleOptions: {
		createBulkOptions: op('moduleOptions.createBulkOptions'),
		deleteOrDisassociateBulkOptions: op(
			'moduleOptions.deleteOrDisassociateBulkOptions',
		),
		getOptionsListForAField: op('moduleOptions.getOptionsListForAField'),
		updateBulkOptions: op('moduleOptions.updateBulkOptions'),
	},
	moduleSections: {
		createOrUpdateSection: op('moduleSections.createOrUpdateSection'),
		delete: op('moduleSections.delete'),
	},
	modules: {
		create: op('modules.create'),
		delete: op('modules.delete'),
		get: op('modules.get'),
		getConfiguration: op('modules.getConfiguration'),
		getGlobalStatuses: op('modules.getGlobalStatuses'),
		list: op('modules.list'),
		moveAModuleToTrash: op('modules.moveAModuleToTrash'),
		recoverAModule: op('modules.recoverAModule'),
		update: op('modules.update'),
		updateV3: op('modules.updateV3'),
	},
	myPermissions: {
		getCurrentUserFieldPermissionDetails: op(
			'myPermissions.getCurrentUserFieldPermissionDetails',
		),
		getCurrentUserFieldPermissions: op(
			'myPermissions.getCurrentUserFieldPermissions',
		),
		getCurrentUserFieldPermissionsInProject: op(
			'myPermissions.getCurrentUserFieldPermissionsInProject',
		),
		getCurrentUserPermissionsInProject: op(
			'myPermissions.getCurrentUserPermissionsInProject',
		),
	},
	payments: {
		getLicenseDetails: op('payments.getLicenseDetails'),
	},
	permissions: {
		grantAccessForAProfile: op('permissions.grantAccessForAProfile'),
		grantFieldAccessForAProfile: op('permissions.grantFieldAccessForAProfile'),
		list: op('permissions.list'),
		listV3: op('permissions.listV3'),
		listV3Getfieldpermissionforprofiles: op(
			'permissions.listV3Getfieldpermissionforprofiles',
		),
		listV3Getpermissionforaprofile: op(
			'permissions.listV3Getpermissionforaprofile',
		),
		listV3Getpermissionforprofiles: op(
			'permissions.listV3Getpermissionforprofiles',
		),
		revokeAccessForAProfile: op('permissions.revokeAccessForAProfile'),
		revokeFieldAccessForAProfile: op(
			'permissions.revokeFieldAccessForAProfile',
		),
	},
	phaseComments: {
		addComment: op('phaseComments.addComment'),
		delete: op('phaseComments.delete'),
		getComments: op('phaseComments.getComments'),
		update: op('phaseComments.update'),
	},
	phaseFollowers: {
		addFollowers: op('phaseFollowers.addFollowers'),
		getFollowers: op('phaseFollowers.getFollowers'),
		removeFollowers: op('phaseFollowers.removeFollowers'),
	},
	phases: {
		clonePhase: op('phases.clonePhase'),
		create: op('phases.create'),
		delete: op('phases.delete'),
		get: op('phases.get'),
		getPhaseActivities: op('phases.getPhaseActivities'),
		getStatusTransition: op('phases.getStatusTransition'),
		list: op('phases.list'),
		listV31: op('phases.listV31'),
		movePhase: op('phases.movePhase'),
		update: op('phases.update'),
	},
	pins: {
		createTimeLogPin: op('pins.createTimeLogPin'),
		delete: op('pins.delete'),
		getPinnedTimeLogsPortal: op('pins.getPinnedTimeLogsPortal'),
		list: op('pins.list'),
		update: op('pins.update'),
	},
	portals: {
		get: op('portals.get'),
		list: op('portals.list'),
	},
	profiles: {
		create: op('profiles.create'),
		delete: op('profiles.delete'),
		get: op('profiles.get'),
		list: op('profiles.list'),
		setDefaultProfile: op('profiles.setDefaultProfile'),
		update: op('profiles.update'),
	},
	projectComments: {
		addComment: op('projectComments.addComment'),
		delete: op('projectComments.delete'),
		get: op('projectComments.get'),
		getComments: op('projectComments.getComments'),
		update: op('projectComments.update'),
	},
	projectContacts: {
		associateExistingContacts: op('projectContacts.associateExistingContacts'),
		deleteMultipleContacts: op('projectContacts.deleteMultipleContacts'),
		disassociateContact: op('projectContacts.disassociateContact'),
		getCustomerContactsByProject: op(
			'projectContacts.getCustomerContactsByProject',
		),
	},
	projectCustomView: {
		getCustomViewList: op('projectCustomView.getCustomViewList'),
		projectsCustomViewDetailsAssociatedFields: op(
			'projectCustomView.projectsCustomViewDetailsAssociatedFields',
		),
		updateProjectsDefaultView: op(
			'projectCustomView.updateProjectsDefaultView',
		),
		updateProjectsFavoriteView: op(
			'projectCustomView.updateProjectsFavoriteView',
		),
	},
	projectCustomers: {
		addCustomersByProject: op('projectCustomers.addCustomersByProject'),
		associateCustomersToProject: op(
			'projectCustomers.associateCustomersToProject',
		),
		delete: op('projectCustomers.delete'),
		deleteV3: op('projectCustomers.deleteV3'),
		getCrmAccountsOfAProject: op('projectCustomers.getCrmAccountsOfAProject'),
		getCrmContactsOfAProject: op('projectCustomers.getCrmContactsOfAProject'),
		getCrmDealsAssociatedWithAProject: op(
			'projectCustomers.getCrmDealsAssociatedWithAProject',
		),
		getProjectCustomersAll: op('projectCustomers.getProjectCustomersAll'),
		getProjectUsersByCustomer: op('projectCustomers.getProjectUsersByCustomer'),
		updatePrimaryCustomer: op('projectCustomers.updatePrimaryCustomer'),
	},
	projectExport: {
		delete: op('projectExport.delete'),
		exportOrScheduleProjectExport: op(
			'projectExport.exportOrScheduleProjectExport',
		),
		getProjectExportForm: op('projectExport.getProjectExportForm'),
		getProjectExportsDetails: op('projectExport.getProjectExportsDetails'),
		update: op('projectExport.update'),
	},
	projectGroup: {
		createProjectGroup: op('projectGroup.createProjectGroup'),
		delete: op('projectGroup.delete'),
		getUsersProjectGroups: op('projectGroup.getUsersProjectGroups'),
		list: op('projectGroup.list'),
		update: op('projectGroup.update'),
	},
	projectTags: {
		associateTagsToEntity: op('projectTags.associateTagsToEntity'),
		disassociateTagsFromEntity: op('projectTags.disassociateTagsFromEntity'),
		getProjectTags: op('projectTags.getProjectTags'),
	},
	projectTeams: {
		addTeamInAProject: op('projectTeams.addTeamInAProject'),
		delete: op('projectTeams.delete'),
		getProjectsTeams: op('projectTeams.getProjectsTeams'),
	},
	projectUsers: {
		addClientUserToProject: op('projectUsers.addClientUserToProject'),
		addUserToProject: op('projectUsers.addUserToProject'),
		delete: op('projectUsers.delete'),
		get: op('projectUsers.get'),
		list: op('projectUsers.list'),
		updateUserDetailsInProject: op('projectUsers.updateUserDetailsInProject'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		getProjectAssociatedModules: op('projects.getProjectAssociatedModules'),
		list: op('projects.list'),
		restoreAProject: op('projects.restoreAProject'),
		trashAProject: op('projects.trashAProject'),
		update: op('projects.update'),
	},
	recordAttachments: {
		getAttachments: op('recordAttachments.getAttachments'),
		getAttachmentsCount: op('recordAttachments.getAttachmentsCount'),
	},
	recordAudit: {
		exportRecordStatusTimeline: op('recordAudit.exportRecordStatusTimeline'),
		get: op('recordAudit.get'),
		getRecordEditCount: op('recordAudit.getRecordEditCount'),
		list: op('recordAudit.list'),
		recordStatusTimeline: op('recordAudit.recordStatusTimeline'),
	},
	recordComments: {
		addAComment: op('recordComments.addAComment'),
		delete: op('recordComments.delete'),
		get: op('recordComments.get'),
		getCommentsCount: op('recordComments.getCommentsCount'),
		list: op('recordComments.list'),
		update: op('recordComments.update'),
	},
	recordCustomView: {
		get: op('recordCustomView.get'),
	},
	recordExport: {
		createPortalExport: op('recordExport.createPortalExport'),
		delete: op('recordExport.delete'),
		get: op('recordExport.get'),
		getPortalExports: op('recordExport.getPortalExports'),
		update: op('recordExport.update'),
		updatePortalExportStatus: op('recordExport.updatePortalExportStatus'),
	},
	recordFollowers: {
		addAFollower: op('recordFollowers.addAFollower'),
		addOrRemoveFollowers: op('recordFollowers.addOrRemoveFollowers'),
		checkFollower: op('recordFollowers.checkFollower'),
		getFollowers: op('recordFollowers.getFollowers'),
		removeAFollower: op('recordFollowers.removeAFollower'),
	},
	recordImport: {
		delete: op('recordImport.delete'),
		get: op('recordImport.get'),
		getImportErrorDetails: op('recordImport.getImportErrorDetails'),
		getImportFileDetails: op('recordImport.getImportFileDetails'),
		getMyImportDetails: op('recordImport.getMyImportDetails'),
		initiateImport: op('recordImport.initiateImport'),
		update: op('recordImport.update'),
	},
	resourceSkills: {
		getResourceSkills: op('resourceSkills.getResourceSkills'),
		manageResourceSkills: op('resourceSkills.manageResourceSkills'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		setDefaultRole: op('roles.setDefaultRole'),
		update: op('roles.update'),
	},
	search: {
		list: op('search.list'),
		listV3: op('search.listV3'),
	},
	settings: {
		getTimeLogSettings: op('settings.getTimeLogSettings'),
		getTimeLogSettingsMetaData: op('settings.getTimeLogSettingsMetaData'),
		updateTimeLogSettings: op('settings.updateTimeLogSettings'),
	},
	setup: {
		getTheDateAndTimeSettingsOfThePortal: op(
			'setup.getTheDateAndTimeSettingsOfThePortal',
		),
		updateDateAndTimeSettings: op('setup.updateDateAndTimeSettings'),
	},
	skillHistory: {
		getSkillHistory: op('skillHistory.getSkillHistory'),
	},
	skillResources: {
		associateOrDissociateSkillResources: op(
			'skillResources.associateOrDissociateSkillResources',
		),
		bulkUpdateResourceSkillLevels: op(
			'skillResources.bulkUpdateResourceSkillLevels',
		),
		getSkillResources: op('skillResources.getSkillResources'),
		updateResourceSkillLevel: op('skillResources.updateResourceSkillLevel'),
	},
	skillSettings: {
		updateSkillSetting: op('skillSettings.updateSkillSetting'),
	},
	skillUsers: {
		associateOrDissociateSkillUsers: op(
			'skillUsers.associateOrDissociateSkillUsers',
		),
		bulkUpdateUserSkillLevels: op('skillUsers.bulkUpdateUserSkillLevels'),
		getSkillUsers: op('skillUsers.getSkillUsers'),
		updateUserSkillLevel: op('skillUsers.updateUserSkillLevel'),
	},
	skills: {
		create: op('skills.create'),
		delete: op('skills.delete'),
		get: op('skills.get'),
		list: op('skills.list'),
		update: op('skills.update'),
	},
	statusTimeline: {
		exportStatusTimeline: op('statusTimeline.exportStatusTimeline'),
		fetchTasksStatusHistoryPortal: op(
			'statusTimeline.fetchTasksStatusHistoryPortal',
		),
		fetchTasksStatusHistoryProject: op(
			'statusTimeline.fetchTasksStatusHistoryProject',
		),
		list: op('statusTimeline.list'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		getTagsProjects: op('tags.getTagsProjects'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	taskAttachment: {
		associateAttachments: op('taskAttachment.associateAttachments'),
		list: op('taskAttachment.list'),
	},
	taskComments: {
		addComment: op('taskComments.addComment'),
		delete: op('taskComments.delete'),
		getComments: op('taskComments.getComments'),
		update: op('taskComments.update'),
	},
	taskCustomView: {
		delete: op('taskCustomView.delete'),
		get: op('taskCustomView.get'),
		getTaskCustomViewsInProject: op(
			'taskCustomView.getTaskCustomViewsInProject',
		),
		getV3: op('taskCustomView.getV3'),
		markViewAsFavouritePortal: op('taskCustomView.markViewAsFavouritePortal'),
		markViewAsFavouriteProject: op('taskCustomView.markViewAsFavouriteProject'),
		setViewAsDefaultPortal: op('taskCustomView.setViewAsDefaultPortal'),
		setViewAsDefaultProject: op('taskCustomView.setViewAsDefaultProject'),
		unMarkViewAsFavouritePortal: op(
			'taskCustomView.unMarkViewAsFavouritePortal',
		),
		unmarkViewAsFavouriteProject: op(
			'taskCustomView.unmarkViewAsFavouriteProject',
		),
	},
	taskDependency: {
		addTaskDependency: op('taskDependency.addTaskDependency'),
		deleteDependency: op('taskDependency.deleteDependency'),
		updateDependency: op('taskDependency.updateDependency'),
	},
	taskFollowers: {
		addTaskFollowers: op('taskFollowers.addTaskFollowers'),
		addUpdateTaskFollowers: op('taskFollowers.addUpdateTaskFollowers'),
		getTaskFollowers: op('taskFollowers.getTaskFollowers'),
		selfFollowATask: op('taskFollowers.selfFollowATask'),
		unfollowATask: op('taskFollowers.unfollowATask'),
	},
	taskListComments: {
		addComment: op('taskListComments.addComment'),
		delete: op('taskListComments.delete'),
		get: op('taskListComments.get'),
		getComments: op('taskListComments.getComments'),
		update: op('taskListComments.update'),
	},
	taskListFollowers: {
		followTaskList: op('taskListFollowers.followTaskList'),
		getTaskListFollowers: op('taskListFollowers.getTaskListFollowers'),
		unfollowTaskList: op('taskListFollowers.unfollowTaskList'),
	},
	taskListTemplates: {
		getTaskListsFromATemplate: op(
			'taskListTemplates.getTaskListsFromATemplate',
		),
		getTasksFromTaskListTemplate: op(
			'taskListTemplates.getTasksFromTaskListTemplate',
		),
		makeTaskListATemplate: op('taskListTemplates.makeTaskListATemplate'),
	},
	taskLists: {
		cloneTaskList: op('taskLists.cloneTaskList'),
		closeTaskList: op('taskLists.closeTaskList'),
		createDefaultTasklist: op('taskLists.createDefaultTasklist'),
		createTaskList: op('taskLists.createTaskList'),
		delete: op('taskLists.delete'),
		get: op('taskLists.get'),
		getTaskListsByPortal: op('taskLists.getTaskListsByPortal'),
		list: op('taskLists.list'),
		update: op('taskLists.update'),
	},
	tasks: {
		associateBugs: op('tasks.associateBugs'),
		bulkUpdateTasks: op('tasks.bulkUpdateTasks'),
		cloneATask: op('tasks.cloneATask'),
		convertToSubtask: op('tasks.convertToSubtask'),
		convertToTask: op('tasks.convertToTask'),
		create: op('tasks.create'),
		createMultipleTasks: op('tasks.createMultipleTasks'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		getTasksAttachments: op('tasks.getTasksAttachments'),
		list: op('tasks.list'),
		listV3: op('tasks.listV3'),
		makeAsTasklist: op('tasks.makeAsTasklist'),
		moveTask: op('tasks.moveTask'),
		reorderTasks: op('tasks.reorderTasks'),
		taskCountByProject: op('tasks.taskCountByProject'),
		update: op('tasks.update'),
		uploadPdfLogo: op('tasks.uploadPdfLogo'),
	},
	teamFolder: {
		associateTeamFoldersToTheProject: op(
			'teamFolder.associateTeamFoldersToTheProject',
		),
		createProjectTeamFolder: op('teamFolder.createProjectTeamFolder'),
		delete: op('teamFolder.delete'),
		disassociateTeamFolder: op('teamFolder.disassociateTeamFolder'),
		get: op('teamFolder.get'),
		update: op('teamFolder.update'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		getTeamUsers: op('teams.getTeamUsers'),
		getTeamsProjects: op('teams.getTeamsProjects'),
		list: op('teams.list'),
		update: op('teams.update'),
	},
	timeLogOperations: {
		addTimeLog: op('timeLogOperations.addTimeLog'),
		delete: op('timeLogOperations.delete'),
		get: op('timeLogOperations.get'),
		update: op('timeLogOperations.update'),
	},
	timeLogs: {
		get: op('timeLogs.get'),
	},
	timers: {
		delete: op('timers.delete'),
		editTimerNotesByLogId: op('timers.editTimerNotesByLogId'),
		list: op('timers.list'),
		pauseARunningTimerInTheZohoProjectsPortal: op(
			'timers.pauseARunningTimerInTheZohoProjectsPortal',
		),
		pushGenericTimersNotification: op('timers.pushGenericTimersNotification'),
		resumeAPausedTimerInTheZohoProjectsPortal: op(
			'timers.resumeAPausedTimerInTheZohoProjectsPortal',
		),
		retrieveRunningTimersZohoProjectsPortal: op(
			'timers.retrieveRunningTimersZohoProjectsPortal',
		),
		startANewTimerForAModule: op('timers.startANewTimerForAModule'),
		stopARunningTimerInTheZohoProjectsPortal: op(
			'timers.stopARunningTimerInTheZohoProjectsPortal',
		),
	},
	timesheetReports: {
		getTimeLogClientReport: op('timesheetReports.getTimeLogClientReport'),
		getTimeLogProjectReport: op('timesheetReports.getTimeLogProjectReport'),
		getTimeLogReportCount: op('timesheetReports.getTimeLogReportCount'),
		getTimeLogReportForPortal: op('timesheetReports.getTimeLogReportForPortal'),
		getTimeLogReportForProject: op(
			'timesheetReports.getTimeLogReportForProject',
		),
	},
	trash: {
		deleteRecords: op('trash.deleteRecords'),
		emptyRecyleBin: op('trash.emptyRecyleBin'),
		getTrashedRecords: op('trash.getTrashedRecords'),
		moveRecordsToTrash: op('trash.moveRecordsToTrash'),
		restoreRecordsFromTrash: op('trash.restoreRecordsFromTrash'),
	},
	userExports: {
		get: op('userExports.get'),
		getPortalUserExportHistory: op('userExports.getPortalUserExportHistory'),
		getProjectUserExportHistory: op('userExports.getProjectUserExportHistory'),
		getV3: op('userExports.getV3'),
		initiatePortalUserExport: op('userExports.initiatePortalUserExport'),
		initiateProjectUserExport: op('userExports.initiateProjectUserExport'),
	},
	userHierarchy: {
		getSubordinatesOfTheUser: op('userHierarchy.getSubordinatesOfTheUser'),
	},
	userPermissions: {
		editPermissionsForAUserInProject: op(
			'userPermissions.editPermissionsForAUserInProject',
		),
		getFieldPermissionsForAUserInProject: op(
			'userPermissions.getFieldPermissionsForAUserInProject',
		),
		getFieldPermissionsForUsersInProject: op(
			'userPermissions.getFieldPermissionsForUsersInProject',
		),
		getPermissionsForUserInProject: op(
			'userPermissions.getPermissionsForUserInProject',
		),
		getPermissionsForUsersInProject: op(
			'userPermissions.getPermissionsForUsersInProject',
		),
	},
	userSkills: {
		getUserSkills: op('userSkills.getUserSkills'),
		manageUserSkills: op('userSkills.manageUserSkills'),
	},
	users: {
		activateAUser: op('users.activateAUser'),
		activateClientUser: op('users.activateClientUser'),
		addClientUserToPortal: op('users.addClientUserToPortal'),
		create: op('users.create'),
		deactivateClientUser: op('users.deactivateClientUser'),
		deactivateUser: op('users.deactivateUser'),
		delete: op('users.delete'),
		get: op('users.get'),
		getUserAuditLog: op('users.getUserAuditLog'),
		getUserTeamsById: op('users.getUserTeamsById'),
		getUsersLicenseDetails: op('users.getUsersLicenseDetails'),
		list: op('users.list'),
		listV3: op('users.listV3'),
		update: op('users.update'),
		updateUsersV31: op('users.updateUsersV31'),
	},
	usersInvitationTemplates: {
		createInvitationTemplate: op(
			'usersInvitationTemplates.createInvitationTemplate',
		),
		delete: op('usersInvitationTemplates.delete'),
		get: op('usersInvitationTemplates.get'),
		list: op('usersInvitationTemplates.list'),
		removeDefaultInvitationTemplate: op(
			'usersInvitationTemplates.removeDefaultInvitationTemplate',
		),
		setDefaultInvitationTemplate: op(
			'usersInvitationTemplates.setDefaultInvitationTemplate',
		),
		update: op('usersInvitationTemplates.update'),
	},
	workload: {
		createOrUpdateCustomWorkloadReport: op(
			'workload.createOrUpdateCustomWorkloadReport',
		),
		getAllocatedWorkDetails: op('workload.getAllocatedWorkDetails'),
		getAllocatedWorkDetailsOfMultipleUsers: op(
			'workload.getAllocatedWorkDetailsOfMultipleUsers',
		),
		getRecordsInAGroup: op('workload.getRecordsInAGroup'),
		getRecordsInMultipleGroups: op('workload.getRecordsInMultipleGroups'),
		getWorkloadReportGroups: op('workload.getWorkloadReportGroups'),
		getWorkloadReportMetaDetails: op('workload.getWorkloadReportMetaDetails'),
		getWorkloadTaskEntityDetails: op('workload.getWorkloadTaskEntityDetails'),
		list: op('workload.list'),
	},
} as const;

export const zohoprojectsEndpointSchemas = {
	'approvers.getDefaultApprover': zohoprojectsSchemaEntry(
		'approvers.getDefaultApprover',
	),
	'approvers.updateDefaultApprover': zohoprojectsSchemaEntry(
		'approvers.updateDefaultApprover',
	),
	'attachments.addAttachmentsToComments': zohoprojectsSchemaEntry(
		'attachments.addAttachmentsToComments',
	),
	'attachments.associateAttachment': zohoprojectsSchemaEntry(
		'attachments.associateAttachment',
	),
	'attachments.associateAttachments': zohoprojectsSchemaEntry(
		'attachments.associateAttachments',
	),
	'attachments.associateMultipleAttachments': zohoprojectsSchemaEntry(
		'attachments.associateMultipleAttachments',
	),
	'attachments.attachFiles': zohoprojectsSchemaEntry('attachments.attachFiles'),
	'attachments.disassociateAttachments': zohoprojectsSchemaEntry(
		'attachments.disassociateAttachments',
	),
	'attachments.disassociateMultipleAttachments': zohoprojectsSchemaEntry(
		'attachments.disassociateMultipleAttachments',
	),
	'attachments.get': zohoprojectsSchemaEntry('attachments.get'),
	'attachments.list': zohoprojectsSchemaEntry('attachments.list'),
	'attachments.uploadBase64Files': zohoprojectsSchemaEntry(
		'attachments.uploadBase64Files',
	),
	'attachments.uploadGlobalAttachments': zohoprojectsSchemaEntry(
		'attachments.uploadGlobalAttachments',
	),
	'baseline.create': zohoprojectsSchemaEntry('baseline.create'),
	'baseline.getBaselines': zohoprojectsSchemaEntry('baseline.getBaselines'),
	'baseline.getTaskDetailsFromBaseline': zohoprojectsSchemaEntry(
		'baseline.getTaskDetailsFromBaseline',
	),
	'blueprints.executeBlueprintTransition': zohoprojectsSchemaEntry(
		'blueprints.executeBlueprintTransition',
	),
	'blueprints.getNextTransitions': zohoprojectsSchemaEntry(
		'blueprints.getNextTransitions',
	),
	'blueprints.getTransitionDuringData': zohoprojectsSchemaEntry(
		'blueprints.getTransitionDuringData',
	),
	'blueprints.list': zohoprojectsSchemaEntry('blueprints.list'),
	'budget.addCurrency': zohoprojectsSchemaEntry('budget.addCurrency'),
	'budget.delete': zohoprojectsSchemaEntry('budget.delete'),
	'budget.getCurrencySetting': zohoprojectsSchemaEntry(
		'budget.getCurrencySetting',
	),
	'budget.list': zohoprojectsSchemaEntry('budget.list'),
	'budget.update': zohoprojectsSchemaEntry('budget.update'),
	'budget.updateBudgetSetting': zohoprojectsSchemaEntry(
		'budget.updateBudgetSetting',
	),
	'bugAssociation.associateBugs2': zohoprojectsSchemaEntry(
		'bugAssociation.associateBugs2',
	),
	'bugAssociation.disassociateBug': zohoprojectsSchemaEntry(
		'bugAssociation.disassociateBug',
	),
	'bugAssociation.getAssociatedBugs': zohoprojectsSchemaEntry(
		'bugAssociation.getAssociatedBugs',
	),
	'bulkRead.createBulkReadJob': zohoprojectsSchemaEntry(
		'bulkRead.createBulkReadJob',
	),
	'bulkRead.getBulkReadFields': zohoprojectsSchemaEntry(
		'bulkRead.getBulkReadFields',
	),
	'bulkTimeLogs.addBulkTimeLog': zohoprojectsSchemaEntry(
		'bulkTimeLogs.addBulkTimeLog',
	),
	'bulkTimeLogs.bulkDeleteTimeLogsV31': zohoprojectsSchemaEntry(
		'bulkTimeLogs.bulkDeleteTimeLogsV31',
	),
	'bulkTimeLogs.bulkUpdateTimeLogsV31': zohoprojectsSchemaEntry(
		'bulkTimeLogs.bulkUpdateTimeLogsV31',
	),
	'bulkTimeLogs.list': zohoprojectsSchemaEntry('bulkTimeLogs.list'),
	'bulkTimeLogs.listV3': zohoprojectsSchemaEntry('bulkTimeLogs.listV3'),
	'businessHours.associateOrDisassociateUser': zohoprojectsSchemaEntry(
		'businessHours.associateOrDisassociateUser',
	),
	'businessHours.create': zohoprojectsSchemaEntry('businessHours.create'),
	'businessHours.delete': zohoprojectsSchemaEntry('businessHours.delete'),
	'businessHours.get': zohoprojectsSchemaEntry('businessHours.get'),
	'businessHours.getIanaTimeZones': zohoprojectsSchemaEntry(
		'businessHours.getIanaTimeZones',
	),
	'businessHours.getUsersFromBusinessHours': zohoprojectsSchemaEntry(
		'businessHours.getUsersFromBusinessHours',
	),
	'businessHours.list': zohoprojectsSchemaEntry('businessHours.list'),
	'businessHours.setDefaultBusinessHours': zohoprojectsSchemaEntry(
		'businessHours.setDefaultBusinessHours',
	),
	'businessHours.updateBusinessHours': zohoprojectsSchemaEntry(
		'businessHours.updateBusinessHours',
	),
	'clientsAndCustomers.addCustomersByPortal': zohoprojectsSchemaEntry(
		'clientsAndCustomers.addCustomersByPortal',
	),
	'clientsAndCustomers.delete': zohoprojectsSchemaEntry(
		'clientsAndCustomers.delete',
	),
	'clientsAndCustomers.deleteV3': zohoprojectsSchemaEntry(
		'clientsAndCustomers.deleteV3',
	),
	'clientsAndCustomers.getCustomersAll': zohoprojectsSchemaEntry(
		'clientsAndCustomers.getCustomersAll',
	),
	'clientsAndCustomers.getCustomersByClientUser': zohoprojectsSchemaEntry(
		'clientsAndCustomers.getCustomersByClientUser',
	),
	'clientsAndCustomers.list': zohoprojectsSchemaEntry(
		'clientsAndCustomers.list',
	),
	'clientsAndCustomers.update': zohoprojectsSchemaEntry(
		'clientsAndCustomers.update',
	),
	'clientsAndCustomers.updateCustomerProjects': zohoprojectsSchemaEntry(
		'clientsAndCustomers.updateCustomerProjects',
	),
	'contacts.convertContactToClientUser': zohoprojectsSchemaEntry(
		'contacts.convertContactToClientUser',
	),
	'contacts.create': zohoprojectsSchemaEntry('contacts.create'),
	'contacts.delete': zohoprojectsSchemaEntry('contacts.delete'),
	'contacts.get': zohoprojectsSchemaEntry('contacts.get'),
	'contacts.list': zohoprojectsSchemaEntry('contacts.list'),
	'contacts.update': zohoprojectsSchemaEntry('contacts.update'),
	'customDomain.deleteCustomDomain': zohoprojectsSchemaEntry(
		'customDomain.deleteCustomDomain',
	),
	'customDomain.getCustomDomainValidate': zohoprojectsSchemaEntry(
		'customDomain.getCustomDomainValidate',
	),
	'customDomain.list': zohoprojectsSchemaEntry('customDomain.list'),
	'customDomain.postCustomDomain': zohoprojectsSchemaEntry(
		'customDomain.postCustomDomain',
	),
	'customDomain.putCustomDomainStatus': zohoprojectsSchemaEntry(
		'customDomain.putCustomDomainStatus',
	),
	'customFunctions.executeACustomFunction': zohoprojectsSchemaEntry(
		'customFunctions.executeACustomFunction',
	),
	'customModuleRecords.createARecord': zohoprojectsSchemaEntry(
		'customModuleRecords.createARecord',
	),
	'customModuleRecords.createMultipleRecords': zohoprojectsSchemaEntry(
		'customModuleRecords.createMultipleRecords',
	),
	'customModuleRecords.delete': zohoprojectsSchemaEntry(
		'customModuleRecords.delete',
	),
	'customModuleRecords.get': zohoprojectsSchemaEntry('customModuleRecords.get'),
	'customModuleRecords.getEntitiesList': zohoprojectsSchemaEntry(
		'customModuleRecords.getEntitiesList',
	),
	'customModuleRecords.getRecordCount': zohoprojectsSchemaEntry(
		'customModuleRecords.getRecordCount',
	),
	'customModuleRecords.restoreARecord': zohoprojectsSchemaEntry(
		'customModuleRecords.restoreARecord',
	),
	'customModuleRecords.trashARecord': zohoprojectsSchemaEntry(
		'customModuleRecords.trashARecord',
	),
	'customModuleRecords.update': zohoprojectsSchemaEntry(
		'customModuleRecords.update',
	),
	'customModuleRecords.updateMultipleRecords': zohoprojectsSchemaEntry(
		'customModuleRecords.updateMultipleRecords',
	),
	'customViews.markViewAsFavouritePortal': zohoprojectsSchemaEntry(
		'customViews.markViewAsFavouritePortal',
	),
	'customViews.markViewAsFavouriteProject': zohoprojectsSchemaEntry(
		'customViews.markViewAsFavouriteProject',
	),
	'customViews.setViewAsDefaultPortal': zohoprojectsSchemaEntry(
		'customViews.setViewAsDefaultPortal',
	),
	'customViews.setViewAsDefaultProject': zohoprojectsSchemaEntry(
		'customViews.setViewAsDefaultProject',
	),
	'customViews.unMarkViewAsFavouritePortal': zohoprojectsSchemaEntry(
		'customViews.unMarkViewAsFavouritePortal',
	),
	'customViews.unmarkViewAsFavouriteProject': zohoprojectsSchemaEntry(
		'customViews.unmarkViewAsFavouriteProject',
	),
	'dataBackup.getPortalExportHistory': zohoprojectsSchemaEntry(
		'dataBackup.getPortalExportHistory',
	),
	'dataBackup.portalExportStatus': zohoprojectsSchemaEntry(
		'dataBackup.portalExportStatus',
	),
	'dataBackup.schedulePortalExport': zohoprojectsSchemaEntry(
		'dataBackup.schedulePortalExport',
	),
	'documents.getATeamFolderAssociatedToAProject': zohoprojectsSchemaEntry(
		'documents.getATeamFolderAssociatedToAProject',
	),
	'documents.list': zohoprojectsSchemaEntry('documents.list'),
	'eventComments.addNewEventComment': zohoprojectsSchemaEntry(
		'eventComments.addNewEventComment',
	),
	'eventComments.delete': zohoprojectsSchemaEntry('eventComments.delete'),
	'eventComments.get': zohoprojectsSchemaEntry('eventComments.get'),
	'eventComments.getEventComments': zohoprojectsSchemaEntry(
		'eventComments.getEventComments',
	),
	'eventComments.update': zohoprojectsSchemaEntry('eventComments.update'),
	'events.create': zohoprojectsSchemaEntry('events.create'),
	'events.delete': zohoprojectsSchemaEntry('events.delete'),
	'events.get': zohoprojectsSchemaEntry('events.get'),
	'events.getEventParticipants': zohoprojectsSchemaEntry(
		'events.getEventParticipants',
	),
	'events.list': zohoprojectsSchemaEntry('events.list'),
	'events.update': zohoprojectsSchemaEntry('events.update'),
	'extensions.get': zohoprojectsSchemaEntry('extensions.get'),
	'extensions.installExtension': zohoprojectsSchemaEntry(
		'extensions.installExtension',
	),
	'extensions.uninstallExtension': zohoprojectsSchemaEntry(
		'extensions.uninstallExtension',
	),
	'extensions.update': zohoprojectsSchemaEntry('extensions.update'),
	'extensions.updateExtensionVersion': zohoprojectsSchemaEntry(
		'extensions.updateExtensionVersion',
	),
	'feedStatus.postProjectStatus': zohoprojectsSchemaEntry(
		'feedStatus.postProjectStatus',
	),
	'feedStatus.projectStatus': zohoprojectsSchemaEntry(
		'feedStatus.projectStatus',
	),
	'folder.associateFoldersToTheProject': zohoprojectsSchemaEntry(
		'folder.associateFoldersToTheProject',
	),
	'folder.createProjectFolders': zohoprojectsSchemaEntry(
		'folder.createProjectFolders',
	),
	'folder.delete': zohoprojectsSchemaEntry('folder.delete'),
	'folder.disassociateFolders': zohoprojectsSchemaEntry(
		'folder.disassociateFolders',
	),
	'folder.get': zohoprojectsSchemaEntry('folder.get'),
	'folder.list': zohoprojectsSchemaEntry('folder.list'),
	'folder.update': zohoprojectsSchemaEntry('folder.update'),
	'forumAssociation.associateForumsToTask': zohoprojectsSchemaEntry(
		'forumAssociation.associateForumsToTask',
	),
	'forumAssociation.disassociateForumsFromATask': zohoprojectsSchemaEntry(
		'forumAssociation.disassociateForumsFromATask',
	),
	'forumAssociation.getForums': zohoprojectsSchemaEntry(
		'forumAssociation.getForums',
	),
	'forumCategories.addNewCategory': zohoprojectsSchemaEntry(
		'forumCategories.addNewCategory',
	),
	'forumCategories.delete': zohoprojectsSchemaEntry('forumCategories.delete'),
	'forumCategories.getCategories': zohoprojectsSchemaEntry(
		'forumCategories.getCategories',
	),
	'forumCategories.update': zohoprojectsSchemaEntry('forumCategories.update'),
	'forumComments.addComment': zohoprojectsSchemaEntry(
		'forumComments.addComment',
	),
	'forumComments.delete': zohoprojectsSchemaEntry('forumComments.delete'),
	'forumComments.get': zohoprojectsSchemaEntry('forumComments.get'),
	'forumComments.getComments': zohoprojectsSchemaEntry(
		'forumComments.getComments',
	),
	'forumComments.getV3': zohoprojectsSchemaEntry('forumComments.getV3'),
	'forumComments.markBestAnswer': zohoprojectsSchemaEntry(
		'forumComments.markBestAnswer',
	),
	'forumComments.unmarkBestAnswer': zohoprojectsSchemaEntry(
		'forumComments.unmarkBestAnswer',
	),
	'forumComments.update': zohoprojectsSchemaEntry('forumComments.update'),
	'forumFollowers.followForum': zohoprojectsSchemaEntry(
		'forumFollowers.followForum',
	),
	'forumFollowers.getFollowersOfAForum': zohoprojectsSchemaEntry(
		'forumFollowers.getFollowersOfAForum',
	),
	'forumFollowers.unfollowForum': zohoprojectsSchemaEntry(
		'forumFollowers.unfollowForum',
	),
	'forums.create': zohoprojectsSchemaEntry('forums.create'),
	'forums.delete': zohoprojectsSchemaEntry('forums.delete'),
	'forums.getTasksOfAForum': zohoprojectsSchemaEntry('forums.getTasksOfAForum'),
	'forums.list': zohoprojectsSchemaEntry('forums.list'),
	'forums.update': zohoprojectsSchemaEntry('forums.update'),
	'forums.viewForumDetails': zohoprojectsSchemaEntry('forums.viewForumDetails'),
	'holidays.createAHolidayList': zohoprojectsSchemaEntry(
		'holidays.createAHolidayList',
	),
	'holidays.delete': zohoprojectsSchemaEntry('holidays.delete'),
	'holidays.get': zohoprojectsSchemaEntry('holidays.get'),
	'holidays.getAssociatedBusinessHours': zohoprojectsSchemaEntry(
		'holidays.getAssociatedBusinessHours',
	),
	'holidays.getHolidayLists': zohoprojectsSchemaEntry(
		'holidays.getHolidayLists',
	),
	'holidays.list': zohoprojectsSchemaEntry('holidays.list'),
	'holidays.update': zohoprojectsSchemaEntry('holidays.update'),
	'issueAttachment.associateAttachments': zohoprojectsSchemaEntry(
		'issueAttachment.associateAttachments',
	),
	'issueAttachment.dissociateAttachment': zohoprojectsSchemaEntry(
		'issueAttachment.dissociateAttachment',
	),
	'issueAttachment.getAttachments': zohoprojectsSchemaEntry(
		'issueAttachment.getAttachments',
	),
	'issueComments.addComment': zohoprojectsSchemaEntry(
		'issueComments.addComment',
	),
	'issueComments.delete': zohoprojectsSchemaEntry('issueComments.delete'),
	'issueComments.get': zohoprojectsSchemaEntry('issueComments.get'),
	'issueComments.getCommentAttachment': zohoprojectsSchemaEntry(
		'issueComments.getCommentAttachment',
	),
	'issueComments.getComments': zohoprojectsSchemaEntry(
		'issueComments.getComments',
	),
	'issueComments.update': zohoprojectsSchemaEntry('issueComments.update'),
	'issueCustomViews.get': zohoprojectsSchemaEntry('issueCustomViews.get'),
	'issueCustomViews.getCustomViews': zohoprojectsSchemaEntry(
		'issueCustomViews.getCustomViews',
	),
	'issueCustomViews.list': zohoprojectsSchemaEntry('issueCustomViews.list'),
	'issueFollowers.addIssueFollowers': zohoprojectsSchemaEntry(
		'issueFollowers.addIssueFollowers',
	),
	'issueFollowers.followanIssue': zohoprojectsSchemaEntry(
		'issueFollowers.followanIssue',
	),
	'issueFollowers.getFollowersOfAnIssue': zohoprojectsSchemaEntry(
		'issueFollowers.getFollowersOfAnIssue',
	),
	'issueFollowers.getFollowersofanIssueV31': zohoprojectsSchemaEntry(
		'issueFollowers.getFollowersofanIssueV31',
	),
	'issueFollowers.removeFollowers': zohoprojectsSchemaEntry(
		'issueFollowers.removeFollowers',
	),
	'issueFollowers.unfollowanIssue': zohoprojectsSchemaEntry(
		'issueFollowers.unfollowanIssue',
	),
	'issueLinkTypes.createorUpdateLinkType': zohoprojectsSchemaEntry(
		'issueLinkTypes.createorUpdateLinkType',
	),
	'issueLinkTypes.delete': zohoprojectsSchemaEntry('issueLinkTypes.delete'),
	'issueLinkTypes.getLinkTypes': zohoprojectsSchemaEntry(
		'issueLinkTypes.getLinkTypes',
	),
	'issueLinking.bulkLinkIssues': zohoprojectsSchemaEntry(
		'issueLinking.bulkLinkIssues',
	),
	'issueLinking.changeLinkType': zohoprojectsSchemaEntry(
		'issueLinking.changeLinkType',
	),
	'issueLinking.createIssueLinkV31': zohoprojectsSchemaEntry(
		'issueLinking.createIssueLinkV31',
	),
	'issueLinking.deleteIssueLinksV31': zohoprojectsSchemaEntry(
		'issueLinking.deleteIssueLinksV31',
	),
	'issueLinking.getLinkedIssues': zohoprojectsSchemaEntry(
		'issueLinking.getLinkedIssues',
	),
	'issueLinking.getLinkedIssuesV31': zohoprojectsSchemaEntry(
		'issueLinking.getLinkedIssuesV31',
	),
	'issueLinking.linkIssues': zohoprojectsSchemaEntry('issueLinking.linkIssues'),
	'issueLinking.unlinkIssues': zohoprojectsSchemaEntry(
		'issueLinking.unlinkIssues',
	),
	'issueLinking.update': zohoprojectsSchemaEntry('issueLinking.update'),
	'issueResolution.addResolution': zohoprojectsSchemaEntry(
		'issueResolution.addResolution',
	),
	'issueResolution.addResolutionV31': zohoprojectsSchemaEntry(
		'issueResolution.addResolutionV31',
	),
	'issueResolution.deleteResolution': zohoprojectsSchemaEntry(
		'issueResolution.deleteResolution',
	),
	'issueResolution.deleteResolutionV31': zohoprojectsSchemaEntry(
		'issueResolution.deleteResolutionV31',
	),
	'issueResolution.getResolution': zohoprojectsSchemaEntry(
		'issueResolution.getResolution',
	),
	'issueResolution.getResolutionV31': zohoprojectsSchemaEntry(
		'issueResolution.getResolutionV31',
	),
	'issueResolution.updateResolution': zohoprojectsSchemaEntry(
		'issueResolution.updateResolution',
	),
	'issueResolution.updateResolutionV31': zohoprojectsSchemaEntry(
		'issueResolution.updateResolutionV31',
	),
	'issueTaskMapping.associateTasksForAnIssue': zohoprojectsSchemaEntry(
		'issueTaskMapping.associateTasksForAnIssue',
	),
	'issueTaskMapping.bulkAssociateTasks': zohoprojectsSchemaEntry(
		'issueTaskMapping.bulkAssociateTasks',
	),
	'issueTaskMapping.dissociateTask': zohoprojectsSchemaEntry(
		'issueTaskMapping.dissociateTask',
	),
	'issueTaskMapping.getAssociatedIssuesforaTask': zohoprojectsSchemaEntry(
		'issueTaskMapping.getAssociatedIssuesforaTask',
	),
	'issueTaskMapping.getAssociatedTasks': zohoprojectsSchemaEntry(
		'issueTaskMapping.getAssociatedTasks',
	),
	'issueTaskMapping.getAssociatedTasksOfIssues': zohoprojectsSchemaEntry(
		'issueTaskMapping.getAssociatedTasksOfIssues',
	),
	'issueTaskMapping.getAssociatedTasksforanIssue': zohoprojectsSchemaEntry(
		'issueTaskMapping.getAssociatedTasksforanIssue',
	),
	'issueTaskMapping.linkTaskstoIssues': zohoprojectsSchemaEntry(
		'issueTaskMapping.linkTaskstoIssues',
	),
	'issueTaskMapping.unlinkTasksfromIssues': zohoprojectsSchemaEntry(
		'issueTaskMapping.unlinkTasksfromIssues',
	),
	'issues.cloneAnIssue': zohoprojectsSchemaEntry('issues.cloneAnIssue'),
	'issues.create': zohoprojectsSchemaEntry('issues.create'),
	'issues.delete': zohoprojectsSchemaEntry('issues.delete'),
	'issues.get': zohoprojectsSchemaEntry('issues.get'),
	'issues.getIssueActivities': zohoprojectsSchemaEntry(
		'issues.getIssueActivities',
	),
	'issues.getIssueDescription': zohoprojectsSchemaEntry(
		'issues.getIssueDescription',
	),
	'issues.getStatusTimelineV31': zohoprojectsSchemaEntry(
		'issues.getStatusTimelineV31',
	),
	'issues.getStatusTransition': zohoprojectsSchemaEntry(
		'issues.getStatusTransition',
	),
	'issues.list': zohoprojectsSchemaEntry('issues.list'),
	'issues.listV3': zohoprojectsSchemaEntry('issues.listV3'),
	'issues.moveAnIssue': zohoprojectsSchemaEntry('issues.moveAnIssue'),
	'issues.update': zohoprojectsSchemaEntry('issues.update'),
	'leaves.addLeaves': zohoprojectsSchemaEntry('leaves.addLeaves'),
	'leaves.delete': zohoprojectsSchemaEntry('leaves.delete'),
	'leaves.get': zohoprojectsSchemaEntry('leaves.get'),
	'leaves.list': zohoprojectsSchemaEntry('leaves.list'),
	'leaves.update': zohoprojectsSchemaEntry('leaves.update'),
	'marketplace.deleteProperty': zohoprojectsSchemaEntry(
		'marketplace.deleteProperty',
	),
	'marketplace.getExtensionConfiguration': zohoprojectsSchemaEntry(
		'marketplace.getExtensionConfiguration',
	),
	'marketplace.getProperty': zohoprojectsSchemaEntry('marketplace.getProperty'),
	'marketplace.storeProperty': zohoprojectsSchemaEntry(
		'marketplace.storeProperty',
	),
	'marketplace.updateProperty': zohoprojectsSchemaEntry(
		'marketplace.updateProperty',
	),
	'meta.getBlockingwaitingTasks': zohoprojectsSchemaEntry(
		'meta.getBlockingwaitingTasks',
	),
	'moduleFields.createOrUpdateField': zohoprojectsSchemaEntry(
		'moduleFields.createOrUpdateField',
	),
	'moduleFields.delete': zohoprojectsSchemaEntry('moduleFields.delete'),
	'moduleFields.getAssociatedLayouts': zohoprojectsSchemaEntry(
		'moduleFields.getAssociatedLayouts',
	),
	'moduleFields.getAssociatedProjects': zohoprojectsSchemaEntry(
		'moduleFields.getAssociatedProjects',
	),
	'moduleFields.getFieldInfoForACustomModule': zohoprojectsSchemaEntry(
		'moduleFields.getFieldInfoForACustomModule',
	),
	'moduleIntegration.getIntegrationDetails': zohoprojectsSchemaEntry(
		'moduleIntegration.getIntegrationDetails',
	),
	'moduleIntegrationField.getModulesFields': zohoprojectsSchemaEntry(
		'moduleIntegrationField.getModulesFields',
	),
	'moduleIntegrationField.getServices': zohoprojectsSchemaEntry(
		'moduleIntegrationField.getServices',
	),
	'moduleIntegrationField.getServicesModules': zohoprojectsSchemaEntry(
		'moduleIntegrationField.getServicesModules',
	),
	'moduleLayouts.createALayout': zohoprojectsSchemaEntry(
		'moduleLayouts.createALayout',
	),
	'moduleLayouts.delete': zohoprojectsSchemaEntry('moduleLayouts.delete'),
	'moduleLayouts.disassociateAFieldFromALayout': zohoprojectsSchemaEntry(
		'moduleLayouts.disassociateAFieldFromALayout',
	),
	'moduleLayouts.get': zohoprojectsSchemaEntry('moduleLayouts.get'),
	'moduleLayouts.getAssociatedEntitiesOfLayout': zohoprojectsSchemaEntry(
		'moduleLayouts.getAssociatedEntitiesOfLayout',
	),
	'moduleLayouts.getDefaultLayout': zohoprojectsSchemaEntry(
		'moduleLayouts.getDefaultLayout',
	),
	'moduleLayouts.getLayoutList': zohoprojectsSchemaEntry(
		'moduleLayouts.getLayoutList',
	),
	'moduleLayouts.update': zohoprojectsSchemaEntry('moduleLayouts.update'),
	'moduleMeta.getModuleFields': zohoprojectsSchemaEntry(
		'moduleMeta.getModuleFields',
	),
	'moduleOptions.createBulkOptions': zohoprojectsSchemaEntry(
		'moduleOptions.createBulkOptions',
	),
	'moduleOptions.deleteOrDisassociateBulkOptions': zohoprojectsSchemaEntry(
		'moduleOptions.deleteOrDisassociateBulkOptions',
	),
	'moduleOptions.getOptionsListForAField': zohoprojectsSchemaEntry(
		'moduleOptions.getOptionsListForAField',
	),
	'moduleOptions.updateBulkOptions': zohoprojectsSchemaEntry(
		'moduleOptions.updateBulkOptions',
	),
	'moduleSections.createOrUpdateSection': zohoprojectsSchemaEntry(
		'moduleSections.createOrUpdateSection',
	),
	'moduleSections.delete': zohoprojectsSchemaEntry('moduleSections.delete'),
	'modules.create': zohoprojectsSchemaEntry('modules.create'),
	'modules.delete': zohoprojectsSchemaEntry('modules.delete'),
	'modules.get': zohoprojectsSchemaEntry('modules.get'),
	'modules.getConfiguration': zohoprojectsSchemaEntry(
		'modules.getConfiguration',
	),
	'modules.getGlobalStatuses': zohoprojectsSchemaEntry(
		'modules.getGlobalStatuses',
	),
	'modules.list': zohoprojectsSchemaEntry('modules.list'),
	'modules.moveAModuleToTrash': zohoprojectsSchemaEntry(
		'modules.moveAModuleToTrash',
	),
	'modules.recoverAModule': zohoprojectsSchemaEntry('modules.recoverAModule'),
	'modules.update': zohoprojectsSchemaEntry('modules.update'),
	'modules.updateV3': zohoprojectsSchemaEntry('modules.updateV3'),
	'myPermissions.getCurrentUserFieldPermissionDetails': zohoprojectsSchemaEntry(
		'myPermissions.getCurrentUserFieldPermissionDetails',
	),
	'myPermissions.getCurrentUserFieldPermissions': zohoprojectsSchemaEntry(
		'myPermissions.getCurrentUserFieldPermissions',
	),
	'myPermissions.getCurrentUserFieldPermissionsInProject':
		zohoprojectsSchemaEntry(
			'myPermissions.getCurrentUserFieldPermissionsInProject',
		),
	'myPermissions.getCurrentUserPermissionsInProject': zohoprojectsSchemaEntry(
		'myPermissions.getCurrentUserPermissionsInProject',
	),
	'payments.getLicenseDetails': zohoprojectsSchemaEntry(
		'payments.getLicenseDetails',
	),
	'permissions.grantAccessForAProfile': zohoprojectsSchemaEntry(
		'permissions.grantAccessForAProfile',
	),
	'permissions.grantFieldAccessForAProfile': zohoprojectsSchemaEntry(
		'permissions.grantFieldAccessForAProfile',
	),
	'permissions.list': zohoprojectsSchemaEntry('permissions.list'),
	'permissions.listV3': zohoprojectsSchemaEntry('permissions.listV3'),
	'permissions.listV3Getfieldpermissionforprofiles': zohoprojectsSchemaEntry(
		'permissions.listV3Getfieldpermissionforprofiles',
	),
	'permissions.listV3Getpermissionforaprofile': zohoprojectsSchemaEntry(
		'permissions.listV3Getpermissionforaprofile',
	),
	'permissions.listV3Getpermissionforprofiles': zohoprojectsSchemaEntry(
		'permissions.listV3Getpermissionforprofiles',
	),
	'permissions.revokeAccessForAProfile': zohoprojectsSchemaEntry(
		'permissions.revokeAccessForAProfile',
	),
	'permissions.revokeFieldAccessForAProfile': zohoprojectsSchemaEntry(
		'permissions.revokeFieldAccessForAProfile',
	),
	'phaseComments.addComment': zohoprojectsSchemaEntry(
		'phaseComments.addComment',
	),
	'phaseComments.delete': zohoprojectsSchemaEntry('phaseComments.delete'),
	'phaseComments.getComments': zohoprojectsSchemaEntry(
		'phaseComments.getComments',
	),
	'phaseComments.update': zohoprojectsSchemaEntry('phaseComments.update'),
	'phaseFollowers.addFollowers': zohoprojectsSchemaEntry(
		'phaseFollowers.addFollowers',
	),
	'phaseFollowers.getFollowers': zohoprojectsSchemaEntry(
		'phaseFollowers.getFollowers',
	),
	'phaseFollowers.removeFollowers': zohoprojectsSchemaEntry(
		'phaseFollowers.removeFollowers',
	),
	'phases.clonePhase': zohoprojectsSchemaEntry('phases.clonePhase'),
	'phases.create': zohoprojectsSchemaEntry('phases.create'),
	'phases.delete': zohoprojectsSchemaEntry('phases.delete'),
	'phases.get': zohoprojectsSchemaEntry('phases.get'),
	'phases.getPhaseActivities': zohoprojectsSchemaEntry(
		'phases.getPhaseActivities',
	),
	'phases.getStatusTransition': zohoprojectsSchemaEntry(
		'phases.getStatusTransition',
	),
	'phases.list': zohoprojectsSchemaEntry('phases.list'),
	'phases.listV31': zohoprojectsSchemaEntry('phases.listV31'),
	'phases.movePhase': zohoprojectsSchemaEntry('phases.movePhase'),
	'phases.update': zohoprojectsSchemaEntry('phases.update'),
	'pins.createTimeLogPin': zohoprojectsSchemaEntry('pins.createTimeLogPin'),
	'pins.delete': zohoprojectsSchemaEntry('pins.delete'),
	'pins.getPinnedTimeLogsPortal': zohoprojectsSchemaEntry(
		'pins.getPinnedTimeLogsPortal',
	),
	'pins.list': zohoprojectsSchemaEntry('pins.list'),
	'pins.update': zohoprojectsSchemaEntry('pins.update'),
	'portals.get': zohoprojectsSchemaEntry('portals.get'),
	'portals.list': zohoprojectsSchemaEntry('portals.list'),
	'profiles.create': zohoprojectsSchemaEntry('profiles.create'),
	'profiles.delete': zohoprojectsSchemaEntry('profiles.delete'),
	'profiles.get': zohoprojectsSchemaEntry('profiles.get'),
	'profiles.list': zohoprojectsSchemaEntry('profiles.list'),
	'profiles.setDefaultProfile': zohoprojectsSchemaEntry(
		'profiles.setDefaultProfile',
	),
	'profiles.update': zohoprojectsSchemaEntry('profiles.update'),
	'projectComments.addComment': zohoprojectsSchemaEntry(
		'projectComments.addComment',
	),
	'projectComments.delete': zohoprojectsSchemaEntry('projectComments.delete'),
	'projectComments.get': zohoprojectsSchemaEntry('projectComments.get'),
	'projectComments.getComments': zohoprojectsSchemaEntry(
		'projectComments.getComments',
	),
	'projectComments.update': zohoprojectsSchemaEntry('projectComments.update'),
	'projectContacts.associateExistingContacts': zohoprojectsSchemaEntry(
		'projectContacts.associateExistingContacts',
	),
	'projectContacts.deleteMultipleContacts': zohoprojectsSchemaEntry(
		'projectContacts.deleteMultipleContacts',
	),
	'projectContacts.disassociateContact': zohoprojectsSchemaEntry(
		'projectContacts.disassociateContact',
	),
	'projectContacts.getCustomerContactsByProject': zohoprojectsSchemaEntry(
		'projectContacts.getCustomerContactsByProject',
	),
	'projectCustomView.getCustomViewList': zohoprojectsSchemaEntry(
		'projectCustomView.getCustomViewList',
	),
	'projectCustomView.projectsCustomViewDetailsAssociatedFields':
		zohoprojectsSchemaEntry(
			'projectCustomView.projectsCustomViewDetailsAssociatedFields',
		),
	'projectCustomView.updateProjectsDefaultView': zohoprojectsSchemaEntry(
		'projectCustomView.updateProjectsDefaultView',
	),
	'projectCustomView.updateProjectsFavoriteView': zohoprojectsSchemaEntry(
		'projectCustomView.updateProjectsFavoriteView',
	),
	'projectCustomers.addCustomersByProject': zohoprojectsSchemaEntry(
		'projectCustomers.addCustomersByProject',
	),
	'projectCustomers.associateCustomersToProject': zohoprojectsSchemaEntry(
		'projectCustomers.associateCustomersToProject',
	),
	'projectCustomers.delete': zohoprojectsSchemaEntry('projectCustomers.delete'),
	'projectCustomers.deleteV3': zohoprojectsSchemaEntry(
		'projectCustomers.deleteV3',
	),
	'projectCustomers.getCrmAccountsOfAProject': zohoprojectsSchemaEntry(
		'projectCustomers.getCrmAccountsOfAProject',
	),
	'projectCustomers.getCrmContactsOfAProject': zohoprojectsSchemaEntry(
		'projectCustomers.getCrmContactsOfAProject',
	),
	'projectCustomers.getCrmDealsAssociatedWithAProject': zohoprojectsSchemaEntry(
		'projectCustomers.getCrmDealsAssociatedWithAProject',
	),
	'projectCustomers.getProjectCustomersAll': zohoprojectsSchemaEntry(
		'projectCustomers.getProjectCustomersAll',
	),
	'projectCustomers.getProjectUsersByCustomer': zohoprojectsSchemaEntry(
		'projectCustomers.getProjectUsersByCustomer',
	),
	'projectCustomers.updatePrimaryCustomer': zohoprojectsSchemaEntry(
		'projectCustomers.updatePrimaryCustomer',
	),
	'projectExport.delete': zohoprojectsSchemaEntry('projectExport.delete'),
	'projectExport.exportOrScheduleProjectExport': zohoprojectsSchemaEntry(
		'projectExport.exportOrScheduleProjectExport',
	),
	'projectExport.getProjectExportForm': zohoprojectsSchemaEntry(
		'projectExport.getProjectExportForm',
	),
	'projectExport.getProjectExportsDetails': zohoprojectsSchemaEntry(
		'projectExport.getProjectExportsDetails',
	),
	'projectExport.update': zohoprojectsSchemaEntry('projectExport.update'),
	'projectGroup.createProjectGroup': zohoprojectsSchemaEntry(
		'projectGroup.createProjectGroup',
	),
	'projectGroup.delete': zohoprojectsSchemaEntry('projectGroup.delete'),
	'projectGroup.getUsersProjectGroups': zohoprojectsSchemaEntry(
		'projectGroup.getUsersProjectGroups',
	),
	'projectGroup.list': zohoprojectsSchemaEntry('projectGroup.list'),
	'projectGroup.update': zohoprojectsSchemaEntry('projectGroup.update'),
	'projectTags.associateTagsToEntity': zohoprojectsSchemaEntry(
		'projectTags.associateTagsToEntity',
	),
	'projectTags.disassociateTagsFromEntity': zohoprojectsSchemaEntry(
		'projectTags.disassociateTagsFromEntity',
	),
	'projectTags.getProjectTags': zohoprojectsSchemaEntry(
		'projectTags.getProjectTags',
	),
	'projectTeams.addTeamInAProject': zohoprojectsSchemaEntry(
		'projectTeams.addTeamInAProject',
	),
	'projectTeams.delete': zohoprojectsSchemaEntry('projectTeams.delete'),
	'projectTeams.getProjectsTeams': zohoprojectsSchemaEntry(
		'projectTeams.getProjectsTeams',
	),
	'projectUsers.addClientUserToProject': zohoprojectsSchemaEntry(
		'projectUsers.addClientUserToProject',
	),
	'projectUsers.addUserToProject': zohoprojectsSchemaEntry(
		'projectUsers.addUserToProject',
	),
	'projectUsers.delete': zohoprojectsSchemaEntry('projectUsers.delete'),
	'projectUsers.get': zohoprojectsSchemaEntry('projectUsers.get'),
	'projectUsers.list': zohoprojectsSchemaEntry('projectUsers.list'),
	'projectUsers.updateUserDetailsInProject': zohoprojectsSchemaEntry(
		'projectUsers.updateUserDetailsInProject',
	),
	'projects.create': zohoprojectsSchemaEntry('projects.create'),
	'projects.delete': zohoprojectsSchemaEntry('projects.delete'),
	'projects.get': zohoprojectsSchemaEntry('projects.get'),
	'projects.getProjectAssociatedModules': zohoprojectsSchemaEntry(
		'projects.getProjectAssociatedModules',
	),
	'projects.list': zohoprojectsSchemaEntry('projects.list'),
	'projects.restoreAProject': zohoprojectsSchemaEntry(
		'projects.restoreAProject',
	),
	'projects.trashAProject': zohoprojectsSchemaEntry('projects.trashAProject'),
	'projects.update': zohoprojectsSchemaEntry('projects.update'),
	'recordAttachments.getAttachments': zohoprojectsSchemaEntry(
		'recordAttachments.getAttachments',
	),
	'recordAttachments.getAttachmentsCount': zohoprojectsSchemaEntry(
		'recordAttachments.getAttachmentsCount',
	),
	'recordAudit.exportRecordStatusTimeline': zohoprojectsSchemaEntry(
		'recordAudit.exportRecordStatusTimeline',
	),
	'recordAudit.get': zohoprojectsSchemaEntry('recordAudit.get'),
	'recordAudit.getRecordEditCount': zohoprojectsSchemaEntry(
		'recordAudit.getRecordEditCount',
	),
	'recordAudit.list': zohoprojectsSchemaEntry('recordAudit.list'),
	'recordAudit.recordStatusTimeline': zohoprojectsSchemaEntry(
		'recordAudit.recordStatusTimeline',
	),
	'recordComments.addAComment': zohoprojectsSchemaEntry(
		'recordComments.addAComment',
	),
	'recordComments.delete': zohoprojectsSchemaEntry('recordComments.delete'),
	'recordComments.get': zohoprojectsSchemaEntry('recordComments.get'),
	'recordComments.getCommentsCount': zohoprojectsSchemaEntry(
		'recordComments.getCommentsCount',
	),
	'recordComments.list': zohoprojectsSchemaEntry('recordComments.list'),
	'recordComments.update': zohoprojectsSchemaEntry('recordComments.update'),
	'recordCustomView.get': zohoprojectsSchemaEntry('recordCustomView.get'),
	'recordExport.createPortalExport': zohoprojectsSchemaEntry(
		'recordExport.createPortalExport',
	),
	'recordExport.delete': zohoprojectsSchemaEntry('recordExport.delete'),
	'recordExport.get': zohoprojectsSchemaEntry('recordExport.get'),
	'recordExport.getPortalExports': zohoprojectsSchemaEntry(
		'recordExport.getPortalExports',
	),
	'recordExport.update': zohoprojectsSchemaEntry('recordExport.update'),
	'recordExport.updatePortalExportStatus': zohoprojectsSchemaEntry(
		'recordExport.updatePortalExportStatus',
	),
	'recordFollowers.addAFollower': zohoprojectsSchemaEntry(
		'recordFollowers.addAFollower',
	),
	'recordFollowers.addOrRemoveFollowers': zohoprojectsSchemaEntry(
		'recordFollowers.addOrRemoveFollowers',
	),
	'recordFollowers.checkFollower': zohoprojectsSchemaEntry(
		'recordFollowers.checkFollower',
	),
	'recordFollowers.getFollowers': zohoprojectsSchemaEntry(
		'recordFollowers.getFollowers',
	),
	'recordFollowers.removeAFollower': zohoprojectsSchemaEntry(
		'recordFollowers.removeAFollower',
	),
	'recordImport.delete': zohoprojectsSchemaEntry('recordImport.delete'),
	'recordImport.get': zohoprojectsSchemaEntry('recordImport.get'),
	'recordImport.getImportErrorDetails': zohoprojectsSchemaEntry(
		'recordImport.getImportErrorDetails',
	),
	'recordImport.getImportFileDetails': zohoprojectsSchemaEntry(
		'recordImport.getImportFileDetails',
	),
	'recordImport.getMyImportDetails': zohoprojectsSchemaEntry(
		'recordImport.getMyImportDetails',
	),
	'recordImport.initiateImport': zohoprojectsSchemaEntry(
		'recordImport.initiateImport',
	),
	'recordImport.update': zohoprojectsSchemaEntry('recordImport.update'),
	'resourceSkills.getResourceSkills': zohoprojectsSchemaEntry(
		'resourceSkills.getResourceSkills',
	),
	'resourceSkills.manageResourceSkills': zohoprojectsSchemaEntry(
		'resourceSkills.manageResourceSkills',
	),
	'roles.create': zohoprojectsSchemaEntry('roles.create'),
	'roles.delete': zohoprojectsSchemaEntry('roles.delete'),
	'roles.get': zohoprojectsSchemaEntry('roles.get'),
	'roles.list': zohoprojectsSchemaEntry('roles.list'),
	'roles.setDefaultRole': zohoprojectsSchemaEntry('roles.setDefaultRole'),
	'roles.update': zohoprojectsSchemaEntry('roles.update'),
	'search.list': zohoprojectsSchemaEntry('search.list'),
	'search.listV3': zohoprojectsSchemaEntry('search.listV3'),
	'settings.getTimeLogSettings': zohoprojectsSchemaEntry(
		'settings.getTimeLogSettings',
	),
	'settings.getTimeLogSettingsMetaData': zohoprojectsSchemaEntry(
		'settings.getTimeLogSettingsMetaData',
	),
	'settings.updateTimeLogSettings': zohoprojectsSchemaEntry(
		'settings.updateTimeLogSettings',
	),
	'setup.getTheDateAndTimeSettingsOfThePortal': zohoprojectsSchemaEntry(
		'setup.getTheDateAndTimeSettingsOfThePortal',
	),
	'setup.updateDateAndTimeSettings': zohoprojectsSchemaEntry(
		'setup.updateDateAndTimeSettings',
	),
	'skillHistory.getSkillHistory': zohoprojectsSchemaEntry(
		'skillHistory.getSkillHistory',
	),
	'skillResources.associateOrDissociateSkillResources': zohoprojectsSchemaEntry(
		'skillResources.associateOrDissociateSkillResources',
	),
	'skillResources.bulkUpdateResourceSkillLevels': zohoprojectsSchemaEntry(
		'skillResources.bulkUpdateResourceSkillLevels',
	),
	'skillResources.getSkillResources': zohoprojectsSchemaEntry(
		'skillResources.getSkillResources',
	),
	'skillResources.updateResourceSkillLevel': zohoprojectsSchemaEntry(
		'skillResources.updateResourceSkillLevel',
	),
	'skillSettings.updateSkillSetting': zohoprojectsSchemaEntry(
		'skillSettings.updateSkillSetting',
	),
	'skillUsers.associateOrDissociateSkillUsers': zohoprojectsSchemaEntry(
		'skillUsers.associateOrDissociateSkillUsers',
	),
	'skillUsers.bulkUpdateUserSkillLevels': zohoprojectsSchemaEntry(
		'skillUsers.bulkUpdateUserSkillLevels',
	),
	'skillUsers.getSkillUsers': zohoprojectsSchemaEntry(
		'skillUsers.getSkillUsers',
	),
	'skillUsers.updateUserSkillLevel': zohoprojectsSchemaEntry(
		'skillUsers.updateUserSkillLevel',
	),
	'skills.create': zohoprojectsSchemaEntry('skills.create'),
	'skills.delete': zohoprojectsSchemaEntry('skills.delete'),
	'skills.get': zohoprojectsSchemaEntry('skills.get'),
	'skills.list': zohoprojectsSchemaEntry('skills.list'),
	'skills.update': zohoprojectsSchemaEntry('skills.update'),
	'statusTimeline.exportStatusTimeline': zohoprojectsSchemaEntry(
		'statusTimeline.exportStatusTimeline',
	),
	'statusTimeline.fetchTasksStatusHistoryPortal': zohoprojectsSchemaEntry(
		'statusTimeline.fetchTasksStatusHistoryPortal',
	),
	'statusTimeline.fetchTasksStatusHistoryProject': zohoprojectsSchemaEntry(
		'statusTimeline.fetchTasksStatusHistoryProject',
	),
	'statusTimeline.list': zohoprojectsSchemaEntry('statusTimeline.list'),
	'tags.create': zohoprojectsSchemaEntry('tags.create'),
	'tags.delete': zohoprojectsSchemaEntry('tags.delete'),
	'tags.getTagsProjects': zohoprojectsSchemaEntry('tags.getTagsProjects'),
	'tags.list': zohoprojectsSchemaEntry('tags.list'),
	'tags.update': zohoprojectsSchemaEntry('tags.update'),
	'taskAttachment.associateAttachments': zohoprojectsSchemaEntry(
		'taskAttachment.associateAttachments',
	),
	'taskAttachment.list': zohoprojectsSchemaEntry('taskAttachment.list'),
	'taskComments.addComment': zohoprojectsSchemaEntry('taskComments.addComment'),
	'taskComments.delete': zohoprojectsSchemaEntry('taskComments.delete'),
	'taskComments.getComments': zohoprojectsSchemaEntry(
		'taskComments.getComments',
	),
	'taskComments.update': zohoprojectsSchemaEntry('taskComments.update'),
	'taskCustomView.delete': zohoprojectsSchemaEntry('taskCustomView.delete'),
	'taskCustomView.get': zohoprojectsSchemaEntry('taskCustomView.get'),
	'taskCustomView.getTaskCustomViewsInProject': zohoprojectsSchemaEntry(
		'taskCustomView.getTaskCustomViewsInProject',
	),
	'taskCustomView.getV3': zohoprojectsSchemaEntry('taskCustomView.getV3'),
	'taskCustomView.markViewAsFavouritePortal': zohoprojectsSchemaEntry(
		'taskCustomView.markViewAsFavouritePortal',
	),
	'taskCustomView.markViewAsFavouriteProject': zohoprojectsSchemaEntry(
		'taskCustomView.markViewAsFavouriteProject',
	),
	'taskCustomView.setViewAsDefaultPortal': zohoprojectsSchemaEntry(
		'taskCustomView.setViewAsDefaultPortal',
	),
	'taskCustomView.setViewAsDefaultProject': zohoprojectsSchemaEntry(
		'taskCustomView.setViewAsDefaultProject',
	),
	'taskCustomView.unMarkViewAsFavouritePortal': zohoprojectsSchemaEntry(
		'taskCustomView.unMarkViewAsFavouritePortal',
	),
	'taskCustomView.unmarkViewAsFavouriteProject': zohoprojectsSchemaEntry(
		'taskCustomView.unmarkViewAsFavouriteProject',
	),
	'taskDependency.addTaskDependency': zohoprojectsSchemaEntry(
		'taskDependency.addTaskDependency',
	),
	'taskDependency.deleteDependency': zohoprojectsSchemaEntry(
		'taskDependency.deleteDependency',
	),
	'taskDependency.updateDependency': zohoprojectsSchemaEntry(
		'taskDependency.updateDependency',
	),
	'taskFollowers.addTaskFollowers': zohoprojectsSchemaEntry(
		'taskFollowers.addTaskFollowers',
	),
	'taskFollowers.addUpdateTaskFollowers': zohoprojectsSchemaEntry(
		'taskFollowers.addUpdateTaskFollowers',
	),
	'taskFollowers.getTaskFollowers': zohoprojectsSchemaEntry(
		'taskFollowers.getTaskFollowers',
	),
	'taskFollowers.selfFollowATask': zohoprojectsSchemaEntry(
		'taskFollowers.selfFollowATask',
	),
	'taskFollowers.unfollowATask': zohoprojectsSchemaEntry(
		'taskFollowers.unfollowATask',
	),
	'taskListComments.addComment': zohoprojectsSchemaEntry(
		'taskListComments.addComment',
	),
	'taskListComments.delete': zohoprojectsSchemaEntry('taskListComments.delete'),
	'taskListComments.get': zohoprojectsSchemaEntry('taskListComments.get'),
	'taskListComments.getComments': zohoprojectsSchemaEntry(
		'taskListComments.getComments',
	),
	'taskListComments.update': zohoprojectsSchemaEntry('taskListComments.update'),
	'taskListFollowers.followTaskList': zohoprojectsSchemaEntry(
		'taskListFollowers.followTaskList',
	),
	'taskListFollowers.getTaskListFollowers': zohoprojectsSchemaEntry(
		'taskListFollowers.getTaskListFollowers',
	),
	'taskListFollowers.unfollowTaskList': zohoprojectsSchemaEntry(
		'taskListFollowers.unfollowTaskList',
	),
	'taskListTemplates.getTaskListsFromATemplate': zohoprojectsSchemaEntry(
		'taskListTemplates.getTaskListsFromATemplate',
	),
	'taskListTemplates.getTasksFromTaskListTemplate': zohoprojectsSchemaEntry(
		'taskListTemplates.getTasksFromTaskListTemplate',
	),
	'taskListTemplates.makeTaskListATemplate': zohoprojectsSchemaEntry(
		'taskListTemplates.makeTaskListATemplate',
	),
	'taskLists.cloneTaskList': zohoprojectsSchemaEntry('taskLists.cloneTaskList'),
	'taskLists.closeTaskList': zohoprojectsSchemaEntry('taskLists.closeTaskList'),
	'taskLists.createDefaultTasklist': zohoprojectsSchemaEntry(
		'taskLists.createDefaultTasklist',
	),
	'taskLists.createTaskList': zohoprojectsSchemaEntry(
		'taskLists.createTaskList',
	),
	'taskLists.delete': zohoprojectsSchemaEntry('taskLists.delete'),
	'taskLists.get': zohoprojectsSchemaEntry('taskLists.get'),
	'taskLists.getTaskListsByPortal': zohoprojectsSchemaEntry(
		'taskLists.getTaskListsByPortal',
	),
	'taskLists.list': zohoprojectsSchemaEntry('taskLists.list'),
	'taskLists.update': zohoprojectsSchemaEntry('taskLists.update'),
	'tasks.associateBugs': zohoprojectsSchemaEntry('tasks.associateBugs'),
	'tasks.bulkUpdateTasks': zohoprojectsSchemaEntry('tasks.bulkUpdateTasks'),
	'tasks.cloneATask': zohoprojectsSchemaEntry('tasks.cloneATask'),
	'tasks.convertToSubtask': zohoprojectsSchemaEntry('tasks.convertToSubtask'),
	'tasks.convertToTask': zohoprojectsSchemaEntry('tasks.convertToTask'),
	'tasks.create': zohoprojectsSchemaEntry('tasks.create'),
	'tasks.createMultipleTasks': zohoprojectsSchemaEntry(
		'tasks.createMultipleTasks',
	),
	'tasks.delete': zohoprojectsSchemaEntry('tasks.delete'),
	'tasks.get': zohoprojectsSchemaEntry('tasks.get'),
	'tasks.getTasksAttachments': zohoprojectsSchemaEntry(
		'tasks.getTasksAttachments',
	),
	'tasks.list': zohoprojectsSchemaEntry('tasks.list'),
	'tasks.listV3': zohoprojectsSchemaEntry('tasks.listV3'),
	'tasks.makeAsTasklist': zohoprojectsSchemaEntry('tasks.makeAsTasklist'),
	'tasks.moveTask': zohoprojectsSchemaEntry('tasks.moveTask'),
	'tasks.reorderTasks': zohoprojectsSchemaEntry('tasks.reorderTasks'),
	'tasks.taskCountByProject': zohoprojectsSchemaEntry(
		'tasks.taskCountByProject',
	),
	'tasks.update': zohoprojectsSchemaEntry('tasks.update'),
	'tasks.uploadPdfLogo': zohoprojectsSchemaEntry('tasks.uploadPdfLogo'),
	'teamFolder.associateTeamFoldersToTheProject': zohoprojectsSchemaEntry(
		'teamFolder.associateTeamFoldersToTheProject',
	),
	'teamFolder.createProjectTeamFolder': zohoprojectsSchemaEntry(
		'teamFolder.createProjectTeamFolder',
	),
	'teamFolder.delete': zohoprojectsSchemaEntry('teamFolder.delete'),
	'teamFolder.disassociateTeamFolder': zohoprojectsSchemaEntry(
		'teamFolder.disassociateTeamFolder',
	),
	'teamFolder.get': zohoprojectsSchemaEntry('teamFolder.get'),
	'teamFolder.update': zohoprojectsSchemaEntry('teamFolder.update'),
	'teams.create': zohoprojectsSchemaEntry('teams.create'),
	'teams.delete': zohoprojectsSchemaEntry('teams.delete'),
	'teams.getTeamUsers': zohoprojectsSchemaEntry('teams.getTeamUsers'),
	'teams.getTeamsProjects': zohoprojectsSchemaEntry('teams.getTeamsProjects'),
	'teams.list': zohoprojectsSchemaEntry('teams.list'),
	'teams.update': zohoprojectsSchemaEntry('teams.update'),
	'timeLogOperations.addTimeLog': zohoprojectsSchemaEntry(
		'timeLogOperations.addTimeLog',
	),
	'timeLogOperations.delete': zohoprojectsSchemaEntry(
		'timeLogOperations.delete',
	),
	'timeLogOperations.get': zohoprojectsSchemaEntry('timeLogOperations.get'),
	'timeLogOperations.update': zohoprojectsSchemaEntry(
		'timeLogOperations.update',
	),
	'timeLogs.get': zohoprojectsSchemaEntry('timeLogs.get'),
	'timers.delete': zohoprojectsSchemaEntry('timers.delete'),
	'timers.editTimerNotesByLogId': zohoprojectsSchemaEntry(
		'timers.editTimerNotesByLogId',
	),
	'timers.list': zohoprojectsSchemaEntry('timers.list'),
	'timers.pauseARunningTimerInTheZohoProjectsPortal': zohoprojectsSchemaEntry(
		'timers.pauseARunningTimerInTheZohoProjectsPortal',
	),
	'timers.pushGenericTimersNotification': zohoprojectsSchemaEntry(
		'timers.pushGenericTimersNotification',
	),
	'timers.resumeAPausedTimerInTheZohoProjectsPortal': zohoprojectsSchemaEntry(
		'timers.resumeAPausedTimerInTheZohoProjectsPortal',
	),
	'timers.retrieveRunningTimersZohoProjectsPortal': zohoprojectsSchemaEntry(
		'timers.retrieveRunningTimersZohoProjectsPortal',
	),
	'timers.startANewTimerForAModule': zohoprojectsSchemaEntry(
		'timers.startANewTimerForAModule',
	),
	'timers.stopARunningTimerInTheZohoProjectsPortal': zohoprojectsSchemaEntry(
		'timers.stopARunningTimerInTheZohoProjectsPortal',
	),
	'timesheetReports.getTimeLogClientReport': zohoprojectsSchemaEntry(
		'timesheetReports.getTimeLogClientReport',
	),
	'timesheetReports.getTimeLogProjectReport': zohoprojectsSchemaEntry(
		'timesheetReports.getTimeLogProjectReport',
	),
	'timesheetReports.getTimeLogReportCount': zohoprojectsSchemaEntry(
		'timesheetReports.getTimeLogReportCount',
	),
	'timesheetReports.getTimeLogReportForPortal': zohoprojectsSchemaEntry(
		'timesheetReports.getTimeLogReportForPortal',
	),
	'timesheetReports.getTimeLogReportForProject': zohoprojectsSchemaEntry(
		'timesheetReports.getTimeLogReportForProject',
	),
	'trash.deleteRecords': zohoprojectsSchemaEntry('trash.deleteRecords'),
	'trash.emptyRecyleBin': zohoprojectsSchemaEntry('trash.emptyRecyleBin'),
	'trash.getTrashedRecords': zohoprojectsSchemaEntry('trash.getTrashedRecords'),
	'trash.moveRecordsToTrash': zohoprojectsSchemaEntry(
		'trash.moveRecordsToTrash',
	),
	'trash.restoreRecordsFromTrash': zohoprojectsSchemaEntry(
		'trash.restoreRecordsFromTrash',
	),
	'userExports.get': zohoprojectsSchemaEntry('userExports.get'),
	'userExports.getPortalUserExportHistory': zohoprojectsSchemaEntry(
		'userExports.getPortalUserExportHistory',
	),
	'userExports.getProjectUserExportHistory': zohoprojectsSchemaEntry(
		'userExports.getProjectUserExportHistory',
	),
	'userExports.getV3': zohoprojectsSchemaEntry('userExports.getV3'),
	'userExports.initiatePortalUserExport': zohoprojectsSchemaEntry(
		'userExports.initiatePortalUserExport',
	),
	'userExports.initiateProjectUserExport': zohoprojectsSchemaEntry(
		'userExports.initiateProjectUserExport',
	),
	'userHierarchy.getSubordinatesOfTheUser': zohoprojectsSchemaEntry(
		'userHierarchy.getSubordinatesOfTheUser',
	),
	'userPermissions.editPermissionsForAUserInProject': zohoprojectsSchemaEntry(
		'userPermissions.editPermissionsForAUserInProject',
	),
	'userPermissions.getFieldPermissionsForAUserInProject':
		zohoprojectsSchemaEntry(
			'userPermissions.getFieldPermissionsForAUserInProject',
		),
	'userPermissions.getFieldPermissionsForUsersInProject':
		zohoprojectsSchemaEntry(
			'userPermissions.getFieldPermissionsForUsersInProject',
		),
	'userPermissions.getPermissionsForUserInProject': zohoprojectsSchemaEntry(
		'userPermissions.getPermissionsForUserInProject',
	),
	'userPermissions.getPermissionsForUsersInProject': zohoprojectsSchemaEntry(
		'userPermissions.getPermissionsForUsersInProject',
	),
	'userSkills.getUserSkills': zohoprojectsSchemaEntry(
		'userSkills.getUserSkills',
	),
	'userSkills.manageUserSkills': zohoprojectsSchemaEntry(
		'userSkills.manageUserSkills',
	),
	'users.activateAUser': zohoprojectsSchemaEntry('users.activateAUser'),
	'users.activateClientUser': zohoprojectsSchemaEntry(
		'users.activateClientUser',
	),
	'users.addClientUserToPortal': zohoprojectsSchemaEntry(
		'users.addClientUserToPortal',
	),
	'users.create': zohoprojectsSchemaEntry('users.create'),
	'users.deactivateClientUser': zohoprojectsSchemaEntry(
		'users.deactivateClientUser',
	),
	'users.deactivateUser': zohoprojectsSchemaEntry('users.deactivateUser'),
	'users.delete': zohoprojectsSchemaEntry('users.delete'),
	'users.get': zohoprojectsSchemaEntry('users.get'),
	'users.getUserAuditLog': zohoprojectsSchemaEntry('users.getUserAuditLog'),
	'users.getUserTeamsById': zohoprojectsSchemaEntry('users.getUserTeamsById'),
	'users.getUsersLicenseDetails': zohoprojectsSchemaEntry(
		'users.getUsersLicenseDetails',
	),
	'users.list': zohoprojectsSchemaEntry('users.list'),
	'users.listV3': zohoprojectsSchemaEntry('users.listV3'),
	'users.update': zohoprojectsSchemaEntry('users.update'),
	'users.updateUsersV31': zohoprojectsSchemaEntry('users.updateUsersV31'),
	'usersInvitationTemplates.createInvitationTemplate': zohoprojectsSchemaEntry(
		'usersInvitationTemplates.createInvitationTemplate',
	),
	'usersInvitationTemplates.delete': zohoprojectsSchemaEntry(
		'usersInvitationTemplates.delete',
	),
	'usersInvitationTemplates.get': zohoprojectsSchemaEntry(
		'usersInvitationTemplates.get',
	),
	'usersInvitationTemplates.list': zohoprojectsSchemaEntry(
		'usersInvitationTemplates.list',
	),
	'usersInvitationTemplates.removeDefaultInvitationTemplate':
		zohoprojectsSchemaEntry(
			'usersInvitationTemplates.removeDefaultInvitationTemplate',
		),
	'usersInvitationTemplates.setDefaultInvitationTemplate':
		zohoprojectsSchemaEntry(
			'usersInvitationTemplates.setDefaultInvitationTemplate',
		),
	'usersInvitationTemplates.update': zohoprojectsSchemaEntry(
		'usersInvitationTemplates.update',
	),
	'workload.createOrUpdateCustomWorkloadReport': zohoprojectsSchemaEntry(
		'workload.createOrUpdateCustomWorkloadReport',
	),
	'workload.getAllocatedWorkDetails': zohoprojectsSchemaEntry(
		'workload.getAllocatedWorkDetails',
	),
	'workload.getAllocatedWorkDetailsOfMultipleUsers': zohoprojectsSchemaEntry(
		'workload.getAllocatedWorkDetailsOfMultipleUsers',
	),
	'workload.getRecordsInAGroup': zohoprojectsSchemaEntry(
		'workload.getRecordsInAGroup',
	),
	'workload.getRecordsInMultipleGroups': zohoprojectsSchemaEntry(
		'workload.getRecordsInMultipleGroups',
	),
	'workload.getWorkloadReportGroups': zohoprojectsSchemaEntry(
		'workload.getWorkloadReportGroups',
	),
	'workload.getWorkloadReportMetaDetails': zohoprojectsSchemaEntry(
		'workload.getWorkloadReportMetaDetails',
	),
	'workload.getWorkloadTaskEntityDetails': zohoprojectsSchemaEntry(
		'workload.getWorkloadTaskEntityDetails',
	),
	'workload.list': zohoprojectsSchemaEntry('workload.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zohoprojectsEndpointsNested>;

export const zohoprojectsEndpointMeta = {
	'approvers.getDefaultApprover': {
		riskLevel: 'read',
		description: 'Retrieve the default approver of the user in a project.',
	},
	'approvers.updateDefaultApprover': {
		riskLevel: 'write',
		description:
			'Modify the default time log approver of the user in a project.',
	},
	'attachments.addAttachmentsToComments': {
		riskLevel: 'write',
		description: 'Upload files within a comment.',
	},
	'attachments.associateAttachment': {
		riskLevel: 'write',
		description:
			"Associate an uploaded file with a specific module's entity in Zoho Projects.",
	},
	'attachments.associateAttachments': {
		riskLevel: 'write',
		description: 'Associate attachments for all entities.',
	},
	'attachments.associateMultipleAttachments': {
		riskLevel: 'write',
		description: 'Associate Multiple attachments for all entities.',
	},
	'attachments.attachFiles': {
		riskLevel: 'write',
		description:
			'Upload one or more files and associate them with a record (entity) in the Zoho Projects portal.',
	},
	'attachments.disassociateAttachments': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate for all entities.',
	},
	'attachments.disassociateMultipleAttachments': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate Multiple attachments for all entities.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description: 'Get attachments details by attachment id.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'Get attachments details by Entity id.',
	},
	'attachments.uploadBase64Files': {
		riskLevel: 'write',
		description:
			'Upload files to Zoho WorkDrive from Zoho Projects using Base64 encoded content.',
	},
	'attachments.uploadGlobalAttachments': {
		riskLevel: 'write',
		description: 'Upload one or more files to the Zoho Projects portal.',
	},
	'baseline.create': {
		riskLevel: 'write',
		description:
			'Create a baseline based on the current schedules in a project.',
	},
	'baseline.getBaselines': {
		riskLevel: 'read',
		description: 'Retrieve all baselines from a project.',
	},
	'baseline.getTaskDetailsFromBaseline': {
		riskLevel: 'read',
		description: 'Retrieve task details captured under a specific baseline.',
	},
	'blueprints.executeBlueprintTransition': {
		riskLevel: 'destructive',
		description: 'Execute transition in a blueprint.',
	},
	'blueprints.getNextTransitions': {
		riskLevel: 'read',
		description: 'Retrieve actions that are set to execute after transition.',
	},
	'blueprints.getTransitionDuringData': {
		riskLevel: 'read',
		description:
			'Retrieve data of the action that is set to execute during the transition.',
	},
	'blueprints.list': {
		riskLevel: 'read',
		description:
			'Retrieve details of all blueprints from the Zoho Projects portal.',
	},
	'budget.addCurrency': {
		riskLevel: 'write',
		description: 'Add a new currency to the organisation.',
	},
	'budget.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a currency configured for the Zoho Projects portal.',
	},
	'budget.getCurrencySetting': {
		riskLevel: 'read',
		description:
			'Retrieve the currency settings configured for the Zoho Projects portal.',
	},
	'budget.list': {
		riskLevel: 'read',
		description:
			'Retrieve the budget settings configured for the Zoho Projects portal.',
	},
	'budget.update': {
		riskLevel: 'write',
		description:
			'Update an existing currency configured for the Zoho Projects portal.',
	},
	'budget.updateBudgetSetting': {
		riskLevel: 'write',
		description:
			'Update the budget settings configured for the Zoho Projects portal.',
	},
	'bugAssociation.associateBugs2': {
		riskLevel: 'write',
		description: 'Associate bugs to a task.',
	},
	'bugAssociation.disassociateBug': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate bug from a task.',
	},
	'bugAssociation.getAssociatedBugs': {
		riskLevel: 'read',
		description: 'Get Associated Bugs from a task.',
	},
	'bulkRead.createBulkReadJob': {
		riskLevel: 'write',
		description:
			'Create a bulk read job to export records of a module from the Zoho Projects portal.',
	},
	'bulkRead.getBulkReadFields': {
		riskLevel: 'read',
		description:
			'Retrieve the field metadata for the specified modules from the Zoho Projects portal.',
	},
	'bulkTimeLogs.addBulkTimeLog': {
		riskLevel: 'write',
		description: 'Add multiple time log entries to a specific portal.',
	},
	'bulkTimeLogs.bulkDeleteTimeLogsV31': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove multiple time log entries from a specific portal.',
	},
	'bulkTimeLogs.bulkUpdateTimeLogsV31': {
		riskLevel: 'write',
		description:
			'Update multiple time log entries in the Zoho Projects portal.',
	},
	'bulkTimeLogs.list': {
		riskLevel: 'read',
		description: 'Retrieve all time logs from a project.',
	},
	'bulkTimeLogs.listV3': {
		riskLevel: 'read',
		description: 'Retrieve all time logs from the Zoho Projects portal.',
	},
	'businessHours.associateOrDisassociateUser': {
		riskLevel: 'write',
		description: 'Associate/disassociate user from the business hours.',
	},
	'businessHours.create': {
		riskLevel: 'write',
		description: 'Create a business calendar in the Zoho Projects portal.',
	},
	'businessHours.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a business calendar from the Zoho Projects portal.',
	},
	'businessHours.get': {
		riskLevel: 'read',
		description: 'Retrieve details of the business hours using its ID.',
	},
	'businessHours.getIanaTimeZones': {
		riskLevel: 'read',
		description:
			'Retrieve the list of IANA timezones from the Zoho Projects portal.',
	},
	'businessHours.getUsersFromBusinessHours': {
		riskLevel: 'read',
		description:
			'Retrieve the list of users associated to the business hours from the Zoho Projects portal.',
	},
	'businessHours.list': {
		riskLevel: 'read',
		description:
			'Retrieve the list of business hours from the Zoho Projects portal.',
	},
	'businessHours.setDefaultBusinessHours': {
		riskLevel: 'write',
		description: 'Set default business hours in the Zoho Projects portal.',
	},
	'businessHours.updateBusinessHours': {
		riskLevel: 'write',
		description:
			'Modify the work hours by archiving the business hours and creating a new one in the Zoho Projects portal.',
	},
	'clientsAndCustomers.addCustomersByPortal': {
		riskLevel: 'write',
		description: 'Add customers to the Zoho Projects portal.',
	},
	'clientsAndCustomers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the client company from the Zoho Projects portal.',
	},
	'clientsAndCustomers.deleteV3': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a client user from the Zoho Projects portal.',
	},
	'clientsAndCustomers.getCustomersAll': {
		riskLevel: 'read',
		description: 'Retrieve customer details from the Zoho Projects portal.',
	},
	'clientsAndCustomers.getCustomersByClientUser': {
		riskLevel: 'read',
		description:
			'Retrieve customers and client users from the Zoho Projects portal.',
	},
	'clientsAndCustomers.list': {
		riskLevel: 'read',
		description:
			'Retrieve all projects associated with a customer from the Zoho Projects portal.',
	},
	'clientsAndCustomers.update': {
		riskLevel: 'write',
		description: 'Modify customer details in the Zoho Projects portal.',
	},
	'clientsAndCustomers.updateCustomerProjects': {
		riskLevel: 'write',
		description:
			'Modify the projects associated with customer in the Zoho Projects portal.',
	},
	'contacts.convertContactToClientUser': {
		riskLevel: 'write',
		description:
			'Convert contact to a client user in the Zoho Projects portal.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create new contacts in the Zoho Projects portal.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a contact from the Zoho Projects portal.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a contact from the Zoho Projects portal.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Retrieve all contacts from the Zoho Projects portal.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update a contact in the Zoho Projects portal.',
	},
	'customDomain.deleteCustomDomain': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove the custom domain configuration from the Zoho Projects portal.',
	},
	'customDomain.getCustomDomainValidate': {
		riskLevel: 'read',
		description: 'Validate custom domain configuration.',
	},
	'customDomain.list': {
		riskLevel: 'read',
		description: 'Retrieve custom domain details for the portal.',
	},
	'customDomain.postCustomDomain': {
		riskLevel: 'write',
		description: 'Add a custom domain for the portal.',
	},
	'customDomain.putCustomDomainStatus': {
		riskLevel: 'write',
		description: 'Update the custom domain status.',
	},
	'customFunctions.executeACustomFunction': {
		riskLevel: 'destructive',
		description: 'Execute a custom function in the Zoho Projects portal.',
	},
	'customModuleRecords.createARecord': {
		riskLevel: 'write',
		description: 'Create a record in a custom module.',
	},
	'customModuleRecords.createMultipleRecords': {
		riskLevel: 'write',
		description: 'Create multiple records in a custom module.',
	},
	'customModuleRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a record permanently from the recycle bin.',
	},
	'customModuleRecords.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific record.',
	},
	'customModuleRecords.getEntitiesList': {
		riskLevel: 'read',
		description: 'Retrieve the list of records from a module.',
	},
	'customModuleRecords.getRecordCount': {
		riskLevel: 'read',
		description: 'Retrieve the count of records from a module.',
	},
	'customModuleRecords.restoreARecord': {
		riskLevel: 'write',
		description: 'Restore the trashed record from recycle bin.',
	},
	'customModuleRecords.trashARecord': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Move a record to recycle bin within Zoho Projects portal.',
	},
	'customModuleRecords.update': {
		riskLevel: 'write',
		description: 'Modify details of an existing record.',
	},
	'customModuleRecords.updateMultipleRecords': {
		riskLevel: 'write',
		description:
			'Modify details of multiple existing records in a custom module.',
	},
	'customViews.markViewAsFavouritePortal': {
		riskLevel: 'write',
		description: 'Mark a time log custom view as favourite across portal.',
	},
	'customViews.markViewAsFavouriteProject': {
		riskLevel: 'write',
		description: 'Mark a time log custom view as favourite in a project.',
	},
	'customViews.setViewAsDefaultPortal': {
		riskLevel: 'write',
		description:
			'Set a time log custom view as the default view across the portal.',
	},
	'customViews.setViewAsDefaultProject': {
		riskLevel: 'write',
		description: 'Set a time log custom view as the default view in a project.',
	},
	'customViews.unMarkViewAsFavouritePortal': {
		riskLevel: 'write',
		description: 'Unmark a time log custom view as favourite across portal.',
	},
	'customViews.unmarkViewAsFavouriteProject': {
		riskLevel: 'write',
		description: 'Unmark a time log custom view as favourite in a project.',
	},
	'dataBackup.getPortalExportHistory': {
		riskLevel: 'read',
		description: 'Retrieve the history of portal data backups.',
	},
	'dataBackup.portalExportStatus': {
		riskLevel: 'read',
		description: 'Retrieve the status of a portal data backup.',
	},
	'dataBackup.schedulePortalExport': {
		riskLevel: 'write',
		description: 'Schedule a data backup for the portal.',
	},
	'documents.getATeamFolderAssociatedToAProject': {
		riskLevel: 'read',
		description:
			'Retrieve the team folders that are associated with a project.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'Retrieve the team folders and folders of a project.',
	},
	'eventComments.addNewEventComment': {
		riskLevel: 'write',
		description: 'Add a comment to a specific event in a project.',
	},
	'eventComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a comment associated with an event in a project within the Zoho Projects portal.',
	},
	'eventComments.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific event comment using its comment ID.',
	},
	'eventComments.getEventComments': {
		riskLevel: 'read',
		description: 'Retrieve all comments on a specific event in a project.',
	},
	'eventComments.update': {
		riskLevel: 'write',
		description:
			'Update an existing comment associated with an event in a project within the Zoho Projects portal.',
	},
	'events.create': {
		riskLevel: 'write',
		description: 'Add a new event to a specific project.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific event from a project.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific event in a project.',
	},
	'events.getEventParticipants': {
		riskLevel: 'read',
		description: 'Retrieve all participants of a specific event in a portal.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'Retrieve all events associated with a specific project.',
	},
	'events.update': {
		riskLevel: 'write',
		description: 'Update details of an event in the Zoho Projects portal.',
	},
	'extensions.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific extension by its ID.',
	},
	'extensions.installExtension': {
		riskLevel: 'write',
		description: 'Install an extension in the Zoho Projects portal.',
	},
	'extensions.uninstallExtension': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Uninstall an extension from the Zoho Projects portal.',
	},
	'extensions.update': {
		riskLevel: 'write',
		description:
			'Update the details of an extension widget such as name, visibility, modules, projects, profiles, and users.',
	},
	'extensions.updateExtensionVersion': {
		riskLevel: 'write',
		description: 'Update the extension to the latest available version.',
	},
	'feedStatus.postProjectStatus': {
		riskLevel: 'write',
		description: 'Create a new status in a project.',
	},
	'feedStatus.projectStatus': {
		riskLevel: 'read',
		description: 'Retrieve the status from a project.',
	},
	'folder.associateFoldersToTheProject': {
		riskLevel: 'write',
		description: 'Associate folders with a project.',
	},
	'folder.createProjectFolders': {
		riskLevel: 'write',
		description: 'Create a folder in a project.',
	},
	'folder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a folder from a project.',
	},
	'folder.disassociateFolders': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate a folder from a project.',
	},
	'folder.get': {
		riskLevel: 'read',
		description: 'Retrieve the settings of a folder in a project.',
	},
	'folder.list': {
		riskLevel: 'read',
		description: 'Retrieve the folder details of a portal.',
	},
	'folder.update': {
		riskLevel: 'write',
		description: 'Modify the settings of a folder in a project.',
	},
	'forumAssociation.associateForumsToTask': {
		riskLevel: 'write',
		description: 'Link one or more forums to a task.',
	},
	'forumAssociation.disassociateForumsFromATask': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate multiple forums from a task.',
	},
	'forumAssociation.getForums': {
		riskLevel: 'read',
		description: 'Retrieve multiple forums from a task.',
	},
	'forumCategories.addNewCategory': {
		riskLevel: 'write',
		description: 'Add a new category for forums in a specific project.',
	},
	'forumCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a forum category from a specific project.',
	},
	'forumCategories.getCategories': {
		riskLevel: 'read',
		description: 'Retrieve all forum categories in a specific project.',
	},
	'forumCategories.update': {
		riskLevel: 'write',
		description: 'Update a forum category in a specific project.',
	},
	'forumComments.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to a specific forum in a project.',
	},
	'forumComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment from a specific forum in a project.',
	},
	'forumComments.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific comment from a forum in a project.',
	},
	'forumComments.getComments': {
		riskLevel: 'read',
		description: 'Retrieve all comments from a specific forum in a project.',
	},
	'forumComments.getV3': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific forum comment using its comment ID.',
	},
	'forumComments.markBestAnswer': {
		riskLevel: 'write',
		description: 'Mark a specific comment as the best answer in a forum.',
	},
	'forumComments.unmarkBestAnswer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove the best answer designation from a specific comment in a forum.',
	},
	'forumComments.update': {
		riskLevel: 'write',
		description: 'Update a comment in a specific forum in a project.',
	},
	'forumFollowers.followForum': {
		riskLevel: 'write',
		description:
			'Follow a specific forum in a project to receive notifications.',
	},
	'forumFollowers.getFollowersOfAForum': {
		riskLevel: 'read',
		description: 'Retrieve all followers of a specific forum in a project.',
	},
	'forumFollowers.unfollowForum': {
		riskLevel: 'write',
		description:
			'Unfollow a specific forum in a project to stop receiving notifications.',
	},
	'forums.create': {
		riskLevel: 'write',
		description: 'Add a new forum to a specific project.',
	},
	'forums.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a forum from a specific project.',
	},
	'forums.getTasksOfAForum': {
		riskLevel: 'read',
		description:
			'Retrieve all tasks associated with a specific forum in a project.',
	},
	'forums.list': {
		riskLevel: 'read',
		description: 'Retrieve all forums in a specific project.',
	},
	'forums.update': {
		riskLevel: 'write',
		description: 'Update a forum in a specific project.',
	},
	'forums.viewForumDetails': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific forum in a project.',
	},
	'holidays.createAHolidayList': {
		riskLevel: 'write',
		description: 'Create a holiday list in the Zoho Projects portal.',
	},
	'holidays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a holiday list from the Zoho Projects portal.',
	},
	'holidays.get': {
		riskLevel: 'read',
		description: 'Retrieve holiday list details using its ID.',
	},
	'holidays.getAssociatedBusinessHours': {
		riskLevel: 'read',
		description: 'Retrieve business hours associated with the holiday list.',
	},
	'holidays.getHolidayLists': {
		riskLevel: 'read',
		description: 'Retrieve holiday lists from the Zoho Projects portal.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description:
			'Retrieve holidays for the specified year from the Zoho Projects portal.',
	},
	'holidays.update': {
		riskLevel: 'write',
		description:
			'Modify the details of an holiday list in the Zoho Projects portal.',
	},
	'issueAttachment.associateAttachments': {
		riskLevel: 'write',
		description: 'Associate attachments with an issue.',
	},
	'issueAttachment.dissociateAttachment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Dissociate an attachment from an issue.',
	},
	'issueAttachment.getAttachments': {
		riskLevel: 'read',
		description: 'Retrieve all attachments of an issue.',
	},
	'issueComments.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to an issue.',
	},
	'issueComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a comment from an issue.',
	},
	'issueComments.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific comment on an issue.',
	},
	'issueComments.getCommentAttachment': {
		riskLevel: 'read',
		description: 'Retrieve attachments of a comment.',
	},
	'issueComments.getComments': {
		riskLevel: 'read',
		description: 'Retrieve all comments of an issue.',
	},
	'issueComments.update': {
		riskLevel: 'write',
		description: 'Update a comment on an issue.',
	},
	'issueCustomViews.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a custom view along with its fields.',
	},
	'issueCustomViews.getCustomViews': {
		riskLevel: 'read',
		description: 'Retrieve custom views of a project.',
	},
	'issueCustomViews.list': {
		riskLevel: 'read',
		description: 'Retrieve custom views of the portal.',
	},
	'issueFollowers.addIssueFollowers': {
		riskLevel: 'write',
		description:
			'Receive updates or notifications about the issue in a project.',
	},
	'issueFollowers.followanIssue': {
		riskLevel: 'write',
		description: 'Add or update followers to an issue in a project.',
	},
	'issueFollowers.getFollowersOfAnIssue': {
		riskLevel: 'read',
		description: 'Retrieve the followers of an issue in a project.',
	},
	'issueFollowers.getFollowersofanIssueV31': {
		riskLevel: 'read',
		description: 'Retrieve followers of an issue in a project.',
	},
	'issueFollowers.removeFollowers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove followers from an issue in a project.',
	},
	'issueFollowers.unfollowanIssue': {
		riskLevel: 'write',
		description: 'Remove followers from an issue in a project.',
	},
	'issueLinkTypes.createorUpdateLinkType': {
		riskLevel: 'write',
		description: 'Create or update a link type in a project.',
	},
	'issueLinkTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a link type in a project.',
	},
	'issueLinkTypes.getLinkTypes': {
		riskLevel: 'read',
		description: 'Get all link types for a project.',
	},
	'issueLinking.bulkLinkIssues': {
		riskLevel: 'write',
		description: 'Link multiple issues at once in a project.',
	},
	'issueLinking.changeLinkType': {
		riskLevel: 'write',
		description: 'Modify the link type between two linked issues.',
	},
	'issueLinking.createIssueLinkV31': {
		riskLevel: 'write',
		description: 'Link multiple issues at once in a project.',
	},
	'issueLinking.deleteIssueLinksV31': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink multiple issues at once in a project.',
	},
	'issueLinking.getLinkedIssues': {
		riskLevel: 'read',
		description: 'Retrieve all linked issues of an issue.',
	},
	'issueLinking.getLinkedIssuesV31': {
		riskLevel: 'read',
		description: 'Retrieve all the linked issues to a specific issue.',
	},
	'issueLinking.linkIssues': {
		riskLevel: 'write',
		description: 'Establish a link between multiple issues.',
	},
	'issueLinking.unlinkIssues': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the link between issues in a project.',
	},
	'issueLinking.update': {
		riskLevel: 'write',
		description: 'Change the link type between two issues.',
	},
	'issueResolution.addResolution': {
		riskLevel: 'write',
		description: 'Add the resolution to an issue.',
	},
	'issueResolution.addResolutionV31': {
		riskLevel: 'write',
		description: 'Add resolution of an issue.',
	},
	'issueResolution.deleteResolution': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the resolution of an issue.',
	},
	'issueResolution.deleteResolutionV31': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the resolution of an issue.',
	},
	'issueResolution.getResolution': {
		riskLevel: 'read',
		description: 'Retrieve the resolution of an issue.',
	},
	'issueResolution.getResolutionV31': {
		riskLevel: 'read',
		description: 'Get resolution of an issue.',
	},
	'issueResolution.updateResolution': {
		riskLevel: 'write',
		description: 'Modify the resolution of an issue.',
	},
	'issueResolution.updateResolutionV31': {
		riskLevel: 'write',
		description: 'Update resolution of an issue.',
	},
	'issueTaskMapping.associateTasksForAnIssue': {
		riskLevel: 'write',
		description: 'Associate tasks with a specific issue.',
	},
	'issueTaskMapping.bulkAssociateTasks': {
		riskLevel: 'write',
		description: 'Associate multiple tasks with multiple issues in a project.',
	},
	'issueTaskMapping.dissociateTask': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove task association from an issue.',
	},
	'issueTaskMapping.getAssociatedIssuesforaTask': {
		riskLevel: 'read',
		description: 'Retrieve issues associated to a specific task.',
	},
	'issueTaskMapping.getAssociatedTasks': {
		riskLevel: 'read',
		description: 'Retrieve the tasks associated with an issue.',
	},
	'issueTaskMapping.getAssociatedTasksOfIssues': {
		riskLevel: 'read',
		description: 'Retrieve the tasks associated with issues.',
	},
	'issueTaskMapping.getAssociatedTasksforanIssue': {
		riskLevel: 'read',
		description: 'Retrieve tasks associated to a specific issue.',
	},
	'issueTaskMapping.linkTaskstoIssues': {
		riskLevel: 'write',
		description: 'Link multiple tasks to multiple issues in a project.',
	},
	'issueTaskMapping.unlinkTasksfromIssues': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink multiple tasks from multiple issues in a project.',
	},
	'issues.cloneAnIssue': {
		riskLevel: 'write',
		description: 'Clone an issue in a project.',
	},
	'issues.create': {
		riskLevel: 'write',
		description: 'Create an issue in a project.',
	},
	'issues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an issue from a project.',
	},
	'issues.get': {
		riskLevel: 'read',
		description: 'Retrieve details of an issue in a project.',
	},
	'issues.getIssueActivities': {
		riskLevel: 'read',
		description: 'Retrieve activities performed on issues in a project.',
	},
	'issues.getIssueDescription': {
		riskLevel: 'read',
		description: 'Retrieve the description of the issue in a project.',
	},
	'issues.getStatusTimelineV31': {
		riskLevel: 'read',
		description: 'Retrieve the status transitions history of an issue.',
	},
	'issues.getStatusTransition': {
		riskLevel: 'read',
		description: 'Retrieve the status transitions history of an issue.',
	},
	'issues.list': {
		riskLevel: 'read',
		description: 'Retrieve all issues from a project.',
	},
	'issues.listV3': {
		riskLevel: 'read',
		description: 'Retrieve all issues from the portal.',
	},
	'issues.moveAnIssue': {
		riskLevel: 'write',
		description: 'Move an issue to another project.',
	},
	'issues.update': {
		riskLevel: 'write',
		description: 'Modify an issue in a project.',
	},
	'leaves.addLeaves': {
		riskLevel: 'write',
		description: 'Create a leave in the Zoho Projects portal.',
	},
	'leaves.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a leave from the Zoho Projects portal.',
	},
	'leaves.get': {
		riskLevel: 'read',
		description:
			'Retrieve specific leave details from the Zoho Projects portal.',
	},
	'leaves.list': {
		riskLevel: 'read',
		description: 'Retrieve all the leaves from the Zoho Projects portal.',
	},
	'leaves.update': {
		riskLevel: 'write',
		description: 'Update the leave details in the Zoho Projects portal.',
	},
	'marketplace.deleteProperty': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the entity or app property from the extension.',
	},
	'marketplace.getExtensionConfiguration': {
		riskLevel: 'read',
		description: 'Retrieve the configuration of the extension.',
	},
	'marketplace.getProperty': {
		riskLevel: 'read',
		description: 'Retrieve all entity or app properties from an extension.',
	},
	'marketplace.storeProperty': {
		riskLevel: 'write',
		description: 'Store all the entity or app properties of the extension.',
	},
	'marketplace.updateProperty': {
		riskLevel: 'write',
		description: 'Modify the entity or app property in an extension.',
	},
	'meta.getBlockingwaitingTasks': {
		riskLevel: 'read',
		description:
			'Retrieve details of a blocking waiting tasks for a given task.',
	},
	'moduleFields.createOrUpdateField': {
		riskLevel: 'write',
		description:
			'Create a new field or update an existing field in a module layout.',
	},
	'moduleFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a field from the custom module.',
	},
	'moduleFields.getAssociatedLayouts': {
		riskLevel: 'read',
		description: 'Retrieve the associated layouts of a field.',
	},
	'moduleFields.getAssociatedProjects': {
		riskLevel: 'read',
		description: 'Retrieve the associated projects of a field.',
	},
	'moduleFields.getFieldInfoForACustomModule': {
		riskLevel: 'read',
		description:
			'Retrieve the list of fields available in a module along with their metadata such as API name, display name, and field type.',
	},
	'moduleIntegration.getIntegrationDetails': {
		riskLevel: 'read',
		description:
			'Retrieve the integration details of a module from the Zoho Projects portal.',
	},
	'moduleIntegrationField.getModulesFields': {
		riskLevel: 'read',
		description: 'Retrieve fields from an external service module.',
	},
	'moduleIntegrationField.getServices': {
		riskLevel: 'read',
		description: 'Retrieve external services available for integration fields.',
	},
	'moduleIntegrationField.getServicesModules': {
		riskLevel: 'read',
		description: 'Retrieve modules available within an external service.',
	},
	'moduleLayouts.createALayout': {
		riskLevel: 'write',
		description: 'Create a new layout in a module.',
	},
	'moduleLayouts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a layout from the module.',
	},
	'moduleLayouts.disassociateAFieldFromALayout': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific field from a layout.',
	},
	'moduleLayouts.get': {
		riskLevel: 'read',
		description:
			'Retrieve the complete details of a layout including sections and associated fields.',
	},
	'moduleLayouts.getAssociatedEntitiesOfLayout': {
		riskLevel: 'read',
		description: 'Retrieve the entities associated with a layout.',
	},
	'moduleLayouts.getDefaultLayout': {
		riskLevel: 'read',
		description: 'Retrieve the default layout configured for a module.',
	},
	'moduleLayouts.getLayoutList': {
		riskLevel: 'read',
		description: 'Retrieve the list of layouts available in a module.',
	},
	'moduleLayouts.update': {
		riskLevel: 'write',
		description: 'Modify the details of an existing layout.',
	},
	'moduleMeta.getModuleFields': {
		riskLevel: 'read',
		description:
			'Retrieve the list of fields available in a module along with their metadata such as API name, display name, and field type.',
	},
	'moduleOptions.createBulkOptions': {
		riskLevel: 'write',
		description: 'Create bulk options for a field in a custom module.',
	},
	'moduleOptions.deleteOrDisassociateBulkOptions': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove or disassociate bulk options for a field.',
	},
	'moduleOptions.getOptionsListForAField': {
		riskLevel: 'read',
		description: 'Retrieve available options for a field.',
	},
	'moduleOptions.updateBulkOptions': {
		riskLevel: 'write',
		description: 'Update existing options for a field.',
	},
	'moduleSections.createOrUpdateSection': {
		riskLevel: 'write',
		description: 'Add or update a section in the layout.',
	},
	'moduleSections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a section from a layout.',
	},
	'modules.create': {
		riskLevel: 'write',
		description: 'Create a new custom module in the Zoho Projects portal.',
	},
	'modules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a module from the trash permanently.',
	},
	'modules.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific module using its ID or API name.',
	},
	'modules.getConfiguration': {
		riskLevel: 'read',
		description:
			'Retrieve field configuration details for a module, including supported field types and field limits.',
	},
	'modules.getGlobalStatuses': {
		riskLevel: 'read',
		description:
			'Retrieve the list of global statuses configured for a module along with their metadata such as status ID, name, color, type, and sequence order.',
	},
	'modules.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of modules available in the portal along with their configuration details.',
	},
	'modules.moveAModuleToTrash': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Move a module to Trash.',
	},
	'modules.recoverAModule': {
		riskLevel: 'write',
		description: 'Restore a module from the trash.',
	},
	'modules.update': {
		riskLevel: 'write',
		description: 'Modify the configuration of an existing module.',
	},
	'modules.updateV3': {
		riskLevel: 'write',
		description: 'Activate or deactivate a module.',
	},
	'myPermissions.getCurrentUserFieldPermissionDetails': {
		riskLevel: 'read',
		description: 'Retrieve field permissions of the current user.',
	},
	'myPermissions.getCurrentUserFieldPermissions': {
		riskLevel: 'read',
		description: 'Retrieve field permission details of the current user.',
	},
	'myPermissions.getCurrentUserFieldPermissionsInProject': {
		riskLevel: 'read',
		description:
			'Retrieve field permission details of the current user in a project.',
	},
	'myPermissions.getCurrentUserPermissionsInProject': {
		riskLevel: 'read',
		description: 'Retrieve project permission details of the current user.',
	},
	'payments.getLicenseDetails': {
		riskLevel: 'read',
		description: 'Retrieve the license details for the current portal.',
	},
	'permissions.grantAccessForAProfile': {
		riskLevel: 'write',
		description: 'Grant module permission for a profile.',
	},
	'permissions.grantFieldAccessForAProfile': {
		riskLevel: 'write',
		description: 'Grant module field permission for a profile.',
	},
	'permissions.list': {
		riskLevel: 'read',
		description: 'Get permissions on a module for many Profile.',
	},
	'permissions.listV3': {
		riskLevel: 'read',
		description: 'Retrieve field permission details of a profile.',
	},
	'permissions.listV3Getfieldpermissionforprofiles': {
		riskLevel: 'read',
		description: 'Retrieve field permission details of multiple profiles.',
	},
	'permissions.listV3Getpermissionforaprofile': {
		riskLevel: 'read',
		description: 'Retrieve module permission details of a profile.',
	},
	'permissions.listV3Getpermissionforprofiles': {
		riskLevel: 'read',
		description: 'Retrieve module permission details of multiple profiles.',
	},
	'permissions.revokeAccessForAProfile': {
		riskLevel: 'write',
		description: 'Remove module permissions for a profile.',
	},
	'permissions.revokeFieldAccessForAProfile': {
		riskLevel: 'write',
		description: 'Remove module field permission for a profile.',
	},
	'phaseComments.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to a phase.',
	},
	'phaseComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a comment on a phase.',
	},
	'phaseComments.getComments': {
		riskLevel: 'read',
		description: 'Get all the comments on a phase.',
	},
	'phaseComments.update': {
		riskLevel: 'write',
		description: 'Update a comment on a phase.',
	},
	'phaseFollowers.addFollowers': {
		riskLevel: 'write',
		description: 'Add followers to update about the phase.',
	},
	'phaseFollowers.getFollowers': {
		riskLevel: 'read',
		description: 'Retrieve followers of a phase.',
	},
	'phaseFollowers.removeFollowers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove followers from a phase.',
	},
	'phases.clonePhase': {
		riskLevel: 'write',
		description: 'Clone a phase within a project.',
	},
	'phases.create': {
		riskLevel: 'write',
		description: 'Create a phase in a project.',
	},
	'phases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Trash a phase from a project.',
	},
	'phases.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a phase.',
	},
	'phases.getPhaseActivities': {
		riskLevel: 'read',
		description: 'Get activities performed on a phase.',
	},
	'phases.getStatusTransition': {
		riskLevel: 'read',
		description: 'Retrieve the status transition history of a phase.',
	},
	'phases.list': {
		riskLevel: 'read',
		description: 'Retrieve phases from a project.',
	},
	'phases.listV31': {
		riskLevel: 'read',
		description: 'Retrieve all phases from the portal.',
	},
	'phases.movePhase': {
		riskLevel: 'write',
		description: 'Move a phase to another project.',
	},
	'phases.update': {
		riskLevel: 'write',
		description: 'Update a phase in a project.',
	},
	'pins.createTimeLogPin': {
		riskLevel: 'write',
		description: 'Pin a time log in the Zoho Projects Portal.',
	},
	'pins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a pinned time log from the Zoho Projects portal.',
	},
	'pins.getPinnedTimeLogsPortal': {
		riskLevel: 'read',
		description:
			'Retrieve all pinned entries from the time logs weekly form for a specific portal.',
	},
	'pins.list': {
		riskLevel: 'read',
		description:
			'Retrieve all pinned entries from the time logs weekly form for a specific project.',
	},
	'pins.update': {
		riskLevel: 'write',
		description:
			'Update an existing pinned entry in the time logs for a portal.',
	},
	'portals.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific detail of the Zoho Projects portal.',
	},
	'portals.list': {
		riskLevel: 'read',
		description:
			'Retrieve all portals accessible to the current user, along with their details.',
	},
	'profiles.create': {
		riskLevel: 'write',
		description: 'Create a new profile in a specific portal.',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific profile from a portal.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific profile in a portal.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description: 'Retrieve all profiles in a specific portal.',
	},
	'profiles.setDefaultProfile': {
		riskLevel: 'write',
		description: 'Set a specific profile as the default profile in a portal.',
	},
	'profiles.update': {
		riskLevel: 'write',
		description: 'Modify the details of a specific profile in a portal.',
	},
	'projectComments.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to a project.',
	},
	'projectComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Comment in a Project.',
	},
	'projectComments.get': {
		riskLevel: 'read',
		description: 'Fetch Single Comment Detail.',
	},
	'projectComments.getComments': {
		riskLevel: 'read',
		description: 'Retrieve comments from a project.',
	},
	'projectComments.update': {
		riskLevel: 'write',
		description: 'Modify an existing comment.',
	},
	'projectContacts.associateExistingContacts': {
		riskLevel: 'write',
		description: 'Associate existing contacts with a project.',
	},
	'projectContacts.deleteMultipleContacts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove contacts from a project.',
	},
	'projectContacts.disassociateContact': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate a contact from a project.',
	},
	'projectContacts.getCustomerContactsByProject': {
		riskLevel: 'read',
		description: 'Retrieve all customer contacts associated with a project.',
	},
	'projectCustomView.getCustomViewList': {
		riskLevel: 'read',
		description: 'Retrieve the custom views available for a specific project.',
	},
	'projectCustomView.projectsCustomViewDetailsAssociatedFields': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a project custom view, along with its associated fields.',
	},
	'projectCustomView.updateProjectsDefaultView': {
		riskLevel: 'write',
		description: 'Mark a custom view as the default view for a project.',
	},
	'projectCustomView.updateProjectsFavoriteView': {
		riskLevel: 'write',
		description: 'Mark a custom view as a favorite view for a project.',
	},
	'projectCustomers.addCustomersByProject': {
		riskLevel: 'write',
		description:
			'Create new customer within a project in the Zoho Projects portal.',
	},
	'projectCustomers.associateCustomersToProject': {
		riskLevel: 'write',
		description: 'Associate customers to a project.',
	},
	'projectCustomers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a client user from the project.',
	},
	'projectCustomers.deleteV3': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a customer from the project.',
	},
	'projectCustomers.getCrmAccountsOfAProject': {
		riskLevel: 'read',
		description: 'Retrieve CRM accounts associated with a project.',
	},
	'projectCustomers.getCrmContactsOfAProject': {
		riskLevel: 'read',
		description: 'Retrieve CRM contacts associated with a project.',
	},
	'projectCustomers.getCrmDealsAssociatedWithAProject': {
		riskLevel: 'read',
		description:
			'Retrieve CRM deals associated with a project in the Zoho Projects portal.',
	},
	'projectCustomers.getProjectCustomersAll': {
		riskLevel: 'read',
		description: 'Retrieve details of customers associated with a project.',
	},
	'projectCustomers.getProjectUsersByCustomer': {
		riskLevel: 'read',
		description:
			'Retrieve customers and client users associated with a project.',
	},
	'projectCustomers.updatePrimaryCustomer': {
		riskLevel: 'write',
		description: 'Modify the primary customer for a project.',
	},
	'projectExport.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a project export from the Zoho Projects portal.',
	},
	'projectExport.exportOrScheduleProjectExport': {
		riskLevel: 'write',
		description: 'Create a project export in the Zoho Projects portal.',
	},
	'projectExport.getProjectExportForm': {
		riskLevel: 'read',
		description:
			'Retrieve the Project export form from the Zoho Projects portal.',
	},
	'projectExport.getProjectExportsDetails': {
		riskLevel: 'read',
		description:
			'Retrieve the details of project exports from the Zoho Projects portal.',
	},
	'projectExport.update': {
		riskLevel: 'write',
		description:
			'Modify the details of an existing project export in the Zoho Projects portal.',
	},
	'projectGroup.createProjectGroup': {
		riskLevel: 'write',
		description: 'Add a new project group in the Zoho Projects portal.',
	},
	'projectGroup.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a project group from the Zoho Projects portal.',
	},
	'projectGroup.getUsersProjectGroups': {
		riskLevel: 'read',
		description: 'Retrieve project groups associated with a user.',
	},
	'projectGroup.list': {
		riskLevel: 'read',
		description: 'Retrieve all project groups from the Zoho Projects portal.',
	},
	'projectGroup.update': {
		riskLevel: 'write',
		description: 'Update details of a project group.',
	},
	'projectTags.associateTagsToEntity': {
		riskLevel: 'write',
		description: 'Associate tags with a module in a project.',
	},
	'projectTags.disassociateTagsFromEntity': {
		riskLevel: 'write',
		description: 'Remove associated tags from a module in a project.',
	},
	'projectTags.getProjectTags': {
		riskLevel: 'read',
		description: 'Retrieve tags from a project.',
	},
	'projectTeams.addTeamInAProject': {
		riskLevel: 'write',
		description: 'Add an existing team to a specific project.',
	},
	'projectTeams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific team from a project.',
	},
	'projectTeams.getProjectsTeams': {
		riskLevel: 'read',
		description: 'Retrieve all teams associated with a specific project.',
	},
	'projectUsers.addClientUserToProject': {
		riskLevel: 'write',
		description: 'Add a client user to a specific project.',
	},
	'projectUsers.addUserToProject': {
		riskLevel: 'write',
		description: 'Add a user to a specific project.',
	},
	'projectUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific user from a project.',
	},
	'projectUsers.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a project user from the Zoho Projects portal.',
	},
	'projectUsers.list': {
		riskLevel: 'read',
		description: 'Retrieve all users from a project.',
	},
	'projectUsers.updateUserDetailsInProject': {
		riskLevel: 'write',
		description: 'Modify the details of a specific user in a project.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new project in the Zoho Projects portal.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a project from the trash permanently.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a project.',
	},
	'projects.getProjectAssociatedModules': {
		riskLevel: 'read',
		description: 'Get Project Associated Modules Details.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all projects from the Zoho Projects portal.',
	},
	'projects.restoreAProject': {
		riskLevel: 'write',
		description: 'Restore a project from the trash.',
	},
	'projects.trashAProject': {
		riskLevel: 'write',
		description: 'Move a project to the trash.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Modify details of an existing project.',
	},
	'recordAttachments.getAttachments': {
		riskLevel: 'read',
		description: 'Retrieve all attachments of a record.',
	},
	'recordAttachments.getAttachmentsCount': {
		riskLevel: 'read',
		description: 'Retrieve the count of attachments from a record.',
	},
	'recordAudit.exportRecordStatusTimeline': {
		riskLevel: 'write',
		description: 'Exports status timeline of a record.',
	},
	'recordAudit.get': {
		riskLevel: 'read',
		description: 'Retrieve edits made to a record using a specific audit ID.',
	},
	'recordAudit.getRecordEditCount': {
		riskLevel: 'read',
		description:
			'Retrieve the total number of edits made to a record within a module.',
	},
	'recordAudit.list': {
		riskLevel: 'read',
		description: 'Retrieve all changes made to a record.',
	},
	'recordAudit.recordStatusTimeline': {
		riskLevel: 'read',
		description: 'Retrieve the status timeline of a record.',
	},
	'recordComments.addAComment': {
		riskLevel: 'write',
		description: 'Add a comment to a record.',
	},
	'recordComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a comment from a record.',
	},
	'recordComments.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific comment from a record.',
	},
	'recordComments.getCommentsCount': {
		riskLevel: 'read',
		description: 'Retrieve the total number of comments for a record.',
	},
	'recordComments.list': {
		riskLevel: 'read',
		description: 'Retrieve all comments for a record.',
	},
	'recordComments.update': {
		riskLevel: 'write',
		description: 'Modify details of an existing comment in a record.',
	},
	'recordCustomView.get': {
		riskLevel: 'read',
		description: 'Get detail of the custom view.',
	},
	'recordExport.createPortalExport': {
		riskLevel: 'write',
		description: 'Create a Custom Module export in the Zoho Projects portal.',
	},
	'recordExport.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a portal-level Custom Module export.',
	},
	'recordExport.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific portal-level Custom Module export, including its file format, selected fields, filter criteria, schedule and notified users.',
	},
	'recordExport.getPortalExports': {
		riskLevel: 'read',
		description:
			'Retrieve scheduled and completed exports for a portal-level Custom Module.',
	},
	'recordExport.update': {
		riskLevel: 'write',
		description: 'Modify a portal-level Custom Module export.',
	},
	'recordExport.updatePortalExportStatus': {
		riskLevel: 'write',
		description:
			'Toggle a portal-level Custom Module scheduled export on or off.',
	},
	'recordFollowers.addAFollower': {
		riskLevel: 'write',
		description: 'Add a follower to the record.',
	},
	'recordFollowers.addOrRemoveFollowers': {
		riskLevel: 'write',
		description: 'Add or remove multiple followers for a record.',
	},
	'recordFollowers.checkFollower': {
		riskLevel: 'read',
		description: 'Verify whether the user is a follower.',
	},
	'recordFollowers.getFollowers': {
		riskLevel: 'read',
		description: 'Retrieve the list of followers from the record.',
	},
	'recordFollowers.removeAFollower': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a follower from the record.',
	},
	'recordImport.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an import entry from the table.',
	},
	'recordImport.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of an import operation.',
	},
	'recordImport.getImportErrorDetails': {
		riskLevel: 'read',
		description: 'Retrieve the error details of the import operation.',
	},
	'recordImport.getImportFileDetails': {
		riskLevel: 'read',
		description:
			'Retrieve the details of the uploaded files for mapping in import operation.',
	},
	'recordImport.getMyImportDetails': {
		riskLevel: 'read',
		description: 'Retrieve the list of import operations.',
	},
	'recordImport.initiateImport': {
		riskLevel: 'write',
		description:
			'Initiate an import operation for a module by uploading a file.',
	},
	'recordImport.update': {
		riskLevel: 'write',
		description: 'Modify the details of an import operation.',
	},
	'resourceSkills.getResourceSkills': {
		riskLevel: 'read',
		description:
			'Retrieve all skills associated with a specific resource along with their proficiency levels.',
	},
	'resourceSkills.manageResourceSkills': {
		riskLevel: 'write',
		description:
			'Associate or disassociate skills for a specific resource in a single request.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create a new role in the Zoho Projects portal.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a role from a Zoho Projects portal.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a role from the Zoho Projects portal.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Retrieves all roles from the Zoho Projects portal.',
	},
	'roles.setDefaultRole': {
		riskLevel: 'write',
		description: 'Set the default role in the Zoho Projects portal.',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Modify the existing role in the Zoho Projects portal.',
	},
	'search.list': {
		riskLevel: 'read',
		description: 'Retrieve search results from the Zoho Projects portal.',
	},
	'search.listV3': {
		riskLevel: 'read',
		description: 'Retrieve search results from a project.',
	},
	'settings.getTimeLogSettings': {
		riskLevel: 'read',
		description: 'Retrieve the time log settings for a specific portal.',
	},
	'settings.getTimeLogSettingsMetaData': {
		riskLevel: 'read',
		description:
			'Retrieve the metadata for time log settings in a specific portal.',
	},
	'settings.updateTimeLogSettings': {
		riskLevel: 'write',
		description: 'Modify the time log settings of a project.',
	},
	'setup.getTheDateAndTimeSettingsOfThePortal': {
		riskLevel: 'read',
		description: 'Get the date and time settings of the portal.',
	},
	'setup.updateDateAndTimeSettings': {
		riskLevel: 'write',
		description: 'Update date and time settings for the portal.',
	},
	'skillHistory.getSkillHistory': {
		riskLevel: 'read',
		description:
			'Retrieve the audit history for a specific skill, including user associations, level updates, and field edits.',
	},
	'skillResources.associateOrDissociateSkillResources': {
		riskLevel: 'write',
		description:
			'Add or remove resources from a specific skill in a single request.',
	},
	'skillResources.bulkUpdateResourceSkillLevels': {
		riskLevel: 'write',
		description:
			'Update the proficiency level of multiple resources for a skill in a single request.',
	},
	'skillResources.getSkillResources': {
		riskLevel: 'read',
		description:
			'Retrieve all resources associated with a specific skill along with their proficiency levels.',
	},
	'skillResources.updateResourceSkillLevel': {
		riskLevel: 'write',
		description:
			'Update the proficiency level of a specific resource for a skill.',
	},
	'skillSettings.updateSkillSetting': {
		riskLevel: 'write',
		description: 'Enable or disable the Skill feature for the portal.',
	},
	'skillUsers.associateOrDissociateSkillUsers': {
		riskLevel: 'write',
		description:
			'Add or remove portal users from a specific skill in a single request.',
	},
	'skillUsers.bulkUpdateUserSkillLevels': {
		riskLevel: 'write',
		description:
			'Update the proficiency level of multiple portal users for a skill in a single request.',
	},
	'skillUsers.getSkillUsers': {
		riskLevel: 'read',
		description:
			'Retrieve all portal users associated with a specific skill along with their proficiency levels.',
	},
	'skillUsers.updateUserSkillLevel': {
		riskLevel: 'write',
		description:
			'Update the proficiency level of a specific portal user for a skill.',
	},
	'skills.create': {
		riskLevel: 'write',
		description:
			'Create a new skill in the portal that can be associated with users and resources.',
	},
	'skills.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a skill from the portal.',
	},
	'skills.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific skill, including its associated users and resources.',
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			'Retrieve all skills in a portal along with their associated users, resources, and proficiency levels.',
	},
	'skills.update': {
		riskLevel: 'write',
		description: 'Update the name or description of an existing skill.',
	},
	'statusTimeline.exportStatusTimeline': {
		riskLevel: 'write',
		description: 'Export the status timeline of tasks from a portal.',
	},
	'statusTimeline.fetchTasksStatusHistoryPortal': {
		riskLevel: 'read',
		description: 'Retrieve the status history of all tasks across a portal.',
	},
	'statusTimeline.fetchTasksStatusHistoryProject': {
		riskLevel: 'read',
		description: 'Retrieve the status history of all tasks in a project.',
	},
	'statusTimeline.list': {
		riskLevel: 'read',
		description: 'Retrieve the status change timeline for a task.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create new tags in the Zoho Projects portal.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a tag from the Zoho Projects portal.',
	},
	'tags.getTagsProjects': {
		riskLevel: 'read',
		description: 'Get associated projects for tags.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Retrieve all tags from the Zoho Projects portal.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update a tag in the Zoho Projects portal.',
	},
	'taskAttachment.associateAttachments': {
		riskLevel: 'write',
		description: 'Associate attachments to a task.',
	},
	'taskAttachment.list': {
		riskLevel: 'read',
		description: 'Get all attachments of a Task.',
	},
	'taskComments.addComment': {
		riskLevel: 'write',
		description: 'Add a new comment to a task.',
	},
	'taskComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a comment from a task.',
	},
	'taskComments.getComments': {
		riskLevel: 'read',
		description: 'Retrieve all comments from a task.',
	},
	'taskComments.update': {
		riskLevel: 'write',
		description: 'Modify a comment in a task.',
	},
	'taskCustomView.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a task custom view from the Zoho Projects portal.',
	},
	'taskCustomView.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a custom task view.',
	},
	'taskCustomView.getTaskCustomViewsInProject': {
		riskLevel: 'read',
		description: 'Retrieve all task custom views available in a project.',
	},
	'taskCustomView.getV3': {
		riskLevel: 'read',
		description: 'Get portal Custom View Details.',
	},
	'taskCustomView.markViewAsFavouritePortal': {
		riskLevel: 'write',
		description: 'Set a custom view as a favourite at the portal level.',
	},
	'taskCustomView.markViewAsFavouriteProject': {
		riskLevel: 'write',
		description: 'Set a custom view as a favourite for a project.',
	},
	'taskCustomView.setViewAsDefaultPortal': {
		riskLevel: 'write',
		description: 'Set a custom view as the default view at the portal level.',
	},
	'taskCustomView.setViewAsDefaultProject': {
		riskLevel: 'write',
		description: 'Set a custom task view as the default view for a project.',
	},
	'taskCustomView.unMarkViewAsFavouritePortal': {
		riskLevel: 'write',
		description: 'Remove a custom view from favorites at the portal level.',
	},
	'taskCustomView.unmarkViewAsFavouriteProject': {
		riskLevel: 'write',
		description: 'Remove a custom view from the favorite views for a project.',
	},
	'taskDependency.addTaskDependency': {
		riskLevel: 'write',
		description: 'Create a dependency between two tasks in a project.',
	},
	'taskDependency.deleteDependency': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a task dependency between tasks in a project.',
	},
	'taskDependency.updateDependency': {
		riskLevel: 'write',
		description: 'Modify the dependency between tasks in a project.',
	},
	'taskFollowers.addTaskFollowers': {
		riskLevel: 'write',
		description: 'Add followers to a task.',
	},
	'taskFollowers.addUpdateTaskFollowers': {
		riskLevel: 'write',
		description: 'API to add or update followers to a given task.',
	},
	'taskFollowers.getTaskFollowers': {
		riskLevel: 'read',
		description: 'Retrieve followers for a task.',
	},
	'taskFollowers.selfFollowATask': {
		riskLevel: 'write',
		description: 'Follow a task in a project.',
	},
	'taskFollowers.unfollowATask': {
		riskLevel: 'write',
		description: 'API to unfollow a given task.',
	},
	'taskListComments.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to a task list.',
	},
	'taskListComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a comment from a task list.',
	},
	'taskListComments.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific comment from a task list.',
	},
	'taskListComments.getComments': {
		riskLevel: 'read',
		description: 'Retrieve multiple comments from a task list.',
	},
	'taskListComments.update': {
		riskLevel: 'write',
		description: 'Modify a comment in a task list.',
	},
	'taskListFollowers.followTaskList': {
		riskLevel: 'write',
		description: 'Follow a task list to receive updates and notifications.',
	},
	'taskListFollowers.getTaskListFollowers': {
		riskLevel: 'read',
		description: 'Retrieve the list of followers for a specific task list.',
	},
	'taskListFollowers.unfollowTaskList': {
		riskLevel: 'write',
		description: 'Unfollow a task list to stop receiving its notifications.',
	},
	'taskListTemplates.getTaskListsFromATemplate': {
		riskLevel: 'read',
		description:
			'Retrieves task lists that are associated with a template in the Zoho Projects portal.',
	},
	'taskListTemplates.getTasksFromTaskListTemplate': {
		riskLevel: 'read',
		description: 'Retrieve tasks from a task list template.',
	},
	'taskListTemplates.makeTaskListATemplate': {
		riskLevel: 'write',
		description: 'Convert a task list into a template in a project.',
	},
	'taskLists.cloneTaskList': {
		riskLevel: 'write',
		description:
			'Create a task list in the specified project by cloning an existing task list from a project, project template, or task template.',
	},
	'taskLists.closeTaskList': {
		riskLevel: 'write',
		description: 'Modify status of the task list as closed in a project.',
	},
	'taskLists.createDefaultTasklist': {
		riskLevel: 'write',
		description: 'Create Default tasklist for a Project.',
	},
	'taskLists.createTaskList': {
		riskLevel: 'write',
		description: 'Add a Task list to the project.',
	},
	'taskLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a task list from the project.',
	},
	'taskLists.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific task list.',
	},
	'taskLists.getTaskListsByPortal': {
		riskLevel: 'read',
		description: 'Retrieve task lists from the Zoho Projects portal.',
	},
	'taskLists.list': {
		riskLevel: 'read',
		description: 'Retrieve task lists associated with a specific project.',
	},
	'taskLists.update': {
		riskLevel: 'write',
		description: 'Modify details of the task list in a project.',
	},
	'tasks.associateBugs': {
		riskLevel: 'write',
		description: 'Associate bugs to a task.',
	},
	'tasks.bulkUpdateTasks': {
		riskLevel: 'write',
		description: 'Modify multiple tasks at once in the Zoho Projects portal.',
	},
	'tasks.cloneATask': {
		riskLevel: 'write',
		description:
			'Clone a task to create multiple instances within the project.',
	},
	'tasks.convertToSubtask': {
		riskLevel: 'write',
		description:
			'Convert a task into a subtask under a specified parent task in the project.',
	},
	'tasks.convertToTask': {
		riskLevel: 'write',
		description: 'Convert a subtask into a root task in the project.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Add a task to the project.',
	},
	'tasks.createMultipleTasks': {
		riskLevel: 'write',
		description: 'Add a task to the project.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a task from the project.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific task in a project.',
	},
	'tasks.getTasksAttachments': {
		riskLevel: 'read',
		description: 'Get Tasks Attachments.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'Retrieve all tasks from a specific project.',
	},
	'tasks.listV3': {
		riskLevel: 'read',
		description: 'Retrieve all tasks across the Zoho Projects portal.',
	},
	'tasks.makeAsTasklist': {
		riskLevel: 'write',
		description: 'to make the parent task as Tasklist.',
	},
	'tasks.moveTask': {
		riskLevel: 'write',
		description:
			'Move a task to a different task list or milestone within a project.',
	},
	'tasks.reorderTasks': {
		riskLevel: 'write',
		description: 'Update the order of tasks within a task list.',
	},
	'tasks.taskCountByProject': {
		riskLevel: 'read',
		description:
			'Displays the total number of tasks associated with each project.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Modify details of the task in a project.',
	},
	'tasks.uploadPdfLogo': {
		riskLevel: 'write',
		description: 'Upload PDF Logo in Zoho Projects.',
	},
	'teamFolder.associateTeamFoldersToTheProject': {
		riskLevel: 'write',
		description: 'Associate existing team folders with a project.',
	},
	'teamFolder.createProjectTeamFolder': {
		riskLevel: 'write',
		description: 'Create a team folder in a project.',
	},
	'teamFolder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a team folder from a project.',
	},
	'teamFolder.disassociateTeamFolder': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate a team folder from a project.',
	},
	'teamFolder.get': {
		riskLevel: 'read',
		description: 'Retrieve the team folder settings of a project.',
	},
	'teamFolder.update': {
		riskLevel: 'write',
		description: 'Modify the settings of a team folder in a project.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create a new team in a specific portal.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific team from a portal.',
	},
	'teams.getTeamUsers': {
		riskLevel: 'read',
		description: 'Retrieve all users across teams in a specific portal.',
	},
	'teams.getTeamsProjects': {
		riskLevel: 'read',
		description:
			'Retrieve all projects associated with teams in a specific portal.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Retrieve all teams in a specific portal.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Modify the details of a specific team in a portal.',
	},
	'timeLogOperations.addTimeLog': {
		riskLevel: 'write',
		description: 'Add a time log to a project.',
	},
	'timeLogOperations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the time log from a project.',
	},
	'timeLogOperations.get': {
		riskLevel: 'read',
		description: 'Retrieve time log details from a project.',
	},
	'timeLogOperations.update': {
		riskLevel: 'write',
		description: 'Modify the time log in a project.',
	},
	'timeLogs.get': {
		riskLevel: 'read',
		description: 'Retrieve time log details from a project.',
	},
	'timers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a timer entry from the Zoho Projects portal.',
	},
	'timers.editTimerNotesByLogId': {
		riskLevel: 'write',
		description:
			'Modify the notes for a timer associated with a specific time log entry in a project.',
	},
	'timers.list': {
		riskLevel: 'read',
		description:
			'Retrieve timer details for a specific time log entry in a project.',
	},
	'timers.pauseARunningTimerInTheZohoProjectsPortal': {
		riskLevel: 'write',
		description: 'Pause a running timer in the Zoho Projects portal.',
	},
	'timers.pushGenericTimersNotification': {
		riskLevel: 'write',
		description: 'Push generic timers notification.',
	},
	'timers.resumeAPausedTimerInTheZohoProjectsPortal': {
		riskLevel: 'write',
		description: 'Resume a paused timer in the Zoho Projects portal.',
	},
	'timers.retrieveRunningTimersZohoProjectsPortal': {
		riskLevel: 'read',
		description: 'Retrieve all running timers from the Zoho Projects portal.',
	},
	'timers.startANewTimerForAModule': {
		riskLevel: 'write',
		description: 'Start a new timer for a module.',
	},
	'timers.stopARunningTimerInTheZohoProjectsPortal': {
		riskLevel: 'write',
		description: 'Stop a running timer in the Zoho Projects portal.',
	},
	'timesheetReports.getTimeLogClientReport': {
		riskLevel: 'read',
		description: 'Get time log client report.',
	},
	'timesheetReports.getTimeLogProjectReport': {
		riskLevel: 'read',
		description: 'Get time log project report.',
	},
	'timesheetReports.getTimeLogReportCount': {
		riskLevel: 'read',
		description: 'Retrieve time log report count.',
	},
	'timesheetReports.getTimeLogReportForPortal': {
		riskLevel: 'read',
		description: 'Retrieve time log reports from the Zoho Projects portal.',
	},
	'timesheetReports.getTimeLogReportForProject': {
		riskLevel: 'read',
		description: 'Retrieve time log reports from a project.',
	},
	'trash.deleteRecords': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove records from the recycle bin permanently.',
	},
	'trash.emptyRecyleBin': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all records from the recycle bin permanently.',
	},
	'trash.getTrashedRecords': {
		riskLevel: 'read',
		description: 'Retrieve records that have been moved to the recycle bin.',
	},
	'trash.moveRecordsToTrash': {
		riskLevel: 'write',
		description: 'Move records to the recycle bin.',
	},
	'trash.restoreRecordsFromTrash': {
		riskLevel: 'write',
		description: 'Restore records from the recycle bin.',
	},
	'userExports.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific project user export using its export ID.',
	},
	'userExports.getPortalUserExportHistory': {
		riskLevel: 'read',
		description:
			'Retrieve the export history of portal users from the past 15 days.',
	},
	'userExports.getProjectUserExportHistory': {
		riskLevel: 'read',
		description:
			'Retrieve the export history of project users from the past 15 days.',
	},
	'userExports.getV3': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific portal user export using its export ID.',
	},
	'userExports.initiatePortalUserExport': {
		riskLevel: 'write',
		description: 'Export the portal users from the Zoho Projects portal.',
	},
	'userExports.initiateProjectUserExport': {
		riskLevel: 'write',
		description: 'Export all users in a specific project.',
	},
	'userHierarchy.getSubordinatesOfTheUser': {
		riskLevel: 'read',
		description: 'Retrieve all subordinates of a specific user in a portal.',
	},
	'userPermissions.editPermissionsForAUserInProject': {
		riskLevel: 'write',
		description: 'Modify project permissions for a user.',
	},
	'userPermissions.getFieldPermissionsForAUserInProject': {
		riskLevel: 'read',
		description: 'Retrieve field permission details of a user in a project.',
	},
	'userPermissions.getFieldPermissionsForUsersInProject': {
		riskLevel: 'read',
		description:
			'Retrieve module field permissions of multiple users in a project.',
	},
	'userPermissions.getPermissionsForUserInProject': {
		riskLevel: 'read',
		description: 'Retrieve project permission details of the user.',
	},
	'userPermissions.getPermissionsForUsersInProject': {
		riskLevel: 'read',
		description: 'Retrieve module permission details of a user in a project.',
	},
	'userSkills.getUserSkills': {
		riskLevel: 'read',
		description:
			'Retrieve all skills associated with a specific portal user along with their proficiency levels.',
	},
	'userSkills.manageUserSkills': {
		riskLevel: 'write',
		description:
			'Associate or dissociate skills for a specific portal user in a single request.',
	},
	'users.activateAUser': {
		riskLevel: 'write',
		description: 'Activate a specific user in a portal.',
	},
	'users.activateClientUser': {
		riskLevel: 'write',
		description: 'Activate a specific client user in a portal.',
	},
	'users.addClientUserToPortal': {
		riskLevel: 'write',
		description: 'Add a new client user to the Zoho Projects portal.',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Add a new user to the Zoho Projects portal.',
	},
	'users.deactivateClientUser': {
		riskLevel: 'write',
		description: 'Deactivate a specific client user in a portal.',
	},
	'users.deactivateUser': {
		riskLevel: 'write',
		description: 'Deactivate a specific user in a portal.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a specific user from a portal.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a user from the Zoho Projects portal.',
	},
	'users.getUserAuditLog': {
		riskLevel: 'read',
		description:
			'Retrieve audit details of a user from the Zoho Projects portal.',
	},
	'users.getUserTeamsById': {
		riskLevel: 'read',
		description: 'Retrieve the details of the teams associated with a user.',
	},
	'users.getUsersLicenseDetails': {
		riskLevel: 'read',
		description:
			'Retrieve the license details of portal and client users in a specific portal.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Retrieve all users, client users, and contacts from the Zoho Projects portal.',
	},
	'users.listV3': {
		riskLevel: 'read',
		description:
			'Retrieve all projects associated with a specific user in a portal.',
	},
	'users.update': {
		riskLevel: 'write',
		description:
			'Modify the details of an existing user in the Zoho Projects portal.',
	},
	'users.updateUsersV31': {
		riskLevel: 'write',
		description:
			'Modify the details of existing users in the Zoho Projects portal.',
	},
	'usersInvitationTemplates.createInvitationTemplate': {
		riskLevel: 'write',
		description:
			'Create a new invitation template in the Zoho Projects portal.',
	},
	'usersInvitationTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a specific invitation template from the Zoho Projects portal.',
	},
	'usersInvitationTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific invitation template in a portal.',
	},
	'usersInvitationTemplates.list': {
		riskLevel: 'read',
		description: 'Retrieve all invitation templates from a portal.',
	},
	'usersInvitationTemplates.removeDefaultInvitationTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the invitation template as the default.',
	},
	'usersInvitationTemplates.setDefaultInvitationTemplate': {
		riskLevel: 'write',
		description: 'Set the invitation template as the default one.',
	},
	'usersInvitationTemplates.update': {
		riskLevel: 'write',
		description: 'Update a specific invitation template in a portal.',
	},
	'workload.createOrUpdateCustomWorkloadReport': {
		riskLevel: 'write',
		description:
			'Create or Update a custom workload report in the Zoho projects portal.',
	},
	'workload.getAllocatedWorkDetails': {
		riskLevel: 'read',
		description:
			'Retrieve allocated work details of an existing user or resource from the Zoho Projects portal.',
	},
	'workload.getAllocatedWorkDetailsOfMultipleUsers': {
		riskLevel: 'read',
		description:
			'Retrieve allocated work details of multiple users or resources from the Zoho Projects portal.',
	},
	'workload.getRecordsInAGroup': {
		riskLevel: 'read',
		description:
			'Retrieve the list of records that belong to a specific group in the workload report.',
	},
	'workload.getRecordsInMultipleGroups': {
		riskLevel: 'read',
		description:
			'Retrieve the list of records across multiple groups in the workload report.',
	},
	'workload.getWorkloadReportGroups': {
		riskLevel: 'read',
		description: 'Retrieve the groups from the workload report.',
	},
	'workload.getWorkloadReportMetaDetails': {
		riskLevel: 'read',
		description:
			'Retrieve workload report meta details from the Zoho projects portal.',
	},
	'workload.getWorkloadTaskEntityDetails': {
		riskLevel: 'read',
		description:
			'Retrieve the workload details of a task from the Zoho Projects portal.',
	},
	'workload.list': {
		riskLevel: 'read',
		description:
			'Retrieve workload report details from the Zoho projects portal.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohoprojectsEndpointsNested
>;
