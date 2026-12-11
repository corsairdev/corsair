// Generated with endpoints/operation-types.ts from ChiliPiper's OpenAPI spec:
// one entry per operation in chilipiper-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { chilipiperSchemaEntry } from './openapi-schema';
import { createChiliPiperOperation as op } from './operations';

export const chilipiperEndpointsNested = {
	assetChangeHistory: {
		list: op('assetChangeHistory.list'),
	},
	assignmentTableDefinitions: {
		create: op('assignmentTableDefinitions.create'),
		delete: op('assignmentTableDefinitions.delete'),
		get: op('assignmentTableDefinitions.get'),
		list: op('assignmentTableDefinitions.list'),
		replace: op('assignmentTableDefinitions.replace'),
		updateColumn: op('assignmentTableDefinitions.updateColumn'),
	},
	assignmentTables: {
		delete: op('assignmentTables.delete'),
		downloadCsv: op('assignmentTables.downloadCsv'),
		get: op('assignmentTables.get'),
		getByIds: op('assignmentTables.getByIds'),
		uploadCsv: op('assignmentTables.uploadCsv'),
		upsert: op('assignmentTables.upsert'),
	},
	availability: {
		createToggle: op('availability.createToggle'),
		getToggle: op('availability.getToggle'),
		listCombinedSlots: op('availability.listCombinedSlots'),
		updateConfigured: op('availability.updateConfigured'),
	},
	chat: {
		listLogs: op('chat.listLogs'),
		listTranscript: op('chat.listTranscript'),
	},
	chatAi: {
		createAvatars: op('chatAi.createAvatars'),
		createGuidances: op('chatAi.createGuidances'),
		createIntents: op('chatAi.createIntents'),
		deleteGuidances: op('chatAi.deleteGuidances'),
		deleteIntents: op('chatAi.deleteIntents'),
		listAvatarRequests: op('chatAi.listAvatarRequests'),
		listAvatars: op('chatAi.listAvatars'),
		listGuidances: op('chatAi.listGuidances'),
		listGuidancesGet: op('chatAi.listGuidancesGet'),
		listIntents: op('chatAi.listIntents'),
		listIntentsGet: op('chatAi.listIntentsGet'),
		listPersonality: op('chatAi.listPersonality'),
		listVoices: op('chatAi.listVoices'),
		updateGuidances: op('chatAi.updateGuidances'),
		updateIntents: op('chatAi.updateIntents'),
		updatePersonality: op('chatAi.updatePersonality'),
	},
	concierge: {
		createRoutersConcierge: op('concierge.createRoutersConcierge'),
		deleteRoutersConcierge: op('concierge.deleteRoutersConcierge'),
		getRoutersConcierge: op('concierge.getRoutersConcierge'),
		listCallLogs: op('concierge.listCallLogs'),
		listLogs: op('concierge.listLogs'),
		listRoutersConcierge: op('concierge.listRoutersConcierge'),
		route: op('concierge.route'),
		routeBySlug: op('concierge.routeBySlug'),
		schedule: op('concierge.schedule'),
		updateRoutersConcierge: op('concierge.updateRoutersConcierge'),
	},
	conciergeFolders: {
		create: op('conciergeFolders.create'),
		delete: op('conciergeFolders.delete'),
		list: op('conciergeFolders.list'),
		moveMove: op('conciergeFolders.moveMove'),
		rename: op('conciergeFolders.rename'),
		updateMoveBulk: op('conciergeFolders.updateMoveBulk'),
	},
	crm: {
		cancelCancel: op('crm.cancelCancel'),
		createNoshow: op('crm.createNoshow'),
		get: op('crm.get'),
		getActivity: op('crm.getActivity'),
	},
	dataFields: {
		create: op('dataFields.create'),
		delete: op('dataFields.delete'),
		get: op('dataFields.get'),
		list: op('dataFields.list'),
		update: op('dataFields.update'),
		updateSmartParameters: op('dataFields.updateSmartParameters'),
	},
	distributionGroup: {
		get: op('distributionGroup.get'),
		list: op('distributionGroup.list'),
	},
	distributionHistory: {
		list: op('distributionHistory.list'),
	},
	distributions: {
		create: op('distributions.create'),
		createAdjust: op('distributions.createAdjust'),
		createPost: op('distributions.createPost'),
		delete: op('distributions.delete'),
		getWorkspaceSettings: op('distributions.getWorkspaceSettings'),
		list: op('distributions.list'),
		updateWorkspaceSettings: op('distributions.updateWorkspaceSettings'),
	},
	distro: {
		activateRoutersActivate: op('distro.activateRoutersActivate'),
		createRouters: op('distro.createRouters'),
		deactivateRoutersDeactivate: op('distro.deactivateRoutersDeactivate'),
		deleteRouters: op('distro.deleteRouters'),
		getLogs: op('distro.getLogs'),
		getRouters: op('distro.getRouters'),
		listLogs: op('distro.listLogs'),
		listRouters: op('distro.listRouters'),
		updateRouters: op('distro.updateRouters'),
	},
	enrichment: {
		createWaterfall: op('enrichment.createWaterfall'),
		deleteWaterfall: op('enrichment.deleteWaterfall'),
		listField: op('enrichment.listField'),
		listWaterfall: op('enrichment.listWaterfall'),
		updateWaterfall: op('enrichment.updateWaterfall'),
	},
	gdpr: {
		createAnonymizeProspects: op('gdpr.createAnonymizeProspects'),
		createAnonymizeProspectsByTime: op('gdpr.createAnonymizeProspectsByTime'),
	},
	handoff: {
		createRoutersHandoff: op('handoff.createRoutersHandoff'),
		deleteRoutersHandoff: op('handoff.deleteRoutersHandoff'),
		getLogs: op('handoff.getLogs'),
		getRoutersHandoff: op('handoff.getRoutersHandoff'),
		initialize: op('handoff.initialize'),
		listLogs: op('handoff.listLogs'),
		listRoutersHandoff: op('handoff.listRoutersHandoff'),
		schedule: op('handoff.schedule'),
		select: op('handoff.select'),
		updateRoutersHandoff: op('handoff.updateRoutersHandoff'),
	},
	health: {
		ping: op('health.ping'),
	},
	integrations: {
		getConnection: op('integrations.getConnection'),
		getGongUsers: op('integrations.getGongUsers'),
		getHubspotTenant: op('integrations.getHubspotTenant'),
		getHubspotUsers: op('integrations.getHubspotUsers'),
		getSalesforceTenant: op('integrations.getSalesforceTenant'),
		getSalesforceUsers: op('integrations.getSalesforceUsers'),
		getSlackUsers: op('integrations.getSlackUsers'),
		getTeamsUsers: op('integrations.getTeamsUsers'),
		listSalesforceDuplicateRules: op(
			'integrations.listSalesforceDuplicateRules',
		),
		listSalesloftCadences: op('integrations.listSalesloftCadences'),
		listSalesloftCadencesSteps: op('integrations.listSalesloftCadencesSteps'),
		listSalesloftUsers: op('integrations.listSalesloftUsers'),
		replaceGongUserMappings: op('integrations.replaceGongUserMappings'),
		replaceHubspotUserMappings: op('integrations.replaceHubspotUserMappings'),
		replaceSalesforceUserMappings: op(
			'integrations.replaceSalesforceUserMappings',
		),
		replaceSlackUserMappings: op('integrations.replaceSlackUserMappings'),
		replaceTeamsUserMappings: op('integrations.replaceTeamsUserMappings'),
		searchSalesloftProspect: op('integrations.searchSalesloftProspect'),
		searchUsers: op('integrations.searchUsers'),
		updateSalesloftAddToCadence: op('integrations.updateSalesloftAddToCadence'),
	},
	knowledgeBase: {
		deleteEntries: op('knowledgeBase.deleteEntries'),
		listEntries: op('knowledgeBase.listEntries'),
		listEntriesGet: op('knowledgeBase.listEntriesGet'),
		uploadsEntriesFile: op('knowledgeBase.uploadsEntriesFile'),
	},
	matchingConfigs: {
		create: op('matchingConfigs.create'),
		delete: op('matchingConfigs.delete'),
		get: op('matchingConfigs.get'),
		getOverrides: op('matchingConfigs.getOverrides'),
		list: op('matchingConfigs.list'),
		update: op('matchingConfigs.update'),
		updateOverrides: op('matchingConfigs.updateOverrides'),
	},
	meetingPrepBriefs: {
		delete: op('meetingPrepBriefs.delete'),
		get: op('meetingPrepBriefs.get'),
		list: op('meetingPrepBriefs.list'),
		listMeetingTypeUsages: op('meetingPrepBriefs.listMeetingTypeUsages'),
		upsert: op('meetingPrepBriefs.upsert'),
	},
	meetingReminders: {
		create: op('meetingReminders.create'),
		delete: op('meetingReminders.delete'),
		list: op('meetingReminders.list'),
		update: op('meetingReminders.update'),
	},
	meetingTypeFolders: {
		create: op('meetingTypeFolders.create'),
		delete: op('meetingTypeFolders.delete'),
		list: op('meetingTypeFolders.list'),
		moveMove: op('meetingTypeFolders.moveMove'),
		rename: op('meetingTypeFolders.rename'),
		updateMoveBulk: op('meetingTypeFolders.updateMoveBulk'),
	},
	meetingTypes: {
		attachReminders: op('meetingTypes.attachReminders'),
		create: op('meetingTypes.create'),
		delete: op('meetingTypes.delete'),
		detachReminders: op('meetingTypes.detachReminders'),
		get: op('meetingTypes.get'),
		list: op('meetingTypes.list'),
		update: op('meetingTypes.update'),
	},
	meetings: {
		cancel: op('meetings.cancel'),
		create: op('meetings.create'),
		export: op('meetings.export'),
		get: op('meetings.get'),
		getActivity: op('meetings.getActivity'),
		getMeetingPrep: op('meetings.getMeetingPrep'),
		list: op('meetings.list'),
		markNoShow: op('meetings.markNoShow'),
		markShowed: op('meetings.markShowed'),
		update: op('meetings.update'),
	},
	orchestrator: {
		getFlow: op('orchestrator.getFlow'),
		getFlowNode: op('orchestrator.getFlowNode'),
		listFlowNodeVariables: op('orchestrator.listFlowNodeVariables'),
	},
	personalMeetingTypes: {
		create: op('personalMeetingTypes.create'),
		delete: op('personalMeetingTypes.delete'),
		get: op('personalMeetingTypes.get'),
		list: op('personalMeetingTypes.list'),
		update: op('personalMeetingTypes.update'),
	},
	resourceScheduler: {
		createRun: op('resourceScheduler.createRun'),
	},
	ruleFolders: {
		create: op('ruleFolders.create'),
		delete: op('ruleFolders.delete'),
		list: op('ruleFolders.list'),
		moveMove: op('ruleFolders.moveMove'),
		rename: op('ruleFolders.rename'),
		updateMoveBulk: op('ruleFolders.updateMoveBulk'),
	},
	rules: {
		create: op('rules.create'),
		delete: op('rules.delete'),
		get: op('rules.get'),
		list: op('rules.list'),
		update: op('rules.update'),
	},
	salesforceCampaigns: {
		list: op('salesforceCampaigns.list'),
		listSearch: op('salesforceCampaigns.listSearch'),
	},
	schedulingLinks: {
		createAdminOneOnOne: op('schedulingLinks.createAdminOneOnOne'),
		createGroup: op('schedulingLinks.createGroup'),
		createInitSimple: op('schedulingLinks.createInitSimple'),
		createListAdminOneOnOne: op('schedulingLinks.createListAdminOneOnOne'),
		createListGroup: op('schedulingLinks.createListGroup'),
		createListOwnership: op('schedulingLinks.createListOwnership'),
		createListRoundRobin: op('schedulingLinks.createListRoundRobin'),
		createOwnership: op('schedulingLinks.createOwnership'),
		createRoundRobin: op('schedulingLinks.createRoundRobin'),
		createRoutingForceScheduleSimple: op(
			'schedulingLinks.createRoutingForceScheduleSimple',
		),
		createRoutingScheduleSimple: op(
			'schedulingLinks.createRoutingScheduleSimple',
		),
		deleteAdminOneOnOne: op('schedulingLinks.deleteAdminOneOnOne'),
		deleteGroup: op('schedulingLinks.deleteGroup'),
		deleteOwnership: op('schedulingLinks.deleteOwnership'),
		deleteRoundRobin: op('schedulingLinks.deleteRoundRobin'),
		listPersonal: op('schedulingLinks.listPersonal'),
		updateAdminOneOnOne: op('schedulingLinks.updateAdminOneOnOne'),
		updateGroup: op('schedulingLinks.updateGroup'),
		updateOwnership: op('schedulingLinks.updateOwnership'),
		updateRoundRobin: op('schedulingLinks.updateRoundRobin'),
	},
	teams: {
		create: op('teams.create'),
		createUsersAdd: op('teams.createUsersAdd'),
		createUsersRemove: op('teams.createUsersRemove'),
		createUsersRemoveFromAll: op('teams.createUsersRemoveFromAll'),
		delete: op('teams.delete'),
		get: op('teams.get'),
	},
	tenant: {
		get: op('tenant.get'),
	},
	users: {
		createLicenses: op('users.createLicenses'),
		invitesInvite: op('users.invitesInvite'),
		listFind: op('users.listFind'),
		listFindByFilter: op('users.listFindByFilter'),
		listFindById: op('users.listFindById'),
		listMe: op('users.listMe'),
		listRead: op('users.listRead'),
		sendsSendInvites: op('users.sendsSendInvites'),
		update: op('users.update'),
		updateRoles: op('users.updateRoles'),
	},
	webExperienceSettings: {
		createCustomTriggers: op('webExperienceSettings.createCustomTriggers'),
		deleteCustomTriggers: op('webExperienceSettings.deleteCustomTriggers'),
		listAppearance: op('webExperienceSettings.listAppearance'),
		listCustomTriggers: op('webExperienceSettings.listCustomTriggers'),
		listWorkingHours: op('webExperienceSettings.listWorkingHours'),
		updateAppearance: op('webExperienceSettings.updateAppearance'),
		updateWorkingHours: op('webExperienceSettings.updateWorkingHours'),
	},
	webExperiences: {
		create: op('webExperiences.create'),
		delete: op('webExperiences.delete'),
		deleteCompanyLogo: op('webExperiences.deleteCompanyLogo'),
		get: op('webExperiences.get'),
		list: op('webExperiences.list'),
		listCheck: op('webExperiences.listCheck'),
		listCompanyLogo: op('webExperiences.listCompanyLogo'),
		listLogs: op('webExperiences.listLogs'),
		publishPublish: op('webExperiences.publishPublish'),
		update: op('webExperiences.update'),
		updateCompanyLogo: op('webExperiences.updateCompanyLogo'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workspaces: {
		create: op('workspaces.create'),
		createUsersAdd: op('workspaces.createUsersAdd'),
		createUsersRemove: op('workspaces.createUsersRemove'),
		createUsersRemoveFromAll: op('workspaces.createUsersRemoveFromAll'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		getGet: op('workspaces.getGet'),
		getUsers: op('workspaces.getUsers'),
		listBranding: op('workspaces.listBranding'),
		update: op('workspaces.update'),
		updateBranding: op('workspaces.updateBranding'),
	},
} as const;

export const chilipiperEndpointSchemas = {
	'assetChangeHistory.list': chilipiperSchemaEntry('assetChangeHistory.list'),
	'assignmentTableDefinitions.create': chilipiperSchemaEntry(
		'assignmentTableDefinitions.create',
	),
	'assignmentTableDefinitions.delete': chilipiperSchemaEntry(
		'assignmentTableDefinitions.delete',
	),
	'assignmentTableDefinitions.get': chilipiperSchemaEntry(
		'assignmentTableDefinitions.get',
	),
	'assignmentTableDefinitions.list': chilipiperSchemaEntry(
		'assignmentTableDefinitions.list',
	),
	'assignmentTableDefinitions.replace': chilipiperSchemaEntry(
		'assignmentTableDefinitions.replace',
	),
	'assignmentTableDefinitions.updateColumn': chilipiperSchemaEntry(
		'assignmentTableDefinitions.updateColumn',
	),
	'assignmentTables.delete': chilipiperSchemaEntry('assignmentTables.delete'),
	'assignmentTables.downloadCsv': chilipiperSchemaEntry(
		'assignmentTables.downloadCsv',
	),
	'assignmentTables.get': chilipiperSchemaEntry('assignmentTables.get'),
	'assignmentTables.getByIds': chilipiperSchemaEntry(
		'assignmentTables.getByIds',
	),
	'assignmentTables.uploadCsv': chilipiperSchemaEntry(
		'assignmentTables.uploadCsv',
	),
	'assignmentTables.upsert': chilipiperSchemaEntry('assignmentTables.upsert'),
	'availability.createToggle': chilipiperSchemaEntry(
		'availability.createToggle',
	),
	'availability.getToggle': chilipiperSchemaEntry('availability.getToggle'),
	'availability.listCombinedSlots': chilipiperSchemaEntry(
		'availability.listCombinedSlots',
	),
	'availability.updateConfigured': chilipiperSchemaEntry(
		'availability.updateConfigured',
	),
	'chat.listLogs': chilipiperSchemaEntry('chat.listLogs'),
	'chat.listTranscript': chilipiperSchemaEntry('chat.listTranscript'),
	'chatAi.createAvatars': chilipiperSchemaEntry('chatAi.createAvatars'),
	'chatAi.createGuidances': chilipiperSchemaEntry('chatAi.createGuidances'),
	'chatAi.createIntents': chilipiperSchemaEntry('chatAi.createIntents'),
	'chatAi.deleteGuidances': chilipiperSchemaEntry('chatAi.deleteGuidances'),
	'chatAi.deleteIntents': chilipiperSchemaEntry('chatAi.deleteIntents'),
	'chatAi.listAvatarRequests': chilipiperSchemaEntry(
		'chatAi.listAvatarRequests',
	),
	'chatAi.listAvatars': chilipiperSchemaEntry('chatAi.listAvatars'),
	'chatAi.listGuidances': chilipiperSchemaEntry('chatAi.listGuidances'),
	'chatAi.listGuidancesGet': chilipiperSchemaEntry('chatAi.listGuidancesGet'),
	'chatAi.listIntents': chilipiperSchemaEntry('chatAi.listIntents'),
	'chatAi.listIntentsGet': chilipiperSchemaEntry('chatAi.listIntentsGet'),
	'chatAi.listPersonality': chilipiperSchemaEntry('chatAi.listPersonality'),
	'chatAi.listVoices': chilipiperSchemaEntry('chatAi.listVoices'),
	'chatAi.updateGuidances': chilipiperSchemaEntry('chatAi.updateGuidances'),
	'chatAi.updateIntents': chilipiperSchemaEntry('chatAi.updateIntents'),
	'chatAi.updatePersonality': chilipiperSchemaEntry('chatAi.updatePersonality'),
	'concierge.createRoutersConcierge': chilipiperSchemaEntry(
		'concierge.createRoutersConcierge',
	),
	'concierge.deleteRoutersConcierge': chilipiperSchemaEntry(
		'concierge.deleteRoutersConcierge',
	),
	'concierge.getRoutersConcierge': chilipiperSchemaEntry(
		'concierge.getRoutersConcierge',
	),
	'concierge.listCallLogs': chilipiperSchemaEntry('concierge.listCallLogs'),
	'concierge.listLogs': chilipiperSchemaEntry('concierge.listLogs'),
	'concierge.listRoutersConcierge': chilipiperSchemaEntry(
		'concierge.listRoutersConcierge',
	),
	'concierge.route': chilipiperSchemaEntry('concierge.route'),
	'concierge.routeBySlug': chilipiperSchemaEntry('concierge.routeBySlug'),
	'concierge.schedule': chilipiperSchemaEntry('concierge.schedule'),
	'concierge.updateRoutersConcierge': chilipiperSchemaEntry(
		'concierge.updateRoutersConcierge',
	),
	'conciergeFolders.create': chilipiperSchemaEntry('conciergeFolders.create'),
	'conciergeFolders.delete': chilipiperSchemaEntry('conciergeFolders.delete'),
	'conciergeFolders.list': chilipiperSchemaEntry('conciergeFolders.list'),
	'conciergeFolders.moveMove': chilipiperSchemaEntry(
		'conciergeFolders.moveMove',
	),
	'conciergeFolders.rename': chilipiperSchemaEntry('conciergeFolders.rename'),
	'conciergeFolders.updateMoveBulk': chilipiperSchemaEntry(
		'conciergeFolders.updateMoveBulk',
	),
	'crm.cancelCancel': chilipiperSchemaEntry('crm.cancelCancel'),
	'crm.createNoshow': chilipiperSchemaEntry('crm.createNoshow'),
	'crm.get': chilipiperSchemaEntry('crm.get'),
	'crm.getActivity': chilipiperSchemaEntry('crm.getActivity'),
	'dataFields.create': chilipiperSchemaEntry('dataFields.create'),
	'dataFields.delete': chilipiperSchemaEntry('dataFields.delete'),
	'dataFields.get': chilipiperSchemaEntry('dataFields.get'),
	'dataFields.list': chilipiperSchemaEntry('dataFields.list'),
	'dataFields.update': chilipiperSchemaEntry('dataFields.update'),
	'dataFields.updateSmartParameters': chilipiperSchemaEntry(
		'dataFields.updateSmartParameters',
	),
	'distributionGroup.get': chilipiperSchemaEntry('distributionGroup.get'),
	'distributionGroup.list': chilipiperSchemaEntry('distributionGroup.list'),
	'distributionHistory.list': chilipiperSchemaEntry('distributionHistory.list'),
	'distributions.create': chilipiperSchemaEntry('distributions.create'),
	'distributions.createAdjust': chilipiperSchemaEntry(
		'distributions.createAdjust',
	),
	'distributions.createPost': chilipiperSchemaEntry('distributions.createPost'),
	'distributions.delete': chilipiperSchemaEntry('distributions.delete'),
	'distributions.getWorkspaceSettings': chilipiperSchemaEntry(
		'distributions.getWorkspaceSettings',
	),
	'distributions.list': chilipiperSchemaEntry('distributions.list'),
	'distributions.updateWorkspaceSettings': chilipiperSchemaEntry(
		'distributions.updateWorkspaceSettings',
	),
	'distro.activateRoutersActivate': chilipiperSchemaEntry(
		'distro.activateRoutersActivate',
	),
	'distro.createRouters': chilipiperSchemaEntry('distro.createRouters'),
	'distro.deactivateRoutersDeactivate': chilipiperSchemaEntry(
		'distro.deactivateRoutersDeactivate',
	),
	'distro.deleteRouters': chilipiperSchemaEntry('distro.deleteRouters'),
	'distro.getLogs': chilipiperSchemaEntry('distro.getLogs'),
	'distro.getRouters': chilipiperSchemaEntry('distro.getRouters'),
	'distro.listLogs': chilipiperSchemaEntry('distro.listLogs'),
	'distro.listRouters': chilipiperSchemaEntry('distro.listRouters'),
	'distro.updateRouters': chilipiperSchemaEntry('distro.updateRouters'),
	'enrichment.createWaterfall': chilipiperSchemaEntry(
		'enrichment.createWaterfall',
	),
	'enrichment.deleteWaterfall': chilipiperSchemaEntry(
		'enrichment.deleteWaterfall',
	),
	'enrichment.listField': chilipiperSchemaEntry('enrichment.listField'),
	'enrichment.listWaterfall': chilipiperSchemaEntry('enrichment.listWaterfall'),
	'enrichment.updateWaterfall': chilipiperSchemaEntry(
		'enrichment.updateWaterfall',
	),
	'gdpr.createAnonymizeProspects': chilipiperSchemaEntry(
		'gdpr.createAnonymizeProspects',
	),
	'gdpr.createAnonymizeProspectsByTime': chilipiperSchemaEntry(
		'gdpr.createAnonymizeProspectsByTime',
	),
	'handoff.createRoutersHandoff': chilipiperSchemaEntry(
		'handoff.createRoutersHandoff',
	),
	'handoff.deleteRoutersHandoff': chilipiperSchemaEntry(
		'handoff.deleteRoutersHandoff',
	),
	'handoff.getLogs': chilipiperSchemaEntry('handoff.getLogs'),
	'handoff.getRoutersHandoff': chilipiperSchemaEntry(
		'handoff.getRoutersHandoff',
	),
	'handoff.initialize': chilipiperSchemaEntry('handoff.initialize'),
	'handoff.listLogs': chilipiperSchemaEntry('handoff.listLogs'),
	'handoff.listRoutersHandoff': chilipiperSchemaEntry(
		'handoff.listRoutersHandoff',
	),
	'handoff.schedule': chilipiperSchemaEntry('handoff.schedule'),
	'handoff.select': chilipiperSchemaEntry('handoff.select'),
	'handoff.updateRoutersHandoff': chilipiperSchemaEntry(
		'handoff.updateRoutersHandoff',
	),
	'health.ping': chilipiperSchemaEntry('health.ping'),
	'integrations.getConnection': chilipiperSchemaEntry(
		'integrations.getConnection',
	),
	'integrations.getGongUsers': chilipiperSchemaEntry(
		'integrations.getGongUsers',
	),
	'integrations.getHubspotTenant': chilipiperSchemaEntry(
		'integrations.getHubspotTenant',
	),
	'integrations.getHubspotUsers': chilipiperSchemaEntry(
		'integrations.getHubspotUsers',
	),
	'integrations.getSalesforceTenant': chilipiperSchemaEntry(
		'integrations.getSalesforceTenant',
	),
	'integrations.getSalesforceUsers': chilipiperSchemaEntry(
		'integrations.getSalesforceUsers',
	),
	'integrations.getSlackUsers': chilipiperSchemaEntry(
		'integrations.getSlackUsers',
	),
	'integrations.getTeamsUsers': chilipiperSchemaEntry(
		'integrations.getTeamsUsers',
	),
	'integrations.listSalesforceDuplicateRules': chilipiperSchemaEntry(
		'integrations.listSalesforceDuplicateRules',
	),
	'integrations.listSalesloftCadences': chilipiperSchemaEntry(
		'integrations.listSalesloftCadences',
	),
	'integrations.listSalesloftCadencesSteps': chilipiperSchemaEntry(
		'integrations.listSalesloftCadencesSteps',
	),
	'integrations.listSalesloftUsers': chilipiperSchemaEntry(
		'integrations.listSalesloftUsers',
	),
	'integrations.replaceGongUserMappings': chilipiperSchemaEntry(
		'integrations.replaceGongUserMappings',
	),
	'integrations.replaceHubspotUserMappings': chilipiperSchemaEntry(
		'integrations.replaceHubspotUserMappings',
	),
	'integrations.replaceSalesforceUserMappings': chilipiperSchemaEntry(
		'integrations.replaceSalesforceUserMappings',
	),
	'integrations.replaceSlackUserMappings': chilipiperSchemaEntry(
		'integrations.replaceSlackUserMappings',
	),
	'integrations.replaceTeamsUserMappings': chilipiperSchemaEntry(
		'integrations.replaceTeamsUserMappings',
	),
	'integrations.searchSalesloftProspect': chilipiperSchemaEntry(
		'integrations.searchSalesloftProspect',
	),
	'integrations.searchUsers': chilipiperSchemaEntry('integrations.searchUsers'),
	'integrations.updateSalesloftAddToCadence': chilipiperSchemaEntry(
		'integrations.updateSalesloftAddToCadence',
	),
	'knowledgeBase.deleteEntries': chilipiperSchemaEntry(
		'knowledgeBase.deleteEntries',
	),
	'knowledgeBase.listEntries': chilipiperSchemaEntry(
		'knowledgeBase.listEntries',
	),
	'knowledgeBase.listEntriesGet': chilipiperSchemaEntry(
		'knowledgeBase.listEntriesGet',
	),
	'knowledgeBase.uploadsEntriesFile': chilipiperSchemaEntry(
		'knowledgeBase.uploadsEntriesFile',
	),
	'matchingConfigs.create': chilipiperSchemaEntry('matchingConfigs.create'),
	'matchingConfigs.delete': chilipiperSchemaEntry('matchingConfigs.delete'),
	'matchingConfigs.get': chilipiperSchemaEntry('matchingConfigs.get'),
	'matchingConfigs.getOverrides': chilipiperSchemaEntry(
		'matchingConfigs.getOverrides',
	),
	'matchingConfigs.list': chilipiperSchemaEntry('matchingConfigs.list'),
	'matchingConfigs.update': chilipiperSchemaEntry('matchingConfigs.update'),
	'matchingConfigs.updateOverrides': chilipiperSchemaEntry(
		'matchingConfigs.updateOverrides',
	),
	'meetingPrepBriefs.delete': chilipiperSchemaEntry('meetingPrepBriefs.delete'),
	'meetingPrepBriefs.get': chilipiperSchemaEntry('meetingPrepBriefs.get'),
	'meetingPrepBriefs.list': chilipiperSchemaEntry('meetingPrepBriefs.list'),
	'meetingPrepBriefs.listMeetingTypeUsages': chilipiperSchemaEntry(
		'meetingPrepBriefs.listMeetingTypeUsages',
	),
	'meetingPrepBriefs.upsert': chilipiperSchemaEntry('meetingPrepBriefs.upsert'),
	'meetingReminders.create': chilipiperSchemaEntry('meetingReminders.create'),
	'meetingReminders.delete': chilipiperSchemaEntry('meetingReminders.delete'),
	'meetingReminders.list': chilipiperSchemaEntry('meetingReminders.list'),
	'meetingReminders.update': chilipiperSchemaEntry('meetingReminders.update'),
	'meetingTypeFolders.create': chilipiperSchemaEntry(
		'meetingTypeFolders.create',
	),
	'meetingTypeFolders.delete': chilipiperSchemaEntry(
		'meetingTypeFolders.delete',
	),
	'meetingTypeFolders.list': chilipiperSchemaEntry('meetingTypeFolders.list'),
	'meetingTypeFolders.moveMove': chilipiperSchemaEntry(
		'meetingTypeFolders.moveMove',
	),
	'meetingTypeFolders.rename': chilipiperSchemaEntry(
		'meetingTypeFolders.rename',
	),
	'meetingTypeFolders.updateMoveBulk': chilipiperSchemaEntry(
		'meetingTypeFolders.updateMoveBulk',
	),
	'meetingTypes.attachReminders': chilipiperSchemaEntry(
		'meetingTypes.attachReminders',
	),
	'meetingTypes.create': chilipiperSchemaEntry('meetingTypes.create'),
	'meetingTypes.delete': chilipiperSchemaEntry('meetingTypes.delete'),
	'meetingTypes.detachReminders': chilipiperSchemaEntry(
		'meetingTypes.detachReminders',
	),
	'meetingTypes.get': chilipiperSchemaEntry('meetingTypes.get'),
	'meetingTypes.list': chilipiperSchemaEntry('meetingTypes.list'),
	'meetingTypes.update': chilipiperSchemaEntry('meetingTypes.update'),
	'meetings.cancel': chilipiperSchemaEntry('meetings.cancel'),
	'meetings.create': chilipiperSchemaEntry('meetings.create'),
	'meetings.export': chilipiperSchemaEntry('meetings.export'),
	'meetings.get': chilipiperSchemaEntry('meetings.get'),
	'meetings.getActivity': chilipiperSchemaEntry('meetings.getActivity'),
	'meetings.getMeetingPrep': chilipiperSchemaEntry('meetings.getMeetingPrep'),
	'meetings.list': chilipiperSchemaEntry('meetings.list'),
	'meetings.markNoShow': chilipiperSchemaEntry('meetings.markNoShow'),
	'meetings.markShowed': chilipiperSchemaEntry('meetings.markShowed'),
	'meetings.update': chilipiperSchemaEntry('meetings.update'),
	'orchestrator.getFlow': chilipiperSchemaEntry('orchestrator.getFlow'),
	'orchestrator.getFlowNode': chilipiperSchemaEntry('orchestrator.getFlowNode'),
	'orchestrator.listFlowNodeVariables': chilipiperSchemaEntry(
		'orchestrator.listFlowNodeVariables',
	),
	'personalMeetingTypes.create': chilipiperSchemaEntry(
		'personalMeetingTypes.create',
	),
	'personalMeetingTypes.delete': chilipiperSchemaEntry(
		'personalMeetingTypes.delete',
	),
	'personalMeetingTypes.get': chilipiperSchemaEntry('personalMeetingTypes.get'),
	'personalMeetingTypes.list': chilipiperSchemaEntry(
		'personalMeetingTypes.list',
	),
	'personalMeetingTypes.update': chilipiperSchemaEntry(
		'personalMeetingTypes.update',
	),
	'resourceScheduler.createRun': chilipiperSchemaEntry(
		'resourceScheduler.createRun',
	),
	'ruleFolders.create': chilipiperSchemaEntry('ruleFolders.create'),
	'ruleFolders.delete': chilipiperSchemaEntry('ruleFolders.delete'),
	'ruleFolders.list': chilipiperSchemaEntry('ruleFolders.list'),
	'ruleFolders.moveMove': chilipiperSchemaEntry('ruleFolders.moveMove'),
	'ruleFolders.rename': chilipiperSchemaEntry('ruleFolders.rename'),
	'ruleFolders.updateMoveBulk': chilipiperSchemaEntry(
		'ruleFolders.updateMoveBulk',
	),
	'rules.create': chilipiperSchemaEntry('rules.create'),
	'rules.delete': chilipiperSchemaEntry('rules.delete'),
	'rules.get': chilipiperSchemaEntry('rules.get'),
	'rules.list': chilipiperSchemaEntry('rules.list'),
	'rules.update': chilipiperSchemaEntry('rules.update'),
	'salesforceCampaigns.list': chilipiperSchemaEntry('salesforceCampaigns.list'),
	'salesforceCampaigns.listSearch': chilipiperSchemaEntry(
		'salesforceCampaigns.listSearch',
	),
	'schedulingLinks.createAdminOneOnOne': chilipiperSchemaEntry(
		'schedulingLinks.createAdminOneOnOne',
	),
	'schedulingLinks.createGroup': chilipiperSchemaEntry(
		'schedulingLinks.createGroup',
	),
	'schedulingLinks.createInitSimple': chilipiperSchemaEntry(
		'schedulingLinks.createInitSimple',
	),
	'schedulingLinks.createListAdminOneOnOne': chilipiperSchemaEntry(
		'schedulingLinks.createListAdminOneOnOne',
	),
	'schedulingLinks.createListGroup': chilipiperSchemaEntry(
		'schedulingLinks.createListGroup',
	),
	'schedulingLinks.createListOwnership': chilipiperSchemaEntry(
		'schedulingLinks.createListOwnership',
	),
	'schedulingLinks.createListRoundRobin': chilipiperSchemaEntry(
		'schedulingLinks.createListRoundRobin',
	),
	'schedulingLinks.createOwnership': chilipiperSchemaEntry(
		'schedulingLinks.createOwnership',
	),
	'schedulingLinks.createRoundRobin': chilipiperSchemaEntry(
		'schedulingLinks.createRoundRobin',
	),
	'schedulingLinks.createRoutingForceScheduleSimple': chilipiperSchemaEntry(
		'schedulingLinks.createRoutingForceScheduleSimple',
	),
	'schedulingLinks.createRoutingScheduleSimple': chilipiperSchemaEntry(
		'schedulingLinks.createRoutingScheduleSimple',
	),
	'schedulingLinks.deleteAdminOneOnOne': chilipiperSchemaEntry(
		'schedulingLinks.deleteAdminOneOnOne',
	),
	'schedulingLinks.deleteGroup': chilipiperSchemaEntry(
		'schedulingLinks.deleteGroup',
	),
	'schedulingLinks.deleteOwnership': chilipiperSchemaEntry(
		'schedulingLinks.deleteOwnership',
	),
	'schedulingLinks.deleteRoundRobin': chilipiperSchemaEntry(
		'schedulingLinks.deleteRoundRobin',
	),
	'schedulingLinks.listPersonal': chilipiperSchemaEntry(
		'schedulingLinks.listPersonal',
	),
	'schedulingLinks.updateAdminOneOnOne': chilipiperSchemaEntry(
		'schedulingLinks.updateAdminOneOnOne',
	),
	'schedulingLinks.updateGroup': chilipiperSchemaEntry(
		'schedulingLinks.updateGroup',
	),
	'schedulingLinks.updateOwnership': chilipiperSchemaEntry(
		'schedulingLinks.updateOwnership',
	),
	'schedulingLinks.updateRoundRobin': chilipiperSchemaEntry(
		'schedulingLinks.updateRoundRobin',
	),
	'teams.create': chilipiperSchemaEntry('teams.create'),
	'teams.createUsersAdd': chilipiperSchemaEntry('teams.createUsersAdd'),
	'teams.createUsersRemove': chilipiperSchemaEntry('teams.createUsersRemove'),
	'teams.createUsersRemoveFromAll': chilipiperSchemaEntry(
		'teams.createUsersRemoveFromAll',
	),
	'teams.delete': chilipiperSchemaEntry('teams.delete'),
	'teams.get': chilipiperSchemaEntry('teams.get'),
	'tenant.get': chilipiperSchemaEntry('tenant.get'),
	'users.createLicenses': chilipiperSchemaEntry('users.createLicenses'),
	'users.invitesInvite': chilipiperSchemaEntry('users.invitesInvite'),
	'users.listFind': chilipiperSchemaEntry('users.listFind'),
	'users.listFindByFilter': chilipiperSchemaEntry('users.listFindByFilter'),
	'users.listFindById': chilipiperSchemaEntry('users.listFindById'),
	'users.listMe': chilipiperSchemaEntry('users.listMe'),
	'users.listRead': chilipiperSchemaEntry('users.listRead'),
	'users.sendsSendInvites': chilipiperSchemaEntry('users.sendsSendInvites'),
	'users.update': chilipiperSchemaEntry('users.update'),
	'users.updateRoles': chilipiperSchemaEntry('users.updateRoles'),
	'webExperienceSettings.createCustomTriggers': chilipiperSchemaEntry(
		'webExperienceSettings.createCustomTriggers',
	),
	'webExperienceSettings.deleteCustomTriggers': chilipiperSchemaEntry(
		'webExperienceSettings.deleteCustomTriggers',
	),
	'webExperienceSettings.listAppearance': chilipiperSchemaEntry(
		'webExperienceSettings.listAppearance',
	),
	'webExperienceSettings.listCustomTriggers': chilipiperSchemaEntry(
		'webExperienceSettings.listCustomTriggers',
	),
	'webExperienceSettings.listWorkingHours': chilipiperSchemaEntry(
		'webExperienceSettings.listWorkingHours',
	),
	'webExperienceSettings.updateAppearance': chilipiperSchemaEntry(
		'webExperienceSettings.updateAppearance',
	),
	'webExperienceSettings.updateWorkingHours': chilipiperSchemaEntry(
		'webExperienceSettings.updateWorkingHours',
	),
	'webExperiences.create': chilipiperSchemaEntry('webExperiences.create'),
	'webExperiences.delete': chilipiperSchemaEntry('webExperiences.delete'),
	'webExperiences.deleteCompanyLogo': chilipiperSchemaEntry(
		'webExperiences.deleteCompanyLogo',
	),
	'webExperiences.get': chilipiperSchemaEntry('webExperiences.get'),
	'webExperiences.list': chilipiperSchemaEntry('webExperiences.list'),
	'webExperiences.listCheck': chilipiperSchemaEntry('webExperiences.listCheck'),
	'webExperiences.listCompanyLogo': chilipiperSchemaEntry(
		'webExperiences.listCompanyLogo',
	),
	'webExperiences.listLogs': chilipiperSchemaEntry('webExperiences.listLogs'),
	'webExperiences.publishPublish': chilipiperSchemaEntry(
		'webExperiences.publishPublish',
	),
	'webExperiences.update': chilipiperSchemaEntry('webExperiences.update'),
	'webExperiences.updateCompanyLogo': chilipiperSchemaEntry(
		'webExperiences.updateCompanyLogo',
	),
	'webhooks.create': chilipiperSchemaEntry('webhooks.create'),
	'webhooks.delete': chilipiperSchemaEntry('webhooks.delete'),
	'webhooks.list': chilipiperSchemaEntry('webhooks.list'),
	'webhooks.update': chilipiperSchemaEntry('webhooks.update'),
	'workspaces.create': chilipiperSchemaEntry('workspaces.create'),
	'workspaces.createUsersAdd': chilipiperSchemaEntry(
		'workspaces.createUsersAdd',
	),
	'workspaces.createUsersRemove': chilipiperSchemaEntry(
		'workspaces.createUsersRemove',
	),
	'workspaces.createUsersRemoveFromAll': chilipiperSchemaEntry(
		'workspaces.createUsersRemoveFromAll',
	),
	'workspaces.delete': chilipiperSchemaEntry('workspaces.delete'),
	'workspaces.get': chilipiperSchemaEntry('workspaces.get'),
	'workspaces.getGet': chilipiperSchemaEntry('workspaces.getGet'),
	'workspaces.getUsers': chilipiperSchemaEntry('workspaces.getUsers'),
	'workspaces.listBranding': chilipiperSchemaEntry('workspaces.listBranding'),
	'workspaces.update': chilipiperSchemaEntry('workspaces.update'),
	'workspaces.updateBranding': chilipiperSchemaEntry(
		'workspaces.updateBranding',
	),
} satisfies RequiredPluginEndpointSchemas<typeof chilipiperEndpointsNested>;

export const chilipiperEndpointMeta = {
	'assetChangeHistory.list': {
		riskLevel: 'read',
		description:
			'[operation: asset-change-history-list] READ-ONLY List asset change history — who changed a team, rule or distribution, when, and what changed. The configuration change history for a workspace: an actor-attributed audit trail of create/update/delete changes to teams, rules and distributions — the same data shown in the in-product "History" tab. Use it to answer "who changed this asset, and when", e.g. who last edited a rule\'s conditions or changed a round-robin\'s weights. Coverage is teams, rules and distributions only. This is NOT the same as `distribution-history-list`, which is the per-assignment routing trail (who a lead was routed to / booked with); this tool is the config change log. Each entry is a flat record: `eventType` (e.g. `RuleConditionsChanged`, `DistributionWeightChanged`, `TeamNameChanged`), `eventGroup` (`TeamEvents`/`RuleEvents`/ `DistributionEvents`), `actor` (who made the change, as a caller ref such as `user/ `, `apikey/…` or `job/…`), `entryTime`, the affected entity ids (`teamId`/`ruleId`/`distributionId`/`userId`), `chiliProduct`, and `changes` (per-change detail keyed by argument name, e.g. `teamName`, `revision`). Filter with `workspace` (required) and the required `since` / optional `until` time window, plus optional `eventGroup`, `eventTypes`, `distribution`, `rule`, `team`, `user`, `actor`, and `page` / `pageSize`. `actor` accepts a bare user id or a caller ref. An unknown `eventGroup` or `eventTypes` value is rejected with 400 and the list of valid values. Set `includeRuleRevisions` to see what a rule change did. Each rule update entry (`RuleConditionsChanged`, `RuleNameChanged`, `OwnershipRuleTeamChanged`) then also carries `ruleBefore` and `ruleAfter`: the full rule (name, conditions) at revision N-1 and N, where N is `changes.revision`. A side is omitted when that revision cannot be shown (e.g. a legacy Default-builder rule). → [{entryId, entryTime, eventType, eventGroup, actor, workspaceId, teamId, ruleId, distributionId, userId, chiliProduct, changes, ruleBefore?, ruleAfter?}] Note: entries are kept for 90 days by default. ⚠ `includeRuleRevisions` returns full rules, so an API key also needs `rule.read`; without it the call fails with 403 edge.asset-change-history-rule-revisions-not-permitted. see: rule-get with `revision` (one rule at one revision).',
	},
	'assignmentTableDefinitions.create': {
		riskLevel: 'destructive',
		description:
			'[operation: assignment-table-definition-create] MUTATING Create the column schema for a new assignment table. Creates the column definition (schema) for an assignment table. This must exist before any rows are written (via assignment-table-upsert). Declare the input columns (variables the rule matches on) and output columns (each fixed to a context: Record for distro, Meeting for concierge/handoff, Conversation for chat). Column keys are generated from names; reference them later when writing rows. - workspaceId (req): the workspace to create the table in. - assignmentTableId (req): the id to create the table under (path). - name (req): human-readable table name. - inputs (req): at least one input column — {name, required?, typeHint?}. typeHint is one of {type: "StringColumnType"|"NumberColumnType"|"BooleanColumnType"} or {type: "ArrayColumnType", ofType?}. - outputs (opt): output columns — {name, context, required?}; context is one of "Record"|"Meeting"|"Conversation". → {id, name, inputs, outputs, allKeys, metadata: {revision: 0, ...}} see: assignment-table-upsert (write the rows), assignment-table-definition-replace (change the schema).',
	},
	'assignmentTableDefinitions.delete': {
		riskLevel: 'destructive',
		description:
			"[operation: assignment-table-definition-delete] MUTATING — DESTRUCTIVE Delete an assignment-table definition (optimistic-concurrency). Deletes the column definition for an assignment table at the specified revision ONLY. Uses optimistic concurrency: pass the current revision (re-fetch via assignment-table-definition-get right before calling). Any rules that reference this table will no longer resolve an assignment. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. - revision (req): the definition's current revision. → empty (204) on success ⚠ irreversible via API; a stale revision causes a 409 conflict — re-fetch and retry see: assignment-table-definition-get (get a fresh revision immediately before calling).",
	},
	'assignmentTableDefinitions.get': {
		riskLevel: 'read',
		description:
			"[operation: assignment-table-definition-get] READ-ONLY Fetch one assignment-table definition (column schema) by id. Fetches one assignment-table definition (column schema) by its assignmentTableId. Use this to read the current column layout and a fresh revision before replacing the definition or patching a column. Use assignment-table-definition-list to browse. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. → {id, name, inputs: [{key, name, required, typeHint?}], outputs: [{key, name, context, required}], allKeys, metadata: {revision, ...}} see: assignment-table-definition-list (browse), assignment-table-definition-replace (replace schema), assignment-table-get (read the rows).",
	},
	'assignmentTableDefinitions.list': {
		riskLevel: 'read',
		description:
			"[operation: assignment-table-definition-list] READ-ONLY Browse a workspace's assignment-table definitions (schemas) to find table ids. Browses the assignment-table definitions (column schemas) in a workspace so you can discover assignmentTableIds, revisions, and column keys before reading/writing rows. An assignment-table definition describes the table's input columns (the variables a rule matches on) and output columns (each pinned to a Record/Meeting/Conversation context). Paging defaults to page 0 / pageSize 10; optionally filter by name. - workspaceId (req): the workspace whose definitions to list. - name (opt): case-sensitive filter on the definition name. → {results: [{id, name, inputs: [{key, name, required, typeHint?}], outputs: [{key, name, context, required}], allKeys, metadata: {revision, ...}}], total, page, pageSize} see: assignment-table-definition-get (fetch one), assignment-table-definition-create (add a definition).",
	},
	'assignmentTableDefinitions.replace': {
		riskLevel: 'destructive',
		description:
			"[operation: assignment-table-definition-replace] MUTATING — DESTRUCTIVE Replace an assignment table's column schema (optimistic-concurrency). Replaces the whole column definition for an assignment table. This is a full replace of name+inputs+outputs, not a merge; column ids (keys) are preserved by name so existing rows keep matching where names are unchanged. Uses optimistic concurrency: pass the current revision (re-fetch it via assignment-table-definition-get right before calling). Removing or renaming a column can invalidate existing rows. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. - revision (req): the definition's current revision (from assignment-table-definition-get). - name / inputs / outputs (req): the new schema (same shape as create). → {id, name, inputs, outputs, allKeys, metadata: {revision, ...}} ⚠ full replace; a stale revision causes a 409 conflict — re-fetch and retry see: assignment-table-definition-patch-column (rename a single column instead), assignment-table-definition-get.",
	},
	'assignmentTableDefinitions.updateColumn': {
		riskLevel: 'destructive',
		description:
			"[operation: assignment-table-definition-patch-column] MUTATING — DESTRUCTIVE Rename a single column in an assignment-table definition. Renames a single column in an assignment-table definition without replacing the whole schema. Uses optimistic concurrency: pass the current revision (re-fetch via assignment-table-definition-get right before calling). The column is addressed by its stable key, so renaming does not break existing rows. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. - columnKey (req): the stable key of the column to rename (from the definition's allKeys / inputs / outputs). - revision (req): the definition's current revision. - newName (opt): the new column name; omit to leave the name unchanged. → {id, name, inputs, outputs, allKeys, metadata: {revision, ...}} ⚠ a stale revision causes a 409 conflict — re-fetch and retry see: assignment-table-definition-replace (replace the whole schema).",
	},
	'assignmentTables.delete': {
		riskLevel: 'destructive',
		description:
			"[operation: assignment-table-delete] MUTATING — DESTRUCTIVE Delete the rows of an assignment table (optimistic-concurrency). Deletes the rows of an assignment table at the specified revision ONLY (the DEFINITION is left intact — remove it separately via assignment-table-definition-delete). Uses optimistic concurrency: pass the table's current revision (re-fetch via assignment-table-get right before calling). - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. - revision (req): the table's current revision. → empty (204) on success ⚠ irreversible via API; a stale revision causes a 409 conflict — re-fetch and retry see: assignment-table-get (get a fresh revision immediately before calling), assignment-table-definition-delete (remove the schema too).",
	},
	'assignmentTables.downloadCsv': {
		riskLevel: 'read',
		description:
			"[operation: assignment-table-csv-download] READ-ONLY Download an assignment table's rows as CSV text. Downloads an assignment table's rows as CSV text — a header row plus one row per assignment-table row. If the table has no rows yet, only the header row is returned. Round-trips with assignment-table-csv-upload: download, edit, re-upload. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. → raw CSV text on HTTP and CLI (not a JSON wrapper); the MCP tool returns {csv: \" \"} see: assignment-table-csv-upload (write rows from CSV), assignment-table-get (fetch rows as JSON).",
	},
	'assignmentTables.get': {
		riskLevel: 'read',
		description:
			"[operation: assignment-table-get] READ-ONLY Fetch the rows of one assignment table by id. Fetches the rows (data) of a single assignment table by its id. Each row lists {key, value} pairs: input-column keys with their values, and output-column keys with a resolved assignment (a user or a distribution). Read the table's DEFINITION first (assignment-table-definition-get) to learn the column keys. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. → {id, rows: [{name?, inputs: [{key: , value: }], outputs: [{key: , value: {tableOutType, value, humanReadableName?, context?}}]}], metadata: {revision, ...}} see: assignment-table-get-by-ids (fetch several at once), assignment-table-upsert (write rows), assignment-table-definition-get (read the schema).",
	},
	'assignmentTables.getByIds': {
		riskLevel: 'read',
		description:
			'[operation: assignment-table-get-by-ids] READ-ONLY Fetch the rows of several assignment tables at once by ids. Fetches the rows of several assignment tables in one call. Ids without a stored table are omitted from the response (no error). Useful to hydrate the tables referenced by a set of assignment rules. - workspaceId (req): the workspace that owns the tables. - ids (req): one or more assignmentTableIds. → { : {id, rows, metadata}} Note: ids with no stored table are omitted from the map. see: assignment-table-get (fetch a single table).',
	},
	'assignmentTables.uploadCsv': {
		riskLevel: 'destructive',
		description:
			"[operation: assignment-table-csv-upload] MUTATING — DESTRUCTIVE Populate an assignment table's rows from a CSV (full replace, optimistic-concurrency). Uploads a CSV to populate an assignment table's rows, validated against the persisted definition. This is a full replace of the table's rows (same semantics as assignment-table-upsert) driven by a CSV instead of a JSON body — the natural way to migrate a spreadsheet or territory export. The table's DEFINITION must already exist (assignment-table-definition-create); send definitionRevision equal to that definition's current revision so a CSV authored against a stale schema is rejected. Optimistic concurrency on the table itself uses revision: omit it on the first upload, otherwise pass the table's current revision. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table's id. - definitionRevision (req): revision of the definition the CSV was authored against. - revision (opt): the table's current revision; omit on the first upload. - csv (req): raw CSV text — a header row, then one row per assignment-table row. Headers: optional row_name (the row label); one per input column, by column NAME; and two per output column, by column KEY: _type (User|Distribution) and (user id or email, distribution id or name). Easiest: start from assignment-table-csv-download, which emits exactly this header. At least one data row. - columnNameOverrides (opt): map a CSV header that does not match an INPUT column name onto the input column key it targets, e.g. {\"Region\": \"territory\"}; omit when the headers already match. Output headers cannot be remapped. → {id, rows, metadata: {revision, ...}} ⚠ full replace of rows; a stale table revision causes a 409 conflict — re-fetch and retry; a stale definitionRevision or rows that fail the definition checks are rejected with 400 see: assignment-table-csv-download (fetch the current CSV), assignment-table-definition-get (get the definitionRevision), assignment-table-upsert (write rows as JSON).",
	},
	'assignmentTables.upsert': {
		riskLevel: 'destructive',
		description:
			'[operation: assignment-table-upsert] MUTATING — DESTRUCTIVE Create or replace all rows of an assignment table (optimistic-concurrency). Creates or replaces ALL rows of an assignment table, validating them against the persisted definition. This is a full replace of the table\'s rows, not an append. The table\'s DEFINITION must already exist (assignment-table-definition-create) — send definitionRevision equal to that definition\'s current revision so a write built against a stale schema is rejected. Optimistic concurrency on the table itself uses revision: omit it on the first upsert, otherwise pass the table\'s current revision. - workspaceId (req): the workspace that owns the table. - assignmentTableId (req): the table\'s id. - revision (opt): the table\'s current revision; omit on the first upsert. - table (req): {rows: [{name?, inputs, outputs}]} — at least one row. inputs is a list of [{key: , value: }]; outputs is a list of [{key: , value: {tableOutType: "User"|"Distribution", value: {type: "UserAssignment", userId} | {type: "DistributionAssignment", distributionId}, humanReadableName?, context?}}]. Use the column KEYS from assignment-table-definition-get, not the column names: a column named "Country" usually has key "country". A key the definition does not have is rejected with 400. - definitionRevision (req): revision of the definition the rows were authored against. → {id, rows, metadata: {revision, ...}} ⚠ full replace of rows; a stale table revision causes a 409 conflict — re-fetch and retry; a stale definitionRevision or rows that fail the definition checks are rejected with 400 see: assignment-table-definition-get (get the definitionRevision), assignment-table-get (get the table revision).',
	},
	'availability.createToggle': {
		riskLevel: 'write',
		description:
			"[operation: availability-toggle-set] MUTATING — DESTRUCTIVE, IDEMPOTENT Set a user Available or Away for Concierge Live and Handoff Live. Sets one user's Available/Away (online/offline) toggle. Concierge Live and Handoff Live use this toggle: Away users are not offered for live routing; Available users are. Setting the current value again is a no-op. - userId: the user to update (use user-find first). - status: Available or Away. → {userId, status} see: availability-toggle-get (verify), user-find (resolve userId).",
	},
	'availability.getToggle': {
		riskLevel: 'read',
		description:
			"[operation: availability-toggle-get] READ-ONLY Read users' Available/Away toggle for Concierge Live and Handoff Live. Batch, side-effect-free read of each user's Available/Away (online/offline) toggle. Concierge Live and Handoff Live use this toggle: Away users are not offered for live routing. - userIds: non-empty list of the users to read. → [{userId, status}] Note: one entry per distinct requested userId. status is Available, Away, or NotSet (the user never set the toggle). see: availability-toggle-set, user-find (resolve userIds).",
	},
	'availability.listCombinedSlots': {
		riskLevel: 'read',
		description:
			'[operation: availability-slots-v2] READ-ONLY List bookable meeting start times for a meeting type over a window, paginated. Returns bookable start times for a meeting type over a time window, one page at a time, so a wide window never produces a single oversized response. Prefer this over the deprecated availability-slots (which had the same attendee model but no paging); page through wide windows rather than narrowing the interval. - attendees: non-empty list of who joins the meeting, discriminated by `type`: {type: "ManuallyAssigned", userId, required: true|false} {type: "DistributionAssignee", distributionId, required: true|false, userIds (opt): ranked shortlist} {type: "AssignedViaTeam", userId, teamId, required: true|false} {type: "AdditionalAttendee", userId, required: true|false} Note: each attendee\'s `required` flag is mandatory (omitting it returns 400) and gates the slot — `true` hides slots where that attendee is busy. - expectedHost: {type: "User", userId} or {type: "AssigneeFromDistribution", distributionId}. - meetingTypeOverride (opt): inline duration/buffer overrides; omit or pass null to use meeting-type defaults. - interval: {startsAt: ISO-8601, duration: "7 days"/"P7D"/etc.}. - pagination (opt): {page (0-indexed, default 0), pageSize (default 100, max 500)}. → {results: [{startTime, attendees}], total, page, pageSize} Note: slots are ordered by startTime; keep requesting page+1 until you have collected `total` slots. see: distribution-list, user-find.',
	},
	'availability.updateConfigured': {
		riskLevel: 'read',
		description:
			'[operation: availability-configured] READ-ONLY Check which users have configured their availability schedule. Batch, side-effect-free check of whether each user has configured their availability. A user is "configured" when they have at least one custom schedule, or their default schedule\'s working hours / timezone differ from the bootstrap default (9-5, timezone synced from calendar). Users with no persisted schedule (and users not present in the request) are returned as false; reading does not create a default schedule for users that lack one. - userIds: the users to check. → [{userId, availabilityConfigured}] see: user-find (resolve userIds), availability-slots-v2.',
	},
	'chat.listLogs': {
		riskLevel: 'read',
		description:
			"[operation: chat-logs] READ-ONLY Read the tenant's Chat AI conversation logs over a time window. Reads the tenant's Chat AI conversation logs over a time window — the read-only audit trail of who chatted, how they were routed, and what got booked. Chat is tenant-scoped: by default the logs of all workspaces are returned, and workspaceId only narrows them to one workspace (a filter, not an access boundary), so a Workspace Admin also reads the whole tenant. Each entry carries the full bot/guest transcript, the routing outcome, and any meetings booked. Use it to inspect or debug live chat routing after the fact. The start/end window (ISO-8601) spans at most 30 days. Pass playbookId (repeatable) to restrict to specific chat playbooks. Narrow to a specific guest or rule with guestEmail (case-insensitive exact match), guestId (exact match), ruleId (exact match on any routing rule executed in the session; stable across rule renames), and/or ruleName (exact match on any routing rule executed in the session). Pages start at 0; pageSize defaults to 10, max 50. → {results: [{guestId, sessionId, playbookId, guestEmail, startedAt, endedAt, ended, targetedUrl, respondedUrl, routingOutcome, ruleId, ruleName, evaluatedRules: [{ruleId, ruleName, ruleType, matched, evaluatedAt}], conversationAssigneeId, assignments: [{assigneeId, method, assignmentType}], routedAt, repJoined, chatAiStarted, meetingBooked, meetings: [{assigneeId, origin, scheduledAt}], messages: [{role, content, timestamp}]}], total, page, pageSize} Note: routingOutcome is one of Routed | NotRouted | Abandoned; role is one of Bot | Guest; meetings[N].origin is one of Journey | Inbox | NoMeeting; assignments is the full assignee roster (every candidate under double round robin), assignments[N].assignmentType is one of Conversation | Meeting; conversationAssigneeId is the primary Conversation assignee see: workspace-list (find workspaceId to filter by).",
	},
	'chat.listTranscript': {
		riskLevel: 'read',
		description:
			'[operation: chat-transcript] READ-ONLY Read one guest\'s full chat conversation transcript. Reads the conversation transcript for a single guest — every message actually sent, drawn from the message archive rather than the session log. Unlike chat-logs (whose messages carry only Chat AI turns), the transcript spans all three senders: Guest, Bot and Rep (a rep who took over the live chat). A reply-button selection reads as its label text (" [Shortcut]") attributed to the Guest. Pages are cursor-paginated newest-first: omit before for the latest page, then echo the returned nextCursor to walk older pages — pass nextCursor.before as before and each nextCursor.seenIds value as a beforeSeenId; nextCursor is absent at the room start. pageSize defaults to 50 (max 200). The transcript is tenant-wide: the message archive is keyed by guest only, so no workspace is needed (a Workspace Admin can read any guest of the tenant). Find the guestId via chat-logs over the time window. → {messages: [{sender, text, timestamp}], nextCursor: {before, seenIds}} Note: sender is one of Guest | Bot | Rep; nextCursor is the cursor for the next-older page (echo before + seenIds), absent at the room start see: chat-logs (find guestId).',
	},
	'chatAi.createAvatars': {
		riskLevel: 'write',
		description:
			"[operation: chat-ai-avatar-create] MUTATING Make a custom Chat AI avatar from the workspace portrait. Asks for a custom avatar made from the workspace portrait's close-up. The avatar is made in the background (about 30 s); the answer is the Pending request. - name: the avatar's name, 3 to 50 characters - requestId: optional; send the same id to retry safely, it never makes a second avatar → {id, name, status, avatarId, failureCode, createdAt} Note: status is one of Pending | Created | Failed; avatarId is set once Created Note: the workspace must have a portrait (made in the Chili Piper app); fails with 404 when it has none, 429 when too many avatars are being made Note: the new avatar is not selected; pick it with chat-ai-personality-update see: chat-ai-avatar-request-get (poll the status), chat-ai-avatar-list.",
	},
	'chatAi.createGuidances': {
		riskLevel: 'write',
		description:
			"[operation: chat-ai-guidance-create] MUTATING Add a guidance (standing instruction) to a workspace's Chat AI. Adds a guidance to a workspace's Chat AI: a standing instruction the bot follows, e.g. \"You are a bot for Huntress only, do not focus on Chili Piper\". isGeneric defaults to true (applies to every conversation); set it to false to apply the guidance only where an AI node links it. The instruction may use the variable ${companyName}. Note: the guidance is attributed to the calling user; with an API key, to the user who created the key, else to a workspace admin. → {id, version, title, instruction, isGeneric, emoji, createdAt, createdBy, updatedAt, updatedBy} Note: to link the guidance to an AI node (PiperAiStrategyNode), put its id in the node's questionAnswering.overrideGuidance with web-experience-update, then publish the draft with web-experience-publish. see: chat-ai-guidance-list (find duplicates), workspace-list (find workspaceId).",
	},
	'chatAi.createIntents': {
		riskLevel: 'write',
		description:
			"[operation: chat-ai-intent-create] MUTATING Add a custom intent (strategy) to a workspace's Chat AI. Adds a custom intent (strategy) to a workspace's Chat AI. description tells Chat AI when the intent applies, in plain language. dataFields are optional: Chat AI fills each from the conversation when the intent triggers. Note: the intent is attributed to the calling user; with an API key, to the user who created the key, else to a workspace admin. → {id, version, kind, title, description, color, dataFields: [{dataField, instruction}], createdAt, createdBy, updatedAt, updatedBy} Note: to let an AI node (PiperAiStrategyNode) of a Web Experience act on an intent, add {intentId: , toolId: , ...} to the node's intentsWithTools with web-experience-update, then publish the draft with web-experience-publish. toolId is chosen by you; there is no tool resource to create. see: chat-ai-intent-list (find duplicates), data-field-list (find data fields), workspace-list (find workspaceId).",
	},
	'chatAi.deleteGuidances': {
		riskLevel: 'destructive',
		description:
			"[operation: chat-ai-guidance-delete] MUTATING — DESTRUCTIVE, IDEMPOTENT Delete a Chat AI guidance. Deletes a guidance of a workspace's Chat AI. Chat AI stops following it immediately. Deleting a guidance that does not exist succeeds. → {} see: chat-ai-guidance-list (find id).",
	},
	'chatAi.deleteIntents': {
		riskLevel: 'destructive',
		description:
			"[operation: chat-ai-intent-delete] MUTATING — DESTRUCTIVE Delete a custom Chat AI intent. Deletes a custom intent (strategy) of a workspace's Chat AI. A built-in intent cannot be deleted (400). An intent that an AI node still uses cannot be deleted (409): remove it from the node's intentsWithTools with web-experience-update first. → {} see: chat-ai-intent-list (find id).",
	},
	'chatAi.listAvatarRequests': {
		riskLevel: 'read',
		description:
			'[operation: chat-ai-avatar-request-get] READ-ONLY Get the status of a request to make a custom Chat AI avatar. Reads one request to make a custom avatar, made with chat-ai-avatar-create. → {id, name, status, avatarId, failureCode, createdAt} Note: status is one of Pending | Created | Failed; avatarId is set once Created, failureCode once Failed see: chat-ai-avatar-create, chat-ai-personality-update (pick the new avatar with avatarConfig.avatarId).',
	},
	'chatAi.listAvatars': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-avatar-list] READ-ONLY List the avatars a workspace's Chat AI can use. Lists the Anam avatars a workspace's Chat AI can use: the workspace's own (isCustom) first, then the stock avatars. → [{id, name, description, imageUrl, portraitImageUrl, videoUrl, idleVideoUrl, isCustom}] Note: the preview URLs expire after about an hour; use them to preview only, never store them Note: the avatar shows when avatarMode is TextAudioAndVideo see: chat-ai-personality-update (pick one with avatarConfig.avatarId), chat-ai-avatar-create (make a custom avatar).",
	},
	'chatAi.listGuidances': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-guidance-list] READ-ONLY List a workspace's Chat AI guidances (standing instructions to the bot). Lists the guidances of a workspace's Chat AI. A guidance is a standing instruction the bot follows, e.g. \"You are a bot for Huntress only, do not focus on Chili Piper\". A generic guidance (isGeneric=true) applies to every conversation; a non-generic one applies only where an AI node links it. Pages start at 0; pageSize defaults to 10. → {results: [{id, version, title, instruction, isGeneric, emoji, createdAt, createdBy, updatedAt, updatedBy}], total, page, pageSize} Note: to make an AI node (PiperAiStrategyNode) of a Web Experience follow a guidance, put its id in the node's questionAnswering.overrideGuidance with web-experience-update, then publish the draft with web-experience-publish. see: workspace-list (find workspaceId), web-experience-get (AI node settings).",
	},
	'chatAi.listGuidancesGet': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-guidance-get] READ-ONLY Get one Chat AI guidance. Reads one guidance of a workspace's Chat AI. → {id, version, title, instruction, isGeneric, emoji, createdAt, createdBy, updatedAt, updatedBy} see: chat-ai-guidance-list (find id).",
	},
	'chatAi.listIntents': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-intent-list] READ-ONLY List a workspace's Chat AI intents (strategies). Lists the intents (called strategies in the app) of a workspace's Chat AI. An intent describes a visitor situation Chat AI recognizes, e.g. \"the visitor asks about price\"; an AI node then decides what happens next. Custom intents only by default; includeBuiltIn=true also lists the built-in ones (kind KbRedirect). Pages start at 0; pageSize defaults to 10. → {results: [{id, version, kind, title, description, color, dataFields, createdAt, createdBy, updatedAt, updatedBy}], total, page, pageSize} Note: to let an AI node (PiperAiStrategyNode) of a Web Experience act on an intent, add {intentId: , toolId: , ...} to the node's intentsWithTools with web-experience-update, then publish the draft with web-experience-publish. toolId is chosen by you; there is no tool resource to create. see: workspace-list (find workspaceId), web-experience-get (AI node settings).",
	},
	'chatAi.listIntentsGet': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-intent-get] READ-ONLY Get one Chat AI intent. Reads one intent (strategy) of a workspace's Chat AI. → {id, version, kind, title, description, color, dataFields: [{dataField, instruction}], createdAt, createdBy, updatedAt, updatedBy} see: chat-ai-intent-list (find id).",
	},
	'chatAi.listPersonality': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-personality-get] READ-ONLY Get a workspace's Chat AI Personality (bot name, icon, tone, answer length, avatar, voice). Reads the Personality of a workspace's Chat AI: the bot name, its icon, tone of voice, answer length, avatar and voice. A workspace that never changed them returns the defaults. → {botName, toneOfVoice, answerLength, avatarMode, logoType, logoUrl, avatarConfig: {avatarId, voiceId}} Note: toneOfVoice is one of Friendly | Plainspoken | Professional | Playful | Sophisticated; answerLength is one of Concise | Normal; avatarMode is one of TextOnly | TextAndAudio | TextAudioAndVideo; logoType is one of DefaultLogo | BotLogo | CustomLogo (logoUrl is shown only with CustomLogo) Note: with BotLogo the avatar is the company logo of the chat header (web-experience-company-logo-get) Note: avatarConfig is the Anam avatar (shown with avatarMode TextAudioAndVideo) and voice (with TextAndAudio or TextAudioAndVideo); an absent id means the global default see: workspace-list (find workspaceId), web-experience-company-logo-get (the company logo in the chat header), chat-ai-avatar-list, chat-ai-voice-list.",
	},
	'chatAi.listVoices': {
		riskLevel: 'read',
		description:
			"[operation: chat-ai-voice-list] READ-ONLY List the voices a workspace's Chat AI can use. Lists the Anam voices a workspace's Chat AI can speak with: the workspace's own (isCustom) first, then the stock voices. → [{id, name, description, provider, country, gender, sampleUrl, isCustom}] Note: the voice is used when avatarMode is TextAndAudio or TextAudioAndVideo see: chat-ai-personality-update (pick one with avatarConfig.voiceId).",
	},
	'chatAi.updateGuidances': {
		riskLevel: 'write',
		description:
			"[operation: chat-ai-guidance-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Change a Chat AI guidance. Changes a guidance of a workspace's Chat AI. Every field is optional; omitted fields keep their value. version is optional: send the version you last read to fail with 409 if someone changed the guidance since; omit it to update whatever is current. Chat AI uses the change immediately. → {id, version, title, instruction, isGeneric, emoji, createdAt, createdBy, updatedAt, updatedBy} see: chat-ai-guidance-get (current version).",
	},
	'chatAi.updateIntents': {
		riskLevel: 'write',
		description:
			"[operation: chat-ai-intent-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Change a Chat AI intent. Changes an intent (strategy) of a workspace's Chat AI. Every field is optional; omitted fields keep their value. A built-in intent accepts only color. dataFields replaces the whole list; an empty list removes them. version is optional: send the version you last read to fail with 409 if someone changed the intent since; omit it to update whatever is current. Chat AI uses the change immediately. → {id, version, kind, title, description, color, dataFields: [{dataField, instruction}], createdAt, createdBy, updatedAt, updatedBy} see: chat-ai-intent-get (current version).",
	},
	'chatAi.updatePersonality': {
		riskLevel: 'write',
		description:
			"[operation: chat-ai-personality-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Change a workspace's Chat AI Personality, including its icon, avatar and voice. Changes the Personality of a workspace's Chat AI: bot name, tone of voice, answer length, avatar mode, icon, avatar and voice. Every field is optional; omitted fields keep their value. The last write wins. Note: avatarConfig {avatarId, voiceId} replaces both: an omitted id resets it to the global default, so {} resets both. To change one, send the other's current id from chat-ai-personality-get. Ids come from chat-ai-avatar-list and chat-ai-voice-list Note: to set a custom icon, send either logoUrl (a public http/https URL; Edge downloads it: PNG, JPEG, GIF or WebP, max 5 MB) or logoContent (base64) with logoMediaType, not both. With an icon and no logoType, logoType becomes CustomLogo so the icon shows. The icon is stored first, then the other fields; if the second step fails, the new icon is stored but logoType is unchanged. → {botName, toneOfVoice, answerLength, avatarMode, logoType, logoUrl, avatarConfig: {avatarId, voiceId}} ⚠ changes show on the customer's website immediately see: chat-ai-personality-get (current values), chat-ai-avatar-list, chat-ai-voice-list, web-experience-company-logo-update (the company logo in the chat header, also the avatar with logoType BotLogo).",
	},
	'concierge.createRoutersConcierge': {
		riskLevel: 'destructive',
		description:
			'[operation: concierge-router-create] MUTATING — has external side effects Create a Concierge router and publish it live in one step. Creates a Concierge router and publishes it live in one step — there is no unpublished-draft state via the API. workspaceId must be a team workspace of this tenant (400 otherwise). The URL slug is derived from name on publish (there is no separate slug field). Triggers are a PRODUCT of optional kinds — set a webform (either form for a Chili-hosted form OR thirdPartyForm for an external form — mutually exclusive), inAppButton, and routerLink in any combination; supplying NONE auto-generates a minimal email-only Chili webform. A routerLink is what gives the router a shareable Router Link URL. branding and localizations are optional. Creating and publishing a router does NOT require a legacy per-user Concierge product licence — Concierge access is governed by the tenant\'s GBB tier (e.g. the Experiences tier includes it); to check a caller\'s entitlement read their tier and concierge/conciergeLive flags via user-read or user-find. - routing (req): ordered rules evaluated top-down, plus a required catch-all fallback. Each row\'s rule, when it matches, runs that row\'s `outcome`; the catch-all `outcome` runs when no row matches: {routes: [{ruleId, outcome}], catchAll: outcome} outcome (one of): {type: "Schedule", assignment, meetingTypeId, additionalMeetingTypeIds?, timeout?, crmActions?, redirectAfterBooking?} {type: "Redirect", url} {type: "ContactOptions", liveCall, bookMeeting?, timeoutMinutes?} {type: "CallRep", liveCall} Schedule assigns the lead and books a meeting type. assignment is {type: "Distribution", distributionId} (round-robin / ownership / whatever the distribution does), {type: "User", userId} (a specific host), {type: "UseAssignmentTable", ruleId, columnKey} or {type: "Owner"} (the record owner found by the row\'s ownership rule — only on a row whose ruleId is an ownership rule, 400 otherwise and on the catchAll). A row\'s path type follows its rule: an ownership rule makes an ownership path, whatever the assignment. meetingTypeId is the meeting type booked on this path; additionalMeetingTypeIds (opt) offers further meeting types on the same path (a group of options the guest picks from) — the booked set is meetingTypeId followed by them, in order. timeout (opt) {minutes, onTimeout, crmActions?} sets the no-show fallback; onTimeout is {type: "Landing"} or {type: "Url", url, delaySeconds?} (delaySeconds: how long the page shows before the redirect, 0 = at once); omit timeout for the default (10 min → Landing, no actions); crmActions?: the actions run when the timeout fires, same shapes as a Schedule\'s crmActions except no SalesforceCreateEvent / HubspotCreateEngagement / ConvertLead, plus {type: "Notify", slackChannel?} (Slack message to that channel, or to the path\'s assignee when omitted); at most one action of each type. crmActions (opt) is an ordered post-booking chain (ConvertLead is not accepted — Concierge does not execute it and rejects a router that carries it with 400 edge.router-action-unsupported; use a Distro router\'s convertLead), each {type: "AddToCampaign", campaignId, memberStatus} (add the matched Salesforce lead/contact to a campaign with that member status; find campaignId with campaign-list / campaign-search), {type: "SalesforceUpdateFields", contact:[{object,field,value}], lead:[{field,value}]} (write field values onto the matched Salesforce contact/lead), {type: "HubspotUpdateFields", contact:[{object,field,value}]} (write property values onto the matched HubSpot record), {type: "SalesforceUpsertRecord", settings:{noMatch,whenMatch}} (create/update the matched Salesforce lead/contact), or {type: "HubspotUpsertRecord", settings:{noMatch,whenMatch}} (create/update the matched HubSpot contact), {type: "SalesforceUpdateOwnership", contact:[{object,field}], lead:[{field}]} (set the record owner to the booked host), or {type: "HubspotUpdateOwnership", contact:[{object,field}]} (set the record owner to the booked host), {type: "SalesforceCreateEvent", relatedTo?, meetingCancellationBehavior?, guestsBehavior?} (create a Salesforce Event for the booked meeting; relatedTo links it to a CRM object — {type: "Account"|"Opportunity"|"Case"}, {type: "Campaign", campaignId}, {type: "ExplicitObject", id}, {type: "NoRelationNeeded"} or {type: "RelationDisabled"} — omit for no relation; meetingCancellationBehavior DeleteEvent|DoNothing; guestsBehavior CreateEvents|DoNothing), or {type: "HubspotCreateEngagement", relatedTo, owner?, meetingCancellationBehavior?} (create a HubSpot meeting engagement; relatedTo (req — HubSpot has no "no relation") {type: "Company"|"Deal"|"Ticket"}; owner Assignee|Booker). At most one action of each type per chain — a duplicated type is rejected (400); put all rows of one kind in a single action. A Slack Notify cannot be written here: the Concierge backend does not allow it after a booking (it may still appear on reads). redirectAfterBooking (opt) {url, forwardFormDataAsQueryParams?, delaySeconds?} sends the visitor to url after they book (the app\'s "Redirect To" step on the Scheduled path); forwardFormDataAsQueryParams appends the form values as query parameters (default false); delaySeconds is how long the booked page shows first, 0 = at once (default 5). Redirect sends the lead to a URL instead of booking. Every redirect URL (Redirect, timeout onTimeout, redirectAfterBooking) must be http(s) or scheme-less; other schemes such as javascript: are rejected (400). ruleId is required on every row; an always-match route is the catchAll. catchAll is required — the Concierge backend refuses to publish a router without one (the create is rolled back). Note: Concierge Live call flows: ContactOptions shows an options page where the visitor chooses to talk now (liveCall) or pick a time (bookMeeting); timeoutMinutes (opt, default 10) is how long the page waits. CallRep calls a rep directly, with no options page. liveCall is {assignment, meetingTypeId, additionalMeetingTypeIds?, pickUpTimeSeconds?, maximumCallAttempts?, callSuccess?, callMissed?}: assignment (same shape as Schedule\'s) is who the call rings; the meeting types are what the call is logged as; pickUpTimeSeconds (default 25) is how long it rings; maximumCallAttempts (default 1) how often it is tried. callSuccess (opt) {redirect?, crmActions?} runs after a connected call — redirect is {type: "OnPickUp"|"OnHangUp", url, forwardFormDataAsQueryParams?, delaySeconds?} (redirect when the rep answers / when the call ends), crmActions as on Schedule; omitted = nothing. callMissed (opt) runs when no rep picks up: {type: "ShowCalendar", calendar} shows a calendar, or {type: "Redirect", redirect?, crmActions?} runs crmActions (no SalesforceCreateEvent / HubspotCreateEngagement — there is no meeting) and sends the visitor to redirect {url, forwardFormDataAsQueryParams?, delaySeconds?} (omitted = the default landing page); omitted = ShowCalendar of the call\'s own assignment and meeting types. bookMeeting and calendar are {assignment, meetingTypeId, additionalMeetingTypeIds?, timeout?, crmActions?, redirectAfterBooking?} (as on Schedule); bookMeeting omitted = the liveCall\'s assignment and meeting types. Non-positive timeoutMinutes / pickUpTimeSeconds / maximumCallAttempts are rejected (400). - form (opt): the Chili-hosted guest form fields the lead fills in; MUST include the email field (PersonEmail) or the create is rejected. Omit for a default email-only form: [{dataField, label, description?, required?, hidden?}] Note: dataField is a CRM data-field reference — a default field name (e.g. PersonEmail, PersonFirstName) or a custom-field UUID; a made-up name is rejected (400). label is the field\'s display name; required toggles whether the guest must fill it. hidden (opt) is a PREFILLED value (a string) stored on the field but NOT shown to the guest — it is a value, not a show/hide flag; omit it for a normal visible field. - thirdPartyForm (opt): a THIRD-PARTY (external) webform — a form hosted on the customer\'s own website (e.g. an embedded HubSpot/Marketo form) that posts to Chili Piper; the mapping from each external form field name to a CP data field. MUST include the email field (PersonEmail). Mutually exclusive with form (a router has a single webform): [{formFieldName, dataField, label?}] Note: formFieldName is the external form field\'s submitted name (e.g. "0-1/email"); dataField is a CRM data-field reference (as for form); label (opt) is a display label for a programmatic field name. A third-party form\'s enrichment waterfall is not settable via the API (preserved if already configured in the Concierge app). - inAppButton (opt): an in-app-button trigger — the data fields the button collects; MUST include the email field (PersonEmail): [{dataField}] - routerLink (opt): a router-link trigger — gives the router a shareable Router Link URL; the fields its form collects; MUST include the email field (PersonEmail): [{dataField, label, required?, hidden?}] Note: dataField/label/required/hidden are as for form. A router-link field\'s enrichment waterfall is not settable via the API (preserved if already configured in the Concierge app). - branding (opt): the booking page\'s cover/heading/language — {coverImage?, headingText?, language?} - localizations (opt): per-language text overrides — {" ": {" ": " "}} - routingSteps (opt): ordered PRE-ROUTING steps run before the routes are evaluated — enrichment and spam-check. Each is one of: {type: "Enrichment", waterfalls: [{dataField, waterfallId}], timeoutSeconds?} {type: "SpamCheck", writeSpamScoreToDataField, onSpam} Note: Enrichment runs data waterfalls and writes each result into a CRM dataField (waterfalls must be non-empty); waterfallId is an opaque id passed through unvalidated; timeoutSeconds (opt) is a whole-second cap. SpamCheck scores the lead and, when writeSpamScoreToDataField is true, writes the spam score to the default spam data-field; onSpam is the outcome a spam-flagged lead follows — a route outcome of the same shape as a row\'s outcome (Schedule, Redirect, ContactOptions or CallRep). Steps run in the given order, before any row. At most one step of each type; when both are present SpamCheck must come first ([SpamCheck, Enrichment]) — a duplicate or the reverse order is rejected (400). → {id, workspaceId, name?, slug?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}, form?, thirdPartyForm?, inAppButton?, routerLink?, branding?, localizations?, routingSteps: [step]} Note: the returned routing is the lossy per-row summary (same shape as concierge-router-get), not the matrix you sent; form/thirdPartyForm/inAppButton/routerLink/branding/localizations/routingSteps echo the created config (same shape as concierge-router-get) ⚠ create is all-or-nothing: if the final publish step rejects the router, the router is deleted again and a typed 422 error with the backend reason is returned — nothing is left behind, so fix the request and retry ⚠ every userId the routing assigns (User assignment, Assign To a specific user) must be a user of this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-user-not-found) naming the userId is returned ⚠ every meetingTypeId, distributionId, ruleId and other referenced resource must exist in this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-resource-not-found) naming the resource kind and ids is returned ⚠ a UseAssignmentTable assignee must name an assignment-table rule and an output column of its table — the backend rejects any other at publish, the create/update is rolled back and a typed 400 (edge.router-assignment-table-assignee-invalid) naming the rule / column is returned see: concierge-list-routers (find a workspaceId), rule-list (find ruleIds), distribution-list (find distributionIds), user-find (find userIds), meeting-type-list (find meetingTypeIds), concierge-router-update (replace config afterwards).',
	},
	'concierge.deleteRoutersConcierge': {
		riskLevel: 'destructive',
		description:
			"[operation: concierge-router-delete] MUTATING — DESTRUCTIVE Delete a Concierge router by id. Deletes a Concierge router by id. - routerId (req): the router's id (path) ⚠ irreversible via API; any embeds or links pointing at this router stop working see: concierge-list-routers or concierge-router-get (confirm the id before deleting).",
	},
	'concierge.getRoutersConcierge': {
		riskLevel: 'read',
		description:
			'[operation: concierge-router-get] READ-ONLY Fetch one Concierge router\'s identity, routing summary and full config. Fetches one Concierge router: its identity, a lossy per-row summary of its routing, and its full-config dimensions (guest form, branding/cover, localizations). Call this before concierge-router-update to check routing.representable (whether a routing update full-replaces or overlays) and to see whether the webform is a Chili form (form) or a third-party form (thirdPartyForm). → {id, workspaceId, name?, slug?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}, form?, thirdPartyForm?, inAppButton?, routerLink?, branding?, localizations?, routingSteps: [step]} outcome (one of): {type: "Schedule", distributionId?, userId?, owner?, additionalAssignments?, meetingTypeId?, additionalMeetingTypeIds?, timeout?, crmActions?, redirectAfterBooking?} | {type: "Redirect", url?} | {type: "OwnerAssign"} | {type: "ContactOptions", liveCall?, bookMeeting?, meeting?, callSuccess?, callMissed?, meetingTypeIds?, timeoutMinutes?, meetingTimeout?, callMissedTimeout?} | {type: "CallRep", liveCall?, meetingTypeIds?} | {type: "CrmAction"} | {type: "Other", kind} form: {representable, fields: [{dataField, label, description?, required, hidden?}], readOnlyTriggers: [string]} thirdPartyForm: {fields: [{formFieldName, dataField, label?}]} inAppButton: {fields: [{dataField}]} routerLink: {fields: [{dataField, label, required, hidden?}]} branding: {coverImage?, headingText?, language?} localizations: {" ": {" ": " "}} step (one of): {type: "Enrichment", waterfalls: [{dataField, waterfallId}], timeoutSeconds?} | {type: "SpamCheck", writeSpamScoreToDataField, onSpam} | {type: "Unrepresentable", kind} Note: on a Schedule, crmActions is the readable post-booking chain — each {type: "ConvertLead"} (stored on older routers but NOT executed by Concierge), {type: "Notify", slackChannel?} (read-only; cannot be written), {type: "AddToCampaign", campaignId, memberStatus}, {type: "SalesforceUpdateFields", contact, lead}, {type: "HubspotUpdateFields", contact}, {type: "SalesforceUpsertRecord", settings}, {type: "HubspotUpsertRecord", settings}, {type: "SalesforceUpdateOwnership", contact, lead}, {type: "HubspotUpdateOwnership", contact}, {type: "SalesforceCreateEvent", relatedTo?, meetingCancellationBehavior?, guestsBehavior?}, or {type: "HubspotCreateEngagement", relatedTo?, owner?, meetingCancellationBehavior?}; a node Edge can\'t model appears as {type: "Other", kind} (and representable is false) instead of nulling the whole chain Note: on a Schedule, redirectAfterBooking {url, forwardFormDataAsQueryParams?, delaySeconds?} is the post-booking "Redirect To" step (where the visitor goes after booking); a redirect Edge can\'t model stays in crmActions as {type: "Other", kind} Note: on a Schedule, timeout is the no-show fallback {minutes, onTimeout?, crmActions} ("wait for prospect" on the Display Calendar node; crmActions are the actions run when it fires), null when the path has none; onTimeout is {type: "Landing"} or {type: "Url", url, delaySeconds?} (delaySeconds: whole seconds before the redirect), or null when the redirect has settings Edge can\'t express, e.g. forwarded form data or a sub-second delay (a minutes-only update keeps it). distributionId / userId (or ruleId + columnKey, or owner = true for the record owner) is the path\'s FIRST assignee; an app-built path can book several — additionalAssignments lists the rest, in order ({type: "Distribution", distributionId} | {type: "User", userId} | {type: "UseAssignmentTable", ruleId, columnKey} | {type: "Owner"}); concierge-router-update never drops them Note: a Schedule path may offer more than one meeting type — meetingTypeId is the first and additionalMeetingTypeIds (when present) holds the rest, in order; concierge-router-update round-trips the whole set (send them back verbatim to keep every option) Note: ContactOptions ("talk now or pick a time" options page) and CallRep (live call only) are Concierge Live call flows. liveCall and bookMeeting are the call and the book-a-meeting branch in the same shape concierge-router-create / -update take (see there); each is null when absent or when it uses settings Edge can\'t express (the router is then representable=false, but an update still overlays it). A ContactOptions also carries the lossy post-booking crmActions chains of its branches — meeting (book directly), callSuccess (after a connected call), callMissed (no answer), each null when that branch is absent — timeoutMinutes (how long the options page waits), meetingTimeout / callMissedTimeout ({minutes, onTimeout?, crmActions}, the Display Calendar no-show timeouts of the book-a-meeting / call-missed "show calendar" branches) and meetingTypeIds (the meeting types on the path). Note: the routing summary is lossy by design — it NAMES each row\'s outcome (including ones Edge can\'t itself produce, e.g. Redirect/CrmAction) so you can see what the router does even when it was built in the app Note: routing.representable is true only when the current routing — both the draft tree and the published tree — is exactly what Edge\'s create/update would have produced; then a routing update is a full replace. When false (a router built in the Concierge app), a routing update is still ACCEPTED but OVERLAID onto the existing tree — rows matched by ruleId, only the fields you send change, app-only config is preserved (see concierge-router-update); only routingSteps is rejected on such a router. A router that has no routing tree yet also reports representable=false, but an update setting routing on it is still accepted (nothing is destroyed). Note: form.representable is true when the router\'s webform is a Chili form (or absent) and false when it is a third-party form — then form.fields is empty and the mapping is surfaced under thirdPartyForm instead (a list of externalFieldName→dataField). Both a Chili form (via form) and a third-party form (via thirdPartyForm) are editable via concierge-router-update, and supplying either one converts a webform of the other kind. form.readOnlyTriggers is retained for compatibility but is now always empty. inAppButton/routerLink (when present) are the router\'s in-app-button / router-link triggers and ARE editable. branding/localizations are absent when unset. Note: routingSteps are the ordered pre-routing steps (enrichment, spam-check) run before the routes; an Enrichment/SpamCheck step is authored and round-trips via concierge-router-update, while an Unrepresentable step (a pre-routing node Edge can\'t model) is read-only and makes routing.representable false. see: concierge-list-routers (browse to find a routerId), concierge-router-update (replace routing/form/branding/localizations).',
	},
	'concierge.listCallLogs': {
		riskLevel: 'read',
		description:
			"[operation: concierge-call-logs] READ-ONLY List a Concierge router's phone-call flows over a time window. Lists a Concierge router's phone-call flows over a time window — each flow is one inbound routing that dialed one or more reps, with the per-rep call legs nested underneath. start/end are ISO-8601 and the window may span at most 30 days. Newest flows first. → [{flowId, routingId, routerId, routerName, totalCallDuration, createdAt, updatedAt, calls: [{userId, status, twilioCallSid, createdAt, updatedAt}]}] Note: status is one of MissingPhoneNumber, Queued, Ringing, InProgress, Completed, Busy, Failed, NoAnswer, Canceled see: concierge-list-routers (find routerId+workspaceId).",
	},
	'concierge.listLogs': {
		riskLevel: 'read',
		description:
			"[operation: concierge-logs] READ-ONLY Audit a Concierge router's routing decisions over a time window. Audits a Concierge router's routing decisions over a time window — who got routed where and whether actions succeeded. start/end are ISO-8601 and the window may span at most 30 days. → array of log entries, each with fields: id, status, trigger, assignments, triggeredAt, crmUrl, guestEmail, actionsStatus, sourceUrl, meetingId, routing, matchedPath (payload structure may change) see: concierge-list-routers (find routerId+workspaceId).",
	},
	'concierge.listRoutersConcierge': {
		riskLevel: 'read',
		description:
			'[operation: concierge-list-routers] READ-ONLY Browse Concierge routers to find their routerIds and slugs. Browses Concierge routers to discover routerIds and slugs. A Concierge router evaluates inbound lead data and routes it to teams/users via rules. Pass workspaceId to restrict to one workspace; omit it for the whole org. → {routers: [{router: {id (routerId), name, slug, formMapping, settings, routing, meta}, dataFields: [...], workspaceId}]} Note: routerId is at routers[N].router.id; slug is at routers[N].router.slug see: concierge-logs (audit decisions, needs routerId+workspaceId), concierge-route-by-slug (execute routing, needs slug).',
	},
	'concierge.route': {
		riskLevel: 'destructive',
		description:
			'[operation: concierge-route] MUTATING — has external side effects Run a Concierge router resolved from body context (no explicit slug). Runs a Concierge router without an explicit slug — the router is resolved from body context (options.router is required). Behaviorally identical to concierge-route-by-slug once resolved; prefer concierge-route-by-slug when you know the slug, since ambiguous resolution can error or route to the wrong router. Pass an interval to also get available startTimes for booking via concierge-schedule. - body (req): RoutingRequestBody; options.router (router slug) required for resolution; same options as concierge-route-by-slug - form: map of data-field name→value, e.g. {"PersonEmail": "jane@acme.com"}; same keys as concierge-route-by-slug - interval (opt): {startsAt, duration} — when provided, the response includes available startTimes for scheduling via concierge-schedule - meetingTypeOverride (opt): per-booking length override {meetingDurationOverride, beforeBufferDurationOverride, afterBufferDurationOverride, availabilityIncrementOverride}, each a duration string like "15 minutes"; slots and the booking (concierge-schedule) use the overridden length, bounds validated by the availability service → {routeId, routingLink, distributionIds, assignments, schedulingAllowed, timeoutInMS, timeoutRedirectUrl; when interval given and schedulingAllowed: schedulingData with meetingTypeRef, duration, locations, startTimes, failures} Note: use routeId as the {routingId} path parameter in concierge-schedule ⚠ routing session has TTL; if router resolution is ambiguous the call errors or routes to wrong router — prefer concierge-route-by-slug when slug is known see: concierge-list-routers (find slug), concierge-logs (audit after), concierge-schedule (book a slot).',
	},
	'concierge.routeBySlug': {
		riskLevel: 'destructive',
		description:
			'[operation: concierge-route-by-slug] MUTATING — has external side effects Run a Concierge router (by slug) against a lead and return a booking link. Runs a Concierge router (identified by slug) against a lead: evaluates the rules, creates a routing session, and returns a booking link to deliver to the lead. This is the slug-based entry point; use concierge-route when you only have body context. Pass an interval to also get available startTimes, then book one via concierge-schedule using the returned routeId. - body (req): RoutingRequestBody with lead data; key options fields: - options.id: prospect email/CRM ID - options.assignee: user slug (force assignment) - options.assigneeCrmId, accountId, opportunityId, caseId, objectId: Salesforce IDs - options.timezone: e.g. "America/New_York" - options.by: booker user slug - form: map of data-field name→value, e.g. {"PersonEmail": "jane@acme.com"}; use the data-field name of each router form field (concierge-router-get), not a label like "email"; smart-parameter aliases and a third-party form\'s mapped field names also work; other keys are ignored - interval (opt): {startsAt, duration} — when provided, the response includes available startTimes for scheduling via concierge-schedule - meetingTypeOverride (opt): per-booking length override {meetingDurationOverride, beforeBufferDurationOverride, afterBufferDurationOverride, availabilityIncrementOverride}, each a duration string like "15 minutes"; slots and the booking (concierge-schedule) use the overridden length, bounds validated by the availability service → {routeId, routingLink, distributionIds, assignments, schedulingAllowed, timeoutInMS, timeoutRedirectUrl; when interval given and schedulingAllowed: schedulingData with meetingTypeRef, duration, locations, startTimes, failures} Note: use routeId as the {routingId} path parameter in concierge-schedule ⚠ routing session has a TTL — deliver routingLink to lead promptly; no meeting booked until lead completes scheduling see: concierge-list-routers (find slug), concierge-logs (audit after), concierge-route (slugless variant), concierge-schedule (book a slot using routeId).',
	},
	'concierge.schedule': {
		riskLevel: 'destructive',
		description:
			"[operation: concierge-schedule] MUTATING — has external side effects Book a meeting at a start time returned by a prior concierge-route call. Books a meeting for a lead at one of the startTimes returned by a prior concierge-route-by-slug / concierge-route call — which must have been run with an interval. Pass that call's routeId as routingId. - body (req): startTime (ISO-8601 from startTimes in routing response), optional location override, optional additionalGuests — array of {email, required?} (required defaults to true; set false to invite as an optional attendee), each added to the calendar invite as an external attendee Note: additionalGuests are invited by email only — their calendar availability is NOT checked (only the routed assignees' is). → {meetingId} ⚠ routing session expires after TTL — call promptly after routing see: concierge-route-by-slug (run routing with interval to get routeId + startTimes).",
	},
	'concierge.updateRoutersConcierge': {
		riskLevel: 'destructive',
		description:
			'[operation: concierge-router-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Edit a Concierge router and republish it live. Edits a Concierge router and republishes it live. Only the fields you supply change; omitted fields (and config dimensions Edge doesn\'t model, e.g. router-link enrichment waterfalls and CRM-upsert settings) are preserved. Supplying name re-derives the URL slug. Each dimension you send is a full replace, except branding which merges per sub-field and routing on an app-built router which is overlaid (see below). Triggers are a product of optional kinds: a webform (form OR thirdPartyForm — mutually exclusive), inAppButton, and routerLink each replace only their own kind — writing one never destroys the others. Call concierge-router-get first to inspect the current config. - routing (opt): when present, sets the routing matrix; when omitted, the current routing is kept. Each row\'s rule, when it matches, runs that row\'s `outcome`; the catch-all `outcome` runs when no row matches. Each outcome is a PATCH of the existing path with the same ruleId (or of the catch-all): a Schedule field you omit keeps that path\'s current value, so e.g. {type: "Schedule", timeout: {minutes: 8, onTimeout: {type: "Landing"}}} changes only the no-show timeout ("wait for prospect"). A row with no existing Schedule path to patch (new ruleId, or a path that is currently another outcome) needs assignment and meetingTypeId: {routes: [{ruleId, outcome}], catchAll?: outcome} outcome (one of): {type: "Schedule", assignment?, meetingTypeId?, additionalMeetingTypeIds?, timeout?: {minutes?, onTimeout?, crmActions?}, crmActions?, redirectAfterBooking?} {type: "ContactOptions", liveCall?, bookMeeting?, timeoutMinutes?, meetingTimeout?: {minutes?, onTimeout?, crmActions?}, callMissedTimeout?: {minutes?, onTimeout?, crmActions?}} {type: "CallRep", liveCall} {type: "Redirect", url} Schedule assigns the lead and books a meeting type. assignment is {type: "Distribution", distributionId}, {type: "User", userId}, {type: "UseAssignmentTable", ruleId, columnKey} or {type: "Owner"} (the record owner found by the row\'s ownership rule — only on a row whose ruleId is an ownership rule, 400 otherwise and on the catchAll). A row\'s path type follows its rule: an ownership rule makes an ownership path, whatever the assignment. meetingTypeId is the meeting type booked on this path; additionalMeetingTypeIds (opt) offers further meeting types on the same path (a group of options). timeout (opt) {minutes, onTimeout} sets the no-show fallback; onTimeout is {type: "Landing"} or {type: "Url", url, delaySeconds?} (delaySeconds: how long the page shows before the redirect, 0 = at once); omit timeout (or any of its fields) to keep the path\'s current value — {minutes: 8} changes only the wait and keeps the redirect and actions (a newly built path defaults to 10 min → Landing); timeout.crmActions (opt) replaces the actions ([] removes them; omit to keep): the actions run when the timeout fires, same shapes as a Schedule\'s crmActions except no SalesforceCreateEvent / HubspotCreateEngagement / ConvertLead, plus {type: "Notify", slackChannel?} (Slack message to that channel, or to the path\'s assignee when omitted); at most one action of each type. crmActions (opt) is an ordered post-booking chain, each {type: "ConvertLead"} (not accepted — Concierge does not execute it and rejects a router that carries it with 400 edge.router-action-unsupported; remove it and use a Distro router\'s convertLead), {type: "AddToCampaign", campaignId, memberStatus} (add the matched Salesforce lead/contact to a campaign with that member status; find campaignId with campaign-list / campaign-search), {type: "SalesforceUpdateFields", contact:[{object,field,value}], lead:[{field,value}]} (write field values onto the matched Salesforce contact/lead), {type: "HubspotUpdateFields", contact:[{object,field,value}]} (write property values onto the matched HubSpot record), {type: "SalesforceUpsertRecord", settings:{noMatch,whenMatch}} (create/update the matched Salesforce lead/contact), or {type: "HubspotUpsertRecord", settings:{noMatch,whenMatch}} (create/update the matched HubSpot contact), {type: "SalesforceUpdateOwnership", contact:[{object,field}], lead:[{field}]} (set the record owner to the booked host), or {type: "HubspotUpdateOwnership", contact:[{object,field}]} (set the record owner to the booked host), {type: "SalesforceCreateEvent", relatedTo?, meetingCancellationBehavior?, guestsBehavior?} (create a Salesforce Event for the booked meeting; relatedTo links it to a CRM object — {type: "Account"|"Opportunity"|"Case"}, {type: "Campaign", campaignId}, {type: "ExplicitObject", id}, {type: "NoRelationNeeded"} or {type: "RelationDisabled"} — omit for no relation; meetingCancellationBehavior DeleteEvent|DoNothing; guestsBehavior CreateEvents|DoNothing), or {type: "HubspotCreateEngagement", relatedTo, owner?, meetingCancellationBehavior?} (create a HubSpot meeting engagement; relatedTo (req — HubSpot has no "no relation") {type: "Company"|"Deal"|"Ticket"}; owner Assignee|Booker). At most one action of each type per chain — a duplicated type is rejected (400); put all rows of one kind in a single action. A Slack Notify cannot be written here: the Concierge backend does not allow it after a booking (it may still appear on reads). redirectAfterBooking (opt) {url, forwardFormDataAsQueryParams?, delaySeconds?} sends the visitor to url after they book (the app\'s "Redirect To" step on the Scheduled path); forwardFormDataAsQueryParams appends the form values as query parameters (default false); delaySeconds is how long the booked page shows first, 0 = at once (default 5). Redirect sends the lead to a URL instead of booking. Every redirect URL (Redirect, timeout onTimeout, redirectAfterBooking) must be http(s) or scheme-less; other schemes such as javascript: are rejected (400). ruleId is required on every row; an always-match route is the catchAll. routes may be empty (then only the catchAll applies). Note: omitted Schedule fields keep the path\'s values — assignment (the path\'s assignees), meetingTypeId + additionalMeetingTypeIds (both omitted keeps the whole set; meetingTypeId alone drops the extra ones), timeout, crmActions, redirectAfterBooking (send redirectAfterBooking: null to remove the post-booking redirect). On a path with several assignees, sending an assignment already on the path keeps all of them unchanged; a different one replaces only the first (the others stay). To set the whole list, also send additionalAssignments (opt, same shape as assignment): the assignees after the first become exactly that list ([] leaves only the first); assignees already on the path keep their required flag. ContactOptions and CallRep (Concierge Live; shapes as in concierge-router-create) patch an existing path of the same kind: liveCall is a patch {assignment?, meetingTypeId?, additionalMeetingTypeIds?, pickUpTimeSeconds?, maximumCallAttempts?, callSuccess?, callMissed?} where each omitted field keeps its value and callSuccess / callMissed replace that whole branch; bookMeeting is a patch shaped like a Schedule patch {assignment?, meetingTypeId?, additionalMeetingTypeIds?, timeout?, crmActions?, redirectAfterBooking?}; timeoutMinutes sets the options-page wait; meetingTimeout / callMissedTimeout patch only the no-show timeouts of the book-a-meeting / call-missed "show calendar" calendars (400 if that calendar is absent, or if bookMeeting.timeout / liveCall.callMissed is sent too); everything else on the call flow is kept. A path that is not of that kind yet is built fresh and then needs liveCall with assignment and meetingTypeId (400 otherwise). Note: on a representable router (routing.representable=true) routes is the full row set — rows you leave out are removed and the order is yours. On an app-built router (routing.representable=false) routing is OVERLAID: each row patches the existing rule with that ruleId, rows you don\'t send are kept unchanged, a row with an unknown ruleId is appended before the catch-all, and app-only config on each path (extra assignees, host, invite / notification settings, custom timeout redirects, CRM nodes Edge can\'t model) is preserved. Note: catchAll is OPTIONAL on update — omit it to keep the router\'s current catch-all unchanged (a targeted edit of the rows only), including keeping a router that has no catch-all catch-all-less. Supply it to replace (or add) the catch-all outcome. - form (opt): when present, fully REPLACES the webform with a Chili form built from these fields (the in-app-button / router-link triggers, if any, are preserved); MUST include the email field (PersonEmail). If the router\'s current webform is a third-party form this CONVERTS it to a Chili form. Mutually exclusive with thirdPartyForm. Omit to keep the current webform: [{dataField, label, description?, required?, hidden?}] Note: dataField is a CRM data-field reference — a default field name (e.g. PersonEmail, PersonFirstName) or a custom-field UUID; a made-up name is rejected (400). label is the field\'s display name; required toggles whether the guest must fill it. hidden (opt) is a PREFILLED value (a string) stored on the field but NOT shown to the guest — it is a value, not a show/hide flag; omit it for a normal visible field. - thirdPartyForm (opt): when present, fully REPLACES the webform with a THIRD-PARTY (external) form — the mapping from each external form field name to a CP data field; MUST include the email field (PersonEmail). If the router\'s current webform is a Chili form this CONVERTS it to a third-party form. Mutually exclusive with form. Omit to keep the current webform: [{formFieldName, dataField, label?}] Note: formFieldName is the external form field\'s submitted name (e.g. "0-1/email"); dataField/label are as for form. An existing per-field enrichment waterfall is preserved (matched by formFieldName) across the replace, as is the automapped container URL; neither is settable via the API. - inAppButton (opt): when present, fully REPLACES the in-app-button trigger\'s fields (the form/router-link triggers, if any, are preserved); MUST include the email field (PersonEmail). Omit to keep the current button: [{dataField}] - routerLink (opt): when present, fully REPLACES the router-link trigger\'s fields (the form/in-app-button triggers, if any, are preserved); MUST include the email field (PersonEmail). Omit to keep the current link: [{dataField, label, required?, hidden?}] Note: a router-link field\'s enrichment waterfall is not settable via the API; an existing one is preserved (matched by dataField) across the replace. - branding (opt): the cover/heading/language. Merged PER SUB-FIELD: a sub-field you supply is replaced; one you omit is PRESERVED (so a partial {headingText} does not wipe coverImage/language). localizations are preserved. To clear a sub-field entirely, edit the router in the Concierge app. — {coverImage?, headingText?, language?} - localizations (opt): when present, fully REPLACES the per-language overrides (preserving branding) — {" ": {" ": " "}} - routingSteps (opt): when present, fully REPLACES the router\'s PRE-ROUTING steps (enrichment, spam-check); an empty list clears them; omit to keep the current steps. Same step shapes as concierge-router-create. → {id, workspaceId, name?, slug?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}, form?, thirdPartyForm?, inAppButton?, routerLink?, branding?, localizations?, routingSteps: [step]} Note: the returned routing is the lossy per-row summary (same shape as concierge-router-get), not the matrix you sent ⚠ full-replace + publishes live immediately: supplying routing/form/thirdPartyForm/inAppButton/routerLink/localizations/routingSteps replaces that ENTIRE dimension, not a partial merge (exceptions: branding merges per sub-field, and routing on an app-built router is overlaid — see above) ⚠ routingSteps is REJECTED (409) when the router\'s routing isn\'t representable (routing.representable=false — advanced routing built in the Concierge app, e.g. owner-assign, contact-options, multiple assignees, CRM nodes Edge can\'t model (e.g. a post-booking Slack Notify), or a pre-routing step Edge can\'t model): replacing its app-built steps would destroy them. routing is still accepted on such a router (overlaid in place, preserving the existing steps and app-only config). ⚠ form and thirdPartyForm are mutually exclusive (a router has a single webform) — supplying both is rejected (400). Supplying form on a third-party-webform router (or thirdPartyForm on a Chili-webform router) CONVERTS the webform to the supplied kind, replacing the previous mapping. branding/localizations are always accepted. A name-only update always succeeds. ⚠ every update publishes the router\'s current DRAFT — if the draft carries unpublished edits made in the Concierge app, those go live as a side effect, even on a name-only patch ⚠ if the final publish step rejects the update, the previous draft is restored (the router is unchanged) and a typed 422 error with the backend reason is returned — fix the request and retry ⚠ every userId the routing assigns (User assignment, Assign To a specific user) must be a user of this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-user-not-found) naming the userId is returned ⚠ every meetingTypeId, distributionId, ruleId and other referenced resource must exist in this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-resource-not-found) naming the resource kind and ids is returned ⚠ a UseAssignmentTable assignee must name an assignment-table rule and an output column of its table — the backend rejects any other at publish, the create/update is rolled back and a typed 400 (edge.router-assignment-table-assignee-invalid) naming the rule / column is returned see: concierge-router-get (check routing.representable / form.representable, and read the current rows\' ruleIds and timeouts, before editing), rule-list (find ruleIds), distribution-list (find distributionIds), user-find (find userIds), meeting-type-list (find meetingTypeIds).',
	},
	'conciergeFolders.create': {
		riskLevel: 'write',
		description:
			'[operation: concierge-folder-create] MUTATING Create a concierge router folder in a workspace. Creates a concierge router folder (asset group) in the workspace. The folder starts empty; assign concierge router items to it with concierge-folder-move / concierge-folder-move-bulk. → {id, name, displayOrder, itemCount: 0, revision} see: concierge-folder-move (assign a concierge router to the new folder), concierge-folder-list (list folders).',
	},
	'conciergeFolders.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: concierge-folder-delete] MUTATING — DESTRUCTIVE Delete a concierge router folder; its members become ungrouped. Deletes a concierge router folder. Member concierge router items are not deleted — they are detached (moved to ungrouped). Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it via concierge-folder-list right before calling). → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. ⚠ revision conflict = re-fetch via concierge-folder-list and retry see: concierge-folder-list (get a fresh folderId+revision immediately before calling).',
	},
	'conciergeFolders.list': {
		riskLevel: 'read',
		description:
			'[operation: concierge-folder-list] READ-ONLY List the concierge router folders in a workspace. Lists the concierge router folders (asset groups) in a workspace, ordered by display order. Use this to discover folderIds and grab a fresh revision before renaming or deleting a folder. → [{id, name, displayOrder, itemCount, revision}] Note: HTTP and CLI return the bare array; the MCP tool wraps it as {items: [...]}. ⚠ call immediately before concierge-folder-rename / concierge-folder-delete to get a fresh revision — a stale revision causes a conflict error see: concierge-folder-create (add a folder), concierge-folder-move (assign a concierge router to a folder).',
	},
	'conciergeFolders.moveMove': {
		riskLevel: 'write',
		description:
			'[operation: concierge-folder-move] MUTATING — DESTRUCTIVE Assign one concierge router to a folder, or clear its folder membership. Assigns one concierge router to a folder, or clears its folder membership when folderId is omitted (null) — last-write-wins. → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. see: concierge-folder-list (find a folderId), concierge-folder-move-bulk (assign many concierge router items at once).',
	},
	'conciergeFolders.rename': {
		riskLevel: 'write',
		description:
			'[operation: concierge-folder-rename] MUTATING — DESTRUCTIVE Rename a concierge router folder. Renames a concierge router folder. Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it via concierge-folder-list right before calling). → {id, name, displayOrder, itemCount, revision} ⚠ revision conflict = re-fetch via concierge-folder-list and retry see: concierge-folder-list (get a fresh folderId+revision immediately before calling).',
	},
	'conciergeFolders.updateMoveBulk': {
		riskLevel: 'write',
		description:
			'[operation: concierge-folder-move-bulk] MUTATING — DESTRUCTIVE Assign many concierge router items to a folder in one request. Assigns multiple concierge router items to a folder, or clears their folder membership when folderId is omitted (null), in one request — last-write-wins. → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. see: concierge-folder-list (find a folderId), concierge-folder-move (assign a single concierge router).',
	},
	'crm.cancelCancel': {
		riskLevel: 'destructive',
		description:
			'[operation: crm-cancel-post] MUTATING — DESTRUCTIVE, has external side effects Cancel the meeting linked to a CRM event (v2 POST API). Cancels the Chili Piper meeting linked to a CRM event (v2 POST variant) — the CRM-keyed twin of meeting-cancel-post. Resolves the CRM id (15- or 18-char Salesforce EventId or equivalent) to its meeting, cancels it, and returns the updated meeting record. → {data: {meetingId, meetingStatus: "Canceled", ...}} ⚠ irreversible; may email attendees; 404 if the CRM id has no linked meeting see: crm-get (verify before/after), meeting-cancel-post (if CP meetingId already known), crm-cancel (v1 GET variant).',
	},
	'crm.createNoshow': {
		riskLevel: 'destructive',
		description:
			'[operation: crm-noshow-post] MUTATING — has external side effects Mark the meeting linked to a CRM event as no-show (v2 POST API). Marks the Chili Piper meeting linked to a CRM event as no-show (v2 POST variant) — the CRM-keyed twin of meeting-noshow-post. Resolves the CRM id (15- or 18-char Salesforce EventId or equivalent) to its meeting, marks it as no-show, and returns the updated meeting record. → {data: {meetingId, meetingStatus: "Active", extendedMeetingStatus: "NoShow", noShowStatus: "DidNotShow", ...}} ⚠ revert with meeting-showed-post; may trigger CRM/notification workflows; 404 if the CRM id has no linked meeting see: crm-get (verify before/after), meeting-noshow-post (if CP meetingId already known), crm-noshow (v1 GET variant).',
	},
	'crm.get': {
		riskLevel: 'read',
		description:
			'[operation: crm-get] READ-ONLY Look up the Chili Piper meeting linked to a CRM event and return its record. Looks up the Chili Piper meeting linked to a CRM event and returns its full record — the CRM-keyed twin of meeting-get, handy when you only hold a Salesforce id. Accepts a 15- or 18-char Salesforce EventId or equivalent; the returned linkedCrmEventIds shows every CRM record tied to the meeting. → {meetingId, status, attendees, assignedUserId, workspaceId, scheduledAt, createdAt, linkedCrmEventIds} see: crm-cancel/noshow (change status), crm-activity (admin URL), meeting-get (if CP meetingId already known).',
	},
	'crm.getActivity': {
		riskLevel: 'read',
		description:
			'[operation: crm-activity] READ-ONLY Get the admin-UI deep link for the meeting linked to a CRM event. Returns the admin-UI deep link for the Chili Piper meeting linked to a CRM event — the CRM-keyed twin of meeting-activity, for jumping from a Salesforce record straight to the meeting\'s activity page. Accepts a 15- or 18-char Salesforce EventId or equivalent. → {url: "https://{subdomain}.chilipiper.{tld}/fire/admin/workspaces/{workspaceId}/reporting/meetings-activity/{meetingId}"} see: meeting-activity (if CP meetingId already known).',
	},
	'dataFields.create': {
		riskLevel: 'write',
		description:
			'[operation: data-field-create] MUTATING Create a custom data field and publish it. Creates a new custom data field and publishes it in a single call — the underlying draft/publish steps are handled internally. Request body: {label, description?, objectType: "Person"|"Company"|"DeanonymizedCompany"|"DeanonymizedPerson", dataType, mappings?: [...], smartParameters?: ["email", ...]} → {reference, objectType, label, dataType, mappings: [...], smartParameters: [...]} Note: dataType list variants (Picklist/RadioButton/Checkbox) require a non-empty values list. smartParameters are lowercase slugs, each unique across the tenant\'s fields. see: data-field-update (edit it), data-field-set-smart-parameters (change aliases), data-field-list (find references).',
	},
	'dataFields.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: data-field-delete] MUTATING — DESTRUCTIVE Delete a custom data field. Deletes a custom data field by reference. Returns 204 No Content on success. Only custom fields can be deleted — default/internal references are rejected. → {} ⚠ irreversible via API see: data-field-get (confirm the field before deleting).',
	},
	'dataFields.get': {
		riskLevel: 'read',
		description:
			"[operation: data-field-get] READ-ONLY Fetch one data field by reference. Fetches one data field by its reference (a custom field's UUID, or a default/internal field's stable name). → {reference, objectType, label, dataType, mappings: [...], smartParameters: [...]} see: data-field-list (find references).",
	},
	'dataFields.list': {
		riskLevel: 'read',
		description:
			'[operation: data-field-list] READ-ONLY List the tenant\'s data fields (custom, default and internal), optionally filtered. Lists the tenant\'s data fields — custom, default and internal — each with its reference, object type, label, value type and per-CRM mappings. With no filter, returns every field. Optional filters (combined with AND; values in one list combine with OR): name (case-insensitive substring of the label), references, objectTypes, dataTypes (the dataType `type`, e.g. Picklist, Email). → [{reference, objectType: "Person"|"Company"|"DeanonymizedCompany"|"DeanonymizedPerson", label, dataType, mappings: [...], smartParameters: [...]}] Note: reference is a UUID for custom fields, or a stable name for default/internal fields. Only custom fields can be created, updated or deleted; smart parameters can be set on any field. see: data-field-get (one by reference), data-field-create (add a custom field).',
	},
	'dataFields.update': {
		riskLevel: 'write',
		description:
			'[operation: data-field-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Edit a custom data field and republish. Patches a custom data field, then republishes it. Every field is optional; send only what you want to change and omitted fields keep their current value. Only custom fields can be updated. {label?, description?, objectType?, dataType?, mappings?: [...]} → {reference, objectType, label, dataType, mappings: [...], smartParameters: [...]} Note: this patch does not touch smart parameters; use data-field-set-smart-parameters to change them. see: data-field-get (check the current field before patching), data-field-set-smart-parameters (change aliases).',
	},
	'dataFields.updateSmartParameters': {
		riskLevel: 'write',
		description:
			'[operation: data-field-set-smart-parameters] MUTATING — DESTRUCTIVE, IDEMPOTENT Replace a data field\'s smart parameters (URL-parameter aliases). Replaces the smart parameters (URL-parameter aliases) of a data field, identified by reference. Smart parameters are the lowercase slugs a booking/concierge link can carry as ? = to pre-fill the field. Send the complete desired set; the previous set is replaced. Works for custom, default AND internal fields (unlike update, which is custom-only). Request body: {smartParameters: ["email", "linkedin_email"]} → {reference, objectType, label, dataType, mappings: [...], smartParameters: [...]} Note: each value must be a lowercase slug matching [-0-9a-z_]+ and unique across the tenant\'s data fields; a duplicate is rejected. Send an empty list to clear all. see: data-field-get (inspect current smart parameters).',
	},
	'distributionGroup.get': {
		riskLevel: 'read',
		description:
			"[operation: distribution-group-get] READ-ONLY Read one distribution group with its members. Returns one distribution group with the members it combines: round robins (distribution id and name) and ownership teams (team ids). A rep's booking or assignment in one member counts towards the rep's place in the other members too. Read-only. → {id, name, workspaceId, assignmentType, roundRobins: [{distributionId, name}], teams: [teamId]} ⚠ unknown groupId → 404; a group in a workspace you may not read → refused see: distribution-group-list (find groupId), distribution-list-put and distribution-history-list (per-member numbers), team-list-put (team details).",
	},
	'distributionGroup.list': {
		riskLevel: 'read',
		description:
			'[operation: distribution-group-list] READ-ONLY List the distribution groups of a workspace. Lists the distribution groups of one workspace. A distribution group combines round robins (distributions) and ownership teams: a rep\'s booking or assignment in one member counts towards the rep\'s place in the other members too. Pass the target `workspaceId` (from workspace-list). Read-only. → [{id, name, workspaceId, assignmentType ("Record"|"Meeting"|"Conversation"), roundRobinCount, teamCount}] see: distribution-group-get (members), distribution-list-put and distribution-history-list (per-member numbers).',
	},
	'distributionHistory.list': {
		riskLevel: 'read',
		description:
			'[operation: distribution-history-list] READ-ONLY List Distribution History — the per-assignment trail of who was next-up, who was assigned, and who booked. The Distribution History assignment trail for a workspace: one entry per routed record or booked meeting, the same data shown in the in-product Distribution History view. Use it to audit round-robin fairness — e.g. how often the next-up rep is skipped when a booker manually picks a different rep. Each entry is a flat record. For skip analysis compare these three: - `distributionUserId` — the rep the distribution/round-robin selected (the "next up" rep). - `hostId` — who actually got the meeting (the host). - `bookerId` — who booked the meeting. A booker picking someone other than the next-up rep is a skip. Other fields: `assignmentType` (Meeting/Record), `origin` (the product feature, e.g. DistroRouting, HandoffRouting, ConciergeRouting, RoundRobinLink — same values the `origin` filter accepts), `status`, `eventTypes`, `routerId`, `teamId`, `distributionId`, `updatedBy` (the caller who made the change), `recordName`/`recordUrl` (records only), `timestamp`. Filter with `workspace` (required), `assignmentType` (Meeting/Record), `product`, `origin`, `router`, `route`, `rule`, `ruleCategory`, `team`, `user`, `distribution`, `notNull`, `eventTypes`, plus the required `since` and optional `until` time window. Results are ordered by timestamp. ⚠ `assignmentType` and `origin` are matched case-insensitively against the known values; an unrecognised value (e.g. a typo) is ignored rather than rejected, which widens the results — check spelling if you get more than you expect. → [{assignmentId, assignmentType, origin, workspaceId, timestamp, status, eventTypes, routerId, teamId, distributionId, distributionUserId, hostId, bookerId, updatedBy, recordName, recordUrl}].',
	},
	'distributions.create': {
		riskLevel: 'destructive',
		description:
			'[operation: distribution-update-v3] MUTATING — DESTRUCTIVE, IDEMPOTENT Overwrite a distribution\'s full config and publish it (preferred update). Overwrites a distribution\'s full config and publishes immediately — the preferred update path (v1 distribution-update lacks assignmentTypeConfig, capping, and teamId). Full REPLACE, not a merge: `weights` (userId→weight), `manualCalibration`, and `capping` each supersede all existing values, so omitted assignees drop to weight 0 — send the complete desired maps. `resetDistribution` (default false) zeroes counters first; `teamId` moves the distribution to another team, effective immediately. - assignmentTypeConfig (opt): discriminated by `type`: {type: "Record", handling: {type: "WorkingHours"}|{type: "Strict"}} {type: "Meeting", handling: {type: "Flexible", reassignmentType: "SameUser"|"AnyTeamMember", allowPickingAssignee: bool} |{type: "Strict", hideAssignee: bool}, limits: {type: "MeetingLimitUnset"} |{type: "MeetingLimitSet", userCaps: [{userId, limit}], resetPeriodicity: }} {type: "Conversation"} - capping (opt): {userCaps: [{userId, limit}], resetPeriodicity: } - reset shapes: two different models are both named Daily/Weekly/Monthly; do not mix their fields: meeting-limit reset — only for limits.resetPeriodicity of a Meeting config (same shape as availability meeting limits): {type: "Daily", every, startsOn (YYYY-MM-DD), resetLocalTime (HH:MM), timezone} {type: "Weekly", every, startsOn, resetDayOfWeek ("MONDAY".."SUNDAY"), timezone} {type: "Monthly", every, startsOn, resetDay (1-28), timezone} assignment-cap reset — only for capping.resetPeriodicity: {type: "HourlyRolling"}|{type: "Daily", timeZone}|{type: "Weekly", timeZone, dayOfWeek (1-7)}|{type: "Monthly", timeZone} Note: every = reset every N days/weeks/months, counted from startsOn. Casing differs: timezone (meeting limit) vs timeZone (assignment cap). → {} ⚠ replace semantics (omitted assignees → weight 0); live immediately see: distribution-list (get distributionId and verify after), team-list (find teamId).',
	},
	'distributions.createAdjust': {
		riskLevel: 'destructive',
		description:
			'[operation: distribution-adjust-v3] MUTATING — DESTRUCTIVE Nudge a distribution by per-user deltas and publish it (preferred adjust). Nudges a distribution and publishes immediately, MERGING rather than replacing — the preferred adjust path (v1 distribution-adjust lacks assignmentTypeConfig and teamId). `weights` and `manualCalibration` are per-userId DELTAS added to current values; assignees you omit are untouched. Use this to tweak a live distribution without restating its whole config; use distribution-update-v3 to overwrite. `resetDistribution` (default false) zeroes counters first; `teamId` moves the distribution to another team, effective immediately. - assignmentTypeConfig (opt): discriminated by `type` (see distribution-update-v3 for full structure): {type: "Record", handling: {type: "WorkingHours"}|{type: "Strict"}} {type: "Meeting", handling: {type: "Flexible"|"Strict", ...}, limits: {type: "MeetingLimitUnset"}|{type: "MeetingLimitSet", ...}} {type: "Conversation"} → {} ⚠ live immediately see: distribution-list (get distributionId and verify after), team-list (find teamId), distribution-update-v3 (assignmentTypeConfig full structure).',
	},
	'distributions.createPost': {
		riskLevel: 'destructive',
		description:
			'[operation: distribution-create] MUTATING Create and publish a distribution — a reusable assignment pool for routing. Creates and immediately publishes a distribution — a reusable assignment pool that routing rules and round-robin scheduling links reference. `name` is required: a nameless distribution is a legacy (v1) one that never appears in distribution-list and cannot be used until named. `assignmentTypeConfig` fixes what it distributes (records, meetings, or conversations). Tune weights/caps afterwards with distribution-update-v3 or distribution-adjust-v3. - assignmentTypeConfig (req): discriminated by `type`: {type: "Record", handling: {type: "WorkingHours"}|{type: "Strict"}} {type: "Meeting", handling: {type: "Flexible", reassignmentType: "SameUser"|"AnyTeamMember", allowPickingAssignee: bool} |{type: "Strict", hideAssignee: bool}, limits: {type: "MeetingLimitUnset"} |{type: "MeetingLimitSet", userCaps: [{userId, limit}], resetPeriodicity: }} {type: "Conversation"} - weights (opt): [{userId, weight}]; manualCalibration (opt): [{userId, count}] - capping (opt): {userCaps: [{userId, limit}], resetPeriodicity: } - reset shapes: two different models are both named Daily/Weekly/Monthly; do not mix their fields: meeting-limit reset — only for limits.resetPeriodicity of a Meeting config (same shape as availability meeting limits): {type: "Daily", every, startsOn (YYYY-MM-DD), resetLocalTime (HH:MM), timezone} {type: "Weekly", every, startsOn, resetDayOfWeek ("MONDAY".."SUNDAY"), timezone} {type: "Monthly", every, startsOn, resetDay (1-28), timezone} assignment-cap reset — only for capping.resetPeriodicity: {type: "HourlyRolling"}|{type: "Daily", timeZone}|{type: "Weekly", timeZone, dayOfWeek (1-7)}|{type: "Monthly", timeZone} Note: every = reset every N days/weeks/months, counted from startsOn. Casing differs: timezone (meeting limit) vs timeZone (assignment cap). → {distributionId} see: team-list (find teamId), distribution-list (verify after).',
	},
	'distributions.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: distribution-delete] MUTATING — DESTRUCTIVE Permanently delete a distribution. Permanently (hard) deletes a distribution. Uses HTTP DELETE on the same path as distribution-update (DELETE /v1/org/distribution/{distributionId}) — there is no separate /delete path. Deletion does NOT cascade: fix referencing routing rules and round-robin scheduling links yourself first, or they dangle. → {} ⚠ irreversible; routing rules referencing this distributionId become dangling — audit and update/delete them first; round-robin scheduling links pointing to it become broken — no cascade cleanup see: distribution-list (confirm id), rule-list (find referencing rules to fix first), scheduling-link-list-round-robin (find affected links).',
	},
	'distributions.getWorkspaceSettings': {
		riskLevel: 'read',
		description:
			'[operation: distribution-workspace-settings-get] READ-ONLY Read a workspace\'s round-robin distribution (fairness/leveling) settings. Returns the workspace-level round-robin settings that shape the fairness/leveling equation applied on top of each distribution\'s per-user weights and calibration. These knobs are shared by every distribution in the workspace, so an analysis skill should read them before reasoning about how assignments are balanced (otherwise it may misassume the leveling rules). Reflects the published (live) settings only. Pass the target `workspaceId` (from workspace-list). → {calibrateVacation, creditBackCancelled, creditBackNoShow, orderIfEqualState ("Random"|"AsConfigured"), resetPeriodicity, vacationBuffer: {daysBeforeStart, daysBeforeEnd, recognitionEnabled, freshness ("RealTime"|"Cached")}} - resetPeriodicity: discriminated by `type`: {type: "Monthly", timeZone} {type: "Quarterly", firstMonth (1-3), timeZone} {type: "Yearly", monthOfYear (1-12), timeZone} {type: "Never"} Note: creditBackCancelled / creditBackNoShow move a user back up the queue when a meeting is cancelled / no-showed; calibrateVacation excuses vacationing users from the fairness penalty. see: distribution-workspace-settings-update (edit these settings), workspace-list (resolve workspaceId), distribution-list-put (per-distribution weights/calibration).',
	},
	'distributions.list': {
		riskLevel: 'read',
		description:
			'[operation: distribution-list-put] READ-ONLY Browse published distributions in the org (preferred list). Browses published distributions in the org — the preferred, non-deprecated list. Filters go in the request body (avoiding query-string length limits): workspaceIds, name (substring match), assignmentType ("Record" | "Meeting" | "Conversation"), and member (user ids; keeps distributions in which any of them is a current, not removed, member). Paginated: HTTP default pageSize 10; MCP returns up to 200 when pagination is omitted. → {results: [{id, published: {distributionId, workspaceId, name, teamRef: {id, revision}, weights, manualCalibration, assignmentTypeConfig, capping, metadata}, state: {userStates, lastReset}, prioritization: {queue, onVacation, reachedCap}}], total, page, pageSize} Note: total is the full count across all pages (use it to paginate); page/pageSize echo the request. ⚠ End-User MCP sessions must pass member = [your own user id]; they see only the distributions they are in. see: distribution-list (GET equivalent).',
	},
	'distributions.updateWorkspaceSettings': {
		riskLevel: 'destructive',
		description:
			'[operation: distribution-workspace-settings-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Update a workspace\'s round-robin distribution (fairness/leveling) settings. Updates the workspace-level round-robin settings read by distribution-workspace-settings-get, publishing immediately (they apply to every distribution in the workspace). MERGE semantics, not replace: every field is optional — a field you omit keeps its current value, a field you send is overwritten. `orderIfEqualState` is derived upstream and cannot be set. Returns the full updated settings. - resetPeriodicity (opt): replaces the whole value; discriminated by `type`: {type: "Monthly", timeZone} {type: "Quarterly", firstMonth (1-3), timeZone} {type: "Yearly", monthOfYear (1-12), timeZone} {type: "Never"} - vacationBuffer (opt): replaces the whole value: {daysBeforeStart (>=0), daysBeforeEnd (>=0), recognitionEnabled, freshness ("RealTime"|"Cached")} → {calibrateVacation, creditBackCancelled, creditBackNoShow, orderIfEqualState, resetPeriodicity, vacationBuffer} ⚠ applies immediately to all distributions in the workspace see: distribution-workspace-settings-get (read current), workspace-list (resolve workspaceId).',
	},
	'distro.activateRoutersActivate': {
		riskLevel: 'destructive',
		description:
			'[operation: distro-router-activate] MUTATING — IDEMPOTENT Turn a Distro router on so it starts routing records. Turns a Distro router on (inactive → active) so it starts routing records. This is the step that makes a distro-router-create\'d router (published but INACTIVE) live. Idempotent — activating an already-active router is a no-op. → {id, workspaceId, name?, description?, status, trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routing: {known, representable, rows, catchAll?, routingSteps}} Note: status is one of {type:"Active"} | {type:"Inactive"} | {type:"Activating"} | {type:"Deactivating"} | {type:"Error", message}; activation completes asynchronously, so status may read Activating until the backend settles it to Active ⚠ activation is REJECTED (422) if the backend validation fails (e.g. the trigger object type is not enabled for the workspace) — the router stays inactive; fix the cause and retry see: distro-router-create (creates a router inactive), distro-router-deactivate (turn it off), distro-router-get (check status).',
	},
	'distro.createRouters': {
		riskLevel: 'write',
		description:
			'[operation: distro-router-create] MUTATING Create and publish a Distro router, left inactive until activated. Creates a Distro router and publishes it, but leaves it INACTIVE — it routes nothing until you call distro-router-activate. Publish is implicit; activation is a deliberate separate step. Distro routes CRM records (leads), so a router needs a trigger and its routes carry NO meeting type. workspaceId must be a team workspace of this tenant (400 otherwise). - routing (req): the lead-routing matrix — a trigger, ordered rules evaluated top-down, a mandatory catch-all, plus optional pre-distribution routing steps. Each route/catch-all carries an assignee (who) AND at least one of: CRM actions (what), convertLead, or addToCampaign (that minimum is required to publish): {trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routes: [{ruleId, assignee: assignee, actions: [action], convertLead?, addToCampaign?}], catchAll: {distributionId, actions: [action], convertLead?, addToCampaign?}, routingSteps?: [routingStep]} assignee (one of): {type: "Distribution", distributionId} | {type: "UseAssignmentTable"} | {type: "Owner"} action (one of): {type: "ReassignRecord"} | {type: "UpdateOwnership", respectWorkingHours?, sendSlackNotification?, sendEmailNotification?, matchBy?} | {type: "UpdateField", field, value?, objectType?} | {type: "UpdateFieldDynamic", field, value: dynamicValue, objectType?} | {type: "SendSlackToAssignee"} | {type: "SendEmailReminderToAssignee"} dynamicValue (one of): {type: "RelativeDate", unit: "Day"|"Week"|"Month"|"Quarter"|"Year", offset?, timeZone?} | {type: "TemplateText", text} | {type: "VariableField", variableId, field, relation?} convertLead: {convertedStatus, accountSettings: {type: "CreateNewAccount"} | {type: "MatchAccount"}, opportunitySettings: {type: "CreateNewOpportunity"} | {type: "DoNotCreateOpportunity"}} addToCampaign: {campaignId, status} routingStep (one of): {type: "Enrichment", id?, fieldMappings: [{variableId, field, waterfallId, overwriteExisting?, relation?}]} | {type: "SpamCheck", id?, salesforceWrite: {type: "Off"} | {type: "Enabled", scoreField?, otherFields: [{objectType, field, value?}]}} trigger.objectType is the CRM object (Lead, Contact, Account, Opportunity, …); trigger.eventTypes is a non-empty list of trigger events (e.g. {type:"NewRecord"}, {type:"UpdateField", expression}, {type:"Signal"}, {type:"Scheduled", schedulerId}). Each route row: if its rule matches, route the record to its assignee and run its actions. A row\'s assignee is Distribution (round-robin over distributionId), UseAssignmentTable (assignee looked up in the assignment table of the row\'s own ruleId, which must be an assignment-table rule — see rule-create) or Owner (keep the record\'s current owner); the legacy `distributionId` field on a row is still accepted as shorthand for a Distribution assignee (if both are sent they must name the same distribution). The catchAll takes only distributionId (Distro allows no other catch-all assignee). ruleId is required on every row; an always-match route is the catchAll (used when no row matches). routes may be empty (then only the catchAll applies). No meeting type anywhere — Distro routes leads, it does not book meetings. trigger.evaluation (opt) is a ruleId used as the router\'s entry rule (records that fail it are not routed); trigger.delay (opt) delays evaluation — {type:"AfterRecordEval"|"BeforeRecordEval", duration}. The assignee picks WHO gets the record; actions decide WHAT happens to the chosen assignee. A route publishes with at least one of {an action, convertLead, addToCampaign} — a route with none of these fails to publish (so a convert-lead-only route with no actions is valid). ReassignRecord (and UpdateOwnership, with optional working-hours / notification / Id-vs-Email match controls) assign the record\'s owner to the distributed user; UpdateField sets a CRM field to a static value (objectType defaults to the trigger object, omit value to clear it); UpdateFieldDynamic sets a field to a value resolved at routing time — a relative date ({type:"RelativeDate", unit, offset}), {!variable.Field} template text, or a variable-field reference; SendSlackToAssignee / SendEmailReminderToAssignee notify the chosen assignee. convertLead converts a matched Lead into a Contact when the route fires — convertedStatus is the Salesforce lead status label to set, accountSettings chooses CreateNewAccount vs MatchAccount, opportunitySettings chooses CreateNewOpportunity vs DoNotCreateOpportunity (a new contact is always created). A route or catch-all that sets convertLead REQUIRES trigger.objectType to be Lead (rejected otherwise). addToCampaign adds the routed record to the Salesforce campaign campaignId with campaign-member status. routingSteps (opt, default empty) run before the rows: Enrichment writes data-waterfall output to CRM fields (its variableId / waterfallId reference the router\'s variables & configured waterfalls — passed through, not validated here); SpamCheck scores the record and, when Enabled, writes the score to scoreField plus any otherFields. Supply a step id to keep it stable; omit it to mint a fresh one. → {id, workspaceId, name?, description?, status, trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routing: {known, representable, rows: [{ruleId?, outcome}], catchAll?: outcome, routingSteps: [routingStep]}} Note: the created router\'s status is Inactive — it does NOT route records until you call distro-router-activate. The returned routing is the per-row summary (same shape as distro-router-get) — representable rows echo back the assignee + actions, and routingSteps echo back, not necessarily the exact matrix object you sent ⚠ create is all-or-nothing: if any step (configure or publish — e.g. an invalid routing matrix) fails, the partially-created router is rolled back (deleted) and a typed 422 error is returned — nothing is left behind, so resolve the cause and retry (if the delete also fails, the 422 names the left-behind router to delete) ⚠ every distributionId and ruleId the routing references must exist in this tenant — the backend rejects an unknown one (rules on the draft write, distributions at publish), the router is deleted again and a typed 404 (edge.router-resource-not-found) naming the resource kind and ids is returned see: distro-router-activate (make the new router live), workspace-list (find a workspaceId), rule-list (find ruleIds), distribution-list (find distributionIds), distro-router-update (replace config afterwards).',
	},
	'distro.deactivateRoutersDeactivate': {
		riskLevel: 'destructive',
		description:
			'[operation: distro-router-deactivate] MUTATING — DESTRUCTIVE, IDEMPOTENT Turn a Distro router off so it stops routing records. Turns a Distro router off (active → inactive) so it stops routing records. Also the prerequisite for deletion: an active router cannot be deleted, so deactivate and wait for Inactive before distro-router-delete. Idempotent — deactivating an already-inactive router is a no-op. Set force=true to deactivate even when the router\'s revision is stale. → {id, workspaceId, name?, description?, status, trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routing: {known, representable, rows, catchAll?, routingSteps}} Note: deactivation completes asynchronously, so status typically reads {type:"Deactivating"} on return and settles to {type:"Inactive"} shortly after — poll distro-router-get until Inactive before calling distro-router-delete see: distro-router-activate (turn it back on), distro-router-delete (delete once inactive), distro-router-get (check status).',
	},
	'distro.deleteRouters': {
		riskLevel: 'destructive',
		description:
			'[operation: distro-router-delete] MUTATING — DESTRUCTIVE Permanently delete a Distro router. Permanently deletes a Distro router. The router must be INACTIVE first — deactivate it via distro-router-deactivate and wait until distro-router-get shows Inactive before deleting. ⚠ REJECTED (409) when the router is still active (or mid-transition) — deactivate it first via distro-router-deactivate, then delete once distro-router-get shows status inactive ⚠ irreversible via API; any triggers or links pointing at this router stop working see: distro-router-deactivate (deactivate before deleting), distro-list-routers or distro-router-get (confirm the id and status before deleting).',
	},
	'distro.getLogs': {
		riskLevel: 'read',
		description:
			'[operation: distro-log-get] READ-ONLY Get the per-record evaluation trace explaining one Distro routing decision. Drills into a single Distro log to explain a routing decision — the per-record evaluation trace that answers "why did this record route here / why didn\'t it route". Use after distro-logs to debug a specific record; take logId and routerId from the log entry. → {log: {id, workspaceId, routerId, status, assignments, trigger?, createdAt, updatedAt}, events: [{stage, status, trigger?, triggerValidation?, changeEvaluation?, entryRule?, route?, slaRules, enrichments, assignments, error?, createdAt, updatedAt}]} Note: stage is the internal processing-stage name of the event (e.g. "ActionsSuccessful", "RuleEvalFailedV2"); entryRule, route.rules and slaRules entries are rule evaluations: {ruleId?, ruleName?, matched, logic?, conditions: [{index, conditionId?, kind, field?, recordId?, resolvedValue?, operator?, expectedValue?, expectedField?, matched, owners, error?}]}. Note: each condition shows the data-source field as source.object.field with the rule-builder source code (e.g. "SF.Lead.Email" for Salesforce), the resolved record id and value, the expected value(s) and whether it matched; logic combines condition indexes, e.g. "(1 and 2) or 3". Enrichment steps list per-field existing vs enriched values; route.matchers and route.duplicateMatches cover path matching and duplicate-match ownership. see: distro-logs (list logs to obtain logId and routerId).',
	},
	'distro.getRouters': {
		riskLevel: 'read',
		description:
			'[operation: distro-router-get] READ-ONLY Fetch one Distro router\'s identity, activation status, trigger and routing summary. Fetches one Distro router: its identity, activation status, trigger, and a lossy per-row summary of its lead-routing. Call this before distro-router-update to read back the current routing (update overlays your changes onto it — matching rows by ruleId — and preserves advanced config it can\'t show you) and to check status. (Implemented by filtering the router list — there is no internal get-by-id endpoint.) → {id, workspaceId, name?, description?, status, trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routing: {known, representable, rows: [{ruleId?, outcome}], catchAll?: outcome, routingSteps: [routingStep]}} status (one of): {type: "Active"} | {type: "Inactive"} | {type: "Activating"} | {type: "Deactivating"} | {type: "Error", message} outcome (one of): {type: "Route", distributionId?, assignee?: assignee, actions: [action], convertLead?, addToCampaign?} | {type: "Unrepresentable", kind} assignee (one of): {type: "Distribution", distributionId} | {type: "UseAssignmentTable"} | {type: "Owner"} action (one of): {type: "ReassignRecord"} | {type: "UpdateOwnership", respectWorkingHours?, sendSlackNotification?, sendEmailNotification?, matchBy?} | {type: "UpdateField", field, value?, objectType?} | {type: "UpdateFieldDynamic", field, value: dynamicValue, objectType?} | {type: "SendSlackToAssignee"} | {type: "SendEmailReminderToAssignee"} dynamicValue (one of): {type: "RelativeDate", unit: "Day"|"Week"|"Month"|"Quarter"|"Year", offset?, timeZone?} | {type: "TemplateText", text} | {type: "VariableField", variableId, field, relation?} convertLead: {convertedStatus, accountSettings: {type: "CreateNewAccount"} | {type: "MatchAccount"}, opportunitySettings: {type: "CreateNewOpportunity"} | {type: "DoNotCreateOpportunity"}} addToCampaign: {campaignId, status} routingStep (one of): {type: "Enrichment", id?, fieldMappings: [{variableId, field, waterfallId, overwriteExisting?, relation?}]} | {type: "SpamCheck", id?, salesforceWrite: {type: "Off"} | {type: "Enabled", scoreField?, otherFields: [{objectType, field, value?}]}} | {type: "Unrepresentable", kind} Note: a Route outcome carries the assignee (who: a round-robin distribution, the row rule\'s assignment table, or the record owner; distributionId is also set for a Distribution assignee), the CRM actions performed on the chosen assignee (what), and the two round-trippable route-level side effects — convertLead (convert a matched Lead to a Contact; only when the trigger object is Lead) and addToCampaign (add the record to a Salesforce campaign); it round-trips into distro-router-update. Unrepresentable rows use app-only features and carry a short kind, not the detail — e.g. "side-effect" (SLAs, send-to-routers), "matchers", "app-only-action", "no-assignee" (no distribution), "assignee-fallback" (unavailable / capping fallbacks), "explicit-assignment" — but an update still edits them safely: the overlay changes only the assignee + actions + convertLead + addToCampaign you send for a matched ruleId and leaves that advanced config untouched Note: trigger is the same shape distro-list-routers returns and distro-router-update accepts as routing.trigger, so it round-trips as-is (a null evaluation or delay means none and is accepted on write; drop null fields if your client validates arguments against the input schema, where both are optional but not nullable); when an entry of trigger.eventTypes has type=Scheduled it carries schedulerId (the resourceSchedulerId for resource-scheduler-run) Note: routingSteps are the pre-distribution steps (enrichment, spam-check) the router runs before the rows; they round-trip into distro-router-update. A routing step Edge cannot model reads back as {type:"Unrepresentable", kind} Note: routing.representable indicates only whether this lossy summary round-trips EXACTLY (every row, the catch-all AND every routing step representable); it is advisory — an update is accepted either way, because the overlay preserves advanced config rather than replacing it Note: status is the router\'s activation state; a router created via the API is Inactive until distro-router-activate is called, and must be Inactive to be deleted see: distro-list-routers (browse to find a routerId), distro-router-update (overlay routing), distro-router-activate / distro-router-deactivate (toggle status).',
	},
	'distro.listLogs': {
		riskLevel: 'read',
		description:
			'[operation: distro-logs] READ-ONLY Audit a workspace\'s Distro router runs — a paginated record-level trail. Audits a workspace\'s Distro router runs — a paginated, record-level trail of which records were routed, to whom, and how. Use distro-log-get afterwards to drill into why a single record routed the way it did. Paging defaults to page 0 / pageSize 10. - body (req; send `{}` for no filtering): filter with optional fields: - userIds (opt): filter by assignee user IDs - status (opt): flow lifecycle outcome; one of: "NotTriggered" | "NotMatchedEntryRule" | "DelayInProgress" | "WorkingHours" | "SlaInProgress" | "NotRouted" | "NotRoutedDueToCapping" | "SpamBlocked" | "Finished" | "SlaFinished" | "Error" - distributionMethod (opt): how the user was picked (a distribution-level decision, not a distro-level state); one of: "FromOwnershipArs" | "RoundRobinEvaluationSuccess" | "EvaluatedFromRoundRobinArs" | "FallbackTeam" | "FallbackUser" | "DuplicateMatchOwner" | "AssignmentTable" | "NoDistribution" | "NoUserAvailable" | "ClientError" - search (opt): text search - from (opt): start time (ISO8601 with zone, e.g. "2024-01-01T00:00:00Z") - to (opt): end time (ISO8601 with zone) → {results: [{log: {id, workspaceId, routerId, status, assignments: [{userId, distributionId?, method}], trigger?: {entityId, entityType, eventType}, createdAt, updatedAt}, router: {id, name, workspaceId}}], total, page, pageSize} see: distro-list-routers (find routers), distro-router-get (find a router\'s workspaceId).',
	},
	'distro.listRouters': {
		riskLevel: 'read',
		description:
			'[operation: distro-list-routers] READ-ONLY Browse every Distro router to find routerIds, status and triggers. Browses every Distro router in the org to discover routerIds, activation status, and triggers. A Distro router routes CRM records (leads) to users via distributions, driven by a trigger. → {routers: [{id, name, status, trigger: {objectType, eventTypes: [{type, ...}], evaluation, delay}}]} Note: status is the router\'s activation state — one of {type:"Active"} | {type:"Inactive"} | {type:"Activating"} | {type:"Deactivating"} | {type:"Error", message}. A router created via the API is Inactive until distro-router-activate is called. Note: when an entry of trigger.eventTypes has type=Scheduled it carries schedulerId — that is the resourceSchedulerId expected by resource-scheduler-run. see: resource-scheduler-run (run a scheduled router on demand using schedulerId from a Scheduled trigger), distro-router-activate / distro-router-deactivate (toggle a router\'s status).',
	},
	'distro.updateRouters': {
		riskLevel: 'destructive',
		description:
			'[operation: distro-router-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Edit a Distro router and republish it, preserving activation. Edits a Distro router and republishes it, preserving its activation — an active router stays active with the new config live immediately, an inactive one stays inactive (use distro-router-activate / distro-router-deactivate to change activation deliberately). routing is REQUIRED; it is OVERLAID onto the router\'s current routing (routes matched by ruleId), NOT a blind full-replace — advanced config Edge can\'t model (SLAs, matchers, duplicate-matching, assignee fallbacks, app-only actions) is preserved, so ANY router can be edited (there is no longer a not-representable rejection). To change only name/description, resend the current routing (from distro-router-get) alongside them. - name (opt): new display name - description (opt): new description - routing (req): the lead-routing matrix, applied as an OVERLAY. The trigger and routing steps are replaced from what you send; each route/catch-all is matched to the router\'s existing routing by ruleId (catch-all to catch-all) and its assignee (who), CRM actions (what), convertLead and addToCampaign are swapped in from the patch (a row sent without an assignee keeps its current one; sending convertLead / addToCampaign absent clears them on that row) — matchers, SLAs, send-to-routers, duplicate-matching and any app-only actions on that route are PRESERVED. A row whose ruleId matches nothing is appended as a new route. Distro still requires at least one of {an action, convertLead, addToCampaign} per route AND on the catch-all to publish (a matched route keeps its existing actions, so supply actions only where you change them or on new rows): {trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routes: [{ruleId, assignee: assignee, actions: [action], convertLead?, addToCampaign?}], catchAll: {distributionId, actions: [action], convertLead?, addToCampaign?}, routingSteps?: [routingStep]} assignee (one of): {type: "Distribution", distributionId} | {type: "UseAssignmentTable"} | {type: "Owner"} action (one of): {type: "ReassignRecord"} | {type: "UpdateOwnership", respectWorkingHours?, sendSlackNotification?, sendEmailNotification?, matchBy?} | {type: "UpdateField", field, value?, objectType?} | {type: "UpdateFieldDynamic", field, value: dynamicValue, objectType?} | {type: "SendSlackToAssignee"} | {type: "SendEmailReminderToAssignee"} dynamicValue (one of): {type: "RelativeDate", unit: "Day"|"Week"|"Month"|"Quarter"|"Year", offset?, timeZone?} | {type: "TemplateText", text} | {type: "VariableField", variableId, field, relation?} convertLead: {convertedStatus, accountSettings: {type: "CreateNewAccount"} | {type: "MatchAccount"}, opportunitySettings: {type: "CreateNewOpportunity"} | {type: "DoNotCreateOpportunity"}} addToCampaign: {campaignId, status} routingStep (one of): {type: "Enrichment", id?, fieldMappings: [{variableId, field, waterfallId, overwriteExisting?, relation?}]} | {type: "SpamCheck", id?, salesforceWrite: {type: "Off"} | {type: "Enabled", scoreField?, otherFields: [{objectType, field, value?}]}} trigger.objectType is the CRM object (Lead, Contact, Account, Opportunity, …); trigger.eventTypes is a non-empty list of trigger events ({type:"NewRecord"}, {type:"UpdateField", expression}, {type:"Signal"}, {type:"Scheduled", schedulerId}). Each route row: if its rule matches, route to its assignee (Distribution | UseAssignmentTable | Owner, or the legacy distributionId shorthand — see distro-router-create) and run its actions; the catchAll takes only distributionId. ruleId is required on every row; an always-match route is the catchAll. routes may be empty (then only the catchAll applies). No meeting type — Distro routes leads. trigger.evaluation (opt) is a ruleId used as the router\'s entry rule (records that fail it are not routed); trigger.delay (opt) delays evaluation — {type:"AfterRecordEval"|"BeforeRecordEval", duration}. The assignee picks WHO; actions decide WHAT (assign owner, set a field, notify the assignee). A route publishes with at least one of {an action, convertLead, addToCampaign}. convertLead (convert a matched Lead to a Contact) REQUIRES trigger.objectType to be Lead; addToCampaign adds the record to a Salesforce campaign. See distro-router-create for the action, convertLead, addToCampaign and routing-step catalogue. routingSteps (opt) within routing REPLACE the router\'s pre-distribution steps (enrichment, spam-check); an empty/absent list within routing CLEARS them, so to keep existing steps read them from distro-router-get first and send them back. Carry each step\'s id to keep it (and any variables that reference it) stable. → {id, workspaceId, name?, description?, status, trigger: {objectType, eventTypes: [{type, ...}], evaluation?, delay?}, routing: {known, representable, rows: [{ruleId?, outcome}], catchAll?: outcome, routingSteps: [routingStep]}} Note: status reflects the PRESERVED activation (an update never silently flips it); the returned routing is the per-row summary (same shape as distro-router-get) — representable rows echo back the assignee + actions and the routing steps, not necessarily the exact matrix object you sent ⚠ routing is REQUIRED (it is how you address rows to overlay, matched by ruleId) — an update without routing is REJECTED (400). The trigger and routing steps ARE replaced from what you send (an empty/absent routingSteps list CLEARS them), while per-route assignee + actions overlay onto existing rows; to change only name/description, resend the current routing (from distro-router-get) alongside them. ⚠ every update overlays onto and republishes the router\'s current editable DRAFT (Distro resolves the draft, or materializes one from the published router) — unpublished edits made in the Distro app are the base of the overlay (preserved), and the overlaid result goes live on publish ⚠ if the publish step is rejected, the previous draft is written back, so the prior config stays live and the rejected changes are not kept (the 422 says whether the restore worked); if the router was active and the re-activation fails the new config is published but the router is left INACTIVE (typed 422) — activate it with distro-router-activate ⚠ every distributionId and ruleId the routing references must exist in this tenant — the backend rejects an unknown one (rules on the draft write, distributions at publish), the previous draft is written back and a typed 404 (edge.router-resource-not-found) naming the resource kind and ids is returned see: distro-router-get (read current routing and status before overlaying), distro-router-activate / distro-router-deactivate (change activation), rule-list (find ruleIds), distribution-list (find distributionIds).',
	},
	'enrichment.createWaterfall': {
		riskLevel: 'destructive',
		description:
			'[operation: enrichment-waterfall-create] MUTATING Create a custom enrichment waterfall: an ordered list of provider fields. Creates a custom enrichment waterfall in a workspace. The engine tries the fields in order until one returns a value. Attach the waterfall to a router with the enrichment step of concierge-router-update or distro-router-update. - workspaceId (req): the workspace. - name (req): waterfall name. - fields (req, non-empty): provider-qualified fields from enrichment-field-list, in evaluation order. - tiedToDataField (opt): data field the waterfall populates (from data-field-list). → {id, name, isCustom, isTemplate, fields: ["LeadIQ.Person.FullName", ...], tiedToDataField?, exclusivelyFor?, metadata: {revision, ...}} see: enrichment-field-list, enrichment-waterfall-list.',
	},
	'enrichment.deleteWaterfall': {
		riskLevel: 'destructive',
		description:
			'[operation: enrichment-waterfall-delete] MUTATING — DESTRUCTIVE, IDEMPOTENT Delete an enrichment waterfall. Deletes an enrichment waterfall. - workspaceId (req): the workspace. - waterfallId (req): id from enrichment-waterfall-list. - revision (opt): expected metadata.revision (optimistic concurrency); omit to use the latest. → {id, name, isCustom, isTemplate, fields: ["LeadIQ.Person.FullName", ...], tiedToDataField?, exclusivelyFor?, metadata: {revision, ...}} ⚠ Irreversible. First check that no router enrichment step references the waterfall (concierge-router-get, distro-router-get). see: enrichment-waterfall-list.',
	},
	'enrichment.listField': {
		riskLevel: 'read',
		description:
			'[operation: enrichment-field-list] READ-ONLY List the provider enrichment fields a workspace can use in waterfalls. Lists every enrichment field available to a workspace, per provider (LeadIq, Apollo, ZoomInfo, Lusha, Clay, ...) and record (Person, Company, or a Clay table). Use the `field` value in enrichment-waterfall-create/update. - workspaceId (req): the workspace. → {fields: [{field: "LeadIQ.Person.FullName", provider, record, recordLabel?, label?, fieldType, suggestedDataField?}]} Note: Clay fields appear only for Clay tables connected to the workspace. see: enrichment-waterfall-create.',
	},
	'enrichment.listWaterfall': {
		riskLevel: 'read',
		description:
			'[operation: enrichment-waterfall-list] READ-ONLY List a workspace\'s enrichment waterfalls and their ordered provider fields. Lists a workspace\'s enrichment waterfalls (read-only). A waterfall is an ordered set of provider-qualified enrichment fields (e.g. LeadIQ.Person.FullName, Apollo.Company.Industry) that the enrichment engine tries in order until one returns a value; a waterfall may be tied to the data field it populates. isCustom is false for a built-in waterfall and true for one the tenant created. isTemplate is true when the waterfall is not exclusive to one usage (exclusivelyFor is empty); isTemplate does not mean built-in. Paging defaults to page 0 / pageSize 200. → {results: [{id, name, isCustom, isTemplate, fields: ["LeadIQ.Person.FullName", ...], tiedToDataField?, exclusivelyFor?, metadata}], total, page, pageSize} see: enrichment-waterfall-create, data-field-list (the data fields these waterfalls can populate).',
	},
	'enrichment.updateWaterfall': {
		riskLevel: 'destructive',
		description:
			'[operation: enrichment-waterfall-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Replace an enrichment waterfall\'s name, fields and tied data field. Replaces the name, fields and tied data field of an enrichment waterfall. Routers that use the waterfall pick up the change at once. Updating a built-in waterfall (isCustom false) changes it for this workspace only; other workspaces keep the built-in version. Keep its name: the app shows built-in names as read-only. metadata.revision above 0 shows that the workspace changed the built-in waterfall. To start from a built-in waterfall without changing it, create a custom one with enrichment-waterfall-create. - workspaceId (req): the workspace. - waterfallId (req): id from enrichment-waterfall-list. - revision (opt): expected metadata.revision (optimistic concurrency); omit to use the latest. - name (req), fields (req, non-empty), tiedToDataField (opt): as in enrichment-waterfall-create. Omitting tiedToDataField unties the waterfall. → {id, name, isCustom, isTemplate, fields: ["LeadIQ.Person.FullName", ...], tiedToDataField?, exclusivelyFor?, metadata: {revision, ...}} see: enrichment-waterfall-list, enrichment-field-list.',
	},
	'gdpr.createAnonymizeProspects': {
		riskLevel: 'destructive',
		description:
			'[operation: gdpr-anonymize-prospects] MUTATING — DESTRUCTIVE, IDEMPOTENT Anonymize the prospects with the given emails (GDPR erasure). Requests GDPR "Right to Erasure" anonymization of the prospects (guests) with the given emails. Each Chili Piper product that processes the request replaces the prospect\'s email and personal data with a redacted value. Use it to honor an erasure request without a Support ticket. - emails (req): 1–100 prospect emails; duplicates (ignoring case) are sent once → {requestedAt, emailCount} Note: the request is accepted, not finished; emailCount is the number of distinct emails sent. ⚠ irreversible — anonymized data cannot be restored ⚠ asynchronous — products anonymize after this call returns ⚠ API key: needs the opt-in gdpr.anonymize scope. MCP: Super Admin sessions only see: gdpr-anonymize-prospects-by-time (a whole time window).',
	},
	'gdpr.createAnonymizeProspectsByTime': {
		riskLevel: 'destructive',
		description:
			'[operation: gdpr-anonymize-prospects-by-time] MUTATING — DESTRUCTIVE, IDEMPOTENT Anonymize EVERY prospect whose data falls in a time window (GDPR erasure). ⚠ DANGER — affects ALL prospects (guests) of the tenant whose data falls in the window, not a chosen few. Requests GDPR "Right to Erasure" anonymization of every such prospect: each Chili Piper product that processes the request replaces their emails and personal data with redacted values. Prefer gdpr-anonymize-prospects when you know the emails. - from (req): window start, inclusive (ISO-8601 instant) - to (req): window end, exclusive; after from and not in the future → {requestedAt, from, to} Note: the request is accepted, not finished. ⚠ irreversible — anonymized data cannot be restored ⚠ asynchronous — products anonymize after this call returns ⚠ API key: needs the opt-in gdpr.anonymize-by-time scope (separate from gdpr.anonymize). MCP: Super Admin sessions only see: gdpr-anonymize-prospects (by email).',
	},
	'handoff.createRoutersHandoff': {
		riskLevel: 'write',
		description:
			'[operation: handoff-router-create] MUTATING Create a Handoff router and publish it live in one step. Creates a Handoff router and publishes it live in one step — there is no unpublished-draft state via the API. workspaceId must be a team workspace of this tenant (400 otherwise). The routing matrix is a list of ordered rules evaluated top-down plus an optional catch-all fallback: - routing (req): ordered rules evaluated top-down, plus an optional catch-all fallback. Each row\'s rule, when it matches, runs that row\'s `outcome`; the catch-all `outcome` runs when no row matches: {routes: [{ruleId, outcome}], catchAll?: outcome} outcome: {type: "Schedule", assignment, meetingTypeId, crmActions?} Schedule assigns the lead and books a meeting type. assignment is {type: "Distribution", distributionId} (round-robin / ownership / whatever the distribution does), {type: "User", userId} (a specific host), {type: "UseAssignmentTable", ruleId, columnKey} (the host comes from column columnKey of the assignment-table row that rule ruleId matched; only on a row whose ruleId is that same assignment-table rule, never on the catchAll — find columnKey with assignment-table-definition-get), or {type: "Owner"} (the record owner found by the row\'s ownership rule — only on a row whose ruleId is an ownership rule, 400 otherwise and on the catchAll). A row\'s path type follows its rule: an ownership rule makes an ownership path, whatever the assignment. crmActions (opt) is an ordered post-booking chain (ConvertLead is not accepted — Handoff does not execute it and rejects a router that carries it with 400 edge.router-action-unsupported; use a Distro router\'s convertLead), each {type: "AddToCampaign", campaignId, memberStatus} (add the matched Salesforce lead/contact to a campaign with that member status; find campaignId with campaign-list / campaign-search), {type: "SalesforceUpdateFields", contact:[{object,field,value}], lead:[{field,value}]} (write field values onto the matched Salesforce contact/lead), {type: "HubspotUpdateFields", contact:[{object,field,value}]} (write property values onto the matched HubSpot record), {type: "SalesforceUpdateOwnership", contact:[{object,field}], lead:[{field}]} (set the record owner to the booked host), {type: "HubspotUpdateOwnership", contact:[{object,field}]} (set the record owner to the booked host), {type: "SalesforceCreateEvent", relatedTo?, meetingCancellationBehavior?, guestsBehavior?} (create a Salesforce Event for the booked meeting; relatedTo links it to a CRM object — {type: "Account"|"Opportunity"|"Case"} or {type: "Campaign", campaignId} — omit for no relation; meetingCancellationBehavior DeleteEvent|DoNothing; guestsBehavior CreateEvents|DoNothing), or {type: "HubspotCreateEngagement", relatedTo, owner?, meetingCancellationBehavior?} (create a HubSpot meeting engagement; relatedTo (req — HubSpot has no "no relation") {type: "Company"|"Deal"|"Ticket"}; owner Assignee|Booker). At most one action of each type per chain — a duplicated type is rejected (400); put all rows of one kind in a single action. ruleId is required on every row; an always-match route is the catchAll. catchAll is optional — a router with no catch-all simply has no fallback when no row matches. Provide at least one row or a catchAll (an empty matrix with neither is rejected). Note: handoff routers support only the Schedule outcome — Redirect outcomes, no-show timeouts, Notify (Slack), and the SalesforceUpsertRecord / HubspotUpsertRecord create-record CRM actions are concierge-only and are not part of the handoff schema (AddToCampaign / SalesforceUpdateFields / HubspotUpdateFields / SalesforceUpdateOwnership / HubspotUpdateOwnership / SalesforceCreateEvent / HubspotCreateEngagement are the only CRM actions here). → {id, workspaceId, name?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}} Note: the returned routing is the lossy per-row summary (same shape as handoff-router-get), not the matrix you sent ⚠ create is all-or-nothing: if the final publish step rejects the router, the router is deleted again and a typed 422 error with the backend reason is returned — nothing is left behind, so fix the request and retry ⚠ every userId the routing assigns (User assignment) must be a user of this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-user-not-found) naming the userId is returned ⚠ every meetingTypeId, distributionId, ruleId and other referenced resource must exist in this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-resource-not-found) naming the resource kind and ids is returned see: handoff-router-list (find a workspaceId), rule-list (find ruleIds), distribution-list (find distributionIds), user-find (find userIds), meeting-type-list (find meetingTypeIds), assignment-table-definition-get (find columnKeys), handoff-router-update (replace config afterwards).',
	},
	'handoff.deleteRoutersHandoff': {
		riskLevel: 'destructive',
		description:
			'[operation: handoff-router-delete] MUTATING — DESTRUCTIVE Permanently delete a Handoff router. Permanently deletes a Handoff router. ⚠ irreversible via API; any links or integrations pointing at this router stop working see: handoff-router-list or handoff-router-get (confirm the id before deleting).',
	},
	'handoff.getLogs': {
		riskLevel: 'read',
		description:
			'[operation: handoff-log-get] READ-ONLY Get one Handoff routing with the per-router path evaluation. Drills into one Handoff routing to explain the decision — for every evaluated router, which paths matched, which did not and why, plus the selection and the meeting outcome. Take routingId from handoff-logs (or from handoff-init). → {log: {routingId, workspaceId, routerIds, status, createdAt, updatedAt, guestEmail?, crmRecordId?, guestMatch?, launchRejection?, selection?, meeting?}, routers: [{routerId, paths: [{pathId, catchAll, liveFork?, ruleIds, outcome, reason?, distributionId?, assignees, meetingTypeId?}]}]} Note: outcome is one of "Matched" | "NotMatched" | "Errored" | "Died" | "NotExisting"; reason explains NotMatched (RuleIsFalse), Errored (OwnerNotInTeam, NoRowMatched, NoUserInDistribution) and Died Note: liveFork is "Live" or "Later" when a path forks into a Handoff Live branch and a later-booking branch see: handoff-logs (list routings to obtain routingId).',
	},
	'handoff.getRoutersHandoff': {
		riskLevel: 'read',
		description:
			'[operation: handoff-router-get] READ-ONLY Fetch one Handoff router\'s identity and routing summary. Fetches one Handoff router: its identity plus a lossy per-row summary of what its routing does. Call this before handoff-router-update to check whether the router\'s routing is representable (safe to replace via the API). → {id, workspaceId, name?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}} outcome (one of): {type: "Schedule", distributionId?, userId?, owner?, meetingTypeId?, crmActions?} | {type: "Redirect", url?} | {type: "OwnerAssign"} | {type: "ContactOptions", meeting?, callSuccess?, callMissed?} | {type: "CrmAction"} | {type: "Other", kind} Note: on a Schedule, crmActions is the readable post-booking chain — each {type: "ConvertLead"} (stored on older routers but NOT executed by Handoff), {type: "AddToCampaign", campaignId, memberStatus}, {type: "SalesforceUpdateFields", contact, lead}, {type: "HubspotUpdateFields", contact}, {type: "SalesforceUpdateOwnership", contact, lead}, {type: "HubspotUpdateOwnership", contact}, {type: "SalesforceCreateEvent", relatedTo?, meetingCancellationBehavior?, guestsBehavior?}, or {type: "HubspotCreateEngagement", relatedTo?, owner?, meetingCancellationBehavior?}; a node Edge can\'t model appears as {type: "Other", kind} (and representable is false) instead of nulling the whole chain Note: the summary is lossy by design — it NAMES each row\'s outcome (including ones Edge can\'t itself produce) so you can see what the router does even when it was built in the app Note: routing.representable is true only when the current routing — both the draft tree and the published tree — is exactly what Edge\'s create/update would have produced; when false, an update with a new routing may be rejected (edit it in the Handoff app instead). A router that has no routing tree yet also reports representable=false, but an update setting routing on it is still accepted (nothing is destroyed). see: handoff-router-list (browse to find a routerId), handoff-router-update (replace routing if representable).',
	},
	'handoff.initialize': {
		riskLevel: 'destructive',
		description:
			'[operation: handoff-init] MUTATING — has external side effects Handoff phase 1: launch routers and return per-path availability sessions. Phase 1 of 2 of a handoff: launches the workspace\'s routers, evaluates assignee availability, stores per-path scheduling sessions, and returns routing paths with available slots. Pick one (routerId, pathId, startTime) from the response and pass it to handoff-schedule to actually book — this call books nothing on its own. Identify the initiating rep by their CP userId. - body (req): InitRequest — either {type:"GuestEmailRequest", guestEmail, crmExplicits, interval} or {type:"CrmRequest", id, crmExplicits, interval} - meetingTypeOverride (opt): per-booking length override: {meetingDurationOverride, beforeBufferDurationOverride, afterBufferDurationOverride, availabilityIncrementOverride} Note: each field is an optional duration string like "15 minutes". When set, the returned slots reflect the overridden length and the override is persisted on the session so handoff-schedule books at the same length. Bounds are validated by the availability service. → {routingId, guestMatch, guestEmail, routers: [{routerId, pathResults: [ {type:"Later", pathId, assignees, meetingHost, additionalAttendees, duration, locations, startTimes} | {type:"Fork", live:{pathId, assignees, duration, locations}, later:{pathId, ..., duration, locations, startTimes}} ], failedPaths: [{pathId, error}]}]} each startTimes entry exposes startTime + attendees (unified RequestedAttendee model — 5 variants discriminated by `type`) pick one (routerId, pathId, startTime) and call handoff-schedule with just startTime Note: a Fork\'s live path has no startTimes — it books "now"; each live assignee carries availability (Available = free right now). To book it call handoff-schedule with live.pathId and {live: true} Note: a matched path whose availability cannot be resolved (e.g. its host\'s calendar is not connected) is listed in failedPaths with the reason, not in pathResults; the other paths and routers are still returned Note: when a rule\'s Live half has no match (e.g. nobody in the Live team) the rule comes back as a plain Later path ⚠ session has TTL — if handoff-schedule is not called before expiry, call handoff-init again see: workspace-list (workspaceId), user-find (userId), handoff-schedule (required next step).',
	},
	'handoff.listLogs': {
		riskLevel: 'read',
		description:
			'[operation: handoff-logs] READ-ONLY Audit a workspace\'s Handoff routings — a paginated decision trail. Audits a workspace\'s Handoff routings — who launched a handoff for which guest, which router path was selected, who it was assigned to and whether the meeting was booked. Newest first. Use handoff-log-get afterwards to see why each router path matched or not. - workspaceId (req): workspace to audit - from, to (req): routing creation time range (ISO8601 with zone, e.g. "2026-10-01T00:00:00Z"); from inclusive, to exclusive, at most 31 days apart - routerId (opt): only routings that evaluated this router - cursor (opt): nextCursor from the previous page - limit (opt): page size, default 25, max 100 → {items: [{routingId, workspaceId, routerIds, status, createdAt, updatedAt, guestEmail?, crmRecordId?, guestMatch?, launchRejection?: {hint, errorCode}, selection?: {routerId, pathId, assignees, host, additionalAttendees, meetingTypeId, bookerId}, meeting?: {booked, meetingId?, assigneeIds, failureDetails?}}], nextCursor?} Note: status is one of "LaunchRejected" | "Launched" | "PathSelected" | "MeetingRequested" | "MeetingRejected" | "MeetingBooked" | "Unknown" (stored state could not be read) Note: guest data that was anonymized stays anonymized see: handoff-log-get (path evaluation of one routing), handoff-router-list (find a routerId), workspace-list (find a workspaceId).',
	},
	'handoff.listRoutersHandoff': {
		riskLevel: 'read',
		description:
			"[operation: handoff-router-list] READ-ONLY Browse Handoff routers to find routerIds and what each routes. Browses Handoff routers to discover routerIds and see what each one routes. A Handoff router routes SDR-to-AE handoffs to teams/users via rules. Each entry carries the router's identity plus a lossy per-row summary of its routing. Pass workspaceId to restrict to one workspace (must belong to this tenant); omit it to fan out across all workspaces. → [{id, workspaceId, name?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}}] Note: the routing summary is fully populated and has the same lossy-by-design shape as handoff-router-get see: workspace-list (find a workspaceId), handoff-router-get (fetch one), handoff-router-update (replace config).",
	},
	'handoff.schedule': {
		riskLevel: 'destructive',
		description:
			'[operation: handoff-schedule] MUTATING — has external side effects Handoff phase 2: book a meeting on a chosen router, path and start time. Phase 2 of 2 of a handoff: books a meeting on the (routerId, pathId, startTime) chosen from the handoff-init response, creating calendar events and sending confirmations. Pass the same CP userId used in handoff-init; startTime must be one of the startTimes handoff-init returned for that (routerId, pathId). - body (req): ScheduleSimpleRequest — preferred shape is just {startTime} (+ optional location, guestTimezone, additionalGuests — array of {email, required?} (required defaults to true; set false to invite as an optional attendee), each added to the calendar invite as an external attendee). All other fields (meetingTypeId, meetingInvite, crmExplicits, additionalAttendees, assignees, host, timeInterval, meetingTypeRelevantAt) are deprecated legacy inputs, ignored when startTime or live: true is provided — except a non-empty additionalAttendees, which is rejected with 400 (use additionalGuests, or configure additional attendees on the handoff router). Note: additionalGuests are invited by email only — their calendar availability is NOT checked (only the assignees\' is). - live (opt): true books Handoff Live on a Fork\'s live.pathId — omit startTime; the meeting starts in 1 minute with a live assignee who is free right now (first in routing order, or assigneeId if given) Note: 409 when no live assignee is free (skipped when the workspace\'s handoff settings let bookers pick unavailable reps). On 409, book one of the Fork\'s later.startTimes instead → {meetingTypeId, host, selectedAssignees, additionalAttendees, scheduleMeetingResult: {type:"Success", meetingId} | {type:"Failure", details}} ⚠ calendar invites sent immediately — to undo call meeting-cancel; session expiry causes failure — call handoff-init again; double-booking possible if same slot used in concurrent sessions see: handoff-init (mandatory prerequisite), meeting-get/activity (view booked meeting).',
	},
	'handoff.select': {
		riskLevel: 'destructive',
		description:
			'[operation: handoff-select-simple] MUTATING — has external side effects Produce booking artifacts (widget or single-use link) for a chosen handoff path. Downstream of handoff-init: for a chosen (routerId, pathId), generates booking artifacts (a suggested-times widget and/or a single-use scheduling link) to hand to the guest, without booking anything. Reuses the path\'s start times persisted by handoff-init, so it makes no extra availability call. Use this instead of handoff-schedule when you want the guest to pick the slot rather than booking one yourself. - body (req): SelectSimpleRequest — {outputs: [{type:"SuggestedTimes", slotCount?, slots?} | {type:"SingleUseLink"}], guestTimezone?} → {suggestedTimesWidget?: {html, slotIds}, singleUseLink?: {url}} see: handoff-init (mandatory prerequisite), handoff-schedule (to book a specific slot).',
	},
	'handoff.updateRoutersHandoff': {
		riskLevel: 'write',
		description:
			'[operation: handoff-router-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Edit a Handoff router and republish it live. Edits a Handoff router and republishes it live. Only the fields you supply change; omitted fields are preserved. Use handoff-router-get first to confirm the routing is representable before replacing it. - routing (opt): when present, sets the routing matrix; when omitted, the current routing is kept. Each row\'s rule, when it matches, runs that row\'s `outcome`; the catch-all `outcome` runs when no row matches: {routes: [{ruleId, outcome}], catchAll?: outcome} outcome: {type: "Schedule", assignment, meetingTypeId, crmActions?} Schedule assigns the lead and books a meeting type. assignment is {type: "Distribution", distributionId}, {type: "User", userId}, {type: "UseAssignmentTable", ruleId, columnKey} (the host comes from column columnKey of the assignment-table row that rule ruleId matched; only on a row whose ruleId is that same assignment-table rule, never on the catchAll — find columnKey with assignment-table-definition-get), or {type: "Owner"} (the record owner found by the row\'s ownership rule — only on a row whose ruleId is an ownership rule, 400 otherwise and on the catchAll). A row\'s path type follows its rule: an ownership rule makes an ownership path, whatever the assignment. crmActions (opt) is an ordered post-booking chain, each {type: "ConvertLead"} (not accepted — Handoff does not execute it and rejects a router that carries it with 400 edge.router-action-unsupported; remove it and use a Distro router\'s convertLead), {type: "AddToCampaign", campaignId, memberStatus} (add the matched Salesforce lead/contact to a campaign with that member status; find campaignId with campaign-list / campaign-search), {type: "SalesforceUpdateFields", contact:[{object,field,value}], lead:[{field,value}]} (write field values onto the matched Salesforce contact/lead), {type: "HubspotUpdateFields", contact:[{object,field,value}]} (write property values onto the matched HubSpot record), {type: "SalesforceUpdateOwnership", contact:[{object,field}], lead:[{field}]} (set the record owner to the booked host), {type: "HubspotUpdateOwnership", contact:[{object,field}]} (set the record owner to the booked host), {type: "SalesforceCreateEvent", relatedTo?, meetingCancellationBehavior?, guestsBehavior?} (create a Salesforce Event for the booked meeting; relatedTo links it to a CRM object — {type: "Account"|"Opportunity"|"Case"} or {type: "Campaign", campaignId} — omit for no relation; meetingCancellationBehavior DeleteEvent|DoNothing; guestsBehavior CreateEvents|DoNothing), or {type: "HubspotCreateEngagement", relatedTo, owner?, meetingCancellationBehavior?} (create a HubSpot meeting engagement; relatedTo (req — HubSpot has no "no relation") {type: "Company"|"Deal"|"Ticket"}; owner Assignee|Booker). At most one action of each type per chain — a duplicated type is rejected (400); put all rows of one kind in a single action. ruleId is required on every row; an always-match route is the catchAll. routes may be empty (then only the catchAll applies). Note: catchAll is OPTIONAL on update — omit it to keep the router\'s current catch-all unchanged (a targeted edit of the rows only), including keeping a router that has no catch-all catch-all-less. Supply it to replace (or add) the catch-all outcome. Send catchAll: null to remove the catch-all (then leads that match no row have no fallback; the routing must still keep at least one row). Note: handoff routers support only the Schedule outcome — Redirect outcomes, no-show timeouts, Notify (Slack), and the SalesforceUpsertRecord / HubspotUpsertRecord create-record CRM actions are concierge-only and are not part of the handoff schema (AddToCampaign / SalesforceUpdateFields / HubspotUpdateFields / SalesforceUpdateOwnership / HubspotUpdateOwnership / SalesforceCreateEvent / HubspotCreateEngagement are the only CRM actions here). → {id, workspaceId, name?, routing: {known, representable, rows: [{ruleId?, ruleType?, outcome}], catchAll?: {outcome}}} Note: the returned routing is the lossy per-row summary (same shape as handoff-router-get), not the matrix you sent ⚠ publishes live immediately. For a representable router, routing replaces the whole matrix; for an app-built (non-representable) router, your rows are OVERLAID onto the existing tree by ruleId — the modeled dimensions (assignment, meeting type, CRM chain, and catch-all when supplied) are replaced in place and every app-only feature is preserved. Check routing.representable via handoff-router-get first. ⚠ every update publishes the router\'s current DRAFT — if the draft carries unpublished edits made in the Handoff app, those go live as a side effect, even on a name-only patch ⚠ if the final publish step rejects the update, the previous draft is restored (the router is unchanged) and a typed 422 error with the backend reason is returned — fix the request and retry ⚠ every userId the routing assigns (User assignment) must be a user of this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-user-not-found) naming the userId is returned ⚠ every meetingTypeId, distributionId, ruleId and other referenced resource must exist in this tenant — the backend rejects an unknown one at publish, the create/update is rolled back and a typed 404 (edge.router-resource-not-found) naming the resource kind and ids is returned see: handoff-router-get (check routing.representable before replacing), rule-list (find ruleIds), distribution-list (find distributionIds), user-find (find userIds), meeting-type-list (find meetingTypeIds), assignment-table-definition-get (find columnKeys).',
	},
	'health.ping': {
		riskLevel: 'read',
		description:
			'[operation: health-ping] READ-ONLY Verify the API key is valid and the service is reachable. Verifies API key is valid and service is reachable. Call first in a session — if this fails, all other calls will too. → "ok" ⚠ 401 if key is missing/revoked; 5xx if service unavailable.',
	},
	'integrations.getConnection': {
		riskLevel: 'read',
		description:
			'[operation: integration-connection] READ-ONLY Fetch the org-level connection status for an integration. Returns the org-wide (tenant-level) connection status for a single integration. Uniform and CRM-agnostic (status only, no CRM-specific metadata); the org-level connection is the right surface for "is this integration connected" — not the per-user find-users view. Consistent with the in-app integrations UI: org-credential integrations (Salesforce, Hubspot, Slack, Gong, Outreach, Salesloft) report the single org connection read from the backing service directly; every other (per-user) integration is the roll-up of its per-user statuses — Connected when every connected user is Connected, otherwise the most-severe status among them. - integration (required): integration service name (e.g. "Salesforce", "Hubspot", "Google") → {integration, status} Note: status is one of Connected, InTrouble, Disconnected, NeverConnected; for a per-user integration NeverConnected means no user has a connection, for an org-credential integration it means the org has never connected it see: integration-find-users (per-user connection status).',
	},
	'integrations.getGongUsers': {
		riskLevel: 'read',
		description:
			'[operation: integration-gong-users] READ-ONLY Resolve CP user ids to their mapped Gong users (email). Resolves the given Chili Piper user ids to their mapped Gong users. Gong identifies users by email, so each mapped user is just the Gong email. Gong-only; use integration-salesforce-users / integration-hubspot-users for the CRMs. - userIds: Chili Piper user ids to resolve → {UserId: {email}} Note: response is a JSON object keyed by Chili Piper user id; unmapped users are omitted see: integration-find-users (CRM-agnostic mapping status), integration-gong-set-mappings (replace mappings).',
	},
	'integrations.getHubspotTenant': {
		riskLevel: 'read',
		description:
			"[operation: integration-hubspot-tenant] READ-ONLY Fetch the connected HubSpot account's config (portal id, UI domain, account type). Fetches HubSpot-specific account configuration for the authenticated tenant — the connected account's portal id, UI domain, and account type. The tenant is inferred from the API key, so there are no inputs. HubSpot-only; use integration-salesforce-tenant for Salesforce. → {portalId, uiDomain, accountType} see: integration-find-users (CRM-agnostic connection status), integration-salesforce-tenant (Salesforce equivalent).",
	},
	'integrations.getHubspotUsers': {
		riskLevel: 'read',
		description:
			'[operation: integration-hubspot-users] READ-ONLY Resolve CP user ids to their mapped HubSpot users (id, email). Resolves the given Chili Piper user ids to their mapped HubSpot users (HubSpot id and email). HubSpot does not expose name or active status. HubSpot-only; use integration-salesforce-users for Salesforce. - userIds: Chili Piper user ids to resolve → {UserId: {id, email}} Note: response is a JSON object keyed by Chili Piper user id; unmapped users are omitted see: integration-find-users (CRM-agnostic mapping status), integration-salesforce-users (Salesforce equivalent).',
	},
	'integrations.getSalesforceTenant': {
		riskLevel: 'read',
		description:
			"[operation: integration-salesforce-tenant] READ-ONLY Fetch the connected Salesforce org's config (instance URL, org id, sandbox flag). Fetches Salesforce-specific org configuration for the authenticated tenant — the connected org's instance URL, organization id, and whether it is a sandbox. The tenant is inferred from the API key, so there are no inputs. Salesforce-only; use integration-hubspot-tenant for HubSpot. → {instanceUrl, organizationId, isSandbox} see: integration-find-users (CRM-agnostic connection status), integration-hubspot-tenant (HubSpot equivalent).",
	},
	'integrations.getSalesforceUsers': {
		riskLevel: 'read',
		description:
			'[operation: integration-salesforce-users] READ-ONLY Resolve CP user ids to their mapped Salesforce users (id, email, name, active). Resolves the given Chili Piper user ids to their mapped Salesforce users, including the Salesforce id, email, display name, and active flag. Use it to spot deactivated Salesforce users behind CP mappings. Salesforce-only; use integration-hubspot-users for HubSpot. - userIds: Chili Piper user ids to resolve → {UserId: {id, email, name, active}} Note: response is a JSON object keyed by Chili Piper user id; unmapped users are omitted see: integration-find-users (CRM-agnostic mapping status), integration-hubspot-users (HubSpot equivalent).',
	},
	'integrations.getSlackUsers': {
		riskLevel: 'read',
		description:
			'[operation: integration-slack-users] READ-ONLY Resolve CP user ids to their mapped Slack users (Slack id, email, name). Resolves the given Chili Piper user ids to their mapped Slack users — the linked Slack user id plus best-effort email and display name. Slack-only; use integration-salesforce-users / integration-hubspot-users for the CRMs. - userIds: Chili Piper user ids to resolve → {UserId: {id, email, name}} Note: response is a JSON object keyed by Chili Piper user id; unmapped users are omitted see: integration-find-users (CRM-agnostic mapping status), integration-slack-set-mappings (replace mappings).',
	},
	'integrations.getTeamsUsers': {
		riskLevel: 'read',
		description:
			'[operation: integration-teams-users] READ-ONLY Resolve CP user ids to their mapped Microsoft Teams users (Entra id, email, name). Resolves the given Chili Piper user ids to their mapped Microsoft Teams users — the linked Entra object id (aadObjectId) plus best-effort email and display name. Teams-only; use integration-salesforce-users / integration-hubspot-users for the CRMs. - userIds: Chili Piper user ids to resolve → {UserId: {id, email, name}} Note: response is a JSON object keyed by Chili Piper user id; unmapped users are omitted see: integration-find-users (CRM-agnostic mapping status), integration-teams-set-mappings (replace mappings).',
	},
	'integrations.listSalesforceDuplicateRules': {
		riskLevel: 'read',
		description:
			"[operation: salesforce-duplicate-rule-list] READ-ONLY List the Salesforce duplicate rules usable in Matching Hub configs. Lists the duplicate rules defined in the tenant's connected Salesforce org for the given objects. Use developerName values in matching.salesforceDuplicateRules of matching-config-create/update. - dataObjects (req): one or more Salesforce objects, e.g. Lead, Contact, Account. → {rules: [{id, developerName, label, sobjectType, isActive, createdAt, lastModifiedAt}], settingsPageUrlTemplate} see: matching-config-update.",
	},
	'integrations.listSalesloftCadences': {
		riskLevel: 'read',
		description:
			"[operation: integration-salesloft-cadences] READ-ONLY List Salesloft cadences to find a cadenceId for integration-salesloft-add-to-cadence. Lists the tenant's Salesloft cadences so you can find the `cadenceId` to pass to integration-salesloft-add-to-cadence. Paginated. - page (opt, default 0), pageSize (opt, default 10) → {results: [{id, name, state, tags, teamCadence, shared, draft, archived, createdAt, updatedAt}], total, page, pageSize} Note: `id` is the cadence id to pass to integration-salesloft-add-to-cadence ⚠ 422 edge.salesloft-not-connected if Salesloft is not connected for the tenant (or its connection expired) see: integration-salesloft-add-to-cadence (add a prospect to a cadence).",
	},
	'integrations.listSalesloftCadencesSteps': {
		riskLevel: 'read',
		description:
			"[operation: integration-salesloft-cadence-steps] READ-ONLY List the steps of a Salesloft cadence to find a cadenceStepId. Lists the steps of a Salesloft cadence so you can find the `cadenceStepId` to pass to integration-salesloft-add-to-cadence (which otherwise starts at the cadence's first step). Paginated. - cadenceId (required): the cadence whose steps to list - page (opt, default 0), pageSize (opt, default 10) → {results: [{id, name, displayName, stepType, disabled, day, stepNumber, multitouchEnabled, createdAt, updatedAt}], total, page, pageSize} Note: `id` is the cadenceStepId; salesloft only sorts steps by created/updated time, not stepNumber ⚠ 422 edge.salesloft-not-connected if Salesloft is not connected for the tenant (or its connection expired) see: integration-salesloft-cadences (list cadences), integration-salesloft-add-to-cadence.",
	},
	'integrations.listSalesloftUsers': {
		riskLevel: 'read',
		description:
			"[operation: integration-salesloft-users] READ-ONLY List Salesloft users (for assignee resolution). Lists the tenant's Salesloft users — useful to resolve an assignee for integration-salesloft-add-to-cadence (whose assigneeEmail/assigneeCrmId default to the prospect's owner). Paginated. - page (opt, default 0), pageSize (opt, default 10) → {results: [{id, email, name, firstName, lastName, createdAt, updatedAt}], total, page, pageSize} ⚠ 422 edge.salesloft-not-connected if Salesloft is not connected for the tenant (or its connection expired) see: integration-salesloft-add-to-cadence.",
	},
	'integrations.replaceGongUserMappings': {
		riskLevel: 'destructive',
		description:
			'[operation: integration-gong-set-mappings] MUTATING — DESTRUCTIVE, IDEMPOTENT Strict full-replace of the CP↔Gong user mappings for the tenant. Replaces the ENTIRE set of Chili Piper ↔ Gong user mappings for the tenant with the submitted map. This is a strict full-replace, not a merge: any CP user NOT present in the map is left unmapped, and an empty map clears ALL Gong mappings for the tenant. Gong-only; use integration-salesforce-set-mappings / integration-hubspot-set-mappings for the CRMs. - body: a JSON object keyed by Chili Piper user id, whose value is the Gong user\'s email to map that CP user to (e.g. `{" ": "rep@example.com"}`); send `{}` to clear all mappings Note: Gong identifies users by email — the value is the Gong user\'s email, not a numeric id ⚠ atomic: if ANY submitted email does not resolve to a real Gong user, the WHOLE request is rejected (422) and nothing is changed ⚠ every key must be a Chili Piper user id of this tenant (look up ids with user-find); any unknown key → 422 edge.integration-mapping-unknown-users listing them, and nothing is changed → {UserId: {email}} Note: response echoes the resulting full mapping set (the same shape as integration-gong-users), so the caller sees exactly what is now mapped see: integration-gong-users (read current mappings).',
	},
	'integrations.replaceHubspotUserMappings': {
		riskLevel: 'destructive',
		description:
			'[operation: integration-hubspot-set-mappings] MUTATING — DESTRUCTIVE, IDEMPOTENT Strict full-replace of the CP↔HubSpot user mappings for the tenant. Replaces the ENTIRE set of Chili Piper ↔ HubSpot user mappings for the tenant with the submitted map. This is a strict full-replace, not a merge: any CP user NOT present in the map is left unmapped, and an empty map clears ALL HubSpot mappings for the tenant. HubSpot-only; use integration-salesforce-set-mappings for Salesforce. - body: a JSON object keyed by Chili Piper user id, whose value is the bare HubSpot user id to map that CP user to (e.g. `{" ": 12345678}`); send `{}` to clear all mappings Note: only the bare HubSpot id is required — edge resolves each id against live HubSpot to fill in owner id, internal user id, and email ⚠ atomic: if ANY submitted HubSpot id does not resolve to a real HubSpot user (or the resolved user has no email), the WHOLE request is rejected (422) and nothing is changed ⚠ every key must be a Chili Piper user id of this tenant (look up ids with user-find); any unknown key → 422 edge.integration-mapping-unknown-users listing them, and nothing is changed → {UserId: {id, email}} Note: response echoes the resulting full mapping set (the same shape as integration-hubspot-users), so the caller sees exactly what is now mapped see: integration-hubspot-users (read current mappings), integration-salesforce-set-mappings (Salesforce equivalent).',
	},
	'integrations.replaceSalesforceUserMappings': {
		riskLevel: 'destructive',
		description:
			'[operation: integration-salesforce-set-mappings] MUTATING — DESTRUCTIVE, IDEMPOTENT Strict full-replace of the CP↔Salesforce user mappings for the tenant. Replaces the ENTIRE set of Chili Piper ↔ Salesforce user mappings for the tenant with the submitted map. This is a strict full-replace, not a merge: any CP user NOT present in the map is left unmapped, and an empty map clears ALL Salesforce mappings for the tenant. Salesforce-only; use integration-hubspot-set-mappings for HubSpot. - body: a JSON object keyed by Chili Piper user id, whose value is the bare Salesforce user id to map that CP user to (e.g. `{" ": "0055g00000AbCdEfGh"}`); send `{}` to clear all mappings Note: only the bare Salesforce id is required — edge resolves each id against live Salesforce to fill in email, name, and active flag ⚠ each Salesforce id must be 15 or 18 alphanumeric characters, and the last 3 chars of an 18-char id must be a valid Salesforce case-checksum suffix (A-Z or 0-5, any case), else 400 edge.bad-request (nothing is changed) Note: ids are matched case-safely: a 15-char id and its 18-char form are the same user, and an 18-char id is read case-insensitively (its case comes from the suffix); ids are echoed and reported in the canonical 18-char form ⚠ atomic: if ANY submitted Salesforce id does not resolve to a real Salesforce user, the WHOLE request is rejected (422) and nothing is changed; if Salesforce itself rejects the lookup → 400 edge.salesforce-request-rejected with the Salesforce reason ⚠ every key must be a Chili Piper user id of this tenant (look up ids with user-find); any unknown key → 422 edge.integration-mapping-unknown-users listing them, and nothing is changed ⚠ each Salesforce user can be mapped to at most one CP user; the same Salesforce id (in any form) under two keys → 422 edge.integration-mapping-duplicate-crm-users naming the Salesforce id and its CP users, and nothing is changed ⚠ two Salesforce users that share one email cannot be mapped to different CP users → 422 edge.integration-mapping-duplicate-crm-email naming the email and the CP users, and nothing is changed → {UserId: {id, email, name, active}} Note: response echoes the resulting full mapping set (the same shape as integration-salesforce-users), so the caller sees exactly what is now mapped see: integration-salesforce-users (read current mappings), integration-hubspot-set-mappings (HubSpot equivalent).',
	},
	'integrations.replaceSlackUserMappings': {
		riskLevel: 'destructive',
		description:
			'[operation: integration-slack-set-mappings] MUTATING — DESTRUCTIVE, IDEMPOTENT Strict full-replace of the CP↔Slack user mappings for the tenant. Replaces the ENTIRE set of Chili Piper ↔ Slack user mappings for the tenant with the submitted map. This is a strict full-replace, not a merge: any CP user NOT present in the map is left unmapped, and an empty map clears ALL Slack mappings for the tenant. Slack-only; use integration-salesforce-set-mappings / integration-hubspot-set-mappings for the CRMs. - body: a JSON object keyed by Chili Piper user id, whose value is the Slack user id to map that CP user to (e.g. `{" ": "U01ABC2DE3F"}`); send `{}` to clear all mappings Note: only the bare Slack user id is required — edge validates it against the tenant\'s Slack users and fills in email and display name ⚠ atomic: if ANY submitted Slack user id is not a real Slack user for the tenant, the WHOLE request is rejected (422) and nothing is changed ⚠ every key must be a Chili Piper user id of this tenant (look up ids with user-find); any unknown key → 422 edge.integration-mapping-unknown-users listing them, and nothing is changed → {UserId: {id, email, name}} Note: response echoes the resulting full mapping set (the same shape as integration-slack-users), so the caller sees exactly what is now mapped see: integration-slack-users (read current mappings).',
	},
	'integrations.replaceTeamsUserMappings': {
		riskLevel: 'destructive',
		description:
			'[operation: integration-teams-set-mappings] MUTATING — DESTRUCTIVE, IDEMPOTENT Strict full-replace of the CP↔Microsoft Teams user mappings for the tenant. Replaces the ENTIRE set of Chili Piper ↔ Microsoft Teams user mappings for the tenant with the submitted map. This is a strict full-replace, not a merge: any CP user NOT present in the map is left unmapped, and an empty map clears ALL Teams mappings for the tenant. Teams-only; use integration-salesforce-set-mappings / integration-hubspot-set-mappings for the CRMs. - body: a JSON object keyed by Chili Piper user id, whose value is the Entra object id (aadObjectId) of the Teams user to map that CP user to (e.g. `{" ": "8b0f1c2d-3e4f-5a6b-7c8d-9e0f1a2b3c4d"}`); send `{}` to clear all mappings Note: only the bare Entra object id is required — edge validates it against the tenant\'s Microsoft directory and fills in email and display name ⚠ atomic: if ANY submitted object id is not a real Microsoft directory user, the WHOLE request is rejected (422) and nothing is changed ⚠ every key must be a Chili Piper user id of this tenant (look up ids with user-find); any unknown key → 422 edge.integration-mapping-unknown-users listing them, and nothing is changed → {UserId: {id, email, name}} Note: response echoes the resulting full mapping set (the same shape as integration-teams-users), so the caller sees exactly what is now mapped see: integration-teams-users (read current mappings).',
	},
	'integrations.searchSalesloftProspect': {
		riskLevel: 'read',
		description:
			'[operation: integration-salesloft-prospect-find] READ-ONLY Look up a Salesloft prospect by email and/or CRM id. Looks up a single Salesloft prospect by email and/or CRM record id — use it to check whether a prospect already exists (and get their id) before enrolling them with integration-salesloft-add-to-cadence. At least one of email / crmId is required; email is preferred when both are given. - email (opt): prospect email to match - crmId (opt): prospect CRM record id to match → {prospect: {id, email, crmId, crmObjectType}} Note: `prospect` is null when no match is found ⚠ 400 if neither email nor crmId is provided; 422 edge.salesloft-not-connected if Salesloft is not connected for the tenant see: integration-salesloft-add-to-cadence.',
	},
	'integrations.searchUsers': {
		riskLevel: 'read',
		description:
			'[operation: integration-find-users] READ-ONLY Find users filtered by their integration connection status. Returns a paginated list of users with, per integration service, their connection status and CRM user-mapping status. Use this to audit who is disconnected, in trouble, or unmapped for a given integration (Salesforce, HubSpot, Google, etc.). Both maps come from the same aggregated source the in-app UI uses, for consistency. - integrations (opt): list of integration service names to include in the response (e.g. ["Salesforce","Google"]); omit to return all known connections/mappings for each user Note: when specified, users with no record for an integration are returned with connection status "NeverConnected" and mapping status "Unmapped" Note: "PhoneVerified" is a special dialer integration — its connection status reports whether the user has a verified outgoing caller id (Connected = can accept live calls, else NeverConnected). It is sourced from the dialer service, has no mapping status, and is only resolved when explicitly listed in `integrations` (never appears when `integrations` is omitted) - statuses (opt): filter to users who have at least one matching status across the requested integrations; supported values: Connected, InTrouble, Disconnected, NeverConnected (default: all) Note: NeverConnected requires `integrations` to be specified (returns 400 otherwise, since without a list of integrations there is no defined set to check against) - page (opt, default 0), pageSize (opt, default 10) → {results: [{userId, email, name, connections: {IntegrationService: status}, mappings: {IntegrationService: status}, notifiedAt}], total, page, pageSize} Note: `connections` maps integration service name to connection status (e.g. `{"Salesforce":"Disconnected","Google":"Connected"}`); `mappings` maps integration service name to CRM user-mapping status (Mapped or Unmapped); `notifiedAt` lists the last-notified time per integration if the user received a disconnection notification ⚠ in-memory filtering: the backend fetches up to 5000 users per call; tenants with more than 5000 users may receive incomplete results see: user-find-by-filter (general-purpose user search), user-read (full user profile by id).',
	},
	'integrations.updateSalesloftAddToCadence': {
		riskLevel: 'destructive',
		description:
			"[operation: integration-salesloft-add-to-cadence] MUTATING — has external side effects Add a prospect to a Salesloft cadence. Adds a prospect to a Salesloft cadence, resolving the prospect and assignee against Salesloft. The prospect is referenced by email and/or CRM record id (email is preferred when both are given); the assignee defaults to the prospect's owner and the cadence step defaults to the cadence's first step. Confirm-first by design — run it after a rep has confirmed the action, since it enrolls the prospect in a live cadence. - cadenceId (required): Salesloft cadence id to add the prospect to - prospectEmail / prospectCrmId (at least one required): who to add; email is preferred when both are supplied - assigneeEmail / assigneeCrmId (opt): the Salesloft user to own the membership; defaults to the prospect's owner - cadenceStepId (opt): step to start on; defaults to the cadence's first step → {prospectId, userId, cadenceId} Note: ids are the Salesloft-resolved prospect, assignee user, and cadence ⚠ writes to Salesloft: this enrolls the prospect in an active cadence and may trigger outreach — use confirm-first ⚠ 409 edge.salesloft-prospect-already-in-cadence if the prospect is already enrolled (nothing changes); 404 edge.salesloft-prospect-not-found if no prospect matches; 422 edge.salesloft-request-rejected if Salesloft rejects the request (e.g. invalid cadence or step, cadence has no steps, assignee does not own the cadence); 422 edge.salesloft-permission-denied if the Salesloft user that connected Chili Piper lacks a Salesloft permission; 422 edge.salesloft-not-connected if Salesloft is not connected see: integration-find-users (per-user integration connection status).",
	},
	'knowledgeBase.deleteEntries': {
		riskLevel: 'destructive',
		description:
			'[operation: knowledge-base-delete] MUTATING — DESTRUCTIVE, IDEMPOTENT Delete a Chat AI knowledge base entry. Deletes a knowledge base entry and its stored content. Chat AI stops using it immediately. Deleting an entry that does not exist succeeds. → {} see: knowledge-base-list (find id).',
	},
	'knowledgeBase.listEntries': {
		riskLevel: 'read',
		description:
			"[operation: knowledge-base-list] READ-ONLY List a workspace's Chat AI knowledge base entries. Lists the entries of a workspace's Chat AI knowledge base — the files and web pages Chat AI answers from. Each entry reports its source and processing status; only Ready entries are searchable. Pages start at 0; pageSize defaults to 10. → {results: [{id, title, sourceType, status, failureReason, fileName, mediaType, fileSizeBytes, urls, createdAt, createdBy, updatedAt, updatedBy}], total, page, pageSize} Note: sourceType is one of File | Link | NestedLinks | WorkspaceSummary; status is one of Processing | Ready | Failed see: workspace-list (find workspaceId).",
	},
	'knowledgeBase.listEntriesGet': {
		riskLevel: 'read',
		description:
			'[operation: knowledge-base-get] READ-ONLY Get one Chat AI knowledge base entry. Reads one knowledge base entry. Poll it after knowledge-base-file-upload until status is no longer Processing. → {id, title, sourceType, status, failureReason, fileName, mediaType, fileSizeBytes, urls, createdAt, createdBy, updatedAt, updatedBy} see: knowledge-base-list (find id).',
	},
	'knowledgeBase.uploadsEntriesFile': {
		riskLevel: 'write',
		description:
			"[operation: knowledge-base-file-upload] MUTATING Add a text file (Markdown, plain text, HTML or CSV) to a workspace's Chat AI knowledge base. Adds a text file to a workspace's Chat AI knowledge base, so Chat AI can answer visitors from it. Send the full file text as content. Accepted formats: Markdown (.md), plain text (.txt), HTML (.html) and CSV (.csv); the format is taken from mediaType, else from the fileName extension. Binary formats (PDF, Word, PowerPoint) are not accepted here — convert them to Markdown first. The whole request must stay under 128 KB (about 120 KB of text); split a larger file into several uploads. Each upload creates a new entry; to replace a file, upload the new version and delete the old entry. Processing is asynchronous: the entry starts as Processing; poll knowledge-base-get until it is Ready or Failed. Note: the entry is attributed to the calling user; with an API key, to the user who created the key, else to a workspace admin. → {id, title, sourceType, status, failureReason, fileName, mediaType, fileSizeBytes, urls, createdAt, createdBy, updatedAt, updatedBy} see: knowledge-base-get (poll status), knowledge-base-list (find duplicates), workspace-list (find workspaceId).",
	},
	'matchingConfigs.create': {
		riskLevel: 'write',
		description:
			'[operation: matching-config-create] MUTATING Create a Matching Hub config (the workspace default when configId is omitted); live immediately. Creates a Matching Hub config. It is live immediately for routers that use this config type. - type (req): config family (source → matched record), one of: leadToAccount | deanonToAccount | leadToDuplicateLead | contactToDuplicateLead | contactToDuplicateContact leadToDuplicateContact prospectToLead | prospectToContact | leadToCase | contactToCase | leadToOpportunity | contactToOpportunity leadToRelatedLead | child Note: deanonToAccount = match a website visitor\'s de-anonymized company/person to an Account; prospect = a person that is not yet a CRM record (e.g. a form submitter); child = match from a record to one of its child records (e.g. Account → Opportunities) via a relatedChildObjectRef ending in __rc. - workspaceId (req): the workspace. - configId (opt): id of an additional (non-default) config; omit to create the workspace default config. Required for child (the relatedChildObjectRef, e.g. "LatestOpp__rc"). - body (req): {label?, enabled?, matching?, filters?, tiebreaks, leadDomainFilters?, child-only fields} - matching (opt): toggles; ONLY these apply per type (others → 400): leadToAccount, deanonToAccount: websiteDomainMatchEnabled, contactEmailDomainMatchingEnabled, salesforceDuplicateMatchEnabled, salesforceDuplicateRules, useSosl, templatedQueryMatchEnabled, queryTemplate {queryType, query}, emailEncrypted, queryContactsAndWebsiteTogether duplicate lead/contact + prospect types: exactEmailMatchEnabled, salesforceDuplicateMatchEnabled, salesforceDuplicateRules leadToRelatedLead: strictDomainMatch, emailEncrypted case, opportunity, child: none Note: salesforceDuplicateRules = developerName values from salesforce-duplicate-rule-list. - filters (opt): condition tree on the candidate record; every node has a "type": {type: "ConditionGroup", operator: "and"|"or", conditions: [...]} {type: "StaticValueCondition", dataReference: {source: "SF", object: "Account", field: "Type"}, operator, value} {type: "SingleParameterCondition", dataReference, operator: "empty"|"notEmpty"} {type: "EvaluableCondition", dataReference, operator, evaluable: {type: "RelativeDay", offset, length}} {type: "SourceFieldCondition", sourceField: "Country", operator, dataReference} {type: "DeanonymizedFieldCondition", source: "company"|"person", sourceField, operator, dataReference} Note: SourceFieldCondition compares with a field of the source lead/contact/prospect; not for child or deanonToAccount. DeanonymizedFieldCondition compares with a de-anonymized company/person field; only inside deanonToAccount Advanced tiebreaks. - tiebreaks: ordered list, each one of: {type: "Field", object: "Account", field: "LastModifiedDate", action: "pickMax"|"pickMin", nullsLast?} {type: "Field", object: "Account", smartField: "NumberOfContacts", action} {type: "Advanced", description?, conditions: , action} - leadDomainFilters (opt, leadToAccount/deanonToAccount/leadToRelatedLead): {mode: "chiliDefaultsPlus"|"onlyUserSpecified", domains} - doNotMatchWhenInconclusiveAfterFilters (opt, default false): no match when filters leave several tied candidates - child only: sourceObject, targetObjectRelation, targetObject (required on create) → {id, type, isDefault, label, enabled, revision, matching?, filters?, tiebreaks: [...], leadDomainFilters?, sourceObject?, targetObjectRelation?, targetObject?, doNotMatchWhenInconclusiveAfterFilters?, createdAt, updatedAt} ⚠ leadToAccount and deanonToAccount need a Field tiebreak on CreatedDate or LastModifiedDate see: matching-config-get (copy an existing config), salesforce-duplicate-rule-list.',
	},
	'matchingConfigs.delete': {
		riskLevel: 'destructive',
		description:
			"[operation: matching-config-delete] MUTATING — DESTRUCTIVE Delete a Matching Hub config; matching falls back to the default. Deletes a Matching Hub config. Deleting the workspace default reverts the type to the built-in default. - type (req): config family (source → matched record), one of: leadToAccount | deanonToAccount | leadToDuplicateLead | contactToDuplicateLead | contactToDuplicateContact leadToDuplicateContact prospectToLead | prospectToContact | leadToCase | contactToCase | leadToOpportunity | contactToOpportunity leadToRelatedLead | child Note: deanonToAccount = match a website visitor's de-anonymized company/person to an Account; prospect = a person that is not yet a CRM record (e.g. a form submitter); child = match from a record to one of its child records (e.g. Account → Opportunities) via a relatedChildObjectRef ending in __rc. - workspaceId (req): the workspace. - configId (opt): omit for the workspace default config of the type. Required for child. - revision (opt): expected current revision; omit to use the latest revision. → the deleted config {id, type, isDefault, label, enabled, revision, matching?, filters?, tiebreaks: [...], leadDomainFilters?, sourceObject?, targetObjectRelation?, targetObject?, doNotMatchWhenInconclusiveAfterFilters?, createdAt, updatedAt} ⚠ routers that reference a deleted non-default config stop matching with it see: matching-config-list.",
	},
	'matchingConfigs.get': {
		riskLevel: 'read',
		description:
			"[operation: matching-config-get] READ-ONLY Fetch one Matching Hub config; omit configId for the workspace default. Fetches one Matching Hub config with its matching toggles, filters and tiebreaks. - type (req): config family (source → matched record), one of: leadToAccount | deanonToAccount | leadToDuplicateLead | contactToDuplicateLead | contactToDuplicateContact leadToDuplicateContact prospectToLead | prospectToContact | leadToCase | contactToCase | leadToOpportunity | contactToOpportunity leadToRelatedLead | child Note: deanonToAccount = match a website visitor's de-anonymized company/person to an Account; prospect = a person that is not yet a CRM record (e.g. a form submitter); child = match from a record to one of its child records (e.g. Account → Opportunities) via a relatedChildObjectRef ending in __rc. - workspaceId (req): the workspace. - configId (opt): config id from matching-config-list; omit for the workspace default config of the type (the built-in default when none is stored). Required for child. → {id, type, isDefault, label, enabled, revision, matching?, filters?, tiebreaks: [...], leadDomainFilters?, sourceObject?, targetObjectRelation?, targetObject?, doNotMatchWhenInconclusiveAfterFilters?, createdAt, updatedAt} see: matching-config-list, matching-config-update.",
	},
	'matchingConfigs.getOverrides': {
		riskLevel: 'read',
		description:
			"[operation: matching-overrides-get] READ-ONLY Read the tenant-wide Matching Hub overrides. Reads the tenant-wide matching overrides. A non-null override wins over the value in every workspace's configs. → {useSoslInLeadToAccount, contactEmailDomainMatchingEnabledInLeadToAccount, emailEncrypted, leadToAccountEnabled, prospectToLeadMatchingEnabled, prospectToContactMatchingEnabled, revision, updatedAt} see: matching-overrides-update.",
	},
	'matchingConfigs.list': {
		riskLevel: 'read',
		description:
			"[operation: matching-config-list] READ-ONLY List a workspace's Matching Hub configs (all types, or one type). Lists the Matching Hub configs of a workspace so you can find config ids before get/update/delete. Paging defaults to page 0 / pageSize 50. - workspaceId (req): the workspace. - type (opt): only configs of this type (see matching-config-get for the values). - label (opt): fuzzy filter on the config label. → {results: [{id, type, isDefault, label, sourceObject, targetObject, enabled, revision, updatedAt}], total, page, pageSize} Note: a type with no stored config still has a built-in default — matching-config-get without configId returns it. see: matching-config-get (full config).",
	},
	'matchingConfigs.update': {
		riskLevel: 'destructive',
		description:
			"[operation: matching-config-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Partially update a Matching Hub config; omitted fields keep their value. Partially updates a Matching Hub config: Edge reads the current config, applies the given fields and saves it. Only given fields change; `matching` toggles merge one by one; `tiebreaks` replaces the whole list; set removeFilters=true to drop all filters. Live immediately. - type (req): config family (source → matched record), one of: leadToAccount | deanonToAccount | leadToDuplicateLead | contactToDuplicateLead | contactToDuplicateContact leadToDuplicateContact prospectToLead | prospectToContact | leadToCase | contactToCase | leadToOpportunity | contactToOpportunity leadToRelatedLead | child Note: deanonToAccount = match a website visitor's de-anonymized company/person to an Account; prospect = a person that is not yet a CRM record (e.g. a form submitter); child = match from a record to one of its child records (e.g. Account → Opportunities) via a relatedChildObjectRef ending in __rc. - workspaceId (req): the workspace. - configId (opt): omit for the workspace default config of the type. Required for child. - revision (opt): expected current revision; the save fails on a mismatch. Omit to use the latest revision. - body (req): any subset of {label, enabled, matching, filters, removeFilters, tiebreaks, leadDomainFilters, child-only fields}; same field rules as matching-config-create. → {id, type, isDefault, label, enabled, revision, matching?, filters?, tiebreaks: [...], leadDomainFilters?, sourceObject?, targetObjectRelation?, targetObject?, doNotMatchWhenInconclusiveAfterFilters?, createdAt, updatedAt} see: matching-config-get, salesforce-duplicate-rule-list.",
	},
	'matchingConfigs.updateOverrides': {
		riskLevel: 'write',
		description:
			'[operation: matching-overrides-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Partially update the tenant-wide Matching Hub overrides. Partially updates the tenant-wide matching overrides; omitted fields keep their current value. Affects every workspace immediately. - revision (opt): expected current revision; omit to use the latest revision. - body (req): any subset of {useSoslInLeadToAccount, contactEmailDomainMatchingEnabledInLeadToAccount, emailEncrypted, leadToAccountEnabled, prospectToLeadMatchingEnabled, prospectToContactMatchingEnabled} (booleans) → the updated overrides ⚠ tenant-wide: e.g. leadToAccountEnabled=false turns lead-to-account matching off in all workspaces see: matching-overrides-get.',
	},
	'meetingPrepBriefs.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-prep-brief-delete] MUTATING — DESTRUCTIVE Delete a Meeting Prep brief; its meeting types stop getting briefs. Deletes a brief. All its meeting types stop getting Meeting Prep briefs. To disable Meeting Prep for only some meeting types, remove them from `meetingTypeIds` with meeting-prep-brief-upsert instead. → {} Note: an unknown brief id (or one in another workspace) returns a 404. ⚠ irreversible via API see: meeting-prep-brief-list (confirm the briefId and workspaceId before deleting).',
	},
	'meetingPrepBriefs.get': {
		riskLevel: 'read',
		description:
			'[operation: meeting-prep-brief-get] READ-ONLY Fetch one Meeting Prep brief by id. Fetches one Meeting Prep brief by id. → {id, workspaceId, name, description?, inviteTitle?, prompt, meetingTypeIds: [id], webSearch: bool, crm: {type: "NoCrm"} | {type: "Salesforce", lead, contact, account, relatedOpportunities, relatedCases} | {type: "Hubspot", contact, company, relatedDeals, relatedTickets}, enrichmentProviders: ["LeadIQ"|"Apollo"|"ZoomInfo"|"Lusha"], clayTables: [{id, description}], guestDataScope: "PrimaryOnly"|"AllExternalGuests", recipients: "AllInternalAttendees"|"AssigneeIfPresentElseHost", deliveryChannels: ["CalendarEvent"|"Slack"], generationTiming: "WhenBooked"|"BeforeMeeting", generationLeadTime?, updatedAt} Note: an unknown brief id (or one in another workspace) returns a 404. see: meeting-prep-brief-list (find the briefId and workspaceId).',
	},
	'meetingPrepBriefs.list': {
		riskLevel: 'read',
		description:
			'[operation: meeting-prep-brief-list] READ-ONLY List Meeting Prep briefs and the meeting types each one runs for. Lists Meeting Prep briefs. A brief is an AI prompt that writes a pre-meeting summary for the meeting types in its `meetingTypeIds`. Omit workspaceId to list across every workspace; pass `name` to filter by name. → {id, workspaceId, name, description?, inviteTitle?, prompt, meetingTypeIds: [id], webSearch: bool, crm: {type: "NoCrm"} | {type: "Salesforce", lead, contact, account, relatedOpportunities, relatedCases} | {type: "Hubspot", contact, company, relatedDeals, relatedTickets}, enrichmentProviders: ["LeadIQ"|"Apollo"|"ZoomInfo"|"Lusha"], clayTables: [{id, description}], guestDataScope: "PrimaryOnly"|"AllExternalGuests", recipients: "AllInternalAttendees"|"AssigneeIfPresentElseHost", deliveryChannels: ["CalendarEvent"|"Slack"], generationTiming: "WhenBooked"|"BeforeMeeting", generationLeadTime?, updatedAt} see: meeting-prep-brief-meeting-type-usages (which meeting types have Meeting Prep enabled), meeting-prep-brief-upsert (create or change a brief).',
	},
	'meetingPrepBriefs.listMeetingTypeUsages': {
		riskLevel: 'read',
		description:
			'[operation: meeting-prep-brief-meeting-type-usages] READ-ONLY List the meeting types that have Meeting Prep enabled, with their brief. Lists every meeting type that has Meeting Prep enabled and the brief that serves it. A meeting type that is not in this list has Meeting Prep disabled. Omit workspaceId to list across every workspace. → [{workspaceId, meetingTypeId, briefId, briefName}] see: meeting-prep-brief-upsert (enable or disable Meeting Prep for a meeting type), meeting-type-list (all meeting types).',
	},
	'meetingPrepBriefs.upsert': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-prep-brief-upsert] MUTATING — DESTRUCTIVE, IDEMPOTENT Create a Meeting Prep brief, or change one (incl. enable/disable it for meeting types). Creates a brief (omit `briefId`) or updates one (pass `briefId`). On update, send only the fields to change; omitted fields keep their value. On create, `name` and `prompt` are required; defaults: no meeting types, webSearch true, crm NoCrm, no enrichment, no Clay, guestDataScope PrimaryOnly, recipients AssigneeIfPresentElseHost, deliveryChannels [CalendarEvent], generationTiming WhenBooked. - Enable Meeting Prep for a meeting type: add its id to `meetingTypeIds` (send the full list; it replaces the current one). Disable it: remove the id. A meeting type can be in at most one brief; remove it from the other brief first, else 400. - `generationTiming` "BeforeMeeting" needs `generationLeadTime` (e.g. "2 hours"); "WhenBooked" ignores it. - `description` / `inviteTitle`: an empty string clears the value. → {id, workspaceId, name, description?, inviteTitle?, prompt, meetingTypeIds: [id], webSearch: bool, crm: {type: "NoCrm"} | {type: "Salesforce", lead, contact, account, relatedOpportunities, relatedCases} | {type: "Hubspot", contact, company, relatedDeals, relatedTickets}, enrichmentProviders: ["LeadIQ"|"Apollo"|"ZoomInfo"|"Lusha"], clayTables: [{id, description}], guestDataScope: "PrimaryOnly"|"AllExternalGuests", recipients: "AllInternalAttendees"|"AssigneeIfPresentElseHost", deliveryChannels: ["CalendarEvent"|"Slack"], generationTiming: "WhenBooked"|"BeforeMeeting", generationLeadTime?, updatedAt} Note: meeting types must belong to the brief\'s workspace. Briefs run the AI per booked meeting, which uses Meeting Prep credits. ⚠ takes effect for new bookings immediately see: meeting-prep-brief-get (read before editing), meeting-prep-brief-meeting-type-usages (check which brief has a meeting type), meeting-type-list (find meeting type ids).',
	},
	'meetingReminders.create': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-reminder-create] MUTATING Create a reminder in a workspace to later attach to meeting types. Creates a reminder in a workspace; attach it to a meeting type afterwards with meeting-type-attach-reminder. `trigger` is {kind, offset}: kind is "BeforeMeeting"/"BeforeMeetingNoResponse"/"AfterMeeting" and offset (e.g. "1 hour") is required. `title` is the email subject (Email only; ignored for Sms). `sendTo` (recipients) and `sendFrom` (sender identity) are Email-only; `smsSendFrom` (sender number) is Sms-only — each defaults to the backend value (SendToAllGuests / SendFromHost / AnyNumber) when omitted. → {id, workspaceId, channel: "Email"|"Sms", trigger: {kind, offset}, name, title?, body, sendTo?: "SendToAllGuests"|"SendToMainGuestOnly", sendFrom?: "SendFromHost"|"SendFromBooker"|"SendFromNoReply", smsSendFrom?: "AnyNumber"|"LocalAreaNumber"} Note: other advanced send-restrictions are backend-defaulted and not settable here. see: meeting-type-reminder-list (find a workspaceId), meeting-type-reminder-update (edit afterwards).',
	},
	'meetingReminders.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-reminder-delete] MUTATING — DESTRUCTIVE Delete a reminder entirely. Deletes a reminder entirely. To stop one meeting type sending it while keeping the reminder, use meeting-type-detach-reminder instead. → {} Note: an unknown reminder id (or one in another workspace) returns a typed 404, not a silent success — the id is verified in the workspace before deletion. ⚠ irreversible via API; any meeting types referencing this reminder stop sending it see: meeting-type-reminder-list (confirm the reminderId and workspaceId before deleting).',
	},
	'meetingReminders.list': {
		riskLevel: 'read',
		description:
			'[operation: meeting-type-reminder-list] READ-ONLY Browse the tenant\'s meeting-type reminders (Email/SMS notifications). Browses the tenant\'s reminders — workspace-scoped Email/Sms notifications that meeting types attach to fire before or after the meeting. Omit workspaceId to fan out across every workspace; pass it to scope to one. → [{id, workspaceId, channel: "Email"|"Sms", trigger: {kind: "BeforeMeeting"|"BeforeMeetingNoResponse"|"AfterMeeting", offset}, name, title?, body, sendTo?: "SendToAllGuests"|"SendToMainGuestOnly", sendFrom?: "SendFromHost"|"SendFromBooker"|"SendFromNoReply", smsSendFrom?: "AnyNumber"|"LocalAreaNumber"}] Note: sendTo/sendFrom are Email-only; smsSendFrom is Sms-only. Other advanced send-restrictions are managed by the backend and not exposed. see: meeting-type-reminder-create (add one), meeting-type-reminder-update (edit one), meeting-type-reminder-delete (remove one).',
	},
	'meetingReminders.update': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-reminder-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Edit a reminder in place; attached meeting types pick up the change. Edits a reminder in place — attached meeting types pick up the change automatically. Send only the fields you want to change; the channel is fixed and cannot switch between Email and Sms. `trigger` is {kind, offset} (both required; omit trigger to keep the current one). `sendTo`/`sendFrom` patch the Email recipients/sender identity; `smsSendFrom` patches the Sms sender number — omit to keep the current value; fields for the other channel are ignored. → {id, workspaceId, channel: "Email"|"Sms", trigger: {kind, offset}, name, title?, body, sendTo?: "SendToAllGuests"|"SendToMainGuestOnly", sendFrom?: "SendFromHost"|"SendFromBooker"|"SendFromNoReply", smsSendFrom?: "AnyNumber"|"LocalAreaNumber"} Note: other advanced send-restrictions are preserved unchanged. ⚠ takes effect immediately see: meeting-type-reminder-list (find the reminderId and workspaceId before editing).',
	},
	'meetingTypeFolders.create': {
		riskLevel: 'write',
		description:
			'[operation: meeting-type-folder-create] MUTATING Create a meeting type folder in a workspace. Creates a meeting type folder (asset group) in the workspace. The folder starts empty; assign meeting type items to it with meeting-type-folder-move / meeting-type-folder-move-bulk. → {id, name, displayOrder, itemCount: 0, revision} see: meeting-type-folder-move (assign a meeting type to the new folder), meeting-type-folder-list (list folders).',
	},
	'meetingTypeFolders.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-folder-delete] MUTATING — DESTRUCTIVE Delete a meeting type folder; its members become ungrouped. Deletes a meeting type folder. Member meeting type items are not deleted — they are detached (moved to ungrouped). Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it via meeting-type-folder-list right before calling). → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. ⚠ revision conflict = re-fetch via meeting-type-folder-list and retry see: meeting-type-folder-list (get a fresh folderId+revision immediately before calling).',
	},
	'meetingTypeFolders.list': {
		riskLevel: 'read',
		description:
			'[operation: meeting-type-folder-list] READ-ONLY List the meeting type folders in a workspace. Lists the meeting type folders (asset groups) in a workspace, ordered by display order. Use this to discover folderIds and grab a fresh revision before renaming or deleting a folder. → [{id, name, displayOrder, itemCount, revision}] Note: HTTP and CLI return the bare array; the MCP tool wraps it as {items: [...]}. ⚠ call immediately before meeting-type-folder-rename / meeting-type-folder-delete to get a fresh revision — a stale revision causes a conflict error see: meeting-type-folder-create (add a folder), meeting-type-folder-move (assign a meeting type to a folder).',
	},
	'meetingTypeFolders.moveMove': {
		riskLevel: 'write',
		description:
			'[operation: meeting-type-folder-move] MUTATING — DESTRUCTIVE Assign one meeting type to a folder, or clear its folder membership. Assigns one meeting type to a folder, or clears its folder membership when folderId is omitted (null) — last-write-wins. → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. see: meeting-type-folder-list (find a folderId), meeting-type-folder-move-bulk (assign many meeting type items at once).',
	},
	'meetingTypeFolders.rename': {
		riskLevel: 'write',
		description:
			'[operation: meeting-type-folder-rename] MUTATING — DESTRUCTIVE Rename a meeting type folder. Renames a meeting type folder. Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it via meeting-type-folder-list right before calling). → {id, name, displayOrder, itemCount, revision} ⚠ revision conflict = re-fetch via meeting-type-folder-list and retry see: meeting-type-folder-list (get a fresh folderId+revision immediately before calling).',
	},
	'meetingTypeFolders.updateMoveBulk': {
		riskLevel: 'write',
		description:
			'[operation: meeting-type-folder-move-bulk] MUTATING — DESTRUCTIVE Assign many meeting type items to a folder in one request. Assigns multiple meeting type items to a folder, or clears their folder membership when folderId is omitted (null), in one request — last-write-wins. → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. see: meeting-type-folder-list (find a folderId), meeting-type-folder-move (assign a single meeting type).',
	},
	'meetingTypes.attachReminders': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-attach-reminder] MUTATING — IDEMPOTENT, has external side effects Attach an existing reminder to a team meeting type. Links an existing reminder to a team meeting type so it starts sending it, and returns the updated meeting type. The reminder must live in the same workspace (create one with meeting-type-reminder-create). Idempotent: re-attaching an already-attached reminder is a no-op. → {id, workspaceId, name, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, sharedWith?: {type: "Workspace"}|{type: "Teams", teamIds}, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}], availability?: {minimumNotice, bookingWindow, slotIncrement: {type: "Dynamic"}|{type: "Fixed", every}}, schedule?: {type: "HostWorkingHours"}|{type: "Fixed", workingHours: {monday..sunday: [{start, end}]}, timezone?, forceGuestTimezone, activeFrom?, activeTo?}, assigneesMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", numberOfMeetings, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} ⚠ takes effect immediately see: meeting-type-reminder-create (make a reminder first), meeting-type-get (confirm the association), meeting-type-detach-reminder (remove it).',
	},
	'meetingTypes.create': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-create] MUTATING Create a reusable team meeting type with product defaults filled in. Creates a reusable team meeting type; the backend fills in product defaults for anything you omit. Only name, duration ("30 minutes") and the default location are set by the create call itself — description, inviteTitle, inviteDescription, location alternatives, availability, schedule, assigneesMeetingLimit, and the admin scheduling link that carries sharedWith are applied by FURTHER calls immediately after. `description` is internal (never shown to guests); to set the guest-facing calendar invite use inviteTitle/inviteDescription, both of which accept {!CP.Object.Field} merge tags (e.g. {!CP.DataField.FirstName}). `sharedWith` is {type: "Workspace"} or {type: "Teams", teamIds}; supplying it provisions the admin (one-on-one) scheduling link that carries the scope — omit it and sharing can only be set later by managing that link directly. Note: if a follow-up call fails, the new meeting type is deleted (rolled back) and the original error is returned, so you can retry safely. If the rollback also fails, or the meeting type came from an earlier call with the same idempotencyKey (never deleted), the error is edge.meeting-type-create-incomplete: it names the meeting type id and the failed step — delete it with meeting-type-delete, fix it with meeting-type-update, or retry with the same idempotencyKey. - location (opt): {default: , others: [ ]}; omit to keep the workspace default. Each is one of: {type: "ZoomOneTimeLink"|"TeamsMeetingLink"|"GongLink"|"GoToMeetingLink"|"RingCentralLink"|"WebexLink"|"HostsDefaultConferenceDetails"|"HostsDefaultPhysicalLocation", index, host: "Host"|"AssigneeIfExists"|"BookerIfExists"} {type: "CalendarPlatformConference", index} {type: "AskTheGuest", index} {type: "DefinedInMeetingType", index, value?} - availability (opt): {minimumNotice?, bookingWindow?, slotIncrement?: {type: "Dynamic"}|{type: "Fixed", every}}; durations like "24 hours" or "PT72H"; omitted sub-fields keep the product default. - schedule (opt): {type: "HostWorkingHours"} (each host\'s own working hours, the default) or {type: "Fixed", workingHours: {monday: [{start: "09:00", end: "17:00"}], ...}, timezone?, forceGuestTimezone?, activeFrom?, activeTo?}; a weekday left empty is not bookable; end "00:00" means midnight; timezone null means each host\'s timezone. - assigneesMeetingLimit (opt): caps meetings of this type per assignee — {type: "NoMeetingLimit"} or {type: "SetMeetingLimit", numberOfMeetings, reset}; reset is one of: {type: "Daily", every, startsOn, resetLocalTime: "00:00", timezone} {type: "Weekly", every, startsOn, resetDayOfWeek: "MONDAY".."SUNDAY", timezone} {type: "Monthly", every, startsOn, resetDay: 1..28, timezone} Note: every is the period length (1 = every day/week/month); startsOn (a date) anchors multi-period cycles. - idempotencyKey (opt): a UUID (a MeetingTypeId) the caller generates per logical create — a retry with the same value returns the already-created meeting type instead of duplicating it; reusing the same value with a DIFFERENT name, duration or default location fails with 409; the other fields (and sharedWith) are re-applied to the existing meeting type. → {id, workspaceId, name, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, sharedWith?: {type: "Workspace"}|{type: "Teams", teamIds}, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}], availability?: {minimumNotice, bookingWindow, slotIncrement: {type: "Dynamic"}|{type: "Fixed", every}}, schedule?: {type: "HostWorkingHours"}|{type: "Fixed", workingHours: {monday..sunday: [{start, end}]}, timezone?, forceGuestTimezone, activeFrom?, activeTo?}, assigneesMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", numberOfMeetings, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} see: meeting-type-list (find a workspaceId), meeting-type-update (edit afterwards).',
	},
	'meetingTypes.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-delete] MUTATING — DESTRUCTIVE Delete a team meeting type by id. Deletes a team meeting type by id. ⚠ irreversible via API; any scheduling links or routers referencing this meeting type stop working see: meeting-type-list or meeting-type-get (confirm the id before deleting).',
	},
	'meetingTypes.detachReminders': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-detach-reminder] MUTATING — DESTRUCTIVE, IDEMPOTENT Detach a reminder from a team meeting type. Unlinks a reminder from a team meeting type (it stops sending it), and returns the updated meeting type. The reminder itself is NOT deleted — it stays available to re-attach or to use elsewhere; delete it entirely with meeting-type-reminder-delete. Idempotent: detaching a reminder that is not attached is a no-op. → {id, workspaceId, name, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, sharedWith?: {type: "Workspace"}|{type: "Teams", teamIds}, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}], availability?: {minimumNotice, bookingWindow, slotIncrement: {type: "Dynamic"}|{type: "Fixed", every}}, schedule?: {type: "HostWorkingHours"}|{type: "Fixed", workingHours: {monday..sunday: [{start, end}]}, timezone?, forceGuestTimezone, activeFrom?, activeTo?}, assigneesMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", numberOfMeetings, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} ⚠ takes effect immediately see: meeting-type-get (confirm), meeting-type-attach-reminder (re-attach), meeting-type-reminder-delete (delete the reminder entirely).',
	},
	'meetingTypes.get': {
		riskLevel: 'read',
		description:
			'[operation: meeting-type-get] READ-ONLY Fetch one team meeting type by id, including its attached reminders. Fetches one team meeting type by id, including its attached reminders (unlike meeting-type-list, which leaves reminders null). Use it before editing to read current state, or once you already know the id instead of browsing the list. → {id, workspaceId, name, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, sharedWith?: {type: "Workspace"}|{type: "Teams", teamIds}, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}], availability?: {minimumNotice, bookingWindow, slotIncrement: {type: "Dynamic"}|{type: "Fixed", every}}, schedule?: {type: "HostWorkingHours"}|{type: "Fixed", workingHours: {monday..sunday: [{start, end}]}, timezone?, forceGuestTimezone, activeFrom?, activeTo?}, assigneesMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", numberOfMeetings, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} Note: meetingLimit.timeframe is approximate — the backend\'s reset schedule (e.g. every-2-weeks) is summarised to the nearest timeframe; finer reset details (every-N, anchor day) are not surfaced. Note: sharedWith (the sharing scope: whole workspace vs specific teams) is read from the meeting type\'s admin (one-on-one) scheduling link; it is null when no such link, or more than one, is found — null means "indeterminate", not "workspace". ⚠ personal meeting types are not manageable here and return an error see: meeting-type-list (browse to find an id), meeting-type-update (edit), meeting-type-delete (remove).',
	},
	'meetingTypes.list': {
		riskLevel: 'read',
		description:
			'[operation: meeting-type-list] READ-ONLY Browse the tenant\'s reusable team meeting types. Browses the tenant\'s reusable team meeting types — the templates that scheduling links and routers reference. Personal meeting types are excluded. Omit workspaceId to fan out across every workspace; pass it to scope to one. → [{id, workspaceId, name, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, sharedWith?: {type: "Workspace"}|{type: "Teams", teamIds}, reminders?: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}], availability?: {minimumNotice, bookingWindow, slotIncrement: {type: "Dynamic"}|{type: "Fixed", every}}, schedule?: {type: "HostWorkingHours"}|{type: "Fixed", workingHours: {monday..sunday: [{start, end}]}, timezone?, forceGuestTimezone, activeFrom?, activeTo?}, assigneesMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", numberOfMeetings, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}}] Note: reminders are not fetched on list (the field is null) — use meeting-type-get to read a meeting type\'s reminders; null means "not fetched", never "no reminders". Note: meetingLimit.timeframe is approximate — the backend\'s reset schedule (e.g. every-2-weeks) is summarised to the nearest timeframe; finer reset details (every-N, anchor day) are not surfaced. Note: sharedWith (the sharing scope: whole workspace vs specific teams) is read from the meeting type\'s admin (one-on-one) scheduling link; it is null when no such link, or more than one, is found — null means "indeterminate", not "workspace". see: meeting-type-get (fetch a single meeting type), meeting-type-create (add one), meeting-type-update (edit one).',
	},
	'meetingTypes.update': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-type-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Edit a team meeting type. Edits a team meeting type. Every field is optional — send only what you want to change; omitted fields keep their current value. `description` is internal; change the guest-facing invite via inviteTitle/inviteDescription ({!CP.Object.Field} merge tags, e.g. {!CP.DataField.FirstName}). `location` is a full replacement of the conferencing config, not a merge. `meetingLimit` caps bookings per guest (limitBy) per timeframe; `assigneesMeetingLimit` caps meetings per assignee. Prefer reading current state with meeting-type-get first. - status (opt): "Active" or "Inactive" - location (opt): replaces the full config — {default: , others: [ ]}; omit to leave unchanged. Each is one of: {type: "ZoomOneTimeLink"|"TeamsMeetingLink"|"GongLink"|"GoToMeetingLink"|"RingCentralLink"|"WebexLink"|"HostsDefaultConferenceDetails"|"HostsDefaultPhysicalLocation", index, host: "Host"|"AssigneeIfExists"|"BookerIfExists"} {type: "CalendarPlatformConference", index} {type: "AskTheGuest", index} {type: "DefinedInMeetingType", index, value?} - meetingLimit (opt): {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count} - availability (opt): {minimumNotice?, bookingWindow?, slotIncrement?: {type: "Dynamic"}|{type: "Fixed", every}}; durations like "24 hours" or "PT72H"; omitted sub-fields keep their current value. Note: minimumNotice is a plain duration from now — it does not skip weekends or holidays. - schedule (opt): full replacement — {type: "HostWorkingHours"} (each host\'s own working hours) or {type: "Fixed", workingHours: {monday: [{start: "09:00", end: "17:00"}], ...}, timezone?, forceGuestTimezone?, activeFrom?, activeTo?}; a weekday left empty is not bookable; end "00:00" means midnight; timezone null means each host\'s timezone. - assigneesMeetingLimit (opt): caps meetings of this type per assignee — {type: "NoMeetingLimit"} or {type: "SetMeetingLimit", numberOfMeetings, reset}; reset is one of: {type: "Daily", every, startsOn, resetLocalTime: "00:00", timezone} {type: "Weekly", every, startsOn, resetDayOfWeek: "MONDAY".."SUNDAY", timezone} {type: "Monthly", every, startsOn, resetDay: 1..28, timezone} Note: every is the period length (1 = every day/week/month); startsOn (a date) anchors multi-period cycles. - sharedWith (opt): new scope — {type: "Workspace"} or {type: "Teams", teamIds}; applied to the admin (one-on-one) scheduling link, which must exist as exactly one (409 if none — set sharedWith at create time first — or more than one). Note: sharedWith is applied AFTER the other changes commit — a 409 here means those are already persisted (re-run without sharedWith, then fix the admin link directly). → {id, workspaceId, name, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, sharedWith?: {type: "Workspace"}|{type: "Teams", teamIds}, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}], availability?: {minimumNotice, bookingWindow, slotIncrement: {type: "Dynamic"}|{type: "Fixed", every}}, schedule?: {type: "HostWorkingHours"}|{type: "Fixed", workingHours: {monday..sunday: [{start, end}]}, timezone?, forceGuestTimezone, activeFrom?, activeTo?}, assigneesMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", numberOfMeetings, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} ⚠ takes effect immediately ⚠ this publishes directly — it does not edit a draft; the web app\'s separate draft/publish flow is bypassed, so any unpublished draft edits for this meeting type in the web app are discarded (the meeting type\'s live state becomes exactly what you set here) see: meeting-type-get (fetch current state before editing).',
	},
	'meetings.cancel': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-cancel-post] MUTATING — DESTRUCTIVE, has external side effects Permanently cancel a meeting (v2 POST API). Permanently cancels a meeting (v2 POST variant). Preferred for programmatic API consumers over the v1 GET cancel — same effect, but uses POST semantics: no redirect parameters, returns the updated meeting record on success. → {data: {meetingId, meetingStatus: "Canceled", ...}} ⚠ irreversible; may email attendees see: meeting-get (verify status before/after), meeting-cancel (v1 GET variant for browser redirect flows), crm-cancel-post (cancel by CRM id instead).',
	},
	'meetings.create': {
		riskLevel: 'destructive',
		description:
			"[operation: meeting-create] MUTATING — has external side effects Book an ad-hoc meeting for one host on their personal meeting type (no scheduling-link session). Books a meeting directly — no scheduling-link-init / handoff-init session needed. One host user, one of that host's own personal meeting types, a start time and a primary guest. Sends calendar invites and confirmations like any other booking. - hostUserId (req): the single host; get it from user-find. - meetingTypeId (req): a personal meeting type owned by hostUserId (personal-meeting-type-list with workspaceId = the host's personalWorkspaceId from user-find). Team/admin meeting types are rejected. - startTime (req): ISO-8601, in the future. Must be a free slot for the host (check with availability-slots-v2); duration comes from the meeting type. - guestEmail (req), guestFirstName / guestLastName (opt): the primary guest. Names fill the guest form's first/last name fields; personal meeting types require them by default. - additionalGuests (opt): extra invitees, [{email, required?}]. - formData (opt): other guest form answers keyed by data-field reference. - location (opt): overrides the meeting type's default location. - force (opt, default false, HTTP/CLI only): true books over busy time, bypassing ALL availability checks. Needs the scheduling-links.force-schedule permission on the API key. Not available over MCP: the MCP tool always books availability-checked. → Success{meetingId} or Failure{reason} Note: a slot found busy when it is reserved is an error, edge.meeting-create-slot-unavailable (409); a conflict team-scheduling reports later (e.g. a race) still comes back as Failure{reason}. A past startTime is edge.meeting-create-start-in-past (400), with or without force. Note: meeting-get can report the new meetingId as not found for a few seconds after Success; retry, do not book again. ⚠ Limits: single host and personal meeting types only. For admin one-on-one, round-robin, group or ownership meeting types use scheduling-link-init + scheduling-link-schedule. Invites are sent immediately — to undo, call meeting-cancel-post. see: availability-slots-v2 (find free times), personal-meeting-type-list (meetingTypeId), user-find (hostUserId), meeting-get (view the booked meeting).",
	},
	'meetings.export': {
		riskLevel: 'read',
		description:
			'[operation: meeting-export-v2-put] READ-ONLY Export meetings in a time range as streaming CSV (preferred export). Exports meetings in a time range as CSV via the streaming endpoint — the preferred export for large result sets. Filters travel in the request body: workspace, status, meeting type, and the people involved (assignee, host, or booker user ids). The window may not exceed 7 days. → {filename: "meetings-export-....csv", data: " "} see: meeting-list-put (JSON instead of CSV), user-find (resolve an email to a userId for the people filters).',
	},
	'meetings.get': {
		riskLevel: 'read',
		description:
			'[operation: meeting-get] READ-ONLY Fetch the full record for a single meeting. Fetches the full record for a single meeting. Read fields defensively — the payload shape may evolve, and a few names are surprising: the status is `meetingStatus` (not "status"), the identifier is `id` (not "meetingId"), the scheduled time is a `ScheduledAt` entry inside the `activities` array (there is no top-level `scheduledAt`), and there are no top-level `linkedCrmEventIds`. → meeting object see: meeting-list (find a meetingId by time range), meeting-cancel / meeting-noshow (change status), meeting-activity (admin deep link), crm-get (fetch by CRM id instead).',
	},
	'meetings.getActivity': {
		riskLevel: 'read',
		description:
			'[operation: meeting-activity] READ-ONLY Get the admin-UI deep link for a meeting\'s activity page. Returns the admin-UI deep link for a meeting\'s activity page — a URL you can open to inspect the meeting in Chili Piper reporting. → {url: "https://{subdomain}.chilipiper.{tld}/fire/admin/workspaces/{workspaceId}/reporting/meetings-activity/{meetingId}"} see: meeting-get (find a meetingId), crm-activity (activity link by CRM id instead).',
	},
	'meetings.getMeetingPrep': {
		riskLevel: 'read',
		description:
			'[operation: meeting-get-meeting-prep] READ-ONLY Fetch the AI-generated meeting prep brief for a meeting. Fetches the AI-generated meeting prep brief for a given meeting. The brief is generated asynchronously before the meeting; this endpoint returns the current state of that generation. → {status: "InProgress"|"Ready"|"Failed"|"Skipped"|"Cancelled", content: " ", reason: " ", inviteTitle: " "} Note: `content` is present only when status is `Ready`. `reason` is present for `Failed`, `Skipped`, and `Cancelled`. `inviteTitle` is the calendar event title used when the brief was delivered. see: meeting-get (fetch the meeting record).',
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'[operation: meeting-list-put] READ-ONLY List meetings within a time range, paginated. Returns meetings within a time range (paginated). Prefer this over the GET form: filters travel in the request body, so long workspace or status lists don\'t hit URL-length limits. Narrow by workspace and by status (Active, Canceled, NoShow, Completed). Newest meetings first. - start, end (req): ISO-8601 instants; use windows of at most 7 days and split longer ranges - page (opt, default 0), pageSize (opt, default 10) → {data: {list: [...meetings...]}, hasMore: "Yes"|"No", hasMoreItems: true|false} Note: payload structure of each meeting may change; hasMoreItems is the boolean form of hasMore. see: meeting-export-v2-put (CSV export with richer host/assignee/booker filters), meeting-get (full record).',
	},
	'meetings.markNoShow': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-noshow-post] MUTATING — has external side effects Mark a meeting as a no-show (v2 POST API). Marks a meeting as a no-show (v2 POST variant). Preferred for programmatic API consumers over the v1 GET noshow — same effect, but uses POST semantics: no redirect parameters, returns the updated meeting record on success. extendedMeetingStatus becomes NoShow and it can update the CRM record and trigger no-show automations. → {data: {meetingId, meetingStatus: "Active", extendedMeetingStatus: "NoShow", noShowStatus: "DidNotShow", ...}} ⚠ may trigger CRM/notification workflows see: meeting-get (verify before/after), meeting-showed-post (revert: mark as showed), meeting-noshow (v1 GET variant for browser redirect flows), crm-noshow-post (mark no-show by CRM id instead).',
	},
	'meetings.markShowed': {
		riskLevel: 'destructive',
		description:
			'[operation: meeting-showed-post] MUTATING — IDEMPOTENT, has external side effects Mark a meeting as showed (attended). Marks a meeting as showed, i.e. the guest attended. The counterpart of meeting-noshow-post: extendedMeetingStatus becomes Completed (meetingStatus stays Active) and the CRM meeting outcome is updated, e.g. HubSpot COMPLETED. Also reverts an earlier no-show. Returns the updated meeting record on success. → {data: {meetingId, meetingStatus: "Active", extendedMeetingStatus: "Completed", noShowStatus: "Showed", ...}} ⚠ may trigger CRM/notification workflows see: meeting-get (verify before/after), meeting-noshow-post (mark as no-show instead).',
	},
	'meetings.update': {
		riskLevel: 'destructive',
		description:
			"[operation: meeting-patch] MUTATING — DESTRUCTIVE, has external side effects Reschedule or edit a booked meeting. Reschedules or edits a booked meeting. Every field is optional — send only what you want to change. Setting `startTime` reschedules it (availability is re-checked and the new slot reserved before the change applies). `assignees` and `additionalGuests` are full replacements, not merges: send the complete desired list, `[]` to clear it, or omit to leave it untouched (`additionalGuests` only affects external guests, never internal attendees or the primary guest). `primaryGuestAttendance` controls the primary guest's attendee entry — `Required`/`Optional` set them as a required/optional attendee, `Removed` drops them from the meeting; omit to leave their entry unchanged (this only changes the attendee set, never the primaryGuest record). → updated meeting object ⚠ triggers calendar event updates, CRM activity updates, distribution counter adjustments, and notification emails see: meeting-get (verify before/after), availability-slots (check open times before rescheduling).",
	},
	'orchestrator.getFlow': {
		riskLevel: 'read',
		description:
			'[operation: orchestrator-flow-get] READ-ONLY Read an Orchestrator flow: its version, whether it is active, and its nodes. Reads the latest saved version of an Orchestrator flow: its name, version, whether it is active, the version that runs, and its nodes in order with how they connect. Node settings are not included: read one node with orchestrator-flow-node-get. Read-only. → {name, version, active, activeVersion?, nodes: [{id, type, parentId?, outputId?, outputs: [{id, label?, type: "success"|"failure"|"neutral", occupiedByNodeId?}]}]} Note: nodes come trigger first, then each branch to its end, in the order of the outputs. A node attaches to output `outputId` of node `parentId`. ⚠ unknown flowId → 404; a flow with a part Edge cannot read yet (e.g. a new node type) → 422 see: orchestrator-flow-node-get (node settings), orchestrator-flow-node-variables-list (variables a node can use).',
	},
	'orchestrator.getFlowNode': {
		riskLevel: 'read',
		description:
			'[operation: orchestrator-flow-node-get] READ-ONLY Read one node of an Orchestrator flow with its settings. Reads one node of the latest saved version of an Orchestrator flow, with its settings. Read-only. → {id, type, parentId?, outputId?, outputs: [{id, label?, type, occupiedByNodeId?}], data: {...}} Note: the fields of `data` depend on the node type. ⚠ unknown flowId or nodeId → 404 see: orchestrator-flow-get (find nodeId), orchestrator-flow-node-variables-list (variables the node can use).',
	},
	'orchestrator.listFlowNodeVariables': {
		riskLevel: 'read',
		description:
			'[operation: orchestrator-flow-node-variables-list] READ-ONLY List the variables a node of an Orchestrator flow can use. Lists the variables a node can use: the outputs of the nodes before it, as the variable picker of the flow editor offers them. Read-only. - token: put it in a text setting of the node as it is. - within: an entry with a `fieldCount` holds fields. Pass its `token` as `within` to list them. - search: keep only the entries whose name contains this text, in any case. → {variables: [{token, name, type, businessType?, nodeId, fieldCount?}], notShown?} Note: at most 50 entries; `notShown` counts the entries left out. Deprecated variables and fields are left out. Records a matching node finds are listed without their fields. ⚠ `within` that is not a token from an earlier answer for this node → 400 see: orchestrator-flow-get (find nodeId), orchestrator-flow-node-get (node settings).',
	},
	'personalMeetingTypes.create': {
		riskLevel: 'destructive',
		description:
			'[operation: personal-meeting-type-create] MUTATING Create a personal meeting type in a user\'s personal workspace. Creates a personal meeting type (a booking page) in ownerUserId\'s personal workspace; the backend fills in product defaults and generates the booking slug. Only name, duration ("30 minutes"), the default location and syncToCrm are set by the create call itself — description, inviteTitle, inviteDescription and location alternatives are applied by a FURTHER call immediately after. `description` is internal; the guest-facing invite is inviteTitle/inviteDescription ({!CP.Object.Field} merge tags, e.g. {!CP.DataField.FirstName}). Note: if the follow-up call fails, the new meeting type is deleted (rolled back) and the original error is returned, so you can retry safely. If the rollback also fails, or the meeting type came from an earlier call with the same idempotencyKey (never deleted), the error is edge.meeting-type-create-incomplete: it names the meeting type id and the failed step — delete it with personal-meeting-type-delete, fix it with personal-meeting-type-update, or retry with the same idempotencyKey. - ownerUserId (req): the user in whose personal workspace the meeting type is created; must be an existing user of this tenant (unknown id → 404, nothing is created). - location (opt): {default: , others: [ ]}. Each is one of: {type: "ZoomOneTimeLink"|"TeamsMeetingLink"|"GongLink"|"GoToMeetingLink"|"RingCentralLink"|"WebexLink"|"HostsDefaultConferenceDetails"|"HostsDefaultPhysicalLocation", index, host: "Host"|"AssigneeIfExists"|"BookerIfExists"} {type: "CalendarPlatformConference", index} {type: "AskTheGuest", index} {type: "DefinedInMeetingType", index, value?} - idempotencyKey (opt): a UUID (a MeetingTypeId) the caller generates per logical create — a retry with the same value returns the already-created meeting type; reusing it with a DIFFERENT name, duration or default location fails with 409; the other fields are re-applied to the existing meeting type. → {id, workspaceId, name, slug, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, syncToCrm, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}]} see: personal-meeting-type-update (edit afterwards).',
	},
	'personalMeetingTypes.delete': {
		riskLevel: 'destructive',
		description:
			"[operation: personal-meeting-type-delete] MUTATING — DESTRUCTIVE Delete a personal meeting type by id. Deletes a personal meeting type by id. ⚠ irreversible via API; the owner's booking page for this meeting type stops working see: personal-meeting-type-list or personal-meeting-type-get (confirm the id before deleting).",
	},
	'personalMeetingTypes.get': {
		riskLevel: 'read',
		description:
			'[operation: personal-meeting-type-get] READ-ONLY Fetch one personal meeting type by id, including its attached reminders. Fetches one personal meeting type by id, including its attached reminders (unlike personal-meeting-type-list, which leaves reminders null). Use it before editing to read current state. → {id, workspaceId, name, slug, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, syncToCrm, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}]} ⚠ team meeting types are not manageable here and return an error — use meeting-type-get for those see: personal-meeting-type-list (browse to find an id), personal-meeting-type-update (edit), personal-meeting-type-delete (remove).',
	},
	'personalMeetingTypes.list': {
		riskLevel: 'read',
		description:
			'[operation: personal-meeting-type-list] READ-ONLY Browse ALL personal meeting types across the tenant (every user\'s booking pages). Browses PERSONAL meeting types in the tenant — the booking pages individual users created for themselves, across all users\' personal workspaces. This is the counterpart of meeting-type-list (which covers team meeting types only). Org-wide by default; optionally scope to a single personal workspace with workspaceId (each personal booking page lives in its owner\'s personal workspace — see the workspaceId field on every result). Paginated: page through with page/pageSize. Use it to audit or bulk-edit personal booking pages (e.g. force everyone\'s location to Gong via personal-meeting-type-update). - workspaceId (opt): return only this personal workspace\'s meeting types. → {results: [{id, workspaceId, name, slug, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, syncToCrm, reminders?}], total, page, pageSize} Note: reminders are not fetched on list (the field is null) — use personal-meeting-type-get to read them; null means "not fetched", never "no reminders". Note: workspaceId is the owner\'s personal workspace. see: personal-meeting-type-get (fetch one), personal-meeting-type-update (edit one, e.g. change location).',
	},
	'personalMeetingTypes.update': {
		riskLevel: 'destructive',
		description:
			'[operation: personal-meeting-type-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Edit a personal meeting type (e.g. change its location). Edits a personal meeting type. Every field is optional — send only what you want to change; omitted fields keep their current value. Personal-only config (slug, guest form, password, host meeting limit, force-guest-timezone) is preserved unchanged. `location` is a full replacement of the conferencing config, not a merge. Common use: force the location to Gong across many users\' personal booking pages. - status (opt): "Active" or "Inactive" - location (opt): replaces the full config — {default: , others: [ ]}. Each is one of: {type: "ZoomOneTimeLink"|"TeamsMeetingLink"|"GongLink"|"GoToMeetingLink"|"RingCentralLink"|"WebexLink"|"HostsDefaultConferenceDetails"|"HostsDefaultPhysicalLocation", index, host: "Host"|"AssigneeIfExists"|"BookerIfExists"} {type: "CalendarPlatformConference", index} {type: "AskTheGuest", index} {type: "DefinedInMeetingType", index, value?} - meetingLimit (opt): {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count} - syncToCrm (opt): enable/disable CRM sync. → {id, workspaceId, name, slug, description?, inviteTitle, inviteDescription, status, isActive, duration, location: {default: {type, index, host?, value?}, others: [{type, index, host?, value?}]}, buffers: {before?, after?}, meetingLimit?: {limitBy: "Email"|"Domain", timeframe: "Hourly"|"Daily"|"Weekly"|"Monthly"|"Yearly", count}, syncToCrm, reminders: [{id, workspaceId, channel, trigger: {kind, offset}, name, title?, body, sendTo?, sendFrom?, smsSendFrom?}]} ⚠ takes effect immediately ⚠ this publishes directly — it does not edit a draft; any unpublished draft edits for this meeting type in the web app are discarded (the live state becomes exactly what you set here) see: personal-meeting-type-get (fetch current state before editing).',
	},
	'resourceScheduler.createRun': {
		riskLevel: 'destructive',
		description:
			'[operation: resource-scheduler-run] MUTATING — DESTRUCTIVE, has external side effects Trigger a resource scheduler run on demand. Triggers a resource scheduler run on demand: executes its configured query and dispatches the matched records into the linked executing flow. → {type: "Triggered", startedAt} on success; {type: "Failed", message} when the trigger could not start ⚠ dispatches real records to the configured flow — calling twice runs and dispatches twice.',
	},
	'ruleFolders.create': {
		riskLevel: 'write',
		description:
			'[operation: rule-folder-create] MUTATING Create a rule folder in a workspace. Creates a rule folder (asset group) in the workspace. The folder starts empty; assign rule items to it with rule-folder-move / rule-folder-move-bulk. → {id, name, displayOrder, itemCount: 0, revision} see: rule-folder-move (assign a rule to the new folder), rule-folder-list (list folders).',
	},
	'ruleFolders.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: rule-folder-delete] MUTATING — DESTRUCTIVE Delete a rule folder; its members become ungrouped. Deletes a rule folder. Member rule items are not deleted — they are detached (moved to ungrouped). Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it via rule-folder-list right before calling). → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. ⚠ revision conflict = re-fetch via rule-folder-list and retry see: rule-folder-list (get a fresh folderId+revision immediately before calling).',
	},
	'ruleFolders.list': {
		riskLevel: 'read',
		description:
			'[operation: rule-folder-list] READ-ONLY List the rule folders in a workspace. Lists the rule folders (asset groups) in a workspace, ordered by display order. Use this to discover folderIds and grab a fresh revision before renaming or deleting a folder. → [{id, name, displayOrder, itemCount, revision}] Note: HTTP and CLI return the bare array; the MCP tool wraps it as {items: [...]}. ⚠ call immediately before rule-folder-rename / rule-folder-delete to get a fresh revision — a stale revision causes a conflict error see: rule-folder-create (add a folder), rule-folder-move (assign a rule to a folder).',
	},
	'ruleFolders.moveMove': {
		riskLevel: 'write',
		description:
			'[operation: rule-folder-move] MUTATING — DESTRUCTIVE Assign one rule to a folder, or clear its folder membership. Assigns one rule to a folder, or clears its folder membership when folderId is omitted (null) — last-write-wins. → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. see: rule-folder-list (find a folderId), rule-folder-move-bulk (assign many rule items at once).',
	},
	'ruleFolders.rename': {
		riskLevel: 'write',
		description:
			'[operation: rule-folder-rename] MUTATING — DESTRUCTIVE Rename a rule folder. Renames a rule folder. Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it via rule-folder-list right before calling). → {id, name, displayOrder, itemCount, revision} ⚠ revision conflict = re-fetch via rule-folder-list and retry see: rule-folder-list (get a fresh folderId+revision immediately before calling).',
	},
	'ruleFolders.updateMoveBulk': {
		riskLevel: 'write',
		description:
			'[operation: rule-folder-move-bulk] MUTATING — DESTRUCTIVE Assign many rule items to a folder in one request. Assigns multiple rule items to a folder, or clears their folder membership when folderId is omitted (null), in one request — last-write-wins. → {} Note: HTTP returns an empty body; the CLI and the MCP tool print {}. see: rule-folder-list (find a folderId), rule-folder-move (assign a single rule).',
	},
	'rules.create': {
		riskLevel: 'write',
		description:
			'[operation: rule-create] MUTATING Create a reusable routing rule that routers can reference; live immediately. Creates a reusable routing rule so routers can reference it. It is live immediately (revision=0 — the first revision is 0, not 1). Choose the dto variant matching the rule kind — ownership rules (which resolve a record owner) use CreateOwnershipRuleRequest and must carry a teamId; assignment-table rules (which resolve the assignee from an assignment table on match) use CreateAssignmentTableRuleRequest and carry an assignmentTableId; all others use CreateRuleRequest. Omit ruleId to auto-assign a UUID, or supply one to force it. The fastest safe path is to copy conditions (and workspaceId) from a rule-list result, since those already carry the required discriminators. - dto (req): rule definition — choose ONE variant: Non-ownership: {type: "CreateRuleRequest", workspaceId, name, conditions} Ownership: {type: "CreateOwnershipRuleRequest", workspaceId, name, conditions, teamId} Assignment table: {type: "CreateAssignmentTableRuleRequest", workspaceId, name, assignmentTableId, conditions} - conditions: EVERY conditions object requires a "type" discriminator field. Example structure: {type: "ConditionGroup", id: " ", operator: "and"|"or", conditions: [ {type: "StaticValueCondition", conditionId: " ", dataReference: {source: "SF"|"DF"|"CP"|"HS"|"MK", object: " ", field: " "}, operator: ">"|" ="|" } {type: "SingleParameterCondition", conditionId: " ", dataReference: {source, object, field}, operator: "notEmpty"|"empty"} ]} - product: not settable. The rules backend sets product to "Distro" on every new rule. It is a legacy label only: it does not limit which product (Distro, Concierge, Handoff, Chat or other Web Experiences) can reference the rule. → {type, id, workspaceId, name, conditions, ruleBuilderVersion, product, metadata: {revision: 0, ...}} ⚠ live immediately with no dry-run — a misconfigured rule may misroute leads in every router that references it ⚠ an ownership rule\'s teamId (and any teamId on its ownership conditions) must be a team of the rule\'s workspace, else 400 edge.ownership-rule-team-not-found (team-list-put lists valid teams) see: rule-list (get workspaceId and copy conditions from an existing rule), web-experience-create (a RoutingRule conversation node references a rule by id).',
	},
	'rules.delete': {
		riskLevel: 'destructive',
		description:
			"[operation: rule-delete] MUTATING — DESTRUCTIVE Soft-delete a routing rule, removing it from evaluation immediately. Soft-deletes a routing rule, removing it from evaluation immediately. Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it right before calling). Traffic that used to match this rule now falls through to the next matching rule, so make sure a fallback exists first. → the deleted rule's final state ⚠ irreversible via API; a revision conflict means re-fetch and retry ⚠ a legacy Default-builder rule is rejected with 400 edge.rule-builder-version-unsupported and is not deleted see: rule-list or rule-get (get fresh ruleId+revision immediately before calling, and verify deletion after).",
	},
	'rules.get': {
		riskLevel: 'read',
		description:
			"[operation: rule-get] READ-ONLY Fetch one routing rule by id. Fetches one routing rule by ID. Use this when you already know the ruleId; use rule-list to browse. Rules are reusable routing conditions that routers reference — editing a rule affects every router that uses it. Pass `revision` to get the rule as it was at that revision (every edit increments it by 1; the first revision is 0). Old revisions are kept, also for deleted rules, so this shows what a rule's name and conditions were before a change: for an asset-change-history entry with `changes.revision` N, compare revision N-1 with N. → {id, workspaceId, name, conditions, ruleBuilderVersion, product, metadata} ⚠ a legacy Default-builder rule returns 400 edge.rule-builder-version-unsupported (this API cannot represent it) see: rule-list (browse rules to find a ruleId), rule-modify (update rule), rule-delete (remove rule), asset-change-history-list (who changed a rule, and when).",
	},
	'rules.list': {
		riskLevel: 'read',
		description:
			'[operation: rule-list] READ-ONLY Browse the org\'s reusable routing rules to find ruleIds and revisions. Browses the org\'s reusable routing rules to discover ruleIds, copy condition structures, and grab a fresh revision before editing. Returns only active ExplicitV1-builder rules; there is no ruleBuilderVersion filter. The only other builder version, the legacy implicit "Default" builder, is deprecated and this API cannot represent its rules, so they are always excluded; rule-get, rule-modify and rule-delete reject them with 400 edge.rule-builder-version-unsupported and change nothing (manage them in the app). Rules are the conditions that routers reference for routing decisions. Paging defaults to page 0 / pageSize 200; optionally filter by workspaceId or name. → {results: [{type, id, workspaceId, name, conditions, ruleBuilderVersion, product?, metadata: {revision, ...}, teamId?}], total, page, pageSize} ⚠ call immediately before rule-modify/rule-delete to get a fresh revision — a stale revision causes a conflict error see: rule-get (fetch single rule by id), rule-modify (update rule), rule-delete (remove rule).',
	},
	'rules.update': {
		riskLevel: 'write',
		description:
			'[operation: rule-modify] MUTATING — DESTRUCTIVE Replace a rule\'s name and conditions; live immediately across all routers. Replaces a rule\'s name and conditions; the change is live immediately across every router that references the rule. This is a full replace of name+conditions, not a merge. Uses optimistic concurrency: the supplied revision must equal the current one (re-fetch it right before calling — any elapsed time risks a conflict), and the dto variant must match the rule\'s kind (UpdateOwnershipRuleRequest for ownership rules, UpdateAssignmentTableRuleRequest for assignment-table rules, else UpdateRuleRequest). Safest path is to copy conditions from a rule-list/rule-get result and edit them, since they already carry the required discriminators. - dto (req): new rule definition — choose variant matching the rule type from rule-list: Non-ownership: {type: "UpdateRuleRequest", name, conditions} Ownership: {type: "UpdateOwnershipRuleRequest", name, conditions, teamId} Assignment table: {type: "UpdateAssignmentTableRuleRequest", name, assignmentTableId, conditions} - conditions: EVERY conditions object requires a "type" discriminator field. If constructing from scratch: {type: "ConditionGroup", id: " ", operator: "and"|"or", conditions: [ {type: "StaticValueCondition", conditionId: " ", dataReference: {source: "SF"|"DF"|"CP"|"HS"|"MK", object: " ", field: " "}, operator: ">"|" ="|" } ]} → updated rule with incremented revision ⚠ takes effect immediately; revision conflict = re-fetch via rule-list/rule-get and retry ⚠ a legacy Default-builder rule is rejected with 400 edge.rule-builder-version-unsupported before any change ⚠ an ownership rule\'s teamId (and any teamId on its ownership conditions) must be a team of the rule\'s workspace, else 400 edge.ownership-rule-team-not-found (team-list-put lists valid teams) ⚠ this publishes directly — it does not edit a draft; the web app\'s separate draft/publish flow is bypassed, so any unpublished draft edits for this rule in the web app are discarded (the rule\'s live state becomes exactly what you set here) see: rule-list or rule-get (get fresh ruleId+revision immediately before calling).',
	},
	'salesforceCampaigns.list': {
		riskLevel: 'read',
		description:
			"[operation: campaign-list] READ-ONLY List Salesforce campaigns to find the campaignId for a router's Add-to-Campaign action. Lists Salesforce campaigns for the tenant's connected org so you can find the `campaignId` used by a router's \"Add to Campaign\" CRM action. Salesforce-only. Use this to browse/paginate the full set; for large orgs prefer campaign-search. - isActive (opt): filter to active (true) or inactive (false) campaigns; omit for all - page (opt, default 0), pageSize (opt, default 10) → {results: [{id, name, status, startDate, endDate, active}], total, page, pageSize} Note: `id` is the Salesforce campaign id to drop into the Add-to-Campaign action's campaignId ⚠ Salesforce paginates via SOQL OFFSET, capped at 2000 rows — beyond that use campaign-search ⚠ 4xx if Salesforce is not connected for the tenant see: campaign-search (full-text search, preferred for large orgs).",
	},
	'salesforceCampaigns.listSearch': {
		riskLevel: 'read',
		description:
			"[operation: campaign-search] READ-ONLY Search Salesforce campaigns by text to find the campaignId for a router's Add-to-Campaign action. Full-text search of Salesforce campaigns for the tenant's connected org so you can find the `campaignId` used by a router's \"Add to Campaign\" CRM action. Salesforce-only. Preferred over campaign-list for large orgs. - searchText (required): text to match against campaign names; must be at least 2 characters - isActive (opt): filter to active (true) or inactive (false) campaigns; omit for all - page (opt, default 0), pageSize (opt, default 10) → {results: [{id, name, status, startDate, endDate, active}], page, pageSize} Note: `id` is the Salesforce campaign id to drop into the Add-to-Campaign action's campaignId; search does not return a total ⚠ 4xx if searchText is shorter than 2 characters, or if Salesforce is not connected for the tenant see: campaign-list (browse all campaigns).",
	},
	'schedulingLinks.createAdminOneOnOne': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-create-admin-one-on-one] MUTATING — has external side effects Create an admin one-on-one scheduling link with a single fixed host. Creates an admin (one-on-one) scheduling link — each booking gets a single fixed host, drawn from the sharedWith scope. - slug: URL slug (lowercase letters, digits, hyphens, underscores). - sharedWith (opt): who can host, {type: "Workspace"} (default) or {type: "Teams", teamIds}. - hostMeetingLimit (opt): defaults to NoMeetingLimit; caps meetings booked through this link per host — {type: "NoMeetingLimit"} or {type: "SetMeetingLimit", maximumMeetingsCount, reset}; reset is one of: {type: "Daily", every, startsOn, resetLocalTime: "00:00", timezone} {type: "Weekly", every, startsOn, resetDayOfWeek: "MONDAY".."SUNDAY", timezone} {type: "Monthly", every, startsOn, resetDay: 1..28, timezone} Note: every is the period length (1 = every day/week/month); startsOn (a date) anchors multi-period cycles. → {workspaceId, linkId, name, slug, meetingTypeIds, bookingUrl (null), bookingUrlTemplate, hostMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", maximumMeetingsCount, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} Note: bookingUrl is null — replace {userSlug} in bookingUrlTemplate with a host\'s slug, or list with hostUserId. see: scheduling-link-list-admin-one-on-one (browse existing).',
	},
	'schedulingLinks.createGroup': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-create-group] MUTATING — has external side effects Create a group scheduling link (fixed host plus additional members). Creates a group scheduling link — a meeting with a fixed host plus additional members. Offered slots are the intersection of the host and required members\' availability; optional members are invited but do not gate availability. - slug: URL slug (lowercase letters, digits, hyphens, underscores). - hostUserId: the host user; use user-find. - sharedWith (opt): sharing scope, {type: "Workspace"} (default) or {type: "Teams", teamIds}. - hostMeetingLimit (opt): defaults to NoMeetingLimit; caps meetings booked through this link per host — {type: "NoMeetingLimit"} or {type: "SetMeetingLimit", maximumMeetingsCount, reset}; reset is one of: {type: "Daily", every, startsOn, resetLocalTime: "00:00", timezone} {type: "Weekly", every, startsOn, resetDayOfWeek: "MONDAY".."SUNDAY", timezone} {type: "Monthly", every, startsOn, resetDay: 1..28, timezone} Note: every is the period length (1 = every day/week/month); startsOn (a date) anchors multi-period cycles. → {workspaceId, linkId, name, slug, meetingTypeIds, bookingUrl, hostMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", maximumMeetingsCount, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} see: user-find (resolve user ids), scheduling-link-list-group (browse existing).',
	},
	'schedulingLinks.createInitSimple': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-init] MUTATING — has external side effects Open a booking session from a scheduling link and return its slots. Opens a booking session from a scheduling link and returns its available slots. Phase 1 of the two-phase booking flow: call this, then scheduling-link-schedule to book one of the returned slots. It queries live attendee availability and stores the resulting slots in a short-lived session — it books nothing. - link (req): identifies the link, discriminated by `type` (get ids from the scheduling-link-list-* tools): {type: "Personal", meetingTypeId, userId} {type: "Admin", linkId, userId} {type: "RoundRobin", linkId} {type: "Group", linkId} {type: "Ownership", linkId} - guestEmail (opt): required for Ownership links, to resolve the guest\'s CRM owner. - interval (req): availability window, {startsAt: ISO-8601, duration: e.g. "7 days"}. - meetingTypeOverride (opt): per-booking override of the meeting type\'s fixed length (e.g. book a 30-min type as 15 min); each field is an optional duration string like "15 minutes", omit to keep the type default. Note: the override is persisted on the session, so scheduling-link-schedule books at the same overridden length. The availability service validates bounds (min/max, buffers vs working hours). → {routeId, meetingTypeRef, duration, locations, startTimes: [{startTime, attendees}], failures, formFields: [{reference, requirement, dataType}]} Note: formFields lists every guest-form input scheduling-link-schedule expects; each `reference` is the exact key to use in `formData`. `requirement` is `Required | Optional | Hidden{value}` (Hidden values must be echoed back, not prompted for). `dataType` is `ShortText | LongText | Email | Phone | Number | Date | DateTime | TrueFalse | Picklist{values} | RadioButton{values} | Checkbox{values}`. ⚠ the session has a TTL — if scheduling-link-schedule is not called before it expires, call scheduling-link-init again see: scheduling-link-schedule (phase 2), scheduling-link-list-personal, scheduling-link-list-round-robin, scheduling-link-list-admin-one-on-one, scheduling-link-list-group, scheduling-link-list-ownership.',
	},
	'schedulingLinks.createListAdminOneOnOne': {
		riskLevel: 'read',
		description:
			'[operation: scheduling-link-list-admin-one-on-one] READ-ONLY List admin one-on-one scheduling links (single fixed host). Lists admin (one-on-one) scheduling links — admin-provisioned links that each book with a single fixed host (no round-robin). All filters are optional; omit them all for org-wide results. - hostUserId (opt): return bookingUrl for this host. Admin one-on-one URLs are per host (/shared/ / ); the host should be in the link\'s sharedWith scope. → {links: [{workspaceId, linkId, name, slug, meetingTypeIds, bookingUrl (opt), bookingUrlTemplate, hostMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", maximumMeetingsCount, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}}]} Note: bookingUrl is set only with hostUserId (null otherwise). Otherwise replace {userSlug} in bookingUrlTemplate with a host\'s slug (user-read / user-find). see: workspace-list (find workspaceIds), scheduling-link-init (book via linkId).',
	},
	'schedulingLinks.createListGroup': {
		riskLevel: 'read',
		description:
			'[operation: scheduling-link-list-group] READ-ONLY List group scheduling links (a fixed set of multiple attendees). Lists group scheduling links — meetings with a fixed set of multiple attendees, each independently required or optional. The invite goes to everyone, but offered slots are the intersection of the required attendees\' availability only. Attendees can be specific users or picked round-robin at book time. All filters are optional; omit them all for org-wide results. → {links: [{workspaceId, linkId, name, slug, meetingTypeIds, bookingUrl, hostMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", maximumMeetingsCount, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}}]} see: workspace-list (find workspaceIds), scheduling-link-init (book via linkId).',
	},
	'schedulingLinks.createListOwnership': {
		riskLevel: 'read',
		description:
			"[operation: scheduling-link-list-ownership] READ-ONLY List ownership scheduling links (routes to the guest's CRM owner). Lists ownership scheduling links — links that route each booking to the guest's CRM account owner (lead or contact owner), resolved at book time, which is why scheduling-link-init requires guestEmail. A link may add fixed or round-robin assignees and reference distributions as assignees, as a fallback when no owner matches, or both. All filters are optional; omit them all for org-wide results. - filterDistributionIds (opt): matches links referencing any of these distributions (as assignee, fallback, or both); use distribution-list. → {links: [{workspaceId, linkId, name, slug, meetingTypeIds, ownership, distribution, pageConfig, sharedWith, bookingUrl}]} see: distribution-list (find distributionIds), workspace-list (find workspaceIds), scheduling-link-init (book via linkId, guestEmail required).",
	},
	'schedulingLinks.createListRoundRobin': {
		riskLevel: 'read',
		description:
			"[operation: scheduling-link-list-round-robin] READ-ONLY List round-robin scheduling links (distribution-backed booking URLs). Lists round-robin scheduling links — booking URLs backed by a distribution, so each booking is assigned round-robin across the distribution's members. All filters are optional; omit them all for org-wide results. → {links: [{workspaceId, distributionId, linkId, name, slug, meetingTypeIds, members, assignments, bookingUrl}]} see: distribution-list (find distributionIds), workspace-list (find workspaceIds), scheduling-link-list-personal (per-user links).",
	},
	'schedulingLinks.createOwnership': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-create-ownership] MUTATING — has external side effects Create an ownership scheduling link routing to the guest\'s CRM owner. Creates an ownership scheduling link — routes each booking to the guest\'s CRM account owner, with a distribution-backed round-robin fallback when no owner matches. - slug: URL slug (lowercase letters, digits, hyphens, underscores). - ownership: owner-routing config, {ownershipSettings, host, bookerInvitation, alwaysInvitedUsers}. - distribution: round-robin fallback config, {assignments: [{distributionId, required}], host, bookerInvitation, alwaysInvitedUsers}. - pageConfig (opt): {title?}. sharedWith (opt): {type: "Workspace"} (default) or {type: "Teams", teamIds}. Note: the ownership/distribution shapes mirror the scheduling-link-list-ownership response, except assignments here are lean {distributionId, required} — do not send the read-side members field (members are resolved from the distribution by the backend). → {workspaceId, linkId, name, slug, meetingTypeIds, ownership, distribution, pageConfig, sharedWith, bookingUrl} see: scheduling-link-list-ownership (browse existing for the exact ownership/distribution shape), distribution-list (find distributionIds).',
	},
	'schedulingLinks.createRoundRobin': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-create-round-robin] MUTATING — has external side effects Create a round-robin scheduling link backed by distributions. Creates a round-robin scheduling link — bookings are distributed across the backing distributions\' members. Each distribution is a required assignee and the first one supplies the host. - slug: URL slug (lowercase letters, digits, hyphens, underscores). - distributionIds: one or more distributions; use distribution-list. - sharedWith (opt): sharing scope, {type: "Workspace"} (default) or {type: "Teams", teamIds}. → {workspaceId, linkId, name, slug, meetingTypeIds, assignments, bookingUrl} see: distribution-list (find distributionIds), scheduling-link-list-round-robin (browse existing).',
	},
	'schedulingLinks.createRoutingForceScheduleSimple': {
		riskLevel: 'destructive',
		description:
			"[operation: scheduling-link-force-schedule] MUTATING — has external side effects Force-book a meeting over busy slots, bypassing all availability checks. ⚠ DANGER — restricted endpoint. Force-books a meeting into a session opened by scheduling-link-init, bypassing ALL availability checks (busy/tentative calendar events, working hours, minimum notice, and the applicable booking range) AND overbooking a slot already taken by an existing Chili Piper meeting on the host's calendar (it will double-book the host over another CP meeting). It is gated by its own scheduling-links.force-schedule permission (separate from scheduling-links.schedule) — grant it only to tokens that genuinely need to overbook. Intended for internal reps booking over their own busy calendars via a back-office/CRM command center — NOT for guest-facing flows. Only Personal and Admin (one-on-one) single-host links are supported; round-robin, group, and ownership links are rejected. `startTime` may be ANY time (it does not have to be one of the slots init returned, and it is not validated against availability), so double-check it before calling. - routeId (req): from a scheduling-link-init response. - startTime (req): the arbitrary time to book, ISO-8601. Booked as-is with no availability validation. - formData / additionalGuests / location: same as scheduling-link-schedule. → Success{meetingId} or Failure{reason} ⚠ this creates a real calendar event over whatever is already there and sends invites immediately — to undo, call meeting-cancel. Force-booked meetings are recorded for audit. see: scheduling-link-init (mandatory prerequisite), scheduling-link-schedule (the normal, availability-checked booking flow), meeting-cancel (undo).",
	},
	'schedulingLinks.createRoutingScheduleSimple': {
		riskLevel: 'destructive',
		description:
			"[operation: scheduling-link-schedule] MUTATING — has external side effects Book a meeting into a session opened by scheduling-link-init. Books a meeting into a session opened by scheduling-link-init. Phase 2 of the two-phase flow: creates the calendar events and sends confirmations. `routeId` and `startTime` must come from the init response — startTime must be one of the slots init returned. - formData (opt): guest form answers keyed by the `reference`s from init's formFields — DataFields{values} for team links, Mixed{fieldValues, questionValues} for personal links. - additionalGuests (opt): extra invitees beyond the primary guest, [{email, required?}]; `required` defaults to true, set false to invite as an optional attendee. Each is added to the calendar invite as an external attendee. Note: additionalGuests are invited by email only — their calendar availability is NOT checked (only the link hosts' is). - location (opt) overrides the session's default meeting location. → Success{meetingId} or Failure{reason} ⚠ calendar invites are sent immediately — to undo, call meeting-cancel. An expired session fails the call — re-run scheduling-link-init. see: scheduling-link-init (mandatory prerequisite), meeting-get (view booked meeting).",
	},
	'schedulingLinks.deleteAdminOneOnOne': {
		riskLevel: 'destructive',
		description:
			"[operation: scheduling-link-delete-admin-one-on-one] MUTATING — DESTRUCTIVE Delete an admin one-on-one scheduling link by id. Deletes an admin (one-on-one) scheduling link by id. - linkId (req): the admin link's id ⚠ irreversible via API; the booking URL stops working immediately see: scheduling-link-list-admin-one-on-one (confirm the id before deleting).",
	},
	'schedulingLinks.deleteGroup': {
		riskLevel: 'destructive',
		description:
			"[operation: scheduling-link-delete-group] MUTATING — DESTRUCTIVE Delete a group scheduling link by id. Deletes a group scheduling link by id. - linkId (req): the group link's id ⚠ irreversible via API; the booking URL stops working immediately see: scheduling-link-list-group (confirm the id before deleting).",
	},
	'schedulingLinks.deleteOwnership': {
		riskLevel: 'destructive',
		description:
			"[operation: scheduling-link-delete-ownership] MUTATING — DESTRUCTIVE Delete an ownership scheduling link by id. Deletes an ownership scheduling link by id. - linkId (req): the ownership link's id ⚠ irreversible via API; the booking URL stops working immediately see: scheduling-link-list-ownership (confirm the id before deleting).",
	},
	'schedulingLinks.deleteRoundRobin': {
		riskLevel: 'destructive',
		description:
			"[operation: scheduling-link-delete-round-robin] MUTATING — DESTRUCTIVE Delete a round-robin scheduling link by id. Deletes a round-robin scheduling link by id. - linkId (req): the round-robin link's id ⚠ irreversible via API; the booking URL stops working immediately see: scheduling-link-list-round-robin (confirm the id before deleting).",
	},
	'schedulingLinks.listPersonal': {
		riskLevel: 'read',
		description:
			"[operation: scheduling-link-list-personal-v2] READ-ONLY List a user's own personal scheduling links. Lists a user's own personal scheduling links (their individual booking URLs, not team/distribution-backed ones). Use scheduling-link-list-round-robin and the other list-* tools for team links. → {links: [{slug, meetingTypeId, meetingTypeName, bookingUrl}]} see: user-find (resolve userId), scheduling-link-list-round-robin (team/distribution-backed links).",
	},
	'schedulingLinks.updateAdminOneOnOne': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-update-admin-one-on-one] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Update an admin one-on-one scheduling link. Patches an admin (one-on-one) scheduling link. Send only the fields you want to change; omitted fields keep their current value. - hostMeetingLimit (opt): omit to keep the current limit; NoMeetingLimit removes it; caps meetings booked through this link per host — {type: "NoMeetingLimit"} or {type: "SetMeetingLimit", maximumMeetingsCount, reset}; reset is one of: {type: "Daily", every, startsOn, resetLocalTime: "00:00", timezone} {type: "Weekly", every, startsOn, resetDayOfWeek: "MONDAY".."SUNDAY", timezone} {type: "Monthly", every, startsOn, resetDay: 1..28, timezone} Note: every is the period length (1 = every day/week/month); startsOn (a date) anchors multi-period cycles. → {workspaceId, linkId, name, slug, meetingTypeIds, bookingUrl (null), bookingUrlTemplate, hostMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", maximumMeetingsCount, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} Note: bookingUrl is null — replace {userSlug} in bookingUrlTemplate with a host\'s slug, or list with hostUserId. ⚠ takes effect immediately see: scheduling-link-list-admin-one-on-one (find a linkId).',
	},
	'schedulingLinks.updateGroup': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-update-group] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Update a group scheduling link. Patches a group scheduling link. Send only the fields you want to change; omitted fields keep their current value. Passing requiredMemberIds or optionalMemberIds replaces that member list wholesale. - hostMeetingLimit (opt): omit to keep the current limit; NoMeetingLimit removes it; caps meetings booked through this link per host — {type: "NoMeetingLimit"} or {type: "SetMeetingLimit", maximumMeetingsCount, reset}; reset is one of: {type: "Daily", every, startsOn, resetLocalTime: "00:00", timezone} {type: "Weekly", every, startsOn, resetDayOfWeek: "MONDAY".."SUNDAY", timezone} {type: "Monthly", every, startsOn, resetDay: 1..28, timezone} Note: every is the period length (1 = every day/week/month); startsOn (a date) anchors multi-period cycles. → {workspaceId, linkId, name, slug, meetingTypeIds, bookingUrl, hostMeetingLimit?: {type: "NoMeetingLimit"}|{type: "SetMeetingLimit", maximumMeetingsCount, reset: {type: "Daily"|"Weekly"|"Monthly", every, startsOn, timezone, resetLocalTime?, resetDayOfWeek?, resetDay?}}} ⚠ takes effect immediately see: user-find (resolve user ids), scheduling-link-list-group (find a linkId).',
	},
	'schedulingLinks.updateOwnership': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-update-ownership] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Update an ownership scheduling link. Patches an ownership scheduling link. Send only the fields you want to change; omitted fields keep their current value. Passing ownership or distribution replaces that whole config block. As on create, distribution assignments are lean {distributionId, required} — no members field. → {workspaceId, linkId, name, slug, meetingTypeIds, ownership, distribution, pageConfig, sharedWith, bookingUrl} ⚠ takes effect immediately see: scheduling-link-list-ownership (find a linkId and inspect current config).',
	},
	'schedulingLinks.updateRoundRobin': {
		riskLevel: 'write',
		description:
			'[operation: scheduling-link-update-round-robin] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Update a round-robin scheduling link. Patches a round-robin scheduling link. Send only the fields you want to change; omitted fields keep their current value. Passing distributionIds replaces the backing distributions (the first becomes the host). → {workspaceId, linkId, name, slug, meetingTypeIds, assignments, bookingUrl} ⚠ takes effect immediately see: scheduling-link-list-round-robin (find a linkId).',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			'[operation: team-create] MUTATING Create a team inside a workspace as a routing target. Creates a team inside a workspace to serve as a routing target for distributions. Optionally seed it with initial members (userIds); add more later with team-add-users. → {id, workspaceId, name, members, metadata} see: workspace-list (resolve workspaceId), user-find (resolve emails to member userIds), team-add-users (add more members later).',
	},
	'teams.createUsersAdd': {
		riskLevel: 'write',
		description:
			'[operation: team-add-users] MUTATING — IDEMPOTENT Add users to a team so they become routing targets. Adds users to a team so they become routing targets for distributions scoped to it. Already-members are silently skipped. → {id, workspaceId, name, members, metadata} — updated team record see: team-list (find teamId and verify after), user-find (resolve emails to userIds).',
	},
	'teams.createUsersRemove': {
		riskLevel: 'destructive',
		description:
			'[operation: team-remove-users] MUTATING — DESTRUCTIVE, IDEMPOTENT Remove users from a single team, leaving other memberships intact. Removes users from a single team; their other team memberships are untouched. Non-members are silently skipped. To clear a user from every team at once, use team-remove-users-all instead. → {id, workspaceId, name, members, metadata} — updated team record ⚠ may affect active distributions scoped to this team see: team-list (find teamId and verify after), team-remove-users-all (remove from all teams at once).',
	},
	'teams.createUsersRemoveFromAll': {
		riskLevel: 'destructive',
		description:
			'[operation: team-remove-users-all] MUTATING — DESTRUCTIVE, IDEMPOTENT Remove users from every team at once, for offboarding. Clears users from every team at once, for offboarding. Pass workspaceIds to limit the sweep to teams in those workspaces; omit for org-wide. Workspace memberships are left intact — use workspace-remove-users-all for those. → {} ⚠ broad scope — affects all matching teams simultaneously; not atomic (partial failure possible); may disrupt active distributions; workspace memberships unaffected (use workspace-remove-users-all separately) see: user-find (resolve userIds), workspace-list (find workspaceIds), team-list (verify after), workspace-remove-users-all (for workspace offboarding).',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: team-delete] MUTATING — DESTRUCTIVE Permanently delete a team. Permanently deletes a team. Fails while any active distribution still references it — reassign those with distribution-update-v3 first. Members stay in the workspace; only the team grouping is removed. → {id, workspaceId, name, members, metadata} — the deleted team record ⚠ irreversible; does not remove members from the workspace see: team-list (find teamId), distribution-update-v3 (reassign before deleting).',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'[operation: team-list-put] READ-ONLY List teams and resolve the teamId other calls reference. Lists teams in the org and resolves the teamId that add/remove-users and distribution calls reference. Filters go in the request body (avoiding query-string length limits): workspaceIds, name (substring match), and member (teams containing all given userIds). Defaults to pageSize 200. → {results: [{teamId, name, members}]} see: user-find (resolve email → userId for the member filter).',
	},
	'tenant.get': {
		riskLevel: 'read',
		description:
			'[operation: tenant-get] READ-ONLY Fetch top-level config and metadata for the authenticated org. Fetches top-level config and metadata for the authenticated org — the tenant is inferred from the API key, so there are no inputs. Use it to learn the org\'s subdomain and cluster, which other calls fold into URLs and identifiers. → {tenantData: {tenantId, cluster, subdomain}, tenantType: "Personal"|"Organization", email (Personal only), domains: [...] (Organization only)} Note: tenantId is at tenantData.tenantId (not top-level); subdomain is at tenantData.subdomain see: meeting-activity/crm-activity (use tenantData.subdomain for URL construction).',
	},
	'users.createLicenses': {
		riskLevel: 'destructive',
		description:
			"[operation: user-update-licenses] MUTATING — DESTRUCTIVE, IDEMPOTENT Bulk-assign or revoke CP product licenses for users. Bulk-updates CP product licenses for one or more users. Unlisted users are unaffected. - update (req): {userId: {distro, chiliCalOrg, concierge, conciergeLive, chat, handoff (booleans, omitted = false); tier (opt): RoutingAndScheduling|Experiences|ChiliDataPlatform}}; use user-find for userIds → {} ⚠ downgrade takes effect immediately (disables gated features) ⚠ each listed user's licenses are fully REPLACED, not patched: every omitted flag becomes false and an omitted tier is cleared. If this leaves the user with no license at all, their workspace membership is also cleared. Read current licenses first (user-read) and send back every license you want to keep. ⚠ a grant (product flag or tier) only takes effect if the org has an available seat for it; with no seat that license silently keeps its previous value and no error is returned. Always read back with user-read/user-find to confirm what actually applied. see: user-find/find-by-ids (resolve userIds and verify after).",
	},
	'users.invitesInvite': {
		riskLevel: 'destructive',
		description:
			'[operation: user-invite] MUTATING — has external side effects Create a new user account, optionally emailing them an invitation. Onboards a new person: creates their CP account. By default (sendInvite omitted or false) the account is created in the not-yet-invited state and no email is sent — send it later in bulk with user-send-invites. Set sendInvite=true to also email the invitation immediately. The email must not already belong to a user in the org. Optionally set roles (User|Admin|WorkspaceManager|TeamManager, default User), initial licenses (an array of license-type strings, e.g. ["Distro","ChiliCalOrg"] — valid values: Distro, ChiliCalOrg, Concierge, ConciergeLive, Chat, Handoff), a salesforceId link (see warning below), and workspaces to join at invite time. → {userId} ⚠ non-idempotent — a duplicate email fails with 409 edge.user.already-exists; with sendInvite=true the invitation email is sent immediately and cannot be unsent; fails if org lacks seats ⚠ salesforceId is currently NOT persisted (the invite-time Salesforce mapping was removed; CRM mapping is now handled by Salesforce sync) — do not rely on it sticking; verify via user-read if you need the mapping. see: user-send-invites (email the invitation later), user-find (check email doesn\'t exist first), user-read (verify after), workspace-list (resolve workspaces), team-add-users (add to team).',
	},
	'users.listFind': {
		riskLevel: 'read',
		description:
			'[operation: user-find] READ-ONLY Resolve an email or name to a userId. Resolves an email or name to the userId that team, workspace, distribution, and license calls all reference. Matches the free-text query against email and name (partial matches). Paginated (default pageSize 200). → paginated list of users, each with: {id, name, email, isSuperAdmin, licenses, workspaces, salesforce (opt), hubspot (opt), slug (opt), managedWorkspaces, managedTeams} see: user-read (full profile by id), user-find-by-ids (batch by id), user-find-by-filter (structured multi-field filtering).',
	},
	'users.listFindByFilter': {
		riskLevel: 'read',
		description:
			'[operation: user-find-by-filter] READ-ONLY Search users with a structured filter (text, ids, admin, workspace). Searches users with a structured UserFilterRequest — combine free-text search, an exact userIds list, isAdmin, a single workspace, and ordering when user-find\'s plain query is too coarse. Paginated (default pageSize 200). Note: field names are exact and unforgiving — searchEmails (not "emails"), workspace (not "workspaceId"), excludedUsers (not "excludeUserIds"), and ordering as a nested object {column: "Name"|"Email", direction: "Asc"|"Desc"} (not "orderBy"/"orderDirection"). A wrong name is silently ignored and returns unfiltered results with no error. → paginated list of users, each with: {id, name, email, isSuperAdmin, licenses, workspaces, salesforce (opt), hubspot (opt), slug (opt), managedWorkspaces, managedTeams} see: workspace-list (find workspaceId), user-find (simpler name/email search), user-update-licenses/team-add-users/workspace-add-users (act on results).',
	},
	'users.listFindById': {
		riskLevel: 'read',
		description:
			'[operation: user-find-by-ids] READ-ONLY Batch-fetch full profiles for a set of userIds. Batch-fetches full profiles for a known set of userIds in one request — the id-list counterpart to user-read. The body is a bare JSON array of userId UUIDs (e.g. ["uuid1", "uuid2"]), not wrapped in an object. → paginated list of users, each with: {id, name, email, isSuperAdmin, licenses, workspaces, salesforce: {email, id} (opt), hubspot: {email, id} (opt), slug (opt), managedWorkspaces, managedTeams} see: user-find/find-by-filter (look up userIds), user-update-licenses/team-add-users/workspace-add-users (act on results).',
	},
	'users.listMe': {
		riskLevel: 'read',
		description:
			'[operation: user-me] READ-ONLY Tell who is calling: your own userId, email and personal workspace. Tells who is calling, with no inputs. In a signed-in (OAuth) session it returns your own userId, so call it first whenever a tool needs your userId (e.g. scheduling-link-list-personal-v2, scheduling-link-init, availability-toggle-set). An API key is not a user, so an API-key call returns only the key\'s name. → {tenantId, caller: {type: "User", userId, email, name, personalWorkspaceId?} | {type: "ApiKey", keyName}} Note: personalWorkspaceId is where the caller\'s personal meeting types live (personal-meeting-type-list) see: user-read (full profile for the returned userId), scheduling-link-list-personal-v2 (your booking links).',
	},
	'users.listRead': {
		riskLevel: 'read',
		description:
			'[operation: user-read] READ-ONLY Fetch the full profile for one user by userId. Fetches the full profile for one user once you already hold their userId. To go the other way — email or name to userId — use user-find first. Unlike the list endpoints, this returns the full profile including personal details, working hours, and timezone. → {id, name, email, isSuperAdmin, licenses, workspaces (set of workspaceIds), salesforce: {email, id} (opt), hubspot: {email, id} (opt), slug (opt), managedWorkspaces, managedTeams, personalDetails (opt): {firstName, lastName, jobTitle, conferenceDetails, location, phoneNumber, imageUrl, customCompanyLogoUrl}, workingHours (opt): {monday..sunday: [{start, end}]}, timezone (opt)} Note: top-level field is id (not userId); workspaces (not workspaceMemberships); salesforce is an object {email, id} (not a string salesforceId); personalDetails/workingHours/timezone are populated here but null on the list endpoints see: user-find (look up userId by email/name), user-find-by-ids (batch fetch), user-update (edit profile), user-update-licenses/workspace-add-users/team-add-users (act on user).',
	},
	'users.sendsSendInvites': {
		riskLevel: 'destructive',
		description:
			'[operation: user-send-invites] MUTATING — has external side effects Send invitation emails to existing users in bulk. Sends invitation emails to existing users who have not yet been invited, or whose last invite is past the re-invite cooldown. - userIds (opt): list of user IDs to notify; omit to send to all eligible users in the org → {} ⚠ non-idempotent — triggers emails; users within the cooldown window are silently skipped; unknown userIds fail with 404 edge.invite-users-not-found listing them, and no email is sent see: user-invite (create a new user account, optionally sending the invite in one step), user-find (look up user IDs).',
	},
	'users.update': {
		riskLevel: 'write',
		description:
			"[operation: user-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Update a user's profile: name, title, phone, conference details, booking slug, working hours, timezone. Updates any subset of a user's profile in a single call. Each scalar field is tri-state: OMIT it to leave it unchanged, send null to CLEAR it, or send a value to SET it. Requires the userId (use user-find first). For managing licenses, roles, or workspace membership use user-update-licenses / workspace-add-users / team-add-users instead. - firstName / lastName (opt, nullable): the user's name; either can be set independently - jobTitle (opt, nullable): the user's title - conferenceDetails (opt, nullable): free-text conferencing / video-meeting details shown on their meetings - location (opt, nullable): the user's location - phoneNumber (opt, nullable): the user's phone number - slug (opt, nullable): the user's personal booking-page slug; must be unique in the tenant — a clash returns 409. null removes the slug (deletes the booking link); changing it retires the old slug (existing links stop working) - timezone (opt, nullable): IANA timezone id (e.g. \"America/New_York\") to pin the scheduling timezone; null reverts to syncing from the connected calendar - workingHours (opt): full weekly working hours ({monday..sunday: [{start:\"09:00\", end:\"17:00\"}]}); replaces the user's current hours. Empty day list = unavailable. Not nullable — omit to leave unchanged → updated user profile (same shape as user-read) ⚠ working hours is a full replacement; scalar fields are a tri-state patch (omit=keep, null=clear, value=set) see: user-read (verify), user-find (resolve userId), user-update-licenses (licenses).",
	},
	'users.updateRoles': {
		riskLevel: 'destructive',
		description:
			"[operation: user-update-roles] MUTATING — DESTRUCTIVE, IDEMPOTENT Change an existing user's roles: Super Admin, Workspace Manager, Team Manager. Changes the roles of one existing user. Each field is optional: OMIT it to keep the user's current value, or send it to REPLACE that value. Requires the userId (use user-find first). To set roles for a brand-new user, use user-invite instead. - isSuperAdmin (opt): true makes the user a Super Admin; false removes it - managedWorkspaces (opt): the full set of workspaceIds the user manages (Workspace Manager role); [] removes every Workspace Manager role. The user must be a member of each workspace: add them with workspace-add-users first - managedTeams (opt): the full set of teamIds the user manages (Team Manager role); [] removes every Team Manager role → updated user (same shape as user-read), incl. isSuperAdmin, managedWorkspaces, managedTeams ⚠ managedWorkspaces and managedTeams are full replacements, not additions. To add one workspace, read the user first (user-read) and send the current managedWorkspaces plus the new id. ⚠ the last Super Admin of the org cannot lose the Super Admin role; such a request leaves all of that user's roles unchanged. Check the returned user. see: user-read (current roles), user-find (resolve userId), workspace-add-users (membership), workspace-list (workspaceIds), team-list-put (teamIds).",
	},
	'webExperienceSettings.createCustomTriggers': {
		riskLevel: 'destructive',
		description:
			'[operation: web-experience-custom-trigger-create] MUTATING — has external side effects Add a custom click trigger that starts a Chat Web Experience. Adds a custom click trigger: a click on the page element with the HTML id elementId, or inside it, starts the Chat Web Experience journeyId. journeyId must be a published Chat Web Experience of the same workspace (web-experience-list: widgetType "Chat" with a state). active=true (the default) makes the trigger live at once; active=false saves it as a Draft. The website script ignores a leading `#` in elementId. Returns 400 when journeyId is not a published Chat experience of the workspace. To change a trigger, create the new one, then delete the old one. → {id, elementId, journeyId, status: "Active"|"Draft", updatedAt} ⚠ an Active trigger takes effect immediately on the customer\'s website ⚠ returns 409 edge.web-experience-appearance-unreadable when the stored appearance cannot be read (web-experience-appearance-get: source unreadable); save it once in the app, then retry see: web-experience-list (find a journeyId), web-experience-custom-trigger-list (existing triggers).',
	},
	'webExperienceSettings.deleteCustomTriggers': {
		riskLevel: 'destructive',
		description:
			"[operation: web-experience-custom-trigger-delete] MUTATING — DESTRUCTIVE, has external side effects Delete a custom click trigger (Draft or Active). Deletes a custom trigger, Draft or Active, by id. Returns 404 when the workspace has no trigger with that id. → {} ⚠ an Active trigger stops firing on the customer's website at once ⚠ returns 409 edge.web-experience-appearance-unreadable when the stored appearance cannot be read; save it once in the app, then retry see: web-experience-custom-trigger-list (find id).",
	},
	'webExperienceSettings.listAppearance': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-appearance-get] READ-ONLY Read the chat widget appearance of a workspace. Reads the chat widget appearance of a workspace. It applies to every Chat Web Experience of the workspace: company name, action color, header color (absent when none is saved, the widget then uses its own header look), background color (themeMode), background styling (showHeaderGradient, showAiTypingAnimation, embedSidebarAmbientLayout), launcher position and spacing, the opened/minimized start state, the consent footer and the visibility of data fields in the chat. The values are the effective ones: stored values over the app\'s defaults. source: stored = the workspace\'s saved appearance; missing = nothing saved, the values are the app\'s defaults; unreadable = the saved appearance cannot be read, the values are the defaults, and it must be saved once in the app (chat appearance settings) before the API can change it. → {workspaceId, source: "stored"|"missing"|"unreadable", companyName?, actionColor, headerColor?, themeMode: "light"|"dark", launcherPosition: "left"|"right", sideSpacing, bottomSpacing, defaultStateDesktop: "opened"|"minimized", defaultStateMobile: "opened"|"minimized", showHeaderGradient, showAiTypingAnimation, embedSidebarAmbientLayout?, consentFooter: {text, links: [{text, url}]}, dataFieldsVisibility: {dataFieldId: boolean}} Note: the company logo is not part of these settings; it is the workspace branding logo, see web-experience-company-logo-get / -update / -delete. see: web-experience-appearance-update (change it), web-experience-custom-trigger-list (click triggers), workspace-list (find workspaceId).',
	},
	'webExperienceSettings.listCustomTriggers': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-custom-trigger-list] READ-ONLY List the custom click triggers of a workspace\'s chat widget. Lists the custom click triggers of a workspace. A custom trigger starts a Chat Web Experience (journeyId) when a site visitor clicks the page element with the HTML id elementId, or anything inside it. Only Active triggers fire on the website; Draft triggers are saved but not live. The page must have the Chili Piper chat script installed. → {workspaceId, customTriggers: [{id, elementId, journeyId, status: "Active"|"Draft", updatedAt}]} see: web-experience-custom-trigger-create (add one), web-experience-custom-trigger-delete (remove one), web-experience-get (resolve journeyId).',
	},
	'webExperienceSettings.listWorkingHours': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-working-hours-get] READ-ONLY Read the working hours of a workspace (used by Web Experience triggers). Reads the working hours of a workspace: the weekly schedule, in one time zone, when the team is available for chat. Web Experience triggers use them: a trigger with time DuringWorkingHours shows the experience only inside these hours, DuringNonWorkingHours only outside them. When the workspace has nothing stored, the result is the default (Monday to Friday 09:00-17:00 UTC) with isDefault true. → {workspaceId, isDefault, timeZone, monday: [{start: "HH:mm", end: "HH:mm"}], tuesday: [...], wednesday: [...], thursday: [...], friday: [...], saturday: [...], sunday: [...]} Note: an empty day is closed; end "24:00" is the end of the day. see: web-experience-working-hours-update (change them), web-experience-get (trigger.time of an experience).',
	},
	'webExperienceSettings.updateAppearance': {
		riskLevel: 'destructive',
		description:
			'[operation: web-experience-appearance-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Change the chat widget appearance of a workspace (merge-patch). Changes the chat widget appearance of a workspace. Send only the fields to change; omitted fields keep their current value. Custom triggers do not change; use the web-experience-custom-trigger tools. When the workspace has nothing saved yet, the app\'s defaults are saved together with your changes. Rules: actionColor is #RGB, #RRGGBB, rgb(r, g, b) or rgba(r, g, b, a) (e.g. #543DFF); headerColor is #RGB, #RRGGBB, rgb(r, g, b) or rgba(r, g, b, a) with r, g, b 0-255 and a 0-1, spaces only around the commas; headerColor "" removes it and the widget goes back to its own header look; sideSpacing and bottomSpacing are 0-32 pixels (decimals allowed); companyName "" removes the company name; consentFooter replaces the whole footer (text plus links, each with text and url); dataFieldsVisibility changes only the data field ids you send (true = visible). A rejected value returns 400 with the reason. → {workspaceId, source: "stored"|"missing"|"unreadable", companyName?, actionColor, headerColor?, themeMode: "light"|"dark", launcherPosition: "left"|"right", sideSpacing, bottomSpacing, defaultStateDesktop: "opened"|"minimized", defaultStateMobile: "opened"|"minimized", showHeaderGradient, showAiTypingAnimation, embedSidebarAmbientLayout?, consentFooter: {text, links: [{text, url}]}, dataFieldsVisibility: {dataFieldId: boolean}} ⚠ changes take effect immediately on the customer\'s website, for every Chat Web Experience of the workspace ⚠ returns 409 edge.web-experience-appearance-unreadable when the saved appearance cannot be read (source unreadable); save it once in the app, then retry see: web-experience-appearance-get (current values).',
	},
	'webExperienceSettings.updateWorkingHours': {
		riskLevel: 'write',
		description:
			'[operation: web-experience-working-hours-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Change the working hours of a workspace (per day). Changes the working hours of a workspace. Send only what changes: timeZone (IANA, e.g. Europe/Prague) and/or whole days. A sent day replaces the intervals of that day ([] = closed); omitted days keep theirs. Times are HH:mm on a 24-hour clock; end must be later than start, and "24:00" is the end of the day. The intervals of a day must not overlap (touching is allowed). An interval cannot go past midnight; split it over two days. When nothing is stored yet, the patch applies to the default (Monday to Friday 09:00-17:00 UTC). → {workspaceId, isDefault, timeZone, monday: [{start: "HH:mm", end: "HH:mm"}], tuesday: [...], wednesday: [...], thursday: [...], friday: [...], saturday: [...], sunday: [...]} ⚠ changes take effect immediately for every Web Experience whose trigger time is DuringWorkingHours or DuringNonWorkingHours see: web-experience-working-hours-get (current hours).',
	},
	'webExperiences.create': {
		riskLevel: 'destructive',
		description:
			'[operation: web-experience-create] MUTATING Create a Web Experience as a draft from full playbook content. Creates a Web Experience in a workspace as a draft, from full playbook content. A draft is not visible to site visitors; web-experience-publish makes it Live. Request body: {name, widgetType: "Chat"|"Scheduling"|"Offer"|"Message", trigger, conversation, passThrough?, languageSettings?} Note: duration fields such as trigger.limits.cooldownAfterDismissal take a " " string, e.g. "1 day", "30 minutes", "0 seconds"; ISO-8601 durations such as "PT0S" are rejected with 400. Note: the server checks the journey rules on every write and rejects a draft that breaks a rule of kind shape or deny. The other kinds are checked on publish. web-experience-check lists every violation of the saved draft. Note: NavigateTo is an in-journey jump: its target is another node id in the same conversation and it has no visible effect. It is not a URL redirect; to send the visitor to a URL, use RedirectTo. Note: trigger.time DuringWorkingHours / DuringNonWorkingHours shows the experience only inside / outside the workspace working hours (web-experience-working-hours-get). → {id, workspaceId, name, widgetType, trigger, conversation, passThrough?, languageSettings?, draftCreator, builderUrl} Note: the response is the new draft. It has no state, version or publisher until it is published. builderUrl opens it in the journey builder of the Chili Piper app. ⚠ returns 403 edge.web-experience-management-disabled when Web Experience management via API is not enabled for the tenant; nothing is changed ⚠ returns 400 edge.web-experience-invalid-content when trigger, conversation or languageSettings is not valid content. The message names the field, the place in it and what is expected there ⚠ returns 400 edge.web-experience-rule-violations when the content breaks a journey rule of kind shape or deny; no draft is created. The message lists every violation with its node id and rule code (HTTP: also in data.violations as {code, kind, nodeId, exit, arguments, message}). Change those nodes and send the request again see: web-experience-check (the journey rules that the draft breaks), web-experience-publish (make the draft Live), web-experience-list (find a workspaceId), chat-ai-guidance-list / chat-ai-intent-list (ids for a PiperAiStrategyNode\'s questionAnswering.overrideGuidance and intentsWithTools[].intentId).',
	},
	'webExperiences.delete': {
		riskLevel: 'destructive',
		description:
			"[operation: web-experience-delete] MUTATING — DESTRUCTIVE Delete a Web Experience — draft and every published version. Deletes a Web Experience by id — the draft and every published version. Returns 204 No Content on success. → {} ⚠ irreversible via API; if the experience is Live it disappears from the customer's website ⚠ returns 403 edge.web-experience-management-disabled when Web Experience management via API is not enabled for the tenant; nothing is changed see: web-experience-get (confirm the experience before deleting), web-experience-update (pause instead of deleting).",
	},
	'webExperiences.deleteCompanyLogo': {
		riskLevel: 'destructive',
		description:
			"[operation: web-experience-company-logo-delete] MUTATING — DESTRUCTIVE, IDEMPOTENT Remove the company logo from a workspace's chat widget header. Removes the workspace's own company logo from the header of its chat widget (workspace branding). The header then shows the organization's logo, if there is one. Returns 204 No Content on success. → {} ⚠ irreversible via API: to restore the logo, set it again with web-experience-company-logo-update see: web-experience-company-logo-get (check the logo before deleting).",
	},
	'webExperiences.get': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-get] READ-ONLY Fetch one Web Experience by id as a full playbook view. Fetches one Web Experience by id, as a full playbook view (current draft content + latest published state). → {id, workspaceId, name, widgetType: "Chat"|"Scheduling"|"Offer"|"Message", trigger, conversation, passThrough?, languageSettings?, draftCreator, state?: "Enabled"|"Disabled"|"Removed", version?, publisher?, enabledCrms?, builderUrl} Note: an absent state means the experience is still a draft (never published). trigger and conversation are the draft, which can be newer than the published version. builderUrl opens the experience in the journey builder of the Chili Piper app. see: web-experience-list (find ids), web-experience-check (the journey rules that the draft breaks).',
	},
	'webExperiences.list': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-list] READ-ONLY List the tenant\'s Web Experiences as full playbook views. Lists the tenant\'s Web Experiences (on-site Chat, Scheduling, Offer and Announcement embeds), each as a full playbook view: its current draft content plus its latest published state. Scope to one workspace with workspaceId, or omit it to fan out across all of the tenant\'s workspaces. → [{id, workspaceId, name, widgetType: "Chat"|"Scheduling"|"Offer"|"Message", trigger, conversation, passThrough?, languageSettings?, draftCreator, state?: "Enabled"|"Disabled"|"Removed", version?, publisher?, enabledCrms?, builderUrl}] Note: widgetType "Message" is the Announcement experience. trigger and conversation are the current draft content. The published-only fields (state, version, publisher, enabledCrms) appear only once the experience has been published; an absent state means it is still a draft — never published and not visible to site visitors. see: web-experience-get (one by id), web-experience-create (add a draft), web-experience-update (change the draft, or enable/disable), web-experience-publish (make the draft Live), web-experience-delete (remove one).',
	},
	'webExperiences.listCheck': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-check] READ-ONLY List the journey rules that the draft of a Web Experience breaks. Runs the journey rules on the current draft of a Web Experience, as a publish does (with the workspace\'s rule types, connected CRMs and knowledge-base intents), and returns every violation. web-experience-publish is rejected while violations is not empty. Nothing is changed. - navigateTo (optional): the node id of a NavigateTo node of the draft. The response then has forbiddenJumpTargets: the nodes that this node must not jump to. → {webExperienceId, analysed, notAnalysedReason?, violations: [{code, kind: "shape"|"deny"|"require"|"completeness"|"environment", nodeId?, exit?, arguments, message?}], rulesNotChecked: [code], forbiddenJumpTargets?: [{nodeId, codes, messages}]} Note: a violation of kind shape or deny also rejects a draft write (web-experience-create, web-experience-update); the other kinds reject only a publish. exit is "only", "yes", "no" or the index of a reply or Chat AI exit, and is set when the violation is about one exit of the node. analysed is false when the draft cannot be read, and notAnalysedReason says why. rulesNotChecked has the codes of the rules that could not be checked; violations says nothing about them. see: web-experience-update (change the listed nodes), web-experience-publish (make the draft Live), web-experience-get (the draft content).',
	},
	'webExperiences.listCompanyLogo': {
		riskLevel: 'read',
		description:
			"[operation: web-experience-company-logo-get] READ-ONLY Get the company logo shown in a workspace's chat widget header. Reads the company logo in the header of a workspace's chat widget (workspace branding). This is not the Chat AI bot icon. → {logoUrl?, appliedLogoUrl?, overriddenByOrganization} Note: logoUrl is the workspace's own logo. appliedLogoUrl is the logo the chat header shows: the workspace's logo, else the organization's logo. overriddenByOrganization is true when the organization locks workspace branding, so the header shows the organization's logo instead of the workspace's; the organization branding is changed in the Chili Piper app. Note: the Chat AI avatar is separate and is set with chat-ai-personality-update: logoType CustomLogo shows the Chat AI icon uploaded there, BotLogo shows this company logo, DefaultLogo shows a generic agent icon. see: workspace-list (find workspaceId), web-experience-company-logo-update (set it), chat-ai-personality-get (the Chat AI bot icon).",
	},
	'webExperiences.listLogs': {
		riskLevel: 'read',
		description:
			'[operation: web-experience-logs] READ-ONLY Read a workspace\'s Web Experience session logs over a time window, filterable by flow type. Reads a workspace\'s Web Experience session logs over a time window — the read-only audit trail across every flow type (Chat, Scheduling, Offer, Announcement) of who engaged, how they were routed, and what got booked. Each row carries the routing outcome, the assignee roster, any meetings booked, plus the resolved CRM id, captured data fields and UTM parameters. The start/end window (ISO-8601) spans at most 30 days. Pass flowType (repeatable) to restrict to specific flows; omit it for all flow types. Pass playbookId (repeatable) to restrict to specific experiences. Narrow to a specific guest with guestEmail (case-insensitive exact match) and/or guestId (exact match). Pages start at 0; pageSize defaults to 10, max 50. → {results: [{guestId, sessionId, playbookId, flowType: "Chat"|"Scheduling"|"Offer"|"Announcement", guestEmail, startedAt, lastGuestInteractionAt, ended, targetedUrl, respondedUrl, routingOutcome, ruleId, ruleName, evaluatedRules: [{ruleId, ruleName, ruleType, matched, evaluatedAt}], assignments: [{assigneeId, method, assignmentType}], conversationAssigneeId, routedAt, meetingBooked, meetings: [{assigneeId, origin, scheduledAt}], crmIds: [{type, objectType, value}], dataFields, utms, chatAiStarted, repJoined, messages: [{role, content, timestamp}]}], total, page, pageSize} Note: routingOutcome is one of Routed | NotRouted | Abandoned; role is one of Bot | Guest; meetings[N].origin is one of Journey | Inbox | NoMeeting. flowType-specific fields that cannot apply to a row are absent, not empty: chatAiStarted, repJoined and messages appear only on Chat rows. see: web-experience-list (find playbookId), workspace-list (find workspaceId).',
	},
	'webExperiences.publishPublish': {
		riskLevel: 'destructive',
		description:
			'[operation: web-experience-publish] MUTATING — DESTRUCTIVE, has external side effects Publish the draft of a Web Experience so that site visitors get it. Publishes the current draft of a Web Experience: the draft\'s content and name become the version that site visitors get. The first publish sets it Live (Enabled); a later publish keeps the current Enabled / Disabled state. The server checks every journey rule before it publishes. → {id, workspaceId, name, widgetType, trigger, conversation, passThrough?, languageSettings?, draftCreator, state: "Enabled"|"Disabled", version, publisher, enabledCrms?, builderUrl} ⚠ when the state is Enabled, the published content is on the customer\'s website immediately ⚠ returns 400 edge.web-experience-rule-violations when the draft breaks journey rules; nothing is published. The message lists every violation with its node id and rule code (HTTP: also in data.violations as {code, kind, nodeId, exit, arguments, message}). web-experience-check returns the same list ⚠ returns 403 edge.web-experience-management-disabled when Web Experience management via API is not enabled for the tenant; nothing is changed see: web-experience-check (list the violations before you publish), web-experience-update (change the draft, or pause/resume the published version).',
	},
	'webExperiences.update': {
		riskLevel: 'destructive',
		description:
			'[operation: web-experience-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Edit the draft of a Web Experience (content, name), or pause/resume the published version. Patches a Web Experience. Every field is optional; send only what you want to change and omitted fields keep their current value. name, trigger, conversation, passThrough and languageSettings change the draft only: site visitors keep the published version until web-experience-publish. enabled changes the published version at once: true sets it Live (Enabled), false sets it Paused (Disabled). conversation REPLACES the whole conversation graph: send every node (get the current one with web-experience-get and edit it), never only the changed nodes. passThrough resets to {} when conversation is sent without it. Note: the server checks the journey rules on every write and rejects content that breaks a rule of kind shape or deny; the draft then stays unchanged. The other kinds are checked on publish. web-experience-check lists every violation of the saved draft. Note: duration fields (e.g. trigger.limits.cooldownAfterDismissal) take a " " string such as "1 day", not ISO-8601 "PT0S". NavigateTo jumps to another node, it is not a URL redirect. Note: trigger.time DuringWorkingHours / DuringNonWorkingHours uses the workspace working hours (web-experience-working-hours-get / -update). → {id, workspaceId, name, widgetType, trigger, conversation, passThrough?, languageSettings?, draftCreator, state?, version?, publisher?, enabledCrms?, builderUrl} Note: name, trigger and conversation in the response are the draft; state, version and publisher are of the published version. Renaming can fail with 423 while someone is editing the draft in the app\'s builder; when the rename fails after a content change, the draft content is restored. ⚠ enabled takes effect immediately on the customer\'s website ⚠ returns 409 edge.web-experience-not-published when enabled is sent for a Web Experience that was never published. The draft changes of the same request are saved. Publish it with web-experience-publish first ⚠ returns 403 edge.web-experience-management-disabled when Web Experience management via API is not enabled for the tenant; nothing is changed ⚠ returns 400 edge.web-experience-invalid-content when trigger, conversation or languageSettings is not valid content. The message names the field, the place in it and what is expected there ⚠ returns 400 edge.web-experience-rule-violations when the content breaks a journey rule of kind shape or deny. The message lists every violation with its node id and rule code (HTTP: also in data.violations as {code, kind, nodeId, exit, arguments, message}). Change those nodes and send the request again see: web-experience-get (check the current state before patching), web-experience-check (the journey rules that the draft breaks), web-experience-publish (make the draft Live), chat-ai-guidance-list / chat-ai-intent-list (ids for a PiperAiStrategyNode\'s questionAnswering.overrideGuidance and intentsWithTools[].intentId).',
	},
	'webExperiences.updateCompanyLogo': {
		riskLevel: 'write',
		description:
			"[operation: web-experience-company-logo-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Set the company logo shown in a workspace's chat widget header. Sets the company logo in the header of a workspace's chat widget (workspace branding). It replaces the current logo. This is not the Chat AI bot icon: set that with chat-ai-personality-update. Note: send either logoUrl (a public http/https URL; Edge downloads it) or logoContent (base64) with logoMediaType, not both. Only PNG and JPEG are accepted, max 5 MB; the type is checked again from the image bytes. → {logoUrl?, appliedLogoUrl?, overriddenByOrganization} Note: logoUrl is the workspace's own logo. appliedLogoUrl is the logo the chat header shows: the workspace's logo, else the organization's logo. overriddenByOrganization is true when the organization locks workspace branding, so the header shows the organization's logo instead of the workspace's; the organization branding is changed in the Chili Piper app. Note: the Chat AI avatar is separate and is set with chat-ai-personality-update: logoType CustomLogo shows the Chat AI icon uploaded there, BotLogo shows this company logo, DefaultLogo shows a generic agent icon. ⚠ changes show on the customer's website immediately ⚠ if overriddenByOrganization is true in the response, the new logo is stored but the header still shows the organization's logo see: web-experience-company-logo-get (current logo), web-experience-company-logo-delete (remove it), chat-ai-personality-update (the Chat AI bot icon).",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"[operation: webhook-create] MUTATING — has external side effects Subscribe a URL to a meeting-lifecycle event with signed POST delivery. Subscribes a url to a meeting lifecycle event (MeetingCreated | MeetingUpdated | MeetingDeleted); each firing delivers a signed POST to that absolute https url. The (triggerType, url) pair is the webhook's identity, so creating a duplicate is rejected. Set enabled=false to create it paused (no deliveries until a later update enables it). → the created {triggerType, url, enabled} see: webhook-list (see existing webhooks), webhook-update, webhook-delete.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: webhook-delete] MUTATING — DESTRUCTIVE Unsubscribe a webhook so its deliveries stop immediately. Unsubscribes a webhook, matched by its (triggerType, url) identity; deliveries for that subscription stop immediately. → {} ⚠ irreversible — re-create with webhook-create to restore see: webhook-list (verify before and after).',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'[operation: webhook-list] READ-ONLY List all webhooks configured for the tenant. Returns all webhooks configured for the tenant. A webhook delivers a signed POST to its url whenever the meeting lifecycle event fires. → {webhooks: [{triggerType, url, enabled}]} see: webhook-create (add one), webhook-update (toggle/edit), webhook-delete (remove one).',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"[operation: webhook-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Toggle a webhook's enabled state (pause or resume deliveries). Toggles a webhook's enabled state (pause or resume deliveries), matched by its (triggerType, url) identity. That pair is immutable here — to change the url or event, delete and re-create. Fails if no matching webhook exists. → the updated {triggerType, url, enabled} see: webhook-list (find the webhook), webhook-create, webhook-delete.",
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'[operation: workspace-create] MUTATING Create a new, empty workspace. Creates a new, empty team workspace. Names need not be unique — check workspace-list first to avoid duplicates. The new workspace has no members, teams or managers. → {id, name, emoji, logo, metadata} Note: id is the new workspaceId. see: workspace-add-users (add members), team-create (add teams), workspace-list (check for an existing workspace first).',
	},
	'workspaces.createUsersAdd': {
		riskLevel: 'write',
		description:
			'[operation: workspace-add-users] MUTATING — IDEMPOTENT Grant users access to a workspace. Grants users access to a workspace so they can use its teams, links, and distributions. Already-members are silently skipped. → {} see: workspace-list (find workspaceId), user-find (resolve emails to userIds), workspace-list-users (verify after).',
	},
	'workspaces.createUsersRemove': {
		riskLevel: 'destructive',
		description:
			"[operation: workspace-remove-users] MUTATING — DESTRUCTIVE, IDEMPOTENT Revoke users' access to a single workspace. Revokes users' access to a single workspace; their other workspace and their team memberships are untouched. To clear a user from every workspace at once, use workspace-remove-users-all instead. → {} ⚠ may affect active distributions and routing rules within the workspace see: workspace-list (find workspaceId), workspace-list-users (verify after), workspace-remove-users-all (all workspaces at once), team-remove-users (for team offboarding).",
	},
	'workspaces.createUsersRemoveFromAll': {
		riskLevel: 'destructive',
		description:
			'[operation: workspace-remove-users-all] MUTATING — DESTRUCTIVE, IDEMPOTENT Remove users from every workspace at once, for offboarding. Strips users out of every workspace at once, the workspace half of offboarding. Accounts stay active, team memberships stay intact, and licenses stay assigned — pair with team-remove-users-all and user-update-licenses to fully offboard. → {} ⚠ broad scope — use primarily for offboarding; not atomic (partial failure possible); may disrupt active distributions; use team-remove-users-all and user-update-licenses separately see: user-find (resolve userIds), team-remove-users-all (team offboarding), user-update-licenses (revoke licenses).',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		description:
			'[operation: workspace-delete] MUTATING — DESTRUCTIVE Delete a workspace; its members lose access to it. Deletes (soft-deletes) a team workspace. It is never blocked: all members lose access to it and its Workspace Managers lose that role. Delete or reassign its teams, meeting types and routers first if they are still needed. → {id, name, emoji, logo, metadata} Note: returns the deleted workspace. ⚠ destructive — members and Workspace Managers are removed from the workspace; confirm with the user first see: workspace-list-users (check who is affected first), workspace-list (find workspaceId).',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			'[operation: workspace-list] READ-ONLY List the workspaces that partition the org and their workspaceIds. Lists the workspaces that partition the org and yields the workspaceId most other calls need to scope their work. Hierarchy: Tenant → Workspaces → Teams → Users. Paginated: HTTP default pageSize 10; MCP returns up to 200 when pagination is omitted. Optionally filter by name (case-insensitive substring) and workspaceIds. Filters apply before pagination, so pages contain only matching workspaces. → [{id, name, emoji, logo, metadata}] Note: id is the workspaceId. HTTP wraps the items as {results, total, page, pageSize}; MCP returns {items} and adds nrOfUsers. see: workspace-get (one workspace by id), workspace-create, workspace-list-users (members), workspace-add/remove-users (manage membership), meeting-list/export (filter by workspaceId), concierge-logs (filter by workspaceId).',
	},
	'workspaces.getGet': {
		riskLevel: 'read',
		description:
			'[operation: workspace-get] READ-ONLY Get one workspace by its workspaceId. Reads one team workspace by its workspaceId. Personal workspaces are rejected. → {id, name, emoji, logo, metadata} see: workspace-list (find workspaceId), workspace-update, workspace-list-users (members).',
	},
	'workspaces.getUsers': {
		riskLevel: 'read',
		description:
			"[operation: workspace-list-users] READ-ONLY List a workspace's members; omit workspaceId to list all org users. Lists the members of a workspace; omit workspaceId to list every user in the org. Paginated: HTTP default pageSize 10; MCP returns up to 200 when pagination is omitted. → [{id, name, email, isSuperAdmin, managedWorkspaces, managedTeams, licenses, workspaces, personalWorkspaceId, ...}] Note: HTTP wraps the users as {results, total, page, pageSize}; MCP returns {items}. see: workspace-list (resolve workspaceId), workspace-add/remove-users (manage membership), user-find-by-filter (structured multi-field filtering).",
	},
	'workspaces.listBranding': {
		riskLevel: 'read',
		description:
			'[operation: workspace-branding-get] READ-ONLY Get the branding style of a workspace. Reads the styling of a team workspace (Branding & Language, General tab): the "Follow brand styling set by the Organization admin" toggle, the primary color and the colors of the calendar, confirmation and form screens. → {workspaceId, followOrganizationBranding, lockedByOrganization, workspaceStyle?, appliedStyle?} style: {primaryColor, personalPagesMode, calendarBackgroundColor, calendarHeaderTextColor, confirmationBackgroundColor, confirmationBarColor, confirmationTextColor, formBackgroundColor, customCss?} Note: workspaceStyle is the workspace\'s own style; it is absent when the workspace follows the organization\'s style or uses the Chili Piper default. appliedStyle is the style the booking pages show; it is absent when that is the Chili Piper default. Colors are #RRGGBB. see: workspace-list (find workspaceId), workspace-branding-update (change it), web-experience-company-logo-get (the logo).',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description:
			'[operation: workspace-update] MUTATING — DESTRUCTIVE, IDEMPOTENT Rename a workspace or change its emoji/logo. Partially updates a team workspace: only the fields you send change. Send null for emoji or logo to clear it; name cannot be cleared. → {id, name, emoji, logo, metadata} see: workspace-get (current values), workspace-list (find workspaceId).',
	},
	'workspaces.updateBranding': {
		riskLevel: 'destructive',
		description:
			"[operation: workspace-branding-update] MUTATING — DESTRUCTIVE, IDEMPOTENT, has external side effects Change the branding style of a workspace. Changes the styling of a team workspace (Branding & Language, General tab). Only the fields you send change; send at least one. - followOrganizationBranding: true turns the \"Follow brand styling set by the Organization admin\" toggle on: the workspace style is removed and the organization's style shows. Send no style field with it. - any style field (or followOrganizationBranding false) turns the toggle off. A workspace without its own style starts from the style it shows now; if that is the Chili Piper default, send every color and personalPagesMode. - colors are #RRGGBB, e.g. #FF5500; customCss \"\" removes the custom CSS. → {workspaceId, followOrganizationBranding, lockedByOrganization, workspaceStyle?, appliedStyle?} style: {primaryColor, personalPagesMode, calendarBackgroundColor, calendarHeaderTextColor, confirmationBackgroundColor, confirmationBarColor, confirmationTextColor, formBackgroundColor, customCss?} Note: workspaceStyle is the workspace's own style; it is absent when the workspace follows the organization's style or uses the Chili Piper default. appliedStyle is the style the booking pages show; it is absent when that is the Chili Piper default. Colors are #RRGGBB. ⚠ changes show on the workspace's booking pages immediately ⚠ if lockedByOrganization is true, the workspace style is stored but the pages still show the organization's style see: workspace-branding-get (current values), web-experience-company-logo-update (the logo), web-experience-appearance-update (the chat widget's own action color).",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof chilipiperEndpointsNested
>;
