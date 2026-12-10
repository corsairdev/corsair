// Generated with endpoints/operation-types.ts from Pylon's OpenAPI spec:
// one entry per operation in pylon-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pylonSchemaEntry } from './openapi-schema';
import { createPylonOperation as op } from './operations';

export const pylonEndpointsNested = {
	accountActivities: {
		create: op('accountActivities.create'),
		list: op('accountActivities.list'),
		listEmails: op('accountActivities.listEmails'),
	},
	accountFiles: {
		list: op('accountFiles.list'),
		upload: op('accountFiles.upload'),
	},
	accountHighlights: {
		create: op('accountHighlights.create'),
		delete: op('accountHighlights.delete'),
		update: op('accountHighlights.update'),
	},
	accountNotebooks: {
		createNote: op('accountNotebooks.createNote'),
		listNotes: op('accountNotebooks.listNotes'),
	},
	accountRelationships: {
		create: op('accountRelationships.create'),
		delete: op('accountRelationships.delete'),
		list: op('accountRelationships.list'),
	},
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		merge: op('accounts.merge'),
		search: op('accounts.search'),
		update: op('accounts.update'),
		updateMany: op('accounts.updateMany'),
	},
	activityTypes: {
		list: op('activityTypes.list'),
	},
	articleFeedback: {
		list: op('articleFeedback.list'),
	},
	articles: {
		create: op('articles.create'),
		delete: op('articles.delete'),
		get: op('articles.get'),
		list: op('articles.list'),
		requestReview: op('articles.requestReview'),
		update: op('articles.update'),
	},
	attachments: {
		create: op('attachments.create'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
		search: op('auditLogs.search'),
	},
	broadcasts: {
		createDraft: op('broadcasts.createDraft'),
		get: op('broadcasts.get'),
	},
	callRecordings: {
		create: op('callRecordings.create'),
		delete: op('callRecordings.delete'),
		get: op('callRecordings.get'),
		search: op('callRecordings.search'),
		update: op('callRecordings.update'),
	},
	collections: {
		create: op('collections.create'),
		delete: op('collections.delete'),
		get: op('collections.get'),
		list: op('collections.list'),
		update: op('collections.update'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		merge: op('contacts.merge'),
		search: op('contacts.search'),
		sendPortalInvitation: op('contacts.sendPortalInvitation'),
		update: op('contacts.update'),
	},
	customFields: {
		create: op('customFields.create'),
		createSelectOption: op('customFields.createSelectOption'),
		deleteSelectOption: op('customFields.deleteSelectOption'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
		updateSelectOption: op('customFields.updateSelectOption'),
	},
	customObjects: {
		create: op('customObjects.create'),
		delete: op('customObjects.delete'),
		get: op('customObjects.get'),
		list: op('customObjects.list'),
		search: op('customObjects.search'),
		update: op('customObjects.update'),
		updateMany: op('customObjects.updateMany'),
	},
	emailSuppressions: {
		delete: op('emailSuppressions.delete'),
		list: op('emailSuppressions.list'),
	},
	featureRequests: {
		addEvidence: op('featureRequests.addEvidence'),
		create: op('featureRequests.create'),
		delete: op('featureRequests.delete'),
		get: op('featureRequests.get'),
		linkExternalIssue: op('featureRequests.linkExternalIssue'),
		merge: op('featureRequests.merge'),
		search: op('featureRequests.search'),
		setPortalVisibility: op('featureRequests.setPortalVisibility'),
		update: op('featureRequests.update'),
	},
	issueGroups: {
		addChildren: op('issueGroups.addChildren'),
		create: op('issueGroups.create'),
		removeChild: op('issueGroups.removeChild'),
	},
	issueStatuses: {
		list: op('issueStatuses.list'),
	},
	issues: {
		create: op('issues.create'),
		createAiResponse: op('issues.createAiResponse'),
		createNote: op('issues.createNote'),
		createThread: op('issues.createThread'),
		delete: op('issues.delete'),
		get: op('issues.get'),
		linkExternalIncident: op('issues.linkExternalIncident'),
		linkExternalIssues: op('issues.linkExternalIssues'),
		list: op('issues.list'),
		listFollowers: op('issues.listFollowers'),
		listSurveyResponses: op('issues.listSurveyResponses'),
		listThreads: op('issues.listThreads'),
		listVoiceCalls: op('issues.listVoiceCalls'),
		markSpam: op('issues.markSpam'),
		merge: op('issues.merge'),
		reply: op('issues.reply'),
		saveDraftReply: op('issues.saveDraftReply'),
		search: op('issues.search'),
		snooze: op('issues.snooze'),
		update: op('issues.update'),
		updateFollowers: op('issues.updateFollowers'),
		updateMany: op('issues.updateMany'),
	},
	knowledgeBaseThemes: {
		get: op('knowledgeBaseThemes.get'),
		publish: op('knowledgeBaseThemes.publish'),
		updateDraft: op('knowledgeBaseThemes.updateDraft'),
	},
	knowledgeBases: {
		get: op('knowledgeBases.get'),
		list: op('knowledgeBases.list'),
	},
	macroGroups: {
		list: op('macroGroups.list'),
	},
	macros: {
		create: op('macros.create'),
		delete: op('macros.delete'),
		get: op('macros.get'),
		list: op('macros.list'),
		update: op('macros.update'),
	},
	me: {
		get: op('me.get'),
	},
	messages: {
		addReaction: op('messages.addReaction'),
		delete: op('messages.delete'),
		get: op('messages.get'),
		list: op('messages.list'),
		redact: op('messages.redact'),
		removeReaction: op('messages.removeReaction'),
		update: op('messages.update'),
	},
	milestones: {
		create: op('milestones.create'),
		delete: op('milestones.delete'),
		get: op('milestones.get'),
		search: op('milestones.search'),
		update: op('milestones.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		search: op('projects.search'),
		update: op('projects.update'),
	},
	routeRedirects: {
		create: op('routeRedirects.create'),
		delete: op('routeRedirects.delete'),
		list: op('routeRedirects.list'),
	},
	surveys: {
		get: op('surveys.get'),
		list: op('surveys.list'),
		listResponses: op('surveys.listResponses'),
		search: op('surveys.search'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		search: op('tags.search'),
		update: op('tags.update'),
	},
	taskComments: {
		create: op('taskComments.create'),
		delete: op('taskComments.delete'),
		list: op('taskComments.list'),
		update: op('taskComments.update'),
	},
	taskStatuses: {
		list: op('taskStatuses.list'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		linkExternalIssue: op('tasks.linkExternalIssue'),
		linkIssue: op('tasks.linkIssue'),
		list: op('tasks.list'),
		search: op('tasks.search'),
		update: op('tasks.update'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		update: op('teams.update'),
	},
	ticketForms: {
		get: op('ticketForms.get'),
		list: op('ticketForms.list'),
		submit: op('ticketForms.submit'),
	},
	trainingData: {
		create: op('trainingData.create'),
		deleteDocuments: op('trainingData.deleteDocuments'),
		get: op('trainingData.get'),
		list: op('trainingData.list'),
		uploadContent: op('trainingData.uploadContent'),
		uploadFiles: op('trainingData.uploadFiles'),
	},
	userRoles: {
		list: op('userRoles.list'),
	},
	userStatuses: {
		list: op('userStatuses.list'),
	},
	users: {
		get: op('users.get'),
		invite: op('users.invite'),
		list: op('users.list'),
		search: op('users.search'),
		update: op('users.update'),
	},
} as const;

export const pylonEndpointSchemas = {
	'accountActivities.create': pylonSchemaEntry('accountActivities.create'),
	'accountActivities.list': pylonSchemaEntry('accountActivities.list'),
	'accountActivities.listEmails': pylonSchemaEntry(
		'accountActivities.listEmails',
	),
	'accountFiles.list': pylonSchemaEntry('accountFiles.list'),
	'accountFiles.upload': pylonSchemaEntry('accountFiles.upload'),
	'accountHighlights.create': pylonSchemaEntry('accountHighlights.create'),
	'accountHighlights.delete': pylonSchemaEntry('accountHighlights.delete'),
	'accountHighlights.update': pylonSchemaEntry('accountHighlights.update'),
	'accountNotebooks.createNote': pylonSchemaEntry(
		'accountNotebooks.createNote',
	),
	'accountNotebooks.listNotes': pylonSchemaEntry('accountNotebooks.listNotes'),
	'accountRelationships.create': pylonSchemaEntry(
		'accountRelationships.create',
	),
	'accountRelationships.delete': pylonSchemaEntry(
		'accountRelationships.delete',
	),
	'accountRelationships.list': pylonSchemaEntry('accountRelationships.list'),
	'accounts.create': pylonSchemaEntry('accounts.create'),
	'accounts.delete': pylonSchemaEntry('accounts.delete'),
	'accounts.get': pylonSchemaEntry('accounts.get'),
	'accounts.list': pylonSchemaEntry('accounts.list'),
	'accounts.merge': pylonSchemaEntry('accounts.merge'),
	'accounts.search': pylonSchemaEntry('accounts.search'),
	'accounts.update': pylonSchemaEntry('accounts.update'),
	'accounts.updateMany': pylonSchemaEntry('accounts.updateMany'),
	'activityTypes.list': pylonSchemaEntry('activityTypes.list'),
	'articleFeedback.list': pylonSchemaEntry('articleFeedback.list'),
	'articles.create': pylonSchemaEntry('articles.create'),
	'articles.delete': pylonSchemaEntry('articles.delete'),
	'articles.get': pylonSchemaEntry('articles.get'),
	'articles.list': pylonSchemaEntry('articles.list'),
	'articles.requestReview': pylonSchemaEntry('articles.requestReview'),
	'articles.update': pylonSchemaEntry('articles.update'),
	'attachments.create': pylonSchemaEntry('attachments.create'),
	'auditLogs.list': pylonSchemaEntry('auditLogs.list'),
	'auditLogs.search': pylonSchemaEntry('auditLogs.search'),
	'broadcasts.createDraft': pylonSchemaEntry('broadcasts.createDraft'),
	'broadcasts.get': pylonSchemaEntry('broadcasts.get'),
	'callRecordings.create': pylonSchemaEntry('callRecordings.create'),
	'callRecordings.delete': pylonSchemaEntry('callRecordings.delete'),
	'callRecordings.get': pylonSchemaEntry('callRecordings.get'),
	'callRecordings.search': pylonSchemaEntry('callRecordings.search'),
	'callRecordings.update': pylonSchemaEntry('callRecordings.update'),
	'collections.create': pylonSchemaEntry('collections.create'),
	'collections.delete': pylonSchemaEntry('collections.delete'),
	'collections.get': pylonSchemaEntry('collections.get'),
	'collections.list': pylonSchemaEntry('collections.list'),
	'collections.update': pylonSchemaEntry('collections.update'),
	'contacts.create': pylonSchemaEntry('contacts.create'),
	'contacts.delete': pylonSchemaEntry('contacts.delete'),
	'contacts.get': pylonSchemaEntry('contacts.get'),
	'contacts.list': pylonSchemaEntry('contacts.list'),
	'contacts.merge': pylonSchemaEntry('contacts.merge'),
	'contacts.search': pylonSchemaEntry('contacts.search'),
	'contacts.sendPortalInvitation': pylonSchemaEntry(
		'contacts.sendPortalInvitation',
	),
	'contacts.update': pylonSchemaEntry('contacts.update'),
	'customFields.create': pylonSchemaEntry('customFields.create'),
	'customFields.createSelectOption': pylonSchemaEntry(
		'customFields.createSelectOption',
	),
	'customFields.deleteSelectOption': pylonSchemaEntry(
		'customFields.deleteSelectOption',
	),
	'customFields.get': pylonSchemaEntry('customFields.get'),
	'customFields.list': pylonSchemaEntry('customFields.list'),
	'customFields.update': pylonSchemaEntry('customFields.update'),
	'customFields.updateSelectOption': pylonSchemaEntry(
		'customFields.updateSelectOption',
	),
	'customObjects.create': pylonSchemaEntry('customObjects.create'),
	'customObjects.delete': pylonSchemaEntry('customObjects.delete'),
	'customObjects.get': pylonSchemaEntry('customObjects.get'),
	'customObjects.list': pylonSchemaEntry('customObjects.list'),
	'customObjects.search': pylonSchemaEntry('customObjects.search'),
	'customObjects.update': pylonSchemaEntry('customObjects.update'),
	'customObjects.updateMany': pylonSchemaEntry('customObjects.updateMany'),
	'emailSuppressions.delete': pylonSchemaEntry('emailSuppressions.delete'),
	'emailSuppressions.list': pylonSchemaEntry('emailSuppressions.list'),
	'featureRequests.addEvidence': pylonSchemaEntry(
		'featureRequests.addEvidence',
	),
	'featureRequests.create': pylonSchemaEntry('featureRequests.create'),
	'featureRequests.delete': pylonSchemaEntry('featureRequests.delete'),
	'featureRequests.get': pylonSchemaEntry('featureRequests.get'),
	'featureRequests.linkExternalIssue': pylonSchemaEntry(
		'featureRequests.linkExternalIssue',
	),
	'featureRequests.merge': pylonSchemaEntry('featureRequests.merge'),
	'featureRequests.search': pylonSchemaEntry('featureRequests.search'),
	'featureRequests.setPortalVisibility': pylonSchemaEntry(
		'featureRequests.setPortalVisibility',
	),
	'featureRequests.update': pylonSchemaEntry('featureRequests.update'),
	'issueGroups.addChildren': pylonSchemaEntry('issueGroups.addChildren'),
	'issueGroups.create': pylonSchemaEntry('issueGroups.create'),
	'issueGroups.removeChild': pylonSchemaEntry('issueGroups.removeChild'),
	'issueStatuses.list': pylonSchemaEntry('issueStatuses.list'),
	'issues.create': pylonSchemaEntry('issues.create'),
	'issues.createAiResponse': pylonSchemaEntry('issues.createAiResponse'),
	'issues.createNote': pylonSchemaEntry('issues.createNote'),
	'issues.createThread': pylonSchemaEntry('issues.createThread'),
	'issues.delete': pylonSchemaEntry('issues.delete'),
	'issues.get': pylonSchemaEntry('issues.get'),
	'issues.linkExternalIncident': pylonSchemaEntry(
		'issues.linkExternalIncident',
	),
	'issues.linkExternalIssues': pylonSchemaEntry('issues.linkExternalIssues'),
	'issues.list': pylonSchemaEntry('issues.list'),
	'issues.listFollowers': pylonSchemaEntry('issues.listFollowers'),
	'issues.listSurveyResponses': pylonSchemaEntry('issues.listSurveyResponses'),
	'issues.listThreads': pylonSchemaEntry('issues.listThreads'),
	'issues.listVoiceCalls': pylonSchemaEntry('issues.listVoiceCalls'),
	'issues.markSpam': pylonSchemaEntry('issues.markSpam'),
	'issues.merge': pylonSchemaEntry('issues.merge'),
	'issues.reply': pylonSchemaEntry('issues.reply'),
	'issues.saveDraftReply': pylonSchemaEntry('issues.saveDraftReply'),
	'issues.search': pylonSchemaEntry('issues.search'),
	'issues.snooze': pylonSchemaEntry('issues.snooze'),
	'issues.update': pylonSchemaEntry('issues.update'),
	'issues.updateFollowers': pylonSchemaEntry('issues.updateFollowers'),
	'issues.updateMany': pylonSchemaEntry('issues.updateMany'),
	'knowledgeBaseThemes.get': pylonSchemaEntry('knowledgeBaseThemes.get'),
	'knowledgeBaseThemes.publish': pylonSchemaEntry(
		'knowledgeBaseThemes.publish',
	),
	'knowledgeBaseThemes.updateDraft': pylonSchemaEntry(
		'knowledgeBaseThemes.updateDraft',
	),
	'knowledgeBases.get': pylonSchemaEntry('knowledgeBases.get'),
	'knowledgeBases.list': pylonSchemaEntry('knowledgeBases.list'),
	'macroGroups.list': pylonSchemaEntry('macroGroups.list'),
	'macros.create': pylonSchemaEntry('macros.create'),
	'macros.delete': pylonSchemaEntry('macros.delete'),
	'macros.get': pylonSchemaEntry('macros.get'),
	'macros.list': pylonSchemaEntry('macros.list'),
	'macros.update': pylonSchemaEntry('macros.update'),
	'me.get': pylonSchemaEntry('me.get'),
	'messages.addReaction': pylonSchemaEntry('messages.addReaction'),
	'messages.delete': pylonSchemaEntry('messages.delete'),
	'messages.get': pylonSchemaEntry('messages.get'),
	'messages.list': pylonSchemaEntry('messages.list'),
	'messages.redact': pylonSchemaEntry('messages.redact'),
	'messages.removeReaction': pylonSchemaEntry('messages.removeReaction'),
	'messages.update': pylonSchemaEntry('messages.update'),
	'milestones.create': pylonSchemaEntry('milestones.create'),
	'milestones.delete': pylonSchemaEntry('milestones.delete'),
	'milestones.get': pylonSchemaEntry('milestones.get'),
	'milestones.search': pylonSchemaEntry('milestones.search'),
	'milestones.update': pylonSchemaEntry('milestones.update'),
	'projects.create': pylonSchemaEntry('projects.create'),
	'projects.delete': pylonSchemaEntry('projects.delete'),
	'projects.get': pylonSchemaEntry('projects.get'),
	'projects.search': pylonSchemaEntry('projects.search'),
	'projects.update': pylonSchemaEntry('projects.update'),
	'routeRedirects.create': pylonSchemaEntry('routeRedirects.create'),
	'routeRedirects.delete': pylonSchemaEntry('routeRedirects.delete'),
	'routeRedirects.list': pylonSchemaEntry('routeRedirects.list'),
	'surveys.get': pylonSchemaEntry('surveys.get'),
	'surveys.list': pylonSchemaEntry('surveys.list'),
	'surveys.listResponses': pylonSchemaEntry('surveys.listResponses'),
	'surveys.search': pylonSchemaEntry('surveys.search'),
	'tags.create': pylonSchemaEntry('tags.create'),
	'tags.delete': pylonSchemaEntry('tags.delete'),
	'tags.get': pylonSchemaEntry('tags.get'),
	'tags.list': pylonSchemaEntry('tags.list'),
	'tags.search': pylonSchemaEntry('tags.search'),
	'tags.update': pylonSchemaEntry('tags.update'),
	'taskComments.create': pylonSchemaEntry('taskComments.create'),
	'taskComments.delete': pylonSchemaEntry('taskComments.delete'),
	'taskComments.list': pylonSchemaEntry('taskComments.list'),
	'taskComments.update': pylonSchemaEntry('taskComments.update'),
	'taskStatuses.list': pylonSchemaEntry('taskStatuses.list'),
	'tasks.create': pylonSchemaEntry('tasks.create'),
	'tasks.delete': pylonSchemaEntry('tasks.delete'),
	'tasks.get': pylonSchemaEntry('tasks.get'),
	'tasks.linkExternalIssue': pylonSchemaEntry('tasks.linkExternalIssue'),
	'tasks.linkIssue': pylonSchemaEntry('tasks.linkIssue'),
	'tasks.list': pylonSchemaEntry('tasks.list'),
	'tasks.search': pylonSchemaEntry('tasks.search'),
	'tasks.update': pylonSchemaEntry('tasks.update'),
	'teams.create': pylonSchemaEntry('teams.create'),
	'teams.delete': pylonSchemaEntry('teams.delete'),
	'teams.get': pylonSchemaEntry('teams.get'),
	'teams.list': pylonSchemaEntry('teams.list'),
	'teams.update': pylonSchemaEntry('teams.update'),
	'ticketForms.get': pylonSchemaEntry('ticketForms.get'),
	'ticketForms.list': pylonSchemaEntry('ticketForms.list'),
	'ticketForms.submit': pylonSchemaEntry('ticketForms.submit'),
	'trainingData.create': pylonSchemaEntry('trainingData.create'),
	'trainingData.deleteDocuments': pylonSchemaEntry(
		'trainingData.deleteDocuments',
	),
	'trainingData.get': pylonSchemaEntry('trainingData.get'),
	'trainingData.list': pylonSchemaEntry('trainingData.list'),
	'trainingData.uploadContent': pylonSchemaEntry('trainingData.uploadContent'),
	'trainingData.uploadFiles': pylonSchemaEntry('trainingData.uploadFiles'),
	'userRoles.list': pylonSchemaEntry('userRoles.list'),
	'userStatuses.list': pylonSchemaEntry('userStatuses.list'),
	'users.get': pylonSchemaEntry('users.get'),
	'users.invite': pylonSchemaEntry('users.invite'),
	'users.list': pylonSchemaEntry('users.list'),
	'users.search': pylonSchemaEntry('users.search'),
	'users.update': pylonSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof pylonEndpointsNested>;

export const pylonEndpointMeta = {
	'accountActivities.create': {
		riskLevel: 'write',
		description:
			'Create a new activity for an account. The {id} parameter accepts either: Internal account ID (UUID format) External ID (any string format). Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountActivities.list': {
		riskLevel: 'read',
		description:
			'Get custom activities for an account. Returns custom activities for the specified account, ordered from newest to oldest. The {id} parameter accepts either: Internal account ID (UUID format) External ID (any string format). Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accountActivities.listEmails': {
		riskLevel: 'read',
		description:
			'Get email activities for an account. Returns email threads synced to the specified account from connected Gmail and Outlook inboxes, ordered by their latest email from newest to oldest. The {id} parameter accepts either: Internal account ID (UUID format) External ID (any string format). Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountFiles.list': {
		riskLevel: 'read',
		description:
			"Get an account's files. Returns the files uploaded to an account, newest first, by account ID or external ID. Pylon allows 300 requests per minute to this route for the whole organization.",
	},
	'accountFiles.upload': {
		riskLevel: 'destructive',
		description:
			'Upload files to an account. Uploads one or more files to an account by ID or external ID. It uploads files to the account. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'accountHighlights.create': {
		riskLevel: 'write',
		description:
			'Create an account highlight. Creates a new highlight on an account. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'accountHighlights.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an account highlight. Permanently deletes an account highlight by ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountHighlights.update': {
		riskLevel: 'write',
		description:
			'Update an account highlight. Updates an existing account highlight. Only provided fields are modified. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountNotebooks.createNote': {
		riskLevel: 'write',
		description:
			'Append a note to an account notebook block. Creates a note in a specific Notes block in an account notebook. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountNotebooks.listNotes': {
		riskLevel: 'read',
		description:
			'Get notes from an account notebook block. Returns notes from a specific Notes block in an account notebook. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accountRelationships.create': {
		riskLevel: 'write',
		description:
			'Create an account relationship. Creates a parent or partner relationship for the account in the URL. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountRelationships.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an account relationship. Deletes an account relationship by ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accountRelationships.list': {
		riskLevel: 'read',
		description:
			'Get account relationships. Returns the parent-child and partner-client relationships where the account is the child or client. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accounts.create': {
		riskLevel: 'write',
		description:
			'Create a new account. Creates a new account with the specified name and optional metadata. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing account. Permanently deletes an account by ID or external ID. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Get an account by its ID or external ID. Returns a single account by ID or external ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of accounts. Returns a paginated list of accounts for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accounts.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merge accounts. Merges one or more accounts into a surviving account. Issues, contacts, opportunities, domains, channels, external IDs, and other associated data are transferred to the surviving account. Tags and custom field values of the merged accounts are not transferred. The merged accounts are permanently deleted. This cannot be undone. Accounts are merged sequentially, each in its own transaction; if a merge fails partway through, accounts already merged are not restored. The merged accounts are folded into the target account; Pylon has no unmerge. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'accounts.search': {
		riskLevel: 'read',
		description:
			'Search for accounts by a given filter. Optionally pass `search_text` for fuzzy matching. Results are intersected with any provided filter. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing account. Updates an existing account by ID or external ID. Only provided fields are modified. `channels` and `subaccount_ids` replace the lists: channels left out are unlinked from the account (their messages stop going to it) and subaccounts left out are detached. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'accounts.updateMany': {
		riskLevel: 'write',
		description:
			'Update multiple accounts. Updates multiple accounts in a single request. Only provided fields are modified. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'activityTypes.list': {
		riskLevel: 'read',
		description:
			'Get custom activity types. Returns all custom activity type definitions for the organization. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'articleFeedback.list': {
		riskLevel: 'read',
		description:
			'Get article feedback. Returns a paginated list of knowledge base article feedback for the organization. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'articles.create': {
		riskLevel: 'destructive',
		description:
			'Create an article. Creates a new article within a knowledge base. With `is_published` the article goes live on the knowledge base. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'articles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an article. Permanently deletes an article from the knowledge base. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'articles.get': {
		riskLevel: 'read',
		description:
			'Get an article by its ID. Returns a single article by ID within the specified knowledge base. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'articles.list': {
		riskLevel: 'read',
		description:
			'Get all articles in a knowledge base. Returns a paginated list of articles for the specified knowledge base. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'articles.requestReview': {
		riskLevel: 'destructive',
		description:
			"Request review on an article. Requests human and/or AI review on the article's current draft version. At least one of `reviewer_user_ids` or `request_ai_review` must be provided. The article must have an unpublished current version. Requesting AI review requires the organization to have AI article review enabled. Pylon notifies the reviewers. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'articles.update': {
		riskLevel: 'destructive',
		description:
			'Update an article. Updates an existing article. Only provided fields are modified. With `is_published` or `publish_updated_body_html` the change goes live on the knowledge base. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'attachments.create': {
		riskLevel: 'destructive',
		description:
			'Create an attachment. Uploads a file as an attachment. Send either `file` or `file_url` (`file` takes precedence if both are sent); one file per request. Executable and script files are rejected. The returned `url` is a signed link; pass it in `attachment_urls` when creating issues or messages. Files up to 100 MB (104,857,600 bytes) are supported. Larger files may be rejected and should be shared using an externally hosted link. This applies to direct uploads and files fetched through file_url. Downstream delivery channels may impose smaller limits. It uploads the file to Pylon and returns a signed link to it. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'Get a list of audit logs. Returns a paginated list of audit log entries for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'auditLogs.search': {
		riskLevel: 'read',
		description:
			'Search audit log entries with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Returns a filtered, paginated list of audit log entries for the organization. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'broadcasts.createDraft': {
		riskLevel: 'write',
		description:
			'Create a broadcast draft. Saves a one-off email or channel broadcast for a teammate to review and send in Pylon. This endpoint never schedules, sends, or posts previews. Recipient selection uses explicit contact or account IDs; filters and saved audiences are not supported. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'broadcasts.get': {
		riskLevel: 'read',
		description:
			'Get a broadcast. Returns a broadcast summary in any lifecycle state. Recurring/series steps, branching, enrollment rules, and dynamic audience rules are not exposed. Explicit recipient IDs and the parent message are not a complete campaign definition. This endpoint never modifies or sends a broadcast. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'callRecordings.create': {
		riskLevel: 'destructive',
		description:
			"Create a call recording. Creates a call recording from your own call recorder. Set app_type to `custom_call_recorder`; the Custom Call Recorder integration must be enabled for your organization, or the request returns 400. start_time, end_time, and at least one call_recording_messages entry are required. Every speaker_email must appear in participant_emails or match primary_user_email. The recording is linked to account_id if provided, otherwise to an account matched from the participant emails. Reusing a recording_id returns the existing recording unchanged. It stores a call's transcript and participants' email addresses in Pylon. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'callRecordings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a call recording. Permanently deletes a call recording by its Pylon ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'callRecordings.get': {
		riskLevel: 'read',
		description:
			'Get a call recording by its ID. Returns a single call recording by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'callRecordings.search': {
		riskLevel: 'read',
		description:
			'Search call recordings with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'callRecordings.update': {
		riskLevel: 'write',
		description:
			'Update a call recording. Updates a call recording by ID. Only provided fields are modified. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'collections.create': {
		riskLevel: 'destructive',
		description:
			'Create a collection. Creates a new collection within a knowledge base. `visibility_config.visibility` `public` puts the collection and its articles on the public knowledge base, and `ai_agent_access` sets which AI agents answer from it. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a collection. Permanently deletes a collection and all articles within it from the knowledge base. Nested collections and their articles are also deleted. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			'Get a collection by its ID. Returns a single collection by ID within the specified knowledge base. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			'Get all collections in a knowledge base. Returns all collections for the specified knowledge base. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'collections.update': {
		riskLevel: 'destructive',
		description:
			'Update a collection. Updates an existing collection. Only provided fields are modified. `visibility_config.visibility` `public` puts the collection and its articles on the public knowledge base, and `ai_agent_access` sets which AI agents answer from it. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			"Create a new contact. Creates a new contact with the specified email and optional metadata. `portal_role` sets what the contact can see in the customer portal (the portal's default role when left out). Pylon allows 300 requests per minute to this route for the whole organization.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a contact by its ID or external ID. Permanently deletes a contact by ID or external ID. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Get a contact by its ID or external ID. Returns a single contact by ID or external ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Get all contacts. Returns a paginated list of contacts for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'contacts.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Merge contacts. Merges a contact into a surviving contact. Both contacts must belong to the same account, unless the merged contact has no account, in which case it is first moved to the surviving contact's account. Issues, emails, phone numbers, survey responses, and other associated data are then transferred to the surviving contact, and the merged contact is permanently deleted. This cannot be undone. The merged contact is folded into the target contact; Pylon has no unmerge. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Search contacts with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'contacts.sendPortalInvitation': {
		riskLevel: 'destructive',
		description:
			"Send a customer portal invitation. Sends or resends a portal invitation to the contact's primary email. The portal must be enabled and the contact must already have portal access. Does not change the contact's role. Requires customer portal settings write permission and write access to the contact's primary account, if any. Each successful call requests another invitation; success does not guarantee email delivery. Pylon emails the contact an invitation to the customer portal. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			'Update a contact by its ID or external ID. Updates a contact by ID or external ID. Only provided fields are modified. `portal_role` changes what the contact can see in the customer portal. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'customFields.create': {
		riskLevel: 'destructive',
		description:
			'Create a custom field. Creates a new custom field definition for the specified object type. With `is_ai_enabled` (always on for `web_research` fields) Pylon AI fills the field on every record of the object type, now and as records change. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customFields.createSelectOption': {
		riskLevel: 'write',
		description:
			'Create a custom field select option. Adds an option to a select or multiselect custom field. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customFields.deleteSelectOption': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom field select option. Deletes an option and asynchronously clears it from affected objects. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'Get a custom field by its ID. Returns a single custom field definition by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Get all custom fields. Returns all custom field definitions for the specified object type. Use `slug` (and `select_metadata.options[].slug` for option values) in API writes and filters. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'customFields.update': {
		riskLevel: 'destructive',
		description:
			'Update a custom field. Updates a custom field definition. Only provided fields are modified. With `is_ai_enabled` Pylon AI fills the field on every record of the object type, now and as records change. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customFields.updateSelectOption': {
		riskLevel: 'write',
		description:
			"Update a custom field select option. Updates an option's slug, label, or AI description. Slug changes preserve existing values and migrate persisted filters. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'customObjects.create': {
		riskLevel: 'write',
		description:
			'Create a custom object. Creates a new custom object instance of the given type. To link the object to an account, pass the built-in Account relationship field in `custom_fields`: `{"name":"Example","custom_fields":{"account":{"value":"account_uuid"}}}`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom object. Deletes a custom object instance. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customObjects.get': {
		riskLevel: 'read',
		description:
			'Get a custom object. Returns a single custom object by ID, including its custom field values. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'customObjects.list': {
		riskLevel: 'read',
		description:
			'List custom objects. Returns paginated custom objects of the given type. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'customObjects.search': {
		riskLevel: 'read',
		description:
			'Search custom objects of a type with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customObjects.update': {
		riskLevel: 'write',
		description:
			'Update a custom object. Updates a custom object. Only provided fields are modified. To update the linked account, pass the built-in Account relationship field in `custom_fields`: `{"custom_fields":{"account":{"value":"account_uuid"}}}`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'customObjects.updateMany': {
		riskLevel: 'write',
		description:
			'Bulk update custom objects. Applies the same update to multiple custom objects of the given type in a single request. Pass between 1 and 100 IDs and the custom field values to set; only the provided fields are modified on each object. To update the linked account, pass the built-in Account relationship field in `custom_fields`: `{"ids":["object_uuid"],"custom_fields":{"account":{"value":"account_uuid"}}}`. To unset a field, pass its slug with an empty value. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'emailSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an email suppression. Removes the suppression so Pylon resumes sending email to the address. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'emailSuppressions.list': {
		riskLevel: 'read',
		description:
			'Get email suppressions. Returns the email addresses Pylon will not send to, most recently suppressed first. Pass `email` to check a single address; an empty `data` array means it is not suppressed. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'featureRequests.addEvidence': {
		riskLevel: 'write',
		description:
			'Link a customer account to a feature request. Creates a manual evidence record linking a customer account to a feature request. Repeated requests create separate evidence records. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'featureRequests.create': {
		riskLevel: 'destructive',
		description:
			'Create a feature request. Creates a new feature request. When should_auto_fetch_evidence is true, supporting evidence is automatically gathered and used to generate the description. With `should_auto_fetch_evidence` Pylon AI gathers evidence from issues and writes the description in the background. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'featureRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a feature request. Permanently deletes a feature request and its associated evidence. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'featureRequests.get': {
		riskLevel: 'read',
		description:
			'Get a feature request by ID. Returns a single feature request by ID. Optionally includes evidence items when fetch_evidence is true. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'featureRequests.linkExternalIssue': {
		riskLevel: 'write',
		description:
			'Link or unlink an external issue to/from a feature request. By default, links the external issue and creates a backlink to the feature request in the source system. To unlink it, set the operation field to "unlink". Repeating the same link request is a successful no-op. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'featureRequests.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merge feature requests. Merges one or more feature requests into a surviving feature request. Evidence and linked external issues are consolidated, and merged feature requests are archived. Merge requests that share a target should be sent serially. The merged feature requests are folded into the target; Pylon has no unmerge. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'featureRequests.search': {
		riskLevel: 'read',
		description:
			'Search or list feature requests. Returns feature requests matching the given criteria. Supports keyword search, status filtering, and pagination. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'featureRequests.setPortalVisibility': {
		riskLevel: 'destructive',
		description:
			'Set portal visibility for a feature request. Toggles portal visibility for a set of accounts on a feature request. Idempotent — adding already-visible accounts or removing already-hidden accounts is a no-op. Note: visibility only takes effect when the Feature Requests tab is enabled in portal settings. It shows or hides the feature request in the customer portal. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'featureRequests.update': {
		riskLevel: 'write',
		description:
			'Update a feature request. Updates an existing feature request. Only provided fields are modified. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issueGroups.addChildren': {
		riskLevel: 'write',
		description:
			'Add children to an issue group. Adds one or more child issues atomically. Issues already attached to this group are ignored. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issueGroups.create': {
		riskLevel: 'write',
		description:
			'Create an issue group. Creates an issue group and attaches its initial child issues atomically. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'issueGroups.removeChild': {
		riskLevel: 'destructive',
		description:
			'Remove a child from an issue group. Removes one child issue. An issue group must retain at least one child. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issueStatuses.list': {
		riskLevel: 'read',
		description:
			'Get all issue statuses. Returns all issue statuses for the organization. Use `slug` as `state` in PATCH /issues and issue search filters. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'issues.create': {
		riskLevel: 'destructive',
		description:
			'Create a new issue. Creates a new issue and its first message. Requires either an account_id or requester information. Requester fields identify the customer, user_id or contact_id identifies the first-message author, and destination_metadata controls delivery. These choices are independent. If destination_metadata is omitted, the first message is an internal note and no customer is contacted. See the request-field descriptions and examples for destination-specific requirements. `destination_metadata.destination` decides delivery: an external destination (email, Slack, in-app chat, SMS, WhatsApp) sends the first message to the customer; `customer_portal` shows it in the customer portal without sending it anywhere; `internal`, or no `destination_metadata`, keeps it an internal note and contacts no customer. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'issues.createAiResponse': {
		riskLevel: 'destructive',
		description:
			"Create an AI response for an issue. Generates an AI response for the specified issue using the given agent. Unless `post_as_internal_note` is true, the AI agent's answer can be posted to the customer. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'issues.createNote': {
		riskLevel: 'destructive',
		description:
			"Create an internal note on an issue. Posts an internal note on an issue thread. Not visible to the requester. Thread selection: If thread_id is provided, posts to that internal thread. If message_id is provided, posts to the thread containing that internal note. Providing both thread_id and message_id returns a 400 response. If neither is provided, posts to the most recently created Slack-backed internal thread. If none exists, creates a Pylon-only internal thread. thread_name names that newly created Pylon-only thread and is otherwise ignored. Notes posted to an internal email thread are sent as email, so email_info must contain at least one recipient across to_emails, cc_emails, and bcc_emails. Empty thread_id, message_id, and thread_name values are treated as omitted. The note is posted to the issue's internal thread, which can be a Slack thread, and a note on an internal email thread is sent as email to the `email_info` recipients. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'issues.createThread': {
		riskLevel: 'destructive',
		description:
			'Create a thread on an issue. Creates a new internal thread on an issue. With `slack_channel_id` it creates or links a thread in that Slack channel. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing issue. Permanently deletes an issue by ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.get': {
		riskLevel: 'read',
		description:
			'Get an issue by its ID/number. Returns a single issue by ID or issue number. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'issues.linkExternalIncident': {
		riskLevel: 'write',
		description:
			'Link or unlink an incident to/from an issue. Links an incident from one of the organization\'s connected incident systems (incident.io or Rootly). An issue can have several linked incidents, and linking one that is already linked has no effect. To unlink, set the operation field to "unlink". Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.linkExternalIssues': {
		riskLevel: 'write',
		description:
			'Link or unlink external issues to/from an issue. By default, links external issues. To unlink issues, set the operation field to "unlink". Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.list': {
		riskLevel: 'read',
		description:
			'Get a list of issues. Returns a paginated list of issues created within a required time range (max 365 days). Results are sorted by created_at, newest first. To filter on updated_at or other timestamps, use POST /issues/search. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'issues.listFollowers': {
		riskLevel: 'read',
		description:
			'Get followers of an issue. Returns the list of followers for the specified issue. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'issues.listSurveyResponses': {
		riskLevel: 'read',
		description:
			'Get survey responses for an issue. Returns paginated CSAT and custom survey responses associated with an issue. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'issues.listThreads': {
		riskLevel: 'read',
		description:
			'Get all threads on an issue. Returns all threads for the specified issue. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.listVoiceCalls': {
		riskLevel: 'read',
		description:
			'Get voice calls (with recordings and transcripts) for an issue. Returns voice call records for the specified phone issue. Each call includes its participants and its recordings, with parsed transcript segments and a presigned download URL for the audio file. Recordings whose transcript has not yet completed are omitted; refetch later to see them. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.markSpam': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Mark issues as spam. Marks up to 100 email issues as spam. Each issue is deleted, and the sender's email address is blocked unless it belongs to your own domains or support inboxes. If an issue's account has no issues left afterwards, the account is deleted too. Issues from other sources are skipped with reason unsupported_source. Issues that do not exist, or that the caller cannot mark as spam, are skipped and listed in skipped_issues instead of failing the request. Each issue is deleted and the sender is blocked; an account left with no issues is deleted too. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'issues.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merge issues. Merges one or more issues into a primary issue. All issues must belong to the same account (or, without an account, the same requester). All issues are found and validated before anything changes, so a request rejected for a missing or ineligible issue merges nothing. Closing messages are sent before the merge and are not recalled: if sending one fails, or the merge fails afterwards, duplicates processed earlier may already have received it. This cannot be undone. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'issues.reply': {
		riskLevel: 'destructive',
		description:
			"Reply to an issue. Sends a customer-facing reply on an issue, visible to the requester. message_id is required to identify which existing customer-visible conversation or thread to continue. Use the top-level message id returned by GET /issues/{id}/messages; do not use an external provider's message ID or the nested email_info.message_id value. For an email conversation, email_info must contain at least one recipient across to_emails, cc_emails, and bcc_emails. The referenced message controls email threading, but its recipients are not copied automatically. It sends the reply to the customer on the issue's channel. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'issues.saveDraftReply': {
		riskLevel: 'write',
		description:
			'Create or update a draft reply. Creates a private customer-reply draft without sending it. The draft is visible only to its owner and may require a normal issue refetch before appearing in the app. For unlinked or service API tokens, user_id is required. This endpoint updates only untouched drafts that it previously created; every other existing draft returns a conflict. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'issues.search': {
		riskLevel: 'read',
		description:
			'Search issues with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.snooze': {
		riskLevel: 'write',
		description:
			'Snooze an issue. Snoozes an issue until the specified date and time. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing issue. Updates an existing issue. Only provided fields are modified. Closing an issue can send the requester the organization's CSAT survey, `customer_portal_visible` shows the issue in the customer portal, and the organization's triggers run on the change. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'issues.updateFollowers': {
		riskLevel: 'destructive',
		description:
			'Add or remove followers to/from an issue. By default, adds followers. To remove followers, set the operation field to "remove". Followers get the issue\'s updates; contacts can be added as followers. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'issues.updateMany': {
		riskLevel: 'destructive',
		description:
			"Update multiple issues. Applies the same changes to up to 100 issues. Only provided fields are modified. Issues that do not exist, or that the caller cannot update, are skipped and listed in skipped_issues instead of failing the request. Closing an issue can send the requester the organization's CSAT survey, `customer_portal_visible` shows the issue in the customer portal, and the organization's triggers run on the change. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'knowledgeBaseThemes.get': {
		riskLevel: 'read',
		description:
			"Get a knowledge base theme. Returns a theme's editable files, including current draft and published content. Pylon allows 300 requests per minute to this route for the whole organization.",
	},
	'knowledgeBaseThemes.publish': {
		riskLevel: 'destructive',
		description:
			"Publish a knowledge base theme. Promotes all current draft files to their published versions. Changes become live immediately when this is the knowledge base's active theme. Publishing a theme with no draft changes is a no-op. It publishes the theme's draft to the live knowledge base. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'knowledgeBaseThemes.updateDraft': {
		riskLevel: 'write',
		description:
			'Update a knowledge base theme draft. Replaces one or more complete theme files in a single atomic draft update. Use the publish endpoint to make the changes live. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'knowledgeBases.get': {
		riskLevel: 'read',
		description:
			'Get a knowledge base by its ID. Returns a single knowledge base by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'knowledgeBases.list': {
		riskLevel: 'read',
		description:
			'Get all knowledge bases. Returns all knowledge bases for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'macroGroups.list': {
		riskLevel: 'read',
		description:
			'Get all macro groups. Returns all macro groups for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'macros.create': {
		riskLevel: 'write',
		description:
			'Create a new macro. Creates a new macro within the specified macro group. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'macros.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing macro. Permanently deletes a macro by ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'macros.get': {
		riskLevel: 'read',
		description:
			'Get a macro by its ID. Returns a single macro by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'macros.list': {
		riskLevel: 'read',
		description:
			'Get all macros. Returns all macros for the organization. Optionally filter by macro group ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'macros.update': {
		riskLevel: 'write',
		description:
			'Update a macro. Updates an existing macro by ID. All fields are optional; only provided fields will be updated. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			'Get details of the authenticated organization and user. Returns the organization and user associated with the credentials used for authentication. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'messages.addReaction': {
		riskLevel: 'destructive',
		description:
			"Add a reaction to a message. Adds an emoji reaction to a message as the API token's user. Works on internal notes and internal thread messages, and on messages from Slack, Discord, Telegram, Google Chat, and Microsoft Teams channels, where the reaction is also added in that channel. Adding a reaction the user has already added does nothing. Reactions on channel messages appear in the response's reactions once the channel confirms them, which can take a few seconds. Reacting to an internal note requires permission to send internal notes; reacting to any other message requires issue write access. On a Slack, Discord, Telegram, Google Chat or Microsoft Teams message the reaction is also added in that channel. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a message. Permanently deletes a message from an issue and its connected external system. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Get a message on an issue. Returns a single message. When has_full_body is true, full_message_html contains the full original email, including quoted history and any answers typed inline inside it that message_html omits. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			"Get messages on an issue. Returns messages for the specified issue, including replies and internal notes, ordered from oldest to newest. Set public_only=true to exclude internal notes and hidden messages and remove internal metadata. This option does not authenticate a customer or apply customer-portal access rules. To post a reply, use the message's top-level id—not thread_id or email_info.message_id. To post an internal note, use an internal thread's thread_id or an internal note's top-level id. Omit both limit and cursor to return all messages; when cursor is provided without limit, the page size defaults to 100. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'messages.redact': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Redact a message. Permanently replaces a message\'s stored content with redacted_body_message and optionally deletes its attachments. This action cannot be undone. When omitted, redacted_body_message defaults to "This message has been redacted." and redact_attachments defaults to true. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'messages.removeReaction': {
		riskLevel: 'destructive',
		description:
			"Remove a reaction from a message. Removes the API token's user's emoji reaction from a message, and from its channel for channel messages. Removing a reaction the user hasn't added does nothing. Removing a reaction needs the same permissions as adding it. Pylon allows 120 requests per minute to this route for the whole organization.",
	},
	'messages.update': {
		riskLevel: 'destructive',
		description:
			"Edit a message. Replaces the body of a message and syncs the edit to its connected channel (Slack, Microsoft Teams, Discord, Google Chat, Telegram, or the chat widget). Only messages authored by the API token's user can be edited. Emails, customer messages, and redacted messages cannot be edited. Callers without issue write access can edit only their own internal notes. The edit is synced to the message's channel (Slack, Microsoft Teams, Discord, Google Chat, Telegram or the chat widget), where the customer sees it. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'milestones.create': {
		riskLevel: 'write',
		description:
			'Create a milestone. Creates a new milestone within a project. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'milestones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a milestone. Permanently deletes a milestone by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'milestones.get': {
		riskLevel: 'read',
		description:
			'Get a milestone by its ID. Returns a single milestone by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'milestones.search': {
		riskLevel: 'read',
		description:
			'Search milestones with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'milestones.update': {
		riskLevel: 'write',
		description:
			'Update a milestone. Updates an existing milestone. Only provided fields are modified. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			'Create a project. Creates a new project for an account. Provide a name or project_template_id. A template supplies defaults; non-empty name and description_html values and supplied ai_instructions, customer_portal_visible, and owner_id values override them. Supplying either start_date or end_date replaces both template dates. `customer_portal_visible` shows the project to the customer in the customer portal. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing project. Permanently deletes a project by ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Get a project by its ID. Returns a single project by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'projects.search': {
		riskLevel: 'read',
		description:
			'Search projects with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Update a project. Updates an existing project. Only provided fields are modified. `customer_portal_visible` shows or hides the project in the customer portal. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'routeRedirects.create': {
		riskLevel: 'write',
		description:
			'Create a new route redirect. Creates a path redirect within a knowledge base, mapping a source path to an article or collection. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'routeRedirects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a route redirect. Deletes a path redirect from a knowledge base. Requires knowledge base admin permission. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'routeRedirects.list': {
		riskLevel: 'read',
		description:
			'Get a list of route redirects. Returns every path redirect in a knowledge base. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'surveys.get': {
		riskLevel: 'read',
		description:
			'Get a survey by its ID. Returns a single survey by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'surveys.list': {
		riskLevel: 'read',
		description:
			'Get all surveys. Returns all surveys for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'surveys.listResponses': {
		riskLevel: 'read',
		description:
			'Get survey responses for a survey. Returns paginated survey responses visible to the caller, optionally filtered by time range, account, or contact. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'surveys.search': {
		riskLevel: 'read',
		description:
			'Search for surveys by a given filter. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a new tag. Creates a new tag with the specified value and object type. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing tag. Permanently deletes a tag by ID. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Get a tag by its ID. Returns a single tag by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Get all tags. Returns all tags for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'tags.search': {
		riskLevel: 'read',
		description:
			'Search for tags. Returns tags the caller can read, newest first, optionally narrowed to one object type and to values containing search_text. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update an existing tag. Updates an existing tag. Only provided fields are modified. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'taskComments.create': {
		riskLevel: 'destructive',
		description:
			'Create a comment on a task. Creates a new comment on a task. The authenticated user is the author. Unless `is_internal` is true, the customer can see the comment in the customer portal. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'taskComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a comment on a task. Deletes an existing comment. Only the original author can delete their comment. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'taskComments.list': {
		riskLevel: 'read',
		description:
			'Get comments for a task. Returns all comments for a task, ordered by creation time. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'taskComments.update': {
		riskLevel: 'destructive',
		description:
			'Update a comment on a task. Updates an existing comment. Only the original author can update their comment. Unless the comment is internal, the customer sees the change in the customer portal. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'taskStatuses.list': {
		riskLevel: 'read',
		description:
			'Get all task statuses. Returns all task statuses for the organization. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create a task. Creates a new task with a title and optional metadata. `customer_portal_visible` shows the task to the customer in the customer portal. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing task. Permanently deletes a task by ID. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Get a task by its ID. Returns a single task by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'tasks.linkExternalIssue': {
		riskLevel: 'write',
		description:
			'Link or unlink an external issue to/from a task. By default, links the external issue. To unlink it, set the operation field to "unlink". Repeating the same link request is a successful no-op. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'tasks.linkIssue': {
		riskLevel: 'write',
		description:
			'Link or unlink a Pylon issue to/from a task. Links the issue to the task by default. To unlink it, set the operation field to "unlink". Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Get all tasks. Returns a paginated list of tasks for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'tasks.search': {
		riskLevel: 'read',
		description:
			'Search tasks with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update a task. Updates an existing task. Only provided fields are modified. `customer_portal_visible` shows or hides the task in the customer portal. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'teams.create': {
		riskLevel: 'destructive',
		description:
			'Create a new team. Creates a new team with a name and optional member list. Optionally sets how the team assigns issues and creates its recurring assignment schedule in the same call. Team members get the issues the team is assigned. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a team by its ID. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Get a team by its ID. Returns a single team by ID, with how it assigns issues and its recurring assignment schedule if it has one. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Get a list of teams. Returns all teams for the organization, each with how it assigns issues and its recurring assignment schedule if it has one. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'teams.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing team. Updates an existing team, including how it assigns issues and its recurring assignment schedule. Only provided fields are modified; supplying schedule.blocks replaces the whole rotation, and omitting it leaves the rotation unchanged. `user_ids` changes who is on the team and gets its issues, and `schedule.blocks` replaces the whole assignment rotation. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'ticketForms.get': {
		riskLevel: 'read',
		description:
			'Get a ticket form. Returns a single ticket form by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'ticketForms.list': {
		riskLevel: 'read',
		description:
			'Get a list of ticket forms. Returns all ticket forms for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'ticketForms.submit': {
		riskLevel: 'destructive',
		description:
			"Submit a ticket form. Creates an issue from a configured ticket form. Provide either requester_id or both requester_email and requester_name. Field types are inferred from the ticket form; use value for single-value fields and values for multi-value and file-upload fields. It creates an issue for the requester as if they had submitted the form, and the organization's acknowledgement and triggers run on it. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'trainingData.create': {
		riskLevel: 'destructive',
		description:
			'Create a training data configuration. Creates a new training data configuration for the organization. `visibility` (`everyone` when left out) sets whether Pylon AI agents answer customers from what is uploaded to the container. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'trainingData.deleteDocuments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete training data documents. Removes documents from a training data configuration by document ID or external ID. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'trainingData.get': {
		riskLevel: 'read',
		description:
			'Get a training data configuration by its ID. Returns a single training data configuration by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'trainingData.list': {
		riskLevel: 'read',
		description:
			'List all training data configurations. Returns all training data configurations for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'trainingData.uploadContent': {
		riskLevel: 'destructive',
		description:
			'Upload text content as training data. Uploads plain text content as a training data document. Pylon AI answers customers and teammates from training data. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'trainingData.uploadFiles': {
		riskLevel: 'destructive',
		description:
			'Upload files as training data. Uploads one or more files to a training data configuration. Pylon AI answers customers and teammates from training data. Pylon allows 30 requests per minute to this route for the whole organization.',
	},
	'userRoles.list': {
		riskLevel: 'read',
		description:
			'Get a list of all user roles. Returns all user roles for the organization, with the actions each role grants. Permission and issue access rule filters use the same filter shape that search endpoints accept; a filter the API can\'t represent is omitted and marked filter_unsupported. A "current_user" value in a filter means the user the permission is checked for. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'userStatuses.list': {
		riskLevel: 'read',
		description:
			"Get all user statuses. Returns the built-in and custom user statuses for the organization. Use `slug` in a team's `assignment_configuration.assignable_user_statuses`. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get a user by its ID. Returns a single user by ID. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'users.invite': {
		riskLevel: 'destructive',
		description:
			"Invite a user. Creates a user and emails them an invitation to join the organization. If a user with this email already exists, they are reactivated if needed and sent a new invitation, and any pending invitation is canceled. Requires admin permissions. Pylon emails the person an invitation and they get the role's access to the organization. Pylon allows 30 requests per minute to this route for the whole organization.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Get a list of users. Returns all users for the organization. Pylon allows 300 requests per minute to this route for the whole organization.',
	},
	'users.search': {
		riskLevel: 'read',
		description:
			'Search users with a `filter` (its description lists the fields and operators), paged with `limit` and `cursor`. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update a user. Updates an existing user. Only provided fields are modified. `role_id` changes what the user can see and do, and `is_deactivated` signs them out and deletes their API tokens. Pylon allows 120 requests per minute to this route for the whole organization.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pylonEndpointsNested>;
