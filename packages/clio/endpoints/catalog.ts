// Generated with endpoints/operation-types.ts from Clio's OpenAPI spec:
// one entry per operation in clio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { clioSchemaEntry } from './openapi-schema';
import { createClioOperation as op } from './operations';

export const clioEndpointsNested = {
	activities: {
		create: op('activities.create'),
		delete: op('activities.delete'),
		get: op('activities.get'),
		list: op('activities.list'),
		update: op('activities.update'),
	},
	activityDescriptions: {
		create: op('activityDescriptions.create'),
		delete: op('activityDescriptions.delete'),
		get: op('activityDescriptions.get'),
		list: op('activityDescriptions.list'),
		update: op('activityDescriptions.update'),
	},
	activityRates: {
		create: op('activityRates.create'),
		delete: op('activityRates.delete'),
		get: op('activityRates.get'),
		list: op('activityRates.list'),
		update: op('activityRates.update'),
	},
	allocations: {
		get: op('allocations.get'),
		list: op('allocations.list'),
	},
	bankAccounts: {
		create: op('bankAccounts.create'),
		delete: op('bankAccounts.delete'),
		get: op('bankAccounts.get'),
		list: op('bankAccounts.list'),
		update: op('bankAccounts.update'),
	},
	bankTransactions: {
		create: op('bankTransactions.create'),
		delete: op('bankTransactions.delete'),
		get: op('bankTransactions.get'),
		list: op('bankTransactions.list'),
		update: op('bankTransactions.update'),
	},
	bankTransfers: {
		get: op('bankTransfers.get'),
	},
	billThemes: {
		list: op('billThemes.list'),
		update: op('billThemes.update'),
	},
	billableClients: {
		list: op('billableClients.list'),
	},
	billableMatters: {
		list: op('billableMatters.list'),
		listIds: op('billableMatters.listIds'),
	},
	billingSettings: {
		get: op('billingSettings.get'),
	},
	bills: {
		delete: op('bills.delete'),
		get: op('bills.get'),
		list: op('bills.list'),
		markAsSent: op('bills.markAsSent'),
		preview: op('bills.preview'),
		update: op('bills.update'),
	},
	calendarEntries: {
		create: op('calendarEntries.create'),
		delete: op('calendarEntries.delete'),
		get: op('calendarEntries.get'),
		list: op('calendarEntries.list'),
		update: op('calendarEntries.update'),
	},
	calendarEntryEventTypes: {
		create: op('calendarEntryEventTypes.create'),
		delete: op('calendarEntryEventTypes.delete'),
		get: op('calendarEntryEventTypes.get'),
		list: op('calendarEntryEventTypes.list'),
		update: op('calendarEntryEventTypes.update'),
	},
	calendarVisibilities: {
		get: op('calendarVisibilities.get'),
		list: op('calendarVisibilities.list'),
		update: op('calendarVisibilities.update'),
	},
	calendars: {
		create: op('calendars.create'),
		delete: op('calendars.delete'),
		get: op('calendars.get'),
		list: op('calendars.list'),
		update: op('calendars.update'),
	},
	clients: {
		get: op('clients.get'),
	},
	clioPaymentsLinks: {
		create: op('clioPaymentsLinks.create'),
		get: op('clioPaymentsLinks.get'),
		list: op('clioPaymentsLinks.list'),
		update: op('clioPaymentsLinks.update'),
	},
	clioPaymentsPayments: {
		get: op('clioPaymentsPayments.get'),
		list: op('clioPaymentsPayments.list'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
	},
	communications: {
		create: op('communications.create'),
		delete: op('communications.delete'),
		get: op('communications.get'),
		list: op('communications.list'),
		update: op('communications.update'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	conversationMessages: {
		create: op('conversationMessages.create'),
		get: op('conversationMessages.get'),
		list: op('conversationMessages.list'),
	},
	conversations: {
		get: op('conversations.get'),
		list: op('conversations.list'),
		update: op('conversations.update'),
	},
	creditMemos: {
		get: op('creditMemos.get'),
		list: op('creditMemos.list'),
	},
	currencies: {
		list: op('currencies.list'),
	},
	customActions: {
		create: op('customActions.create'),
		delete: op('customActions.delete'),
		get: op('customActions.get'),
		list: op('customActions.list'),
		update: op('customActions.update'),
	},
	customFieldSets: {
		create: op('customFieldSets.create'),
		delete: op('customFieldSets.delete'),
		get: op('customFieldSets.get'),
		list: op('customFieldSets.list'),
		update: op('customFieldSets.update'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	damages: {
		create: op('damages.create'),
		delete: op('damages.delete'),
		get: op('damages.get'),
		list: op('damages.list'),
		update: op('damages.update'),
	},
	documentArchives: {
		create: op('documentArchives.create'),
		download: op('documentArchives.download'),
		get: op('documentArchives.get'),
	},
	documentAutomations: {
		create: op('documentAutomations.create'),
		get: op('documentAutomations.get'),
		list: op('documentAutomations.list'),
	},
	documentCategories: {
		create: op('documentCategories.create'),
		delete: op('documentCategories.delete'),
		get: op('documentCategories.get'),
		list: op('documentCategories.list'),
		update: op('documentCategories.update'),
	},
	documentTemplates: {
		create: op('documentTemplates.create'),
		delete: op('documentTemplates.delete'),
		download: op('documentTemplates.download'),
		get: op('documentTemplates.get'),
		list: op('documentTemplates.list'),
		update: op('documentTemplates.update'),
	},
	documentVersions: {
		list: op('documentVersions.list'),
		saveAsLatestVersion: op('documentVersions.saveAsLatestVersion'),
	},
	documents: {
		copy: op('documents.copy'),
		create: op('documents.create'),
		delete: op('documents.delete'),
		download: op('documents.download'),
		get: op('documents.get'),
		list: op('documents.list'),
		update: op('documents.update'),
	},
	emailAddresses: {
		list: op('emailAddresses.list'),
	},
	eventMetrics: {
		list: op('eventMetrics.list'),
	},
	expenseCategories: {
		create: op('expenseCategories.create'),
		delete: op('expenseCategories.delete'),
		get: op('expenseCategories.get'),
		list: op('expenseCategories.list'),
		update: op('expenseCategories.update'),
	},
	fixedFeeCategories: {
		create: op('fixedFeeCategories.create'),
		delete: op('fixedFeeCategories.delete'),
		get: op('fixedFeeCategories.get'),
		list: op('fixedFeeCategories.list'),
		update: op('fixedFeeCategories.update'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		listContents: op('folders.listContents'),
		update: op('folders.update'),
	},
	grantFundingSources: {
		create: op('grantFundingSources.create'),
		delete: op('grantFundingSources.delete'),
		list: op('grantFundingSources.list'),
		update: op('grantFundingSources.update'),
	},
	grants: {
		create: op('grants.create'),
		delete: op('grants.delete'),
		get: op('grants.get'),
		list: op('grants.list'),
		update: op('grants.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	interestCharges: {
		delete: op('interestCharges.delete'),
		list: op('interestCharges.list'),
	},
	jurisdictions: {
		get: op('jurisdictions.get'),
		list: op('jurisdictions.list'),
	},
	jurisdictionsToTriggers: {
		get: op('jurisdictionsToTriggers.get'),
		list: op('jurisdictionsToTriggers.list'),
	},
	laukCivilCertificatedRates: {
		list: op('laukCivilCertificatedRates.list'),
	},
	laukCivilControlledRates: {
		list: op('laukCivilControlledRates.list'),
	},
	laukCriminalControlledRates: {
		list: op('laukCriminalControlledRates.list'),
	},
	laukExpenseCategories: {
		list: op('laukExpenseCategories.list'),
	},
	lineItems: {
		delete: op('lineItems.delete'),
		list: op('lineItems.list'),
		update: op('lineItems.update'),
	},
	logEntries: {
		list: op('logEntries.list'),
	},
	matterContacts: {
		list: op('matterContacts.list'),
	},
	matterDockets: {
		create: op('matterDockets.create'),
		delete: op('matterDockets.delete'),
		get: op('matterDockets.get'),
		list: op('matterDockets.list'),
		preview: op('matterDockets.preview'),
	},
	matterProtectedFunds: {
		list: op('matterProtectedFunds.list'),
		listForAccount: op('matterProtectedFunds.listForAccount'),
	},
	matterStages: {
		list: op('matterStages.list'),
	},
	matterTransfers: {
		create: op('matterTransfers.create'),
		get: op('matterTransfers.get'),
		update: op('matterTransfers.update'),
	},
	matters: {
		create: op('matters.create'),
		delete: op('matters.delete'),
		get: op('matters.get'),
		list: op('matters.list'),
		update: op('matters.update'),
	},
	medicalBills: {
		delete: op('medicalBills.delete'),
		update: op('medicalBills.update'),
	},
	medicalRecords: {
		delete: op('medicalRecords.delete'),
		update: op('medicalRecords.update'),
	},
	medicalRecordsRequests: {
		create: op('medicalRecordsRequests.create'),
		delete: op('medicalRecordsRequests.delete'),
		get: op('medicalRecordsRequests.get'),
		list: op('medicalRecordsRequests.list'),
		update: op('medicalRecordsRequests.update'),
	},
	myEvents: {
		delete: op('myEvents.delete'),
		list: op('myEvents.list'),
		update: op('myEvents.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	outstandingClientBalances: {
		list: op('outstandingClientBalances.list'),
	},
	phoneNumbers: {
		list: op('phoneNumbers.list'),
	},
	practiceAreaSettings: {
		create: op('practiceAreaSettings.create'),
		delete: op('practiceAreaSettings.delete'),
		get: op('practiceAreaSettings.get'),
		list: op('practiceAreaSettings.list'),
		update: op('practiceAreaSettings.update'),
	},
	practiceAreas: {
		create: op('practiceAreas.create'),
		delete: op('practiceAreas.delete'),
		get: op('practiceAreas.get'),
		list: op('practiceAreas.list'),
		update: op('practiceAreas.update'),
	},
	rateTableAssignments: {
		list: op('rateTableAssignments.list'),
	},
	rateTableCategories: {
		adjustRates: op('rateTableCategories.adjustRates'),
		create: op('rateTableCategories.create'),
		delete: op('rateTableCategories.delete'),
		update: op('rateTableCategories.update'),
	},
	rateTableRates: {
		create: op('rateTableRates.create'),
	},
	rateTableTimekeepers: {
		adjustRates: op('rateTableTimekeepers.adjustRates'),
		create: op('rateTableTimekeepers.create'),
		delete: op('rateTableTimekeepers.delete'),
		list: op('rateTableTimekeepers.list'),
		reassign: op('rateTableTimekeepers.reassign'),
	},
	rateTables: {
		activate: op('rateTables.activate'),
		archive: op('rateTables.archive'),
		copy: op('rateTables.copy'),
		create: op('rateTables.create'),
		deactivate: op('rateTables.deactivate'),
		delete: op('rateTables.delete'),
		get: op('rateTables.get'),
		list: op('rateTables.list'),
		unarchive: op('rateTables.unarchive'),
		update: op('rateTables.update'),
	},
	relatedContacts: {
		list: op('relatedContacts.list'),
	},
	relationships: {
		create: op('relationships.create'),
		delete: op('relationships.delete'),
		get: op('relationships.get'),
		list: op('relationships.list'),
		update: op('relationships.update'),
	},
	reminders: {
		create: op('reminders.create'),
		delete: op('reminders.delete'),
		get: op('reminders.get'),
		list: op('reminders.list'),
		update: op('reminders.update'),
	},
	reportPresets: {
		create: op('reportPresets.create'),
		delete: op('reportPresets.delete'),
		generateReport: op('reportPresets.generateReport'),
		get: op('reportPresets.get'),
		list: op('reportPresets.list'),
		update: op('reportPresets.update'),
	},
	reportSchedules: {
		create: op('reportSchedules.create'),
		delete: op('reportSchedules.delete'),
		get: op('reportSchedules.get'),
		list: op('reportSchedules.list'),
		update: op('reportSchedules.update'),
	},
	reports: {
		create: op('reports.create'),
		download: op('reports.download'),
		get: op('reports.get'),
		list: op('reports.list'),
	},
	safeCustodyPacketLocations: {
		create: op('safeCustodyPacketLocations.create'),
		list: op('safeCustodyPacketLocations.list'),
	},
	safeCustodyPackets: {
		create: op('safeCustodyPackets.create'),
		get: op('safeCustodyPackets.get'),
		list: op('safeCustodyPackets.list'),
		update: op('safeCustodyPackets.update'),
	},
	safeCustodyRecords: {
		changeState: op('safeCustodyRecords.changeState'),
		create: op('safeCustodyRecords.create'),
		get: op('safeCustodyRecords.get'),
		list: op('safeCustodyRecords.list'),
		update: op('safeCustodyRecords.update'),
	},
	serviceTypes: {
		get: op('serviceTypes.get'),
		list: op('serviceTypes.list'),
	},
	taskTemplateLists: {
		copy: op('taskTemplateLists.copy'),
		create: op('taskTemplateLists.create'),
		delete: op('taskTemplateLists.delete'),
		get: op('taskTemplateLists.get'),
		list: op('taskTemplateLists.list'),
		update: op('taskTemplateLists.update'),
	},
	taskTemplates: {
		create: op('taskTemplates.create'),
		delete: op('taskTemplates.delete'),
		get: op('taskTemplates.get'),
		list: op('taskTemplates.list'),
		update: op('taskTemplates.update'),
	},
	taskTypes: {
		create: op('taskTypes.create'),
		get: op('taskTypes.get'),
		list: op('taskTypes.list'),
		update: op('taskTypes.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	taxRateConfigurations: {
		create: op('taxRateConfigurations.create'),
		delete: op('taxRateConfigurations.delete'),
		get: op('taxRateConfigurations.get'),
		list: op('taxRateConfigurations.list'),
		update: op('taxRateConfigurations.update'),
	},
	textSnippets: {
		create: op('textSnippets.create'),
		delete: op('textSnippets.delete'),
		get: op('textSnippets.get'),
		list: op('textSnippets.list'),
		update: op('textSnippets.update'),
	},
	timers: {
		create: op('timers.create'),
		delete: op('timers.delete'),
		get: op('timers.get'),
	},
	trustLineItems: {
		list: op('trustLineItems.list'),
		update: op('trustLineItems.update'),
	},
	trustRequests: {
		create: op('trustRequests.create'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		whoAmI: op('users.whoAmI'),
	},
	utbmsCodes: {
		get: op('utbmsCodes.get'),
		list: op('utbmsCodes.list'),
	},
	utbmsSets: {
		list: op('utbmsSets.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const clioEndpointSchemas = {
	'activities.create': clioSchemaEntry('activities.create'),
	'activities.delete': clioSchemaEntry('activities.delete'),
	'activities.get': clioSchemaEntry('activities.get'),
	'activities.list': clioSchemaEntry('activities.list'),
	'activities.update': clioSchemaEntry('activities.update'),
	'activityDescriptions.create': clioSchemaEntry('activityDescriptions.create'),
	'activityDescriptions.delete': clioSchemaEntry('activityDescriptions.delete'),
	'activityDescriptions.get': clioSchemaEntry('activityDescriptions.get'),
	'activityDescriptions.list': clioSchemaEntry('activityDescriptions.list'),
	'activityDescriptions.update': clioSchemaEntry('activityDescriptions.update'),
	'activityRates.create': clioSchemaEntry('activityRates.create'),
	'activityRates.delete': clioSchemaEntry('activityRates.delete'),
	'activityRates.get': clioSchemaEntry('activityRates.get'),
	'activityRates.list': clioSchemaEntry('activityRates.list'),
	'activityRates.update': clioSchemaEntry('activityRates.update'),
	'allocations.get': clioSchemaEntry('allocations.get'),
	'allocations.list': clioSchemaEntry('allocations.list'),
	'bankAccounts.create': clioSchemaEntry('bankAccounts.create'),
	'bankAccounts.delete': clioSchemaEntry('bankAccounts.delete'),
	'bankAccounts.get': clioSchemaEntry('bankAccounts.get'),
	'bankAccounts.list': clioSchemaEntry('bankAccounts.list'),
	'bankAccounts.update': clioSchemaEntry('bankAccounts.update'),
	'bankTransactions.create': clioSchemaEntry('bankTransactions.create'),
	'bankTransactions.delete': clioSchemaEntry('bankTransactions.delete'),
	'bankTransactions.get': clioSchemaEntry('bankTransactions.get'),
	'bankTransactions.list': clioSchemaEntry('bankTransactions.list'),
	'bankTransactions.update': clioSchemaEntry('bankTransactions.update'),
	'bankTransfers.get': clioSchemaEntry('bankTransfers.get'),
	'billThemes.list': clioSchemaEntry('billThemes.list'),
	'billThemes.update': clioSchemaEntry('billThemes.update'),
	'billableClients.list': clioSchemaEntry('billableClients.list'),
	'billableMatters.list': clioSchemaEntry('billableMatters.list'),
	'billableMatters.listIds': clioSchemaEntry('billableMatters.listIds'),
	'billingSettings.get': clioSchemaEntry('billingSettings.get'),
	'bills.delete': clioSchemaEntry('bills.delete'),
	'bills.get': clioSchemaEntry('bills.get'),
	'bills.list': clioSchemaEntry('bills.list'),
	'bills.markAsSent': clioSchemaEntry('bills.markAsSent'),
	'bills.preview': clioSchemaEntry('bills.preview'),
	'bills.update': clioSchemaEntry('bills.update'),
	'calendarEntries.create': clioSchemaEntry('calendarEntries.create'),
	'calendarEntries.delete': clioSchemaEntry('calendarEntries.delete'),
	'calendarEntries.get': clioSchemaEntry('calendarEntries.get'),
	'calendarEntries.list': clioSchemaEntry('calendarEntries.list'),
	'calendarEntries.update': clioSchemaEntry('calendarEntries.update'),
	'calendarEntryEventTypes.create': clioSchemaEntry(
		'calendarEntryEventTypes.create',
	),
	'calendarEntryEventTypes.delete': clioSchemaEntry(
		'calendarEntryEventTypes.delete',
	),
	'calendarEntryEventTypes.get': clioSchemaEntry('calendarEntryEventTypes.get'),
	'calendarEntryEventTypes.list': clioSchemaEntry(
		'calendarEntryEventTypes.list',
	),
	'calendarEntryEventTypes.update': clioSchemaEntry(
		'calendarEntryEventTypes.update',
	),
	'calendarVisibilities.get': clioSchemaEntry('calendarVisibilities.get'),
	'calendarVisibilities.list': clioSchemaEntry('calendarVisibilities.list'),
	'calendarVisibilities.update': clioSchemaEntry('calendarVisibilities.update'),
	'calendars.create': clioSchemaEntry('calendars.create'),
	'calendars.delete': clioSchemaEntry('calendars.delete'),
	'calendars.get': clioSchemaEntry('calendars.get'),
	'calendars.list': clioSchemaEntry('calendars.list'),
	'calendars.update': clioSchemaEntry('calendars.update'),
	'clients.get': clioSchemaEntry('clients.get'),
	'clioPaymentsLinks.create': clioSchemaEntry('clioPaymentsLinks.create'),
	'clioPaymentsLinks.get': clioSchemaEntry('clioPaymentsLinks.get'),
	'clioPaymentsLinks.list': clioSchemaEntry('clioPaymentsLinks.list'),
	'clioPaymentsLinks.update': clioSchemaEntry('clioPaymentsLinks.update'),
	'clioPaymentsPayments.get': clioSchemaEntry('clioPaymentsPayments.get'),
	'clioPaymentsPayments.list': clioSchemaEntry('clioPaymentsPayments.list'),
	'comments.create': clioSchemaEntry('comments.create'),
	'comments.delete': clioSchemaEntry('comments.delete'),
	'comments.get': clioSchemaEntry('comments.get'),
	'comments.list': clioSchemaEntry('comments.list'),
	'comments.update': clioSchemaEntry('comments.update'),
	'communications.create': clioSchemaEntry('communications.create'),
	'communications.delete': clioSchemaEntry('communications.delete'),
	'communications.get': clioSchemaEntry('communications.get'),
	'communications.list': clioSchemaEntry('communications.list'),
	'communications.update': clioSchemaEntry('communications.update'),
	'contacts.create': clioSchemaEntry('contacts.create'),
	'contacts.delete': clioSchemaEntry('contacts.delete'),
	'contacts.get': clioSchemaEntry('contacts.get'),
	'contacts.list': clioSchemaEntry('contacts.list'),
	'contacts.update': clioSchemaEntry('contacts.update'),
	'conversationMessages.create': clioSchemaEntry('conversationMessages.create'),
	'conversationMessages.get': clioSchemaEntry('conversationMessages.get'),
	'conversationMessages.list': clioSchemaEntry('conversationMessages.list'),
	'conversations.get': clioSchemaEntry('conversations.get'),
	'conversations.list': clioSchemaEntry('conversations.list'),
	'conversations.update': clioSchemaEntry('conversations.update'),
	'creditMemos.get': clioSchemaEntry('creditMemos.get'),
	'creditMemos.list': clioSchemaEntry('creditMemos.list'),
	'currencies.list': clioSchemaEntry('currencies.list'),
	'customActions.create': clioSchemaEntry('customActions.create'),
	'customActions.delete': clioSchemaEntry('customActions.delete'),
	'customActions.get': clioSchemaEntry('customActions.get'),
	'customActions.list': clioSchemaEntry('customActions.list'),
	'customActions.update': clioSchemaEntry('customActions.update'),
	'customFieldSets.create': clioSchemaEntry('customFieldSets.create'),
	'customFieldSets.delete': clioSchemaEntry('customFieldSets.delete'),
	'customFieldSets.get': clioSchemaEntry('customFieldSets.get'),
	'customFieldSets.list': clioSchemaEntry('customFieldSets.list'),
	'customFieldSets.update': clioSchemaEntry('customFieldSets.update'),
	'customFields.create': clioSchemaEntry('customFields.create'),
	'customFields.delete': clioSchemaEntry('customFields.delete'),
	'customFields.get': clioSchemaEntry('customFields.get'),
	'customFields.list': clioSchemaEntry('customFields.list'),
	'customFields.update': clioSchemaEntry('customFields.update'),
	'damages.create': clioSchemaEntry('damages.create'),
	'damages.delete': clioSchemaEntry('damages.delete'),
	'damages.get': clioSchemaEntry('damages.get'),
	'damages.list': clioSchemaEntry('damages.list'),
	'damages.update': clioSchemaEntry('damages.update'),
	'documentArchives.create': clioSchemaEntry('documentArchives.create'),
	'documentArchives.download': clioSchemaEntry('documentArchives.download'),
	'documentArchives.get': clioSchemaEntry('documentArchives.get'),
	'documentAutomations.create': clioSchemaEntry('documentAutomations.create'),
	'documentAutomations.get': clioSchemaEntry('documentAutomations.get'),
	'documentAutomations.list': clioSchemaEntry('documentAutomations.list'),
	'documentCategories.create': clioSchemaEntry('documentCategories.create'),
	'documentCategories.delete': clioSchemaEntry('documentCategories.delete'),
	'documentCategories.get': clioSchemaEntry('documentCategories.get'),
	'documentCategories.list': clioSchemaEntry('documentCategories.list'),
	'documentCategories.update': clioSchemaEntry('documentCategories.update'),
	'documentTemplates.create': clioSchemaEntry('documentTemplates.create'),
	'documentTemplates.delete': clioSchemaEntry('documentTemplates.delete'),
	'documentTemplates.download': clioSchemaEntry('documentTemplates.download'),
	'documentTemplates.get': clioSchemaEntry('documentTemplates.get'),
	'documentTemplates.list': clioSchemaEntry('documentTemplates.list'),
	'documentTemplates.update': clioSchemaEntry('documentTemplates.update'),
	'documentVersions.list': clioSchemaEntry('documentVersions.list'),
	'documentVersions.saveAsLatestVersion': clioSchemaEntry(
		'documentVersions.saveAsLatestVersion',
	),
	'documents.copy': clioSchemaEntry('documents.copy'),
	'documents.create': clioSchemaEntry('documents.create'),
	'documents.delete': clioSchemaEntry('documents.delete'),
	'documents.download': clioSchemaEntry('documents.download'),
	'documents.get': clioSchemaEntry('documents.get'),
	'documents.list': clioSchemaEntry('documents.list'),
	'documents.update': clioSchemaEntry('documents.update'),
	'emailAddresses.list': clioSchemaEntry('emailAddresses.list'),
	'eventMetrics.list': clioSchemaEntry('eventMetrics.list'),
	'expenseCategories.create': clioSchemaEntry('expenseCategories.create'),
	'expenseCategories.delete': clioSchemaEntry('expenseCategories.delete'),
	'expenseCategories.get': clioSchemaEntry('expenseCategories.get'),
	'expenseCategories.list': clioSchemaEntry('expenseCategories.list'),
	'expenseCategories.update': clioSchemaEntry('expenseCategories.update'),
	'fixedFeeCategories.create': clioSchemaEntry('fixedFeeCategories.create'),
	'fixedFeeCategories.delete': clioSchemaEntry('fixedFeeCategories.delete'),
	'fixedFeeCategories.get': clioSchemaEntry('fixedFeeCategories.get'),
	'fixedFeeCategories.list': clioSchemaEntry('fixedFeeCategories.list'),
	'fixedFeeCategories.update': clioSchemaEntry('fixedFeeCategories.update'),
	'folders.create': clioSchemaEntry('folders.create'),
	'folders.delete': clioSchemaEntry('folders.delete'),
	'folders.get': clioSchemaEntry('folders.get'),
	'folders.list': clioSchemaEntry('folders.list'),
	'folders.listContents': clioSchemaEntry('folders.listContents'),
	'folders.update': clioSchemaEntry('folders.update'),
	'grantFundingSources.create': clioSchemaEntry('grantFundingSources.create'),
	'grantFundingSources.delete': clioSchemaEntry('grantFundingSources.delete'),
	'grantFundingSources.list': clioSchemaEntry('grantFundingSources.list'),
	'grantFundingSources.update': clioSchemaEntry('grantFundingSources.update'),
	'grants.create': clioSchemaEntry('grants.create'),
	'grants.delete': clioSchemaEntry('grants.delete'),
	'grants.get': clioSchemaEntry('grants.get'),
	'grants.list': clioSchemaEntry('grants.list'),
	'grants.update': clioSchemaEntry('grants.update'),
	'groups.create': clioSchemaEntry('groups.create'),
	'groups.delete': clioSchemaEntry('groups.delete'),
	'groups.get': clioSchemaEntry('groups.get'),
	'groups.list': clioSchemaEntry('groups.list'),
	'groups.update': clioSchemaEntry('groups.update'),
	'interestCharges.delete': clioSchemaEntry('interestCharges.delete'),
	'interestCharges.list': clioSchemaEntry('interestCharges.list'),
	'jurisdictions.get': clioSchemaEntry('jurisdictions.get'),
	'jurisdictions.list': clioSchemaEntry('jurisdictions.list'),
	'jurisdictionsToTriggers.get': clioSchemaEntry('jurisdictionsToTriggers.get'),
	'jurisdictionsToTriggers.list': clioSchemaEntry(
		'jurisdictionsToTriggers.list',
	),
	'laukCivilCertificatedRates.list': clioSchemaEntry(
		'laukCivilCertificatedRates.list',
	),
	'laukCivilControlledRates.list': clioSchemaEntry(
		'laukCivilControlledRates.list',
	),
	'laukCriminalControlledRates.list': clioSchemaEntry(
		'laukCriminalControlledRates.list',
	),
	'laukExpenseCategories.list': clioSchemaEntry('laukExpenseCategories.list'),
	'lineItems.delete': clioSchemaEntry('lineItems.delete'),
	'lineItems.list': clioSchemaEntry('lineItems.list'),
	'lineItems.update': clioSchemaEntry('lineItems.update'),
	'logEntries.list': clioSchemaEntry('logEntries.list'),
	'matterContacts.list': clioSchemaEntry('matterContacts.list'),
	'matterDockets.create': clioSchemaEntry('matterDockets.create'),
	'matterDockets.delete': clioSchemaEntry('matterDockets.delete'),
	'matterDockets.get': clioSchemaEntry('matterDockets.get'),
	'matterDockets.list': clioSchemaEntry('matterDockets.list'),
	'matterDockets.preview': clioSchemaEntry('matterDockets.preview'),
	'matterProtectedFunds.list': clioSchemaEntry('matterProtectedFunds.list'),
	'matterProtectedFunds.listForAccount': clioSchemaEntry(
		'matterProtectedFunds.listForAccount',
	),
	'matterStages.list': clioSchemaEntry('matterStages.list'),
	'matterTransfers.create': clioSchemaEntry('matterTransfers.create'),
	'matterTransfers.get': clioSchemaEntry('matterTransfers.get'),
	'matterTransfers.update': clioSchemaEntry('matterTransfers.update'),
	'matters.create': clioSchemaEntry('matters.create'),
	'matters.delete': clioSchemaEntry('matters.delete'),
	'matters.get': clioSchemaEntry('matters.get'),
	'matters.list': clioSchemaEntry('matters.list'),
	'matters.update': clioSchemaEntry('matters.update'),
	'medicalBills.delete': clioSchemaEntry('medicalBills.delete'),
	'medicalBills.update': clioSchemaEntry('medicalBills.update'),
	'medicalRecords.delete': clioSchemaEntry('medicalRecords.delete'),
	'medicalRecords.update': clioSchemaEntry('medicalRecords.update'),
	'medicalRecordsRequests.create': clioSchemaEntry(
		'medicalRecordsRequests.create',
	),
	'medicalRecordsRequests.delete': clioSchemaEntry(
		'medicalRecordsRequests.delete',
	),
	'medicalRecordsRequests.get': clioSchemaEntry('medicalRecordsRequests.get'),
	'medicalRecordsRequests.list': clioSchemaEntry('medicalRecordsRequests.list'),
	'medicalRecordsRequests.update': clioSchemaEntry(
		'medicalRecordsRequests.update',
	),
	'myEvents.delete': clioSchemaEntry('myEvents.delete'),
	'myEvents.list': clioSchemaEntry('myEvents.list'),
	'myEvents.update': clioSchemaEntry('myEvents.update'),
	'notes.create': clioSchemaEntry('notes.create'),
	'notes.delete': clioSchemaEntry('notes.delete'),
	'notes.get': clioSchemaEntry('notes.get'),
	'notes.list': clioSchemaEntry('notes.list'),
	'notes.update': clioSchemaEntry('notes.update'),
	'outstandingClientBalances.list': clioSchemaEntry(
		'outstandingClientBalances.list',
	),
	'phoneNumbers.list': clioSchemaEntry('phoneNumbers.list'),
	'practiceAreaSettings.create': clioSchemaEntry('practiceAreaSettings.create'),
	'practiceAreaSettings.delete': clioSchemaEntry('practiceAreaSettings.delete'),
	'practiceAreaSettings.get': clioSchemaEntry('practiceAreaSettings.get'),
	'practiceAreaSettings.list': clioSchemaEntry('practiceAreaSettings.list'),
	'practiceAreaSettings.update': clioSchemaEntry('practiceAreaSettings.update'),
	'practiceAreas.create': clioSchemaEntry('practiceAreas.create'),
	'practiceAreas.delete': clioSchemaEntry('practiceAreas.delete'),
	'practiceAreas.get': clioSchemaEntry('practiceAreas.get'),
	'practiceAreas.list': clioSchemaEntry('practiceAreas.list'),
	'practiceAreas.update': clioSchemaEntry('practiceAreas.update'),
	'rateTableAssignments.list': clioSchemaEntry('rateTableAssignments.list'),
	'rateTableCategories.adjustRates': clioSchemaEntry(
		'rateTableCategories.adjustRates',
	),
	'rateTableCategories.create': clioSchemaEntry('rateTableCategories.create'),
	'rateTableCategories.delete': clioSchemaEntry('rateTableCategories.delete'),
	'rateTableCategories.update': clioSchemaEntry('rateTableCategories.update'),
	'rateTableRates.create': clioSchemaEntry('rateTableRates.create'),
	'rateTableTimekeepers.adjustRates': clioSchemaEntry(
		'rateTableTimekeepers.adjustRates',
	),
	'rateTableTimekeepers.create': clioSchemaEntry('rateTableTimekeepers.create'),
	'rateTableTimekeepers.delete': clioSchemaEntry('rateTableTimekeepers.delete'),
	'rateTableTimekeepers.list': clioSchemaEntry('rateTableTimekeepers.list'),
	'rateTableTimekeepers.reassign': clioSchemaEntry(
		'rateTableTimekeepers.reassign',
	),
	'rateTables.activate': clioSchemaEntry('rateTables.activate'),
	'rateTables.archive': clioSchemaEntry('rateTables.archive'),
	'rateTables.copy': clioSchemaEntry('rateTables.copy'),
	'rateTables.create': clioSchemaEntry('rateTables.create'),
	'rateTables.deactivate': clioSchemaEntry('rateTables.deactivate'),
	'rateTables.delete': clioSchemaEntry('rateTables.delete'),
	'rateTables.get': clioSchemaEntry('rateTables.get'),
	'rateTables.list': clioSchemaEntry('rateTables.list'),
	'rateTables.unarchive': clioSchemaEntry('rateTables.unarchive'),
	'rateTables.update': clioSchemaEntry('rateTables.update'),
	'relatedContacts.list': clioSchemaEntry('relatedContacts.list'),
	'relationships.create': clioSchemaEntry('relationships.create'),
	'relationships.delete': clioSchemaEntry('relationships.delete'),
	'relationships.get': clioSchemaEntry('relationships.get'),
	'relationships.list': clioSchemaEntry('relationships.list'),
	'relationships.update': clioSchemaEntry('relationships.update'),
	'reminders.create': clioSchemaEntry('reminders.create'),
	'reminders.delete': clioSchemaEntry('reminders.delete'),
	'reminders.get': clioSchemaEntry('reminders.get'),
	'reminders.list': clioSchemaEntry('reminders.list'),
	'reminders.update': clioSchemaEntry('reminders.update'),
	'reportPresets.create': clioSchemaEntry('reportPresets.create'),
	'reportPresets.delete': clioSchemaEntry('reportPresets.delete'),
	'reportPresets.generateReport': clioSchemaEntry(
		'reportPresets.generateReport',
	),
	'reportPresets.get': clioSchemaEntry('reportPresets.get'),
	'reportPresets.list': clioSchemaEntry('reportPresets.list'),
	'reportPresets.update': clioSchemaEntry('reportPresets.update'),
	'reportSchedules.create': clioSchemaEntry('reportSchedules.create'),
	'reportSchedules.delete': clioSchemaEntry('reportSchedules.delete'),
	'reportSchedules.get': clioSchemaEntry('reportSchedules.get'),
	'reportSchedules.list': clioSchemaEntry('reportSchedules.list'),
	'reportSchedules.update': clioSchemaEntry('reportSchedules.update'),
	'reports.create': clioSchemaEntry('reports.create'),
	'reports.download': clioSchemaEntry('reports.download'),
	'reports.get': clioSchemaEntry('reports.get'),
	'reports.list': clioSchemaEntry('reports.list'),
	'safeCustodyPacketLocations.create': clioSchemaEntry(
		'safeCustodyPacketLocations.create',
	),
	'safeCustodyPacketLocations.list': clioSchemaEntry(
		'safeCustodyPacketLocations.list',
	),
	'safeCustodyPackets.create': clioSchemaEntry('safeCustodyPackets.create'),
	'safeCustodyPackets.get': clioSchemaEntry('safeCustodyPackets.get'),
	'safeCustodyPackets.list': clioSchemaEntry('safeCustodyPackets.list'),
	'safeCustodyPackets.update': clioSchemaEntry('safeCustodyPackets.update'),
	'safeCustodyRecords.changeState': clioSchemaEntry(
		'safeCustodyRecords.changeState',
	),
	'safeCustodyRecords.create': clioSchemaEntry('safeCustodyRecords.create'),
	'safeCustodyRecords.get': clioSchemaEntry('safeCustodyRecords.get'),
	'safeCustodyRecords.list': clioSchemaEntry('safeCustodyRecords.list'),
	'safeCustodyRecords.update': clioSchemaEntry('safeCustodyRecords.update'),
	'serviceTypes.get': clioSchemaEntry('serviceTypes.get'),
	'serviceTypes.list': clioSchemaEntry('serviceTypes.list'),
	'taskTemplateLists.copy': clioSchemaEntry('taskTemplateLists.copy'),
	'taskTemplateLists.create': clioSchemaEntry('taskTemplateLists.create'),
	'taskTemplateLists.delete': clioSchemaEntry('taskTemplateLists.delete'),
	'taskTemplateLists.get': clioSchemaEntry('taskTemplateLists.get'),
	'taskTemplateLists.list': clioSchemaEntry('taskTemplateLists.list'),
	'taskTemplateLists.update': clioSchemaEntry('taskTemplateLists.update'),
	'taskTemplates.create': clioSchemaEntry('taskTemplates.create'),
	'taskTemplates.delete': clioSchemaEntry('taskTemplates.delete'),
	'taskTemplates.get': clioSchemaEntry('taskTemplates.get'),
	'taskTemplates.list': clioSchemaEntry('taskTemplates.list'),
	'taskTemplates.update': clioSchemaEntry('taskTemplates.update'),
	'taskTypes.create': clioSchemaEntry('taskTypes.create'),
	'taskTypes.get': clioSchemaEntry('taskTypes.get'),
	'taskTypes.list': clioSchemaEntry('taskTypes.list'),
	'taskTypes.update': clioSchemaEntry('taskTypes.update'),
	'tasks.create': clioSchemaEntry('tasks.create'),
	'tasks.delete': clioSchemaEntry('tasks.delete'),
	'tasks.get': clioSchemaEntry('tasks.get'),
	'tasks.list': clioSchemaEntry('tasks.list'),
	'tasks.update': clioSchemaEntry('tasks.update'),
	'taxRateConfigurations.create': clioSchemaEntry(
		'taxRateConfigurations.create',
	),
	'taxRateConfigurations.delete': clioSchemaEntry(
		'taxRateConfigurations.delete',
	),
	'taxRateConfigurations.get': clioSchemaEntry('taxRateConfigurations.get'),
	'taxRateConfigurations.list': clioSchemaEntry('taxRateConfigurations.list'),
	'taxRateConfigurations.update': clioSchemaEntry(
		'taxRateConfigurations.update',
	),
	'textSnippets.create': clioSchemaEntry('textSnippets.create'),
	'textSnippets.delete': clioSchemaEntry('textSnippets.delete'),
	'textSnippets.get': clioSchemaEntry('textSnippets.get'),
	'textSnippets.list': clioSchemaEntry('textSnippets.list'),
	'textSnippets.update': clioSchemaEntry('textSnippets.update'),
	'timers.create': clioSchemaEntry('timers.create'),
	'timers.delete': clioSchemaEntry('timers.delete'),
	'timers.get': clioSchemaEntry('timers.get'),
	'trustLineItems.list': clioSchemaEntry('trustLineItems.list'),
	'trustLineItems.update': clioSchemaEntry('trustLineItems.update'),
	'trustRequests.create': clioSchemaEntry('trustRequests.create'),
	'users.get': clioSchemaEntry('users.get'),
	'users.list': clioSchemaEntry('users.list'),
	'users.whoAmI': clioSchemaEntry('users.whoAmI'),
	'utbmsCodes.get': clioSchemaEntry('utbmsCodes.get'),
	'utbmsCodes.list': clioSchemaEntry('utbmsCodes.list'),
	'utbmsSets.list': clioSchemaEntry('utbmsSets.list'),
	'webhooks.create': clioSchemaEntry('webhooks.create'),
	'webhooks.delete': clioSchemaEntry('webhooks.delete'),
	'webhooks.get': clioSchemaEntry('webhooks.get'),
	'webhooks.list': clioSchemaEntry('webhooks.list'),
	'webhooks.update': clioSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof clioEndpointsNested>;

export const clioEndpointMeta = {
	'activities.create': {
		riskLevel: 'write',
		description:
			'Create a new Activity. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, date, quantity_in_hours, rounded_quantity_in_hours, quantity, rounded_quantity, quantity_redacted, price, note, flat_rate, billed, on_bill, total, contingency_fee, created_at, updated_at, reference, non_billable, non_billable_total, no_charge, tax_setting, tax_settings, input_tax_settings, input_tax_amount, tax_inclusive, tax_inclusive_total, currency, rate_table_lineage, activity_description, expense_category, bill, communication, client_portal, matter, matter_note, contact_note, subject, timer....',
	},
	'activities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Activity. Removes the record with this `id` from Clio.',
	},
	'activities.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Activity. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, date, quantity_in_hours, rounded_quantity_in_hours, quantity, rounded_quantity, quantity_redacted, price, note, flat_rate, billed, on_bill, total, contingency_fee, created_at, updated_at, reference, non_billable, non_billable_total, no_charge, tax_setting, tax_settings, input_tax_settings, input_tax_amount, tax_inclusive, tax_inclusive_total, currency, rate_table_lineage, activity_description, expense_category, bill, communication, client_portal, matter, matter_note, contact_note, subject, timer....',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Activities. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, date, quantity_in_hours, rounded_quantity_in_hours, quantity, rounded_quantity, quantity_redacted, price, note, flat_rate, billed, on_bill, total, contingency_fee, created_at, updated_at, reference, non_billable, non_billable_total, no_charge, tax_setting, tax_settings, input_tax_settings, input_tax_amount, tax_inclusive, tax_inclusive_total, currency, rate_table_lineage, activity_description, expense_category, bill, communication, client_portal, matter, matter_note, contact_note, subject, timer....',
	},
	'activities.update': {
		riskLevel: 'write',
		description:
			'Update a single Activity. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, date, quantity_in_hours, rounded_quantity_in_hours, quantity, rounded_quantity, quantity_redacted, price, note, flat_rate, billed, on_bill, total, contingency_fee, created_at, updated_at, reference, non_billable, non_billable_total, no_charge, tax_setting, tax_settings, input_tax_settings, input_tax_amount, tax_inclusive, tax_inclusive_total, currency, rate_table_lineage, activity_description, expense_category, bill, communication, client_portal, matter, matter_note, contact_note, subject, timer....',
	},
	'activityDescriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new ActivityDescription. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, visible_to_co_counsel, created_at, updated_at, default, type, utbms_activity_id, utbms_task_name, utbms_task_id, xero_service_code, accessible_to_user, category_type, currency, all_currencies, groups, rate, utbms_task, utbms_activity. Needs approval: it changes who can see or do what (groups).',
	},
	'activityDescriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single ActivityDescription. Removes the record with this `id` from Clio.',
	},
	'activityDescriptions.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ActivityDescription. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, visible_to_co_counsel, created_at, updated_at, default, type, utbms_activity_id, utbms_task_name, utbms_task_id, xero_service_code, accessible_to_user, category_type, currency, all_currencies, groups, rate, utbms_task, utbms_activity.',
	},
	'activityDescriptions.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ActivityDescriptions. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, visible_to_co_counsel, created_at, updated_at, default, type, utbms_activity_id, utbms_task_name, utbms_task_id, xero_service_code, accessible_to_user, category_type, currency, all_currencies, groups, rate, utbms_task, utbms_activity.',
	},
	'activityDescriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update a single ActivityDescription. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, visible_to_co_counsel, created_at, updated_at, default, type, utbms_activity_id, utbms_task_name, utbms_task_id, xero_service_code, accessible_to_user, category_type, currency, all_currencies, groups, rate, utbms_task, utbms_activity. Needs approval: it changes who can see or do what (groups).',
	},
	'activityRates.create': {
		riskLevel: 'destructive',
		description:
			'Create a new ActivityRate. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rate, flat_rate, created_at, updated_at, contact_id, co_counsel_contact_id, user, group. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'activityRates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single ActivityRate. Removes the record with this `id` from Clio.',
	},
	'activityRates.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ActivityRate. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rate, flat_rate, created_at, updated_at, contact_id, co_counsel_contact_id, user, group.',
	},
	'activityRates.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ActivityRates. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rate, flat_rate, created_at, updated_at, contact_id, co_counsel_contact_id, user, group.',
	},
	'activityRates.update': {
		riskLevel: 'destructive',
		description:
			'Update a single ActivityRate. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rate, flat_rate, created_at, updated_at, contact_id, co_counsel_contact_id, user, group. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'allocations.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Allocation. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, amount, interest, voided_at, created_at, updated_at, description, has_online_payment, destroyable, payment_type, bill, source_bank_account, destination_bank_account, matter, contact, parent.',
	},
	'allocations.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Allocations. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, amount, interest, voided_at, created_at, updated_at, description, has_online_payment, destroyable, payment_type, bill, source_bank_account, destination_bank_account, matter, contact, parent.',
	},
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new BankAccount. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: account_number, balance, bank_transactions_count, clio_payment_page_link, clio_payment_page_qr_code, clio_payments_enabled, compliance_region, controlled_account, created_at, currency, currency_symbol, currency_id, default_account, domicile_branch, etag, general_ledger_number, holder, id, institution, name, swift, transit_number, type, updated_at, user. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'bankAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single BankAccount. Removes the record with this `id` from Clio.',
	},
	'bankAccounts.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single BankAccount. Clio returns only `id` and `etag` unless `fields` names more: account_number, balance, bank_transactions_count, clio_payment_page_link, clio_payment_page_qr_code, clio_payments_enabled, compliance_region, controlled_account, created_at, currency, currency_symbol, currency_id, default_account, domicile_branch, etag, general_ledger_number, holder, id, institution, name, swift, transit_number, type, updated_at, user.',
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description:
			'Return the data for all BankAccounts. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: account_number, balance, bank_transactions_count, clio_payment_page_link, clio_payment_page_qr_code, clio_payments_enabled, compliance_region, controlled_account, created_at, currency, currency_symbol, currency_id, default_account, domicile_branch, etag, general_ledger_number, holder, id, institution, name, swift, transit_number, type, updated_at, user.',
	},
	'bankAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a single BankAccount. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: account_number, balance, bank_transactions_count, clio_payment_page_link, clio_payment_page_qr_code, clio_payments_enabled, compliance_region, controlled_account, created_at, currency, currency_symbol, currency_id, default_account, domicile_branch, etag, general_ledger_number, holder, id, institution, name, swift, transit_number, type, updated_at, user. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'bankTransactions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new BankTransaction. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, type, etag, created_at, updated_at, bank_account_id, source, confirmation, date, amount, currency, currency_id, description, exchange_rate, transaction_type, funds_in, funds_out, clio_payments_transaction, current_account_balance, read_only_confirmation, payer_payee, client, matter, bank_account, bill, allocation. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'bankTransactions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single BankTransaction. Removes the record with this `id` from Clio.',
	},
	'bankTransactions.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single BankTransaction. Clio returns only `id` and `etag` unless `fields` names more: id, type, etag, created_at, updated_at, bank_account_id, source, confirmation, date, amount, currency, currency_id, description, exchange_rate, transaction_type, funds_in, funds_out, clio_payments_transaction, current_account_balance, read_only_confirmation, payer_payee, client, matter, bank_account, bill, allocation.',
	},
	'bankTransactions.list': {
		riskLevel: 'read',
		description:
			'Return the data for all BankTransactions. Clio returns only `id` and `etag` unless `fields` names more: id, type, etag, created_at, updated_at, bank_account_id, source, confirmation, date, amount, currency, currency_id, description, exchange_rate, transaction_type, funds_in, funds_out, clio_payments_transaction, current_account_balance, read_only_confirmation, payer_payee, client, matter, bank_account, bill, allocation.',
	},
	'bankTransactions.update': {
		riskLevel: 'destructive',
		description:
			'Update a single BankTransaction. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, type, etag, created_at, updated_at, bank_account_id, source, confirmation, date, amount, currency, currency_id, description, exchange_rate, transaction_type, funds_in, funds_out, clio_payments_transaction, current_account_balance, read_only_confirmation, payer_payee, client, matter, bank_account, bill, allocation. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'bankTransfers.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single BankTransfer. Clio returns only `id` and `etag` unless `fields` names more: id, etag, amount, date, description, primary_authorizer, secondary_authorizer, created_at, updated_at, client, destination_account, matter, source_account.',
	},
	'billThemes.list': {
		riskLevel: 'read',
		description:
			'Return the data for all BillThemes. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, account_id, default, name, config.',
	},
	'billThemes.update': {
		riskLevel: 'destructive',
		description:
			'Update a single BillTheme. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, account_id, default, name, config. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'billableClients.list': {
		riskLevel: 'read',
		description:
			'Return the data for all BillableClients. Clio returns only `id` and `etag` unless `fields` names more: id, unbilled_hours, unbilled_amount, amount_in_trust, name, billable_matters_count, billable_matters.',
	},
	'billableMatters.list': {
		riskLevel: 'read',
		description:
			'Return the data for all BillableMatters. Clio returns only `id` and `etag` unless `fields` names more: currency_code, currency_id, id, unbilled_hours, unbilled_amount, amount_in_trust, display_number, client.',
	},
	'billableMatters.listIds': {
		riskLevel: 'read',
		description:
			'Returns the unique identifiers of all BillableMatter. This data is retrieved asynchronously. Clio returns only `id` and `etag` unless `fields` names more: currency_code, currency_id, id, unbilled_hours, unbilled_amount, amount_in_trust, display_number, client.',
	},
	'billingSettings.get': {
		riskLevel: 'read',
		description:
			'Return the billing settings. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rounded_duration, rounding, use_decimal_rounding, currency, currency_sign, tax_rate, tax_name, apply_tax_by_default, apply_secondary_tax_by_default, time_on_flat_rate_contingency_matters_is_non_billable, use_secondary_tax, secondary_tax_rate, secondary_tax_rule, secondary_tax_name, notify_after_bill_created, use_utbms_codes, created_at, updated_at, multi_currency_billing, billing_currencies, tax_settings.',
	},
	'bills.delete': {
		riskLevel: 'destructive',
		description:
			"Delete or void a Bill. This endpoint will transition a bill to either its deleted or voided state. A bill can only be deleted or voided if its current state is one of the following: * Draft * Pending Approval * Unpaid A bill will automatically be moved to a deleted or void state based on its current state. The mappings for this are: * Draft -> Deleted * Pending Approval -> Deleted * Unpaid -> Void An Unpaid bill can't be voided if it has payments, credit notes or write-offs, or a pending online payment.",
	},
	'bills.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Bill. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, issued_at, created_at, due_at, tax_rate, secondary_tax_rate, updated_at, subject, purchase_order, type, memo, start_at, end_at, balance, state, kind, total, paid, paid_at, pending, due, discount_services_only, can_update, credits_issued, shared, last_sent_at, services_secondary_tax, services_sub_total, services_tax, services_taxable_sub_total, services_secondary_taxable_sub_total, taxable_sub_total, secondary_taxable_sub_total, sub_total, tax_sum, secondary_tax_sum, total_tax, available_state_transitions....',
	},
	'bills.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Bills. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, issued_at, created_at, due_at, tax_rate, secondary_tax_rate, updated_at, subject, purchase_order, type, memo, start_at, end_at, balance, state, kind, total, paid, paid_at, pending, due, discount_services_only, can_update, credits_issued, shared, last_sent_at, services_secondary_tax, services_sub_total, services_tax, services_taxable_sub_total, services_secondary_taxable_sub_total, taxable_sub_total, secondary_taxable_sub_total, sub_total, tax_sum, secondary_tax_sum, total_tax, available_state_transitions....',
	},
	'bills.markAsSent': {
		riskLevel: 'destructive',
		description:
			'Mark a Bill as sent. Records that a bill was sent to the client, either via LEDES eBilling, postal mail, manual email, or another method. Marking a bill as sent again after it has already been sent adds another sent event rather than replacing the previous one. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'bills.preview': {
		riskLevel: 'read',
		description:
			"Returns the pre-rendered html for the Bill. This endpoint returns a pre-rendered HTML object that you can use to view a preview of your bills. The HTML provided contains all of the CSS rules it requires to show the bill correctly, as well as the DOCTYPE setting it requires. It's best to use an iframe, or similar object, to render the results of this endpoint.",
	},
	'bills.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Bill. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, issued_at, created_at, due_at, tax_rate, secondary_tax_rate, updated_at, subject, purchase_order, type, memo, start_at, end_at, balance, state, kind, total, paid, paid_at, pending, due, discount_services_only, can_update, credits_issued, shared, last_sent_at, services_secondary_tax, services_sub_total, services_tax, services_taxable_sub_total, services_secondary_taxable_sub_total, taxable_sub_total, secondary_taxable_sub_total, sub_total, tax_sum, secondary_tax_sum, total_tax, available_state_transitions.... Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'calendarEntries.create': {
		riskLevel: 'destructive',
		description:
			'Create a new CalendarEntry. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, summary, description, location, start_at, start_date, start_time, end_at, end_date, end_time, all_day, recurrence_rule, parent_calendar_entry_id, court_rule, created_at, updated_at, permission, calendar_owner_id, start_at_time_zone, time_entries_count, time_entries, conference_meeting, matter, matter_docket, calendar_owner, parent_calendar_entry, calendar_entry_event_type, attendees, calendars, reminders, external_properties. Needs approval: it can email or notify people (attendees, send_email_notification).',
	},
	'calendarEntries.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single CalendarEntry. Removes the record with this `id` from Clio.',
	},
	'calendarEntries.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single CalendarEntry. Clio returns only `id` and `etag` unless `fields` names more: id, etag, summary, description, location, start_at, start_date, start_time, end_at, end_date, end_time, all_day, recurrence_rule, parent_calendar_entry_id, court_rule, created_at, updated_at, permission, calendar_owner_id, start_at_time_zone, time_entries_count, time_entries, conference_meeting, matter, matter_docket, calendar_owner, parent_calendar_entry, calendar_entry_event_type, attendees, calendars, reminders, external_properties.',
	},
	'calendarEntries.list': {
		riskLevel: 'read',
		description:
			'Return the data for all CalendarEntries. Clio returns only `id` and `etag` unless `fields` names more: id, etag, summary, description, location, start_at, start_date, start_time, end_at, end_date, end_time, all_day, recurrence_rule, parent_calendar_entry_id, court_rule, created_at, updated_at, permission, calendar_owner_id, start_at_time_zone, time_entries_count, time_entries, conference_meeting, matter, matter_docket, calendar_owner, parent_calendar_entry, calendar_entry_event_type, attendees, calendars, reminders, external_properties.',
	},
	'calendarEntries.update': {
		riskLevel: 'destructive',
		description:
			'Update a single CalendarEntry. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, summary, description, location, start_at, start_date, start_time, end_at, end_date, end_time, all_day, recurrence_rule, parent_calendar_entry_id, court_rule, created_at, updated_at, permission, calendar_owner_id, start_at_time_zone, time_entries_count, time_entries, conference_meeting, matter, matter_docket, calendar_owner, parent_calendar_entry, calendar_entry_event_type, attendees, calendars, reminders, external_properties. Needs approval: it can email or notify people (attendees, send_email_notification).',
	},
	'calendarEntryEventTypes.create': {
		riskLevel: 'write',
		description:
			'Create a new calendar entry event type. Creates it from `data`.',
	},
	'calendarEntryEventTypes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a single calendar entry event type.',
	},
	'calendarEntryEventTypes.get': {
		riskLevel: 'read',
		description: 'Return the data for a single calendar entry event type.',
	},
	'calendarEntryEventTypes.list': {
		riskLevel: 'read',
		description: 'Return the data for all calendar entry event types.',
	},
	'calendarEntryEventTypes.update': {
		riskLevel: 'write',
		description: 'Update a single calendar entry event type.',
	},
	'calendarVisibilities.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single CalendarVisibility. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, visible, name, display_name, created_at, updated_at.',
	},
	'calendarVisibilities.list': {
		riskLevel: 'read',
		description:
			'Return the data for all CalendarVisibilities. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, visible, name, display_name, created_at, updated_at.',
	},
	'calendarVisibilities.update': {
		riskLevel: 'destructive',
		description:
			'Update a single CalendarVisibility. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, visible, name, display_name, created_at, updated_at. Needs approval: it changes who can see or do what.',
	},
	'calendars.create': {
		riskLevel: 'write',
		description:
			'Create a new Calendar. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, court_rules_default_calendar, name, permission, type, visible, created_at, updated_at, source, creator.',
	},
	'calendars.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Calendar. Removes the record with this `id` from Clio.',
	},
	'calendars.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Calendar. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, court_rules_default_calendar, name, permission, type, visible, created_at, updated_at, source, creator.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Calendars. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, court_rules_default_calendar, name, permission, type, visible, created_at, updated_at, source, creator.',
	},
	'calendars.update': {
		riskLevel: 'write',
		description:
			'Update a single Calendar. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, color, light_color, court_rules_default_calendar, name, permission, type, visible, created_at, updated_at, source, creator.',
	},
	'clients.get': {
		riskLevel: 'read',
		description:
			'Return the client data for a single matter. Clio returns only `id` and `etag` unless `fields` names more: id, name, first_name, middle_name, last_name, type, created_at, updated_at, prefix, title, initials, is_matter_client, primary_email_address, primary_phone_number, client_connect_user_id, date_of_birth, avatar, company, addresses, email_addresses, phone_numbers, web_sites.',
	},
	'clioPaymentsLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new ClioPaymentsLink. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: active, amount, created_at, currency, description, email_address, etag, expires_at, id, is_allocated_as_revenue, redirect_url, url, bank_account, bill, clio_payments_payment, contact, destination_account, destination_contact. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'clioPaymentsLinks.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ClioPaymentsLink. Clio returns only `id` and `etag` unless `fields` names more: active, amount, created_at, currency, description, email_address, etag, expires_at, id, is_allocated_as_revenue, redirect_url, url, bank_account, bill, clio_payments_payment, contact, destination_account, destination_contact.',
	},
	'clioPaymentsLinks.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ClioPaymentsLinks. Clio returns only `id` and `etag` unless `fields` names more: active, amount, created_at, currency, description, email_address, etag, expires_at, id, is_allocated_as_revenue, redirect_url, url, bank_account, bill, clio_payments_payment, contact, destination_account, destination_contact.',
	},
	'clioPaymentsLinks.update': {
		riskLevel: 'destructive',
		description:
			'Update a single ClioPaymentsLink. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: active, amount, created_at, currency, description, email_address, etag, expires_at, id, is_allocated_as_revenue, redirect_url, url, bank_account, bill, clio_payments_payment, contact, destination_account, destination_contact. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'clioPaymentsPayments.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ClioPaymentsPayment. Clio returns only `id` and `etag` unless `fields` names more: amount, confirmation_number, created_at, currency, deposit_as_revenue, description, email_address, id, state, updated_at, bank_transaction, clio_payments_link, contact, destination_account, user, allocations, bills, matters.',
	},
	'clioPaymentsPayments.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ClioPaymentsPayments. Clio returns only `id` and `etag` unless `fields` names more: amount, confirmation_number, created_at, currency, deposit_as_revenue, description, email_address, id, state, updated_at, bank_transaction, clio_payments_link, contact, destination_account, user, allocations, bills, matters.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Create a new Comment. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, message, created_at, updated_at, deleted_at, creator, document_version.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Comment. Removes the record with this `id` from Clio.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Comment. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, message, created_at, updated_at, deleted_at, creator, document_version.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Comments. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, message, created_at, updated_at, deleted_at, creator, document_version.',
	},
	'comments.update': {
		riskLevel: 'write',
		description:
			'Update a single Comment. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, message, created_at, updated_at, deleted_at, creator, document_version.',
	},
	'communications.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Communication. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, subject, body, type, date, time_entries_count, created_at, updated_at, received_at, user, matter, communication_eml_file, senders, receivers, external_properties, time_entries, documents, notification_event_subscribers. Needs approval: it can email or notify people (notification_event_subscribers, receivers).',
	},
	'communications.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Communication. Removes the record with this `id` from Clio.',
	},
	'communications.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Communication. Clio returns only `id` and `etag` unless `fields` names more: id, etag, subject, body, type, date, time_entries_count, created_at, updated_at, received_at, user, matter, communication_eml_file, senders, receivers, external_properties, time_entries, documents, notification_event_subscribers.',
	},
	'communications.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Communications. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, subject, body, type, date, time_entries_count, created_at, updated_at, received_at, user, matter, communication_eml_file, senders, receivers, external_properties, time_entries, documents, notification_event_subscribers.',
	},
	'communications.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Communication. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, subject, body, type, date, time_entries_count, created_at, updated_at, received_at, user, matter, communication_eml_file, senders, receivers, external_properties, time_entries, documents, notification_event_subscribers. Needs approval: it can email or notify people (notification_event_subscribers, receivers).',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Contact. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, first_name, middle_name, last_name, date_of_birth, type, created_at, updated_at, prefix, title, initials, clio_connect_email, locked_clio_connect_email, client_connect_user_id, primary_email_address, secondary_email_address, primary_phone_number, secondary_phone_number, ledes_client_id, has_clio_for_clients_permission, is_client, is_clio_for_client_user, is_co_counsel, is_bill_recipient, sales_tax_number, currency, require_utbms_codes, activity_rates, addresses, custom_field_values, custom_field_set_associations, email_addresses, instant_messengers, phone_numbers, web_sites, notification_methods, account_balances, related_contacts.... Needs approval: it can delete nested records (`_deleted`).',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Contact. Removes the record with this `id` from Clio.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Contact. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, first_name, middle_name, last_name, date_of_birth, type, created_at, updated_at, prefix, title, initials, clio_connect_email, locked_clio_connect_email, client_connect_user_id, primary_email_address, secondary_email_address, primary_phone_number, secondary_phone_number, ledes_client_id, has_clio_for_clients_permission, is_client, is_clio_for_client_user, is_co_counsel, is_bill_recipient, sales_tax_number, currency, require_utbms_codes, activity_rates, addresses, custom_field_values, custom_field_set_associations, email_addresses, instant_messengers, phone_numbers, web_sites, notification_methods, account_balances, related_contacts....',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Contacts. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, first_name, middle_name, last_name, date_of_birth, type, created_at, updated_at, prefix, title, initials, clio_connect_email, locked_clio_connect_email, client_connect_user_id, primary_email_address, secondary_email_address, primary_phone_number, secondary_phone_number, ledes_client_id, has_clio_for_clients_permission, is_client, is_clio_for_client_user, is_co_counsel, is_bill_recipient, sales_tax_number, currency, require_utbms_codes, activity_rates, addresses, custom_field_values, custom_field_set_associations, email_addresses, instant_messengers, phone_numbers, web_sites, notification_methods, account_balances, related_contacts....',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Contact. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, first_name, middle_name, last_name, date_of_birth, type, created_at, updated_at, prefix, title, initials, clio_connect_email, locked_clio_connect_email, client_connect_user_id, primary_email_address, secondary_email_address, primary_phone_number, secondary_phone_number, ledes_client_id, has_clio_for_clients_permission, is_client, is_clio_for_client_user, is_co_counsel, is_bill_recipient, sales_tax_number, currency, require_utbms_codes, activity_rates, addresses, custom_field_values, custom_field_set_associations, email_addresses, instant_messengers, phone_numbers, web_sites, notification_methods, account_balances, related_contacts.... Needs approval: it can delete nested records (`_deleted`).',
	},
	'conversationMessages.create': {
		riskLevel: 'destructive',
		description:
			'Create a new ConversationMessage. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, body, created_at, updated_at, sender, document, conversation, receivers. Needs approval: it can email or notify people (receivers).',
	},
	'conversationMessages.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ConversationMessage. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, body, created_at, updated_at, sender, document, conversation, receivers.',
	},
	'conversationMessages.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ConversationMessages. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, body, created_at, updated_at, sender, document, conversation, receivers.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Conversation. Clio returns only `id` and `etag` unless `fields` names more: id, etag, archived, read_only, current_user_is_member, subject, message_count, time_entries_count, read, created_at, updated_at, last_message, first_message, matter, messages, documents, memberships.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Conversations. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, archived, read_only, current_user_is_member, subject, message_count, time_entries_count, read, created_at, updated_at, last_message, first_message, matter, messages, documents, memberships.',
	},
	'conversations.update': {
		riskLevel: 'write',
		description:
			'Update a single Conversation. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, archived, read_only, current_user_is_member, subject, message_count, time_entries_count, read, created_at, updated_at, last_message, first_message, matter, messages, documents, memberships.',
	},
	'creditMemos.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single CreditMemo. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, amount, description, discount, voided_at, created_at, updated_at, user, contact, allocations.',
	},
	'creditMemos.list': {
		riskLevel: 'read',
		description:
			'Return the data for all CreditMemos. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, amount, description, discount, voided_at, created_at, updated_at, user, contact, allocations.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Currencies. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, code, sign, created_at, updated_at.',
	},
	'customActions.create': {
		riskLevel: 'write',
		description:
			'Create a new CustomAction. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, label, target_url, ui_reference.',
	},
	'customActions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single CustomAction. Removes the record with this `id` from Clio.',
	},
	'customActions.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single CustomAction. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, label, target_url, ui_reference.',
	},
	'customActions.list': {
		riskLevel: 'read',
		description:
			'Return the data for all CustomActions. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, label, target_url, ui_reference.',
	},
	'customActions.update': {
		riskLevel: 'write',
		description:
			'Update a single CustomAction. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, label, target_url, ui_reference.',
	},
	'customFieldSets.create': {
		riskLevel: 'write',
		description:
			'Create a new CustomFieldSet. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, parent_type, displayed, created_at, updated_at, custom_fields.',
	},
	'customFieldSets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single CustomFieldSet. Removes the record with this `id` from Clio.',
	},
	'customFieldSets.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single CustomFieldSet. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, parent_type, displayed, created_at, updated_at, custom_fields.',
	},
	'customFieldSets.list': {
		riskLevel: 'read',
		description:
			'Return the data for all CustomFieldSets. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, parent_type, displayed, created_at, updated_at, custom_fields.',
	},
	'customFieldSets.update': {
		riskLevel: 'write',
		description:
			'Update a single CustomFieldSet. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, parent_type, displayed, created_at, updated_at, custom_fields.',
	},
	'customFields.create': {
		riskLevel: 'destructive',
		description:
			'Create a new CustomField. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, parent_type, field_type, displayed, deleted, required, display_order, permission_level, picklist_options. Needs approval: it can delete nested records (`_deleted`).',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single CustomField. Removes the record with this `id` from Clio.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single CustomField. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, parent_type, field_type, displayed, deleted, required, display_order, permission_level, picklist_options.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Return the data for all CustomFields. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, parent_type, field_type, displayed, deleted, required, display_order, permission_level, picklist_options.',
	},
	'customFields.update': {
		riskLevel: 'destructive',
		description:
			'Update a single CustomField. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, parent_type, field_type, displayed, deleted, required, display_order, permission_level, picklist_options. Needs approval: it can delete nested records (`_deleted`).',
	},
	'damages.create': {
		riskLevel: 'write',
		description:
			'Creating a Damage. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, amount, damage_type, description, etag, created_at, updated_at, matter.',
	},
	'damages.delete': {
		riskLevel: 'destructive',
		description:
			'Deleting a Damage. Removes the record with this `id` from Clio.',
	},
	'damages.get': {
		riskLevel: 'read',
		description:
			'Return a specific Damage. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, amount, damage_type, description, etag, created_at, updated_at, matter.',
	},
	'damages.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Damages. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, amount, damage_type, description, etag, created_at, updated_at, matter.',
	},
	'damages.update': {
		riskLevel: 'write',
		description:
			'Updating a Damage. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, amount, damage_type, description, etag, created_at, updated_at, matter.',
	},
	'documentArchives.create': {
		riskLevel: 'destructive',
		description:
			'Create a new DocumentArchive. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, size, progress, state, message. Needs approval: its action (archive) messages people, changes access, moves money or removes data.',
	},
	'documentArchives.download': {
		riskLevel: 'read',
		description:
			'Download the DocumentArchive. Will return a 303 See Other redirecting to the download URL for the DocumentArchive.',
	},
	'documentArchives.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single DocumentArchive. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, size, progress, state, message.',
	},
	'documentAutomations.create': {
		riskLevel: 'write',
		description:
			'Create a new DocumentAutomation. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, state, export_formats, filename, created_at, updated_at, matter, document_template, documents.',
	},
	'documentAutomations.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single DocumentAutomation. Clio returns only `id` and `etag` unless `fields` names more: id, etag, state, export_formats, filename, created_at, updated_at, matter, document_template, documents.',
	},
	'documentAutomations.list': {
		riskLevel: 'read',
		description:
			'Return the data for all DocumentAutomations. Clio returns only `id` and `etag` unless `fields` names more: id, etag, state, export_formats, filename, created_at, updated_at, matter, document_template, documents.',
	},
	'documentCategories.create': {
		riskLevel: 'write',
		description:
			'Create a new DocumentCategory. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at.',
	},
	'documentCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single DocumentCategory. Removes the record with this `id` from Clio.',
	},
	'documentCategories.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single DocumentCategory. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at.',
	},
	'documentCategories.list': {
		riskLevel: 'read',
		description:
			'Return the data for all DocumentCategories. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at.',
	},
	'documentCategories.update': {
		riskLevel: 'write',
		description:
			'Update a single DocumentCategory. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at.',
	},
	'documentTemplates.create': {
		riskLevel: 'write',
		description:
			'Create a new DocumentTemplate. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, size, content_type, filename, created_at, updated_at, document_category, last_modified_by.',
	},
	'documentTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single DocumentTemplate. Removes the record with this `id` from Clio.',
	},
	'documentTemplates.download': {
		riskLevel: 'read',
		description: 'Get the contents of the DocumentTemplate.',
	},
	'documentTemplates.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single DocumentTemplate. Clio returns only `id` and `etag` unless `fields` names more: id, etag, size, content_type, filename, created_at, updated_at, document_category, last_modified_by.',
	},
	'documentTemplates.list': {
		riskLevel: 'read',
		description:
			'Return the data for all DocumentTemplates. Clio returns only `id` and `etag` unless `fields` names more: id, etag, size, content_type, filename, created_at, updated_at, document_category, last_modified_by.',
	},
	'documentTemplates.update': {
		riskLevel: 'write',
		description:
			'Update a single DocumentTemplate. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, size, content_type, filename, created_at, updated_at, document_category, last_modified_by.',
	},
	'documentVersions.list': {
		riskLevel: 'read',
		description:
			'Return the data for all DocumentVersions. Clio returns only `id` and `etag` unless `fields` names more: id, document_id, etag, uuid, created_at, updated_at, filename, size, version_number, content_type, received_at, put_url, fully_uploaded, creator, put_headers, multiparts.',
	},
	'documentVersions.saveAsLatestVersion': {
		riskLevel: 'write',
		description:
			'Save a specific document version as the latest version of the document. This operation creates a new document version based on the specified version and updates the document to point to this new version as the latest.',
	},
	'documents.copy': {
		riskLevel: 'destructive',
		description:
			'Copy a Document. Copies the latest document version of a Document into a new Document. The parameters `filename` and `name` will be copied from the source Document if none are provided. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, received_at, filename, size, content_type, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties. Needs approval: it can delete nested records (`_deleted`).',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			"Create a new Document. Create a Document, or Create Document Version to an existing Document. Note: a new version cannot be added to a Document whose latest version is an image, video, audio, or message type, or another non-editable format such as an executable, an installer, or an email container format (among others). The check is made against both the latest version's stored content type and the type implied by its filename extension. Attempting this returns a `422 Unprocessable Entity` with error type `UnversionableDocumentError`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, received_at, filename, size, content_type, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.",
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Document. Deleting a Document using this method will move it to the trash instead of permanently deleting it. Trashed Documents are permanently deleted after 30 days. The following errors may be returned: - `409 Conflict`: The Document (or one of its ancestor folders) is currently being modified by another request, and cannot be trashed.',
	},
	'documents.download': {
		riskLevel: 'read',
		description:
			'Download the Document. Will return a 303 See Other redirecting to the download URL for the Document.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Document. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, received_at, filename, size, content_type, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Documents. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, received_at, filename, size, content_type, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Document. Update Document, move Document to another Folder, and/or restore a trashed Document. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, received_at, filename, size, content_type, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties. Needs approval: it can delete nested records (`_deleted`).',
	},
	'emailAddresses.list': {
		riskLevel: 'read',
		description:
			'Return the data for all EmailAddresses. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, address, name, primary, created_at, updated_at.',
	},
	'eventMetrics.list': {
		riskLevel: 'read',
		description:
			'Unread in-app notification events. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: unread_mobile_events, unread_web_events, unread_secure_messages, unread_client_portal_messages, unread_text_messages.',
	},
	'expenseCategories.create': {
		riskLevel: 'destructive',
		description:
			'Create a new ExpenseCategory. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, rate, entry_type, created_at, updated_at, xero_expense_code, accessible_to_user, currency, tax_setting, tax_settings, input_tax_settings, groups, utbms_code. Needs approval: it changes who can see or do what (groups).',
	},
	'expenseCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single ExpenseCategory. Removes the record with this `id` from Clio.',
	},
	'expenseCategories.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ExpenseCategory. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, rate, entry_type, created_at, updated_at, xero_expense_code, accessible_to_user, currency, tax_setting, tax_settings, input_tax_settings, groups, utbms_code.',
	},
	'expenseCategories.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ExpenseCategories. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, rate, entry_type, created_at, updated_at, xero_expense_code, accessible_to_user, currency, tax_setting, tax_settings, input_tax_settings, groups, utbms_code.',
	},
	'expenseCategories.update': {
		riskLevel: 'destructive',
		description:
			'Update a single ExpenseCategory. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, rate, entry_type, created_at, updated_at, xero_expense_code, accessible_to_user, currency, tax_setting, tax_settings, input_tax_settings, groups, utbms_code. Needs approval: it changes who can see or do what (groups).',
	},
	'fixedFeeCategories.create': {
		riskLevel: 'destructive',
		description:
			'Create a new FixedFeeCategory. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, amount, visible_to_co_counsel, utbms_activity_id, utbms_task_id, created_at, updated_at, accessible_to_user, currency, groups, utbms_activity, utbms_task. Needs approval: it changes who can see or do what (groups).',
	},
	'fixedFeeCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single FixedFeeCategory. Removes the record with this `id` from Clio.',
	},
	'fixedFeeCategories.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single FixedFeeCategory. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, amount, visible_to_co_counsel, utbms_activity_id, utbms_task_id, created_at, updated_at, accessible_to_user, currency, groups, utbms_activity, utbms_task.',
	},
	'fixedFeeCategories.list': {
		riskLevel: 'read',
		description:
			'Return the data for all FixedFeeCategories. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, amount, visible_to_co_counsel, utbms_activity_id, utbms_task_id, created_at, updated_at, accessible_to_user, currency, groups, utbms_activity, utbms_task.',
	},
	'fixedFeeCategories.update': {
		riskLevel: 'destructive',
		description:
			'Update a single FixedFeeCategory. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, amount, visible_to_co_counsel, utbms_activity_id, utbms_task_id, created_at, updated_at, accessible_to_user, currency, groups, utbms_activity, utbms_task. Needs approval: it changes who can see or do what (groups).',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create a new Folder. Create a Folder to an existing folder. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, root, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Folder. Deleting a Folder using this method will move it to the trash instead of permanently deleting it. Trashed Folders are permanently deleted after 30 days. The following errors may be returned: - `400 Bad Request`: The Folder cannot be trashed. The `type` of the error will be `DeleteFailed` and the `message` of the error will be one of the following: - `Delete failed: This folder contains more than 100,000 items and cannot be trashed. Please trash some of the items inside it before trying again.` - `Delete failed: This item contains locked items and cannot be deleted.` - `Delete failed: The root folder cannot be trashed` - `409 Conflict`: The Folder (or one of its descendants) is currently being modified by another request, and cannot be trashed.',
	},
	'folders.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Folder. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, root, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Folders. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, root, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.',
	},
	'folders.listContents': {
		riskLevel: 'read',
		description:
			"Return the data of the contents of a Folder. Note: offset pagination is not supported for this endpoint. Use cursor pagination if you're looking to paginate through the results. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties.",
	},
	'folders.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Folder. Update Folder, move Folder to another Folder, and/or restore a trashed Folder. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, deleted_at, type, locked, name, root, parent, matter, contact, document_category, creator, latest_document_version, group, external_properties. Needs approval: it can delete nested records (`_deleted`).',
	},
	'grantFundingSources.create': {
		riskLevel: 'write',
		description:
			'Create a new grant funding source. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at, grants.',
	},
	'grantFundingSources.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single grant funding source. Removes the record with this `id` from Clio. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at, grants.',
	},
	'grantFundingSources.list': {
		riskLevel: 'read',
		description:
			'Return the data for all grant funding sources. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at, grants.',
	},
	'grantFundingSources.update': {
		riskLevel: 'write',
		description:
			'Update a single grant funding source. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, created_at, updated_at, grants.',
	},
	'grants.create': {
		riskLevel: 'write',
		description:
			'Create a new grant. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, funding_code, funding_code_and_name, funding_source_name, created_at, updated_at, balance, start_date, end_date, grant_funding_source.',
	},
	'grants.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single grant. Removes the record with this `id` from Clio.',
	},
	'grants.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single grant. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, funding_code, funding_code_and_name, funding_source_name, created_at, updated_at, balance, start_date, end_date, grant_funding_source.',
	},
	'grants.list': {
		riskLevel: 'read',
		description:
			'Return the data for all grants. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, funding_code, funding_code_and_name, funding_source_name, created_at, updated_at, balance, start_date, end_date, grant_funding_source.',
	},
	'grants.update': {
		riskLevel: 'write',
		description:
			'Update a single grant. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, funding_code, funding_code_and_name, funding_source_name, created_at, updated_at, balance, start_date, end_date, grant_funding_source.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Group. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: archived, client_connect_user, created_at, description, etag, id, last_edited_at, name, type, updated_at, users. Needs approval: it changes who can see or do what.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Group. Removes the record with this `id` from Clio.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Group. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: archived, client_connect_user, created_at, description, etag, id, last_edited_at, name, type, updated_at, users.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Groups. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: archived, client_connect_user, created_at, description, etag, id, last_edited_at, name, type, updated_at, users.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Group. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: archived, client_connect_user, created_at, description, etag, id, last_edited_at, name, type, updated_at, users. Needs approval: it changes who can see or do what.',
	},
	'interestCharges.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single InterestCharge. Removes the record with this `id` from Clio.',
	},
	'interestCharges.list': {
		riskLevel: 'read',
		description:
			'Return the data for all InterestCharges. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, description, total, created_at, updated_at, bill, balances, matters.',
	},
	'jurisdictions.get': {
		riskLevel: 'read',
		description:
			'Return the data for the jurisdiction. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, system_id, description, default, display_timezone, valid_subscription, is_local_timezone, service_types.',
	},
	'jurisdictions.list': {
		riskLevel: 'read',
		description:
			'Return the data for all jurisdictions. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, system_id, description, default, display_timezone, valid_subscription, is_local_timezone, service_types.',
	},
	'jurisdictionsToTriggers.get': {
		riskLevel: 'read',
		description:
			'Return the data for the trigger. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, system_id, description, do_not_recalculate, is_served, is_requirements_required, created_at, updated_at.',
	},
	'jurisdictionsToTriggers.list': {
		riskLevel: 'read',
		description:
			'Return the data for all triggers. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, system_id, description, do_not_recalculate, is_served, is_requirements_required, created_at, updated_at.',
	},
	'laukCivilCertificatedRates.list': {
		riskLevel: 'read',
		description:
			'List Civil Certificated Rates. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, activity, activity_sub_category, activity_type, attended_several_hearings_for_multiple_clients, category_of_law, created_at, change_of_solicitor, court, eligible_for_sqm, exceptional, exceptional_warning, etag, fee, fee_scheme, first_conducting_solicitor, key, number_of_clients, party, post_transfer_clients_represented, rate_type, region, session_type, user_type, updated_at.',
	},
	'laukCivilControlledRates.list': {
		riskLevel: 'read',
		description:
			'List Civil Controlled Rates. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, activity, activity_type, category_of_law, created_at, etag, exceptional, fee, fee_scheme, key, matter_type_1, matter_type_2, post_dec25_exceptional, post_dec25_fee, rate_type, region, updated_at.',
	},
	'laukCriminalControlledRates.list': {
		riskLevel: 'read',
		description:
			'List Criminal Controlled Rates. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, activity, activity_type, category_of_law, counsel, court, created_at, etag, exceptional, fee, fee_scheme, post_nov_24_exceptional, post_nov_24_fee, post_sept_22_exceptional, post_sept_22_fee, post_dec25_exceptional, post_dec25_fee, key, rate_type, region, solicitor_type, updated_at.',
	},
	'laukExpenseCategories.list': {
		riskLevel: 'read',
		description:
			'List Expense Categories. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: certificated, civil, created_at, criminal, etag, id, key, name, rate, updated_at.',
	},
	'lineItems.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a single LineItem. A LineItem can not be deleted if it's Bill is not editable.",
	},
	'lineItems.list': {
		riskLevel: 'read',
		description:
			'Return the data for all LineItems. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, description, date, price, taxable, kind, note, secondary_taxable, total, tax, secondary_tax, sub_total, quantity, group_ordering, created_at, updated_at, tax_settings, bill, activity, matter, user, discount, included_line_item_totals.',
	},
	'lineItems.update': {
		riskLevel: 'destructive',
		description:
			'Update a single LineItem. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, description, date, price, taxable, kind, note, secondary_taxable, total, tax, secondary_tax, sub_total, quantity, group_ordering, created_at, updated_at, tax_settings, bill, activity, matter, user, discount, included_line_item_totals. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'logEntries.list': {
		riskLevel: 'read',
		description:
			'Return the data for all LogEntries. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, accessed_at, created_at, updated_at, item, user.',
	},
	'matterContacts.list': {
		riskLevel: 'read',
		description:
			'Return the related contact data for a single matter. Clio returns only `id` and `etag` unless `fields` names more: contact_created_at, contact_updated_at, created_at, description, etag, first_name, id, initials, is_client, last_name, matter_id, matter_number, middle_name, name, prefix, primary_email_address, primary_phone_number, relationship_name, secondary_email_address, secondary_phone_number, title, type, updated_at, client_connect_user_id, avatar, company, primary_address, primary_web_site, secondary_address, secondary_web_site, addresses, custom_field_values, email_addresses, phone_numbers, web_sites, relationship.',
	},
	'matterDockets.create': {
		riskLevel: 'write',
		description:
			'Creates a matter docket. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, start_date, start_time, status, created_at, updated_at, deleted_at, matter, jurisdiction, trigger, service_type, calendar_entries.',
	},
	'matterDockets.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the requested matter docket. Removes the record with this `id` from Clio.',
	},
	'matterDockets.get': {
		riskLevel: 'read',
		description:
			'Return the data for the matter docket. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, start_date, start_time, status, created_at, updated_at, deleted_at, matter, jurisdiction, trigger, service_type, calendar_entries.',
	},
	'matterDockets.list': {
		riskLevel: 'read',
		description:
			'Return the data for all matter dockets. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, start_date, start_time, status, created_at, updated_at, deleted_at, matter, jurisdiction, trigger, service_type, calendar_entries.',
	},
	'matterDockets.preview': {
		riskLevel: 'read',
		description:
			'Preview calendar dates for the docket. Calculates the calendar entries a matter docket would create for the given jurisdiction, trigger and start date, without saving anything. The response is a matter docket containing only ```calendar_entries```, each including ```summary```, ```description```, ```start_at```, ```end_at``` and ```all_day```. ```meta.records``` is the number of calendar entries. Unknown or mismatched jurisdiction, trigger and service type ids return 422 Unprocessable Entity.',
	},
	'matterProtectedFunds.list': {
		riskLevel: 'read',
		description:
			'Return the protected funds for a single matter. Clio returns only `id` and `etag` unless `fields` names more: amount, bank_account_id, created_at, currency_id, matter_id, etag, id, reason, updated_at.',
	},
	'matterProtectedFunds.listForAccount': {
		riskLevel: 'read',
		description:
			'Return the protected funds across all matters the current user can access. Requires permission to view financials. Clio returns only `id` and `etag` unless `fields` names more: amount, bank_account_id, created_at, currency_id, matter_id, etag, id, reason, updated_at.',
	},
	'matterStages.list': {
		riskLevel: 'read',
		description:
			'Return the data for all MatterStages. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, practice_area_id, name, order, created_at, updated_at.',
	},
	'matterTransfers.create': {
		riskLevel: 'destructive',
		description:
			'Create a new MatterTransfer. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, amount, type, date, primary_authorizer, secondary_authorizer, created_at, updated_at, source_matter, destination_matter, client, bank_account. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'matterTransfers.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single MatterTransfer. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, amount, type, date, primary_authorizer, secondary_authorizer, created_at, updated_at, source_matter, destination_matter, client, bank_account.',
	},
	'matterTransfers.update': {
		riskLevel: 'destructive',
		description:
			'Update a single MatterTransfer. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, amount, type, date, primary_authorizer, secondary_authorizer, created_at, updated_at, source_matter, destination_matter, client, bank_account. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'matters.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Matter. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, display_number, custom_number, currency, description, status, location, client_reference, client_id, billable, require_utbms_codes, maildrop_address, billing_method, open_date, close_date, pending_date, created_at, updated_at, shared, has_tasks, last_activity_date, matter_stage_updated_at, client, contingency_fee, custom_rate, evergreen_retainer, folder, group, matter_budget, matter_stage, originating_attorney, practice_area, responsible_attorney, responsible_staff, statute_of_limitations, user, legal_aid_uk_matter, rate_table_assignment.... Needs approval: it can email or notify people (notification_event_subscribers, notification_method, notify_users).',
	},
	'matters.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Matter. Removes the record with this `id` from Clio.',
	},
	'matters.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Matter. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, display_number, custom_number, currency, description, status, location, client_reference, client_id, billable, require_utbms_codes, maildrop_address, billing_method, open_date, close_date, pending_date, created_at, updated_at, shared, has_tasks, last_activity_date, matter_stage_updated_at, client, contingency_fee, custom_rate, evergreen_retainer, folder, group, matter_budget, matter_stage, originating_attorney, practice_area, responsible_attorney, responsible_staff, statute_of_limitations, user, legal_aid_uk_matter, rate_table_assignment....',
	},
	'matters.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Matters. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, display_number, custom_number, currency, description, status, location, client_reference, client_id, billable, require_utbms_codes, maildrop_address, billing_method, open_date, close_date, pending_date, created_at, updated_at, shared, has_tasks, last_activity_date, matter_stage_updated_at, client, contingency_fee, custom_rate, evergreen_retainer, folder, group, matter_budget, matter_stage, originating_attorney, practice_area, responsible_attorney, responsible_staff, statute_of_limitations, user, legal_aid_uk_matter, rate_table_assignment....',
	},
	'matters.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Matter. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, display_number, custom_number, currency, description, status, location, client_reference, client_id, billable, require_utbms_codes, maildrop_address, billing_method, open_date, close_date, pending_date, created_at, updated_at, shared, has_tasks, last_activity_date, matter_stage_updated_at, client, contingency_fee, custom_rate, evergreen_retainer, folder, group, matter_budget, matter_stage, originating_attorney, practice_area, responsible_attorney, responsible_staff, statute_of_limitations, user, legal_aid_uk_matter, rate_table_assignment.... Needs approval: it can email or notify people (notification_event_subscribers, notification_method, notify_users).',
	},
	'medicalBills.delete': {
		riskLevel: 'destructive',
		description:
			'Destroying a Medical Bill. Removes the record with this `id` from Clio.',
	},
	'medicalBills.update': {
		riskLevel: 'destructive',
		description:
			'Updating a Medical Bill. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, adjustment, amount, bill_date, bill_received_date, damage_type, document_id, etag, name, created_at, updated_at, matter, liens. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'medicalRecords.delete': {
		riskLevel: 'destructive',
		description:
			'Destroying a Medical Record. Removes the record with this `id` from Clio.',
	},
	'medicalRecords.update': {
		riskLevel: 'write',
		description:
			'Updating a Medical Record. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, document_id, etag, end_date, start_date, created_at, updated_at, matter.',
	},
	'medicalRecordsRequests.create': {
		riskLevel: 'destructive',
		description:
			'Creating a Medical Records Detail, Medical Records and Medical Bills. This endpoint allows a creation of a Medical Records Detail, multiple Medical Records and Medical Bills. Medical Liens can also be created as a property under Medical Bills. Reference the payload to see how the records are being passed in. Clio returns only `id` and `etag` unless `fields` names more: id, etag, bills_follow_up_date, bills_request_date, bills_status, description, in_treatment, records_follow_up_date, records_request_date, records_status, treatment_end_date, treatment_start_date, created_at, updated_at, matter, medical_provider, medical_bills, medical_records. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'medicalRecordsRequests.delete': {
		riskLevel: 'destructive',
		description:
			'Destroying a Medical Records Detail. When a Medical Records Detail is destroyed, the child records, such as Medical Records, Medical Bills and Liens will also be destroyed in the same transaction.',
	},
	'medicalRecordsRequests.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Medical Records Detail. Clio returns only `id` and `etag` unless `fields` names more: id, etag, bills_follow_up_date, bills_request_date, bills_status, description, in_treatment, records_follow_up_date, records_request_date, records_status, treatment_end_date, treatment_start_date, created_at, updated_at, matter, medical_provider, medical_bills, medical_records.',
	},
	'medicalRecordsRequests.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Medical Records Details. Clio returns only `id` and `etag` unless `fields` names more: id, etag, bills_follow_up_date, bills_request_date, bills_status, description, in_treatment, records_follow_up_date, records_request_date, records_status, treatment_end_date, treatment_start_date, created_at, updated_at, matter, medical_provider, medical_bills, medical_records.',
	},
	'medicalRecordsRequests.update': {
		riskLevel: 'write',
		description:
			'Updating a Medical Records Detail. If there are records being passed into the Medical Records or Medical Bills parameter they will be treated as new records and new Medical Records / Medical Bills will be created. Clio returns only `id` and `etag` unless `fields` names more: id, etag, bills_follow_up_date, bills_request_date, bills_status, description, in_treatment, records_follow_up_date, records_request_date, records_status, treatment_end_date, treatment_start_date, created_at, updated_at, matter, medical_provider, medical_bills, medical_records.',
	},
	'myEvents.delete': {
		riskLevel: 'destructive',
		description: 'Clear (delete) a single in-app notification event.',
	},
	'myEvents.list': {
		riskLevel: 'read',
		description:
			'Return the data for all of my in-app notification events. Clio returns only `id` and `etag` unless `fields` names more: event.',
	},
	'myEvents.update': {
		riskLevel: 'write',
		description:
			'Mark a single in-app notification event as read/unread. Clio returns only `id` and `etag` unless `fields` names more: event.',
	},
	'notes.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Note. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, subject, detail, detail_text_type, date, created_at, updated_at, time_entries_count, matter, contact, author, time_entries, notification_event_subscribers. Needs approval: it can email or notify people (notification_event_subscribers).',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Note. Removes the record with this `id` from Clio.',
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Note. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, subject, detail, detail_text_type, date, created_at, updated_at, time_entries_count, matter, contact, author, time_entries, notification_event_subscribers.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Notes. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, subject, detail, detail_text_type, date, created_at, updated_at, time_entries_count, matter, contact, author, time_entries, notification_event_subscribers.',
	},
	'notes.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Note. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, type, subject, detail, detail_text_type, date, created_at, updated_at, time_entries_count, matter, contact, author, time_entries, notification_event_subscribers. Needs approval: it can email or notify people (notification_event_subscribers).',
	},
	'outstandingClientBalances.list': {
		riskLevel: 'read',
		description:
			'Return the data for all OutstandingClientBalances. Clio returns only `id` and `etag` unless `fields` names more: associated_matter_ids, etag, id, last_payment_date, last_shared_date, newest_issued_bill_due_date, pending_payments_total, reminders_enabled, total_outstanding_balance, created_at, updated_at, outstanding_bills, contact, currency.',
	},
	'phoneNumbers.list': {
		riskLevel: 'read',
		description:
			'Return the data for all PhoneNumbers. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, number, name, primary, created_at, updated_at.',
	},
	'practiceAreaSettings.create': {
		riskLevel: 'destructive',
		description:
			'Create a new PracticeAreaSetting. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, rounding_in_minutes, practice_area. Needs approval: it changes settings every later record follows.',
	},
	'practiceAreaSettings.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single PracticeAreaSetting. Removes the record with this `id` from Clio.',
	},
	'practiceAreaSettings.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single PracticeAreaSetting. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, rounding_in_minutes, practice_area.',
	},
	'practiceAreaSettings.list': {
		riskLevel: 'read',
		description:
			'Return the data for all PracticeAreaSettings. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, rounding_in_minutes, practice_area.',
	},
	'practiceAreaSettings.update': {
		riskLevel: 'destructive',
		description:
			'Update a single PracticeAreaSetting. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, rounding_in_minutes, practice_area. Needs approval: it changes settings every later record follows.',
	},
	'practiceAreas.create': {
		riskLevel: 'write',
		description:
			'Create a new PracticeArea. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, category, code.',
	},
	'practiceAreas.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single PracticeArea. Removes the record with this `id` from Clio.',
	},
	'practiceAreas.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single PracticeArea. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, category, code.',
	},
	'practiceAreas.list': {
		riskLevel: 'read',
		description:
			'Return the data for all PracticeAreas. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, category, code.',
	},
	'practiceAreas.update': {
		riskLevel: 'write',
		description:
			'Update a single PracticeArea. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, name, category, code.',
	},
	'rateTableAssignments.list': {
		riskLevel: 'read',
		description:
			'Return the rate table assignments visible to the current user. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rate_table_id, rate_table_category_id, rate_table_name, rate_table_category_name, assignable_id, assignable_type, created_at, updated_at.',
	},
	'rateTableCategories.adjustRates': {
		riskLevel: 'destructive',
		description:
			"Adjust every rate in a rate table category. Adjusts every set rate in a Rate Table category from `effective_from`, by a percentage (`adjustment_type: percent`) or a flat amount (`adjustment_type: amount`). `direction` is `increase` or `decrease`, and `amount` must be greater than 0. New rates are rounded to cents. Unset rates stay unset, and rates before `effective_from` are kept. A rate that already starts on `effective_from` is updated; otherwise a new rate starts on that date and the earlier one ends the day before. Rates scheduled after `effective_from` aren't changed. `effective_from` defaults to today and can't be in the past. If any new rate would be negative or reach the maximum rate, nothing is changed. Returns the new rates. Only available when rate table groups is turned on for the account. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTableCategories.create': {
		riskLevel: 'destructive',
		description:
			'Add a category to a rate table. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, position, created_at, updated_at. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'rateTableCategories.delete': {
		riskLevel: 'destructive',
		description:
			"Remove a rate table category. Removes a Rate Table category as of today. Every assignment of it to a Matter or Contact is removed; those Matters and Contacts fall back to their next rate source. Rates in effect today end yesterday, and later rates are deleted. A category that still has past rates is hidden but kept for history; one with no rates is deleted. This can't be undone.",
	},
	'rateTableCategories.update': {
		riskLevel: 'destructive',
		description:
			'Rename or move a rate table category. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, position, created_at, updated_at. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'rateTableRates.create': {
		riskLevel: 'destructive',
		description:
			"Set a timekeeper's rate in a rate table category from a date. Sets a timekeeper's rate in a Rate Table category from `effective_from`. `rate_table_category` must be a category on `rate_table`. If a rate already starts on that date it's replaced; otherwise a new rate is added, the rate before it now ends the day before, and the new rate runs until the next rate starts. A scheduled removal of the timekeeper from the table is kept. `effective_from` defaults to today and can't be in the past, and an existing rate's date can't be moved: set a rate on the new date instead. `rate` is required; `null` clears the timekeeper's rate from that date, so billing falls back to the next rate source. `effective_until` is worked out from the timeline and can't be set; it's ignored if sent. Clio returns only `id` and `etag` unless `fields` names more: id, etag, rate, effective_from, effective_until, created_at, updated_at, timekeeper, rate_table_category_id, rate_table, rate_table_category, created_by_user. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTableTimekeepers.adjustRates': {
		riskLevel: 'destructive',
		description:
			"Adjust the rates of timekeepers on a rate table. Adjusts the set rates of up to 200 timekeepers on a Rate Table from `effective_from`, by a percentage (`adjustment_type: percent`) or a flat amount (`adjustment_type: amount`). `direction` is `increase` or `decrease`, and `amount` must be greater than 0. List the timekeepers in `timekeepers`, each a firm User or, when rate table groups are turned on for the account, an ad hoc Group. Leave out `rate_table_categories` to adjust every category; an empty list is rejected. New rates are rounded to cents, unset rates stay unset, and rates before `effective_from` are kept. `effective_from` defaults to today and can't be in the past. The whole request is checked before anything is saved. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTableTimekeepers.create': {
		riskLevel: 'destructive',
		description:
			'Add a timekeeper to a rate table. Adds a timekeeper to an active Rate Table as of `as_of_date`, with a blank rate in every category where the timekeeper has no rate on or after that date, so re-adding a timekeeper after a category is added fills in just that category. The timekeeper is an enabled firm User, or an ad hoc Group when rate table groups are turned on for the account; name it with `timekeeper[id]` and `timekeeper[type]`. Set the rates with the Rate Table Rates endpoint. Fails if the table has no categories, or if the timekeeper already has a rate in every category on or after `as_of_date`. Clio returns only `id` and `etag` unless `fields` names more: etag, rate_table_id, as_of_date, type, timekeeper, rate_table, created_by_user. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'rateTableTimekeepers.delete': {
		riskLevel: 'destructive',
		description:
			"Remove a timekeeper from a rate table. Removes a timekeeper from a Rate Table as of `as_of_date`. The `id` in the path is the User's id, or the Group's id with `type=Group`. Rates that started before that date and are still in effect end the day before, rates starting on or after it are deleted, and rates that already ended are left alone, so billed history is kept. `as_of_date` defaults to today and can't be in the past. Archived tables can't be changed.",
	},
	'rateTableTimekeepers.list': {
		riskLevel: 'read',
		description:
			"Return the timekeepers on a rate table. Returns the Users with a rate on the Rate Table in effect on `as_of_date`, ordered by User id. With `include_groups=true` and rate table groups turned on for the account, Groups are listed too, mixed with the Users and ordered by name. `as_of_date` defaults to today and can be any date, past or future. A timekeeper removed before that date, or scheduled to join after it, isn't listed. Archived tables can be listed. Clio returns only `id` and `etag` unless `fields` names more: etag, rate_table_id, as_of_date, type, timekeeper, rate_table, created_by_user.",
	},
	'rateTableTimekeepers.reassign': {
		riskLevel: 'destructive',
		description:
			"Move a timekeeper's rates on a rate table to another timekeeper. Moves `old_timekeeper`'s rates on a Rate Table to `new_timekeeper` from `as_of_date`, for example when a user leaves and another takes over their rates. Each timekeeper is a firm User or an ad hoc Group. Rates in effect on `as_of_date` are split: the old timekeeper's rate ends the day before and the new timekeeper gets the same rate from `as_of_date`. Rates scheduled after `as_of_date` move to the new timekeeper, and rates that already ended stay with the old one. `as_of_date` defaults to today and can't be in the past. Returns the new timekeeper. The old timekeeper must have rates on the table on or after `as_of_date`, and can be a disabled User or an archived Group. The new timekeeper must be an enabled User or an unarchived Group that isn't already on the table, or scheduled to join it, on or after `as_of_date`. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTables.activate': {
		riskLevel: 'destructive',
		description:
			"Activate a draft rate table. Moves a draft Rate Table to active, so it can be assigned to Matters and Contacts. Activating an active table returns it unchanged. Archived tables can't be activated: unarchive them first, which returns them as drafts. Only available when rate table groups is turned on for the account. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTables.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a rate table. Archives a Rate Table and permanently removes every assignment of it to a Matter or Contact; those Matters and Contacts fall back to their next rate source. Unarchiving does not restore the assignments. Archiving an already-archived table returns it unchanged. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'rateTables.copy': {
		riskLevel: 'destructive',
		description:
			"Copy a rate table into a new draft. Copies a Rate Table, whether it is active, archived or draft, into a new draft. The copy gets the categories in use today, in the same order, and every user and group rate in effect today or scheduled after it; a rate already running starts today in the copy. Past rates, removed categories and assignments aren't copied, and the original isn't changed. `name` defaults to \"Copy of\" followed by the original's name, and `description` to the original's description. The copy always has the original's currency; sending `currency_id` is rejected. Only available when rate table groups is turned on for the account. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTables.create': {
		riskLevel: 'destructive',
		description:
			'Create a new rate table. Creates a Rate Table with no categories. When rate table groups is turned on for the account, the table starts as a draft and has to be activated before it can be assigned to Matters or Contacts; otherwise it starts as active. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, currency_id, status, created_at, updated_at, categories, currency. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'rateTables.deactivate': {
		riskLevel: 'destructive',
		description:
			"Return an active rate table to draft. Moves an active Rate Table back to draft. A draft can't be assigned to Matters or Contacts, so a table that is still assigned to any Matter or Contact is refused with a `422` that gives the number of each; remove those assignments first. Deactivating a draft returns it unchanged. Archived tables can't be deactivated. Only available when rate table groups is turned on for the account. Needs approval: it changes billing, rates, bank, payment or trust-account records.",
	},
	'rateTables.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently delete a rate table. Permanently deletes a Rate Table, whether it is active or archived. This removes: - the table's categories and every rate in them - every assignment of the table to a Matter or Contact; those Matters fall back to their next rate source Existing activities keep the rate table and category names they were priced with.",
	},
	'rateTables.get': {
		riskLevel: 'read',
		description:
			'Return a single rate table. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, currency_id, status, created_at, updated_at, categories, currency.',
	},
	'rateTables.list': {
		riskLevel: 'read',
		description:
			'Return the rate tables visible to the current user. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, currency_id, status, created_at, updated_at, categories, currency.',
	},
	'rateTables.unarchive': {
		riskLevel: 'destructive',
		description:
			'Unarchive a rate table. Moves an archived Rate Table back to active, or to draft when rate table groups is turned on for the account; a draft has to be activated before it can be assigned. Assignments removed when it was archived are not restored. Unarchiving an active table, or a draft when rate table groups is turned on, returns it unchanged. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'rateTables.update': {
		riskLevel: 'destructive',
		description:
			'Update a rate table. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, currency_id, status, created_at, updated_at, categories, currency. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'relatedContacts.list': {
		riskLevel: 'read',
		description:
			'Return the related contact data for a single matter. Clio returns only `id` and `etag` unless `fields` names more: id, contact_id, name, first_name, middle_name, last_name, type, created_at, updated_at, prefix, title, initials, is_matter_client, primary_email_address, primary_phone_number, client_connect_user_id, avatar, company, primary_address, primary_web_site, secondary_address, secondary_web_site, addresses, custom_field_values, email_addresses, phone_numbers, web_sites, relationship.',
	},
	'relationships.create': {
		riskLevel: 'write',
		description:
			'Create a new Relationship. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, created_at, updated_at, matter, contact.',
	},
	'relationships.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Relationship. Removes the record with this `id` from Clio.',
	},
	'relationships.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Relationship. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, created_at, updated_at, matter, contact.',
	},
	'relationships.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Relationships. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, created_at, updated_at, matter, contact.',
	},
	'relationships.update': {
		riskLevel: 'write',
		description:
			'Update a single Relationship. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, description, created_at, updated_at, matter, contact.',
	},
	'reminders.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Reminder. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, duration, next_delivery_at, state, created_at, updated_at, notification_method, subject. Needs approval: it can email or notify people (notification_method).',
	},
	'reminders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Reminder. Removes the record with this `id` from Clio.',
	},
	'reminders.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Reminder. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, duration, next_delivery_at, state, created_at, updated_at, notification_method, subject.',
	},
	'reminders.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Reminders. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, duration, next_delivery_at, state, created_at, updated_at, notification_method, subject.',
	},
	'reminders.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Reminder. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, duration, next_delivery_at, state, created_at, updated_at, notification_method, subject. Needs approval: it can email or notify people (notification_method).',
	},
	'reportPresets.create': {
		riskLevel: 'write',
		description:
			'Create a new ReportPreset. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, kind, format, last_generated_at, created_at, updated_at, category, options, disabled, disabled_reason, report_schedule.',
	},
	'reportPresets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single ReportPreset. Removes the record with this `id` from Clio.',
	},
	'reportPresets.generateReport': {
		riskLevel: 'write',
		description: 'Generate a new report for a given preset.',
	},
	'reportPresets.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ReportPreset. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, kind, format, last_generated_at, created_at, updated_at, category, options, disabled, disabled_reason, report_schedule.',
	},
	'reportPresets.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ReportPresets. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, kind, format, last_generated_at, created_at, updated_at, category, options, disabled, disabled_reason, report_schedule.',
	},
	'reportPresets.update': {
		riskLevel: 'write',
		description:
			'Update a single ReportPreset. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, kind, format, last_generated_at, created_at, updated_at, category, options, disabled, disabled_reason, report_schedule.',
	},
	'reportSchedules.create': {
		riskLevel: 'write',
		description:
			'Create a new ReportSchedule. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, time_of_day, frequency, days_of_week, day_of_month, status, status_updated_at, next_scheduled_date, time_zone, report_preset_id, created_at, updated_at, every_no_of_months, effective_from.',
	},
	'reportSchedules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single ReportSchedule. Removes the record with this `id` from Clio.',
	},
	'reportSchedules.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single ReportSchedule. Clio returns only `id` and `etag` unless `fields` names more: id, etag, time_of_day, frequency, days_of_week, day_of_month, status, status_updated_at, next_scheduled_date, time_zone, report_preset_id, created_at, updated_at, every_no_of_months, effective_from.',
	},
	'reportSchedules.list': {
		riskLevel: 'read',
		description:
			'Return the data for all ReportSchedules. Clio returns only `id` and `etag` unless `fields` names more: id, etag, time_of_day, frequency, days_of_week, day_of_month, status, status_updated_at, next_scheduled_date, time_zone, report_preset_id, created_at, updated_at, every_no_of_months, effective_from.',
	},
	'reportSchedules.update': {
		riskLevel: 'write',
		description:
			'Update a single ReportSchedule. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, time_of_day, frequency, days_of_week, day_of_month, status, status_updated_at, next_scheduled_date, time_zone, report_preset_id, created_at, updated_at, every_no_of_months, effective_from.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			'Create a new Report. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, state, kind, format, progress, created_at, updated_at, category, source.',
	},
	'reports.download': {
		riskLevel: 'read',
		description:
			'Download the completed Report. Returns what Clio holds for it.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Report. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, state, kind, format, progress, created_at, updated_at, category, source.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Reports. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, state, kind, format, progress, created_at, updated_at, category, source.',
	},
	'safeCustodyPacketLocations.create': {
		riskLevel: 'destructive',
		description:
			'Create a new SafeCustodyPacketLocation. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, etag, id, name, updated_at. Needs approval: its action (custody) messages people, changes access, moves money or removes data.',
	},
	'safeCustodyPacketLocations.list': {
		riskLevel: 'read',
		description:
			'Return the data for all SafeCustodyPacketLocations. Clio returns only `id` and `etag` unless `fields` names more: created_at, etag, id, name, updated_at.',
	},
	'safeCustodyPackets.create': {
		riskLevel: 'destructive',
		description:
			'Create a new SafeCustodyPacket. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, created_on, custom_number, description, etag, id, number, updated_at, contact, location. Needs approval: its action (custody) messages people, changes access, moves money or removes data.',
	},
	'safeCustodyPackets.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single SafeCustodyPacket. Clio returns only `id` and `etag` unless `fields` names more: created_at, created_on, custom_number, description, etag, id, number, updated_at, contact, location.',
	},
	'safeCustodyPackets.list': {
		riskLevel: 'read',
		description:
			'Return the data for all SafeCustodyPackets. Clio returns only `id` and `etag` unless `fields` names more: created_at, created_on, custom_number, description, etag, id, number, updated_at, contact, location.',
	},
	'safeCustodyPackets.update': {
		riskLevel: 'destructive',
		description:
			'Update a single SafeCustodyPacket. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, created_on, custom_number, description, etag, id, number, updated_at, contact, location. Needs approval: its action (custody) messages people, changes access, moves money or removes data.',
	},
	'safeCustodyRecords.changeState': {
		riskLevel: 'destructive',
		description:
			"Transition the custody state of a SafeCustodyRecord. Records a custody state transition for the record (`held`, `temporarily_removed` or `removed`) as a new SafeCustodyRecordState. Transitions are validated against the record's state machine; an unsupported transition returns `422`. Records cannot be moved between packets. Clio returns only `id` and `etag` unless `fields` names more: created_at, date, etag, id, reason, state, updated_at. Needs approval: its action (custody) messages people, changes access, moves money or removes data.",
	},
	'safeCustodyRecords.create': {
		riskLevel: 'destructive',
		description:
			'Create a new SafeCustodyRecord. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, date, description, document_type_name, etag, id, stored_on, title, updated_at, packet. Needs approval: its action (custody) messages people, changes access, moves money or removes data.',
	},
	'safeCustodyRecords.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single SafeCustodyRecord. Clio returns only `id` and `etag` unless `fields` names more: created_at, date, description, document_type_name, etag, id, stored_on, title, updated_at, packet.',
	},
	'safeCustodyRecords.list': {
		riskLevel: 'read',
		description:
			'Return the data for all SafeCustodyRecords. Clio returns only `id` and `etag` unless `fields` names more: created_at, date, description, document_type_name, etag, id, stored_on, title, updated_at, packet.',
	},
	'safeCustodyRecords.update': {
		riskLevel: 'destructive',
		description:
			'Update a single SafeCustodyRecord. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, date, description, document_type_name, etag, id, stored_on, title, updated_at, packet. Needs approval: its action (custody) messages people, changes access, moves money or removes data.',
	},
	'serviceTypes.get': {
		riskLevel: 'read',
		description:
			'Return the data for the service type. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, system_id, description, default.',
	},
	'serviceTypes.list': {
		riskLevel: 'read',
		description:
			'Return the data for all service types. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, system_id, description, default.',
	},
	'taskTemplateLists.copy': {
		riskLevel: 'write',
		description:
			'Copy a TaskTemplateList. Creates a copy of the TaskTemplateList identified by the `id` path parameter. Clio returns only `id` and `etag` unless `fields` names more: created_at, description, id, etag, name, templates_count, updated_at, practice_area, creator.',
	},
	'taskTemplateLists.create': {
		riskLevel: 'write',
		description:
			'Create a new TaskTemplateList. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, description, id, etag, name, templates_count, updated_at, practice_area, creator.',
	},
	'taskTemplateLists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single TaskTemplateList. Removes the record with this `id` from Clio.',
	},
	'taskTemplateLists.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single TaskTemplateList. Clio returns only `id` and `etag` unless `fields` names more: created_at, description, id, etag, name, templates_count, updated_at, practice_area, creator.',
	},
	'taskTemplateLists.list': {
		riskLevel: 'read',
		description:
			'Return the data for all TaskTemplateLists. Clio returns only `id` and `etag` unless `fields` names more: created_at, description, id, etag, name, templates_count, updated_at, practice_area, creator.',
	},
	'taskTemplateLists.update': {
		riskLevel: 'write',
		description:
			'Update a single TaskTemplateList. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: created_at, description, id, etag, name, templates_count, updated_at, practice_area, creator.',
	},
	'taskTemplates.create': {
		riskLevel: 'write',
		description:
			'Create a new TaskTemplate. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, description_text_type, priority, private, created_at, updated_at, cascading_source, assignee, task_template_list, task_type, template_creator, reminder_templates.',
	},
	'taskTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single TaskTemplate. Removes the record with this `id` from Clio.',
	},
	'taskTemplates.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single TaskTemplate. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, description_text_type, priority, private, created_at, updated_at, cascading_source, assignee, task_template_list, task_type, template_creator, reminder_templates.',
	},
	'taskTemplates.list': {
		riskLevel: 'read',
		description:
			'Return the data for all TaskTemplates. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, description_text_type, priority, private, created_at, updated_at, cascading_source, assignee, task_template_list, task_type, template_creator, reminder_templates.',
	},
	'taskTemplates.update': {
		riskLevel: 'destructive',
		description:
			'Update a single TaskTemplate. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, description, description_text_type, priority, private, created_at, updated_at, cascading_source, assignee, task_template_list, task_type, template_creator, reminder_templates. Needs approval: it can delete nested records (`_deleted`).',
	},
	'taskTypes.create': {
		riskLevel: 'write',
		description:
			'Create a new TaskType. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, deleted_at, created_at, updated_at.',
	},
	'taskTypes.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single TaskType. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, deleted_at, created_at, updated_at.',
	},
	'taskTypes.list': {
		riskLevel: 'read',
		description:
			'Return the data for all TaskTypes. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, deleted_at, created_at, updated_at.',
	},
	'taskTypes.update': {
		riskLevel: 'write',
		description:
			'Update a single TaskType. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, deleted_at, created_at, updated_at.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Task. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, status, description, description_text_type, priority, due_at, permission, completed_at, notify_completion, statute_of_limitations, time_estimated, created_at, updated_at, assigned_group_id, time_entries_count, time_entries, task_type, assigner, matter, assignee, assignees, assigned_group, reminders. Needs approval: it changes who can see or do what (permission).',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Task. Removes the record with this `id` from Clio.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Task. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, status, description, description_text_type, priority, due_at, permission, completed_at, notify_completion, statute_of_limitations, time_estimated, created_at, updated_at, assigned_group_id, time_entries_count, time_entries, task_type, assigner, matter, assignee, assignees, assigned_group, reminders.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Tasks. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, status, description, description_text_type, priority, due_at, permission, completed_at, notify_completion, statute_of_limitations, time_estimated, created_at, updated_at, assigned_group_id, time_entries_count, time_entries, task_type, assigner, matter, assignee, assignees, assigned_group, reminders.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Task. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, status, description, description_text_type, priority, due_at, permission, completed_at, notify_completion, statute_of_limitations, time_estimated, created_at, updated_at, assigned_group_id, time_entries_count, time_entries, task_type, assigner, matter, assignee, assignees, assigned_group, reminders. Needs approval: it changes who can see or do what (permission).',
	},
	'taxRateConfigurations.create': {
		riskLevel: 'destructive',
		description:
			'Create a new TaxRateConfiguration. The `tax_authority` field is only accepted on this endpoint for accounts whose country has tax authorities defined and the `tax_authority` feature enabled. When available, `tax_authority` is required — omitting it returns 422 with the message "tax_authority is required for accounts with tax authority support enabled." When not available, supplying `tax_authority` returns 422 with the message "tax_authority is only available for accounts with tax authority support enabled." When available but the value isn\'t one of the account\'s country\'s own authorities, the request returns 422 with the message "tax_authority is not a supported value for this account\'s country." `tax_authority` is a create-only field and is ignored on PATCH. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, rate, rate_as_percentage, formatted_rate_as_percentage, country, region, is_system, active, created_at, updated_at. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'taxRateConfigurations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single TaxRateConfiguration. A TaxRateConfiguration can not be deleted if it is a system tax rate, has already been deleted, or is in use — set as an invoice default, used on one or more expenses, used on one or more expense categories, or used in one or more unpaid invoices.',
	},
	'taxRateConfigurations.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single TaxRateConfiguration. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, rate, rate_as_percentage, formatted_rate_as_percentage, country, region, is_system, active, created_at, updated_at.',
	},
	'taxRateConfigurations.list': {
		riskLevel: 'read',
		description:
			'Return the data for all TaxRateConfigurations. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, rate, rate_as_percentage, formatted_rate_as_percentage, country, region, is_system, active, created_at, updated_at.',
	},
	'taxRateConfigurations.update': {
		riskLevel: 'destructive',
		description:
			'Update a single TaxRateConfiguration. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, rate, rate_as_percentage, formatted_rate_as_percentage, country, region, is_system, active, created_at, updated_at. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'textSnippets.create': {
		riskLevel: 'write',
		description:
			'Create a text snippet. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, snippet, phrase, whole_word.',
	},
	'textSnippets.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a text snippet. Removes the record with this `id` from Clio.',
	},
	'textSnippets.get': {
		riskLevel: 'read',
		description:
			'Return the data for the text snippet. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, snippet, phrase, whole_word.',
	},
	'textSnippets.list': {
		riskLevel: 'read',
		description:
			'Return all text snippets. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, snippet, phrase, whole_word.',
	},
	'textSnippets.update': {
		riskLevel: 'write',
		description:
			'Update a text snippet. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at, snippet, phrase, whole_word.',
	},
	'timers.create': {
		riskLevel: 'write',
		description:
			'Create a new Timer. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, start_time, elapsed_time, created_at, updated_at, activity.',
	},
	'timers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Timer. Removes the record with this `id` from Clio.',
	},
	'timers.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Timer. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, start_time, elapsed_time, created_at, updated_at, activity.',
	},
	'trustLineItems.list': {
		riskLevel: 'read',
		description:
			'Return the data for all TrustLineItems. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, total, note, created_at, updated_at, bill, matter, client.',
	},
	'trustLineItems.update': {
		riskLevel: 'destructive',
		description:
			'Update a single TrustLineItem. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, date, total, note, created_at, updated_at, bill, matter, client. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'trustRequests.create': {
		riskLevel: 'destructive',
		description:
			'Create a new TrustRequest. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, created_at, updated_at. Needs approval: it changes billing, rates, bank, payment or trust-account records.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single User. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: account_owner, clio_connect, court_rules_default_attendee, created_at, default_calendar_id, email, enabled, etag, first_name, id, initials, last_name, name, phone_number, rate, roles, subscription_type, time_zone, updated_at, locale, default_activity_description, notification_methods, account, avatar, contact, job_title, groups.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Users. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: account_owner, clio_connect, court_rules_default_attendee, created_at, default_calendar_id, email, enabled, etag, first_name, id, initials, last_name, name, phone_number, rate, roles, subscription_type, time_zone, updated_at, locale, default_activity_description, notification_methods, account, avatar, contact, job_title, groups.',
	},
	'users.whoAmI': {
		riskLevel: 'read',
		description:
			'Return the data for the current User. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: account_owner, clio_connect, court_rules_default_attendee, created_at, default_calendar_id, email, enabled, etag, first_name, id, initials, last_name, name, phone_number, rate, roles, subscription_type, time_zone, updated_at, locale, default_activity_description, notification_methods, account, avatar, contact, job_title, groups.',
	},
	'utbmsCodes.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single UtbmsCode. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, code, description, type, utbms_set_id, created_at, updated_at.',
	},
	'utbmsCodes.list': {
		riskLevel: 'read',
		description:
			'Return the data for all UtbmsCodes. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, code, description, type, utbms_set_id, created_at, updated_at.',
	},
	'utbmsSets.list': {
		riskLevel: 'read',
		description:
			'Return the data for all the utbms sets. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, name, enabled, created_at, updated_at.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Webhook. Creates it from `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, url, fields, shared_secret, model, status, events, expires_at, created_at, updated_at, user. Needs approval: it subscribes a URL to Clio events or changes that subscription.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single Webhook. Removes the record with this `id` from Clio. Needs approval: it subscribes a URL to Clio events or changes that subscription.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Return the data for a single Webhook. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, url, fields, shared_secret, model, status, events, expires_at, created_at, updated_at, user.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Return the data for all Webhooks. Returns what Clio holds for it. Clio returns only `id` and `etag` unless `fields` names more: id, etag, url, fields, shared_secret, model, status, events, expires_at, created_at, updated_at, user.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a single Webhook. Changes only the fields given in `data`. Clio returns only `id` and `etag` unless `fields` names more: id, etag, url, fields, shared_secret, model, status, events, expires_at, created_at, updated_at, user. Needs approval: it subscribes a URL to Clio events or changes that subscription.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof clioEndpointsNested>;
