// Generated with endpoints/operation-types.ts from incident.io's OpenAPI spec:
// one entry per operation in incidentio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { incidentioSchemaEntry } from './openapi-schema';
import { createIncidentIOOperation as op } from './operations';

export const incidentioEndpointsNested = {
	actions: {
		create: op('actions.create'),
		delete: op('actions.delete'),
		get: op('actions.get'),
		list: op('actions.list'),
		replace: op('actions.replace'),
	},
	alertAttachments: {
		create: op('alertAttachments.create'),
		delete: op('alertAttachments.delete'),
		list: op('alertAttachments.list'),
	},
	alertAttributes: {
		create: op('alertAttributes.create'),
		delete: op('alertAttributes.delete'),
		get: op('alertAttributes.get'),
		list: op('alertAttributes.list'),
		replace: op('alertAttributes.replace'),
	},
	alertEvents: {
		http: {
			create: op('alertEvents.http.create'),
		},
	},
	alertGroupingPreferences: {
		create: op('alertGroupingPreferences.create'),
		delete: op('alertGroupingPreferences.delete'),
		get: op('alertGroupingPreferences.get'),
		list: op('alertGroupingPreferences.list'),
		replace: op('alertGroupingPreferences.replace'),
	},
	alertNotes: {
		create: op('alertNotes.create'),
		delete: op('alertNotes.delete'),
		get: op('alertNotes.get'),
		list: op('alertNotes.list'),
		replace: op('alertNotes.replace'),
	},
	alertRoutes: {
		create: op('alertRoutes.create'),
		delete: op('alertRoutes.delete'),
		get: op('alertRoutes.get'),
		list: op('alertRoutes.list'),
		replace: op('alertRoutes.replace'),
	},
	alertRules: {
		create: op('alertRules.create'),
		delete: op('alertRules.delete'),
		get: op('alertRules.get'),
		list: op('alertRules.list'),
		replace: op('alertRules.replace'),
	},
	alertSources: {
		actions: {
			validate: op('alertSources.actions.validate'),
		},
		create: op('alertSources.create'),
		delete: op('alertSources.delete'),
		get: op('alertSources.get'),
		list: op('alertSources.list'),
		replace: op('alertSources.replace'),
	},
	alertTags: {
		list: op('alertTags.list'),
	},
	alerts: {
		actionsAddTags: {
			create: op('alerts.actionsAddTags.create'),
		},
		actionsRemoveTags: {
			create: op('alerts.actionsRemoveTags.create'),
		},
		actionsResolve: {
			create: op('alerts.actionsResolve.create'),
		},
		actionsSetTags: {
			create: op('alerts.actionsSetTags.create'),
		},
		get: op('alerts.get'),
		list: op('alerts.list'),
	},
	announcementRules: {
		create: op('announcementRules.create'),
		delete: op('announcementRules.delete'),
		get: op('announcementRules.get'),
		list: op('announcementRules.list'),
		replace: op('announcementRules.replace'),
	},
	announcementTemplates: {
		create: op('announcementTemplates.create'),
		delete: op('announcementTemplates.delete'),
		get: op('announcementTemplates.get'),
		list: op('announcementTemplates.list'),
		replace: op('announcementTemplates.replace'),
	},
	apiKeys: {
		actions: {
			rotate: op('apiKeys.actions.rotate'),
		},
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		get: op('apiKeys.get'),
		list: op('apiKeys.list'),
		replace: op('apiKeys.replace'),
	},
	apiReference: {
		get: op('apiReference.get'),
	},
	auth: {
		getIdentity: op('auth.getIdentity'),
	},
	callRoutes: {
		allowedCallers: {
			create: op('callRoutes.allowedCallers.create'),
			delete: op('callRoutes.allowedCallers.delete'),
			get: op('callRoutes.allowedCallers.get'),
			list: op('callRoutes.allowedCallers.list'),
			replace: op('callRoutes.allowedCallers.replace'),
		},
		get: op('callRoutes.get'),
		list: op('callRoutes.list'),
		options: {
			create: op('callRoutes.options.create'),
			delete: op('callRoutes.options.delete'),
			get: op('callRoutes.options.get'),
			list: op('callRoutes.options.list'),
			replace: op('callRoutes.options.replace'),
		},
		replace: op('callRoutes.replace'),
	},
	callSessions: {
		list: op('callSessions.list'),
	},
	callTranscriptEntries: {
		list: op('callTranscriptEntries.list'),
	},
	catalogEntries: {
		actionsBulkArchive: {
			create: op('catalogEntries.actionsBulkArchive.create'),
		},
		actionsBulkUpdate: {
			create: op('catalogEntries.actionsBulkUpdate.create'),
		},
		create: op('catalogEntries.create'),
		delete: op('catalogEntries.delete'),
		get: op('catalogEntries.get'),
		list: op('catalogEntries.list'),
		replace: op('catalogEntries.replace'),
	},
	catalogResources: {
		list: op('catalogResources.list'),
	},
	catalogTypes: {
		actionsUpdateSchema: {
			create: op('catalogTypes.actionsUpdateSchema.create'),
		},
		create: op('catalogTypes.create'),
		delete: op('catalogTypes.delete'),
		get: op('catalogTypes.get'),
		list: op('catalogTypes.list'),
		replace: op('catalogTypes.replace'),
	},
	customFieldOptions: {
		create: op('customFieldOptions.create'),
		delete: op('customFieldOptions.delete'),
		get: op('customFieldOptions.get'),
		list: op('customFieldOptions.list'),
		replace: op('customFieldOptions.replace'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		replace: op('customFields.replace'),
	},
	escalationPathTemplates: {
		create: op('escalationPathTemplates.create'),
		delete: op('escalationPathTemplates.delete'),
		get: op('escalationPathTemplates.get'),
		list: op('escalationPathTemplates.list'),
		replace: op('escalationPathTemplates.replace'),
	},
	escalationPaths: {
		create: op('escalationPaths.create'),
		delete: op('escalationPaths.delete'),
		get: op('escalationPaths.get'),
		list: op('escalationPaths.list'),
		replace: op('escalationPaths.replace'),
	},
	escalations: {
		actionsCancel: {
			create: op('escalations.actionsCancel.create'),
		},
		actionsCheckPermissions: {
			create: op('escalations.actionsCheckPermissions.create'),
		},
		actionsReassign: {
			create: op('escalations.actionsReassign.create'),
		},
		actionsRespond: {
			create: op('escalations.actionsRespond.create'),
		},
		create: op('escalations.create'),
		get: op('escalations.get'),
		list: op('escalations.list'),
	},
	followUps: {
		actionsConnectExternalIssue: {
			create: op('followUps.actionsConnectExternalIssue.create'),
		},
		actionsCreateFromLink: {
			create: op('followUps.actionsCreateFromLink.create'),
		},
		create: op('followUps.create'),
		delete: op('followUps.delete'),
		get: op('followUps.get'),
		list: op('followUps.list'),
		replace: op('followUps.replace'),
	},
	glossaryEntries: {
		actionsUpdateRanks: {
			replace: op('glossaryEntries.actionsUpdateRanks.replace'),
		},
		create: op('glossaryEntries.create'),
		delete: op('glossaryEntries.delete'),
		get: op('glossaryEntries.get'),
		list: op('glossaryEntries.list'),
		replace: op('glossaryEntries.replace'),
	},
	heartbeat: {
		ping: {
			create: op('heartbeat.ping.create'),
			get: op('heartbeat.ping.get'),
		},
	},
	incidentActivityLogEntries: {
		list: op('incidentActivityLogEntries.list'),
	},
	incidentAlerts: {
		actionsTransition: {
			create: op('incidentAlerts.actionsTransition.create'),
		},
		create: op('incidentAlerts.create'),
		list: op('incidentAlerts.list'),
	},
	incidentAttachments: {
		create: op('incidentAttachments.create'),
		delete: op('incidentAttachments.delete'),
		list: op('incidentAttachments.list'),
	},
	incidentForms: {
		create: op('incidentForms.create'),
		delete: op('incidentForms.delete'),
		get: op('incidentForms.get'),
		list: op('incidentForms.list'),
		replace: op('incidentForms.replace'),
	},
	incidentMemberships: {
		actions: {
			revoke: op('incidentMemberships.actions.revoke'),
		},
		create: op('incidentMemberships.create'),
	},
	incidentParticipantWorkloadHours: {
		list: op('incidentParticipantWorkloadHours.list'),
	},
	incidentParticipantWorkloads: {
		list: op('incidentParticipantWorkloads.list'),
	},
	incidentParticipants: {
		list: op('incidentParticipants.list'),
	},
	incidentRelationships: {
		list: op('incidentRelationships.list'),
	},
	incidentRoles: {
		create: op('incidentRoles.create'),
		delete: op('incidentRoles.delete'),
		get: op('incidentRoles.get'),
		list: op('incidentRoles.list'),
		replace: op('incidentRoles.replace'),
	},
	incidentStatuses: {
		create: op('incidentStatuses.create'),
		delete: op('incidentStatuses.delete'),
		get: op('incidentStatuses.get'),
		list: op('incidentStatuses.list'),
		replace: op('incidentStatuses.replace'),
	},
	incidentTeamMemberships: {
		actions: {
			revoke: op('incidentTeamMemberships.actions.revoke'),
		},
		create: op('incidentTeamMemberships.create'),
	},
	incidentTemplates: {
		actions: {
			validate: op('incidentTemplates.actions.validate'),
		},
		create: op('incidentTemplates.create'),
		delete: op('incidentTemplates.delete'),
		get: op('incidentTemplates.get'),
		list: op('incidentTemplates.list'),
		replace: op('incidentTemplates.replace'),
	},
	incidentTimelineItems: {
		create: op('incidentTimelineItems.create'),
		list: op('incidentTimelineItems.list'),
		update: op('incidentTimelineItems.update'),
	},
	incidentTimestamps: {
		get: op('incidentTimestamps.get'),
		list: op('incidentTimestamps.list'),
	},
	incidentTypes: {
		get: op('incidentTypes.get'),
		list: op('incidentTypes.list'),
	},
	incidentUpdates: {
		create: op('incidentUpdates.create'),
		list: op('incidentUpdates.list'),
	},
	incidents: {
		actionsConnectExternalIssue: {
			create: op('incidents.actionsConnectExternalIssue.create'),
		},
		actionsEdit: {
			create: op('incidents.actionsEdit.create'),
		},
		actionsImportPostmortemDocument: {
			create: op('incidents.actionsImportPostmortemDocument.create'),
		},
		create: op('incidents.create'),
		get: op('incidents.get'),
		list: op('incidents.list'),
	},
	ipAllowlists: {
		get: op('ipAllowlists.get'),
		replace: op('ipAllowlists.replace'),
	},
	ipRanges: {
		list: op('ipRanges.list'),
	},
	maintenanceWindows: {
		create: op('maintenanceWindows.create'),
		delete: op('maintenanceWindows.delete'),
		get: op('maintenanceWindows.get'),
		list: op('maintenanceWindows.list'),
		replace: op('maintenanceWindows.replace'),
	},
	managedResources: {
		create: op('managedResources.create'),
	},
	onCallNotificationPauses: {
		get: op('onCallNotificationPauses.get'),
		list: op('onCallNotificationPauses.list'),
	},
	payConfigs: {
		create: op('payConfigs.create'),
		delete: op('payConfigs.delete'),
		get: op('payConfigs.get'),
		list: op('payConfigs.list'),
		oneOffRules: {
			create: op('payConfigs.oneOffRules.create'),
			delete: op('payConfigs.oneOffRules.delete'),
			get: op('payConfigs.oneOffRules.get'),
			list: op('payConfigs.oneOffRules.list'),
			replace: op('payConfigs.oneOffRules.replace'),
		},
		replace: op('payConfigs.replace'),
		weeklyRules: {
			create: op('payConfigs.weeklyRules.create'),
			delete: op('payConfigs.weeklyRules.delete'),
			get: op('payConfigs.weeklyRules.get'),
			list: op('payConfigs.weeklyRules.list'),
			replace: op('payConfigs.weeklyRules.replace'),
		},
	},
	payReports: {
		actions: {
			publish: op('payReports.actions.publish'),
		},
		actionsUnpublish: {
			create: op('payReports.actionsUnpublish.create'),
		},
		create: op('payReports.create'),
		delete: op('payReports.delete'),
		download: {
			get: op('payReports.download.get'),
		},
		get: op('payReports.get'),
		list: op('payReports.list'),
	},
	policies: {
		create: op('policies.create'),
		delete: op('policies.delete'),
		get: op('policies.get'),
		list: op('policies.list'),
		replace: op('policies.replace'),
	},
	policyFindings: {
		actions: {
			restore: op('policyFindings.actions.restore'),
		},
		actionsDismiss: {
			create: op('policyFindings.actionsDismiss.create'),
		},
		get: op('policyFindings.get'),
		list: op('policyFindings.list'),
	},
	postmortemDocuments: {
		actionsAttach: {
			create: op('postmortemDocuments.actionsAttach.create'),
		},
		content: {
			get: op('postmortemDocuments.content.get'),
		},
		get: op('postmortemDocuments.get'),
		list: op('postmortemDocuments.list'),
		replace: op('postmortemDocuments.replace'),
	},
	scheduleEntries: {
		list: op('scheduleEntries.list'),
	},
	scheduleOverrides: {
		create: op('scheduleOverrides.create'),
		delete: op('scheduleOverrides.delete'),
		get: op('scheduleOverrides.get'),
		list: op('scheduleOverrides.list'),
		replace: op('scheduleOverrides.replace'),
	},
	scheduleSyncTargets: {
		create: op('scheduleSyncTargets.create'),
		delete: op('scheduleSyncTargets.delete'),
		get: op('scheduleSyncTargets.get'),
		list: op('scheduleSyncTargets.list'),
		replace: op('scheduleSyncTargets.replace'),
	},
	schedules: {
		actionsPreviewEntries: {
			create: op('schedules.actionsPreviewEntries.create'),
		},
		create: op('schedules.create'),
		delete: op('schedules.delete'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		replace: op('schedules.replace'),
		replicas: {
			create: op('schedules.replicas.create'),
			delete: op('schedules.replicas.delete'),
			get: op('schedules.replicas.get'),
			list: op('schedules.replicas.list'),
		},
		syncRules: {
			create: op('schedules.syncRules.create'),
			delete: op('schedules.syncRules.delete'),
			get: op('schedules.syncRules.get'),
			list: op('schedules.syncRules.list'),
			replace: op('schedules.syncRules.replace'),
		},
	},
	secrets: {
		actions: {
			rotate: op('secrets.actions.rotate'),
		},
		create: op('secrets.create'),
		delete: op('secrets.delete'),
		get: op('secrets.get'),
		list: op('secrets.list'),
		replace: op('secrets.replace'),
	},
	severities: {
		create: op('severities.create'),
		delete: op('severities.delete'),
		get: op('severities.get'),
		list: op('severities.list'),
		replace: op('severities.replace'),
	},
	statusPageComponents: {
		create: op('statusPageComponents.create'),
		delete: op('statusPageComponents.delete'),
		get: op('statusPageComponents.get'),
		list: op('statusPageComponents.list'),
		replace: op('statusPageComponents.replace'),
	},
	statusPageIncidentUpdates: {
		create: op('statusPageIncidentUpdates.create'),
	},
	statusPageIncidents: {
		create: op('statusPageIncidents.create'),
		get: op('statusPageIncidents.get'),
		list: op('statusPageIncidents.list'),
		replace: op('statusPageIncidents.replace'),
	},
	statusPageMaintenanceUpdates: {
		create: op('statusPageMaintenanceUpdates.create'),
	},
	statusPageMaintenances: {
		create: op('statusPageMaintenances.create'),
		delete: op('statusPageMaintenances.delete'),
		get: op('statusPageMaintenances.get'),
		list: op('statusPageMaintenances.list'),
		replace: op('statusPageMaintenances.replace'),
	},
	statusPageRetrospectiveIncidents: {
		create: op('statusPageRetrospectiveIncidents.create'),
	},
	statusPageStructures: {
		get: op('statusPageStructures.get'),
	},
	statusPages: {
		componentsAvailability: {
			get: op('statusPages.componentsAvailability.get'),
		},
		customers: {
			get: op('statusPages.customers.get'),
		},
		get: op('statusPages.get'),
		incidentsResponseIncidents: {
			get: op('statusPages.incidentsResponseIncidents.get'),
		},
		list: op('statusPages.list'),
	},
	teamGroupingPreferences: {
		create: op('teamGroupingPreferences.create'),
		delete: op('teamGroupingPreferences.delete'),
		get: op('teamGroupingPreferences.get'),
		list: op('teamGroupingPreferences.list'),
		replace: op('teamGroupingPreferences.replace'),
	},
	teams: {
		get: op('teams.get'),
		list: op('teams.list'),
	},
	telemetry: {
		dataSources: {
			replace: op('telemetry.dataSources.replace'),
		},
	},
	users: {
		actionsRevokeSessions: {
			create: op('users.actionsRevokeSessions.create'),
		},
		get: op('users.get'),
		list: op('users.list'),
		notificationMethods: {
			get: op('users.notificationMethods.get'),
		},
		notificationRules: {
			get: op('users.notificationRules.get'),
		},
		pagingProvider: {
			create: op('users.pagingProvider.create'),
			get: op('users.pagingProvider.get'),
		},
	},
	workflowRuns: {
		get: op('workflowRuns.get'),
		list: op('workflowRuns.list'),
	},
	workflows: {
		create: op('workflows.create'),
		delete: op('workflows.delete'),
		get: op('workflows.get'),
		list: op('workflows.list'),
		replace: op('workflows.replace'),
	},
} as const;

export const incidentioEndpointSchemas = {
	'actions.create': incidentioSchemaEntry('actions.create'),
	'actions.delete': incidentioSchemaEntry('actions.delete'),
	'actions.get': incidentioSchemaEntry('actions.get'),
	'actions.list': incidentioSchemaEntry('actions.list'),
	'actions.replace': incidentioSchemaEntry('actions.replace'),
	'alertAttachments.create': incidentioSchemaEntry('alertAttachments.create'),
	'alertAttachments.delete': incidentioSchemaEntry('alertAttachments.delete'),
	'alertAttachments.list': incidentioSchemaEntry('alertAttachments.list'),
	'alertAttributes.create': incidentioSchemaEntry('alertAttributes.create'),
	'alertAttributes.delete': incidentioSchemaEntry('alertAttributes.delete'),
	'alertAttributes.get': incidentioSchemaEntry('alertAttributes.get'),
	'alertAttributes.list': incidentioSchemaEntry('alertAttributes.list'),
	'alertAttributes.replace': incidentioSchemaEntry('alertAttributes.replace'),
	'alertEvents.http.create': incidentioSchemaEntry('alertEvents.http.create'),
	'alertGroupingPreferences.create': incidentioSchemaEntry(
		'alertGroupingPreferences.create',
	),
	'alertGroupingPreferences.delete': incidentioSchemaEntry(
		'alertGroupingPreferences.delete',
	),
	'alertGroupingPreferences.get': incidentioSchemaEntry(
		'alertGroupingPreferences.get',
	),
	'alertGroupingPreferences.list': incidentioSchemaEntry(
		'alertGroupingPreferences.list',
	),
	'alertGroupingPreferences.replace': incidentioSchemaEntry(
		'alertGroupingPreferences.replace',
	),
	'alertNotes.create': incidentioSchemaEntry('alertNotes.create'),
	'alertNotes.delete': incidentioSchemaEntry('alertNotes.delete'),
	'alertNotes.get': incidentioSchemaEntry('alertNotes.get'),
	'alertNotes.list': incidentioSchemaEntry('alertNotes.list'),
	'alertNotes.replace': incidentioSchemaEntry('alertNotes.replace'),
	'alertRoutes.create': incidentioSchemaEntry('alertRoutes.create'),
	'alertRoutes.delete': incidentioSchemaEntry('alertRoutes.delete'),
	'alertRoutes.get': incidentioSchemaEntry('alertRoutes.get'),
	'alertRoutes.list': incidentioSchemaEntry('alertRoutes.list'),
	'alertRoutes.replace': incidentioSchemaEntry('alertRoutes.replace'),
	'alertRules.create': incidentioSchemaEntry('alertRules.create'),
	'alertRules.delete': incidentioSchemaEntry('alertRules.delete'),
	'alertRules.get': incidentioSchemaEntry('alertRules.get'),
	'alertRules.list': incidentioSchemaEntry('alertRules.list'),
	'alertRules.replace': incidentioSchemaEntry('alertRules.replace'),
	'alertSources.actions.validate': incidentioSchemaEntry(
		'alertSources.actions.validate',
	),
	'alertSources.create': incidentioSchemaEntry('alertSources.create'),
	'alertSources.delete': incidentioSchemaEntry('alertSources.delete'),
	'alertSources.get': incidentioSchemaEntry('alertSources.get'),
	'alertSources.list': incidentioSchemaEntry('alertSources.list'),
	'alertSources.replace': incidentioSchemaEntry('alertSources.replace'),
	'alertTags.list': incidentioSchemaEntry('alertTags.list'),
	'alerts.actionsAddTags.create': incidentioSchemaEntry(
		'alerts.actionsAddTags.create',
	),
	'alerts.actionsRemoveTags.create': incidentioSchemaEntry(
		'alerts.actionsRemoveTags.create',
	),
	'alerts.actionsResolve.create': incidentioSchemaEntry(
		'alerts.actionsResolve.create',
	),
	'alerts.actionsSetTags.create': incidentioSchemaEntry(
		'alerts.actionsSetTags.create',
	),
	'alerts.get': incidentioSchemaEntry('alerts.get'),
	'alerts.list': incidentioSchemaEntry('alerts.list'),
	'announcementRules.create': incidentioSchemaEntry('announcementRules.create'),
	'announcementRules.delete': incidentioSchemaEntry('announcementRules.delete'),
	'announcementRules.get': incidentioSchemaEntry('announcementRules.get'),
	'announcementRules.list': incidentioSchemaEntry('announcementRules.list'),
	'announcementRules.replace': incidentioSchemaEntry(
		'announcementRules.replace',
	),
	'announcementTemplates.create': incidentioSchemaEntry(
		'announcementTemplates.create',
	),
	'announcementTemplates.delete': incidentioSchemaEntry(
		'announcementTemplates.delete',
	),
	'announcementTemplates.get': incidentioSchemaEntry(
		'announcementTemplates.get',
	),
	'announcementTemplates.list': incidentioSchemaEntry(
		'announcementTemplates.list',
	),
	'announcementTemplates.replace': incidentioSchemaEntry(
		'announcementTemplates.replace',
	),
	'apiKeys.actions.rotate': incidentioSchemaEntry('apiKeys.actions.rotate'),
	'apiKeys.create': incidentioSchemaEntry('apiKeys.create'),
	'apiKeys.delete': incidentioSchemaEntry('apiKeys.delete'),
	'apiKeys.get': incidentioSchemaEntry('apiKeys.get'),
	'apiKeys.list': incidentioSchemaEntry('apiKeys.list'),
	'apiKeys.replace': incidentioSchemaEntry('apiKeys.replace'),
	'apiReference.get': incidentioSchemaEntry('apiReference.get'),
	'auth.getIdentity': incidentioSchemaEntry('auth.getIdentity'),
	'callRoutes.allowedCallers.create': incidentioSchemaEntry(
		'callRoutes.allowedCallers.create',
	),
	'callRoutes.allowedCallers.delete': incidentioSchemaEntry(
		'callRoutes.allowedCallers.delete',
	),
	'callRoutes.allowedCallers.get': incidentioSchemaEntry(
		'callRoutes.allowedCallers.get',
	),
	'callRoutes.allowedCallers.list': incidentioSchemaEntry(
		'callRoutes.allowedCallers.list',
	),
	'callRoutes.allowedCallers.replace': incidentioSchemaEntry(
		'callRoutes.allowedCallers.replace',
	),
	'callRoutes.get': incidentioSchemaEntry('callRoutes.get'),
	'callRoutes.list': incidentioSchemaEntry('callRoutes.list'),
	'callRoutes.options.create': incidentioSchemaEntry(
		'callRoutes.options.create',
	),
	'callRoutes.options.delete': incidentioSchemaEntry(
		'callRoutes.options.delete',
	),
	'callRoutes.options.get': incidentioSchemaEntry('callRoutes.options.get'),
	'callRoutes.options.list': incidentioSchemaEntry('callRoutes.options.list'),
	'callRoutes.options.replace': incidentioSchemaEntry(
		'callRoutes.options.replace',
	),
	'callRoutes.replace': incidentioSchemaEntry('callRoutes.replace'),
	'callSessions.list': incidentioSchemaEntry('callSessions.list'),
	'callTranscriptEntries.list': incidentioSchemaEntry(
		'callTranscriptEntries.list',
	),
	'catalogEntries.actionsBulkArchive.create': incidentioSchemaEntry(
		'catalogEntries.actionsBulkArchive.create',
	),
	'catalogEntries.actionsBulkUpdate.create': incidentioSchemaEntry(
		'catalogEntries.actionsBulkUpdate.create',
	),
	'catalogEntries.create': incidentioSchemaEntry('catalogEntries.create'),
	'catalogEntries.delete': incidentioSchemaEntry('catalogEntries.delete'),
	'catalogEntries.get': incidentioSchemaEntry('catalogEntries.get'),
	'catalogEntries.list': incidentioSchemaEntry('catalogEntries.list'),
	'catalogEntries.replace': incidentioSchemaEntry('catalogEntries.replace'),
	'catalogResources.list': incidentioSchemaEntry('catalogResources.list'),
	'catalogTypes.actionsUpdateSchema.create': incidentioSchemaEntry(
		'catalogTypes.actionsUpdateSchema.create',
	),
	'catalogTypes.create': incidentioSchemaEntry('catalogTypes.create'),
	'catalogTypes.delete': incidentioSchemaEntry('catalogTypes.delete'),
	'catalogTypes.get': incidentioSchemaEntry('catalogTypes.get'),
	'catalogTypes.list': incidentioSchemaEntry('catalogTypes.list'),
	'catalogTypes.replace': incidentioSchemaEntry('catalogTypes.replace'),
	'customFieldOptions.create': incidentioSchemaEntry(
		'customFieldOptions.create',
	),
	'customFieldOptions.delete': incidentioSchemaEntry(
		'customFieldOptions.delete',
	),
	'customFieldOptions.get': incidentioSchemaEntry('customFieldOptions.get'),
	'customFieldOptions.list': incidentioSchemaEntry('customFieldOptions.list'),
	'customFieldOptions.replace': incidentioSchemaEntry(
		'customFieldOptions.replace',
	),
	'customFields.create': incidentioSchemaEntry('customFields.create'),
	'customFields.delete': incidentioSchemaEntry('customFields.delete'),
	'customFields.get': incidentioSchemaEntry('customFields.get'),
	'customFields.list': incidentioSchemaEntry('customFields.list'),
	'customFields.replace': incidentioSchemaEntry('customFields.replace'),
	'escalationPathTemplates.create': incidentioSchemaEntry(
		'escalationPathTemplates.create',
	),
	'escalationPathTemplates.delete': incidentioSchemaEntry(
		'escalationPathTemplates.delete',
	),
	'escalationPathTemplates.get': incidentioSchemaEntry(
		'escalationPathTemplates.get',
	),
	'escalationPathTemplates.list': incidentioSchemaEntry(
		'escalationPathTemplates.list',
	),
	'escalationPathTemplates.replace': incidentioSchemaEntry(
		'escalationPathTemplates.replace',
	),
	'escalationPaths.create': incidentioSchemaEntry('escalationPaths.create'),
	'escalationPaths.delete': incidentioSchemaEntry('escalationPaths.delete'),
	'escalationPaths.get': incidentioSchemaEntry('escalationPaths.get'),
	'escalationPaths.list': incidentioSchemaEntry('escalationPaths.list'),
	'escalationPaths.replace': incidentioSchemaEntry('escalationPaths.replace'),
	'escalations.actionsCancel.create': incidentioSchemaEntry(
		'escalations.actionsCancel.create',
	),
	'escalations.actionsCheckPermissions.create': incidentioSchemaEntry(
		'escalations.actionsCheckPermissions.create',
	),
	'escalations.actionsReassign.create': incidentioSchemaEntry(
		'escalations.actionsReassign.create',
	),
	'escalations.actionsRespond.create': incidentioSchemaEntry(
		'escalations.actionsRespond.create',
	),
	'escalations.create': incidentioSchemaEntry('escalations.create'),
	'escalations.get': incidentioSchemaEntry('escalations.get'),
	'escalations.list': incidentioSchemaEntry('escalations.list'),
	'followUps.actionsConnectExternalIssue.create': incidentioSchemaEntry(
		'followUps.actionsConnectExternalIssue.create',
	),
	'followUps.actionsCreateFromLink.create': incidentioSchemaEntry(
		'followUps.actionsCreateFromLink.create',
	),
	'followUps.create': incidentioSchemaEntry('followUps.create'),
	'followUps.delete': incidentioSchemaEntry('followUps.delete'),
	'followUps.get': incidentioSchemaEntry('followUps.get'),
	'followUps.list': incidentioSchemaEntry('followUps.list'),
	'followUps.replace': incidentioSchemaEntry('followUps.replace'),
	'glossaryEntries.actionsUpdateRanks.replace': incidentioSchemaEntry(
		'glossaryEntries.actionsUpdateRanks.replace',
	),
	'glossaryEntries.create': incidentioSchemaEntry('glossaryEntries.create'),
	'glossaryEntries.delete': incidentioSchemaEntry('glossaryEntries.delete'),
	'glossaryEntries.get': incidentioSchemaEntry('glossaryEntries.get'),
	'glossaryEntries.list': incidentioSchemaEntry('glossaryEntries.list'),
	'glossaryEntries.replace': incidentioSchemaEntry('glossaryEntries.replace'),
	'heartbeat.ping.create': incidentioSchemaEntry('heartbeat.ping.create'),
	'heartbeat.ping.get': incidentioSchemaEntry('heartbeat.ping.get'),
	'incidentActivityLogEntries.list': incidentioSchemaEntry(
		'incidentActivityLogEntries.list',
	),
	'incidentAlerts.actionsTransition.create': incidentioSchemaEntry(
		'incidentAlerts.actionsTransition.create',
	),
	'incidentAlerts.create': incidentioSchemaEntry('incidentAlerts.create'),
	'incidentAlerts.list': incidentioSchemaEntry('incidentAlerts.list'),
	'incidentAttachments.create': incidentioSchemaEntry(
		'incidentAttachments.create',
	),
	'incidentAttachments.delete': incidentioSchemaEntry(
		'incidentAttachments.delete',
	),
	'incidentAttachments.list': incidentioSchemaEntry('incidentAttachments.list'),
	'incidentForms.create': incidentioSchemaEntry('incidentForms.create'),
	'incidentForms.delete': incidentioSchemaEntry('incidentForms.delete'),
	'incidentForms.get': incidentioSchemaEntry('incidentForms.get'),
	'incidentForms.list': incidentioSchemaEntry('incidentForms.list'),
	'incidentForms.replace': incidentioSchemaEntry('incidentForms.replace'),
	'incidentMemberships.actions.revoke': incidentioSchemaEntry(
		'incidentMemberships.actions.revoke',
	),
	'incidentMemberships.create': incidentioSchemaEntry(
		'incidentMemberships.create',
	),
	'incidentParticipantWorkloadHours.list': incidentioSchemaEntry(
		'incidentParticipantWorkloadHours.list',
	),
	'incidentParticipantWorkloads.list': incidentioSchemaEntry(
		'incidentParticipantWorkloads.list',
	),
	'incidentParticipants.list': incidentioSchemaEntry(
		'incidentParticipants.list',
	),
	'incidentRelationships.list': incidentioSchemaEntry(
		'incidentRelationships.list',
	),
	'incidentRoles.create': incidentioSchemaEntry('incidentRoles.create'),
	'incidentRoles.delete': incidentioSchemaEntry('incidentRoles.delete'),
	'incidentRoles.get': incidentioSchemaEntry('incidentRoles.get'),
	'incidentRoles.list': incidentioSchemaEntry('incidentRoles.list'),
	'incidentRoles.replace': incidentioSchemaEntry('incidentRoles.replace'),
	'incidentStatuses.create': incidentioSchemaEntry('incidentStatuses.create'),
	'incidentStatuses.delete': incidentioSchemaEntry('incidentStatuses.delete'),
	'incidentStatuses.get': incidentioSchemaEntry('incidentStatuses.get'),
	'incidentStatuses.list': incidentioSchemaEntry('incidentStatuses.list'),
	'incidentStatuses.replace': incidentioSchemaEntry('incidentStatuses.replace'),
	'incidentTeamMemberships.actions.revoke': incidentioSchemaEntry(
		'incidentTeamMemberships.actions.revoke',
	),
	'incidentTeamMemberships.create': incidentioSchemaEntry(
		'incidentTeamMemberships.create',
	),
	'incidentTemplates.actions.validate': incidentioSchemaEntry(
		'incidentTemplates.actions.validate',
	),
	'incidentTemplates.create': incidentioSchemaEntry('incidentTemplates.create'),
	'incidentTemplates.delete': incidentioSchemaEntry('incidentTemplates.delete'),
	'incidentTemplates.get': incidentioSchemaEntry('incidentTemplates.get'),
	'incidentTemplates.list': incidentioSchemaEntry('incidentTemplates.list'),
	'incidentTemplates.replace': incidentioSchemaEntry(
		'incidentTemplates.replace',
	),
	'incidentTimelineItems.create': incidentioSchemaEntry(
		'incidentTimelineItems.create',
	),
	'incidentTimelineItems.list': incidentioSchemaEntry(
		'incidentTimelineItems.list',
	),
	'incidentTimelineItems.update': incidentioSchemaEntry(
		'incidentTimelineItems.update',
	),
	'incidentTimestamps.get': incidentioSchemaEntry('incidentTimestamps.get'),
	'incidentTimestamps.list': incidentioSchemaEntry('incidentTimestamps.list'),
	'incidentTypes.get': incidentioSchemaEntry('incidentTypes.get'),
	'incidentTypes.list': incidentioSchemaEntry('incidentTypes.list'),
	'incidentUpdates.create': incidentioSchemaEntry('incidentUpdates.create'),
	'incidentUpdates.list': incidentioSchemaEntry('incidentUpdates.list'),
	'incidents.actionsConnectExternalIssue.create': incidentioSchemaEntry(
		'incidents.actionsConnectExternalIssue.create',
	),
	'incidents.actionsEdit.create': incidentioSchemaEntry(
		'incidents.actionsEdit.create',
	),
	'incidents.actionsImportPostmortemDocument.create': incidentioSchemaEntry(
		'incidents.actionsImportPostmortemDocument.create',
	),
	'incidents.create': incidentioSchemaEntry('incidents.create'),
	'incidents.get': incidentioSchemaEntry('incidents.get'),
	'incidents.list': incidentioSchemaEntry('incidents.list'),
	'ipAllowlists.get': incidentioSchemaEntry('ipAllowlists.get'),
	'ipAllowlists.replace': incidentioSchemaEntry('ipAllowlists.replace'),
	'ipRanges.list': incidentioSchemaEntry('ipRanges.list'),
	'maintenanceWindows.create': incidentioSchemaEntry(
		'maintenanceWindows.create',
	),
	'maintenanceWindows.delete': incidentioSchemaEntry(
		'maintenanceWindows.delete',
	),
	'maintenanceWindows.get': incidentioSchemaEntry('maintenanceWindows.get'),
	'maintenanceWindows.list': incidentioSchemaEntry('maintenanceWindows.list'),
	'maintenanceWindows.replace': incidentioSchemaEntry(
		'maintenanceWindows.replace',
	),
	'managedResources.create': incidentioSchemaEntry('managedResources.create'),
	'onCallNotificationPauses.get': incidentioSchemaEntry(
		'onCallNotificationPauses.get',
	),
	'onCallNotificationPauses.list': incidentioSchemaEntry(
		'onCallNotificationPauses.list',
	),
	'payConfigs.create': incidentioSchemaEntry('payConfigs.create'),
	'payConfigs.delete': incidentioSchemaEntry('payConfigs.delete'),
	'payConfigs.get': incidentioSchemaEntry('payConfigs.get'),
	'payConfigs.list': incidentioSchemaEntry('payConfigs.list'),
	'payConfigs.oneOffRules.create': incidentioSchemaEntry(
		'payConfigs.oneOffRules.create',
	),
	'payConfigs.oneOffRules.delete': incidentioSchemaEntry(
		'payConfigs.oneOffRules.delete',
	),
	'payConfigs.oneOffRules.get': incidentioSchemaEntry(
		'payConfigs.oneOffRules.get',
	),
	'payConfigs.oneOffRules.list': incidentioSchemaEntry(
		'payConfigs.oneOffRules.list',
	),
	'payConfigs.oneOffRules.replace': incidentioSchemaEntry(
		'payConfigs.oneOffRules.replace',
	),
	'payConfigs.replace': incidentioSchemaEntry('payConfigs.replace'),
	'payConfigs.weeklyRules.create': incidentioSchemaEntry(
		'payConfigs.weeklyRules.create',
	),
	'payConfigs.weeklyRules.delete': incidentioSchemaEntry(
		'payConfigs.weeklyRules.delete',
	),
	'payConfigs.weeklyRules.get': incidentioSchemaEntry(
		'payConfigs.weeklyRules.get',
	),
	'payConfigs.weeklyRules.list': incidentioSchemaEntry(
		'payConfigs.weeklyRules.list',
	),
	'payConfigs.weeklyRules.replace': incidentioSchemaEntry(
		'payConfigs.weeklyRules.replace',
	),
	'payReports.actions.publish': incidentioSchemaEntry(
		'payReports.actions.publish',
	),
	'payReports.actionsUnpublish.create': incidentioSchemaEntry(
		'payReports.actionsUnpublish.create',
	),
	'payReports.create': incidentioSchemaEntry('payReports.create'),
	'payReports.delete': incidentioSchemaEntry('payReports.delete'),
	'payReports.download.get': incidentioSchemaEntry('payReports.download.get'),
	'payReports.get': incidentioSchemaEntry('payReports.get'),
	'payReports.list': incidentioSchemaEntry('payReports.list'),
	'policies.create': incidentioSchemaEntry('policies.create'),
	'policies.delete': incidentioSchemaEntry('policies.delete'),
	'policies.get': incidentioSchemaEntry('policies.get'),
	'policies.list': incidentioSchemaEntry('policies.list'),
	'policies.replace': incidentioSchemaEntry('policies.replace'),
	'policyFindings.actions.restore': incidentioSchemaEntry(
		'policyFindings.actions.restore',
	),
	'policyFindings.actionsDismiss.create': incidentioSchemaEntry(
		'policyFindings.actionsDismiss.create',
	),
	'policyFindings.get': incidentioSchemaEntry('policyFindings.get'),
	'policyFindings.list': incidentioSchemaEntry('policyFindings.list'),
	'postmortemDocuments.actionsAttach.create': incidentioSchemaEntry(
		'postmortemDocuments.actionsAttach.create',
	),
	'postmortemDocuments.content.get': incidentioSchemaEntry(
		'postmortemDocuments.content.get',
	),
	'postmortemDocuments.get': incidentioSchemaEntry('postmortemDocuments.get'),
	'postmortemDocuments.list': incidentioSchemaEntry('postmortemDocuments.list'),
	'postmortemDocuments.replace': incidentioSchemaEntry(
		'postmortemDocuments.replace',
	),
	'scheduleEntries.list': incidentioSchemaEntry('scheduleEntries.list'),
	'scheduleOverrides.create': incidentioSchemaEntry('scheduleOverrides.create'),
	'scheduleOverrides.delete': incidentioSchemaEntry('scheduleOverrides.delete'),
	'scheduleOverrides.get': incidentioSchemaEntry('scheduleOverrides.get'),
	'scheduleOverrides.list': incidentioSchemaEntry('scheduleOverrides.list'),
	'scheduleOverrides.replace': incidentioSchemaEntry(
		'scheduleOverrides.replace',
	),
	'scheduleSyncTargets.create': incidentioSchemaEntry(
		'scheduleSyncTargets.create',
	),
	'scheduleSyncTargets.delete': incidentioSchemaEntry(
		'scheduleSyncTargets.delete',
	),
	'scheduleSyncTargets.get': incidentioSchemaEntry('scheduleSyncTargets.get'),
	'scheduleSyncTargets.list': incidentioSchemaEntry('scheduleSyncTargets.list'),
	'scheduleSyncTargets.replace': incidentioSchemaEntry(
		'scheduleSyncTargets.replace',
	),
	'schedules.actionsPreviewEntries.create': incidentioSchemaEntry(
		'schedules.actionsPreviewEntries.create',
	),
	'schedules.create': incidentioSchemaEntry('schedules.create'),
	'schedules.delete': incidentioSchemaEntry('schedules.delete'),
	'schedules.get': incidentioSchemaEntry('schedules.get'),
	'schedules.list': incidentioSchemaEntry('schedules.list'),
	'schedules.replace': incidentioSchemaEntry('schedules.replace'),
	'schedules.replicas.create': incidentioSchemaEntry(
		'schedules.replicas.create',
	),
	'schedules.replicas.delete': incidentioSchemaEntry(
		'schedules.replicas.delete',
	),
	'schedules.replicas.get': incidentioSchemaEntry('schedules.replicas.get'),
	'schedules.replicas.list': incidentioSchemaEntry('schedules.replicas.list'),
	'schedules.syncRules.create': incidentioSchemaEntry(
		'schedules.syncRules.create',
	),
	'schedules.syncRules.delete': incidentioSchemaEntry(
		'schedules.syncRules.delete',
	),
	'schedules.syncRules.get': incidentioSchemaEntry('schedules.syncRules.get'),
	'schedules.syncRules.list': incidentioSchemaEntry('schedules.syncRules.list'),
	'schedules.syncRules.replace': incidentioSchemaEntry(
		'schedules.syncRules.replace',
	),
	'secrets.actions.rotate': incidentioSchemaEntry('secrets.actions.rotate'),
	'secrets.create': incidentioSchemaEntry('secrets.create'),
	'secrets.delete': incidentioSchemaEntry('secrets.delete'),
	'secrets.get': incidentioSchemaEntry('secrets.get'),
	'secrets.list': incidentioSchemaEntry('secrets.list'),
	'secrets.replace': incidentioSchemaEntry('secrets.replace'),
	'severities.create': incidentioSchemaEntry('severities.create'),
	'severities.delete': incidentioSchemaEntry('severities.delete'),
	'severities.get': incidentioSchemaEntry('severities.get'),
	'severities.list': incidentioSchemaEntry('severities.list'),
	'severities.replace': incidentioSchemaEntry('severities.replace'),
	'statusPageComponents.create': incidentioSchemaEntry(
		'statusPageComponents.create',
	),
	'statusPageComponents.delete': incidentioSchemaEntry(
		'statusPageComponents.delete',
	),
	'statusPageComponents.get': incidentioSchemaEntry('statusPageComponents.get'),
	'statusPageComponents.list': incidentioSchemaEntry(
		'statusPageComponents.list',
	),
	'statusPageComponents.replace': incidentioSchemaEntry(
		'statusPageComponents.replace',
	),
	'statusPageIncidentUpdates.create': incidentioSchemaEntry(
		'statusPageIncidentUpdates.create',
	),
	'statusPageIncidents.create': incidentioSchemaEntry(
		'statusPageIncidents.create',
	),
	'statusPageIncidents.get': incidentioSchemaEntry('statusPageIncidents.get'),
	'statusPageIncidents.list': incidentioSchemaEntry('statusPageIncidents.list'),
	'statusPageIncidents.replace': incidentioSchemaEntry(
		'statusPageIncidents.replace',
	),
	'statusPageMaintenanceUpdates.create': incidentioSchemaEntry(
		'statusPageMaintenanceUpdates.create',
	),
	'statusPageMaintenances.create': incidentioSchemaEntry(
		'statusPageMaintenances.create',
	),
	'statusPageMaintenances.delete': incidentioSchemaEntry(
		'statusPageMaintenances.delete',
	),
	'statusPageMaintenances.get': incidentioSchemaEntry(
		'statusPageMaintenances.get',
	),
	'statusPageMaintenances.list': incidentioSchemaEntry(
		'statusPageMaintenances.list',
	),
	'statusPageMaintenances.replace': incidentioSchemaEntry(
		'statusPageMaintenances.replace',
	),
	'statusPageRetrospectiveIncidents.create': incidentioSchemaEntry(
		'statusPageRetrospectiveIncidents.create',
	),
	'statusPageStructures.get': incidentioSchemaEntry('statusPageStructures.get'),
	'statusPages.componentsAvailability.get': incidentioSchemaEntry(
		'statusPages.componentsAvailability.get',
	),
	'statusPages.customers.get': incidentioSchemaEntry(
		'statusPages.customers.get',
	),
	'statusPages.get': incidentioSchemaEntry('statusPages.get'),
	'statusPages.incidentsResponseIncidents.get': incidentioSchemaEntry(
		'statusPages.incidentsResponseIncidents.get',
	),
	'statusPages.list': incidentioSchemaEntry('statusPages.list'),
	'teamGroupingPreferences.create': incidentioSchemaEntry(
		'teamGroupingPreferences.create',
	),
	'teamGroupingPreferences.delete': incidentioSchemaEntry(
		'teamGroupingPreferences.delete',
	),
	'teamGroupingPreferences.get': incidentioSchemaEntry(
		'teamGroupingPreferences.get',
	),
	'teamGroupingPreferences.list': incidentioSchemaEntry(
		'teamGroupingPreferences.list',
	),
	'teamGroupingPreferences.replace': incidentioSchemaEntry(
		'teamGroupingPreferences.replace',
	),
	'teams.get': incidentioSchemaEntry('teams.get'),
	'teams.list': incidentioSchemaEntry('teams.list'),
	'telemetry.dataSources.replace': incidentioSchemaEntry(
		'telemetry.dataSources.replace',
	),
	'users.actionsRevokeSessions.create': incidentioSchemaEntry(
		'users.actionsRevokeSessions.create',
	),
	'users.get': incidentioSchemaEntry('users.get'),
	'users.list': incidentioSchemaEntry('users.list'),
	'users.notificationMethods.get': incidentioSchemaEntry(
		'users.notificationMethods.get',
	),
	'users.notificationRules.get': incidentioSchemaEntry(
		'users.notificationRules.get',
	),
	'users.pagingProvider.create': incidentioSchemaEntry(
		'users.pagingProvider.create',
	),
	'users.pagingProvider.get': incidentioSchemaEntry('users.pagingProvider.get'),
	'workflowRuns.get': incidentioSchemaEntry('workflowRuns.get'),
	'workflowRuns.list': incidentioSchemaEntry('workflowRuns.list'),
	'workflows.create': incidentioSchemaEntry('workflows.create'),
	'workflows.delete': incidentioSchemaEntry('workflows.delete'),
	'workflows.get': incidentioSchemaEntry('workflows.get'),
	'workflows.list': incidentioSchemaEntry('workflows.list'),
	'workflows.replace': incidentioSchemaEntry('workflows.replace'),
} satisfies RequiredPluginEndpointSchemas<typeof incidentioEndpointsNested>;

export const incidentioEndpointMeta = {
	'actions.create': {
		riskLevel: 'write',
		description: 'Create Actions V3 (POST /v3/actions).',
	},
	'actions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Actions V3 (DELETE /v3/actions/{id}).',
	},
	'actions.get': {
		riskLevel: 'read',
		description: 'Show Actions V3 (GET /v3/actions/{id}).',
	},
	'actions.list': {
		riskLevel: 'read',
		description: 'List Actions V3 (GET /v3/actions).',
	},
	'actions.replace': {
		riskLevel: 'write',
		description: 'Update Actions V3 (PUT /v3/actions/{id}).',
	},
	'alertAttachments.create': {
		riskLevel: 'write',
		description: 'Create Alert Attachments V2.',
	},
	'alertAttachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alert Attachments V2.',
	},
	'alertAttachments.list': {
		riskLevel: 'read',
		description: 'List Alert Attachments V2.',
	},
	'alertAttributes.create': {
		riskLevel: 'write',
		description: 'Create Alert Attributes V2.',
	},
	'alertAttributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Alert Attributes V2.',
	},
	'alertAttributes.get': {
		riskLevel: 'read',
		description: 'Show Alert Attributes V2.',
	},
	'alertAttributes.list': {
		riskLevel: 'read',
		description: 'List Alert Attributes V2.',
	},
	'alertAttributes.replace': {
		riskLevel: 'write',
		description: 'Update Alert Attributes V2.',
	},
	'alertEvents.http.create': {
		riskLevel: 'write',
		description: 'CreateHTTP Alert Events V2.',
	},
	'alertGroupingPreferences.create': {
		riskLevel: 'write',
		description: 'Create Alert Grouping Preferences V3.',
	},
	'alertGroupingPreferences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alert Grouping Preferences V3.',
	},
	'alertGroupingPreferences.get': {
		riskLevel: 'read',
		description: 'Show Alert Grouping Preferences V3.',
	},
	'alertGroupingPreferences.list': {
		riskLevel: 'read',
		description: 'List Alert Grouping Preferences V3.',
	},
	'alertGroupingPreferences.replace': {
		riskLevel: 'write',
		description: 'Update Alert Grouping Preferences V3.',
	},
	'alertNotes.create': {
		riskLevel: 'write',
		description: 'Create Alert Notes V1.',
	},
	'alertNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alert Notes V1.',
	},
	'alertNotes.get': {
		riskLevel: 'read',
		description: 'Show Alert Notes V1 (GET /v1/alert_notes/{id}).',
	},
	'alertNotes.list': {
		riskLevel: 'read',
		description: 'List Alert Notes V1 (GET /v1/alert_notes).',
	},
	'alertNotes.replace': {
		riskLevel: 'write',
		description: 'Update Alert Notes V1.',
	},
	'alertRoutes.create': {
		riskLevel: 'write',
		description: 'Create Alert Routes V3.',
	},
	'alertRoutes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alert Routes V3.',
	},
	'alertRoutes.get': {
		riskLevel: 'read',
		description: 'Show Alert Routes V3.',
	},
	'alertRoutes.list': {
		riskLevel: 'read',
		description: 'List Alert Routes V3.',
	},
	'alertRoutes.replace': {
		riskLevel: 'write',
		description: 'Update Alert Routes V3.',
	},
	'alertRules.create': {
		riskLevel: 'write',
		description: 'Create Alert Rules V3.',
	},
	'alertRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alert Rules V3.',
	},
	'alertRules.get': {
		riskLevel: 'read',
		description: 'Show Alert Rules V3 (GET /v3/alert_rules/{id}).',
	},
	'alertRules.list': {
		riskLevel: 'read',
		description: 'List Alert Rules V3 (GET /v3/alert_rules).',
	},
	'alertRules.replace': {
		riskLevel: 'write',
		description: 'Update Alert Rules V3.',
	},
	'alertSources.actions.validate': {
		riskLevel: 'write',
		description: 'Validate Alert Sources V2.',
	},
	'alertSources.create': {
		riskLevel: 'destructive',
		description: 'Create Alert Sources V2.',
	},
	'alertSources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alert Sources V2.',
	},
	'alertSources.get': {
		riskLevel: 'read',
		description: 'Show Alert Sources V2.',
	},
	'alertSources.list': {
		riskLevel: 'read',
		description: 'List Alert Sources V2.',
	},
	'alertSources.replace': {
		riskLevel: 'destructive',
		description: 'Update Alert Sources V2.',
	},
	'alertTags.list': {
		riskLevel: 'read',
		description: 'ListAlertTags Alerts V2.',
	},
	'alerts.actionsAddTags.create': {
		riskLevel: 'write',
		description: 'AddTags Alerts V2 (POST /v2/alerts/{id}/actions/add_tags).',
	},
	'alerts.actionsRemoveTags.create': {
		riskLevel: 'write',
		description: 'RemoveTags Alerts V2.',
	},
	'alerts.actionsResolve.create': {
		riskLevel: 'write',
		description: 'Resolve Alerts V2 (POST /v2/alerts/{id}/actions/resolve).',
	},
	'alerts.actionsSetTags.create': {
		riskLevel: 'write',
		description: 'SetTags Alerts V2 (POST /v2/alerts/{id}/actions/set_tags).',
	},
	'alerts.get': {
		riskLevel: 'read',
		description: 'Show Alerts V2 (GET /v2/alerts/{id}).',
	},
	'alerts.list': {
		riskLevel: 'read',
		description: 'List Alerts V2 (GET /v2/alerts).',
	},
	'announcementRules.create': {
		riskLevel: 'write',
		description: 'Create Announcement Rules V2.',
	},
	'announcementRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Announcement Rules V2.',
	},
	'announcementRules.get': {
		riskLevel: 'read',
		description: 'Show Announcement Rules V2.',
	},
	'announcementRules.list': {
		riskLevel: 'read',
		description: 'List Announcement Rules V2.',
	},
	'announcementRules.replace': {
		riskLevel: 'write',
		description: 'Update Announcement Rules V2.',
	},
	'announcementTemplates.create': {
		riskLevel: 'write',
		description: 'Create Announcement Templates V2.',
	},
	'announcementTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Announcement Templates V2.',
	},
	'announcementTemplates.get': {
		riskLevel: 'read',
		description: 'Show Announcement Templates V2.',
	},
	'announcementTemplates.list': {
		riskLevel: 'read',
		description: 'List Announcement Templates V2.',
	},
	'announcementTemplates.replace': {
		riskLevel: 'write',
		description: 'Update Announcement Templates V2.',
	},
	'apiKeys.actions.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate API Keys V1 (POST /v1/api_keys/{id}/actions/rotate).',
	},
	'apiKeys.create': {
		riskLevel: 'write',
		description: 'Create API Keys V1 (POST /v1/api_keys).',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete API Keys V1 (DELETE /v1/api_keys/{id}).',
	},
	'apiKeys.get': {
		riskLevel: 'read',
		description: 'Show API Keys V1 (GET /v1/api_keys/{id}).',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description: 'List API Keys V1 (GET /v1/api_keys).',
	},
	'apiKeys.replace': {
		riskLevel: 'write',
		description: 'Update API Keys V1 (PUT /v1/api_keys/{id}).',
	},
	'apiReference.get': {
		riskLevel: 'read',
		description: 'OpenAPIV3 Utilities V1.',
	},
	'auth.getIdentity': {
		riskLevel: 'read',
		description: 'Identity Utilities V1.',
	},
	'callRoutes.allowedCallers.create': {
		riskLevel: 'write',
		description: 'CreateAllowedCaller Call Routes V3.',
	},
	'callRoutes.allowedCallers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyAllowedCaller Call Routes V3.',
	},
	'callRoutes.allowedCallers.get': {
		riskLevel: 'read',
		description: 'ShowAllowedCaller Call Routes V3.',
	},
	'callRoutes.allowedCallers.list': {
		riskLevel: 'read',
		description: 'ListAllowedCallers Call Routes V3.',
	},
	'callRoutes.allowedCallers.replace': {
		riskLevel: 'write',
		description: 'UpdateAllowedCaller Call Routes V3.',
	},
	'callRoutes.get': {
		riskLevel: 'read',
		description: 'Show Call Routes V3 (GET /v3/call_routes/{id}).',
	},
	'callRoutes.list': {
		riskLevel: 'read',
		description: 'List Call Routes V3 (GET /v3/call_routes).',
	},
	'callRoutes.options.create': {
		riskLevel: 'write',
		description: 'CreateOption Call Routes V3.',
	},
	'callRoutes.options.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyOption Call Routes V3.',
	},
	'callRoutes.options.get': {
		riskLevel: 'read',
		description: 'ShowOption Call Routes V3.',
	},
	'callRoutes.options.list': {
		riskLevel: 'read',
		description: 'ListOptions Call Routes V3.',
	},
	'callRoutes.options.replace': {
		riskLevel: 'write',
		description: 'UpdateOption Call Routes V3.',
	},
	'callRoutes.replace': {
		riskLevel: 'write',
		description: 'Update Call Routes V3.',
	},
	'callSessions.list': {
		riskLevel: 'read',
		description: 'List Call Sessions V2.',
	},
	'callTranscriptEntries.list': {
		riskLevel: 'read',
		description: 'List Call Transcript Entries V2.',
	},
	'catalogEntries.actionsBulkArchive.create': {
		riskLevel: 'write',
		description: 'BulkArchiveEntries Catalog V3.',
	},
	'catalogEntries.actionsBulkUpdate.create': {
		riskLevel: 'write',
		description: 'BulkUpdateEntries Catalog V3.',
	},
	'catalogEntries.create': {
		riskLevel: 'write',
		description: 'CreateEntry Catalog V3.',
	},
	'catalogEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyEntry Catalog V3.',
	},
	'catalogEntries.get': {
		riskLevel: 'read',
		description: 'ShowEntry Catalog V3.',
	},
	'catalogEntries.list': {
		riskLevel: 'read',
		description: 'ListEntries Catalog V3.',
	},
	'catalogEntries.replace': {
		riskLevel: 'write',
		description: 'UpdateEntry Catalog V3.',
	},
	'catalogResources.list': {
		riskLevel: 'read',
		description: 'ListResources Catalog V3.',
	},
	'catalogTypes.actionsUpdateSchema.create': {
		riskLevel: 'write',
		description: 'UpdateTypeSchema Catalog V3.',
	},
	'catalogTypes.create': {
		riskLevel: 'write',
		description: 'CreateType Catalog V3.',
	},
	'catalogTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyType Catalog V3.',
	},
	'catalogTypes.get': {
		riskLevel: 'read',
		description: 'ShowType Catalog V3 (GET /v3/catalog_types/{id}).',
	},
	'catalogTypes.list': {
		riskLevel: 'read',
		description: 'ListTypes Catalog V3.',
	},
	'catalogTypes.replace': {
		riskLevel: 'write',
		description: 'UpdateType Catalog V3.',
	},
	'customFieldOptions.create': {
		riskLevel: 'write',
		description: 'Create Custom Field Options V1.',
	},
	'customFieldOptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Field Options V1.',
	},
	'customFieldOptions.get': {
		riskLevel: 'read',
		description: 'Show Custom Field Options V1.',
	},
	'customFieldOptions.list': {
		riskLevel: 'read',
		description: 'List Custom Field Options V1.',
	},
	'customFieldOptions.replace': {
		riskLevel: 'write',
		description: 'Update Custom Field Options V1.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description: 'Create Custom Fields V2.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Fields V2.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Show Custom Fields V2.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'List Custom Fields V2.',
	},
	'customFields.replace': {
		riskLevel: 'write',
		description: 'Update Custom Fields V2.',
	},
	'escalationPathTemplates.create': {
		riskLevel: 'destructive',
		description: 'Create Escalation Path Templates V3.',
	},
	'escalationPathTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Escalation Path Templates V3.',
	},
	'escalationPathTemplates.get': {
		riskLevel: 'read',
		description: 'Show Escalation Path Templates V3.',
	},
	'escalationPathTemplates.list': {
		riskLevel: 'read',
		description: 'List Escalation Path Templates V3.',
	},
	'escalationPathTemplates.replace': {
		riskLevel: 'destructive',
		description: 'Update Escalation Path Templates V3.',
	},
	'escalationPaths.create': {
		riskLevel: 'destructive',
		description: 'Create Escalation Paths V3.',
	},
	'escalationPaths.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Escalation Paths V3.',
	},
	'escalationPaths.get': {
		riskLevel: 'read',
		description: 'Show Escalation Paths V3.',
	},
	'escalationPaths.list': {
		riskLevel: 'read',
		description: 'List Escalation Paths V3.',
	},
	'escalationPaths.replace': {
		riskLevel: 'destructive',
		description: 'Update Escalation Paths V3.',
	},
	'escalations.actionsCancel.create': {
		riskLevel: 'write',
		description: 'CancelEscalation Escalations V3.',
	},
	'escalations.actionsCheckPermissions.create': {
		riskLevel: 'write',
		description: 'CheckEscalationPermissions Escalations V3.',
	},
	'escalations.actionsReassign.create': {
		riskLevel: 'write',
		description: 'ReassignEscalation Escalations V3.',
	},
	'escalations.actionsRespond.create': {
		riskLevel: 'write',
		description: 'RespondEscalation Escalations V3.',
	},
	'escalations.create': {
		riskLevel: 'destructive',
		description: 'Create Escalations V3.',
	},
	'escalations.get': {
		riskLevel: 'read',
		description: 'Show Escalations V3 (GET /v3/escalations/{id}).',
	},
	'escalations.list': {
		riskLevel: 'read',
		description: 'List Escalations V3 (GET /v3/escalations).',
	},
	'followUps.actionsConnectExternalIssue.create': {
		riskLevel: 'write',
		description: 'ConnectExternalIssue Follow-ups V3.',
	},
	'followUps.actionsCreateFromLink.create': {
		riskLevel: 'write',
		description: 'CreateFromLink Follow-ups V3.',
	},
	'followUps.create': {
		riskLevel: 'write',
		description: 'Create Follow-ups V3.',
	},
	'followUps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Follow-ups V3.',
	},
	'followUps.get': {
		riskLevel: 'read',
		description: 'Show Follow-ups V3 (GET /v3/follow_ups/{id}).',
	},
	'followUps.list': {
		riskLevel: 'read',
		description: 'List Follow-ups V3 (GET /v3/follow_ups).',
	},
	'followUps.replace': {
		riskLevel: 'write',
		description: 'Update Follow-ups V3.',
	},
	'glossaryEntries.actionsUpdateRanks.replace': {
		riskLevel: 'write',
		description: 'UpdateRanks Glossary Entries V2.',
	},
	'glossaryEntries.create': {
		riskLevel: 'write',
		description: 'Create Glossary Entries V2.',
	},
	'glossaryEntries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Glossary Entries V2.',
	},
	'glossaryEntries.get': {
		riskLevel: 'read',
		description: 'Show Glossary Entries V2.',
	},
	'glossaryEntries.list': {
		riskLevel: 'read',
		description: 'List Glossary Entries V2.',
	},
	'glossaryEntries.replace': {
		riskLevel: 'write',
		description: 'Update Glossary Entries V2.',
	},
	'heartbeat.ping.create': {
		riskLevel: 'write',
		description:
			'Ping Heartbeat V2 (POST /v2/heartbeat/{alert_source_config_id}/ping).',
	},
	'heartbeat.ping.get': {
		riskLevel: 'read',
		description:
			'Ping Heartbeat V2 (GET /v2/heartbeat/{alert_source_config_id}/ping).',
	},
	'incidentActivityLogEntries.list': {
		riskLevel: 'read',
		description: 'List Incident Activity Log Entries V2.',
	},
	'incidentAlerts.actionsTransition.create': {
		riskLevel: 'write',
		description: 'TransitionIncidentAlert Alerts V2.',
	},
	'incidentAlerts.create': {
		riskLevel: 'write',
		description: 'CreateIncidentAlert Alerts V2.',
	},
	'incidentAlerts.list': {
		riskLevel: 'read',
		description: 'ListIncidentAlerts Alerts V2.',
	},
	'incidentAttachments.create': {
		riskLevel: 'write',
		description: 'Create Incident Attachments V1.',
	},
	'incidentAttachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Incident Attachments V1.',
	},
	'incidentAttachments.list': {
		riskLevel: 'read',
		description: 'List Incident Attachments V1.',
	},
	'incidentForms.create': {
		riskLevel: 'write',
		description: 'Create Incident Forms V3.',
	},
	'incidentForms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Incident Forms V3.',
	},
	'incidentForms.get': {
		riskLevel: 'read',
		description: 'Show Incident Forms V3.',
	},
	'incidentForms.list': {
		riskLevel: 'read',
		description: 'List Incident Forms V3.',
	},
	'incidentForms.replace': {
		riskLevel: 'write',
		description: 'Update Incident Forms V3.',
	},
	'incidentMemberships.actions.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke Incident Memberships V1.',
	},
	'incidentMemberships.create': {
		riskLevel: 'write',
		description: 'Create Incident Memberships V1.',
	},
	'incidentParticipantWorkloadHours.list': {
		riskLevel: 'read',
		description: 'ListHours IncidentParticipantWorkloads V2.',
	},
	'incidentParticipantWorkloads.list': {
		riskLevel: 'read',
		description: 'List IncidentParticipantWorkloads V2.',
	},
	'incidentParticipants.list': {
		riskLevel: 'read',
		description: 'List IncidentParticipants V2.',
	},
	'incidentRelationships.list': {
		riskLevel: 'read',
		description: 'List Incident Relationships V1.',
	},
	'incidentRoles.create': {
		riskLevel: 'write',
		description: 'Create Incident Roles V2.',
	},
	'incidentRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Incident Roles V2.',
	},
	'incidentRoles.get': {
		riskLevel: 'read',
		description: 'Show Incident Roles V2.',
	},
	'incidentRoles.list': {
		riskLevel: 'read',
		description: 'List Incident Roles V2.',
	},
	'incidentRoles.replace': {
		riskLevel: 'write',
		description: 'Update Incident Roles V2.',
	},
	'incidentStatuses.create': {
		riskLevel: 'write',
		description: 'Create Incident Statuses V1.',
	},
	'incidentStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Incident Statuses V1.',
	},
	'incidentStatuses.get': {
		riskLevel: 'read',
		description: 'Show Incident Statuses V1.',
	},
	'incidentStatuses.list': {
		riskLevel: 'read',
		description: 'List Incident Statuses V1.',
	},
	'incidentStatuses.replace': {
		riskLevel: 'write',
		description: 'Update Incident Statuses V1.',
	},
	'incidentTeamMemberships.actions.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke Incident Team Memberships V1.',
	},
	'incidentTeamMemberships.create': {
		riskLevel: 'write',
		description: 'Create Incident Team Memberships V1.',
	},
	'incidentTemplates.actions.validate': {
		riskLevel: 'write',
		description: 'Validate Incident Templates V1.',
	},
	'incidentTemplates.create': {
		riskLevel: 'write',
		description: 'Create Incident Templates V1.',
	},
	'incidentTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Incident Templates V1.',
	},
	'incidentTemplates.get': {
		riskLevel: 'read',
		description: 'Show Incident Templates V1.',
	},
	'incidentTemplates.list': {
		riskLevel: 'read',
		description: 'List Incident Templates V1.',
	},
	'incidentTemplates.replace': {
		riskLevel: 'write',
		description: 'Update Incident Templates V1.',
	},
	'incidentTimelineItems.create': {
		riskLevel: 'write',
		description: 'Create Incident Timeline Items V2.',
	},
	'incidentTimelineItems.list': {
		riskLevel: 'read',
		description: 'List Incident Timeline Items V2.',
	},
	'incidentTimelineItems.update': {
		riskLevel: 'write',
		description: 'Update Incident Timeline Items V2.',
	},
	'incidentTimestamps.get': {
		riskLevel: 'read',
		description: 'Show Incident Timestamps V2.',
	},
	'incidentTimestamps.list': {
		riskLevel: 'read',
		description: 'List Incident Timestamps V2.',
	},
	'incidentTypes.get': {
		riskLevel: 'read',
		description: 'Show Incident Types V1.',
	},
	'incidentTypes.list': {
		riskLevel: 'read',
		description: 'List Incident Types V1.',
	},
	'incidentUpdates.create': {
		riskLevel: 'destructive',
		description: 'Create Incident Updates V2.',
	},
	'incidentUpdates.list': {
		riskLevel: 'read',
		description: 'List Incident Updates V2.',
	},
	'incidents.actionsConnectExternalIssue.create': {
		riskLevel: 'write',
		description: 'ConnectExternalIssue Incidents V2.',
	},
	'incidents.actionsEdit.create': {
		riskLevel: 'destructive',
		description: 'Edit Incidents V2 (POST /v2/incidents/{id}/actions/edit).',
	},
	'incidents.actionsImportPostmortemDocument.create': {
		riskLevel: 'write',
		description: 'ImportPostmortemDocument Incidents V2.',
	},
	'incidents.create': {
		riskLevel: 'destructive',
		description: 'Create Incidents V2 (POST /v2/incidents).',
	},
	'incidents.get': {
		riskLevel: 'read',
		description: 'Show Incidents V2 (GET /v2/incidents/{id}).',
	},
	'incidents.list': {
		riskLevel: 'read',
		description: 'List Incidents V2 (GET /v2/incidents).',
	},
	'ipAllowlists.get': {
		riskLevel: 'read',
		description: 'ShowIPAllowlist IPAllowlists V1.',
	},
	'ipAllowlists.replace': {
		riskLevel: 'write',
		description: 'UpdateIPAllowlist IPAllowlists V1.',
	},
	'ipRanges.list': {
		riskLevel: 'read',
		description: 'IPRanges Utilities V1.',
	},
	'maintenanceWindows.create': {
		riskLevel: 'destructive',
		description: 'Create MaintenanceWindows V1.',
	},
	'maintenanceWindows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete MaintenanceWindows V1.',
	},
	'maintenanceWindows.get': {
		riskLevel: 'read',
		description: 'Show MaintenanceWindows V1.',
	},
	'maintenanceWindows.list': {
		riskLevel: 'read',
		description: 'List MaintenanceWindows V1.',
	},
	'maintenanceWindows.replace': {
		riskLevel: 'destructive',
		description: 'Update MaintenanceWindows V1.',
	},
	'managedResources.create': {
		riskLevel: 'write',
		description: 'CreateManagedResource Managed Resources V2.',
	},
	'onCallNotificationPauses.get': {
		riskLevel: 'read',
		description: 'Show On-call Notification Pauses V2.',
	},
	'onCallNotificationPauses.list': {
		riskLevel: 'read',
		description: 'List On-call Notification Pauses V2.',
	},
	'payConfigs.create': {
		riskLevel: 'write',
		description: 'Create Pay Configs V2.',
	},
	'payConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Pay Configs V2.',
	},
	'payConfigs.get': {
		riskLevel: 'read',
		description: 'Show Pay Configs V2 (GET /v2/pay_configs/{id}).',
	},
	'payConfigs.list': {
		riskLevel: 'read',
		description: 'List Pay Configs V2 (GET /v2/pay_configs).',
	},
	'payConfigs.oneOffRules.create': {
		riskLevel: 'write',
		description: 'CreateOneOffRule Pay Configs V2.',
	},
	'payConfigs.oneOffRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyOneOffRule Pay Configs V2.',
	},
	'payConfigs.oneOffRules.get': {
		riskLevel: 'read',
		description: 'ShowOneOffRule Pay Configs V2.',
	},
	'payConfigs.oneOffRules.list': {
		riskLevel: 'read',
		description: 'ListOneOffRules Pay Configs V2.',
	},
	'payConfigs.oneOffRules.replace': {
		riskLevel: 'write',
		description: 'UpdateOneOffRule Pay Configs V2.',
	},
	'payConfigs.replace': {
		riskLevel: 'write',
		description: 'Update Pay Configs V2.',
	},
	'payConfigs.weeklyRules.create': {
		riskLevel: 'write',
		description: 'CreateWeeklyRule Pay Configs V2.',
	},
	'payConfigs.weeklyRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyWeeklyRule Pay Configs V2.',
	},
	'payConfigs.weeklyRules.get': {
		riskLevel: 'read',
		description: 'ShowWeeklyRule Pay Configs V2.',
	},
	'payConfigs.weeklyRules.list': {
		riskLevel: 'read',
		description: 'ListWeeklyRules Pay Configs V2.',
	},
	'payConfigs.weeklyRules.replace': {
		riskLevel: 'write',
		description: 'UpdateWeeklyRule Pay Configs V2.',
	},
	'payReports.actions.publish': {
		riskLevel: 'destructive',
		description: 'Publish Pay Reports V2.',
	},
	'payReports.actionsUnpublish.create': {
		riskLevel: 'write',
		description: 'Unpublish Pay Reports V2.',
	},
	'payReports.create': {
		riskLevel: 'write',
		description: 'Create Pay Reports V2.',
	},
	'payReports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Pay Reports V2.',
	},
	'payReports.download.get': {
		riskLevel: 'read',
		description: 'Download Pay Reports V2.',
	},
	'payReports.get': {
		riskLevel: 'read',
		description: 'Show Pay Reports V2 (GET /v2/pay_reports/{id}).',
	},
	'payReports.list': {
		riskLevel: 'read',
		description: 'List Pay Reports V2 (GET /v2/pay_reports).',
	},
	'policies.create': {
		riskLevel: 'write',
		description: 'Create Policies V2 (POST /v2/policies).',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Policies V2 (DELETE /v2/policies/{id}).',
	},
	'policies.get': {
		riskLevel: 'read',
		description: 'Show Policies V2 (GET /v2/policies/{id}).',
	},
	'policies.list': {
		riskLevel: 'read',
		description: 'List Policies V2 (GET /v2/policies).',
	},
	'policies.replace': {
		riskLevel: 'write',
		description: 'Update Policies V2 (PUT /v2/policies/{id}).',
	},
	'policyFindings.actions.restore': {
		riskLevel: 'write',
		description: 'Restore Policy Findings V2.',
	},
	'policyFindings.actionsDismiss.create': {
		riskLevel: 'write',
		description: 'Dismiss Policy Findings V2.',
	},
	'policyFindings.get': {
		riskLevel: 'read',
		description: 'Show Policy Findings V2.',
	},
	'policyFindings.list': {
		riskLevel: 'read',
		description: 'List Policy Findings V2.',
	},
	'postmortemDocuments.actionsAttach.create': {
		riskLevel: 'write',
		description: 'Attach PostmortemDocuments V1.',
	},
	'postmortemDocuments.content.get': {
		riskLevel: 'read',
		description: 'ShowContent PostmortemDocuments V1.',
	},
	'postmortemDocuments.get': {
		riskLevel: 'read',
		description: 'Show PostmortemDocuments V1.',
	},
	'postmortemDocuments.list': {
		riskLevel: 'read',
		description: 'List PostmortemDocuments V1.',
	},
	'postmortemDocuments.replace': {
		riskLevel: 'write',
		description: 'UpdateStatus PostmortemDocuments V1.',
	},
	'scheduleEntries.list': {
		riskLevel: 'read',
		description: 'ListScheduleEntries Schedules V2.',
	},
	'scheduleOverrides.create': {
		riskLevel: 'write',
		description: 'CreateOverride Schedules V2.',
	},
	'scheduleOverrides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyOverride Schedules V2.',
	},
	'scheduleOverrides.get': {
		riskLevel: 'read',
		description: 'ShowOverride Schedules V2.',
	},
	'scheduleOverrides.list': {
		riskLevel: 'read',
		description: 'ListOverrides Schedules V2.',
	},
	'scheduleOverrides.replace': {
		riskLevel: 'write',
		description: 'UpdateOverride Schedules V2.',
	},
	'scheduleSyncTargets.create': {
		riskLevel: 'write',
		description: 'Create Schedule Sync Targets V2.',
	},
	'scheduleSyncTargets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Schedule Sync Targets V2.',
	},
	'scheduleSyncTargets.get': {
		riskLevel: 'read',
		description: 'Show Schedule Sync Targets V2.',
	},
	'scheduleSyncTargets.list': {
		riskLevel: 'read',
		description: 'List Schedule Sync Targets V2.',
	},
	'scheduleSyncTargets.replace': {
		riskLevel: 'write',
		description: 'Update Schedule Sync Targets V2.',
	},
	'schedules.actionsPreviewEntries.create': {
		riskLevel: 'write',
		description: 'PreviewScheduleEntries Schedules V2.',
	},
	'schedules.create': {
		riskLevel: 'write',
		description: 'Create Schedules V2 (POST /v2/schedules).',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Schedules V2.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Show Schedules V2 (GET /v2/schedules/{id}).',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'List Schedules V2 (GET /v2/schedules).',
	},
	'schedules.replace': {
		riskLevel: 'write',
		description: 'Update Schedules V2 (PUT /v2/schedules/{id}).',
	},
	'schedules.replicas.create': {
		riskLevel: 'write',
		description: 'CreateScheduleReplica Schedules V2.',
	},
	'schedules.replicas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyScheduleReplica Schedules V2.',
	},
	'schedules.replicas.get': {
		riskLevel: 'read',
		description: 'ShowScheduleReplica Schedules V2.',
	},
	'schedules.replicas.list': {
		riskLevel: 'read',
		description: 'ListScheduleReplicas Schedules V2.',
	},
	'schedules.syncRules.create': {
		riskLevel: 'write',
		description: 'CreateScheduleSyncRule Schedules V2.',
	},
	'schedules.syncRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyScheduleSyncRule Schedules V2.',
	},
	'schedules.syncRules.get': {
		riskLevel: 'read',
		description: 'ShowScheduleSyncRule Schedules V2.',
	},
	'schedules.syncRules.list': {
		riskLevel: 'read',
		description: 'ListScheduleSyncRules Schedules V2.',
	},
	'schedules.syncRules.replace': {
		riskLevel: 'write',
		description: 'UpdateScheduleSyncRule Schedules V2.',
	},
	'secrets.actions.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate Secrets V2 (POST /v2/secrets/{id}/actions/rotate).',
	},
	'secrets.create': {
		riskLevel: 'write',
		description: 'Create Secrets V2 (POST /v2/secrets).',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Secrets V2 (DELETE /v2/secrets/{id}).',
	},
	'secrets.get': {
		riskLevel: 'read',
		description: 'Show Secrets V2 (GET /v2/secrets/{id}).',
	},
	'secrets.list': {
		riskLevel: 'read',
		description: 'List Secrets V2 (GET /v2/secrets).',
	},
	'secrets.replace': {
		riskLevel: 'write',
		description: 'Update Secrets V2 (PUT /v2/secrets/{id}).',
	},
	'severities.create': {
		riskLevel: 'write',
		description: 'Create Severities V1.',
	},
	'severities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Severities V1.',
	},
	'severities.get': {
		riskLevel: 'read',
		description: 'Show Severities V1 (GET /v1/severities/{id}).',
	},
	'severities.list': {
		riskLevel: 'read',
		description: 'List Severities V1 (GET /v1/severities).',
	},
	'severities.replace': {
		riskLevel: 'write',
		description: 'Update Severities V1.',
	},
	'statusPageComponents.create': {
		riskLevel: 'write',
		description: 'Create Status Page Components V2.',
	},
	'statusPageComponents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Destroy Status Page Components V2.',
	},
	'statusPageComponents.get': {
		riskLevel: 'read',
		description: 'Show Status Page Components V2.',
	},
	'statusPageComponents.list': {
		riskLevel: 'read',
		description: 'List Status Page Components V2.',
	},
	'statusPageComponents.replace': {
		riskLevel: 'write',
		description: 'Update Status Page Components V2.',
	},
	'statusPageIncidentUpdates.create': {
		riskLevel: 'destructive',
		description: 'CreateStatusPageIncidentUpdate Status Pages V2.',
	},
	'statusPageIncidents.create': {
		riskLevel: 'destructive',
		description: 'CreateStatusPageIncident Status Pages V2.',
	},
	'statusPageIncidents.get': {
		riskLevel: 'read',
		description: 'ShowStatusPageIncident Status Pages V2.',
	},
	'statusPageIncidents.list': {
		riskLevel: 'read',
		description: 'ListStatusPageIncidents Status Pages V2.',
	},
	'statusPageIncidents.replace': {
		riskLevel: 'write',
		description: 'UpdateStatusPageIncident Status Pages V2.',
	},
	'statusPageMaintenanceUpdates.create': {
		riskLevel: 'destructive',
		description: 'CreateStatusPageMaintenanceUpdate Status Pages V2.',
	},
	'statusPageMaintenances.create': {
		riskLevel: 'destructive',
		description: 'CreateStatusPageMaintenance Status Pages V2.',
	},
	'statusPageMaintenances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DeleteStatusPageMaintenance Status Pages V2.',
	},
	'statusPageMaintenances.get': {
		riskLevel: 'read',
		description: 'ShowStatusPageMaintenance Status Pages V2.',
	},
	'statusPageMaintenances.list': {
		riskLevel: 'read',
		description: 'ListStatusPageMaintenances Status Pages V2.',
	},
	'statusPageMaintenances.replace': {
		riskLevel: 'write',
		description: 'UpdateStatusPageMaintenance Status Pages V2.',
	},
	'statusPageRetrospectiveIncidents.create': {
		riskLevel: 'write',
		description: 'CreateStatusPageRetrospectiveIncident Status Pages V2.',
	},
	'statusPageStructures.get': {
		riskLevel: 'read',
		description: 'ShowStatusPageStructure Status Pages V2.',
	},
	'statusPages.componentsAvailability.get': {
		riskLevel: 'read',
		description: 'ShowStatusPageComponentAvailability Status Pages V2.',
	},
	'statusPages.customers.get': {
		riskLevel: 'read',
		description: 'ShowStatusPageCustomerPage Status Pages V2.',
	},
	'statusPages.get': {
		riskLevel: 'read',
		description: 'ShowStatusPage Status Pages V2.',
	},
	'statusPages.incidentsResponseIncidents.get': {
		riskLevel: 'read',
		description: 'ListResponseIncidents Status Pages V1.',
	},
	'statusPages.list': {
		riskLevel: 'read',
		description: 'ListStatusPages Status Pages V2.',
	},
	'teamGroupingPreferences.create': {
		riskLevel: 'write',
		description: 'Create Team Grouping Preferences V3.',
	},
	'teamGroupingPreferences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Team Grouping Preferences V3.',
	},
	'teamGroupingPreferences.get': {
		riskLevel: 'read',
		description: 'Show Team Grouping Preferences V3.',
	},
	'teamGroupingPreferences.list': {
		riskLevel: 'read',
		description: 'List Team Grouping Preferences V3.',
	},
	'teamGroupingPreferences.replace': {
		riskLevel: 'write',
		description: 'Update Team Grouping Preferences V3.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Show Teams V3 (GET /v3/teams/{id}).',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List Teams V3 (GET /v3/teams).',
	},
	'telemetry.dataSources.replace': {
		riskLevel: 'write',
		description: 'UpdateDataSource Telemetry V2.',
	},
	'users.actionsRevokeSessions.create': {
		riskLevel: 'destructive',
		description: 'RevokeSessions Users V2.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Show Users V2 (GET /v2/users/{id}).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users V2 (GET /v2/users).',
	},
	'users.notificationMethods.get': {
		riskLevel: 'read',
		description: 'ListNotificationMethods Users V2.',
	},
	'users.notificationRules.get': {
		riskLevel: 'read',
		description: 'ListNotificationRules Users V2.',
	},
	'users.pagingProvider.create': {
		riskLevel: 'write',
		description: 'UpdatePagingProvider Users V2.',
	},
	'users.pagingProvider.get': {
		riskLevel: 'read',
		description: 'ShowPagingProvider Users V2.',
	},
	'workflowRuns.get': {
		riskLevel: 'read',
		description: 'Show WorkflowRuns V2.',
	},
	'workflowRuns.list': {
		riskLevel: 'read',
		description: 'List WorkflowRuns V2.',
	},
	'workflows.create': {
		riskLevel: 'write',
		description: 'CreateWorkflow Workflows V2.',
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DestroyWorkflow Workflows V2.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'ShowWorkflow Workflows V2.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'ListWorkflows Workflows V2.',
	},
	'workflows.replace': {
		riskLevel: 'write',
		description: 'UpdateWorkflow Workflows V2.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof incidentioEndpointsNested
>;
