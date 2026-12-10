// Generated with endpoints/operation-types.ts from Salesloft's OpenAPI spec:
// one entry per operation in salesloft-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { salesloftSchemaEntry } from './openapi-schema';
import { createSalesloftOperation as op } from './operations';

export const salesloftEndpointsNested = {
	accountStages: {
		get: op('accountStages.get'),
		list: op('accountStages.list'),
	},
	accountTeamMemberRoles: {
		list: op('accountTeamMemberRoles.list'),
	},
	accountTiers: {
		get: op('accountTiers.get'),
		list: op('accountTiers.list'),
	},
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		listTypes: op('accounts.listTypes'),
		update: op('accounts.update'),
		upsert: op('accounts.upsert'),
	},
	actions: {
		get: op('actions.get'),
		list: op('actions.list'),
	},
	activities: {
		completeAction: op('activities.completeAction'),
	},
	activityHistories: {
		list: op('activityHistories.list'),
	},
	auditReports: {
		create: op('auditReports.create'),
		get: op('auditReports.get'),
		list: op('auditReports.list'),
	},
	bulkJobs: {
		addJobData: op('bulkJobs.addJobData'),
		cancel: op('bulkJobs.cancel'),
		create: op('bulkJobs.create'),
		get: op('bulkJobs.get'),
		list: op('bulkJobs.list'),
		listJobData: op('bulkJobs.listJobData'),
		listResults: op('bulkJobs.listResults'),
		update: op('bulkJobs.update'),
	},
	cadenceCollections: {
		emailExport: op('cadenceCollections.emailExport'),
		get: op('cadenceCollections.get'),
		getExport: op('cadenceCollections.getExport'),
		import: op('cadenceCollections.import'),
		list: op('cadenceCollections.list'),
	},
	cadenceMemberships: {
		bulkCreate: op('cadenceMemberships.bulkCreate'),
		create: op('cadenceMemberships.create'),
		delete: op('cadenceMemberships.delete'),
		get: op('cadenceMemberships.get'),
		list: op('cadenceMemberships.list'),
	},
	cadences: {
		activate: op('cadences.activate'),
		bulkArchive: op('cadences.bulkArchive'),
		emailExport: op('cadences.emailExport'),
		get: op('cadences.get'),
		getExport: op('cadences.getExport'),
		getStats: op('cadences.getStats'),
		getStepGroup: op('cadences.getStepGroup'),
		import: op('cadences.import'),
		list: op('cadences.list'),
		listStepGroups: op('cadences.listStepGroups'),
	},
	calendarEvents: {
		availability: op('calendarEvents.availability'),
		create: op('calendarEvents.create'),
		list: op('calendarEvents.list'),
		listWithRecurring: op('calendarEvents.listWithRecurring'),
		update: op('calendarEvents.update'),
		upsert: op('calendarEvents.upsert'),
	},
	callDataRecords: {
		create: op('callDataRecords.create'),
		get: op('callDataRecords.get'),
		getRecordingLink: op('callDataRecords.getRecordingLink'),
		list: op('callDataRecords.list'),
		update: op('callDataRecords.update'),
	},
	callDispositions: {
		get: op('callDispositions.get'),
		list: op('callDispositions.list'),
	},
	callInstructions: {
		get: op('callInstructions.get'),
		list: op('callInstructions.list'),
	},
	callSentiments: {
		get: op('callSentiments.get'),
		list: op('callSentiments.list'),
	},
	calls: {
		create: op('calls.create'),
		get: op('calls.get'),
		getRecordingLinks: op('calls.getRecordingLinks'),
		list: op('calls.list'),
	},
	conversations: {
		createCall: op('conversations.createCall'),
		get: op('conversations.get'),
		getExtensive: op('conversations.getExtensive'),
		getRecording: op('conversations.getRecording'),
		list: op('conversations.list'),
	},
	crmAccountTeamMembers: {
		list: op('crmAccountTeamMembers.list'),
	},
	crmActivities: {
		get: op('crmActivities.get'),
		list: op('crmActivities.list'),
	},
	crmActivityFields: {
		list: op('crmActivityFields.list'),
	},
	crmTeamMembersWithRoles: {
		list: op('crmTeamMembersWithRoles.list'),
	},
	crmUsers: {
		list: op('crmUsers.list'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
	},
	customRoles: {
		get: op('customRoles.get'),
		list: op('customRoles.list'),
	},
	dataControl: {
		forgetPeople: op('dataControl.forgetPeople'),
		getRequest: op('dataControl.getRequest'),
		listRequests: op('dataControl.listRequests'),
		redactAccount: op('dataControl.redactAccount'),
		redactAccountAndPeople: op('dataControl.redactAccountAndPeople'),
		softDeletePeople: op('dataControl.softDeletePeople'),
	},
	emailTemplateAttachments: {
		list: op('emailTemplateAttachments.list'),
	},
	emailTemplates: {
		create: op('emailTemplates.create'),
		findMissingTags: op('emailTemplates.findMissingTags'),
		get: op('emailTemplates.get'),
		list: op('emailTemplates.list'),
		update: op('emailTemplates.update'),
	},
	emails: {
		get: op('emails.get'),
		list: op('emails.list'),
	},
	externalConfigurations: {
		create: op('externalConfigurations.create'),
		delete: op('externalConfigurations.delete'),
		list: op('externalConfigurations.list'),
	},
	externalEmails: {
		create: op('externalEmails.create'),
	},
	externalIds: {
		deleteOpportunity: op('externalIds.deleteOpportunity'),
		list: op('externalIds.list'),
		upsert: op('externalIds.upsert'),
	},
	externalMappings: {
		create: op('externalMappings.create'),
		delete: op('externalMappings.delete'),
		list: op('externalMappings.list'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	imports: {
		create: op('imports.create'),
		delete: op('imports.delete'),
		get: op('imports.get'),
		list: op('imports.list'),
		update: op('imports.update'),
	},
	liveFeedItems: {
		create: op('liveFeedItems.create'),
	},
	me: {
		get: op('me.get'),
	},
	meetingSettings: {
		list: op('meetingSettings.list'),
		update: op('meetingSettings.update'),
	},
	meetings: {
		getRescheduleLink: op('meetings.getRescheduleLink'),
		list: op('meetings.list'),
		update: op('meetings.update'),
	},
	mimeEmailPayloads: {
		get: op('mimeEmailPayloads.get'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	ongoingActions: {
		create: op('ongoingActions.create'),
	},
	opportunities: {
		get: op('opportunities.get'),
		list: op('opportunities.list'),
	},
	opportunityPeople: {
		create: op('opportunityPeople.create'),
		delete: op('opportunityPeople.delete'),
		list: op('opportunityPeople.list'),
	},
	opportunityStages: {
		create: op('opportunityStages.create'),
		delete: op('opportunityStages.delete'),
		get: op('opportunityStages.get'),
		list: op('opportunityStages.list'),
		update: op('opportunityStages.update'),
	},
	pendingEmails: {
		list: op('pendingEmails.list'),
		update: op('pendingEmails.update'),
	},
	people: {
		create: op('people.create'),
		createTrackingParameter: op('people.createTrackingParameter'),
		delete: op('people.delete'),
		get: op('people.get'),
		list: op('people.list'),
		update: op('people.update'),
		upsert: op('people.upsert'),
	},
	personStages: {
		create: op('personStages.create'),
		delete: op('personStages.delete'),
		get: op('personStages.get'),
		list: op('personStages.list'),
		update: op('personStages.update'),
	},
	phoneNumberAssignments: {
		get: op('phoneNumberAssignments.get'),
		list: op('phoneNumberAssignments.list'),
	},
	phoneNumbers: {
		getRecordingSettings: op('phoneNumbers.getRecordingSettings'),
		listCallerIds: op('phoneNumbers.listCallerIds'),
	},
	playRegistrations: {
		create: op('playRegistrations.create'),
		delete: op('playRegistrations.delete'),
		get: op('playRegistrations.get'),
		list: op('playRegistrations.list'),
		update: op('playRegistrations.update'),
	},
	savedListViews: {
		create: op('savedListViews.create'),
		delete: op('savedListViews.delete'),
		get: op('savedListViews.get'),
		list: op('savedListViews.list'),
		update: op('savedListViews.update'),
	},
	signalRegistrations: {
		create: op('signalRegistrations.create'),
		delete: op('signalRegistrations.delete'),
		get: op('signalRegistrations.get'),
		list: op('signalRegistrations.list'),
		update: op('signalRegistrations.update'),
	},
	signals: {
		create: op('signals.create'),
	},
	steps: {
		get: op('steps.get'),
		list: op('steps.list'),
	},
	successes: {
		list: op('successes.list'),
	},
	tags: {
		list: op('tags.list'),
	},
	tasks: {
		bulkReschedule: op('tasks.bulkReschedule'),
		counts: op('tasks.counts'),
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	team: {
		get: op('team.get'),
	},
	teamTemplateAttachments: {
		list: op('teamTemplateAttachments.list'),
	},
	teamTemplates: {
		create: op('teamTemplates.create'),
		get: op('teamTemplates.get'),
		list: op('teamTemplates.list'),
		update: op('teamTemplates.update'),
	},
	transcriptions: {
		get: op('transcriptions.get'),
		getArtifact: op('transcriptions.getArtifact'),
		list: op('transcriptions.list'),
		listSentences: op('transcriptions.listSentences'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const salesloftEndpointSchemas = {
	'accountStages.get': salesloftSchemaEntry('accountStages.get'),
	'accountStages.list': salesloftSchemaEntry('accountStages.list'),
	'accountTeamMemberRoles.list': salesloftSchemaEntry(
		'accountTeamMemberRoles.list',
	),
	'accountTiers.get': salesloftSchemaEntry('accountTiers.get'),
	'accountTiers.list': salesloftSchemaEntry('accountTiers.list'),
	'accounts.create': salesloftSchemaEntry('accounts.create'),
	'accounts.delete': salesloftSchemaEntry('accounts.delete'),
	'accounts.get': salesloftSchemaEntry('accounts.get'),
	'accounts.list': salesloftSchemaEntry('accounts.list'),
	'accounts.listTypes': salesloftSchemaEntry('accounts.listTypes'),
	'accounts.update': salesloftSchemaEntry('accounts.update'),
	'accounts.upsert': salesloftSchemaEntry('accounts.upsert'),
	'actions.get': salesloftSchemaEntry('actions.get'),
	'actions.list': salesloftSchemaEntry('actions.list'),
	'activities.completeAction': salesloftSchemaEntry(
		'activities.completeAction',
	),
	'activityHistories.list': salesloftSchemaEntry('activityHistories.list'),
	'auditReports.create': salesloftSchemaEntry('auditReports.create'),
	'auditReports.get': salesloftSchemaEntry('auditReports.get'),
	'auditReports.list': salesloftSchemaEntry('auditReports.list'),
	'bulkJobs.addJobData': salesloftSchemaEntry('bulkJobs.addJobData'),
	'bulkJobs.cancel': salesloftSchemaEntry('bulkJobs.cancel'),
	'bulkJobs.create': salesloftSchemaEntry('bulkJobs.create'),
	'bulkJobs.get': salesloftSchemaEntry('bulkJobs.get'),
	'bulkJobs.list': salesloftSchemaEntry('bulkJobs.list'),
	'bulkJobs.listJobData': salesloftSchemaEntry('bulkJobs.listJobData'),
	'bulkJobs.listResults': salesloftSchemaEntry('bulkJobs.listResults'),
	'bulkJobs.update': salesloftSchemaEntry('bulkJobs.update'),
	'cadenceCollections.emailExport': salesloftSchemaEntry(
		'cadenceCollections.emailExport',
	),
	'cadenceCollections.get': salesloftSchemaEntry('cadenceCollections.get'),
	'cadenceCollections.getExport': salesloftSchemaEntry(
		'cadenceCollections.getExport',
	),
	'cadenceCollections.import': salesloftSchemaEntry(
		'cadenceCollections.import',
	),
	'cadenceCollections.list': salesloftSchemaEntry('cadenceCollections.list'),
	'cadenceMemberships.bulkCreate': salesloftSchemaEntry(
		'cadenceMemberships.bulkCreate',
	),
	'cadenceMemberships.create': salesloftSchemaEntry(
		'cadenceMemberships.create',
	),
	'cadenceMemberships.delete': salesloftSchemaEntry(
		'cadenceMemberships.delete',
	),
	'cadenceMemberships.get': salesloftSchemaEntry('cadenceMemberships.get'),
	'cadenceMemberships.list': salesloftSchemaEntry('cadenceMemberships.list'),
	'cadences.activate': salesloftSchemaEntry('cadences.activate'),
	'cadences.bulkArchive': salesloftSchemaEntry('cadences.bulkArchive'),
	'cadences.emailExport': salesloftSchemaEntry('cadences.emailExport'),
	'cadences.get': salesloftSchemaEntry('cadences.get'),
	'cadences.getExport': salesloftSchemaEntry('cadences.getExport'),
	'cadences.getStats': salesloftSchemaEntry('cadences.getStats'),
	'cadences.getStepGroup': salesloftSchemaEntry('cadences.getStepGroup'),
	'cadences.import': salesloftSchemaEntry('cadences.import'),
	'cadences.list': salesloftSchemaEntry('cadences.list'),
	'cadences.listStepGroups': salesloftSchemaEntry('cadences.listStepGroups'),
	'calendarEvents.availability': salesloftSchemaEntry(
		'calendarEvents.availability',
	),
	'calendarEvents.create': salesloftSchemaEntry('calendarEvents.create'),
	'calendarEvents.list': salesloftSchemaEntry('calendarEvents.list'),
	'calendarEvents.listWithRecurring': salesloftSchemaEntry(
		'calendarEvents.listWithRecurring',
	),
	'calendarEvents.update': salesloftSchemaEntry('calendarEvents.update'),
	'calendarEvents.upsert': salesloftSchemaEntry('calendarEvents.upsert'),
	'callDataRecords.create': salesloftSchemaEntry('callDataRecords.create'),
	'callDataRecords.get': salesloftSchemaEntry('callDataRecords.get'),
	'callDataRecords.getRecordingLink': salesloftSchemaEntry(
		'callDataRecords.getRecordingLink',
	),
	'callDataRecords.list': salesloftSchemaEntry('callDataRecords.list'),
	'callDataRecords.update': salesloftSchemaEntry('callDataRecords.update'),
	'callDispositions.get': salesloftSchemaEntry('callDispositions.get'),
	'callDispositions.list': salesloftSchemaEntry('callDispositions.list'),
	'callInstructions.get': salesloftSchemaEntry('callInstructions.get'),
	'callInstructions.list': salesloftSchemaEntry('callInstructions.list'),
	'callSentiments.get': salesloftSchemaEntry('callSentiments.get'),
	'callSentiments.list': salesloftSchemaEntry('callSentiments.list'),
	'calls.create': salesloftSchemaEntry('calls.create'),
	'calls.get': salesloftSchemaEntry('calls.get'),
	'calls.getRecordingLinks': salesloftSchemaEntry('calls.getRecordingLinks'),
	'calls.list': salesloftSchemaEntry('calls.list'),
	'conversations.createCall': salesloftSchemaEntry('conversations.createCall'),
	'conversations.get': salesloftSchemaEntry('conversations.get'),
	'conversations.getExtensive': salesloftSchemaEntry(
		'conversations.getExtensive',
	),
	'conversations.getRecording': salesloftSchemaEntry(
		'conversations.getRecording',
	),
	'conversations.list': salesloftSchemaEntry('conversations.list'),
	'crmAccountTeamMembers.list': salesloftSchemaEntry(
		'crmAccountTeamMembers.list',
	),
	'crmActivities.get': salesloftSchemaEntry('crmActivities.get'),
	'crmActivities.list': salesloftSchemaEntry('crmActivities.list'),
	'crmActivityFields.list': salesloftSchemaEntry('crmActivityFields.list'),
	'crmTeamMembersWithRoles.list': salesloftSchemaEntry(
		'crmTeamMembersWithRoles.list',
	),
	'crmUsers.list': salesloftSchemaEntry('crmUsers.list'),
	'customFields.create': salesloftSchemaEntry('customFields.create'),
	'customFields.delete': salesloftSchemaEntry('customFields.delete'),
	'customFields.get': salesloftSchemaEntry('customFields.get'),
	'customFields.list': salesloftSchemaEntry('customFields.list'),
	'customRoles.get': salesloftSchemaEntry('customRoles.get'),
	'customRoles.list': salesloftSchemaEntry('customRoles.list'),
	'dataControl.forgetPeople': salesloftSchemaEntry('dataControl.forgetPeople'),
	'dataControl.getRequest': salesloftSchemaEntry('dataControl.getRequest'),
	'dataControl.listRequests': salesloftSchemaEntry('dataControl.listRequests'),
	'dataControl.redactAccount': salesloftSchemaEntry(
		'dataControl.redactAccount',
	),
	'dataControl.redactAccountAndPeople': salesloftSchemaEntry(
		'dataControl.redactAccountAndPeople',
	),
	'dataControl.softDeletePeople': salesloftSchemaEntry(
		'dataControl.softDeletePeople',
	),
	'emailTemplateAttachments.list': salesloftSchemaEntry(
		'emailTemplateAttachments.list',
	),
	'emailTemplates.create': salesloftSchemaEntry('emailTemplates.create'),
	'emailTemplates.findMissingTags': salesloftSchemaEntry(
		'emailTemplates.findMissingTags',
	),
	'emailTemplates.get': salesloftSchemaEntry('emailTemplates.get'),
	'emailTemplates.list': salesloftSchemaEntry('emailTemplates.list'),
	'emailTemplates.update': salesloftSchemaEntry('emailTemplates.update'),
	'emails.get': salesloftSchemaEntry('emails.get'),
	'emails.list': salesloftSchemaEntry('emails.list'),
	'externalConfigurations.create': salesloftSchemaEntry(
		'externalConfigurations.create',
	),
	'externalConfigurations.delete': salesloftSchemaEntry(
		'externalConfigurations.delete',
	),
	'externalConfigurations.list': salesloftSchemaEntry(
		'externalConfigurations.list',
	),
	'externalEmails.create': salesloftSchemaEntry('externalEmails.create'),
	'externalIds.deleteOpportunity': salesloftSchemaEntry(
		'externalIds.deleteOpportunity',
	),
	'externalIds.list': salesloftSchemaEntry('externalIds.list'),
	'externalIds.upsert': salesloftSchemaEntry('externalIds.upsert'),
	'externalMappings.create': salesloftSchemaEntry('externalMappings.create'),
	'externalMappings.delete': salesloftSchemaEntry('externalMappings.delete'),
	'externalMappings.list': salesloftSchemaEntry('externalMappings.list'),
	'groups.create': salesloftSchemaEntry('groups.create'),
	'groups.delete': salesloftSchemaEntry('groups.delete'),
	'groups.get': salesloftSchemaEntry('groups.get'),
	'groups.list': salesloftSchemaEntry('groups.list'),
	'groups.update': salesloftSchemaEntry('groups.update'),
	'imports.create': salesloftSchemaEntry('imports.create'),
	'imports.delete': salesloftSchemaEntry('imports.delete'),
	'imports.get': salesloftSchemaEntry('imports.get'),
	'imports.list': salesloftSchemaEntry('imports.list'),
	'imports.update': salesloftSchemaEntry('imports.update'),
	'liveFeedItems.create': salesloftSchemaEntry('liveFeedItems.create'),
	'me.get': salesloftSchemaEntry('me.get'),
	'meetingSettings.list': salesloftSchemaEntry('meetingSettings.list'),
	'meetingSettings.update': salesloftSchemaEntry('meetingSettings.update'),
	'meetings.getRescheduleLink': salesloftSchemaEntry(
		'meetings.getRescheduleLink',
	),
	'meetings.list': salesloftSchemaEntry('meetings.list'),
	'meetings.update': salesloftSchemaEntry('meetings.update'),
	'mimeEmailPayloads.get': salesloftSchemaEntry('mimeEmailPayloads.get'),
	'notes.create': salesloftSchemaEntry('notes.create'),
	'notes.delete': salesloftSchemaEntry('notes.delete'),
	'notes.get': salesloftSchemaEntry('notes.get'),
	'notes.list': salesloftSchemaEntry('notes.list'),
	'notes.update': salesloftSchemaEntry('notes.update'),
	'ongoingActions.create': salesloftSchemaEntry('ongoingActions.create'),
	'opportunities.get': salesloftSchemaEntry('opportunities.get'),
	'opportunities.list': salesloftSchemaEntry('opportunities.list'),
	'opportunityPeople.create': salesloftSchemaEntry('opportunityPeople.create'),
	'opportunityPeople.delete': salesloftSchemaEntry('opportunityPeople.delete'),
	'opportunityPeople.list': salesloftSchemaEntry('opportunityPeople.list'),
	'opportunityStages.create': salesloftSchemaEntry('opportunityStages.create'),
	'opportunityStages.delete': salesloftSchemaEntry('opportunityStages.delete'),
	'opportunityStages.get': salesloftSchemaEntry('opportunityStages.get'),
	'opportunityStages.list': salesloftSchemaEntry('opportunityStages.list'),
	'opportunityStages.update': salesloftSchemaEntry('opportunityStages.update'),
	'pendingEmails.list': salesloftSchemaEntry('pendingEmails.list'),
	'pendingEmails.update': salesloftSchemaEntry('pendingEmails.update'),
	'people.create': salesloftSchemaEntry('people.create'),
	'people.createTrackingParameter': salesloftSchemaEntry(
		'people.createTrackingParameter',
	),
	'people.delete': salesloftSchemaEntry('people.delete'),
	'people.get': salesloftSchemaEntry('people.get'),
	'people.list': salesloftSchemaEntry('people.list'),
	'people.update': salesloftSchemaEntry('people.update'),
	'people.upsert': salesloftSchemaEntry('people.upsert'),
	'personStages.create': salesloftSchemaEntry('personStages.create'),
	'personStages.delete': salesloftSchemaEntry('personStages.delete'),
	'personStages.get': salesloftSchemaEntry('personStages.get'),
	'personStages.list': salesloftSchemaEntry('personStages.list'),
	'personStages.update': salesloftSchemaEntry('personStages.update'),
	'phoneNumberAssignments.get': salesloftSchemaEntry(
		'phoneNumberAssignments.get',
	),
	'phoneNumberAssignments.list': salesloftSchemaEntry(
		'phoneNumberAssignments.list',
	),
	'phoneNumbers.getRecordingSettings': salesloftSchemaEntry(
		'phoneNumbers.getRecordingSettings',
	),
	'phoneNumbers.listCallerIds': salesloftSchemaEntry(
		'phoneNumbers.listCallerIds',
	),
	'playRegistrations.create': salesloftSchemaEntry('playRegistrations.create'),
	'playRegistrations.delete': salesloftSchemaEntry('playRegistrations.delete'),
	'playRegistrations.get': salesloftSchemaEntry('playRegistrations.get'),
	'playRegistrations.list': salesloftSchemaEntry('playRegistrations.list'),
	'playRegistrations.update': salesloftSchemaEntry('playRegistrations.update'),
	'savedListViews.create': salesloftSchemaEntry('savedListViews.create'),
	'savedListViews.delete': salesloftSchemaEntry('savedListViews.delete'),
	'savedListViews.get': salesloftSchemaEntry('savedListViews.get'),
	'savedListViews.list': salesloftSchemaEntry('savedListViews.list'),
	'savedListViews.update': salesloftSchemaEntry('savedListViews.update'),
	'signalRegistrations.create': salesloftSchemaEntry(
		'signalRegistrations.create',
	),
	'signalRegistrations.delete': salesloftSchemaEntry(
		'signalRegistrations.delete',
	),
	'signalRegistrations.get': salesloftSchemaEntry('signalRegistrations.get'),
	'signalRegistrations.list': salesloftSchemaEntry('signalRegistrations.list'),
	'signalRegistrations.update': salesloftSchemaEntry(
		'signalRegistrations.update',
	),
	'signals.create': salesloftSchemaEntry('signals.create'),
	'steps.get': salesloftSchemaEntry('steps.get'),
	'steps.list': salesloftSchemaEntry('steps.list'),
	'successes.list': salesloftSchemaEntry('successes.list'),
	'tags.list': salesloftSchemaEntry('tags.list'),
	'tasks.bulkReschedule': salesloftSchemaEntry('tasks.bulkReschedule'),
	'tasks.counts': salesloftSchemaEntry('tasks.counts'),
	'tasks.create': salesloftSchemaEntry('tasks.create'),
	'tasks.delete': salesloftSchemaEntry('tasks.delete'),
	'tasks.get': salesloftSchemaEntry('tasks.get'),
	'tasks.list': salesloftSchemaEntry('tasks.list'),
	'tasks.update': salesloftSchemaEntry('tasks.update'),
	'team.get': salesloftSchemaEntry('team.get'),
	'teamTemplateAttachments.list': salesloftSchemaEntry(
		'teamTemplateAttachments.list',
	),
	'teamTemplates.create': salesloftSchemaEntry('teamTemplates.create'),
	'teamTemplates.get': salesloftSchemaEntry('teamTemplates.get'),
	'teamTemplates.list': salesloftSchemaEntry('teamTemplates.list'),
	'teamTemplates.update': salesloftSchemaEntry('teamTemplates.update'),
	'transcriptions.get': salesloftSchemaEntry('transcriptions.get'),
	'transcriptions.getArtifact': salesloftSchemaEntry(
		'transcriptions.getArtifact',
	),
	'transcriptions.list': salesloftSchemaEntry('transcriptions.list'),
	'transcriptions.listSentences': salesloftSchemaEntry(
		'transcriptions.listSentences',
	),
	'users.get': salesloftSchemaEntry('users.get'),
	'users.list': salesloftSchemaEntry('users.list'),
	'users.update': salesloftSchemaEntry('users.update'),
	'webhookSubscriptions.create': salesloftSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': salesloftSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': salesloftSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': salesloftSchemaEntry(
		'webhookSubscriptions.list',
	),
	'webhookSubscriptions.update': salesloftSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof salesloftEndpointsNested>;

export const salesloftEndpointMeta = {
	'accountStages.get': {
		riskLevel: 'read',
		description: 'Fetches an account stage, by ID only.',
	},
	'accountStages.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple account stage records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'accountTeamMemberRoles.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple CRM Account Team Member Role records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'accountTiers.get': {
		riskLevel: 'read',
		description: 'Fetches an account tier, by ID only.',
	},
	'accountTiers.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple account tier records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'Creates an account. "domain" must be unique on the current team. Can lift an opt-out: `do_not_contact: false` lets reps contact the account\'s people and add them to cadences again.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an account. This operation is not reversible without contacting support. This operation can be called multiple times successfully. Deleting an account will remove all connected people from that account.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Fetches an account, by ID only.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple account records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'accounts.listTypes': {
		riskLevel: 'read',
		description:
			"Fetches distinct account types for the team to be used in filter selections. Returns an array of unique account type values that exist in the team's companies. This endpoint respects user permissions and only returns account types from companies the authenticated user has read access to. System requests are not supported. Pagination is not supported; all account types are returned in a single response.",
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description:
			'Updates an account. "domain" must be unique on the current team. Sending `tags` replaces all of the account\'s tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps contact the account\'s people and add them to cadences again.',
	},
	'accounts.upsert': {
		riskLevel: 'destructive',
		description:
			"Upserts an account record. The upsert_key dictates how the upsert will be performed. The create and update behavior is exactly the same as the individual create and update endpoints. Sending `tags` replaces all of the account's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps contact the account's people and add them to cadences again.",
	},
	'actions.get': {
		riskLevel: 'read',
		description:
			'Fetches an action, by ID only. This endpoint will only return actions that are in_progress or pending_activity. Once an action is complete, the request for that action will return a 404 status code.',
	},
	'actions.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple action records. The records can be filtered, paged, and sorted according to the respective parameters. Only actions that are currently "in_progess" will be returned by this endpoint. If the requester is not an admin, this endpoint will only return actions belonging to the requester. If the request is an admin, this endpoint will return actions for the entire team. Additionaly, an admin may use the user_guid parameter to request actions that belong to specific users on the team.',
	},
	'activities.completeAction': {
		riskLevel: 'destructive',
		description:
			'Creates an activity. An activity will mark the associated action as completed. Currently, only certain action types can have an activity explicitly created for them. Completing a cadence action moves the person to the next step, which can send an automated email.',
	},
	'activityHistories.list': {
		riskLevel: 'read',
		description:
			"Fetches all of the customer's past activities for your application. Returns all the Activities that are found on the Salesloft Activity Feed.",
	},
	'auditReports.create': {
		riskLevel: 'destructive',
		description:
			'Creates a request for a new audit report. With `email_notification: true` Salesloft emails the user when the report is ready.',
	},
	'auditReports.get': {
		riskLevel: 'destructive',
		description:
			'Fetch an audit report by ID. Answers the report\'s download URL ("The download url from aws"), which works for anyone holding it until it expires.',
	},
	'auditReports.list': {
		riskLevel: 'read',
		description:
			"Returns all reports that have been requested by user's tenant_id, paged by 25 records.",
	},
	'bulkJobs.addJobData': {
		riskLevel: 'write',
		description:
			'Upload job data for the specified bulk job. Upload an array of objects, where element contains the parameters necessary to execute the individual calls. Each call to this endpoint can handle up to 5,000 records at a time. There is no limit to how many times you can create job data for a given bulk job. For additional information on creating bulk jobs, the types of supported bulk jobs, and examples of the bulk job flow, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs).',
	},
	'bulkJobs.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels a bulk job and marks all pending records as cancelled. Cannot cancel jobs that are already completed. For additional information on bulk jobs, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs). Cancels every pending record of the bulk job.',
	},
	'bulkJobs.create': {
		riskLevel: 'write',
		description:
			'Creates a bulk job. The type of the bulk job must be included when created. For additional information on creating bulk jobs, the types of supported bulk jobs, and examples of the bulk job flow, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs).',
	},
	'bulkJobs.get': {
		riskLevel: 'read',
		description: 'Fetches a bulk job, by ID only.',
	},
	'bulkJobs.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple bulk job records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'bulkJobs.listJobData': {
		riskLevel: 'read',
		description:
			'Fetches multiple job data records for a given bulk job. Pagination is not supported, but cursor based polling is via use of the `id[gt]` filter. Pass the last id seen (i.e. `id[gt]=1234`) in order to get the next batch of records.',
	},
	'bulkJobs.listResults': {
		riskLevel: 'read',
		description:
			"Fetches multiple job data records for a completed bulk job. Note that until a bulk job's state is set to `done` the returned `data` will be an empty array. Pagination is not supported, but cursor based polling is via use of the `id[gt]` filter. Pass the last id seen (i.e. `id[gt]=1234`) in order to get the next batch of records.",
	},
	'bulkJobs.update': {
		riskLevel: 'destructive',
		description:
			"Updates a bulk job's name and / or marks a bulk job as 'ready_to_execute'. May only be updated if the bulk job is still in an \"open\" state. For additional information on creating bulk jobs, the types of supported bulk jobs, and examples of the bulk job flow, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs). Marking the job ready_to_execute runs every uploaded record (upserts that overwrite people and accounts).",
	},
	'cadenceCollections.emailExport': {
		riskLevel: 'destructive',
		description:
			'Puts in a request to generate a cadence collection export download. The request will be processed asynchronously and the download will be sent to the user via email. The cadence collections that will be included in the export are determined by the filters provided in the request. Salesloft builds the export in the background and emails it to the user.',
	},
	'cadenceCollections.get': {
		riskLevel: 'read',
		description:
			'Fetches a single cadence collection by ID. This endpoint is useful for preselecting a collection in cadence create and edit pages.',
	},
	'cadenceCollections.getExport': {
		riskLevel: 'read',
		description: 'Exports a cadence collection as JSON.',
	},
	'cadenceCollections.import': {
		riskLevel: 'write',
		description:
			'New cadence collections can be created from JSON settings. The import format mirrors the cadence collection export format. Requires team admin access.',
	},
	'cadenceCollections.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple cadence collection records. The records can be filtered, sorted, and paged according to the respective parameters.',
	},
	'cadenceMemberships.bulkCreate': {
		riskLevel: 'destructive',
		description:
			'Adds multiple people to a cadence. The people are specified in the form of a listing filter. Any person record that matches the specified filter must be allowed to be added to the cadence, otherwise, it will be ignored on the request execution. The requirements for the cadence are the same as for the "Create a cadence membership" operation. The people filter uses the same parameters and options as in the "List people" operation. Please refer to the corresponding documentation for the details. Adds every person the filter matches to the cadence, which starts its automated emails and steps.',
	},
	'cadenceMemberships.create': {
		riskLevel: 'destructive',
		description:
			'Adds a person to a cadence. person_id and cadence_id are required, and must be visible to the authenticated user. user_id will default to the authenticated user, but can be set to any visible user on the authenticated team. A person cannot be added to a cadence on behalf of a teammate unless the cadence is a team cadence, the cadence is owned by the teammate, or the teammate has the Personal Cadence Admin permission. Adding a person to a cadence starts its automated emails and steps.',
	},
	'cadenceMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a person from a cadence (the cadence membership): the cadence sends them no further steps.',
	},
	'cadenceMemberships.get': {
		riskLevel: 'read',
		description: 'Fetches a cadence membership, by ID only.',
	},
	'cadenceMemberships.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple cadence membership records. The records can be filtered, paged, and sorted according to the respective parameters. A cadence membership is the association between a person and their current and historical time on a cadence. Cadence membership records are mutable and change over time. If a person is added to a cadence and re-added to the same cadence in the future, there is a single membership record.',
	},
	'cadences.activate': {
		riskLevel: 'destructive',
		description:
			'Transitions a draft cadence to active. Returns an error if the team has the cadence approval flow setting enabled — use the request review endpoint instead. An active cadence runs its steps, automated emails included, for every person on it.',
	},
	'cadences.bulkArchive': {
		riskLevel: 'destructive',
		description:
			'Archives up to 100 cadences in the background. Cadences that are not visible to the current user are ignored. When `all` is true, cadences owned by inactive users are also ignored. The response lists the IDs of the cadences that were submitted for archiving. Visible cadences that cannot be archived in their current state, such as drafts when cadence approval is disabled, are not submitted and are listed in `skipped_cadence_ids`. When `remove_all_people` is true, all people are removed from the cadences as part of the archival. Removing people from team cadences requires the "Run team cadences" permission. Archives up to 100 cadences; with remove_all_people their people leave them.',
	},
	'cadences.emailExport': {
		riskLevel: 'destructive',
		description:
			'Puts in a request to generate a cadence export download. The request will be processed asynchronously and the download will be sent to the user via email. The cadences that will be included in the export are determined by the filters provided in the request as well as the cadences visible to the user that requests the export. Salesloft builds the export in the background and emails it to the user.',
	},
	'cadences.get': {
		riskLevel: 'read',
		description: 'Fetches a cadence, by ID only.',
	},
	'cadences.getExport': {
		riskLevel: 'read',
		description: 'Exports a cadence as JSON.',
	},
	'cadences.getStats': {
		riskLevel: 'read',
		description: 'Fetches stats for a cadence, by ID only.',
	},
	'cadences.getStepGroup': {
		riskLevel: 'read',
		description: 'Fetches a single step group of a cadence.',
	},
	'cadences.import': {
		riskLevel: 'destructive',
		description:
			'New cadences can be created or steps can be imported onto existing cadences which do not have steps. Visit here for more details (https://developers.salesloft.com/docs/platform/cadence-imports). Steps imported onto an existing cadence run for the people already on it.',
	},
	'cadences.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple cadence records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'cadences.listStepGroups': {
		riskLevel: 'read',
		description:
			'Fetches the step groups of a cadence, ordered by day and then by their position within the day.',
	},
	'calendarEvents.availability': {
		riskLevel: 'read',
		description:
			"Fetches available time slots for a user's calendar within the specified date range. This endpoint returns periods of free time that can be used for scheduling meetings. The endpoint validates date ranges and duration values, and returns availability data based on the user's calendar settings and existing events.",
	},
	'calendarEvents.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new Meeting in the user's calendar. This endpoint supports both external calendar synchronization and internal-only event creation for CRM tracking. You can create meetings with attendees, time slots, and additional details, and optionally prevent syncing to external calendars. Sends the calendar invitation to every guest unless do_not_sync_external_calendar is true or the calendar is internal.",
	},
	'calendarEvents.list': {
		riskLevel: 'read',
		description:
			'Returns all calendar events, paginated and filtered by the date.',
	},
	'calendarEvents.listWithRecurring': {
		riskLevel: 'read',
		description:
			'Returns all calendar events including expanded recurring event occurrences, paginated and filtered by date. This endpoint includes performance optimizations for handling recurring events efficiently.',
	},
	'calendarEvents.update': {
		riskLevel: 'write',
		description: 'Updates a meeting, by ID only.',
	},
	'calendarEvents.upsert': {
		riskLevel: 'write',
		description:
			'Upserts a calendar event object. Upsert key is a combination of `id` and `i_cal_uid` scoped to the given `calendar_id`. Bulk operations: This endpoint is used for bulk operations, see [bulk jobs](https://developers.salesloft.com/docs/platform/bulk-jobs) for integration instructions. Use `calendar/events/upsert` as an event type, and this spec as a data spec. This endpoint should be used directly for the time sensitive calendar event updates.',
	},
	'callDataRecords.create': {
		riskLevel: 'destructive',
		description:
			'Create a call data record. Takes a call recording (voice data) URL to process.',
	},
	'callDataRecords.get': {
		riskLevel: 'read',
		description: 'Fetches a call data record, by ID only.',
	},
	'callDataRecords.getRecordingLink': {
		riskLevel: 'destructive',
		description:
			"Fetches a call data record with its recording link (`recording.url`, the call audio); `callDataRecords.get` leaves it out. Answers the link to the call's recording (call audio).",
	},
	'callDataRecords.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple call data records. The records can be filtered, paged, and sorted according to the respective parameters. Call data records are records of all inbound and outbound calls through Salesloft. A call data record may be associated with a call, but does not have to be. Please note: Due to performance, the results will exclusively include records created within the past year.',
	},
	'callDataRecords.update': {
		riskLevel: 'destructive',
		description:
			'Update a call data record. Takes a call recording (voice data) URL to process.',
	},
	'callDispositions.get': {
		riskLevel: 'read',
		description: 'Fetches a call disposition by ID only.',
	},
	'callDispositions.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple call disposition records. The records can be sorted according to the respective parameters. Call dispositions must be configured in application. This will change in the future, but please contact us if you have a pressing use case.',
	},
	'callInstructions.get': {
		riskLevel: 'read',
		description: 'Fetches a call instruction, by ID only.',
	},
	'callInstructions.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple call instruction records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'callSentiments.get': {
		riskLevel: 'read',
		description: 'Fetches a call sentiment by ID only.',
	},
	'callSentiments.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple call sentiment records. The records can be sorted according to the respective parameters. Call sentiments must be configured in application. This will change in the future, but please contact us if you have a pressing use case.',
	},
	'calls.create': {
		riskLevel: 'write',
		description:
			'Creates a call. The parameters of this endpoint can be used to create an action and ensure that the CRM Task is mapped correctly.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Fetches a call, by ID only.',
	},
	'calls.getRecordingLinks': {
		riskLevel: 'destructive',
		description:
			"Fetches a call with its recording links (`recordings[].url`, the call audio); `calls.get` leaves them out. Answers the links to the call's recordings (call audio).",
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple call records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'conversations.createCall': {
		riskLevel: 'destructive',
		description:
			'Creates a dialer call. Uploads a call recording (voice data) from its URL for Salesloft to process.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Fetches a single conversation.',
	},
	'conversations.getExtensive': {
		riskLevel: 'read',
		description:
			'Fetches an extended version of a Conversation, it will include AI generated features if they are available, such as, Summary, Actions Items and Key Moments.',
	},
	'conversations.getRecording': {
		riskLevel: 'destructive',
		description:
			'Fetches an extended version of a Conversation including media. Answers a signed URL to the call or meeting recording that works for anyone holding it until it expires.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple conversations. The conversations can be filtered, paged, and sorted according to the respective parameters.',
	},
	'crmAccountTeamMembers.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple CRM Account Team Member records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'crmActivities.get': {
		riskLevel: 'read',
		description: 'Fetches a crm activity, by ID only.',
	},
	'crmActivities.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple crm activity records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'crmActivityFields.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple crm activity field records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'crmTeamMembersWithRoles.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple CRM Account Team Member records. The records can be filtered, paged, and sorted according to the respective parameters. Use the search parameter to filter team members by email, name, or role.',
	},
	'crmUsers.list': {
		riskLevel: 'read',
		description:
			'Lists the CRM users matched to Salesloft users (`crm_id` beside the user), filtered by ids, CRM id, user id or guid.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description: 'Creates a custom field.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom field.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Fetches a custom field, by ID only.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple custom field records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'customRoles.get': {
		riskLevel: 'read',
		description: 'Fetches a custom role, by ID only.',
	},
	'customRoles.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple custom role records. The records can be filtered, and sorted according to the respective parameters. A custom role is any role that is not Admin or User.',
	},
	'dataControl.forgetPeople': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint supports soft deleting a Person from Salesloft based on their Salesloft Person ID and redacting all P.I.I. (Personally Identifiable Data) from the Person and related Activity records and notes. This includes hard deletion of call recordings related to that Person in Salesloft as well. Note: This endpoint does not redact or delete Person data from video recordings or video transcripts. To remove a Person from video recordings and video transcripts, submit a support request to support@salesloft.com. Include a statement that the request is a right to be forgotten request and the Salesloft Person ID(s) to be deleted. This endpoint requires the "data-control" scope for access. Deletes the people and redacts their personal data from activities and notes, call recordings included; it cannot be undone.',
	},
	'dataControl.getRequest': {
		riskLevel: 'read',
		description:
			'Get the details for a given Request This endpoint requires the "data-control" scope for access.',
	},
	'dataControl.listRequests': {
		riskLevel: 'read',
		description:
			'Query Requests by some given filters This endpoint requires the "data-control" scope for access.',
	},
	'dataControl.redactAccount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Execute a workflow to affect data in all systems concerned with redacting a non-user account. This endpoint requires the "data-control" scope for access. Redacts the account\'s data in every Salesloft system; it cannot be undone.',
	},
	'dataControl.redactAccountAndPeople': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiate a request to redact and delete all data regarding accounts and their related people. This endpoint requires the "data-control" scope for access. Redacts and deletes all data about the accounts and their people; it cannot be undone.',
	},
	'dataControl.softDeletePeople': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint supports the ability to soft delete multiple People from Salesloft based on their Salesloft Person ID. This endpoint requires the "data-control" scope for access. Soft deletes the people from Salesloft.',
	},
	'emailTemplateAttachments.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple email template attachment records. The records can be filtered and paged according to the respective parameters. Only attachments from email templates that the user has permission to view will be returned, respecting template visibility and sharing settings.',
	},
	'emailTemplates.create': {
		riskLevel: 'write',
		description: 'Create a new personal email template.',
	},
	'emailTemplates.findMissingTags': {
		riskLevel: 'read',
		description:
			'Requests a check of the template for missed tags. Returns a list of missed tags.',
	},
	'emailTemplates.get': {
		riskLevel: 'read',
		description: 'Fetches an email template, by ID only.',
	},
	'emailTemplates.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple email template records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'emailTemplates.update': {
		riskLevel: 'write',
		description: 'Update a personal email template.',
	},
	'emails.get': {
		riskLevel: 'read',
		description: 'Fetches an email, by ID only.',
	},
	'emails.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple email records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'externalConfigurations.create': {
		riskLevel: 'write',
		description:
			'Creates a configuration. Valid object types are: people, users, accounts, and opportunities. Learn more about External ID configurations [here](https://developers.salesloft.com/docs/platform/guides/mapping-external-identifiers/).',
	},
	'externalConfigurations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a configuration, specified by id.',
	},
	'externalConfigurations.list': {
		riskLevel: 'read',
		description: 'Returns all configurations for a team.',
	},
	'externalEmails.create': {
		riskLevel: 'write',
		description:
			"Creates an external email object. Use of this endpoint requires a token with the 'external_emails:create' scope.",
	},
	'externalIds.deleteOpportunity': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft deletes the opportunity mapped to the external id (guides/import-opportunities).',
	},
	'externalIds.list': {
		riskLevel: 'read',
		description:
			'Returns the Salesloft records mapped to the given external ids, resolving each external id to its Salesloft record (guides/mapping-external-identifiers, Public API Proxy).',
	},
	'externalIds.upsert': {
		riskLevel: 'destructive',
		description:
			"Creates or updates a person, account or opportunity by its external id: when a mapping for the external id exists Salesloft runs the record's update with this body, otherwise it maps the external id and runs the record's create. Users are not supported. Opportunities are created this way only (guides/import-opportunities); an opportunity needs `account_id`. Runs the record's create or update with the body as sent, so `do_not_contact: false` can lift an opt-out.",
	},
	'externalMappings.create': {
		riskLevel: 'write',
		description:
			'Creates a mapping. Valid object types are: people, users, accounts, and opportunities. Learn more about External ID mappings [here](https://developers.salesloft.com/docs/platform/guides/mapping-external-identifiers/).',
	},
	'externalMappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a mapping, specified by id.',
	},
	'externalMappings.list': {
		riskLevel: 'read',
		description:
			'Returns all mappings for a team, paginated and filtered by the date.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			"Creates a group. Groups decide which teammates' records a user can see.",
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Group by ID.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Fetches a group, by ID only.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple group records. The records can be filtered, and sorted according to the respective parameters.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			"Updates a group by ID. Groups decide which teammates' records a user can see.",
	},
	'imports.create': {
		riskLevel: 'write',
		description:
			'Creates an import: a named group that people added with its `import_id` belong to, owned by `user_id`.',
	},
	'imports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an import, by ID only. The associated people can be deleted as part of the deletion process. Admin users can access imports for the entire team, but non-admin users can only access their own imports. With undo=all the import's people are deleted too, even when other imports hold them; undo=single deletes only the people this import alone holds.",
	},
	'imports.get': {
		riskLevel: 'read',
		description:
			'Fetches an import, by ID only. Admin users can access imports for the entire team, but non-admin users can only access their own imports.',
	},
	'imports.list': {
		riskLevel: 'read',
		description: 'Fetches multiple imports.',
	},
	'imports.update': {
		riskLevel: 'write',
		description:
			'Updates an import, by ID only. Admin users can access imports for the entire team, but non-admin users can only access their own imports.',
	},
	'liveFeedItems.create': {
		riskLevel: 'destructive',
		description:
			'Creates a live feed item that can be sent to users. May only be used by whitelisted Frontend Integrations with notifications:write, people:read, and accounts:read scopes. Reference the Salesloft App Directory and Frontend Integrations sections for additional details. Only Frontend Integrations Salesloft has allowed may call it. Salesloft puts the subject\'s name before `message`, so the message starts with the verb ("opened the pricing page."). Posts the message to the user\'s Live Feed.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			'Authenticated user information. This endpoint does not accept any parameters as it is represents your authenticated user. The "Users" resource provides user information for other users on the team.',
	},
	'meetingSettings.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple meeting setting records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'meetingSettings.update': {
		riskLevel: 'destructive',
		description:
			"Updates a meeting setting, by ID only. Can let teammates book on the user's behalf, double book the calendar or see the details of its events (`allow_booking_on_behalf`, `allow_event_overlap`, `share_event_detail`).",
	},
	'meetings.getRescheduleLink': {
		riskLevel: 'read',
		description:
			"Fetches a reschedule meeting link using the 'reschedule_guid' as a parameter in the URL path. For example, 'meetings/reschedule_links/a27659c0-058c-4732-928d-c3ad67670a99'.",
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple meeting records. The records can be filtered, paged, and sorted according to the respective parameters. Meetings resource is responsible for events created via the Salesloft platform using calendaring features. These events can relate to cadences, people, and accounts.',
	},
	'meetings.update': {
		riskLevel: 'write',
		description: 'Updates a meeting, by ID only.',
	},
	'mimeEmailPayloads.get': {
		riskLevel: 'read',
		description: 'Fetch the MIME content for email.',
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			'Creates a note on a person or account (`associated_with_type`, `associated_with_id`), optionally tied to a call, and synced to the CRM unless `skip_crm_sync`.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a note owned by authorized account. This operation is not reversible without contacting support. This operation can be called multiple times successfully.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Fetches a note, by ID only.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple note records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'notes.update': {
		riskLevel: 'write',
		description:
			'Updates a note. Any changes to the note or associated records will not reflect in your CRM.',
	},
	'ongoingActions.create': {
		riskLevel: 'write',
		description:
			'Creates an ongoing action. An ongoing action is an action that is not yet completed, but progress has been made towards the completion. The user should not need to do anything for an ongoing action to be completed. An ongoing action can be later completed by creating an activity. Ongoing actions are marked as status=pending_activity.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description:
			'Fetches a single Opportunity record. Returns Opportunity records synced from the CRM and created via API. To Create, Update and Delete opportunities, refer to this External Mapping guide [here](https://developer.salesloft.com/docs/platform/guides/import-opportunities/).',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'Lists multiple Opportunity records. Returns Opportunity records synced from the CRM and created via API. The records can be filtered, paged, and sorted using the parameters below and external ID parameters. To Create, Update and Delete opportunities, refer to this External Mapping guide [here](https://developer.salesloft.com/docs/platform/guides/import-opportunities/).',
	},
	'opportunityPeople.create': {
		riskLevel: 'write',
		description:
			'Associates Salesloft people with opportunities. Use this endpoint to associate members of a buying group with opportunities.',
	},
	'opportunityPeople.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Opportunity and Person Association.',
	},
	'opportunityPeople.list': {
		riskLevel: 'read',
		description:
			'Lists associations between Salesloft people and opportunities that have been created by Salesloft or created via API.',
	},
	'opportunityStages.create': {
		riskLevel: 'write',
		description:
			'Creates an Opportunity Stage. Opportunities cannot be created without valid stages.',
	},
	'opportunityStages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Opportunity Stage.',
	},
	'opportunityStages.get': {
		riskLevel: 'read',
		description: 'Fetches a single Opportunity Stage.',
	},
	'opportunityStages.list': {
		riskLevel: 'read',
		description:
			'Lists Opportunity Stages synced from the CRM and created via API. The records can be filtered, paged, and sorted using the parameters below.',
	},
	'opportunityStages.update': {
		riskLevel: 'write',
		description: 'Updates an Opportunity Stage.',
	},
	'pendingEmails.list': {
		riskLevel: 'read',
		description:
			'Fetches a list of emails ready to be sent by an external email service. Only emails sent with an External Email Client will appear here.',
	},
	'pendingEmails.update': {
		riskLevel: 'write',
		description:
			'Updates the status of an email sent by an External Email Client. Does not affect lofted emails.',
	},
	'people.create': {
		riskLevel: 'destructive',
		description:
			'Creates a person. Either email_address or phone/last_name must be provided as a unique lookup on the team. Can lift an opt-out: `do_not_contact: false` lets reps call, email and add the person to cadences again, and `contact_restrictions` replaces the channels blocked for them (`eu_resident` sets the GDPR flag).',
	},
	'people.createTrackingParameter': {
		riskLevel: 'write',
		description:
			'Creates a Live Website Tracking parameter to identify a person.',
	},
	'people.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a person. This operation is not reversible without contacting support. This operation can be called multiple times successfully.',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Fetches a person, by ID only.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple person records. The records can be filtered, paged, and sorted according to the respective parameters. Filters that take a list also take `{_starts_with}` (at least 3 characters) or `{_not_in: [...]}` where the description says so.',
	},
	'people.update': {
		riskLevel: 'destructive',
		description:
			"Updates a person: email addresses, name, phones, title, location, owner, account, stage, tags and custom fields. Sending `tags` replaces all of the person's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps call, email and add the person to cadences again, and `contact_restrictions` replaces the channels blocked for them (`eu_resident` sets the GDPR flag).",
	},
	'people.upsert': {
		riskLevel: 'destructive',
		description:
			"Upserts a person record. The upsert_key dictates how the upsert will be performed. The create and update behavior is exactly the same as the individual create and update endpoints. Sending `tags` replaces all of the person's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps call, email and add the person to cadences again, and `contact_restrictions` replaces the channels blocked for them (`eu_resident` sets the GDPR flag).",
	},
	'personStages.create': {
		riskLevel: 'write',
		description: 'Creates a person stage.',
	},
	'personStages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a person stage. This operation is not reversible without contacting support. This operation can be called multiple times successfully.',
	},
	'personStages.get': {
		riskLevel: 'read',
		description: 'Fetches a person stage, by ID only.',
	},
	'personStages.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple person stage records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'personStages.update': {
		riskLevel: 'write',
		description: 'Updates a person stage.',
	},
	'phoneNumberAssignments.get': {
		riskLevel: 'read',
		description: 'Fetches a phone number assignment, by ID only.',
	},
	'phoneNumberAssignments.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple phone number assignment records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'phoneNumbers.getRecordingSettings': {
		riskLevel: 'read',
		description:
			'Fetches the recording status for a given phone number, based on Do Not Record and Recording Governance for your team. Phone number should be in E.164 format.',
	},
	'phoneNumbers.listCallerIds': {
		riskLevel: 'read',
		description:
			'Each entry is a possible caller ID match for the number. Multiple entries may be returned if the phone number is present on more than one person in the system. Phone number should be in E.164 format.',
	},
	'playRegistrations.create': {
		riskLevel: 'destructive',
		description:
			'Create a Salesloft Play for a registered Signal and coinciding indicator. Plays are rulesets that turn Salesloft Signals into action when certain criteria are met. A Play cannot be registered without a coinciding Signal registration. The Play will be executed when indicator(s) of an incoming Signal match indicator(s) in the Play. A Play runs automatically for every incoming signal whose indicators match.',
	},
	'playRegistrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Play Registration. Please note that Play Registrations which have been enabled can not be deleted.',
	},
	'playRegistrations.get': {
		riskLevel: 'read',
		description:
			'Fetch a Play Registration by ID. Please note that deleted Play Registrations cannot be shown.',
	},
	'playRegistrations.list': {
		riskLevel: 'read',
		description:
			'Fetches all Play Registrations created by owner of associated integration. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'playRegistrations.update': {
		riskLevel: 'destructive',
		description:
			'Salesloft Plays are rulesets that turn Salesloft Signals into action if and when certain criteria are met - when indicator(s) of an incoming Signal match indicator(s) of a previously configured Play registration. A Play registration must be associated to an existing Signal registration. Play registration properties that can be updated include: name, label, description, indicators, and attributes. Please note, a Play registration can not be updated after it has been globally installed. Changes when the Play runs automatically and what it does.',
	},
	'savedListViews.create': {
		riskLevel: 'write',
		description: 'Creates a saved list view.',
	},
	'savedListViews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a saved list view. This operation is not reversible without contacting support. This operation can be called multiple times successfully.',
	},
	'savedListViews.get': {
		riskLevel: 'read',
		description: 'Fetches a saved list view, by ID only.',
	},
	'savedListViews.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple saved list view records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'savedListViews.update': {
		riskLevel: 'write',
		description: 'Updates a saved list view.',
	},
	'signalRegistrations.create': {
		riskLevel: 'write',
		description:
			'Create a Signal Registration. For additional information on creating Signal Registrations, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals).',
	},
	'signalRegistrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Signal Registration For additional information on deleting a Signal Registration, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). Please note that Signal Registrations that are globally install can not be deleted.',
	},
	'signalRegistrations.get': {
		riskLevel: 'read',
		description:
			'Fetch a Signal Registration by ID. For additional information on Signal Registrations, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals).',
	},
	'signalRegistrations.list': {
		riskLevel: 'read',
		description: 'List all Signal Registrations for all Integrations.',
	},
	'signalRegistrations.update': {
		riskLevel: 'write',
		description:
			'Update a Signal Registration. For additional information on updating Signal Registrations, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals).',
	},
	'signals.create': {
		riskLevel: 'destructive',
		description:
			'Deliver a Signal to Salesloft. Signals must follow the structure defined on the Signal Registration. For additional information on sending Signals, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). A signal runs every Play registered for its indicators.',
	},
	'steps.get': {
		riskLevel: 'read',
		description: 'Fetches a step, by ID only.',
	},
	'steps.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple step records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'successes.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple success records. The records can be filtered, paged, and sorted according to the respective parameters.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Fetches a list of the tags used for a team. The records can be filtered, paged, and sorted according to the respective parameters. Tags can be applied to mulitple resource types.',
	},
	'tasks.bulkReschedule': {
		riskLevel: 'write',
		description: 'Reschedule many tasks in batch.',
	},
	'tasks.counts': {
		riskLevel: 'read',
		description: 'Fetches task counts data grouped by the task type.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			'Creates a task (a call, email or general to-do) for a user on a person, with a due date and an optional reminder.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a task. This operation is not reversible without contacting support.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Fetches a task, by ID only.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple task records. The records can be filtered, paged, and sorted according to the respective parameters. Tasks associated with cadence steps will not be returned in the response.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Updates a task: subject, type, due date, owner, reminder or description, or sets `current_state: completed` to complete it.',
	},
	'team.get': {
		riskLevel: 'read',
		description: 'Fetches the team of the authenticated user.',
	},
	'teamTemplateAttachments.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple team template attachment records. The records can be filtered and paged according to the respective parameters.',
	},
	'teamTemplates.create': {
		riskLevel: 'write',
		description: 'Create a new team email template.',
	},
	'teamTemplates.get': {
		riskLevel: 'read',
		description: 'Fetches a team template, by ID only.',
	},
	'teamTemplates.list': {
		riskLevel: 'read',
		description:
			'Fetches multiple team template records. The records can be filtered, paged, and sorted according to the respective parameters. Team templates are templates that are available team-wide. Admins may use team templates to create original content for the entire team, monitor version control to ensure templates are always up to date, and track template performance across the entire organization. All metrics on a team template reflect usage across the team; individual metrics can be found with the email_templates API endpoint.',
	},
	'teamTemplates.update': {
		riskLevel: 'write',
		description: 'Update a team email template.',
	},
	'transcriptions.get': {
		riskLevel: 'read',
		description: 'Fetches a Conversation Transcription.',
	},
	'transcriptions.getArtifact': {
		riskLevel: 'destructive',
		description:
			'Fetches a Conversation Transcription Artifact. Answers a signed URL to the full transcript that works for anyone holding it until it expires.',
	},
	'transcriptions.list': {
		riskLevel: 'read',
		description: 'List Conversation Transcriptions.',
	},
	'transcriptions.listSentences': {
		riskLevel: 'read',
		description: "Fetches a Conversation Transcription's sentence data.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Fetches a user on the team: id, guid, display name and the email the user signs in with.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Non Admin: Lists only your user, or all on team depending on group visibility policy Team Admin: Lists users associated with your team.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Updates a user. Changes a user's active status, role, group and seat package.",
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Creates a webhook subscription. Visit the webhooks page (https://developers.salesloft.com/docs/platform/webhooks) for additional details and a list of available webhooks. Request must be made with a valid Oauth token or API key. Scope requirements for this endpoint vary based on what 'event_type' you are requesting to subscribe to. Visit the webhook event types page (https://developers.salesloft.com/docs/platform/webhooks/event-types) for a list of available event types and their required scopes. Sends Salesloft events to the given URL.",
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a webhook subscription. This operation is not reversible without contacting support. This operation can be called multiple times successfully.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description: 'Fetches a webhook subscription, by ID only.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			"Fetches all of the customer's webhook subscriptions for your application.",
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			"Updates a webhook subscription. Request must be made with a valid Oauth token or API key. Turns the delivery of Salesloft events to the subscription's URL on or off.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof salesloftEndpointsNested
>;
