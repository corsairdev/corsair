// Generated with endpoints/operation-types.ts from AdobeSign's OpenAPI spec:
// one entry per operation in adobesign-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { adobesignSchemaEntry } from './openapi-schema';
import { createAdobeSignOperation as op } from './operations';

export const adobesignEndpointsNested = {
	accounts: {
		createSigningReasons: op('accounts.createSigningReasons'),
		deleteLogo: op('accounts.deleteLogo'),
		deleteSigningReason: op('accounts.deleteSigningReason'),
		deleteWebhookEndpoint: op('accounts.deleteWebhookEndpoint'),
		downloadLogo: op('accounts.downloadLogo'),
		get: op('accounts.get'),
		getSigningReason: op('accounts.getSigningReason'),
		listEvents: op('accounts.listEvents'),
		listSigningReasons: op('accounts.listSigningReasons'),
		searchSettings: op('accounts.searchSettings'),
		updateSettings: op('accounts.updateSettings'),
		updateSigningReason: op('accounts.updateSigningReason'),
		uploadLogo: op('accounts.uploadLogo'),
	},
	agreements: {
		copy: op('agreements.copy'),
		create: op('agreements.create'),
		createFormFields: op('agreements.createFormFields'),
		createMembersParticipantSetsDelegatedParticipantSets: op(
			'agreements.createMembersParticipantSetsDelegatedParticipantSets',
		),
		createMobileFocus: op('agreements.createMobileFocus'),
		createReminders: op('agreements.createReminders'),
		deleteDocuments: op('agreements.deleteDocuments'),
		deleteShares: op('agreements.deleteShares'),
		downloadAuditTrail: op('agreements.downloadAuditTrail'),
		downloadCombinedDocument: op('agreements.downloadCombinedDocument'),
		downloadDocument: op('agreements.downloadDocument'),
		downloadFormData: op('agreements.downloadFormData'),
		downloadSignerIdentityReport: op('agreements.downloadSignerIdentityReport'),
		get: op('agreements.get'),
		getCombinedDocumentPagesInfo: op('agreements.getCombinedDocumentPagesInfo'),
		getFormFieldsMergeInfo: op('agreements.getFormFieldsMergeInfo'),
		getMe: op('agreements.getMe'),
		getMembersParticipantSets: op('agreements.getMembersParticipantSets'),
		getMembersParticipantSetsParticipantsSecurityOptions: op(
			'agreements.getMembersParticipantSetsParticipantsSecurityOptions',
		),
		getNote: op('agreements.getNote'),
		getReminder: op('agreements.getReminder'),
		getSettings: op('agreements.getSettings'),
		list: op('agreements.list'),
		listDocuments: op('agreements.listDocuments'),
		listEvents: op('agreements.listEvents'),
		listFormFields: op('agreements.listFormFields'),
		listMembers: op('agreements.listMembers'),
		listReminders: op('agreements.listReminders'),
		listShares: op('agreements.listShares'),
		share: op('agreements.share'),
		transferSender: op('agreements.transferSender'),
		update: op('agreements.update'),
		updateFormFields: op('agreements.updateFormFields'),
		updateFormFieldsMergeInfo: op('agreements.updateFormFieldsMergeInfo'),
		updateMembersParticipantSets: op('agreements.updateMembersParticipantSets'),
		updateMembersParticipantSetsParticipantsReject: op(
			'agreements.updateMembersParticipantSetsParticipantsReject',
		),
		updateMembersParticipantSetsParticipantsSecurityOptions: op(
			'agreements.updateMembersParticipantSetsParticipantsSecurityOptions',
		),
		updateNote: op('agreements.updateNote'),
		updateReminder: op('agreements.updateReminder'),
		updateState: op('agreements.updateState'),
		updateVaulted: op('agreements.updateVaulted'),
		updateVisibility: op('agreements.updateVisibility'),
	},
	baseUris: {
		get: op('baseUris.get'),
	},
	electronicSeals: {
		get: op('electronicSeals.get'),
		list: op('electronicSeals.list'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		deleteWebhookEndpoint: op('groups.deleteWebhookEndpoint'),
		get: op('groups.get'),
		list: op('groups.list'),
		listEvents: op('groups.listEvents'),
		listUsers: op('groups.listUsers'),
		update: op('groups.update'),
	},
	libraryDocuments: {
		create: op('libraryDocuments.create'),
		downloadAuditTrail: op('libraryDocuments.downloadAuditTrail'),
		downloadCombinedDocument: op('libraryDocuments.downloadCombinedDocument'),
		downloadDocument: op('libraryDocuments.downloadDocument'),
		downloadFormData: op('libraryDocuments.downloadFormData'),
		get: op('libraryDocuments.get'),
		getMe: op('libraryDocuments.getMe'),
		getNote: op('libraryDocuments.getNote'),
		list: op('libraryDocuments.list'),
		listDocuments: op('libraryDocuments.listDocuments'),
		listEvents: op('libraryDocuments.listEvents'),
		listFormFields: op('libraryDocuments.listFormFields'),
		listMembers: op('libraryDocuments.listMembers'),
		listShares: op('libraryDocuments.listShares'),
		update: op('libraryDocuments.update'),
		updateFormFields: op('libraryDocuments.updateFormFields'),
		updateNote: op('libraryDocuments.updateNote'),
		updateShares: op('libraryDocuments.updateShares'),
		updateState: op('libraryDocuments.updateState'),
		updateVisibility: op('libraryDocuments.updateVisibility'),
	},
	megaSigns: {
		create: op('megaSigns.create'),
		createReminders: op('megaSigns.createReminders'),
		downloadChildAgreementsInfo: op('megaSigns.downloadChildAgreementsInfo'),
		downloadCombinedDocument: op('megaSigns.downloadCombinedDocument'),
		downloadDocument: op('megaSigns.downloadDocument'),
		downloadErrorReport: op('megaSigns.downloadErrorReport'),
		downloadFormData: op('megaSigns.downloadFormData'),
		get: op('megaSigns.get'),
		getMe: op('megaSigns.getMe'),
		getNote: op('megaSigns.getNote'),
		getReminder: op('megaSigns.getReminder'),
		list: op('megaSigns.list'),
		listAgreements: op('megaSigns.listAgreements'),
		listDocuments: op('megaSigns.listDocuments'),
		listEvents: op('megaSigns.listEvents'),
		listFormFields: op('megaSigns.listFormFields'),
		listMembers: op('megaSigns.listMembers'),
		listReminders: op('megaSigns.listReminders'),
		share: op('megaSigns.share'),
		update: op('megaSigns.update'),
		updateFormFields: op('megaSigns.updateFormFields'),
		updateNote: op('megaSigns.updateNote'),
		updateReminder: op('megaSigns.updateReminder'),
		updateState: op('megaSigns.updateState'),
		updateVisibility: op('megaSigns.updateVisibility'),
	},
	messageTemplates: {
		list: op('messageTemplates.list'),
	},
	recipientGroups: {
		get: op('recipientGroups.get'),
	},
	reports: {
		downloadLatest: op('reports.downloadLatest'),
	},
	search: {
		resources: op('search.resources'),
	},
	transientDocuments: {
		upload: op('transientDocuments.upload'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		listEvents: op('users.listEvents'),
		listGroups: op('users.listGroups'),
		update: op('users.update'),
		updateGroups: op('users.updateGroups'),
		updateLocale: op('users.updateLocale'),
		updateState: op('users.updateState'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
		updateState: op('webhooks.updateState'),
	},
	widgets: {
		create: op('widgets.create'),
		downloadAuditTrail: op('widgets.downloadAuditTrail'),
		downloadCombinedDocument: op('widgets.downloadCombinedDocument'),
		downloadDocument: op('widgets.downloadDocument'),
		downloadFormData: op('widgets.downloadFormData'),
		get: op('widgets.get'),
		getMe: op('widgets.getMe'),
		getMembersParticipantSets: op('widgets.getMembersParticipantSets'),
		getMembersParticipantSetsParticipantsSecurityOptions: op(
			'widgets.getMembersParticipantSetsParticipantsSecurityOptions',
		),
		getNote: op('widgets.getNote'),
		list: op('widgets.list'),
		listAgreements: op('widgets.listAgreements'),
		listDocuments: op('widgets.listDocuments'),
		listEvents: op('widgets.listEvents'),
		listFormFields: op('widgets.listFormFields'),
		listMembers: op('widgets.listMembers'),
		share: op('widgets.share'),
		update: op('widgets.update'),
		updateFormFields: op('widgets.updateFormFields'),
		updateMembersCcParticipants: op('widgets.updateMembersCcParticipants'),
		updateMembersParticipantSets: op('widgets.updateMembersParticipantSets'),
		updateMembersParticipantSetsParticipantsSecurityOptions: op(
			'widgets.updateMembersParticipantSetsParticipantsSecurityOptions',
		),
		updateNote: op('widgets.updateNote'),
		updateState: op('widgets.updateState'),
		updateVisibility: op('widgets.updateVisibility'),
	},
	workflows: {
		get: op('workflows.get'),
		list: op('workflows.list'),
	},
} as const;

export const adobesignEndpointSchemas = {
	'accounts.createSigningReasons': adobesignSchemaEntry(
		'accounts.createSigningReasons',
	),
	'accounts.deleteLogo': adobesignSchemaEntry('accounts.deleteLogo'),
	'accounts.deleteSigningReason': adobesignSchemaEntry(
		'accounts.deleteSigningReason',
	),
	'accounts.deleteWebhookEndpoint': adobesignSchemaEntry(
		'accounts.deleteWebhookEndpoint',
	),
	'accounts.downloadLogo': adobesignSchemaEntry('accounts.downloadLogo'),
	'accounts.get': adobesignSchemaEntry('accounts.get'),
	'accounts.getSigningReason': adobesignSchemaEntry(
		'accounts.getSigningReason',
	),
	'accounts.listEvents': adobesignSchemaEntry('accounts.listEvents'),
	'accounts.listSigningReasons': adobesignSchemaEntry(
		'accounts.listSigningReasons',
	),
	'accounts.searchSettings': adobesignSchemaEntry('accounts.searchSettings'),
	'accounts.updateSettings': adobesignSchemaEntry('accounts.updateSettings'),
	'accounts.updateSigningReason': adobesignSchemaEntry(
		'accounts.updateSigningReason',
	),
	'accounts.uploadLogo': adobesignSchemaEntry('accounts.uploadLogo'),
	'agreements.copy': adobesignSchemaEntry('agreements.copy'),
	'agreements.create': adobesignSchemaEntry('agreements.create'),
	'agreements.createFormFields': adobesignSchemaEntry(
		'agreements.createFormFields',
	),
	'agreements.createMembersParticipantSetsDelegatedParticipantSets':
		adobesignSchemaEntry(
			'agreements.createMembersParticipantSetsDelegatedParticipantSets',
		),
	'agreements.createMobileFocus': adobesignSchemaEntry(
		'agreements.createMobileFocus',
	),
	'agreements.createReminders': adobesignSchemaEntry(
		'agreements.createReminders',
	),
	'agreements.deleteDocuments': adobesignSchemaEntry(
		'agreements.deleteDocuments',
	),
	'agreements.deleteShares': adobesignSchemaEntry('agreements.deleteShares'),
	'agreements.downloadAuditTrail': adobesignSchemaEntry(
		'agreements.downloadAuditTrail',
	),
	'agreements.downloadCombinedDocument': adobesignSchemaEntry(
		'agreements.downloadCombinedDocument',
	),
	'agreements.downloadDocument': adobesignSchemaEntry(
		'agreements.downloadDocument',
	),
	'agreements.downloadFormData': adobesignSchemaEntry(
		'agreements.downloadFormData',
	),
	'agreements.downloadSignerIdentityReport': adobesignSchemaEntry(
		'agreements.downloadSignerIdentityReport',
	),
	'agreements.get': adobesignSchemaEntry('agreements.get'),
	'agreements.getCombinedDocumentPagesInfo': adobesignSchemaEntry(
		'agreements.getCombinedDocumentPagesInfo',
	),
	'agreements.getFormFieldsMergeInfo': adobesignSchemaEntry(
		'agreements.getFormFieldsMergeInfo',
	),
	'agreements.getMe': adobesignSchemaEntry('agreements.getMe'),
	'agreements.getMembersParticipantSets': adobesignSchemaEntry(
		'agreements.getMembersParticipantSets',
	),
	'agreements.getMembersParticipantSetsParticipantsSecurityOptions':
		adobesignSchemaEntry(
			'agreements.getMembersParticipantSetsParticipantsSecurityOptions',
		),
	'agreements.getNote': adobesignSchemaEntry('agreements.getNote'),
	'agreements.getReminder': adobesignSchemaEntry('agreements.getReminder'),
	'agreements.getSettings': adobesignSchemaEntry('agreements.getSettings'),
	'agreements.list': adobesignSchemaEntry('agreements.list'),
	'agreements.listDocuments': adobesignSchemaEntry('agreements.listDocuments'),
	'agreements.listEvents': adobesignSchemaEntry('agreements.listEvents'),
	'agreements.listFormFields': adobesignSchemaEntry(
		'agreements.listFormFields',
	),
	'agreements.listMembers': adobesignSchemaEntry('agreements.listMembers'),
	'agreements.listReminders': adobesignSchemaEntry('agreements.listReminders'),
	'agreements.listShares': adobesignSchemaEntry('agreements.listShares'),
	'agreements.share': adobesignSchemaEntry('agreements.share'),
	'agreements.transferSender': adobesignSchemaEntry(
		'agreements.transferSender',
	),
	'agreements.update': adobesignSchemaEntry('agreements.update'),
	'agreements.updateFormFields': adobesignSchemaEntry(
		'agreements.updateFormFields',
	),
	'agreements.updateFormFieldsMergeInfo': adobesignSchemaEntry(
		'agreements.updateFormFieldsMergeInfo',
	),
	'agreements.updateMembersParticipantSets': adobesignSchemaEntry(
		'agreements.updateMembersParticipantSets',
	),
	'agreements.updateMembersParticipantSetsParticipantsReject':
		adobesignSchemaEntry(
			'agreements.updateMembersParticipantSetsParticipantsReject',
		),
	'agreements.updateMembersParticipantSetsParticipantsSecurityOptions':
		adobesignSchemaEntry(
			'agreements.updateMembersParticipantSetsParticipantsSecurityOptions',
		),
	'agreements.updateNote': adobesignSchemaEntry('agreements.updateNote'),
	'agreements.updateReminder': adobesignSchemaEntry(
		'agreements.updateReminder',
	),
	'agreements.updateState': adobesignSchemaEntry('agreements.updateState'),
	'agreements.updateVaulted': adobesignSchemaEntry('agreements.updateVaulted'),
	'agreements.updateVisibility': adobesignSchemaEntry(
		'agreements.updateVisibility',
	),
	'baseUris.get': adobesignSchemaEntry('baseUris.get'),
	'electronicSeals.get': adobesignSchemaEntry('electronicSeals.get'),
	'electronicSeals.list': adobesignSchemaEntry('electronicSeals.list'),
	'groups.create': adobesignSchemaEntry('groups.create'),
	'groups.delete': adobesignSchemaEntry('groups.delete'),
	'groups.deleteWebhookEndpoint': adobesignSchemaEntry(
		'groups.deleteWebhookEndpoint',
	),
	'groups.get': adobesignSchemaEntry('groups.get'),
	'groups.list': adobesignSchemaEntry('groups.list'),
	'groups.listEvents': adobesignSchemaEntry('groups.listEvents'),
	'groups.listUsers': adobesignSchemaEntry('groups.listUsers'),
	'groups.update': adobesignSchemaEntry('groups.update'),
	'libraryDocuments.create': adobesignSchemaEntry('libraryDocuments.create'),
	'libraryDocuments.downloadAuditTrail': adobesignSchemaEntry(
		'libraryDocuments.downloadAuditTrail',
	),
	'libraryDocuments.downloadCombinedDocument': adobesignSchemaEntry(
		'libraryDocuments.downloadCombinedDocument',
	),
	'libraryDocuments.downloadDocument': adobesignSchemaEntry(
		'libraryDocuments.downloadDocument',
	),
	'libraryDocuments.downloadFormData': adobesignSchemaEntry(
		'libraryDocuments.downloadFormData',
	),
	'libraryDocuments.get': adobesignSchemaEntry('libraryDocuments.get'),
	'libraryDocuments.getMe': adobesignSchemaEntry('libraryDocuments.getMe'),
	'libraryDocuments.getNote': adobesignSchemaEntry('libraryDocuments.getNote'),
	'libraryDocuments.list': adobesignSchemaEntry('libraryDocuments.list'),
	'libraryDocuments.listDocuments': adobesignSchemaEntry(
		'libraryDocuments.listDocuments',
	),
	'libraryDocuments.listEvents': adobesignSchemaEntry(
		'libraryDocuments.listEvents',
	),
	'libraryDocuments.listFormFields': adobesignSchemaEntry(
		'libraryDocuments.listFormFields',
	),
	'libraryDocuments.listMembers': adobesignSchemaEntry(
		'libraryDocuments.listMembers',
	),
	'libraryDocuments.listShares': adobesignSchemaEntry(
		'libraryDocuments.listShares',
	),
	'libraryDocuments.update': adobesignSchemaEntry('libraryDocuments.update'),
	'libraryDocuments.updateFormFields': adobesignSchemaEntry(
		'libraryDocuments.updateFormFields',
	),
	'libraryDocuments.updateNote': adobesignSchemaEntry(
		'libraryDocuments.updateNote',
	),
	'libraryDocuments.updateShares': adobesignSchemaEntry(
		'libraryDocuments.updateShares',
	),
	'libraryDocuments.updateState': adobesignSchemaEntry(
		'libraryDocuments.updateState',
	),
	'libraryDocuments.updateVisibility': adobesignSchemaEntry(
		'libraryDocuments.updateVisibility',
	),
	'megaSigns.create': adobesignSchemaEntry('megaSigns.create'),
	'megaSigns.createReminders': adobesignSchemaEntry(
		'megaSigns.createReminders',
	),
	'megaSigns.downloadChildAgreementsInfo': adobesignSchemaEntry(
		'megaSigns.downloadChildAgreementsInfo',
	),
	'megaSigns.downloadCombinedDocument': adobesignSchemaEntry(
		'megaSigns.downloadCombinedDocument',
	),
	'megaSigns.downloadDocument': adobesignSchemaEntry(
		'megaSigns.downloadDocument',
	),
	'megaSigns.downloadErrorReport': adobesignSchemaEntry(
		'megaSigns.downloadErrorReport',
	),
	'megaSigns.downloadFormData': adobesignSchemaEntry(
		'megaSigns.downloadFormData',
	),
	'megaSigns.get': adobesignSchemaEntry('megaSigns.get'),
	'megaSigns.getMe': adobesignSchemaEntry('megaSigns.getMe'),
	'megaSigns.getNote': adobesignSchemaEntry('megaSigns.getNote'),
	'megaSigns.getReminder': adobesignSchemaEntry('megaSigns.getReminder'),
	'megaSigns.list': adobesignSchemaEntry('megaSigns.list'),
	'megaSigns.listAgreements': adobesignSchemaEntry('megaSigns.listAgreements'),
	'megaSigns.listDocuments': adobesignSchemaEntry('megaSigns.listDocuments'),
	'megaSigns.listEvents': adobesignSchemaEntry('megaSigns.listEvents'),
	'megaSigns.listFormFields': adobesignSchemaEntry('megaSigns.listFormFields'),
	'megaSigns.listMembers': adobesignSchemaEntry('megaSigns.listMembers'),
	'megaSigns.listReminders': adobesignSchemaEntry('megaSigns.listReminders'),
	'megaSigns.share': adobesignSchemaEntry('megaSigns.share'),
	'megaSigns.update': adobesignSchemaEntry('megaSigns.update'),
	'megaSigns.updateFormFields': adobesignSchemaEntry(
		'megaSigns.updateFormFields',
	),
	'megaSigns.updateNote': adobesignSchemaEntry('megaSigns.updateNote'),
	'megaSigns.updateReminder': adobesignSchemaEntry('megaSigns.updateReminder'),
	'megaSigns.updateState': adobesignSchemaEntry('megaSigns.updateState'),
	'megaSigns.updateVisibility': adobesignSchemaEntry(
		'megaSigns.updateVisibility',
	),
	'messageTemplates.list': adobesignSchemaEntry('messageTemplates.list'),
	'recipientGroups.get': adobesignSchemaEntry('recipientGroups.get'),
	'reports.downloadLatest': adobesignSchemaEntry('reports.downloadLatest'),
	'search.resources': adobesignSchemaEntry('search.resources'),
	'transientDocuments.upload': adobesignSchemaEntry(
		'transientDocuments.upload',
	),
	'users.create': adobesignSchemaEntry('users.create'),
	'users.get': adobesignSchemaEntry('users.get'),
	'users.list': adobesignSchemaEntry('users.list'),
	'users.listEvents': adobesignSchemaEntry('users.listEvents'),
	'users.listGroups': adobesignSchemaEntry('users.listGroups'),
	'users.update': adobesignSchemaEntry('users.update'),
	'users.updateGroups': adobesignSchemaEntry('users.updateGroups'),
	'users.updateLocale': adobesignSchemaEntry('users.updateLocale'),
	'users.updateState': adobesignSchemaEntry('users.updateState'),
	'webhooks.create': adobesignSchemaEntry('webhooks.create'),
	'webhooks.delete': adobesignSchemaEntry('webhooks.delete'),
	'webhooks.get': adobesignSchemaEntry('webhooks.get'),
	'webhooks.list': adobesignSchemaEntry('webhooks.list'),
	'webhooks.update': adobesignSchemaEntry('webhooks.update'),
	'webhooks.updateState': adobesignSchemaEntry('webhooks.updateState'),
	'widgets.create': adobesignSchemaEntry('widgets.create'),
	'widgets.downloadAuditTrail': adobesignSchemaEntry(
		'widgets.downloadAuditTrail',
	),
	'widgets.downloadCombinedDocument': adobesignSchemaEntry(
		'widgets.downloadCombinedDocument',
	),
	'widgets.downloadDocument': adobesignSchemaEntry('widgets.downloadDocument'),
	'widgets.downloadFormData': adobesignSchemaEntry('widgets.downloadFormData'),
	'widgets.get': adobesignSchemaEntry('widgets.get'),
	'widgets.getMe': adobesignSchemaEntry('widgets.getMe'),
	'widgets.getMembersParticipantSets': adobesignSchemaEntry(
		'widgets.getMembersParticipantSets',
	),
	'widgets.getMembersParticipantSetsParticipantsSecurityOptions':
		adobesignSchemaEntry(
			'widgets.getMembersParticipantSetsParticipantsSecurityOptions',
		),
	'widgets.getNote': adobesignSchemaEntry('widgets.getNote'),
	'widgets.list': adobesignSchemaEntry('widgets.list'),
	'widgets.listAgreements': adobesignSchemaEntry('widgets.listAgreements'),
	'widgets.listDocuments': adobesignSchemaEntry('widgets.listDocuments'),
	'widgets.listEvents': adobesignSchemaEntry('widgets.listEvents'),
	'widgets.listFormFields': adobesignSchemaEntry('widgets.listFormFields'),
	'widgets.listMembers': adobesignSchemaEntry('widgets.listMembers'),
	'widgets.share': adobesignSchemaEntry('widgets.share'),
	'widgets.update': adobesignSchemaEntry('widgets.update'),
	'widgets.updateFormFields': adobesignSchemaEntry('widgets.updateFormFields'),
	'widgets.updateMembersCcParticipants': adobesignSchemaEntry(
		'widgets.updateMembersCcParticipants',
	),
	'widgets.updateMembersParticipantSets': adobesignSchemaEntry(
		'widgets.updateMembersParticipantSets',
	),
	'widgets.updateMembersParticipantSetsParticipantsSecurityOptions':
		adobesignSchemaEntry(
			'widgets.updateMembersParticipantSetsParticipantsSecurityOptions',
		),
	'widgets.updateNote': adobesignSchemaEntry('widgets.updateNote'),
	'widgets.updateState': adobesignSchemaEntry('widgets.updateState'),
	'widgets.updateVisibility': adobesignSchemaEntry('widgets.updateVisibility'),
	'workflows.get': adobesignSchemaEntry('workflows.get'),
	'workflows.list': adobesignSchemaEntry('workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof adobesignEndpointsNested>;

export const adobesignEndpointMeta = {
	'accounts.createSigningReasons': {
		riskLevel: 'destructive',
		description:
			'Add a signing reason to the account in Acrobat Sign. OAuth scope options include account_write.',
	},
	'accounts.deleteLogo': {
		riskLevel: 'destructive',
		description:
			'Remove the logo data for an account in Acrobat Sign. OAuth scope options include account_write.',
	},
	'accounts.deleteSigningReason': {
		riskLevel: 'destructive',
		description:
			'Remove a signing reason from the account in Acrobat Sign. OAuth scope options include account_write.',
	},
	'accounts.deleteWebhookEndpoint': {
		riskLevel: 'destructive',
		description:
			'Deletes the webhook endpoint. OAuth scope options include webhook_retention.',
	},
	'accounts.downloadLogo': {
		riskLevel: 'read',
		description:
			'Retrieves the logo data for an account in Acrobat Sign. OAuth scope options include account_read.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Retrieves the information for an account in Acrobat Sign. OAuth scope options include user_read.',
	},
	'accounts.getSigningReason': {
		riskLevel: 'read',
		description:
			'Return a signing reason for the account in Acrobat Sign. OAuth scope options include account_read.',
	},
	'accounts.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves all events for account in Acrobat Sign. OAuth scope options include user_read.',
	},
	'accounts.listSigningReasons': {
		riskLevel: 'read',
		description:
			'Return the signing reasons for the account in Acrobat Sign. OAuth scope options include account_read.',
	},
	'accounts.searchSettings': {
		riskLevel: 'read',
		description:
			'Searches settings for an account in Acrobat Sign. OAuth scope options include account_read.',
	},
	'accounts.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Updates the settings in Acrobat Sign. OAuth scope options include account_write.',
	},
	'accounts.updateSigningReason': {
		riskLevel: 'destructive',
		description:
			'Update a signing reason for the account in Acrobat Sign. OAuth scope options include account_write.',
	},
	'accounts.uploadLogo': {
		riskLevel: 'destructive',
		description:
			'Upload logo for an account in Acrobat Sign. OAuth scope options include account_write.',
	},
	'agreements.copy': {
		riskLevel: 'destructive',
		description:
			'Creates a new draft agreement using the documents and participants from the specified agreement. OAuth scope options include agreement_write.',
	},
	'agreements.create': {
		riskLevel: 'destructive',
		description:
			'This is a primary endpoint which is used to create a new agreement. An agreement can be created using transientDocument, libraryDocument or a URL. You can create an agreement in one of the 3 mentioned states: a) DRAFT - to incrementally build the agreement before sending out, b) AUTHORING - to add/edit form fields in the agreement, c) IN_PROCESS - to immediately send the agreement. You can use the PUT /agreements/{agreementId}/state endpoint to transition an agreement between the above mentioned states. An allowed transition would follow the following sequence: DRAFT -> AUTHORING -> IN_PROCESS -> CANCELLED. Note - When creating an agreement via this endpoint with a custom workflow, the agreement will be created with an ESIGN signatureType regardless of the signatureType provided in the request. OAuth scope options include agreement_write. Sending can notify recipients and use transaction allowance, according to the requested state and account plan.',
	},
	'agreements.createFormFields': {
		riskLevel: 'destructive',
		description:
			'Adds template fields to an agreement in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.createMembersParticipantSetsDelegatedParticipantSets': {
		riskLevel: 'destructive',
		description:
			'Participants marked as delegator can call this API endpoint. OAuth scope options include agreement_write.',
	},
	'agreements.createMobileFocus': {
		riskLevel: 'destructive',
		description:
			'Create a mobilefocus specification for agreements in Acrobat Sign. OAuth scope options include agreement_write, agreement_read, library_read.',
	},
	'agreements.createReminders': {
		riskLevel: 'destructive',
		description:
			'Creates a reminder on the specified participants of an agreement identified by agreementId in the path in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.deleteDocuments': {
		riskLevel: 'destructive',
		description:
			'Deletes all the documents of an agreement in Acrobat Sign. OAuth scope options include agreement_retention.',
	},
	'agreements.deleteShares': {
		riskLevel: 'destructive',
		description:
			'Delete an agreement share in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.downloadAuditTrail': {
		riskLevel: 'read',
		description:
			'PDF file stream containing audit trail information. OAuth scope options include agreement_read.',
	},
	'agreements.downloadCombinedDocument': {
		riskLevel: 'read',
		description:
			'Retrieves a single combined PDF document for the documents associated with an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.downloadDocument': {
		riskLevel: 'read',
		description:
			'Retrieves the file stream of a document of an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.downloadFormData': {
		riskLevel: 'read',
		description:
			'This API can only be called by the creator of the agreement. OAuth scope options include agreement_read.',
	},
	'agreements.downloadSignerIdentityReport': {
		riskLevel: 'read',
		description:
			'PDF file stream containing signer identify information. OAuth scope options include agreement_read.',
	},
	'agreements.get': {
		riskLevel: 'read',
		description:
			'Retrieves the current status of an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getCombinedDocumentPagesInfo': {
		riskLevel: 'read',
		description:
			'Retrieves info of all pages of a combined PDF document for the documents associated with an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getFormFieldsMergeInfo': {
		riskLevel: 'read',
		description:
			'Retrieves the merge info stored with an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getMe': {
		riskLevel: 'read',
		description:
			'Retrieves the agreement information related to the api caller in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getMembersParticipantSets': {
		riskLevel: 'read',
		description:
			'Retrieves the participant set of an agreement identified by agreementId in the path in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getMembersParticipantSetsParticipantsSecurityOptions': {
		riskLevel: 'read',
		description:
			'Retrieves the security options for a particular participant in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getNote': {
		riskLevel: 'read',
		description:
			'Retrieves the latest note associated with an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getReminder': {
		riskLevel: 'read',
		description:
			'Retrieves a specific reminder associated with an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.getSettings': {
		riskLevel: 'read',
		description:
			'Get the settings for the agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.list': {
		riskLevel: 'read',
		description:
			'Retrieves agreements for the user in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.listDocuments': {
		riskLevel: 'read',
		description:
			'Retrieves the IDs of the documents of an agreement identified by agreementId in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves the events information for an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.listFormFields': {
		riskLevel: 'read',
		description:
			'Retrieves details of form fields of an agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.listMembers': {
		riskLevel: 'read',
		description:
			'Retrieves information of members of the agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.listReminders': {
		riskLevel: 'read',
		description:
			'Retrieves the reminders of an agreement, identified by agreementId in the path in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.listShares': {
		riskLevel: 'read',
		description:
			'Retrieves information of Shares of the agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'agreements.share': {
		riskLevel: 'destructive',
		description:
			'Share an agreement with someone in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.transferSender': {
		riskLevel: 'destructive',
		description:
			'This API can change sender for an agreement that has status of draft in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.update': {
		riskLevel: 'destructive',
		description:
			'Updates the draft agreement or update the expiration of an existing in progress agreement in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateFormFields': {
		riskLevel: 'destructive',
		description:
			'Updates form fields of an agreement. Form fields generated by text tags and FormFieldGenerators are not available to be modified until the agreement has been placed in AUTHORING mode in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateFormFieldsMergeInfo': {
		riskLevel: 'destructive',
		description:
			'Set the merge info for an agreement in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateMembersParticipantSets': {
		riskLevel: 'destructive',
		description:
			'Updates the participant set of an agreement identified by agreementId in the path in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateMembersParticipantSetsParticipantsReject': {
		riskLevel: 'destructive',
		description:
			'Rejects the agreement for a participant in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateMembersParticipantSetsParticipantsSecurityOptions': {
		riskLevel: 'destructive',
		description:
			'Updates the security options for a particular participant in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateNote': {
		riskLevel: 'destructive',
		description:
			'Updates the latest note associated with an agreement in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'agreements.updateReminder': {
		riskLevel: 'destructive',
		description:
			"You can only update an ACTIVE reminder, and can only update the status to 'CANCELED', update reminderParticipantIds, or update note. OAuth scope options include agreement_write.",
	},
	'agreements.updateState': {
		riskLevel: 'destructive',
		description:
			'This endpoint can be used by originator/sender of an agreement to transition between the states of agreement. An allowed transition would follow the following sequence: DRAFT -> AUTHORING -> IN_PROCESS -> CANCELLED. OAuth scope options include agreement_write.',
	},
	'agreements.updateVaulted': {
		riskLevel: 'destructive',
		description:
			'Complete the vaulting process and update the agreement as vaulted in Acrobat Sign. OAuth scope options include agreement_vault.',
	},
	'agreements.updateVisibility': {
		riskLevel: 'destructive',
		description:
			'Updates the visibility of an agreement in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'baseUris.get': {
		riskLevel: 'read',
		description:
			'Gets the base uri to access other APIs. In case other APIs are accessed from a different end point, it will be considered an invalid request in Acrobat Sign. OAuth scope options include account_read, account_write, addressbook_read, agreement_read, agreement_retention, agreement_send, agreement_sign, agreement_vault, agreement_write, application_read, application_write, library_read, library_retention, library_write, user_login, user_read, user_write, webhook_read, webhook_retention, webhook_write, widget_read, widget_sign, widget_write, workflow_read, workflow_write.',
	},
	'electronicSeals.get': {
		riskLevel: 'read',
		description:
			'Retrieves electronic seal configuration information in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'electronicSeals.list': {
		riskLevel: 'read',
		description:
			'Retrieves all available electronic seals that can be used by the caller in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new group in an account in Acrobat Sign. OAuth scope options include user_write.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing group in Acrobat Sign. OAuth scope options include user_write.',
	},
	'groups.deleteWebhookEndpoint': {
		riskLevel: 'destructive',
		description:
			'Deletes the webhook endpoint. OAuth scope options include webhook_retention.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Retrieves detailed information about the group in Acrobat Sign. OAuth scope options include user_read.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Retrieves all the groups in an account in Acrobat Sign. OAuth scope options include user_read.',
	},
	'groups.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves all events for group in Acrobat Sign. OAuth scope options include user_read.',
	},
	'groups.listUsers': {
		riskLevel: 'read',
		description:
			'Retrieves all the users in a group in Acrobat Sign. OAuth scope options include user_read.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing group in Acrobat Sign. OAuth scope options include user_write.',
	},
	'libraryDocuments.create': {
		riskLevel: 'write',
		description:
			'Creates a template that is placed in the library of the user for reuse in Acrobat Sign. OAuth scope options include library_write, agreement_read.',
	},
	'libraryDocuments.downloadAuditTrail': {
		riskLevel: 'read',
		description:
			'Retrieves the audit trail associated with a library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.downloadCombinedDocument': {
		riskLevel: 'read',
		description:
			'Retrieves the combined document associated with a library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.downloadDocument': {
		riskLevel: 'read',
		description:
			'Retrieves the file stream of a document of library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.downloadFormData': {
		riskLevel: 'read',
		description:
			'This API can only be called by the creator of the library document. OAuth scope options include library_read.',
	},
	'libraryDocuments.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.getMe': {
		riskLevel: 'read',
		description:
			'Retrieves the library document information related to the api caller in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.getNote': {
		riskLevel: 'read',
		description:
			'Retrieves the latest note of a library document for the API user in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.list': {
		riskLevel: 'read',
		description:
			'Retrieves library documents for a user in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.listDocuments': {
		riskLevel: 'read',
		description:
			'Retrieves the IDs of the documents associated with library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves the events information for a library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.listFormFields': {
		riskLevel: 'read',
		description:
			'Retrieves details of form fields of a library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.listMembers': {
		riskLevel: 'read',
		description:
			'Retrieves information of members (creator) of the library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.listShares': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a library document in Acrobat Sign. OAuth scope options include library_read.',
	},
	'libraryDocuments.update': {
		riskLevel: 'write',
		description:
			'Currently status, name, sharingMode and templateTypes of the library document can only be updated. OAuth scope options include library_write.',
	},
	'libraryDocuments.updateFormFields': {
		riskLevel: 'write',
		description:
			'When enabled for the account, if a field is required and its contentType is not DATA or CALC, assignee must be specified and cannot be null; otherwise the request fails with MISSING_FORM_FIELD_PROPERTY. OAuth scope options include library_write.',
	},
	'libraryDocuments.updateNote': {
		riskLevel: 'write',
		description:
			'Updates the latest note of a library document for the API user in Acrobat Sign. OAuth scope options include library_write.',
	},
	'libraryDocuments.updateShares': {
		riskLevel: 'write',
		description:
			'Updates library document sharing in Acrobat Sign. OAuth scope options include library_write.',
	},
	'libraryDocuments.updateState': {
		riskLevel: 'write',
		description:
			'Currently state can be changed from AUTHORING to ACTIVE, AUTHORING to REMOVED or ACTIVE to REMOVED. OAuth scope options include library_write.',
	},
	'libraryDocuments.updateVisibility': {
		riskLevel: 'write',
		description:
			'Updates the visibility of library document in Acrobat Sign. OAuth scope options include library_write.',
	},
	'megaSigns.create': {
		riskLevel: 'destructive',
		description:
			'This is a primary endpoint which is used to create a new bulk send. A bulk send can be created using transientDocument, libraryDocument or a URL. You can create a bulk send in AUTHORING state to prepare the document before send or in IN_PROCESS to immediately send it. You can use the PUT/megaSigns/{megaSignId}/state endpoint to transition the state of bulk send. An allowed transition would follow the following sequence: AUTHORING->IN_PROCESS -> CANCELLED. OAuth scope options include agreement_write. Sending can notify recipients and use transaction allowance, according to the requested state and account plan.',
	},
	'megaSigns.createReminders': {
		riskLevel: 'destructive',
		description:
			'Creates a reminder on the specified participants of the bulk send parent in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'megaSigns.downloadChildAgreementsInfo': {
		riskLevel: 'read',
		description:
			'CSV file stream containing form data information. OAuth scope options include agreement_read.',
	},
	'megaSigns.downloadCombinedDocument': {
		riskLevel: 'read',
		description:
			'Retrieves a single combined PDF document for the documents associated with the Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.downloadDocument': {
		riskLevel: 'read',
		description:
			'Raw stream of the file. OAuth scope options include agreement_read.',
	},
	'megaSigns.downloadErrorReport': {
		riskLevel: 'read',
		description:
			"Retrieves a report of errors that occurred during creation of the provided megaSign's child agreements in Acrobat Sign. OAuth scope options include agreement_read.",
	},
	'megaSigns.downloadFormData': {
		riskLevel: 'read',
		description:
			'CSV/JSON file stream containing form data information. OAuth scope options include agreement_read.',
	},
	'megaSigns.get': {
		riskLevel: 'read',
		description:
			'Get detailed information of the specified Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.getMe': {
		riskLevel: 'read',
		description:
			'Retrieves the Send in Bulk parent agreement information related to the api caller in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.getNote': {
		riskLevel: 'read',
		description:
			'Retrieves the latest note of a Send in Bulk parent agreement for the user in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.getReminder': {
		riskLevel: 'read',
		description:
			'Retrieves a specific reminder given the reminder id for the specified Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.list': {
		riskLevel: 'read',
		description:
			'Retrieves Send in Bulk parent agreements for a user in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.listAgreements': {
		riskLevel: 'read',
		description:
			'Get all the child agreements of the specified Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.listDocuments': {
		riskLevel: 'read',
		description:
			'Retrieves the IDs of the documents associated with a Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves the events information for the Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.listFormFields': {
		riskLevel: 'read',
		description:
			'Retrieves details of form fields of a Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.listMembers': {
		riskLevel: 'read',
		description:
			'Retrieves detailed member info along with IDs for different types of participants associated with the Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.listReminders': {
		riskLevel: 'read',
		description:
			'Retrieves the reminders of the specified Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_read.',
	},
	'megaSigns.share': {
		riskLevel: 'destructive',
		description:
			'Share a bulk send parent and all the child agreements with someone in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'megaSigns.update': {
		riskLevel: 'destructive',
		description:
			'Update the expirationTime on an existing bulk send parent and all the child agreements that are already out for signature in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'megaSigns.updateFormFields': {
		riskLevel: 'destructive',
		description:
			'Updates the details of form fields of a Send in Bulk parent agreement in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'megaSigns.updateNote': {
		riskLevel: 'destructive',
		description:
			'Updates the latest note of a Send in Bulk parent agreement for the user in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'megaSigns.updateReminder': {
		riskLevel: 'destructive',
		description:
			"You can only update an ACTIVE reminder, and can only update the status to 'CANCELED', update reminderParticipantIds, update allUnsigned or update note. OAuth scope options include agreement_write.",
	},
	'megaSigns.updateState': {
		riskLevel: 'destructive',
		description:
			'This endpoint can be used by creator of the bulk send to transition between the states of a bulk send. An allowed transition would follow the following sequence : AUTHORING->IN_PROCESS->CANCELLED. OAuth scope options include agreement_write.',
	},
	'megaSigns.updateVisibility': {
		riskLevel: 'destructive',
		description:
			'Updates the visibility of a bulk send in Acrobat Sign. OAuth scope options include agreement_write.',
	},
	'messageTemplates.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of message templates applicable to the current user in Acrobat Sign. OAuth scope options include user_read.',
	},
	'recipientGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieves the current state of a recipient group in Acrobat Sign. OAuth scope options include addressbook_read.',
	},
	'reports.downloadLatest': {
		riskLevel: 'read',
		description:
			'Downloads the most recent CSV file available for a scheduled report. Pre-requisite: The customer must set up a schedule from the CFBI Reporting UI (one-time setup) before using this API. Important: This API only downloads existing CSV files and does not trigger the generation of new files. Feature Flag: This API is gated behind the phone transaction reporting feature setting. OAuth scope options include agreement_read. A 202 response indicates Adobe is preparing the report; use the returned retry interval before trying again.',
	},
	'search.resources': {
		riskLevel: 'read',
		description:
			'Retrieves, searches, filters, and sorts agreements for the user in Acrobat Sign. OAuth scope options include agreement_read, library_read, widget_read.',
	},
	'transientDocuments.upload': {
		riskLevel: 'write',
		description:
			'The document uploaded through this call is referred to as transient since it is available only for 7 days after the upload. The returned transient document ID can be used in the API calls where the uploaded file needs to be referred. The transient document request is a multipart request consisting of three parts - filename, mime type and the file stream. You can only upload one file at a time in this request. OAuth scope options include agreement_write, agreement_sign, widget_write, library_write. Acrobat Sign retains the transient file ID for seven days.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new user in the Acrobat Sign system in Acrobat Sign. OAuth scope options include user_write.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieves detailed information about the user in the caller account in Acrobat Sign. OAuth scope options include user_read.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Retrieves all the users in an account in Acrobat Sign. OAuth scope options include user_read.',
	},
	'users.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves all events for user in Acrobat Sign. OAuth scope options include user_read.',
	},
	'users.listGroups': {
		riskLevel: 'read',
		description:
			'Retrieves the groups of the user in Acrobat Sign. OAuth scope options include user_read.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update an user in Acrobat Sign. OAuth scope options include user_write.',
	},
	'users.updateGroups': {
		riskLevel: 'destructive',
		description:
			'Updates the groups of the user in Acrobat Sign. OAuth scope options include user_write.',
	},
	'users.updateLocale': {
		riskLevel: 'destructive',
		description:
			'Updates the user locale in Acrobat Sign. OAuth scope options include user_write.',
	},
	'users.updateState': {
		riskLevel: 'destructive',
		description:
			'Activate/Deactivate a given user in Acrobat Sign. OAuth scope options include user_write.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'This is a primary endpoint which is used to create a new webhook. A webhook can only be created in ACTIVE state. Currently, webhooks are supported at four scopes - Account, Group, User and Resource. Before creating a webhook successfully at any of these scopes, Acrobat Sign verifies that the webhook URL that is provided in the registration request really intends to receive notifications and is a valid URL. There is a defined mechanism for this validation where Acrobat Sign makes an HTTPS GET request to the webhook URL. This request has a custom HTTP header X-AdobeSign-ClientId. The value of this header is the client ID of the application that is requesting to create the webhook. To register a webhook successfully, the webhook URL must respond to this verification request with an HTTPS 2XX response code, and also it must send back the same client ID value in one of the following two ways:In a custom response header, X-AdobeSign-ClientId. This is the same header which was passed in the request, and can be echoed back in the response. In the JSON response body of the response with the key of xAdobeSignClientId and its value being the same client ID that was sent in the request. On successful registration, Acrobat Sign sends a success response (any HTTPS 2XX code) to your client app with the unique webhook identifier and a Location header, which contains the URL of the webhook resource created in Acrobat Sign. To learn more, please refer Webhooks in Acrobat Sign Guide. OAuth scope options include webhook_write. For authenticated Corsair delivery, link an Adobe OAuth 2.0 webhook endpoint configured with the account’s custom header secret.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a webhook in Acrobat Sign. OAuth scope options include webhook_retention.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a webhook in Acrobat Sign. OAuth scope options include webhook_read.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Retrieves webhooks for a user in Acrobat Sign. OAuth scope options include webhook_read.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Updates a webhook in Acrobat Sign. OAuth scope options include webhook_write.',
	},
	'webhooks.updateState': {
		riskLevel: 'destructive',
		description:
			'Updates the state of a webhook identified by webhookId in the path in Acrobat Sign. OAuth scope options include webhook_write.',
	},
	'widgets.create': {
		riskLevel: 'destructive',
		description:
			'This is a primary endpoint which is used to create a new web form. You can create a web form in one of the 3 mentioned states: a) DRAFT - to incrementally build the web form, b) AUTHORING - to add/edit form fields in the web form, c) ACTIVE - to immediately host the web form. You can use the PUT /widgets/{widgetId}/state endpoint to transition a web form between the above mentioned states. An allowed transition would follow the any of the following sequences: DRAFT->AUTHORING->ACTIVE, ACTIVEINACTIVE, DRAFT->CANCELLED. OAuth scope options include widget_write. Sending can notify recipients and use transaction allowance, according to the requested state and account plan.',
	},
	'widgets.downloadAuditTrail': {
		riskLevel: 'read',
		description:
			'Retrieves the audit trail of a web form identified by widgetId in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.downloadCombinedDocument': {
		riskLevel: 'read',
		description:
			'Retrieves a single combined PDF document for the documents associated with a web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.downloadDocument': {
		riskLevel: 'read',
		description:
			'Retrieves the file stream of a document of a web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.downloadFormData': {
		riskLevel: 'read',
		description:
			'CSV/JSON file stream containing form data information. OAuth scope options include widget_read.',
	},
	'widgets.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.getMe': {
		riskLevel: 'read',
		description:
			'Retrieves the web form information related to the api caller in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.getMembersParticipantSets': {
		riskLevel: 'read',
		description:
			'Retrieves the participant set of a web form identified by widgetId in the path in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.getMembersParticipantSetsParticipantsSecurityOptions': {
		riskLevel: 'read',
		description:
			'Retrieves the security options for a particular participant in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.getNote': {
		riskLevel: 'read',
		description:
			'Retrieves the latest note of a web form for the API user in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.list': {
		riskLevel: 'read',
		description:
			'Retrieves web forms for a user in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.listAgreements': {
		riskLevel: 'read',
		description:
			'Retrieves agreements for the web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.listDocuments': {
		riskLevel: 'read',
		description:
			'Retrieves the IDs of the documents associated with web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieves the events information for a web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.listFormFields': {
		riskLevel: 'read',
		description:
			'Retrieves form fields for a web form in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.listMembers': {
		riskLevel: 'read',
		description:
			'Retrieves detailed member info along with IDs for different types of participants in Acrobat Sign. OAuth scope options include widget_read.',
	},
	'widgets.share': {
		riskLevel: 'destructive',
		description:
			'Share a web form with someone in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.update': {
		riskLevel: 'destructive',
		description:
			'Updates a web form in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.updateFormFields': {
		riskLevel: 'destructive',
		description:
			'Updates details of form fields of a web form in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.updateMembersCcParticipants': {
		riskLevel: 'destructive',
		description:
			'Updates the Email of CC participant of a Web Form identified by WidgetId in the path in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.updateMembersParticipantSets': {
		riskLevel: 'destructive',
		description:
			'Updates the Email of participant set of a Web Form identified by WidgetId in the path in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.updateMembersParticipantSetsParticipantsSecurityOptions': {
		riskLevel: 'destructive',
		description:
			'Updates the security options for a particular participant in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.updateNote': {
		riskLevel: 'destructive',
		description:
			'Updates the latest note of a web form for the API user in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'widgets.updateState': {
		riskLevel: 'destructive',
		description:
			'This endpoint can be used by creator of the web form to transition between the states of web form. An allowed transition would follow any of the following sequence : DRAFT->AUTHORING->ACTIVE, ACTIVEINACTIVE, DRAFT->CANCELLED. OAuth scope options include widget_write.',
	},
	'widgets.updateVisibility': {
		riskLevel: 'destructive',
		description:
			'Updates the visibility of web form in Acrobat Sign. OAuth scope options include widget_write.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a workflow in Acrobat Sign. OAuth scope options include workflow_read.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'Retrieves workflows for a user in Acrobat Sign. OAuth scope options include workflow_read.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof adobesignEndpointsNested
>;
