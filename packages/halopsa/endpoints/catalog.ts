// Generated with endpoints/operation-types.ts from HaloPSA's OpenAPI spec:
// one entry per operation in halopsa-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { halopsaSchemaEntry } from './openapi-schema';
import { createHaloPSAOperation as op } from './operations';

export const halopsaEndpointsNested = {
	actions: {
		createOrUpdate: op('actions.createOrUpdate'),
		delete: op('actions.delete'),
		get: op('actions.get'),
		list: op('actions.list'),
	},
	addresses: {
		createOrUpdate: op('addresses.createOrUpdate'),
		delete: op('addresses.delete'),
		get: op('addresses.get'),
		list: op('addresses.list'),
	},
	agentCheckIns: {
		createOrUpdate: op('agentCheckIns.createOrUpdate'),
		get: op('agentCheckIns.get'),
		list: op('agentCheckIns.list'),
	},
	agentNotifications: {
		createOrUpdate: op('agentNotifications.createOrUpdate'),
		delete: op('agentNotifications.delete'),
		get: op('agentNotifications.get'),
		list: op('agentNotifications.list'),
	},
	agents: {
		createOrUpdate: op('agents.createOrUpdate'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		list: op('agents.list'),
	},
	appointments: {
		createOrUpdate: op('appointments.createOrUpdate'),
		delete: op('appointments.delete'),
		get: op('appointments.get'),
		list: op('appointments.list'),
	},
	approvalProcessRules: {
		createOrUpdate: op('approvalProcessRules.createOrUpdate'),
		delete: op('approvalProcessRules.delete'),
		get: op('approvalProcessRules.get'),
		list: op('approvalProcessRules.list'),
	},
	approvalProcesses: {
		createOrUpdate: op('approvalProcesses.createOrUpdate'),
		delete: op('approvalProcesses.delete'),
		get: op('approvalProcesses.get'),
		list: op('approvalProcesses.list'),
	},
	assetChanges: {
		createOrUpdate: op('assetChanges.createOrUpdate'),
		list: op('assetChanges.list'),
	},
	assetGroups: {
		createOrUpdate: op('assetGroups.createOrUpdate'),
		delete: op('assetGroups.delete'),
		get: op('assetGroups.get'),
		list: op('assetGroups.list'),
	},
	assetSoftware: {
		list: op('assetSoftware.list'),
	},
	assetTypeInfo: {
		list: op('assetTypeInfo.list'),
	},
	assetTypeMappings: {
		get: op('assetTypeMappings.get'),
		list: op('assetTypeMappings.list'),
	},
	assetTypes: {
		createOrUpdate: op('assetTypes.createOrUpdate'),
		delete: op('assetTypes.delete'),
		get: op('assetTypes.get'),
		list: op('assetTypes.list'),
	},
	assets: {
		createOrUpdate: op('assets.createOrUpdate'),
		delete: op('assets.delete'),
		get: op('assets.get'),
		list: op('assets.list'),
	},
	attachments: {
		createOrUpdate: op('attachments.createOrUpdate'),
		delete: op('attachments.delete'),
		get: op('attachments.get'),
		getFileInfo: op('attachments.getFileInfo'),
		list: op('attachments.list'),
	},
	audits: {
		createOrUpdate: op('audits.createOrUpdate'),
		delete: op('audits.delete'),
		get: op('audits.get'),
		list: op('audits.list'),
	},
	billingTemplates: {
		createOrUpdate: op('billingTemplates.createOrUpdate'),
		delete: op('billingTemplates.delete'),
		get: op('billingTemplates.get'),
		list: op('billingTemplates.list'),
	},
	bookingTypes: {
		list: op('bookingTypes.list'),
	},
	budgetTypes: {
		createOrUpdate: op('budgetTypes.createOrUpdate'),
		delete: op('budgetTypes.delete'),
		get: op('budgetTypes.get'),
		list: op('budgetTypes.list'),
	},
	bulkEmails: {
		get: op('bulkEmails.get'),
		list: op('bulkEmails.list'),
	},
	callLogs: {
		createOrUpdate: op('callLogs.createOrUpdate'),
		get: op('callLogs.get'),
		list: op('callLogs.list'),
	},
	callScripts: {
		createOrUpdate: op('callScripts.createOrUpdate'),
		delete: op('callScripts.delete'),
		get: op('callScripts.get'),
		list: op('callScripts.list'),
	},
	cannedTexts: {
		createOrUpdate: op('cannedTexts.createOrUpdate'),
		delete: op('cannedTexts.delete'),
		get: op('cannedTexts.get'),
		list: op('cannedTexts.list'),
	},
	categories: {
		createOrUpdate: op('categories.createOrUpdate'),
		delete: op('categories.delete'),
		get: op('categories.get'),
		list: op('categories.list'),
	},
	changeAdvisoryBoards: {
		createOrUpdate: op('changeAdvisoryBoards.createOrUpdate'),
		delete: op('changeAdvisoryBoards.delete'),
		get: op('changeAdvisoryBoards.get'),
		list: op('changeAdvisoryBoards.list'),
	},
	chargeRates: {
		get: op('chargeRates.get'),
		list: op('chargeRates.list'),
	},
	chatMessages: {
		createOrUpdate: op('chatMessages.createOrUpdate'),
		list: op('chatMessages.list'),
	},
	chatProfiles: {
		createOrUpdate: op('chatProfiles.createOrUpdate'),
		delete: op('chatProfiles.delete'),
		get: op('chatProfiles.get'),
		list: op('chatProfiles.list'),
	},
	chats: {
		createOrUpdate: op('chats.createOrUpdate'),
		delete: op('chats.delete'),
		get: op('chats.get'),
		list: op('chats.list'),
	},
	clientPrepayments: {
		createOrUpdate: op('clientPrepayments.createOrUpdate'),
		delete: op('clientPrepayments.delete'),
		get: op('clientPrepayments.get'),
		list: op('clientPrepayments.list'),
	},
	clientTicketTypes: {
		get: op('clientTicketTypes.get'),
		list: op('clientTicketTypes.list'),
	},
	clients: {
		createOrUpdate: op('clients.createOrUpdate'),
		delete: op('clients.delete'),
		get: op('clients.get'),
		list: op('clients.list'),
	},
	closureConfirmations: {
		createOrUpdate: op('closureConfirmations.createOrUpdate'),
		delete: op('closureConfirmations.delete'),
		get: op('closureConfirmations.get'),
		list: op('closureConfirmations.list'),
	},
	configCommits: {
		createOrUpdate: op('configCommits.createOrUpdate'),
		delete: op('configCommits.delete'),
		get: op('configCommits.get'),
		list: op('configCommits.list'),
	},
	consignments: {
		createOrUpdate: op('consignments.createOrUpdate'),
		delete: op('consignments.delete'),
		get: op('consignments.get'),
		list: op('consignments.list'),
	},
	contractSchedulePlans: {
		createOrUpdate: op('contractSchedulePlans.createOrUpdate'),
		delete: op('contractSchedulePlans.delete'),
		get: op('contractSchedulePlans.get'),
		list: op('contractSchedulePlans.list'),
	},
	contractSchedules: {
		createOrUpdate: op('contractSchedules.createOrUpdate'),
		delete: op('contractSchedules.delete'),
		get: op('contractSchedules.get'),
		list: op('contractSchedules.list'),
	},
	contracts: {
		createOrUpdate: op('contracts.createOrUpdate'),
		delete: op('contracts.delete'),
		get: op('contracts.get'),
		list: op('contracts.list'),
	},
	costCentres: {
		createOrUpdate: op('costCentres.createOrUpdate'),
		delete: op('costCentres.delete'),
		get: op('costCentres.get'),
		list: op('costCentres.list'),
	},
	crmNoteReplies: {
		createOrUpdate: op('crmNoteReplies.createOrUpdate'),
		delete: op('crmNoteReplies.delete'),
		get: op('crmNoteReplies.get'),
		list: op('crmNoteReplies.list'),
	},
	crmNotes: {
		createOrUpdate: op('crmNotes.createOrUpdate'),
		delete: op('crmNotes.delete'),
		get: op('crmNotes.get'),
		list: op('crmNotes.list'),
	},
	currencies: {
		createOrUpdate: op('currencies.createOrUpdate'),
		delete: op('currencies.delete'),
		get: op('currencies.get'),
		list: op('currencies.list'),
	},
	customButtonActions: {
		createOrUpdate: op('customButtonActions.createOrUpdate'),
		delete: op('customButtonActions.delete'),
		get: op('customButtonActions.get'),
		list: op('customButtonActions.list'),
	},
	customButtons: {
		createOrUpdate: op('customButtons.createOrUpdate'),
		delete: op('customButtons.delete'),
		get: op('customButtons.get'),
		list: op('customButtons.list'),
	},
	customTables: {
		createOrUpdate: op('customTables.createOrUpdate'),
		delete: op('customTables.delete'),
		get: op('customTables.get'),
		list: op('customTables.list'),
	},
	dashboardLinks: {
		createOrUpdate: op('dashboardLinks.createOrUpdate'),
		delete: op('dashboardLinks.delete'),
		get: op('dashboardLinks.get'),
		list: op('dashboardLinks.list'),
	},
	distributorInvoices: {
		createOrUpdate: op('distributorInvoices.createOrUpdate'),
		get: op('distributorInvoices.get'),
		list: op('distributorInvoices.list'),
	},
	emailAddressBook: {
		list: op('emailAddressBook.list'),
	},
	emailRules: {
		createOrUpdate: op('emailRules.createOrUpdate'),
		delete: op('emailRules.delete'),
		get: op('emailRules.get'),
		list: op('emailRules.list'),
	},
	emailStore: {
		createOrUpdate: op('emailStore.createOrUpdate'),
		delete: op('emailStore.delete'),
		get: op('emailStore.get'),
		list: op('emailStore.list'),
	},
	emailTemplates: {
		createOrUpdate: op('emailTemplates.createOrUpdate'),
		delete: op('emailTemplates.delete'),
		get: op('emailTemplates.get'),
		list: op('emailTemplates.list'),
	},
	externalLinks: {
		createOrUpdate: op('externalLinks.createOrUpdate'),
		delete: op('externalLinks.delete'),
		get: op('externalLinks.get'),
		list: op('externalLinks.list'),
	},
	faqLists: {
		createOrUpdate: op('faqLists.createOrUpdate'),
		delete: op('faqLists.delete'),
		get: op('faqLists.get'),
		list: op('faqLists.list'),
	},
	feedback: {
		createOrUpdate: op('feedback.createOrUpdate'),
		delete: op('feedback.delete'),
		get: op('feedback.get'),
		list: op('feedback.list'),
	},
	fieldGroups: {
		createOrUpdate: op('fieldGroups.createOrUpdate'),
		delete: op('fieldGroups.delete'),
		get: op('fieldGroups.get'),
		list: op('fieldGroups.list'),
	},
	fieldInfo: {
		createOrUpdate: op('fieldInfo.createOrUpdate'),
		delete: op('fieldInfo.delete'),
		get: op('fieldInfo.get'),
		list: op('fieldInfo.list'),
	},
	fields: {
		createOrUpdate: op('fields.createOrUpdate'),
		delete: op('fields.delete'),
		get: op('fields.get'),
		list: op('fields.list'),
	},
	formattedEmails: {
		createOrUpdate: op('formattedEmails.createOrUpdate'),
		delete: op('formattedEmails.delete'),
		get: op('formattedEmails.get'),
		list: op('formattedEmails.list'),
	},
	holidays: {
		createOrUpdate: op('holidays.createOrUpdate'),
		delete: op('holidays.delete'),
		get: op('holidays.get'),
		list: op('holidays.list'),
	},
	incomingEmails: {
		createOrUpdate: op('incomingEmails.createOrUpdate'),
		delete: op('incomingEmails.delete'),
		get: op('incomingEmails.get'),
		list: op('incomingEmails.list'),
	},
	invoiceChanges: {
		createOrUpdate: op('invoiceChanges.createOrUpdate'),
		list: op('invoiceChanges.list'),
	},
	invoicePayments: {
		createOrUpdate: op('invoicePayments.createOrUpdate'),
		delete: op('invoicePayments.delete'),
		get: op('invoicePayments.get'),
		list: op('invoicePayments.list'),
	},
	invoices: {
		createOrUpdate: op('invoices.createOrUpdate'),
		delete: op('invoices.delete'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		listLines: op('invoices.listLines'),
		updateLines: op('invoices.updateLines'),
	},
	itemGroups: {
		createOrUpdate: op('itemGroups.createOrUpdate'),
		delete: op('itemGroups.delete'),
		get: op('itemGroups.get'),
		list: op('itemGroups.list'),
	},
	itemStock: {
		createOrUpdate: op('itemStock.createOrUpdate'),
		delete: op('itemStock.delete'),
		get: op('itemStock.get'),
		list: op('itemStock.list'),
	},
	itemStockHistory: {
		get: op('itemStockHistory.get'),
		list: op('itemStockHistory.list'),
	},
	itemSuppliers: {
		createOrUpdate: op('itemSuppliers.createOrUpdate'),
		delete: op('itemSuppliers.delete'),
		get: op('itemSuppliers.get'),
		list: op('itemSuppliers.list'),
	},
	items: {
		createOrUpdate: op('items.createOrUpdate'),
		delete: op('items.delete'),
		get: op('items.get'),
		list: op('items.list'),
	},
	kbArticles: {
		createOrUpdate: op('kbArticles.createOrUpdate'),
		delete: op('kbArticles.delete'),
		get: op('kbArticles.get'),
		list: op('kbArticles.list'),
	},
	licenceChanges: {
		list: op('licenceChanges.list'),
	},
	lookups: {
		createOrUpdate: op('lookups.createOrUpdate'),
		delete: op('lookups.delete'),
		get: op('lookups.get'),
		list: op('lookups.list'),
	},
	meterReadings: {
		createOrUpdate: op('meterReadings.createOrUpdate'),
		get: op('meterReadings.get'),
		list: op('meterReadings.list'),
	},
	notificationMessages: {
		createOrUpdate: op('notificationMessages.createOrUpdate'),
		delete: op('notificationMessages.delete'),
		get: op('notificationMessages.get'),
		list: op('notificationMessages.list'),
	},
	notifications: {
		createOrUpdate: op('notifications.createOrUpdate'),
		delete: op('notifications.delete'),
		get: op('notifications.get'),
		list: op('notifications.list'),
	},
	opportunities: {
		createOrUpdate: op('opportunities.createOrUpdate'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
	},
	organisations: {
		createOrUpdate: op('organisations.createOrUpdate'),
		delete: op('organisations.delete'),
		get: op('organisations.get'),
		list: op('organisations.list'),
	},
	outcomes: {
		createOrUpdate: op('outcomes.createOrUpdate'),
		delete: op('outcomes.delete'),
		get: op('outcomes.get'),
		list: op('outcomes.list'),
	},
	outgoingAttempts: {
		get: op('outgoingAttempts.get'),
		list: op('outgoingAttempts.list'),
	},
	outgoingEmails: {
		createOrUpdate: op('outgoingEmails.createOrUpdate'),
		delete: op('outgoingEmails.delete'),
		list: op('outgoingEmails.list'),
	},
	outgoingQueue: {
		createOrUpdate: op('outgoingQueue.createOrUpdate'),
		delete: op('outgoingQueue.delete'),
		get: op('outgoingQueue.get'),
		list: op('outgoingQueue.list'),
	},
	pdfTemplates: {
		createOrUpdate: op('pdfTemplates.createOrUpdate'),
		delete: op('pdfTemplates.delete'),
		get: op('pdfTemplates.get'),
		list: op('pdfTemplates.list'),
	},
	popupNotes: {
		list: op('popupNotes.list'),
	},
	priorities: {
		createOrUpdate: op('priorities.createOrUpdate'),
		delete: op('priorities.delete'),
		get: op('priorities.get'),
		list: op('priorities.list'),
	},
	productBranches: {
		list: op('productBranches.list'),
	},
	productComponents: {
		createOrUpdate: op('productComponents.createOrUpdate'),
		delete: op('productComponents.delete'),
		get: op('productComponents.get'),
		list: op('productComponents.list'),
	},
	products: {
		createOrUpdate: op('products.createOrUpdate'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
	},
	projects: {
		createOrUpdate: op('projects.createOrUpdate'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
	},
	purchaseOrders: {
		createOrUpdate: op('purchaseOrders.createOrUpdate'),
		delete: op('purchaseOrders.delete'),
		get: op('purchaseOrders.get'),
		list: op('purchaseOrders.list'),
	},
	qualifications: {
		createOrUpdate: op('qualifications.createOrUpdate'),
		delete: op('qualifications.delete'),
		get: op('qualifications.get'),
		list: op('qualifications.list'),
	},
	quotations: {
		createOrUpdate: op('quotations.createOrUpdate'),
		delete: op('quotations.delete'),
		get: op('quotations.get'),
		list: op('quotations.list'),
	},
	recurringInvoices: {
		createOrUpdate: op('recurringInvoices.createOrUpdate'),
		delete: op('recurringInvoices.delete'),
		get: op('recurringInvoices.get'),
		list: op('recurringInvoices.list'),
		updateLines: op('recurringInvoices.updateLines'),
	},
	recurringItems: {
		list: op('recurringItems.list'),
	},
	releaseNoteGroups: {
		createOrUpdate: op('releaseNoteGroups.createOrUpdate'),
		delete: op('releaseNoteGroups.delete'),
		get: op('releaseNoteGroups.get'),
		list: op('releaseNoteGroups.list'),
	},
	releaseTypes: {
		createOrUpdate: op('releaseTypes.createOrUpdate'),
		delete: op('releaseTypes.delete'),
		get: op('releaseTypes.get'),
		list: op('releaseTypes.list'),
	},
	releases: {
		createOrUpdate: op('releases.createOrUpdate'),
		delete: op('releases.delete'),
		get: op('releases.get'),
		list: op('releases.list'),
	},
	remoteSessionTeams: {
		list: op('remoteSessionTeams.list'),
	},
	remoteSessions: {
		createOrUpdate: op('remoteSessions.createOrUpdate'),
		delete: op('remoteSessions.delete'),
		get: op('remoteSessions.get'),
		list: op('remoteSessions.list'),
	},
	reports: {
		createOrUpdate: op('reports.createOrUpdate'),
		delete: op('reports.delete'),
		get: op('reports.get'),
		list: op('reports.list'),
	},
	roles: {
		createOrUpdate: op('roles.createOrUpdate'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
	},
	salesMailboxes: {
		createOrUpdate: op('salesMailboxes.createOrUpdate'),
		delete: op('salesMailboxes.delete'),
		get: op('salesMailboxes.get'),
		list: op('salesMailboxes.list'),
	},
	salesOrders: {
		createOrUpdate: op('salesOrders.createOrUpdate'),
		delete: op('salesOrders.delete'),
		get: op('salesOrders.get'),
		list: op('salesOrders.list'),
	},
	schedules: {
		createOrUpdate: op('schedules.createOrUpdate'),
		get: op('schedules.get'),
		list: op('schedules.list'),
	},
	serviceCategories: {
		createOrUpdate: op('serviceCategories.createOrUpdate'),
		delete: op('serviceCategories.delete'),
		get: op('serviceCategories.get'),
		list: op('serviceCategories.list'),
	},
	serviceRequestDetails: {
		get: op('serviceRequestDetails.get'),
		list: op('serviceRequestDetails.list'),
	},
	serviceRestrictions: {
		list: op('serviceRestrictions.list'),
	},
	serviceStatuses: {
		createOrUpdate: op('serviceStatuses.createOrUpdate'),
		delete: op('serviceStatuses.delete'),
		get: op('serviceStatuses.get'),
		list: op('serviceStatuses.list'),
	},
	services: {
		createOrUpdate: op('services.createOrUpdate'),
		delete: op('services.delete'),
		get: op('services.get'),
		list: op('services.list'),
	},
	sites: {
		createOrUpdate: op('sites.createOrUpdate'),
		delete: op('sites.delete'),
		get: op('sites.get'),
		list: op('sites.list'),
	},
	slas: {
		createOrUpdate: op('slas.createOrUpdate'),
		delete: op('slas.delete'),
		get: op('slas.get'),
		list: op('slas.list'),
	},
	softwareLicenceRoles: {
		list: op('softwareLicenceRoles.list'),
	},
	softwareLicences: {
		createOrUpdate: op('softwareLicences.createOrUpdate'),
		delete: op('softwareLicences.delete'),
		get: op('softwareLicences.get'),
		list: op('softwareLicences.list'),
	},
	statuses: {
		createOrUpdate: op('statuses.createOrUpdate'),
		delete: op('statuses.delete'),
		get: op('statuses.get'),
		list: op('statuses.list'),
	},
	supplierContracts: {
		createOrUpdate: op('supplierContracts.createOrUpdate'),
		delete: op('supplierContracts.delete'),
		get: op('supplierContracts.get'),
		list: op('supplierContracts.list'),
	},
	suppliers: {
		createOrUpdate: op('suppliers.createOrUpdate'),
		delete: op('suppliers.delete'),
		get: op('suppliers.get'),
		list: op('suppliers.list'),
	},
	tags: {
		createOrUpdate: op('tags.createOrUpdate'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
	},
	taxes: {
		createOrUpdate: op('taxes.createOrUpdate'),
		delete: op('taxes.delete'),
		get: op('taxes.get'),
		list: op('taxes.list'),
	},
	teams: {
		createOrUpdate: op('teams.createOrUpdate'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
	},
	templates: {
		createOrUpdate: op('templates.createOrUpdate'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
	},
	ticketApprovals: {
		createOrUpdate: op('ticketApprovals.createOrUpdate'),
		get: op('ticketApprovals.get'),
		list: op('ticketApprovals.list'),
	},
	ticketAreas: {
		createOrUpdate: op('ticketAreas.createOrUpdate'),
		delete: op('ticketAreas.delete'),
		get: op('ticketAreas.get'),
		list: op('ticketAreas.list'),
	},
	ticketForecasts: {
		createOrUpdate: op('ticketForecasts.createOrUpdate'),
		get: op('ticketForecasts.get'),
	},
	ticketRules: {
		createOrUpdate: op('ticketRules.createOrUpdate'),
		delete: op('ticketRules.delete'),
		get: op('ticketRules.get'),
		list: op('ticketRules.list'),
	},
	ticketTypeFields: {
		list: op('ticketTypeFields.list'),
	},
	ticketTypeGroups: {
		createOrUpdate: op('ticketTypeGroups.createOrUpdate'),
		delete: op('ticketTypeGroups.delete'),
		get: op('ticketTypeGroups.get'),
		list: op('ticketTypeGroups.list'),
	},
	ticketTypes: {
		createOrUpdate: op('ticketTypes.createOrUpdate'),
		delete: op('ticketTypes.delete'),
		get: op('ticketTypes.get'),
		list: op('ticketTypes.list'),
	},
	tickets: {
		createOrUpdate: op('tickets.createOrUpdate'),
		delete: op('tickets.delete'),
		get: op('tickets.get'),
		list: op('tickets.list'),
	},
	timesheetEvents: {
		createOrUpdate: op('timesheetEvents.createOrUpdate'),
		delete: op('timesheetEvents.delete'),
		get: op('timesheetEvents.get'),
		list: op('timesheetEvents.list'),
	},
	timesheets: {
		createOrUpdate: op('timesheets.createOrUpdate'),
		get: op('timesheets.get'),
		list: op('timesheets.list'),
	},
	timeslots: {
		list: op('timeslots.list'),
	},
	toDos: {
		createOrUpdate: op('toDos.createOrUpdate'),
		list: op('toDos.list'),
	},
	topLevels: {
		createOrUpdate: op('topLevels.createOrUpdate'),
		delete: op('topLevels.delete'),
		get: op('topLevels.get'),
		list: op('topLevels.list'),
	},
	userChanges: {
		list: op('userChanges.list'),
	},
	userRoles: {
		createOrUpdate: op('userRoles.createOrUpdate'),
		delete: op('userRoles.delete'),
		get: op('userRoles.get'),
		list: op('userRoles.list'),
	},
	users: {
		createOrUpdate: op('users.createOrUpdate'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
	},
	viewColumns: {
		createOrUpdate: op('viewColumns.createOrUpdate'),
		delete: op('viewColumns.delete'),
		get: op('viewColumns.get'),
		list: op('viewColumns.list'),
	},
	viewFilters: {
		createOrUpdate: op('viewFilters.createOrUpdate'),
		delete: op('viewFilters.delete'),
		get: op('viewFilters.get'),
		list: op('viewFilters.list'),
	},
	viewListGroups: {
		createOrUpdate: op('viewListGroups.createOrUpdate'),
		delete: op('viewListGroups.delete'),
		get: op('viewListGroups.get'),
		list: op('viewListGroups.list'),
	},
	viewLists: {
		createOrUpdate: op('viewLists.createOrUpdate'),
		delete: op('viewLists.delete'),
		get: op('viewLists.get'),
		list: op('viewLists.list'),
	},
	webhookEvents: {
		createOrUpdate: op('webhookEvents.createOrUpdate'),
		get: op('webhookEvents.get'),
		list: op('webhookEvents.list'),
	},
	webhooks: {
		createOrUpdate: op('webhooks.createOrUpdate'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
	},
	workdays: {
		createOrUpdate: op('workdays.createOrUpdate'),
		delete: op('workdays.delete'),
		get: op('workdays.get'),
		list: op('workdays.list'),
	},
	workflowSteps: {
		list: op('workflowSteps.list'),
	},
	workflows: {
		createOrUpdate: op('workflows.createOrUpdate'),
		delete: op('workflows.delete'),
		get: op('workflows.get'),
		list: op('workflows.list'),
	},
	xtypeRoles: {
		list: op('xtypeRoles.list'),
	},
} as const;

export const halopsaEndpointSchemas = {
	'actions.createOrUpdate': halopsaSchemaEntry('actions.createOrUpdate'),
	'actions.delete': halopsaSchemaEntry('actions.delete'),
	'actions.get': halopsaSchemaEntry('actions.get'),
	'actions.list': halopsaSchemaEntry('actions.list'),
	'addresses.createOrUpdate': halopsaSchemaEntry('addresses.createOrUpdate'),
	'addresses.delete': halopsaSchemaEntry('addresses.delete'),
	'addresses.get': halopsaSchemaEntry('addresses.get'),
	'addresses.list': halopsaSchemaEntry('addresses.list'),
	'agentCheckIns.createOrUpdate': halopsaSchemaEntry(
		'agentCheckIns.createOrUpdate',
	),
	'agentCheckIns.get': halopsaSchemaEntry('agentCheckIns.get'),
	'agentCheckIns.list': halopsaSchemaEntry('agentCheckIns.list'),
	'agentNotifications.createOrUpdate': halopsaSchemaEntry(
		'agentNotifications.createOrUpdate',
	),
	'agentNotifications.delete': halopsaSchemaEntry('agentNotifications.delete'),
	'agentNotifications.get': halopsaSchemaEntry('agentNotifications.get'),
	'agentNotifications.list': halopsaSchemaEntry('agentNotifications.list'),
	'agents.createOrUpdate': halopsaSchemaEntry('agents.createOrUpdate'),
	'agents.delete': halopsaSchemaEntry('agents.delete'),
	'agents.get': halopsaSchemaEntry('agents.get'),
	'agents.list': halopsaSchemaEntry('agents.list'),
	'appointments.createOrUpdate': halopsaSchemaEntry(
		'appointments.createOrUpdate',
	),
	'appointments.delete': halopsaSchemaEntry('appointments.delete'),
	'appointments.get': halopsaSchemaEntry('appointments.get'),
	'appointments.list': halopsaSchemaEntry('appointments.list'),
	'approvalProcessRules.createOrUpdate': halopsaSchemaEntry(
		'approvalProcessRules.createOrUpdate',
	),
	'approvalProcessRules.delete': halopsaSchemaEntry(
		'approvalProcessRules.delete',
	),
	'approvalProcessRules.get': halopsaSchemaEntry('approvalProcessRules.get'),
	'approvalProcessRules.list': halopsaSchemaEntry('approvalProcessRules.list'),
	'approvalProcesses.createOrUpdate': halopsaSchemaEntry(
		'approvalProcesses.createOrUpdate',
	),
	'approvalProcesses.delete': halopsaSchemaEntry('approvalProcesses.delete'),
	'approvalProcesses.get': halopsaSchemaEntry('approvalProcesses.get'),
	'approvalProcesses.list': halopsaSchemaEntry('approvalProcesses.list'),
	'assetChanges.createOrUpdate': halopsaSchemaEntry(
		'assetChanges.createOrUpdate',
	),
	'assetChanges.list': halopsaSchemaEntry('assetChanges.list'),
	'assetGroups.createOrUpdate': halopsaSchemaEntry(
		'assetGroups.createOrUpdate',
	),
	'assetGroups.delete': halopsaSchemaEntry('assetGroups.delete'),
	'assetGroups.get': halopsaSchemaEntry('assetGroups.get'),
	'assetGroups.list': halopsaSchemaEntry('assetGroups.list'),
	'assetSoftware.list': halopsaSchemaEntry('assetSoftware.list'),
	'assetTypeInfo.list': halopsaSchemaEntry('assetTypeInfo.list'),
	'assetTypeMappings.get': halopsaSchemaEntry('assetTypeMappings.get'),
	'assetTypeMappings.list': halopsaSchemaEntry('assetTypeMappings.list'),
	'assetTypes.createOrUpdate': halopsaSchemaEntry('assetTypes.createOrUpdate'),
	'assetTypes.delete': halopsaSchemaEntry('assetTypes.delete'),
	'assetTypes.get': halopsaSchemaEntry('assetTypes.get'),
	'assetTypes.list': halopsaSchemaEntry('assetTypes.list'),
	'assets.createOrUpdate': halopsaSchemaEntry('assets.createOrUpdate'),
	'assets.delete': halopsaSchemaEntry('assets.delete'),
	'assets.get': halopsaSchemaEntry('assets.get'),
	'assets.list': halopsaSchemaEntry('assets.list'),
	'attachments.createOrUpdate': halopsaSchemaEntry(
		'attachments.createOrUpdate',
	),
	'attachments.delete': halopsaSchemaEntry('attachments.delete'),
	'attachments.get': halopsaSchemaEntry('attachments.get'),
	'attachments.getFileInfo': halopsaSchemaEntry('attachments.getFileInfo'),
	'attachments.list': halopsaSchemaEntry('attachments.list'),
	'audits.createOrUpdate': halopsaSchemaEntry('audits.createOrUpdate'),
	'audits.delete': halopsaSchemaEntry('audits.delete'),
	'audits.get': halopsaSchemaEntry('audits.get'),
	'audits.list': halopsaSchemaEntry('audits.list'),
	'billingTemplates.createOrUpdate': halopsaSchemaEntry(
		'billingTemplates.createOrUpdate',
	),
	'billingTemplates.delete': halopsaSchemaEntry('billingTemplates.delete'),
	'billingTemplates.get': halopsaSchemaEntry('billingTemplates.get'),
	'billingTemplates.list': halopsaSchemaEntry('billingTemplates.list'),
	'bookingTypes.list': halopsaSchemaEntry('bookingTypes.list'),
	'budgetTypes.createOrUpdate': halopsaSchemaEntry(
		'budgetTypes.createOrUpdate',
	),
	'budgetTypes.delete': halopsaSchemaEntry('budgetTypes.delete'),
	'budgetTypes.get': halopsaSchemaEntry('budgetTypes.get'),
	'budgetTypes.list': halopsaSchemaEntry('budgetTypes.list'),
	'bulkEmails.get': halopsaSchemaEntry('bulkEmails.get'),
	'bulkEmails.list': halopsaSchemaEntry('bulkEmails.list'),
	'callLogs.createOrUpdate': halopsaSchemaEntry('callLogs.createOrUpdate'),
	'callLogs.get': halopsaSchemaEntry('callLogs.get'),
	'callLogs.list': halopsaSchemaEntry('callLogs.list'),
	'callScripts.createOrUpdate': halopsaSchemaEntry(
		'callScripts.createOrUpdate',
	),
	'callScripts.delete': halopsaSchemaEntry('callScripts.delete'),
	'callScripts.get': halopsaSchemaEntry('callScripts.get'),
	'callScripts.list': halopsaSchemaEntry('callScripts.list'),
	'cannedTexts.createOrUpdate': halopsaSchemaEntry(
		'cannedTexts.createOrUpdate',
	),
	'cannedTexts.delete': halopsaSchemaEntry('cannedTexts.delete'),
	'cannedTexts.get': halopsaSchemaEntry('cannedTexts.get'),
	'cannedTexts.list': halopsaSchemaEntry('cannedTexts.list'),
	'categories.createOrUpdate': halopsaSchemaEntry('categories.createOrUpdate'),
	'categories.delete': halopsaSchemaEntry('categories.delete'),
	'categories.get': halopsaSchemaEntry('categories.get'),
	'categories.list': halopsaSchemaEntry('categories.list'),
	'changeAdvisoryBoards.createOrUpdate': halopsaSchemaEntry(
		'changeAdvisoryBoards.createOrUpdate',
	),
	'changeAdvisoryBoards.delete': halopsaSchemaEntry(
		'changeAdvisoryBoards.delete',
	),
	'changeAdvisoryBoards.get': halopsaSchemaEntry('changeAdvisoryBoards.get'),
	'changeAdvisoryBoards.list': halopsaSchemaEntry('changeAdvisoryBoards.list'),
	'chargeRates.get': halopsaSchemaEntry('chargeRates.get'),
	'chargeRates.list': halopsaSchemaEntry('chargeRates.list'),
	'chatMessages.createOrUpdate': halopsaSchemaEntry(
		'chatMessages.createOrUpdate',
	),
	'chatMessages.list': halopsaSchemaEntry('chatMessages.list'),
	'chatProfiles.createOrUpdate': halopsaSchemaEntry(
		'chatProfiles.createOrUpdate',
	),
	'chatProfiles.delete': halopsaSchemaEntry('chatProfiles.delete'),
	'chatProfiles.get': halopsaSchemaEntry('chatProfiles.get'),
	'chatProfiles.list': halopsaSchemaEntry('chatProfiles.list'),
	'chats.createOrUpdate': halopsaSchemaEntry('chats.createOrUpdate'),
	'chats.delete': halopsaSchemaEntry('chats.delete'),
	'chats.get': halopsaSchemaEntry('chats.get'),
	'chats.list': halopsaSchemaEntry('chats.list'),
	'clientPrepayments.createOrUpdate': halopsaSchemaEntry(
		'clientPrepayments.createOrUpdate',
	),
	'clientPrepayments.delete': halopsaSchemaEntry('clientPrepayments.delete'),
	'clientPrepayments.get': halopsaSchemaEntry('clientPrepayments.get'),
	'clientPrepayments.list': halopsaSchemaEntry('clientPrepayments.list'),
	'clientTicketTypes.get': halopsaSchemaEntry('clientTicketTypes.get'),
	'clientTicketTypes.list': halopsaSchemaEntry('clientTicketTypes.list'),
	'clients.createOrUpdate': halopsaSchemaEntry('clients.createOrUpdate'),
	'clients.delete': halopsaSchemaEntry('clients.delete'),
	'clients.get': halopsaSchemaEntry('clients.get'),
	'clients.list': halopsaSchemaEntry('clients.list'),
	'closureConfirmations.createOrUpdate': halopsaSchemaEntry(
		'closureConfirmations.createOrUpdate',
	),
	'closureConfirmations.delete': halopsaSchemaEntry(
		'closureConfirmations.delete',
	),
	'closureConfirmations.get': halopsaSchemaEntry('closureConfirmations.get'),
	'closureConfirmations.list': halopsaSchemaEntry('closureConfirmations.list'),
	'configCommits.createOrUpdate': halopsaSchemaEntry(
		'configCommits.createOrUpdate',
	),
	'configCommits.delete': halopsaSchemaEntry('configCommits.delete'),
	'configCommits.get': halopsaSchemaEntry('configCommits.get'),
	'configCommits.list': halopsaSchemaEntry('configCommits.list'),
	'consignments.createOrUpdate': halopsaSchemaEntry(
		'consignments.createOrUpdate',
	),
	'consignments.delete': halopsaSchemaEntry('consignments.delete'),
	'consignments.get': halopsaSchemaEntry('consignments.get'),
	'consignments.list': halopsaSchemaEntry('consignments.list'),
	'contractSchedulePlans.createOrUpdate': halopsaSchemaEntry(
		'contractSchedulePlans.createOrUpdate',
	),
	'contractSchedulePlans.delete': halopsaSchemaEntry(
		'contractSchedulePlans.delete',
	),
	'contractSchedulePlans.get': halopsaSchemaEntry('contractSchedulePlans.get'),
	'contractSchedulePlans.list': halopsaSchemaEntry(
		'contractSchedulePlans.list',
	),
	'contractSchedules.createOrUpdate': halopsaSchemaEntry(
		'contractSchedules.createOrUpdate',
	),
	'contractSchedules.delete': halopsaSchemaEntry('contractSchedules.delete'),
	'contractSchedules.get': halopsaSchemaEntry('contractSchedules.get'),
	'contractSchedules.list': halopsaSchemaEntry('contractSchedules.list'),
	'contracts.createOrUpdate': halopsaSchemaEntry('contracts.createOrUpdate'),
	'contracts.delete': halopsaSchemaEntry('contracts.delete'),
	'contracts.get': halopsaSchemaEntry('contracts.get'),
	'contracts.list': halopsaSchemaEntry('contracts.list'),
	'costCentres.createOrUpdate': halopsaSchemaEntry(
		'costCentres.createOrUpdate',
	),
	'costCentres.delete': halopsaSchemaEntry('costCentres.delete'),
	'costCentres.get': halopsaSchemaEntry('costCentres.get'),
	'costCentres.list': halopsaSchemaEntry('costCentres.list'),
	'crmNoteReplies.createOrUpdate': halopsaSchemaEntry(
		'crmNoteReplies.createOrUpdate',
	),
	'crmNoteReplies.delete': halopsaSchemaEntry('crmNoteReplies.delete'),
	'crmNoteReplies.get': halopsaSchemaEntry('crmNoteReplies.get'),
	'crmNoteReplies.list': halopsaSchemaEntry('crmNoteReplies.list'),
	'crmNotes.createOrUpdate': halopsaSchemaEntry('crmNotes.createOrUpdate'),
	'crmNotes.delete': halopsaSchemaEntry('crmNotes.delete'),
	'crmNotes.get': halopsaSchemaEntry('crmNotes.get'),
	'crmNotes.list': halopsaSchemaEntry('crmNotes.list'),
	'currencies.createOrUpdate': halopsaSchemaEntry('currencies.createOrUpdate'),
	'currencies.delete': halopsaSchemaEntry('currencies.delete'),
	'currencies.get': halopsaSchemaEntry('currencies.get'),
	'currencies.list': halopsaSchemaEntry('currencies.list'),
	'customButtonActions.createOrUpdate': halopsaSchemaEntry(
		'customButtonActions.createOrUpdate',
	),
	'customButtonActions.delete': halopsaSchemaEntry(
		'customButtonActions.delete',
	),
	'customButtonActions.get': halopsaSchemaEntry('customButtonActions.get'),
	'customButtonActions.list': halopsaSchemaEntry('customButtonActions.list'),
	'customButtons.createOrUpdate': halopsaSchemaEntry(
		'customButtons.createOrUpdate',
	),
	'customButtons.delete': halopsaSchemaEntry('customButtons.delete'),
	'customButtons.get': halopsaSchemaEntry('customButtons.get'),
	'customButtons.list': halopsaSchemaEntry('customButtons.list'),
	'customTables.createOrUpdate': halopsaSchemaEntry(
		'customTables.createOrUpdate',
	),
	'customTables.delete': halopsaSchemaEntry('customTables.delete'),
	'customTables.get': halopsaSchemaEntry('customTables.get'),
	'customTables.list': halopsaSchemaEntry('customTables.list'),
	'dashboardLinks.createOrUpdate': halopsaSchemaEntry(
		'dashboardLinks.createOrUpdate',
	),
	'dashboardLinks.delete': halopsaSchemaEntry('dashboardLinks.delete'),
	'dashboardLinks.get': halopsaSchemaEntry('dashboardLinks.get'),
	'dashboardLinks.list': halopsaSchemaEntry('dashboardLinks.list'),
	'distributorInvoices.createOrUpdate': halopsaSchemaEntry(
		'distributorInvoices.createOrUpdate',
	),
	'distributorInvoices.get': halopsaSchemaEntry('distributorInvoices.get'),
	'distributorInvoices.list': halopsaSchemaEntry('distributorInvoices.list'),
	'emailAddressBook.list': halopsaSchemaEntry('emailAddressBook.list'),
	'emailRules.createOrUpdate': halopsaSchemaEntry('emailRules.createOrUpdate'),
	'emailRules.delete': halopsaSchemaEntry('emailRules.delete'),
	'emailRules.get': halopsaSchemaEntry('emailRules.get'),
	'emailRules.list': halopsaSchemaEntry('emailRules.list'),
	'emailStore.createOrUpdate': halopsaSchemaEntry('emailStore.createOrUpdate'),
	'emailStore.delete': halopsaSchemaEntry('emailStore.delete'),
	'emailStore.get': halopsaSchemaEntry('emailStore.get'),
	'emailStore.list': halopsaSchemaEntry('emailStore.list'),
	'emailTemplates.createOrUpdate': halopsaSchemaEntry(
		'emailTemplates.createOrUpdate',
	),
	'emailTemplates.delete': halopsaSchemaEntry('emailTemplates.delete'),
	'emailTemplates.get': halopsaSchemaEntry('emailTemplates.get'),
	'emailTemplates.list': halopsaSchemaEntry('emailTemplates.list'),
	'externalLinks.createOrUpdate': halopsaSchemaEntry(
		'externalLinks.createOrUpdate',
	),
	'externalLinks.delete': halopsaSchemaEntry('externalLinks.delete'),
	'externalLinks.get': halopsaSchemaEntry('externalLinks.get'),
	'externalLinks.list': halopsaSchemaEntry('externalLinks.list'),
	'faqLists.createOrUpdate': halopsaSchemaEntry('faqLists.createOrUpdate'),
	'faqLists.delete': halopsaSchemaEntry('faqLists.delete'),
	'faqLists.get': halopsaSchemaEntry('faqLists.get'),
	'faqLists.list': halopsaSchemaEntry('faqLists.list'),
	'feedback.createOrUpdate': halopsaSchemaEntry('feedback.createOrUpdate'),
	'feedback.delete': halopsaSchemaEntry('feedback.delete'),
	'feedback.get': halopsaSchemaEntry('feedback.get'),
	'feedback.list': halopsaSchemaEntry('feedback.list'),
	'fieldGroups.createOrUpdate': halopsaSchemaEntry(
		'fieldGroups.createOrUpdate',
	),
	'fieldGroups.delete': halopsaSchemaEntry('fieldGroups.delete'),
	'fieldGroups.get': halopsaSchemaEntry('fieldGroups.get'),
	'fieldGroups.list': halopsaSchemaEntry('fieldGroups.list'),
	'fieldInfo.createOrUpdate': halopsaSchemaEntry('fieldInfo.createOrUpdate'),
	'fieldInfo.delete': halopsaSchemaEntry('fieldInfo.delete'),
	'fieldInfo.get': halopsaSchemaEntry('fieldInfo.get'),
	'fieldInfo.list': halopsaSchemaEntry('fieldInfo.list'),
	'fields.createOrUpdate': halopsaSchemaEntry('fields.createOrUpdate'),
	'fields.delete': halopsaSchemaEntry('fields.delete'),
	'fields.get': halopsaSchemaEntry('fields.get'),
	'fields.list': halopsaSchemaEntry('fields.list'),
	'formattedEmails.createOrUpdate': halopsaSchemaEntry(
		'formattedEmails.createOrUpdate',
	),
	'formattedEmails.delete': halopsaSchemaEntry('formattedEmails.delete'),
	'formattedEmails.get': halopsaSchemaEntry('formattedEmails.get'),
	'formattedEmails.list': halopsaSchemaEntry('formattedEmails.list'),
	'holidays.createOrUpdate': halopsaSchemaEntry('holidays.createOrUpdate'),
	'holidays.delete': halopsaSchemaEntry('holidays.delete'),
	'holidays.get': halopsaSchemaEntry('holidays.get'),
	'holidays.list': halopsaSchemaEntry('holidays.list'),
	'incomingEmails.createOrUpdate': halopsaSchemaEntry(
		'incomingEmails.createOrUpdate',
	),
	'incomingEmails.delete': halopsaSchemaEntry('incomingEmails.delete'),
	'incomingEmails.get': halopsaSchemaEntry('incomingEmails.get'),
	'incomingEmails.list': halopsaSchemaEntry('incomingEmails.list'),
	'invoiceChanges.createOrUpdate': halopsaSchemaEntry(
		'invoiceChanges.createOrUpdate',
	),
	'invoiceChanges.list': halopsaSchemaEntry('invoiceChanges.list'),
	'invoicePayments.createOrUpdate': halopsaSchemaEntry(
		'invoicePayments.createOrUpdate',
	),
	'invoicePayments.delete': halopsaSchemaEntry('invoicePayments.delete'),
	'invoicePayments.get': halopsaSchemaEntry('invoicePayments.get'),
	'invoicePayments.list': halopsaSchemaEntry('invoicePayments.list'),
	'invoices.createOrUpdate': halopsaSchemaEntry('invoices.createOrUpdate'),
	'invoices.delete': halopsaSchemaEntry('invoices.delete'),
	'invoices.get': halopsaSchemaEntry('invoices.get'),
	'invoices.list': halopsaSchemaEntry('invoices.list'),
	'invoices.listLines': halopsaSchemaEntry('invoices.listLines'),
	'invoices.updateLines': halopsaSchemaEntry('invoices.updateLines'),
	'itemGroups.createOrUpdate': halopsaSchemaEntry('itemGroups.createOrUpdate'),
	'itemGroups.delete': halopsaSchemaEntry('itemGroups.delete'),
	'itemGroups.get': halopsaSchemaEntry('itemGroups.get'),
	'itemGroups.list': halopsaSchemaEntry('itemGroups.list'),
	'itemStock.createOrUpdate': halopsaSchemaEntry('itemStock.createOrUpdate'),
	'itemStock.delete': halopsaSchemaEntry('itemStock.delete'),
	'itemStock.get': halopsaSchemaEntry('itemStock.get'),
	'itemStock.list': halopsaSchemaEntry('itemStock.list'),
	'itemStockHistory.get': halopsaSchemaEntry('itemStockHistory.get'),
	'itemStockHistory.list': halopsaSchemaEntry('itemStockHistory.list'),
	'itemSuppliers.createOrUpdate': halopsaSchemaEntry(
		'itemSuppliers.createOrUpdate',
	),
	'itemSuppliers.delete': halopsaSchemaEntry('itemSuppliers.delete'),
	'itemSuppliers.get': halopsaSchemaEntry('itemSuppliers.get'),
	'itemSuppliers.list': halopsaSchemaEntry('itemSuppliers.list'),
	'items.createOrUpdate': halopsaSchemaEntry('items.createOrUpdate'),
	'items.delete': halopsaSchemaEntry('items.delete'),
	'items.get': halopsaSchemaEntry('items.get'),
	'items.list': halopsaSchemaEntry('items.list'),
	'kbArticles.createOrUpdate': halopsaSchemaEntry('kbArticles.createOrUpdate'),
	'kbArticles.delete': halopsaSchemaEntry('kbArticles.delete'),
	'kbArticles.get': halopsaSchemaEntry('kbArticles.get'),
	'kbArticles.list': halopsaSchemaEntry('kbArticles.list'),
	'licenceChanges.list': halopsaSchemaEntry('licenceChanges.list'),
	'lookups.createOrUpdate': halopsaSchemaEntry('lookups.createOrUpdate'),
	'lookups.delete': halopsaSchemaEntry('lookups.delete'),
	'lookups.get': halopsaSchemaEntry('lookups.get'),
	'lookups.list': halopsaSchemaEntry('lookups.list'),
	'meterReadings.createOrUpdate': halopsaSchemaEntry(
		'meterReadings.createOrUpdate',
	),
	'meterReadings.get': halopsaSchemaEntry('meterReadings.get'),
	'meterReadings.list': halopsaSchemaEntry('meterReadings.list'),
	'notificationMessages.createOrUpdate': halopsaSchemaEntry(
		'notificationMessages.createOrUpdate',
	),
	'notificationMessages.delete': halopsaSchemaEntry(
		'notificationMessages.delete',
	),
	'notificationMessages.get': halopsaSchemaEntry('notificationMessages.get'),
	'notificationMessages.list': halopsaSchemaEntry('notificationMessages.list'),
	'notifications.createOrUpdate': halopsaSchemaEntry(
		'notifications.createOrUpdate',
	),
	'notifications.delete': halopsaSchemaEntry('notifications.delete'),
	'notifications.get': halopsaSchemaEntry('notifications.get'),
	'notifications.list': halopsaSchemaEntry('notifications.list'),
	'opportunities.createOrUpdate': halopsaSchemaEntry(
		'opportunities.createOrUpdate',
	),
	'opportunities.delete': halopsaSchemaEntry('opportunities.delete'),
	'opportunities.get': halopsaSchemaEntry('opportunities.get'),
	'opportunities.list': halopsaSchemaEntry('opportunities.list'),
	'organisations.createOrUpdate': halopsaSchemaEntry(
		'organisations.createOrUpdate',
	),
	'organisations.delete': halopsaSchemaEntry('organisations.delete'),
	'organisations.get': halopsaSchemaEntry('organisations.get'),
	'organisations.list': halopsaSchemaEntry('organisations.list'),
	'outcomes.createOrUpdate': halopsaSchemaEntry('outcomes.createOrUpdate'),
	'outcomes.delete': halopsaSchemaEntry('outcomes.delete'),
	'outcomes.get': halopsaSchemaEntry('outcomes.get'),
	'outcomes.list': halopsaSchemaEntry('outcomes.list'),
	'outgoingAttempts.get': halopsaSchemaEntry('outgoingAttempts.get'),
	'outgoingAttempts.list': halopsaSchemaEntry('outgoingAttempts.list'),
	'outgoingEmails.createOrUpdate': halopsaSchemaEntry(
		'outgoingEmails.createOrUpdate',
	),
	'outgoingEmails.delete': halopsaSchemaEntry('outgoingEmails.delete'),
	'outgoingEmails.list': halopsaSchemaEntry('outgoingEmails.list'),
	'outgoingQueue.createOrUpdate': halopsaSchemaEntry(
		'outgoingQueue.createOrUpdate',
	),
	'outgoingQueue.delete': halopsaSchemaEntry('outgoingQueue.delete'),
	'outgoingQueue.get': halopsaSchemaEntry('outgoingQueue.get'),
	'outgoingQueue.list': halopsaSchemaEntry('outgoingQueue.list'),
	'pdfTemplates.createOrUpdate': halopsaSchemaEntry(
		'pdfTemplates.createOrUpdate',
	),
	'pdfTemplates.delete': halopsaSchemaEntry('pdfTemplates.delete'),
	'pdfTemplates.get': halopsaSchemaEntry('pdfTemplates.get'),
	'pdfTemplates.list': halopsaSchemaEntry('pdfTemplates.list'),
	'popupNotes.list': halopsaSchemaEntry('popupNotes.list'),
	'priorities.createOrUpdate': halopsaSchemaEntry('priorities.createOrUpdate'),
	'priorities.delete': halopsaSchemaEntry('priorities.delete'),
	'priorities.get': halopsaSchemaEntry('priorities.get'),
	'priorities.list': halopsaSchemaEntry('priorities.list'),
	'productBranches.list': halopsaSchemaEntry('productBranches.list'),
	'productComponents.createOrUpdate': halopsaSchemaEntry(
		'productComponents.createOrUpdate',
	),
	'productComponents.delete': halopsaSchemaEntry('productComponents.delete'),
	'productComponents.get': halopsaSchemaEntry('productComponents.get'),
	'productComponents.list': halopsaSchemaEntry('productComponents.list'),
	'products.createOrUpdate': halopsaSchemaEntry('products.createOrUpdate'),
	'products.delete': halopsaSchemaEntry('products.delete'),
	'products.get': halopsaSchemaEntry('products.get'),
	'products.list': halopsaSchemaEntry('products.list'),
	'projects.createOrUpdate': halopsaSchemaEntry('projects.createOrUpdate'),
	'projects.delete': halopsaSchemaEntry('projects.delete'),
	'projects.get': halopsaSchemaEntry('projects.get'),
	'projects.list': halopsaSchemaEntry('projects.list'),
	'purchaseOrders.createOrUpdate': halopsaSchemaEntry(
		'purchaseOrders.createOrUpdate',
	),
	'purchaseOrders.delete': halopsaSchemaEntry('purchaseOrders.delete'),
	'purchaseOrders.get': halopsaSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.list': halopsaSchemaEntry('purchaseOrders.list'),
	'qualifications.createOrUpdate': halopsaSchemaEntry(
		'qualifications.createOrUpdate',
	),
	'qualifications.delete': halopsaSchemaEntry('qualifications.delete'),
	'qualifications.get': halopsaSchemaEntry('qualifications.get'),
	'qualifications.list': halopsaSchemaEntry('qualifications.list'),
	'quotations.createOrUpdate': halopsaSchemaEntry('quotations.createOrUpdate'),
	'quotations.delete': halopsaSchemaEntry('quotations.delete'),
	'quotations.get': halopsaSchemaEntry('quotations.get'),
	'quotations.list': halopsaSchemaEntry('quotations.list'),
	'recurringInvoices.createOrUpdate': halopsaSchemaEntry(
		'recurringInvoices.createOrUpdate',
	),
	'recurringInvoices.delete': halopsaSchemaEntry('recurringInvoices.delete'),
	'recurringInvoices.get': halopsaSchemaEntry('recurringInvoices.get'),
	'recurringInvoices.list': halopsaSchemaEntry('recurringInvoices.list'),
	'recurringInvoices.updateLines': halopsaSchemaEntry(
		'recurringInvoices.updateLines',
	),
	'recurringItems.list': halopsaSchemaEntry('recurringItems.list'),
	'releaseNoteGroups.createOrUpdate': halopsaSchemaEntry(
		'releaseNoteGroups.createOrUpdate',
	),
	'releaseNoteGroups.delete': halopsaSchemaEntry('releaseNoteGroups.delete'),
	'releaseNoteGroups.get': halopsaSchemaEntry('releaseNoteGroups.get'),
	'releaseNoteGroups.list': halopsaSchemaEntry('releaseNoteGroups.list'),
	'releaseTypes.createOrUpdate': halopsaSchemaEntry(
		'releaseTypes.createOrUpdate',
	),
	'releaseTypes.delete': halopsaSchemaEntry('releaseTypes.delete'),
	'releaseTypes.get': halopsaSchemaEntry('releaseTypes.get'),
	'releaseTypes.list': halopsaSchemaEntry('releaseTypes.list'),
	'releases.createOrUpdate': halopsaSchemaEntry('releases.createOrUpdate'),
	'releases.delete': halopsaSchemaEntry('releases.delete'),
	'releases.get': halopsaSchemaEntry('releases.get'),
	'releases.list': halopsaSchemaEntry('releases.list'),
	'remoteSessionTeams.list': halopsaSchemaEntry('remoteSessionTeams.list'),
	'remoteSessions.createOrUpdate': halopsaSchemaEntry(
		'remoteSessions.createOrUpdate',
	),
	'remoteSessions.delete': halopsaSchemaEntry('remoteSessions.delete'),
	'remoteSessions.get': halopsaSchemaEntry('remoteSessions.get'),
	'remoteSessions.list': halopsaSchemaEntry('remoteSessions.list'),
	'reports.createOrUpdate': halopsaSchemaEntry('reports.createOrUpdate'),
	'reports.delete': halopsaSchemaEntry('reports.delete'),
	'reports.get': halopsaSchemaEntry('reports.get'),
	'reports.list': halopsaSchemaEntry('reports.list'),
	'roles.createOrUpdate': halopsaSchemaEntry('roles.createOrUpdate'),
	'roles.delete': halopsaSchemaEntry('roles.delete'),
	'roles.get': halopsaSchemaEntry('roles.get'),
	'roles.list': halopsaSchemaEntry('roles.list'),
	'salesMailboxes.createOrUpdate': halopsaSchemaEntry(
		'salesMailboxes.createOrUpdate',
	),
	'salesMailboxes.delete': halopsaSchemaEntry('salesMailboxes.delete'),
	'salesMailboxes.get': halopsaSchemaEntry('salesMailboxes.get'),
	'salesMailboxes.list': halopsaSchemaEntry('salesMailboxes.list'),
	'salesOrders.createOrUpdate': halopsaSchemaEntry(
		'salesOrders.createOrUpdate',
	),
	'salesOrders.delete': halopsaSchemaEntry('salesOrders.delete'),
	'salesOrders.get': halopsaSchemaEntry('salesOrders.get'),
	'salesOrders.list': halopsaSchemaEntry('salesOrders.list'),
	'schedules.createOrUpdate': halopsaSchemaEntry('schedules.createOrUpdate'),
	'schedules.get': halopsaSchemaEntry('schedules.get'),
	'schedules.list': halopsaSchemaEntry('schedules.list'),
	'serviceCategories.createOrUpdate': halopsaSchemaEntry(
		'serviceCategories.createOrUpdate',
	),
	'serviceCategories.delete': halopsaSchemaEntry('serviceCategories.delete'),
	'serviceCategories.get': halopsaSchemaEntry('serviceCategories.get'),
	'serviceCategories.list': halopsaSchemaEntry('serviceCategories.list'),
	'serviceRequestDetails.get': halopsaSchemaEntry('serviceRequestDetails.get'),
	'serviceRequestDetails.list': halopsaSchemaEntry(
		'serviceRequestDetails.list',
	),
	'serviceRestrictions.list': halopsaSchemaEntry('serviceRestrictions.list'),
	'serviceStatuses.createOrUpdate': halopsaSchemaEntry(
		'serviceStatuses.createOrUpdate',
	),
	'serviceStatuses.delete': halopsaSchemaEntry('serviceStatuses.delete'),
	'serviceStatuses.get': halopsaSchemaEntry('serviceStatuses.get'),
	'serviceStatuses.list': halopsaSchemaEntry('serviceStatuses.list'),
	'services.createOrUpdate': halopsaSchemaEntry('services.createOrUpdate'),
	'services.delete': halopsaSchemaEntry('services.delete'),
	'services.get': halopsaSchemaEntry('services.get'),
	'services.list': halopsaSchemaEntry('services.list'),
	'sites.createOrUpdate': halopsaSchemaEntry('sites.createOrUpdate'),
	'sites.delete': halopsaSchemaEntry('sites.delete'),
	'sites.get': halopsaSchemaEntry('sites.get'),
	'sites.list': halopsaSchemaEntry('sites.list'),
	'slas.createOrUpdate': halopsaSchemaEntry('slas.createOrUpdate'),
	'slas.delete': halopsaSchemaEntry('slas.delete'),
	'slas.get': halopsaSchemaEntry('slas.get'),
	'slas.list': halopsaSchemaEntry('slas.list'),
	'softwareLicenceRoles.list': halopsaSchemaEntry('softwareLicenceRoles.list'),
	'softwareLicences.createOrUpdate': halopsaSchemaEntry(
		'softwareLicences.createOrUpdate',
	),
	'softwareLicences.delete': halopsaSchemaEntry('softwareLicences.delete'),
	'softwareLicences.get': halopsaSchemaEntry('softwareLicences.get'),
	'softwareLicences.list': halopsaSchemaEntry('softwareLicences.list'),
	'statuses.createOrUpdate': halopsaSchemaEntry('statuses.createOrUpdate'),
	'statuses.delete': halopsaSchemaEntry('statuses.delete'),
	'statuses.get': halopsaSchemaEntry('statuses.get'),
	'statuses.list': halopsaSchemaEntry('statuses.list'),
	'supplierContracts.createOrUpdate': halopsaSchemaEntry(
		'supplierContracts.createOrUpdate',
	),
	'supplierContracts.delete': halopsaSchemaEntry('supplierContracts.delete'),
	'supplierContracts.get': halopsaSchemaEntry('supplierContracts.get'),
	'supplierContracts.list': halopsaSchemaEntry('supplierContracts.list'),
	'suppliers.createOrUpdate': halopsaSchemaEntry('suppliers.createOrUpdate'),
	'suppliers.delete': halopsaSchemaEntry('suppliers.delete'),
	'suppliers.get': halopsaSchemaEntry('suppliers.get'),
	'suppliers.list': halopsaSchemaEntry('suppliers.list'),
	'tags.createOrUpdate': halopsaSchemaEntry('tags.createOrUpdate'),
	'tags.delete': halopsaSchemaEntry('tags.delete'),
	'tags.get': halopsaSchemaEntry('tags.get'),
	'tags.list': halopsaSchemaEntry('tags.list'),
	'taxes.createOrUpdate': halopsaSchemaEntry('taxes.createOrUpdate'),
	'taxes.delete': halopsaSchemaEntry('taxes.delete'),
	'taxes.get': halopsaSchemaEntry('taxes.get'),
	'taxes.list': halopsaSchemaEntry('taxes.list'),
	'teams.createOrUpdate': halopsaSchemaEntry('teams.createOrUpdate'),
	'teams.delete': halopsaSchemaEntry('teams.delete'),
	'teams.get': halopsaSchemaEntry('teams.get'),
	'teams.list': halopsaSchemaEntry('teams.list'),
	'templates.createOrUpdate': halopsaSchemaEntry('templates.createOrUpdate'),
	'templates.delete': halopsaSchemaEntry('templates.delete'),
	'templates.get': halopsaSchemaEntry('templates.get'),
	'templates.list': halopsaSchemaEntry('templates.list'),
	'ticketApprovals.createOrUpdate': halopsaSchemaEntry(
		'ticketApprovals.createOrUpdate',
	),
	'ticketApprovals.get': halopsaSchemaEntry('ticketApprovals.get'),
	'ticketApprovals.list': halopsaSchemaEntry('ticketApprovals.list'),
	'ticketAreas.createOrUpdate': halopsaSchemaEntry(
		'ticketAreas.createOrUpdate',
	),
	'ticketAreas.delete': halopsaSchemaEntry('ticketAreas.delete'),
	'ticketAreas.get': halopsaSchemaEntry('ticketAreas.get'),
	'ticketAreas.list': halopsaSchemaEntry('ticketAreas.list'),
	'ticketForecasts.createOrUpdate': halopsaSchemaEntry(
		'ticketForecasts.createOrUpdate',
	),
	'ticketForecasts.get': halopsaSchemaEntry('ticketForecasts.get'),
	'ticketRules.createOrUpdate': halopsaSchemaEntry(
		'ticketRules.createOrUpdate',
	),
	'ticketRules.delete': halopsaSchemaEntry('ticketRules.delete'),
	'ticketRules.get': halopsaSchemaEntry('ticketRules.get'),
	'ticketRules.list': halopsaSchemaEntry('ticketRules.list'),
	'ticketTypeFields.list': halopsaSchemaEntry('ticketTypeFields.list'),
	'ticketTypeGroups.createOrUpdate': halopsaSchemaEntry(
		'ticketTypeGroups.createOrUpdate',
	),
	'ticketTypeGroups.delete': halopsaSchemaEntry('ticketTypeGroups.delete'),
	'ticketTypeGroups.get': halopsaSchemaEntry('ticketTypeGroups.get'),
	'ticketTypeGroups.list': halopsaSchemaEntry('ticketTypeGroups.list'),
	'ticketTypes.createOrUpdate': halopsaSchemaEntry(
		'ticketTypes.createOrUpdate',
	),
	'ticketTypes.delete': halopsaSchemaEntry('ticketTypes.delete'),
	'ticketTypes.get': halopsaSchemaEntry('ticketTypes.get'),
	'ticketTypes.list': halopsaSchemaEntry('ticketTypes.list'),
	'tickets.createOrUpdate': halopsaSchemaEntry('tickets.createOrUpdate'),
	'tickets.delete': halopsaSchemaEntry('tickets.delete'),
	'tickets.get': halopsaSchemaEntry('tickets.get'),
	'tickets.list': halopsaSchemaEntry('tickets.list'),
	'timesheetEvents.createOrUpdate': halopsaSchemaEntry(
		'timesheetEvents.createOrUpdate',
	),
	'timesheetEvents.delete': halopsaSchemaEntry('timesheetEvents.delete'),
	'timesheetEvents.get': halopsaSchemaEntry('timesheetEvents.get'),
	'timesheetEvents.list': halopsaSchemaEntry('timesheetEvents.list'),
	'timesheets.createOrUpdate': halopsaSchemaEntry('timesheets.createOrUpdate'),
	'timesheets.get': halopsaSchemaEntry('timesheets.get'),
	'timesheets.list': halopsaSchemaEntry('timesheets.list'),
	'timeslots.list': halopsaSchemaEntry('timeslots.list'),
	'toDos.createOrUpdate': halopsaSchemaEntry('toDos.createOrUpdate'),
	'toDos.list': halopsaSchemaEntry('toDos.list'),
	'topLevels.createOrUpdate': halopsaSchemaEntry('topLevels.createOrUpdate'),
	'topLevels.delete': halopsaSchemaEntry('topLevels.delete'),
	'topLevels.get': halopsaSchemaEntry('topLevels.get'),
	'topLevels.list': halopsaSchemaEntry('topLevels.list'),
	'userChanges.list': halopsaSchemaEntry('userChanges.list'),
	'userRoles.createOrUpdate': halopsaSchemaEntry('userRoles.createOrUpdate'),
	'userRoles.delete': halopsaSchemaEntry('userRoles.delete'),
	'userRoles.get': halopsaSchemaEntry('userRoles.get'),
	'userRoles.list': halopsaSchemaEntry('userRoles.list'),
	'users.createOrUpdate': halopsaSchemaEntry('users.createOrUpdate'),
	'users.delete': halopsaSchemaEntry('users.delete'),
	'users.get': halopsaSchemaEntry('users.get'),
	'users.list': halopsaSchemaEntry('users.list'),
	'viewColumns.createOrUpdate': halopsaSchemaEntry(
		'viewColumns.createOrUpdate',
	),
	'viewColumns.delete': halopsaSchemaEntry('viewColumns.delete'),
	'viewColumns.get': halopsaSchemaEntry('viewColumns.get'),
	'viewColumns.list': halopsaSchemaEntry('viewColumns.list'),
	'viewFilters.createOrUpdate': halopsaSchemaEntry(
		'viewFilters.createOrUpdate',
	),
	'viewFilters.delete': halopsaSchemaEntry('viewFilters.delete'),
	'viewFilters.get': halopsaSchemaEntry('viewFilters.get'),
	'viewFilters.list': halopsaSchemaEntry('viewFilters.list'),
	'viewListGroups.createOrUpdate': halopsaSchemaEntry(
		'viewListGroups.createOrUpdate',
	),
	'viewListGroups.delete': halopsaSchemaEntry('viewListGroups.delete'),
	'viewListGroups.get': halopsaSchemaEntry('viewListGroups.get'),
	'viewListGroups.list': halopsaSchemaEntry('viewListGroups.list'),
	'viewLists.createOrUpdate': halopsaSchemaEntry('viewLists.createOrUpdate'),
	'viewLists.delete': halopsaSchemaEntry('viewLists.delete'),
	'viewLists.get': halopsaSchemaEntry('viewLists.get'),
	'viewLists.list': halopsaSchemaEntry('viewLists.list'),
	'webhookEvents.createOrUpdate': halopsaSchemaEntry(
		'webhookEvents.createOrUpdate',
	),
	'webhookEvents.get': halopsaSchemaEntry('webhookEvents.get'),
	'webhookEvents.list': halopsaSchemaEntry('webhookEvents.list'),
	'webhooks.createOrUpdate': halopsaSchemaEntry('webhooks.createOrUpdate'),
	'webhooks.delete': halopsaSchemaEntry('webhooks.delete'),
	'webhooks.get': halopsaSchemaEntry('webhooks.get'),
	'webhooks.list': halopsaSchemaEntry('webhooks.list'),
	'workdays.createOrUpdate': halopsaSchemaEntry('workdays.createOrUpdate'),
	'workdays.delete': halopsaSchemaEntry('workdays.delete'),
	'workdays.get': halopsaSchemaEntry('workdays.get'),
	'workdays.list': halopsaSchemaEntry('workdays.list'),
	'workflowSteps.list': halopsaSchemaEntry('workflowSteps.list'),
	'workflows.createOrUpdate': halopsaSchemaEntry('workflows.createOrUpdate'),
	'workflows.delete': halopsaSchemaEntry('workflows.delete'),
	'workflows.get': halopsaSchemaEntry('workflows.get'),
	'workflows.list': halopsaSchemaEntry('workflows.list'),
	'xtypeRoles.list': halopsaSchemaEntry('xtypeRoles.list'),
} satisfies RequiredPluginEndpointSchemas<typeof halopsaEndpointsNested>;

export const halopsaEndpointMeta = {
	'actions.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Action or update an existing one. To create an Action, send a POST request without an id in the request body. To update an existing Action, include its id. The request body is always an array, even for a single Action. Note: ticket_id is always required, and outcome is also required when creating. When updating, id is also required, because an Action’s id is only unique within its Ticket. Any fields omitted from an update retain their current values. Returns the created or updated Action as a single object. Halo returns 201 Created for both create and update. An update response matches the format of GET /api/Actions/{id}, except that it omits customfields and returns unique_id as 0. - actionchargehours and actionchargeamount are calculated from timetaken and the charge rate. - When outcome_id is sent, a create response also includes the configured Action in outcome_details. Pass the array as `records`. An action can email (sendemail, emailto, emailcc) or text (sendsms, smsto) the user, or send a survey.',
	},
	'actions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Action in Halo. Use this endpoint to delete one specific Action from Halo by appending that Action’s ID to the request URL. Action IDs are unique only within a Ticket, so the request must also include the Ticket’s ID in ticket_id. Note: Deleting an Action permanently deletes its attachments, time entries and charged time. This cannot be undone. If successful, returns 200 OK and the Action as it was before deletion, in the same format as GET /api/Actions/{id}. The response contains no field confirming the deletion. A subsequent GET request for the Action returns 404 Not Found. Note: Deletion fails with 400 Bad Request if the Action does not exist (not 404).',
	},
	'actions.get': {
		riskLevel: 'read',
		description:
			'Retrieves one Action using the Action ID. Use this endpoint to retrieve one specific Action in Halo by appending that Action’s ID to the request URL. Note: The Action id is unique only per Ticket, so ticket_id is required. To identify an Action across Halo, use unique_id.',
	},
	'actions.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Actions in Halo. Use this endpoint to retrieve a list of Actions in Halo for one Ticket, including User, Agent and system Actions. A ticket_id is required. Note: &#x42;y default, the response returns the 50 most recent Actions on the Ticket, sorted by datetime, newest first. record_count shows the total number of Actions on the Ticket, not the number returned. To retrieve all Actions, use count, or paginate with pageinate, page_size and page_no together. A Ticket with no Actions, or one that does not exist, returns 200 OK with an empty actions array and a record_count of 0.',
	},
	'addresses.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update address records (Address). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include type, description, note, line1, line2, line3, line4, lineextra, postcode, primary.",
	},
	'addresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one address record (Address) by id.',
	},
	'addresses.get': {
		riskLevel: 'read',
		description:
			'Get one address record (Address) by id. Fields include type, description, note, line1, line2, line3, line4, lineextra, postcode, primary.',
	},
	'addresses.list': {
		riskLevel: 'read',
		description:
			'List address records (Address). Fields include type, description, note, line1, line2, line3, line4, lineextra, postcode, primary. count caps the records returned.',
	},
	'agentCheckIns.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update agent check in records (AgentCheckIn). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include agent_id, timestamp, status.",
	},
	'agentCheckIns.get': {
		riskLevel: 'read',
		description:
			'Get one agent check in record (AgentCheckIn) by id. Fields include agent_id, timestamp, status.',
	},
	'agentCheckIns.list': {
		riskLevel: 'read',
		description:
			'List agent check in records (AgentCheckIn). Fields include agent_id, timestamp, status.',
	},
	'agentNotifications.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update agent notification setting records (Notification). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, agent_id, agent_name, team_id, team_guid, team_name, type, shift_type. It can send push notifications to the agent's devices and browser.",
	},
	'agentNotifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one agent notification setting record (Notification) by id.',
	},
	'agentNotifications.get': {
		riskLevel: 'read',
		description:
			'Get one agent notification setting record (Notification) by id. Fields include guid, intent, name, agent_id, agent_name, team_id, team_guid, team_name, type, shift_type.',
	},
	'agentNotifications.list': {
		riskLevel: 'read',
		description:
			'List agent notification setting records (Notification). Fields include guid, intent, name, agent_id, agent_name, team_id, team_guid, team_name, type, shift_type.',
	},
	'agents.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create a new Agent or update an existing one. To create an Agent, send a POST request without an id in the request body. To update an existing Agent, include its id. The request body is always an array, even for a single Agent. Note: When creating an Agent, name is the only required field. When updating, id is the only required field, and any fields omitted from an update retain their current values. roles is replaced in full when sent. Returns the created or updated Agent as a single object, in the same format as GET /api/Agent/{AgentID}, except: - A create response includes roles, default_team_id, isnew (true), and omits teams and departments. - An update response includes _isnew false), roles only when sent and default_team_id only when team is sent. Its teams and departments are not refreshed after a change; use GET for the current values. Pass the array as `records`. It can change an agent's email, roles and permissions, which sets what they can see and do in Halo, and stores their password and integration keys and tokens.",
	},
	'agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Agent in Halo. Use this endpoint to delete one specific Agent from Halo by appending that Agent’s ID to the request URL. Note: Assigned Tickets do not prevent an Agent from being deleted; they are reassigned to the Unassigned Agent (ID 1), not deleted. Reassign Tickets to another Agent before deleting if a specific Agent should take them. If successful, returns 200 OK and the Agent as it was before deletion, in the same format as GET /api/Agent/{id}. No field confirms the deletion; a subsequent GET for the Agent returns 404 Not Found. Note: Deleting an Agent that does not exist returns 400 Bad Request, not 404 Not Found.',
	},
	'agents.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on an Agent in Halo. Use this endpoint to retrieve all information on one specific Agent in Halo by appending that Agent’s ID to the request URL. Note: Disabled Agents are also returned, with isdisabled set to true.',
	},
	'agents.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Agents in Halo. Use this endpoint to retrieve a list of Agents in Halo. Note: By default, the response is an array of all enabled Agents, with no record_count and no fixed sort order. To paginate, send showall, pageinate, page_size and page_no together. The response is then an object with page_no, page_size, record_count (the total number of Agents) and a results array, sorted by ID. The response includes Halo’s default Unassigned Agent (ID 1). Disabled Agents are excluded by default.',
	},
	'appointments.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create a new Appointment or update an existing one. To create an Appointment, send a POST request without an id in the request body. To update an existing Appointment, include its id. The request body is always an array, even for a single Appointment. Note: When creating an Appointment, agent_id, start_date and end_date are required. When updating, id is the only required field, and any fields omitted from an update retain their current values. A request that clashes with another Appointment returns 400 Bad Request; send _force as true to ignore the clash. Returns the created or updated Appointment as a single object, in the same format as GET /api/Appointment/{id}. Halo returns 201 Created for both create and update. - _warning is returned if something could impact the appointment. E.g. Agent doesn't have work hours set, or appointment is outside of Agent's work hours. Pass the array as `records`. Halo can send the attendees a calendar invitation.",
	},
	'appointments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Appointment in Halo. Use this endpoint to delete one specific Appointment from Halo by appending that Appointment’s ID to the request URL. Note: Deleting the master of a recurring Appointment also deletes all of its occurrences. Deleting an Appointment with several Agents deletes it for all of them. If successful, returns 200 OK and the deleted Appointment, in the same format as GET /api/Appointment/{id}. No field confirms the deletion; a subsequent GET for the Appointment returns 404 Not Found.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific Appointment in Halo. Use this endpoint to retrieve one specific Appointment in Halo by appending that Appointment’s ID to the request URL. Note: Returns 404 Not Found for a deleted Appointment.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Appointments in Halo. Use this endpoint to retrieve a list of Appointments in Halo. Note: By default, the response is not paginated and is a plain array of Appointments, sorted by start date. To paginate, use pageinate, page_size and page_no together. The response then becomes an object containing record_count (the total number of Appointments), page_no, page_size and the appointments array, and results are sorted by ID. Paginate when retrieving a high volume of records. A request that matches no Appointments returns 200 OK and an empty array.',
	},
	'approvalProcessRules.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update approval process rule records (ApprovalProcessRule). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, precedence, type, agent_id_or_cab_id, arunumcab_guid, agent_name, cab_name, user_name.",
	},
	'approvalProcessRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one approval process rule record (ApprovalProcessRule) by id.',
	},
	'approvalProcessRules.get': {
		riskLevel: 'read',
		description:
			'Get one approval process rule record (ApprovalProcessRule) by id. Fields include guid, intent, name, precedence, type, agent_id_or_cab_id, arunumcab_guid, agent_name, cab_name, user_name.',
	},
	'approvalProcessRules.list': {
		riskLevel: 'read',
		description:
			'List approval process rule records (ApprovalProcessRule). Fields include guid, intent, name, precedence, type, agent_id_or_cab_id, arunumcab_guid, agent_name, cab_name, user_name.',
	},
	'approvalProcesses.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update approval process records (ApprovalProcess). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, steps, access_control, access_control_level, no_status_change, type, hide_auto_approvals.",
	},
	'approvalProcesses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one approval process record (ApprovalProcess) by id.',
	},
	'approvalProcesses.get': {
		riskLevel: 'read',
		description:
			'Get one approval process record (ApprovalProcess) by id. Fields include guid, intent, name, steps, access_control, access_control_level, no_status_change, type, hide_auto_approvals.',
	},
	'approvalProcesses.list': {
		riskLevel: 'read',
		description:
			'List approval process records (ApprovalProcess). Fields include guid, intent, name, steps, access_control, access_control_level, no_status_change, type, hide_auto_approvals.',
	},
	'assetChanges.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update asset change records (AssetChange). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include field_desc, new_client, old_client, asset_id, asset_site, asset_number, field_id, field_name, old_value, new_value.",
	},
	'assetChanges.list': {
		riskLevel: 'read',
		description:
			'List asset change records (AssetChange). Fields include field_desc, new_client, old_client, asset_id, asset_site, asset_number, field_id, field_name, old_value, new_value. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'assetGroups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update asset group records (AssetGroup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, memo, islan, connector, showasitem, showasequip, showwarningifonrequest, moveassetonrequest.",
	},
	'assetGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one asset group record (AssetGroup) by id.',
	},
	'assetGroups.get': {
		riskLevel: 'read',
		description:
			'Get one asset group record (AssetGroup) by id. Fields include guid, intent, name, memo, islan, connector, showasitem, showasequip, showwarningifonrequest, moveassetonrequest.',
	},
	'assetGroups.list': {
		riskLevel: 'read',
		description:
			'List asset group records (AssetGroup). Fields include guid, intent, name, memo, islan, connector, showasitem, showasequip, showwarningifonrequest, moveassetonrequest.',
	},
	'assetSoftware.list': {
		riskLevel: 'read',
		description: 'List asset software records (AssetSoftware).',
	},
	'assetTypeInfo.list': {
		riskLevel: 'read',
		description: 'List asset type info records (AssetTypeInfo).',
	},
	'assetTypeMappings.get': {
		riskLevel: 'read',
		description: 'Get one asset type mapping record (AssetTypeMappings) by id.',
	},
	'assetTypeMappings.list': {
		riskLevel: 'read',
		description: 'List asset type mapping records (AssetTypeMappings).',
	},
	'assetTypes.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update asset type records (AssetType). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, owner_id, owner_name, owner_cab_id, owner_cab_name, default_showinusercatalog, name, assetgroup_id, assetgroup_guid.",
	},
	'assetTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one asset type record (AssetType) by id.',
	},
	'assetTypes.get': {
		riskLevel: 'read',
		description:
			'Get one asset type record (AssetType) by id. Fields include guid, intent, owner_id, owner_name, owner_cab_id, owner_cab_name, default_showinusercatalog, name, assetgroup_id, assetgroup_guid.',
	},
	'assetTypes.list': {
		riskLevel: 'read',
		description:
			'List asset type records (AssetType). Fields include guid, intent, owner_id, owner_name, owner_cab_id, owner_cab_name, default_showinusercatalog, name, assetgroup_id, assetgroup_guid.',
	},
	'assets.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Asset or update an existing one. To create an Asset, send a POST request without an id in the request body. To update an existing Asset, include its id. The request body is always an array, even for a single Asset. Note: When creating an Asset, assettype_id or assettype_name is required. When updating, id is the only required field, and any fields omitted from an update retain their current values. Entries in fields and customfields that are not sent are kept, but users replaces the whole list when sent. Returns the created or updated Asset as a single object, in the same format as GET /api/Asset/{id}, with the differences below. Halo returns 201 Created for both create and update. - A create response does not include client_id, client_name, site_name, assettype_name or status_name. To see them, use GET /api/Asset/{id}. Pass the array as `records`. It stores a remote-access password (teamviewerpassword), can merge the asset into another (_ismerge, _merge_asset_into), and can delete its child, parent and sibling assets and its contracts (the delete_* fields).',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Asset in Halo. Use this endpoint to delete one specific Asset from Halo by appending that Asset’s ID to the request URL. Note: A DELETE request for an Asset that does not exist returns 400 Bad Request, not 404 Not Found. If successful, returns 200 OK and the deleted Asset, in the same format as GET /api/Asset/{id}. No field confirms the deletion; a subsequent GET for the Asset returns 404 Not Found.',
	},
	'assets.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific Asset in Halo. Use this endpoint to retrieve all information on one specific Asset in Halo by appending that Asset’s ID to the request URL.',
	},
	'assets.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Assets in Halo. Use this endpoint to retrieve a list of Assets in Halo. Note: By default, the response returns the first 50 active Assets, sorted by inventory_number, and record_count shows the number returned. To retrieve all Assets, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Assets, and results are sorted by ID.',
	},
	'attachments.createOrUpdate': {
		riskLevel: 'write',
		description:
			'Create or update an Attachment in Halo. To create an Attachment, send a POST request without an id in the request body. To update an existing Attachment, include its id. The request body is always an array, even for a single Attachment. Note: This endpoint is accurate for environments using S3 as their Attachment storage location. (Configuration > Advanced Settings). Returns the created Attachment as a single object, in the same format as GET /api/Attachment/Document/{id}, with the following differences: - data_base64 and s3url are also returned - is_s3 is not returned. Note: When uploading an Attachment, the filename will be changed to a auto-generated hash. The original filename becomes the display name will be stored by desc . If creating an Attachment for any entity other than a Ticket, you will need to provide the type id.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Attachment in Halo. Use this endpoint to delete one specific Attachment from Halo by appending that Attachment’s ID to the request URL. Note: Deleting an Attachment that does not exist returns 400 Bad Request, not 404 Not Found. If successful, returns 200 OK and the deleted Attachment, in the same format as GET /api/Attachment/Document/{id}, with s3url also returned. No field confirms the deletion; a subsequent GET for the Attachment returns 404 Not Found.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			"Download one attachment's file by id (the file itself; attachments.getFileInfo returns its name, type and the record it belongs to).",
	},
	'attachments.getFileInfo': {
		riskLevel: 'read',
		description:
			"Get One (File Info). Retrieve information on one Attachment in Halo. Use this endpoint to retrieve all information on a specific attachment in Halo by appending that Attachment's id to the request URL. Note: This endpoint is accurate for environments using S3 as their attachment storage location. (Configuration > Advanced Settings). A successful GET on this endpoint will return a 200 OK and information on the Attachment, but not the link to the stored file. To retrieve the link, use GET /api/Attachment/{id}.",
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Attachments in Halo Send a GET request to this endpoint to retrieve a list of all or multiple Attachments against a Ticket in Halo. Note: This endpoint is accurate for environments using S3 as their attachment storage location. (Configuration > Advanced Settings). If no Attachments are found, the response will return 200 OK and an empty attachments array, not 404 Not Found.',
	},
	'audits.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update audit records (Audit). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include ticket_id, agent_id, date, value, to, from, table_name, id1, id2, clientid.",
	},
	'audits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one audit record (Audit) by id.',
	},
	'audits.get': {
		riskLevel: 'read',
		description:
			'Get one audit record (Audit) by id. Fields include ticket_id, agent_id, date, value, to, from, table_name, id1, id2, clientid.',
	},
	'audits.list': {
		riskLevel: 'read',
		description:
			'List audit records (Audit). Fields include ticket_id, agent_id, date, value, to, from, table_name, id1, id2, clientid.',
	},
	'billingTemplates.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update billing template records (BillingTemplate). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, unmatchedcombinations, prepayrecurringchargenextdate, billforrecurringprepayamount, prepayrecurringcharge, prepayrecurringhours, prepayrecurringchargebp, autotopupthreshhold, autotopuptoamount, autotopupcostperhour.",
	},
	'billingTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one billing template record (BillingTemplate) by id.',
	},
	'billingTemplates.get': {
		riskLevel: 'read',
		description:
			'Get one billing template record (BillingTemplate) by id. Fields include name, unmatchedcombinations, prepayrecurringchargenextdate, billforrecurringprepayamount, prepayrecurringcharge, prepayrecurringhours, prepayrecurringchargebp, autotopupthreshhold, autotopuptoamount, autotopupcostperhour.',
	},
	'billingTemplates.list': {
		riskLevel: 'read',
		description:
			'List billing template records (BillingTemplate). Fields include name, unmatchedcombinations, prepayrecurringchargenextdate, billforrecurringprepayamount, prepayrecurringcharge, prepayrecurringhours, prepayrecurringchargebp, autotopupthreshhold, autotopuptoamount, autotopupcostperhour.',
	},
	'bookingTypes.list': {
		riskLevel: 'read',
		description: 'List booking type records (BookingType).',
	},
	'budgetTypes.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update budget type records (BudgetType). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, defaultrate, chargerate.",
	},
	'budgetTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one budget type record (BudgetType) by id.',
	},
	'budgetTypes.get': {
		riskLevel: 'read',
		description:
			'Get one budget type record (BudgetType) by id. Fields include name, defaultrate, chargerate.',
	},
	'budgetTypes.list': {
		riskLevel: 'read',
		description:
			'List budget type records (BudgetType). Fields include name, defaultrate, chargerate.',
	},
	'bulkEmails.get': {
		riskLevel: 'read',
		description: 'Get one bulk email record (BulkEmail) by id.',
	},
	'bulkEmails.list': {
		riskLevel: 'read',
		description: 'List bulk email records (BulkEmail).',
	},
	'callLogs.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update call log records (CallLog). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include start_date, end_date, timetaken, agent_id, client_id, client_name, client_details, site_id, site_name, site_details.",
	},
	'callLogs.get': {
		riskLevel: 'read',
		description:
			'Get one call log record (CallLog) by id. Fields include start_date, end_date, timetaken, agent_id, client_id, client_name, client_details, site_id, site_name, site_details.',
	},
	'callLogs.list': {
		riskLevel: 'read',
		description:
			'List call log records (CallLog). Fields include start_date, end_date, timetaken, agent_id, client_id, client_name, client_details, site_id, site_name, site_details.',
	},
	'callScripts.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update call script records (CallScript). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, note, category_1, questions.",
	},
	'callScripts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one call script record (CallScript) by id.',
	},
	'callScripts.get': {
		riskLevel: 'read',
		description:
			'Get one call script record (CallScript) by id. Fields include name, note, category_1, questions.',
	},
	'callScripts.list': {
		riskLevel: 'read',
		description:
			'List call script records (CallScript). Fields include name, note, category_1, questions.',
	},
	'cannedTexts.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update canned text records (CannedText). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, group_id, text, html, restriction_type, department_id, team_id, agent_id.",
	},
	'cannedTexts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one canned text record (CannedText) by id.',
	},
	'cannedTexts.get': {
		riskLevel: 'read',
		description:
			'Get one canned text record (CannedText) by id. Fields include guid, intent, name, group_id, text, html, restriction_type, department_id, team_id, agent_id.',
	},
	'cannedTexts.list': {
		riskLevel: 'read',
		description:
			'List canned text records (CannedText). Fields include guid, intent, name, group_id, text, html, restriction_type, department_id, team_id, agent_id.',
	},
	'categories.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update category records (Category). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Ticket categories. Fields include guid, intent, value, category_name, type_id, sla_id, priority_id, chargerate, category_group_id, include_note.",
	},
	'categories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one category record (Category) by id.',
	},
	'categories.get': {
		riskLevel: 'read',
		description:
			'Get one category record (Category) by id. Ticket categories. Fields include guid, intent, value, category_name, type_id, sla_id, priority_id, chargerate, category_group_id, include_note.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'List category records (Category). Ticket categories. Fields include guid, intent, value, category_name, type_id, sla_id, priority_id, chargerate, category_group_id, include_note.',
	},
	'changeAdvisoryBoards.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update change advisory board records (CAB). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Change advisory boards approve change requests. Fields include guid, intent, name, all_must_approve, approvals_needed, rejection_threshold, members, ldapstring, roles, teams_webhook_url. It changes the board's members, who approve change requests, and can remove them (delete_members).",
	},
	'changeAdvisoryBoards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one change advisory board record (CAB) by id.',
	},
	'changeAdvisoryBoards.get': {
		riskLevel: 'read',
		description:
			'Get one change advisory board record (CAB) by id. Change advisory boards approve change requests. Fields include guid, intent, name, all_must_approve, approvals_needed, rejection_threshold, members, ldapstring, roles, teams_webhook_url.',
	},
	'changeAdvisoryBoards.list': {
		riskLevel: 'read',
		description:
			'List change advisory board records (CAB). Change advisory boards approve change requests. Fields include guid, intent, name, all_must_approve, approvals_needed, rejection_threshold, members, ldapstring, roles, teams_webhook_url.',
	},
	'chargeRates.get': {
		riskLevel: 'read',
		description: 'Get one charge rate record (ChargeRate) by id.',
	},
	'chargeRates.list': {
		riskLevel: 'read',
		description: 'List charge rate records (ChargeRate).',
	},
	'chatMessages.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update chat message records (ChatMessage). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include chat_id, sender_id, text, value_int, timestamp, system_id, ticket_id, user_id, agent_id, unknown_id. The message is posted to the chat with the user.",
	},
	'chatMessages.list': {
		riskLevel: 'read',
		description:
			'List chat message records (ChatMessage). Fields include chat_id, sender_id, text, value_int, timestamp, system_id, ticket_id, user_id, agent_id, unknown_id.',
	},
	'chatProfiles.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update chat profile records (ChatProfile). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include intent, name, access_type, chatnameoverride, greeting, bot_name, technamevisibility, technamevisibilitytext, techmustonline, workdays_id. It can rotate the chat's HMAC secret (new_hmac_secret), which verifies website visitors, and delete chats after a number of days (delete_chats_after_days).",
	},
	'chatProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one chat profile record (ChatProfile) by id.',
	},
	'chatProfiles.get': {
		riskLevel: 'read',
		description:
			'Get one chat profile record (ChatProfile) by id. Fields include intent, name, access_type, chatnameoverride, greeting, bot_name, technamevisibility, technamevisibilitytext, techmustonline, workdays_id.',
	},
	'chatProfiles.list': {
		riskLevel: 'read',
		description:
			'List chat profile records (ChatProfile). Fields include intent, name, access_type, chatnameoverride, greeting, bot_name, technamevisibility, technamevisibilitytext, techmustonline, workdays_id.',
	},
	'chats.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update chat records (Chat). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules).",
	},
	'chats.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one chat record (Chat) by id.',
	},
	'chats.get': {
		riskLevel: 'read',
		description: 'Get one chat record (Chat) by id.',
	},
	'chats.list': {
		riskLevel: 'read',
		description:
			'List chat records (Chat). Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'clientPrepayments.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update client prepayment records (ClientPrepay). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include client_id, client_name, extra_description, date, hours, description, contract_id, invoicedate, invoice_id, amount.",
	},
	'clientPrepayments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one client prepayment record (ClientPrepay) by id.',
	},
	'clientPrepayments.get': {
		riskLevel: 'read',
		description:
			'Get one client prepayment record (ClientPrepay) by id. Fields include client_id, client_name, extra_description, date, hours, description, contract_id, invoicedate, invoice_id, amount.',
	},
	'clientPrepayments.list': {
		riskLevel: 'read',
		description:
			'List client prepayment records (ClientPrepay). Fields include client_id, client_name, extra_description, date, hours, description, contract_id, invoicedate, invoice_id, amount. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'clientTicketTypes.get': {
		riskLevel: 'read',
		description: 'Get one client ticket type record (AreaRequestType) by id.',
	},
	'clientTicketTypes.list': {
		riskLevel: 'read',
		description: 'List client ticket type records (AreaRequestType).',
	},
	'clients.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create a new Client or update an existing one. To create a Client, send a POST request without an id in the request body. To update an existing Client, include its id. The request body is always an array, even for a single Client. Note: When creating a Client, name is the only required field. When updating, id is the only required field, and any fields omitted from an update retain their current values. When several Sites are sent in site_update, the first becomes the main Site. A General User is created under each Site. Returns the created or updated Client as a single object. Halo returns 201 Created for both create and update. - An update response matches the format of GET /api/Client/{id}. - A create response includes the new Sites and their General Users in site_update. It does not include names for linked records, such as toplevel_name. To see them, use GET /api/Client/{id}. Pass the array as `records`. The body can turn on automated invoice reminders (send_automated_invoice_reminders_after_days) and stores the client's credentials (remote-access, portal and service desk passwords, API client secret, Jira and ServiceNow keys and webhook secrets, Twilio token).",
	},
	'clients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Client in Halo. Use this endpoint to delete one specific Client from Halo by appending that Client’s ID to the request URL. Note: Deleting a Client permanently deletes its Sites and Users. This cannot be undone. If successful, returns 200 OK and the Client as it was before deletion, in the same format as GET /api/Client/{id}. The response contains no field confirming the deletion. A subsequent GET request for the Client returns 404 Not Found. Note: A Client cannot be deleted while Tickets or Assets are assigned to it or its Sites. The request returns 400 Bad Request with a message stating what needs to be moved. A DELETE request for a Client that does not exist returns 500 Internal Server Error, not 404.',
	},
	'clients.get': {
		riskLevel: 'read',
		description:
			"Retrieve a specific Client in Halo. Use this endpoint to retrieve one specific Client in Halo by appending that Client's ID to the request URL.",
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			"Retrieve a list of Clients in Halo. Use this endpoint to retrieve a list of Clients in Halo. Note: By default, the response returns the first 50 active Clients, sorted by name, and record_count shows the number returned. To retrieve all Clients, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Clients, and results are sorted by ID. The response includes Halo’s default 'Unknown' Client (ID 1). A search with no matches returns an empty clients array and a record_count of 0.",
	},
	'closureConfirmations.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update ticket closure confirmation records (ConfirmClosure). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include ticket_id, result, date, comment, user_message, withfeedback, feedbackhtml. It records the user's answer to the ticket closure confirmation, which can reopen or close the ticket.",
	},
	'closureConfirmations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one ticket closure confirmation record (ConfirmClosure) by id.',
	},
	'closureConfirmations.get': {
		riskLevel: 'read',
		description:
			'Get one ticket closure confirmation record (ConfirmClosure) by id. Fields include ticket_id, result, date, comment, user_message, withfeedback, feedbackhtml.',
	},
	'closureConfirmations.list': {
		riskLevel: 'read',
		description:
			'List ticket closure confirmation records (ConfirmClosure). Fields include ticket_id, result, date, comment, user_message, withfeedback, feedbackhtml.',
	},
	'configCommits.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update config commit records (ConfigCommit). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, timestamp, original_timestamp, source_instance_id, agent_id, summary, object_guid, operation, payload, rollback_operation. A config commit carries configuration changes (payload, rollback_payload) and can merge them (is_merge).",
	},
	'configCommits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one config commit record (ConfigCommit) by id.',
	},
	'configCommits.get': {
		riskLevel: 'read',
		description:
			'Get one config commit record (ConfigCommit) by id. Fields include guid, timestamp, original_timestamp, source_instance_id, agent_id, summary, object_guid, operation, payload, rollback_operation.',
	},
	'configCommits.list': {
		riskLevel: 'read',
		description:
			'List config commit records (ConfigCommit). Fields include page_no, page_size, record_count, commits. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'consignments.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update consignment records (Consignment). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include use, date, note, ticket_id, address, site_id, user_name, salesorder_id, lines, assets.",
	},
	'consignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one consignment record (Consignment) by id.',
	},
	'consignments.get': {
		riskLevel: 'read',
		description:
			'Get one consignment record (Consignment) by id. Fields include use, date, note, ticket_id, address, site_id, user_name, salesorder_id, lines, assets.',
	},
	'consignments.list': {
		riskLevel: 'read',
		description:
			'List consignment records (Consignment). Fields include use, date, note, ticket_id, address, site_id, user_name, salesorder_id, lines, assets. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'contractSchedulePlans.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update contract schedule plan records (ContractSchedulePlan). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include contract_id, date, requesttype, site_id, site_name, requesttype_name, agent_id, agent_name, hours_allocated, ticket_id.",
	},
	'contractSchedulePlans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one contract schedule plan record (ContractSchedulePlan) by id.',
	},
	'contractSchedulePlans.get': {
		riskLevel: 'read',
		description:
			'Get one contract schedule plan record (ContractSchedulePlan) by id. Fields include contract_id, date, requesttype, site_id, site_name, requesttype_name, agent_id, agent_name, hours_allocated, ticket_id.',
	},
	'contractSchedulePlans.list': {
		riskLevel: 'read',
		description:
			'List contract schedule plan records (ContractSchedulePlan). Fields include contract_id, date, requesttype, site_id, site_name, requesttype_name, agent_id, agent_name, hours_allocated, ticket_id.',
	},
	'contractSchedules.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update contract schedule records (ContractSchedule). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include chid, seq, amount, date, agent_id, note.",
	},
	'contractSchedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one contract schedule record (ContractSchedule) by id.',
	},
	'contractSchedules.get': {
		riskLevel: 'read',
		description:
			'Get one contract schedule record (ContractSchedule) by id. Fields include chid, seq, amount, date, agent_id, note.',
	},
	'contractSchedules.list': {
		riskLevel: 'read',
		description:
			'List contract schedule records (ContractSchedule). Fields include chid, seq, amount, date, agent_id, note.',
	},
	'contracts.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update contract records (ClientContract). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Contracts hold the billing and support terms agreed with a client. Fields include contract_contact_id, item_desc, main_site, client_id, client_name, ref, refextra, start_date, end_date, started. The body can send appointment invites (_send_appointment_invites) and outstanding emails (_send_outstanding_emails).",
	},
	'contracts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one contract record (ClientContract) by id.',
	},
	'contracts.get': {
		riskLevel: 'read',
		description:
			'Get one contract record (ClientContract) by id. Contracts hold the billing and support terms agreed with a client. Fields include contract_contact_id, item_desc, main_site, client_id, client_name, ref, refextra, start_date, end_date, started.',
	},
	'contracts.list': {
		riskLevel: 'read',
		description:
			'List contract records (ClientContract). Contracts hold the billing and support terms agreed with a client. Fields include page_no, page_size, record_count, contracts, columns_id, columns_tilehtml, columns. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'costCentres.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update cost centre records (CostCentres). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, chargeable, addr1, addr2, addr3, addr4.",
	},
	'costCentres.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one cost centre record (CostCentres) by id.',
	},
	'costCentres.get': {
		riskLevel: 'read',
		description:
			'Get one cost centre record (CostCentres) by id. Fields include name, chargeable, addr1, addr2, addr3, addr4.',
	},
	'costCentres.list': {
		riskLevel: 'read',
		description:
			'List cost centre records (CostCentres). Fields include name, chargeable, addr1, addr2, addr3, addr4.',
	},
	'crmNoteReplies.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update CRM note reply records (CRMNoteReply). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include parent_id, datetime, agent_id, agent_name, note, timetaken. A reply to a CRM note can be emailed to the contact.",
	},
	'crmNoteReplies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one CRM note reply record (CRMNoteReply) by id.',
	},
	'crmNoteReplies.get': {
		riskLevel: 'read',
		description:
			'Get one CRM note reply record (CRMNoteReply) by id. Fields include parent_id, datetime, agent_id, agent_name, note, timetaken.',
	},
	'crmNoteReplies.list': {
		riskLevel: 'read',
		description:
			'List CRM note reply records (CRMNoteReply). Fields include parent_id, datetime, agent_id, agent_name, note, timetaken.',
	},
	'crmNotes.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update CRM note records (CRMNote). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). CRM notes logged against a client. Fields include client_id, supplier_id, sales_order_id, purchase_order_id, quote_id, invoice_id, site_id, user_id, datetime, who_agentid.",
	},
	'crmNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one CRM note record (CRMNote) by id.',
	},
	'crmNotes.get': {
		riskLevel: 'read',
		description:
			'Get one CRM note record (CRMNote) by id. CRM notes logged against a client. Fields include client_id, supplier_id, sales_order_id, purchase_order_id, quote_id, invoice_id, site_id, user_id, datetime, who_agentid.',
	},
	'crmNotes.list': {
		riskLevel: 'read',
		description:
			'List CRM note records (CRMNote). CRM notes logged against a client. Fields include client_id, supplier_id, sales_order_id, purchase_order_id, quote_id, invoice_id, site_id, user_id, datetime, who_agentid. count caps the records returned.',
	},
	'currencies.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update currency records (Currency). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, symbol, code, conversion_rate, last_updated, history.",
	},
	'currencies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one currency record (Currency) by id.',
	},
	'currencies.get': {
		riskLevel: 'read',
		description:
			'Get one currency record (Currency) by id. Fields include name, symbol, code, conversion_rate, last_updated, history.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description:
			'List currency records (Currency). Fields include name, symbol, code, conversion_rate, last_updated, history.',
	},
	'customButtonActions.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update custom button action records (CustomButtonAction). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include button_id, button_guid, button_name, type_id, entity_id, agent_id, agent_name, datetime, note_html, note.",
	},
	'customButtonActions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one custom button action record (CustomButtonAction) by id.',
	},
	'customButtonActions.get': {
		riskLevel: 'read',
		description:
			'Get one custom button action record (CustomButtonAction) by id. Fields include button_id, button_guid, button_name, type_id, entity_id, agent_id, agent_name, datetime, note_html, note.',
	},
	'customButtonActions.list': {
		riskLevel: 'read',
		description:
			'List custom button action records (CustomButtonAction). Fields include button_id, button_guid, button_name, type_id, entity_id, agent_id, agent_name, datetime, note_html, note.',
	},
	'customButtons.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update custom button records (CustomButton). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, usage, name, label, seq, icon, url, newtab, msid.",
	},
	'customButtons.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one custom button record (CustomButton) by id.',
	},
	'customButtons.get': {
		riskLevel: 'read',
		description:
			'Get one custom button record (CustomButton) by id. Fields include guid, intent, usage, name, label, seq, icon, url, newtab, msid.',
	},
	'customButtons.list': {
		riskLevel: 'read',
		description:
			'List custom button records (CustomButton). Fields include guid, intent, usage, name, label, seq, icon, url, newtab, msid.',
	},
	'customTables.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update custom table records (CustomTable). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include intent, ctfield, customfields, add_customfields, edit_customfields, delete_customfields, guid, name, db_name, linkto_table_id. It can delete the table's data (_delete_data, optionally between two dates) and its custom fields (delete_customfields).",
	},
	'customTables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one custom table record (CustomTable) by id.',
	},
	'customTables.get': {
		riskLevel: 'read',
		description:
			'Get one custom table record (CustomTable) by id. Fields include intent, ctfield, customfields, add_customfields, edit_customfields, delete_customfields, guid, name, db_name, linkto_table_id.',
	},
	'customTables.list': {
		riskLevel: 'read',
		description:
			'List custom table records (CustomTable). Fields include intent, ctfield, customfields, add_customfields, edit_customfields, delete_customfields, guid, name, db_name, linkto_table_id.',
	},
	'dashboardLinks.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update dashboard link records (DashboardLinks). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, use, link, iframe, newtab, in_app, admin_only, org_id. It can publish the dashboard (is_published) and open it to anonymous viewers (allow_anonymous) with an access token (report_access_token).",
	},
	'dashboardLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one dashboard link record (DashboardLinks) by id.',
	},
	'dashboardLinks.get': {
		riskLevel: 'read',
		description:
			'Get one dashboard link record (DashboardLinks) by id. Fields include guid, intent, name, use, link, iframe, newtab, in_app, admin_only, org_id.',
	},
	'dashboardLinks.list': {
		riskLevel: 'read',
		description:
			'List dashboard link records (DashboardLinks). Fields include guid, intent, name, use, link, iframe, newtab, in_app, admin_only, org_id. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'distributorInvoices.createOrUpdate': {
		riskLevel: 'write',
		description:
			'Create a new Distributor Invoice Line in Halo or update an existing one. To create a Distributor Invoice Line, send a POST request without an id in the request body and with module_id set to 0. To update an existing Distributor Invoice Line, include its id. The request body is always an array, even for a single Distributor Invoice Line. Note: When creating a Distributor Invoice Line, module_id is the only required field and must always be 0. When updating, id is the only required field, and any fields omitted from an update retain their current values. Returns the created or updated Distributor Invoice Line as a single object, in the same format as GET /api/DistributorInvoice/{id}, with the following difference: - A create response returns only the fields sent, plus id. Halo returns 201 Created for both create and update. Pass the array as `records`.',
	},
	'distributorInvoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a Distributor Invoice Line in Halo. Use this endpoint to retrieve all information on one specific Distributor Invoice Line in Halo by appending that Distributor Invoice Line’s ID to the request URL. Note: A Distributor Invoice Line is imported against a Subscription from a distribution integration, currently only Pax8. distr_invoice_id, distr_invoice_line_id, subscription_id and client hold IDs from the integration, not Halo IDs.',
	},
	'distributorInvoices.list': {
		riskLevel: 'read',
		description:
			'Get Multiple. Retrieve a list of Distributor Invoice Lines in Halo. Use this endpoint to retrieve a list of Distributor Invoice Lines in Halo. Note: By default, the response returns all Distributor Invoice Lines, sorted by id, and record_count shows the total number of lines. To return fewer, use count, or paginate with pageinate, page_size and page_no together. record_count remains the total.',
	},
	'emailAddressBook.list': {
		riskLevel: 'read',
		description:
			'List email address book records (EmailAddressBook). Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'emailRules.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update email rule records (EmailRule). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, type, name, pop3serverid, mailbox_guid, mailbox_name, subject, body, fromaddr.",
	},
	'emailRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one email rule record (EmailRule) by id.',
	},
	'emailRules.get': {
		riskLevel: 'read',
		description:
			'Get one email rule record (EmailRule) by id. Fields include guid, intent, type, name, pop3serverid, mailbox_guid, mailbox_name, subject, body, fromaddr.',
	},
	'emailRules.list': {
		riskLevel: 'read',
		description:
			'List email rule records (EmailRule). Fields include guid, intent, type, name, pop3serverid, mailbox_guid, mailbox_name, subject, body, fromaddr.',
	},
	'emailStore.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update email store records (EmailStore). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include ref, emailsubject, emailbody, emailbody_html, emailto, emailcc, dateemailed, emailattachments, messagegroup_id, faultid. A stored email can be sent to its recipients (emailto, emailcc, send_to_all_user_emails).",
	},
	'emailStore.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one email store record (EmailStore) by id.',
	},
	'emailStore.get': {
		riskLevel: 'read',
		description:
			'Get one email store record (EmailStore) by id. Fields include ref, emailsubject, emailbody, emailbody_html, emailto, emailcc, dateemailed, emailattachments, messagegroup_id, faultid.',
	},
	'emailStore.list': {
		riskLevel: 'read',
		description:
			'List email store records (EmailStore). Fields include ref, emailsubject, emailbody, emailbody_html, emailto, emailcc, dateemailed, emailattachments, messagegroup_id, faultid.',
	},
	'emailTemplates.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update email template records (EmailTemplate). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, description, body_text, body_sms, body_html, design, announcement_end_date, variables.",
	},
	'emailTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one email template record (EmailTemplate) by id.',
	},
	'emailTemplates.get': {
		riskLevel: 'read',
		description:
			'Get one email template record (EmailTemplate) by id. Fields include guid, intent, name, description, body_text, body_sms, body_html, design, announcement_end_date, variables.',
	},
	'emailTemplates.list': {
		riskLevel: 'read',
		description:
			'List email template records (EmailTemplate). Fields include guid, intent, name, description, body_text, body_sms, body_html, design, announcement_end_date, variables.',
	},
	'externalLinks.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update external link records (ExternalLink). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). External links store the link between a Halo record and a record in a third-party integration. Fields include table_id, module_id, integration_name, halo_id, third_party_id, third_party_desc, third_party_type, third_party_url, third_party_assigned_to, third_party_count. It stores the linked integration's subscription key (new_subscription_key).",
	},
	'externalLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one external link record (ExternalLink) by id.',
	},
	'externalLinks.get': {
		riskLevel: 'read',
		description:
			'Get one external link record (ExternalLink) by id. External links store the link between a Halo record and a record in a third-party integration. Fields include table_id, module_id, integration_name, halo_id, third_party_id, third_party_desc, third_party_type, third_party_url, third_party_assigned_to, third_party_count.',
	},
	'externalLinks.list': {
		riskLevel: 'read',
		description:
			'Retrieve one record from External Link. Use this endpoint to retrieve a record from External Link in Halo by appending the ID of the Halo entity to the request URL. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'faqLists.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new FAQ List or update an existing one. To create an FAQ List, send a POST request without an id in the request body. To update an existing FAQ List, include its id. The request body is always an array, even for a single FAQ List. Note: When creating an FAQ List, name is the only required field. When updating, id is the only required field, and any fields omitted from an update retain their current values. Arrays such as clients and access_control are replaced in full when sent. Returns the created or updated FAQ List as a single object, in the same format as GET /api/FAQLists/{id}. Halo returns 201 Created for both create and update. - A create response returns clients and roles with their IDs only, and does not include group_name or full_name. To see them, use GET /api/FAQLists/{id}. Pass the array as `records`. It can show the list to end users in the portal (dontshowonportal) and changes which roles see it.',
	},
	'faqLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific FAQ List in Halo. Use this endpoint to delete one specific FAQ List from Halo by appending that FAQ List’s ID to the request URL. Note: Deleting an FAQ List does not delete its Articles. They remain in Halo without the FAQ List. Response - If successful, returns 200 OK and the deleted FAQ List, in the same format as GET /api/FAQLists/{id}. - No field confirms the deletion; a subsequent GET for the FAQ List returns 404 Not Found. Note: Deleting an FAQ List that does not exist returns 400 Bad Request, not 404 Not Found.',
	},
	'faqLists.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific FAQ List in Halo. Use this endpoint to retrieve all information on one specific FAQ List in Halo by appending that FAQ List’s ID to the request URL.',
	},
	'faqLists.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of FAQ Lists in Halo. Use this endpoint to retrieve a list of FAQ Lists in Halo. Note: The response is an array with no record_count, and it is not paginated. The pagination parameters are not compatible with this endpoint. The response includes FAQ Groups as well as FAQ Lists; is_group is true for a Group.',
	},
	'feedback.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update feedback records (Feedback). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include ticket_id, score, date, comment, score_band, user_message, customsurveyfields, feedback_faultid, fields, automation_id.",
	},
	'feedback.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one feedback record (Feedback) by id.',
	},
	'feedback.get': {
		riskLevel: 'read',
		description:
			'Get one feedback record (Feedback) by id. Fields include ticket_id, score, date, comment, score_band, user_message, customsurveyfields, feedback_faultid, fields, automation_id. On a live instance it answered 404 for an id that feedback.list returned, with or without key; read feedback through feedback.list.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description:
			'List feedback records (Feedback). Fields include ticket_id, score, date, comment, score_band, user_message, customsurveyfields, feedback_faultid, fields, automation_id.',
	},
	'fieldGroups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update field group records (FieldGroup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, header, name, description, fields, translations, access_control, access_control_level, tickettypes.",
	},
	'fieldGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one field group record (FieldGroup) by id.',
	},
	'fieldGroups.get': {
		riskLevel: 'read',
		description:
			'Get one field group record (FieldGroup) by id. Fields include guid, intent, header, name, description, fields, translations, access_control, access_control_level, tickettypes.',
	},
	'fieldGroups.list': {
		riskLevel: 'read',
		description:
			'List field group records (FieldGroup). Fields include guid, intent, header, name, description, fields, translations, access_control, access_control_level, tickettypes.',
	},
	'fieldInfo.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update field info records (FieldInfo). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include intent, guid, name, label, labellong, summary, hint, lookup, type, sequence. It stores a SQL lookup password (sql_new_password) and can delete the field's data after tickets close (deleteafterclosure).",
	},
	'fieldInfo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one field info record (FieldInfo) by id.',
	},
	'fieldInfo.get': {
		riskLevel: 'read',
		description:
			'Get one field info record (FieldInfo) by id. Fields include intent, guid, name, label, labellong, summary, hint, lookup, type, sequence.',
	},
	'fieldInfo.list': {
		riskLevel: 'read',
		description:
			'List field info records (FieldInfo). Fields include intent, guid, name, label, labellong, summary, hint, lookup, type, sequence.',
	},
	'fields.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update field records (Field). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, kind, typeinfo_id, name, validate, systemuse, url, idstring, datafrom. It stores a SQL lookup password (sql_new_password) and can delete the field's values (delete_values).",
	},
	'fields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one field record (Field) by id.',
	},
	'fields.get': {
		riskLevel: 'read',
		description:
			'Get one field record (Field) by id. Fields include guid, intent, kind, typeinfo_id, name, validate, systemuse, url, idstring, datafrom. Halo needs the field\'s kind as well as its id (live: 400 "Field kind must be specified").',
	},
	'fields.list': {
		riskLevel: 'read',
		description:
			'List field records (Field). Fields include guid, intent, kind, typeinfo_id, name, validate, systemuse, url, idstring, datafrom.',
	},
	'formattedEmails.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update formatted email records (formattedemail). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include fmid, fmdata, customer, priority, dateopened, site, email_to, username, timeopened, subject. The formatted email is queued to its recipient (email_to).",
	},
	'formattedEmails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one formatted email record (formattedemail) by id.',
	},
	'formattedEmails.get': {
		riskLevel: 'read',
		description:
			'Get one formatted email record (formattedemail) by id. Fields include fmid, fmdata, customer, priority, dateopened, site, email_to, username, timeopened, subject.',
	},
	'formattedEmails.list': {
		riskLevel: 'read',
		description:
			'List formatted email records (formattedemail). Fields include fmid, fmdata, customer, priority, dateopened, site, email_to, username, timeopened, subject.',
	},
	'holidays.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update holiday records (Holiday). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include holid, workday_id, workday_guid, date, end_date, allday, name, duration, holiday_type, agent_id. approval_status approves or rejects an agent's holiday request.",
	},
	'holidays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one holiday record (Holiday) by id.',
	},
	'holidays.get': {
		riskLevel: 'read',
		description:
			'Get one holiday record (Holiday) by id. Fields include holid, workday_id, workday_guid, date, end_date, allday, name, duration, holiday_type, agent_id.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description:
			'List holiday records (Holiday). Fields include holid, workday_id, workday_guid, date, end_date, allday, name, duration, holiday_type, agent_id.',
	},
	'incomingEmails.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update incoming email records (incomingemail). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include old_id, mbid, agentid, addactiontofaultid, datecreated, dateprocessed, memo, processed, delete, issalesmb. `delete` removes the email.",
	},
	'incomingEmails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one incoming email record (incomingemail) by id.',
	},
	'incomingEmails.get': {
		riskLevel: 'read',
		description:
			'Get one incoming email record (incomingemail) by id. Fields include old_id, mbid, agentid, addactiontofaultid, datecreated, dateprocessed, memo, processed, delete, issalesmb.',
	},
	'incomingEmails.list': {
		riskLevel: 'read',
		description:
			'List incoming email records (incomingemail). Fields include old_id, mbid, agentid, addactiontofaultid, datecreated, dateprocessed, memo, processed, delete, issalesmb. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'invoiceChanges.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update invoice change records (InvoiceChange). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include invoice_id, field_id, field_name, line_description, old_value, new_value, datetime, invoice_line_id, invoice_detail_quantity_id, invoice_detail_prorata_id.",
	},
	'invoiceChanges.list': {
		riskLevel: 'read',
		description:
			'List invoice change records (InvoiceChange). Fields include invoice_id, field_id, field_name, line_description, old_value, new_value, datetime, invoice_line_id, invoice_detail_quantity_id, invoice_detail_prorata_id. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'invoicePayments.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update invoice payment records (InvoicePayment). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include invoice_id, date, amount, method, status, type, module_id, intent_id, intent_date, intent_response. It records a payment against the client's invoices, which marks them paid, and carries the Stripe payment's client secret (stripe_client_secret).",
	},
	'invoicePayments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one invoice payment record (InvoicePayment) by id.',
	},
	'invoicePayments.get': {
		riskLevel: 'read',
		description:
			'Get one invoice payment record (InvoicePayment) by id. Fields include invoice_id, date, amount, method, status, type, module_id, intent_id, intent_date, intent_response.',
	},
	'invoicePayments.list': {
		riskLevel: 'read',
		description:
			'List invoice payment records (InvoicePayment). Fields include invoice_id, date, amount, method, status, type, module_id, intent_id, intent_date, intent_response. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'invoices.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Invoice in Halo or update an existing one. To create an Invoice, send a POST request without an id in the request body. To update an existing Invoice, include its id. The request body is always an array, even for a single Invoice. Note: client_id and invoice_date are required for creating. id is the only required field for updating, and omitted fields keep their current values. lines is replaced in full when sent, so every line to keep must be resent if updating. To update or add to the lines of an existing Invoice, use /UpdateLines instead. Returns the created or updated Invoice as a single object, in the same format as GET /api/Invoice/{id}, with the differences below. - On create, client_name, site_name, status_name, contract_ref and credit_total are not returned, and payments is returned as an empty array. - On create, lines do not return item_name or item_recurring. Pass the array as `records`. The body can email the invoice (_sendmassinvoice) or turn on invoice reminders (sendinvoicereminder).',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Invoice in Halo. Use this endpoint to delete one specific Invoice from Halo by appending that Invoice’s ID to the request URL. If successful, returns 200 OK and the deleted Invoice, in the same format as GET /api/Invoice/{id} with includedetails=true. No field confirms the deletion; a subsequent GET for the Invoice returns 404 Not Found. Note: Deleting an Invoice that does not exist returns 400 Bad Request, not 404 Not Found.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on an Invoice in Halo. Use this endpoint to retrieve all information on one specific Invoice in Halo by appending that Invoice’s ID to the request URL. Note: This endpoint is for Invoices, not Recurring Invoices.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Invoices in Halo. Use this endpoint to retrieve a list of Invoices in Halo. Note: The response is not paginated by default and returns every matching Invoice, sorted by id ascending; record_count is the number returned. To maintain performance when retrieving a large number of Invoices, send pageinate, page_size and page_no together; record_count then shows the total number of matching Invoices, and the list is sorted by id descending. Use count to limit the number returned without pagination.',
	},
	'invoices.listLines': {
		riskLevel: 'read',
		description:
			'Retrieve all invoice lines for an Invoice in Halo. Use this endpoint to retrieve a list of the invoice lines for one Client in Halo. Note: All invoice lines for the Client are returned by default. record_count is always the total number of lines for the Client, including when count or pagination returns fewer. To limit the response, send count, or send pageinate, page_size and page_no together. Group header lines are returned as ordinary lines with a qty_order of 1 and zero amounts. No field at this endpoint identifies them; use GET /api/Invoice/{id} to identify group headers.',
	},
	'invoices.updateLines': {
		riskLevel: 'destructive',
		description:
			'Update Invoice lines in Halo. Use this endpoint to add or update lines on one Invoice in Halo without posting the Invoice’s whole lines array. To update an existing line, send its id and the Invoice’s ihid. To create a new line, omit id. The request body is always an array, even for a single line. Note: Lines not included in the request are unchanged, and omitted fields on an updated line keep their current values. A new line is created with group_id 0 and sequenceid 10 unless sent, so it is listed before grouped lines. Repeating a request without id creates a duplicate line. Returns 201 Created and the whole Invoice, including every line, in the same format as GET /api/Invoice/{id}, with the following differences: - revenue and tax_total cover only the lines sent in the request; total, amountdue and later GET requests cover all lines. - customfields and viewers are not returned. Pass the array as `records`. The body can email the invoice (_sendmassinvoice) or turn on invoice reminders (sendinvoicereminder).',
	},
	'itemGroups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update item group records (ItemGroup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, lines, oldLines, invoice_lines, oldInvoiceLines, hideitems, add_all_group_items_quote, quantity_group_items_quote, hide_items_group_items_quote, access_control.",
	},
	'itemGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one item group record (ItemGroup) by id.',
	},
	'itemGroups.get': {
		riskLevel: 'read',
		description:
			'Get one item group record (ItemGroup) by id. Fields include name, lines, oldLines, invoice_lines, oldInvoiceLines, hideitems, add_all_group_items_quote, quantity_group_items_quote, hide_items_group_items_quote, access_control.',
	},
	'itemGroups.list': {
		riskLevel: 'read',
		description:
			'List item group records (ItemGroup). Fields include name, lines, oldLines, invoice_lines, oldInvoiceLines, hideitems, add_all_group_items_quote, quantity_group_items_quote, hide_items_group_items_quote, access_control.',
	},
	'itemStock.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update item stock records (ItemStock). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include item_id, item_name, item_assettype_id, stocklocation_id, stocklocation_name, date, quantity_in, quantity_issued, quantity_remaining, cost.",
	},
	'itemStock.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one item stock record (ItemStock) by id.',
	},
	'itemStock.get': {
		riskLevel: 'read',
		description:
			'Get one item stock record (ItemStock) by id. Fields include item_id, item_name, item_assettype_id, stocklocation_id, stocklocation_name, date, quantity_in, quantity_issued, quantity_remaining, cost.',
	},
	'itemStock.list': {
		riskLevel: 'read',
		description:
			'List item stock records (ItemStock). Fields include item_id, item_name, item_assettype_id, stocklocation_id, stocklocation_name, date, quantity_in, quantity_issued, quantity_remaining, cost. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'itemStockHistory.get': {
		riskLevel: 'read',
		description: 'Get one item stock history record (ItemStockHistory) by id.',
	},
	'itemStockHistory.list': {
		riskLevel: 'read',
		description:
			'List item stock history records (ItemStockHistory). Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'itemSuppliers.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update item supplier records (itemsupplier). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, item_id, item_name, supplier_id, supplier_name, price, cost, client_id, client_name, note.",
	},
	'itemSuppliers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one item supplier record (itemsupplier) by id.',
	},
	'itemSuppliers.get': {
		riskLevel: 'read',
		description:
			'Get one item supplier record (itemsupplier) by id. Fields include guid, item_id, item_name, supplier_id, supplier_name, price, cost, client_id, client_name, note.',
	},
	'itemSuppliers.list': {
		riskLevel: 'read',
		description:
			'List item supplier records (itemsupplier). Fields include guid, item_id, item_name, supplier_id, supplier_name, price, cost, client_id, client_name, note.',
	},
	'items.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Item or update an existing one. To create an Item, send a POST request without an id in the request body. To update an existing Item, include its id. The request body is always an array, even for a single Item. Note: When creating an Item, name and assetgroup_id are required. When updating, id is the only required field, and any fields omitted from an update retain their current values. Returns the created or updated Item as a single object. Halo returns 201 Created for both create and update. - An update response matches the format of GET /api/Item/{id}, except that name fields for linked records changed by the request, such as supplier_name and assetgroup_name, show the previous record’s name. GET returns the current name. - A create response includes the Item’s Item Group as itemgroup. Pass the array as `records`. It stores a Sage token (sagetoken).',
	},
	'items.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Item in Halo. Use this endpoint to delete one specific Item from Halo by appending that Item’s ID to the request URL. Note: Deletion fails with 400 Bad Request if the Item has Assets assigned, is linked to lines on a Quotation, Sales Order, Purchase Order or Invoice, or does not exist (not 404). Response - If successful, returns 200 OK and the deleted Item, in the same format as GET /api/Item/{id}. - No field confirms the deletion; a subsequent GET for the Item returns 404 Not Found.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on an Item in Halo. Use this endpoint to retrieve all information on one specific Item in Halo by appending that Item’s ID to the request URL.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Items in Halo. Use this endpoint to retrieve a list of Items in Halo. Note: By default, the response returns all Items sorted by ID, and record_count shows the number returned. To limit the number of Items, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Items. A search with no matches returns an empty items array and a record_count of 0.',
	},
	'kbArticles.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Article in Halo or update an existing one. To create an Article, send a POST request without an id in the request body. To update an existing Article, include its id. The request body is always an array, even for a single Article. Note: When creating an Article, name is the only required field. When updating, id is the only required field, and any fields omitted from an update retain their current values. Every array sent on an update replaces the whole list. Returns the created or updated Article as a single object, in the same format as GET /api/KBArticle/{id}. - An update response matches GET with includedetails=true - A create response returns IDs only for linked records, without names such as client_name or toplevel_name, and returns customfields only for the fields sent. Pass the array as `records`. It can publish the article to end users in the portal (kbentryclientaccess, kbentrytoplevelaccess, showforallroles, userroles) and make a share link (generatetoken).',
	},
	'kbArticles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Article in Halo. Use this endpoint to delete one specific Article from Halo by appending that Article’s ID to the request URL. Note: Deleting an Article is permanent and cannot be undone. If successful, returns 200 OK and the deleted Article, in the same format as GET /api/KBArticle/{id}. No field confirms the deletion; a subsequent GET for the Article returns 404 Not Found. Note: Deleting an Article that does not exist returns 400 Bad Request, not 404 Not Found.',
	},
	'kbArticles.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on an Article in Halo. Use this endpoint to retrieve all information on one specific Article in Halo by appending that Article’s ID to the request URL. Note: Agent access to an Article and its custom fields are configured on its FAQ Lists. Use includedetails to return the FAQ Lists.',
	},
	'kbArticles.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Articles in Halo. Use this endpoint to retrieve a list of Articles in Halo. Note: By default, the response returns the first 50 active Articles, and record_count shows the number returned. To retrieve more, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Articles and the order is unchanged.',
	},
	'licenceChanges.list': {
		riskLevel: 'read',
		description:
			'List licence change records (LicenceChange). Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'lookups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update lookup records (Lookup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Lookup values (the options of Halo's built-in lists, such as ticket impact or urgency). Fields include intent, lookupid, name, originalvalue, value2, value2_guid, value2_bool, value3, value3_bool, value4.",
	},
	'lookups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one lookup record (Lookup) by id.',
	},
	'lookups.get': {
		riskLevel: 'read',
		description:
			'Get one lookup record (Lookup) by id. Lookup values (the options of Halo\'s built-in lists, such as ticket impact or urgency). Fields include intent, lookupid, name, originalvalue, value2, value2_guid, value2_bool, value3, value3_bool, value4. Halo needs the lookup list id as well as the value id (live: 400 "lookupid must be specified").',
	},
	'lookups.list': {
		riskLevel: 'read',
		description:
			"List lookup records (Lookup). Lookup values (the options of Halo's built-in lists, such as ticket impact or urgency). Fields include intent, lookupid, name, originalvalue, value2, value2_guid, value2_bool, value3, value3_bool, value4.",
	},
	'meterReadings.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update meter reading records (MeterReading). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include recurringinvoice_line_id, asset_id, meter_name, timestamp, who, ticket_id, invoice_id, reading_type, pack_id, reading.",
	},
	'meterReadings.get': {
		riskLevel: 'read',
		description:
			'Get one meter reading record (MeterReading) by id. Fields include recurringinvoice_line_id, asset_id, meter_name, timestamp, who, ticket_id, invoice_id, reading_type, pack_id, reading.',
	},
	'meterReadings.list': {
		riskLevel: 'read',
		description:
			'List meter reading records (MeterReading). Fields include recurringinvoice_line_id, asset_id, meter_name, timestamp, who, ticket_id, invoice_id, reading_type, pack_id, reading. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'notificationMessages.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update notification message records (NotificationMessage). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, message, body_text.",
	},
	'notificationMessages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one notification message record (NotificationMessage) by id.',
	},
	'notificationMessages.get': {
		riskLevel: 'read',
		description:
			'Get one notification message record (NotificationMessage) by id. Fields include guid, intent, name, message, body_text.',
	},
	'notificationMessages.list': {
		riskLevel: 'read',
		description:
			'List notification message records (NotificationMessage). Fields include guid, intent, name, message, body_text.',
	},
	'notifications.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update notification records (Notifications). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include emailaddress, full, type, emailstatus, popupstatus, popupaddress, subject, summary, emailbody, emailbody_html. A notification can be emailed (sendemailifnopopup) or sent by SMS (smsnos, smsbody).",
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one notification record (Notifications) by id.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description:
			'Get one notification record (Notifications) by id. Fields include emailaddress, full, type, emailstatus, popupstatus, popupaddress, subject, summary, emailbody, emailbody_html.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'List notification records (Notifications). Fields include emailaddress, full, type, emailstatus, popupstatus, popupaddress, subject, summary, emailbody, emailbody_html. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'opportunities.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create or update a sales Ticket in Halo. To create an Opportunity, send a POST request without an id in the request body. To update an existing Opportunity, include its id. The request body is always an array, even for a single Opportunity. Note: No fields are required to create an Opportunity. A blank body ( [{}] ) creates one against the default Client, Site and User, using the default Opportunity Ticket Type, provided that Ticket Type has no mandatory fields. To update, id is the only required field, and omitted fields keep their current values. To link a stored User, send user_id. client_id, site_id and the contact fields oppcontactname, oppcompanyname, oppemailaddress and opptel) are then taken from the User unless sent. To record a contact that is not stored in Halo, omit user_id and send the contact fields. Pass the array as `records`. Halo runs the rules and notifications on save, and the body can send the contact an acknowledgement (sendack) or invitations (invite_emaillist).',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific sales Ticket in Halo. Use this endpoint to delete one specific Opportunity from Halo by appending that Opportunity’s ID to the request URL. Note: When deleting Opportunities through the API, it is advisable to have permanent deletion turned off as a failsafe. This setting varies per instance. If successful, returns 200 OK and the deleted Opportunity, in the same format as GET /api/Opportunities/{OppID}, with deleted set to true and deleted_date populated. A subsequent GET request for the Opportunity returns 404 Not Found. Note: Deleting an Opportunity does not delete its linked Quotations, Sales Orders or Purchase Orders. Deletion fails with 400 Bad Request if the Opportunity does not exist (not 404).',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on one sales Ticket in Halo. Use this endpoint to retrieve all information on one specific Opportunity in Halo by appending that Opportunity’s ID to the request URL. Note: Related Quotations, Sales Orders and Purchase Orders are returned as nested arrays. If the contact is not stored in Halo as a User (depends on configuration), the Unknown Client, Site and General User are returned, and the contact is held in oppcontactname, oppcompanyname and oppemailaddress.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of sales Tickets in Halo Send a GET request to this endpoint to retrieve a list of all or multiple Opportunities in Halo. Note: If retrieving more than 50 Opportunities at once, the response will paginate in counts of 50 by default for performance. Use the "count" parameter to increase this maximum. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'organisations.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update organisation records (Organisation). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, reply_address, messagegroup_id, address, phone, fax, email, website. It changes the customer portal's address, title, logo and branding that every end user sees.",
	},
	'organisations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one organisation record (Organisation) by id.',
	},
	'organisations.get': {
		riskLevel: 'read',
		description:
			'Get one organisation record (Organisation) by id. Fields include guid, intent, name, reply_address, messagegroup_id, address, phone, fax, email, website.',
	},
	'organisations.list': {
		riskLevel: 'read',
		description:
			'List organisation records (Organisation). Fields include guid, intent, name, reply_address, messagegroup_id, address, phone, fax, email, website.',
	},
	'outcomes.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update outcome records (Outcome). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, outcome, buttonname, labellong, colour, sequence, hidden, systemid, dontshowscreen.",
	},
	'outcomes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one outcome record (Outcome) by id.',
	},
	'outcomes.get': {
		riskLevel: 'read',
		description:
			'Get one outcome record (Outcome) by id. Fields include guid, intent, outcome, buttonname, labellong, colour, sequence, hidden, systemid, dontshowscreen.',
	},
	'outcomes.list': {
		riskLevel: 'read',
		description:
			'List outcome records (Outcome). Fields include guid, intent, outcome, buttonname, labellong, colour, sequence, hidden, systemid, dontshowscreen.',
	},
	'outgoingAttempts.get': {
		riskLevel: 'read',
		description: 'Get one outgoing attempt record (OutgoingAttempt) by id.',
	},
	'outgoingAttempts.list': {
		riskLevel: 'read',
		description:
			'List outgoing attempt records (OutgoingAttempt). Page with pageinate, page_size and page_no; count caps the records returned. Halo answers HTTP 500 unless the list is paged, so pageinate is required (live).',
	},
	'outgoingEmails.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update outgoing email records (Outgoingemail). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include datesent, memo, html, delete, from, to, cc, subject, likely_cause, changeseq. The email is queued for sending.",
	},
	'outgoingEmails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one outgoing email record (Outgoingemail) by id.',
	},
	'outgoingEmails.list': {
		riskLevel: 'read',
		description:
			'List outgoing email records (Outgoingemail). Fields include datesent, memo, html, delete, from, to, cc, subject, likely_cause, changeseq.',
	},
	'outgoingQueue.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Send (or resend) queued outgoing messages: the body is the list of outgoing message ids (`ids`). It sends (or resends) the queued outgoing messages with these ids.',
	},
	'outgoingQueue.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one outgoing message record (Outgoing) by id.',
	},
	'outgoingQueue.get': {
		riskLevel: 'read',
		description: 'Get one outgoing message record (Outgoing) by id.',
	},
	'outgoingQueue.list': {
		riskLevel: 'read',
		description:
			'List outgoing message records (Outgoing). Page with pageinate, page_size and page_no; count caps the records returned. Halo answers HTTP 500 unless the list is paged, so pageinate is required (live).',
	},
	'pdfTemplates.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update pdf template records (PdfTemplate). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, type, description, orientation, margin, default_mainhtml, default_subhtml, default_subhtml2.",
	},
	'pdfTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one pdf template record (PdfTemplate) by id.',
	},
	'pdfTemplates.get': {
		riskLevel: 'read',
		description:
			'Get one pdf template record (PdfTemplate) by id. Fields include guid, intent, name, type, description, orientation, margin, default_mainhtml, default_subhtml, default_subhtml2.',
	},
	'pdfTemplates.list': {
		riskLevel: 'read',
		description:
			'List pdf template records (PdfTemplate). Fields include guid, intent, name, type, description, orientation, margin, default_mainhtml, default_subhtml, default_subhtml2.',
	},
	'popupNotes.list': {
		riskLevel: 'read',
		description: 'List popup note records (PopupNote).',
	},
	'priorities.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update priority records (Priority). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Ticket priorities. Fields include slaid, sla_guid, priorityid, name, fixtime, fixunits, enterslaexcuse, enterslaresolutionbreachcode, responsetime, responseunits.",
	},
	'priorities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one priority record (Priority) by id.',
	},
	'priorities.get': {
		riskLevel: 'read',
		description:
			'Get one priority record (Priority) by id. Ticket priorities. Fields include slaid, sla_guid, priorityid, name, fixtime, fixunits, enterslaexcuse, enterslaresolutionbreachcode, responsetime, responseunits.',
	},
	'priorities.list': {
		riskLevel: 'read',
		description:
			'List priority records (Priority). Ticket priorities. Fields include slaid, sla_guid, priorityid, name, fixtime, fixunits, enterslaexcuse, enterslaresolutionbreachcode, responsetime, responseunits.',
	},
	'productBranches.list': {
		riskLevel: 'read',
		description: 'List product branch records (ProductBranch).',
	},
	'productComponents.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update product component records (ProductComponent). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, product_id, product_name.",
	},
	'productComponents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one product component record (ProductComponent) by id.',
	},
	'productComponents.get': {
		riskLevel: 'read',
		description:
			'Get one product component record (ProductComponent) by id. Fields include name, product_id, product_name.',
	},
	'productComponents.list': {
		riskLevel: 'read',
		description:
			'List product component records (ProductComponent). Fields include name, product_id, product_name.',
	},
	'products.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update product records (Product). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, third_party_id, release_count, logo, new_icon, release_emails, components, third_party_name, third_party_url, devops_project.",
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one product record (Product) by id.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get one product record (Product) by id. Fields include name, third_party_id, release_count, logo, new_icon, release_emails, components, third_party_name, third_party_url, devops_project.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'List product records (Product). Fields include name, third_party_id, release_count, logo, new_icon, release_emails, components, third_party_name, third_party_url, devops_project.',
	},
	'projects.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update project records (Projects). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Projects are tickets of a project type, with their own tasks. Fields include dateoccurred, summary, details, status_id, status_name, tickettype_id, tickettype_name, sla_id, sla_name, priority_id. Halo runs the rules and notifications on save, and the body can send the user an acknowledgement (sendack) or invitations (invite_emaillist).",
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one project record (Projects) by id.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Get one project record (Projects) by id. Projects are tickets of a project type, with their own tasks. Fields include dateoccurred, summary, details, status_id, status_name, tickettype_id, tickettype_name, sla_id, sla_name, priority_id.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List project records (Projects). Projects are tickets of a project type, with their own tasks. Fields include page_no, page_size, record_count, tickets, columns_id, columns_tilehtml, columns_dashboard_id, columns_cardhtml, columns_calendar_event_title, columns. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'purchaseOrders.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update purchase order records (PurchaseOrder). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Purchase orders record what is ordered from suppliers. Fields include customfields, use, title, ticket_id, status, po_ref, date, datesent, carriage_desc, carriage_price. Starting an approval process emails the approvers (new_approvalprocess_email and the other new_approvalprocess_* fields), and the body can set the approval status.",
	},
	'purchaseOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one purchase order record (PurchaseOrder) by id.',
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description:
			'Get one purchase order record (PurchaseOrder) by id. Purchase orders record what is ordered from suppliers. Fields include customfields, use, title, ticket_id, status, po_ref, date, datesent, carriage_desc, carriage_price.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'List purchase order records (PurchaseOrder). Purchase orders record what is ordered from suppliers. Fields include page_no, page_size, record_count, purchaseorders, columns_id, columns_tilehtml, columns. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'qualifications.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update qualification records (Qualification). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, weight, mustmatch, unassigned_if_lb_no_match, load_balance_if_matched, load_balance_if_unmatched, criteria, agents.",
	},
	'qualifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one qualification record (Qualification) by id.',
	},
	'qualifications.get': {
		riskLevel: 'read',
		description:
			'Get one qualification record (Qualification) by id. Fields include guid, intent, name, weight, mustmatch, unassigned_if_lb_no_match, load_balance_if_matched, load_balance_if_unmatched, criteria, agents.',
	},
	'qualifications.list': {
		riskLevel: 'read',
		description:
			'List qualification records (Qualification). Fields include guid, intent, name, weight, mustmatch, unassigned_if_lb_no_match, load_balance_if_matched, load_balance_if_unmatched, criteria, agents.',
	},
	'quotations.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create new or update existing Quotations. To create a Quotation, send a POST request without an id in the request body. To update an existing Quotation, include its id. The request body is always an array, even for a single Quotation. Note: Sending lines replaces every existing line. A line left out of the array is deleted, and a value left out of a line is cleared. To update a line, send all lines of the Quotation with all of their values, including id on existing lines. To add a line, include it with "id": 0 or without id. Every line must include isgroupdesc, even where the line is not a group; send false unless the line is a group. Omitting isgroupdesc returns 500 Internal Server Error. Pass the array as `records`. Starting an approval process emails the approvers (new_approvalprocess_email and the other new_approvalprocess_* fields), and the body can record the customer\'s approval.',
	},
	'quotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Quotation in Halo. Use this endpoint to delete one specific Quotation from Halo by appending that Quotation’s ID to the request URL. Note: Deleting a Quotation permanently deletes its PDF attachment. This cannot be undone. Linked Sales Orders and Tickets are not deleted. If successful, returns 200 OK and the deleted Quotation, in the same format as GET /api/Quotation/{id}. No field confirms the deletion; a subsequent GET for the Quotation returns 404 Not Found. Note: Deletion fails with 400 Bad Request if the Quotation does not exist (not 404).',
	},
	'quotations.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a Quotation in Halo. Use this endpoint to retrieve all information on one specific Quotation in Halo by appending that Quotation’s ID to the request URL.',
	},
	'quotations.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Quotations in Halo. Use this endpoint to retrieve a list of Quotations in Halo. Note: By default, the list is sorted by date, newest first. count limits the number returned. To paginate, send pageinate, page_size and page_no together; paginated results are sorted by id. record_count shows the number returned, or the total number of matching Quotations when paginating.',
	},
	'recurringInvoices.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Recurring Invoice in Halo or update an existing one. To create a Recurring Invoice, send a POST request without an id in the request body. To update an existing Recurring Invoice, include its id. The request body is always an array, even for a single Recurring Invoice. Note: client_id is required for creating. id is the only required field for updating, and omitted fields keep their current values. Recurring Invoice id values are always negative integers. The ID can be found in the URL when viewing the Recurring Invoice in Halo. lines are set when creating. To update or add to the lines of an existing Recurring Invoice, use /UpdateLines instead. Returns the created or updated Recurring Invoice as a single object, in the same format as GET /api/RecurringInvoice/{id}, with the differences below. Pass the array as `records`. The body can email the invoices it generates (_sendmassinvoice) or turn on reminders.',
	},
	'recurringInvoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Recurring Invoice in Halo. Use this endpoint to delete one specific Recurring Invoice from Halo by appending that Recurring Invoice’s ID to the request URL. Note: Deleting a Recurring Invoice that does not exist returns 400 Bad Request, not 404 Not Found. If successful, returns 200 OK and the deleted Recurring Invoice, in the same format as GET /api/RecurringInvoice/{id} with includedetails=true. No field confirms the deletion; a subsequent GET for the Recurring Invoice returns 404 Not Found.',
	},
	'recurringInvoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a Recurring Invoice in Halo. Use this endpoint to retrieve all information on one specific Recurring Invoice in Halo by appending that Recurring Invoice’s ID to the request URL. Note: A Recurring Invoice ID is always a negative integer. This endpoint is for Recurring Invoices, not Invoices.',
	},
	'recurringInvoices.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Recurring Invoices in Halo. Use this endpoint to retrieve a list of Recurring Invoices in Halo. Note: The response is not paginated by default, and record_count is the number returned. To paginate, send pageinate, page_size and page_no together. record_count then becomes the total number of matching Recurring Invoices. To limit the number returned without paginating, use count. The response includes disabled Recurring Invoices disabled is true).',
	},
	'recurringInvoices.updateLines': {
		riskLevel: 'destructive',
		description:
			'Update Recurring Invoice lines in Halo. Use this endpoint to add or update lines on a Recurring Invoice without posting the whole lines array. To update a line, send its id and the Recurring Invoice’s ihid. To create a line, send ihid and omit id. The request body is always an array, even for a single line. Note: Lines not sent are unchanged, and omitted fields on a line keep their values. Recurring Invoice IDs are always negative integers; in the Halo UI, the ID is in the URL when viewing the Recurring Invoice. A new line without _itemid uses the Generic Item, and item_longdescription copies item_shortdescription. Sending the same new line twice creates two lines. Pass the array as `records`. The body can email the invoices it generates (_sendmassinvoice) or turn on reminders.',
	},
	'recurringItems.list': {
		riskLevel: 'read',
		description: 'List recurring item records (RecurringItem).',
	},
	'releaseNoteGroups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update release note group records (ReleaseNoteGroup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, releasenote, releasenotes.",
	},
	'releaseNoteGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one release note group record (ReleaseNoteGroup) by id.',
	},
	'releaseNoteGroups.get': {
		riskLevel: 'read',
		description:
			'Get one release note group record (ReleaseNoteGroup) by id. Fields include name, releasenote, releasenotes.',
	},
	'releaseNoteGroups.list': {
		riskLevel: 'read',
		description:
			'List release note group records (ReleaseNoteGroup). Fields include name, releasenote, releasenotes.',
	},
	'releaseTypes.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update release type records (ReleaseType). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, releasenoteset, template_id, template_name, spotlight_template_id, spotlight_template_name.",
	},
	'releaseTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one release type record (ReleaseType) by id.',
	},
	'releaseTypes.get': {
		riskLevel: 'read',
		description:
			'Get one release type record (ReleaseType) by id. Fields include name, releasenoteset, template_id, template_name, spotlight_template_id, spotlight_template_name.',
	},
	'releaseTypes.list': {
		riskLevel: 'read',
		description:
			'List release type records (ReleaseType). Fields include name, releasenoteset, template_id, template_name, spotlight_template_id, spotlight_template_name.',
	},
	'releases.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update release records (Release). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, name_expanded, releasetype_id, releasetype_name, branch_id, branch_name, whoreleased_id, builddate, targetdate, releasedate. The body can send the release emails (send_release1_email to send_release3_email).",
	},
	'releases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one release record (Release) by id.',
	},
	'releases.get': {
		riskLevel: 'read',
		description:
			'Get one release record (Release) by id. Fields include name, name_expanded, releasetype_id, releasetype_name, branch_id, branch_name, whoreleased_id, builddate, targetdate, releasedate.',
	},
	'releases.list': {
		riskLevel: 'read',
		description:
			'List release records (Release). Fields include name, name_expanded, releasetype_id, releasetype_name, branch_id, branch_name, whoreleased_id, builddate, targetdate, releasedate. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'remoteSessionTeams.list': {
		riskLevel: 'read',
		description: 'List remote session teams records (RemoteSessionTeams).',
	},
	'remoteSessions.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update remote session records (RemoteSession). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include thirdpartyid, ticket_id, actionnumber, calllogid, customername, sitename, username, emailaddress, sessionstate, sessionfinished. It starts a remote support session record that can connect an agent to the user's device.",
	},
	'remoteSessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one remote session record (RemoteSession) by id.',
	},
	'remoteSessions.get': {
		riskLevel: 'read',
		description:
			'Get one remote session record (RemoteSession) by id. Fields include thirdpartyid, ticket_id, actionnumber, calllogid, customername, sitename, username, emailaddress, sessionstate, sessionfinished.',
	},
	'remoteSessions.list': {
		riskLevel: 'read',
		description:
			'List remote session records (RemoteSession). Fields include thirdpartyid, ticket_id, actionnumber, calllogid, customername, sitename, username, emailaddress, sessionstate, sessionfinished. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'reports.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Report or update an existing one. To create a Report, send a POST request without an id in the request body. To update an existing Report, include its id. The request body is always an array, even for a single Report. Note: No fields are required when creating. When updating, id is the only required field, and any fields omitted from an update retain their current values. Returns the created or updated Report as a single object, in the same format as GET /api/Report/{id}. Halo returns 201 Created for both create and update. - A create response omits filters, group_id and group_name, and adds permissions_agent. - With _loadreportonly set to true, the response also returns the Report’s data in report.rows and report.table_html, and report.loaded is true. Pass the array as `records`. It can publish the report (is_published, publish_type) with an access token anyone holding the link can use (report_access_token), and changes which agents and users can see it.',
	},
	'reports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Report in Halo. Use this endpoint to delete one specific Report from Halo by appending that Report’s ID to the request URL. Note: Deleting a Report that does not exist returns 400 Bad Request, not 404 Not Found. If successful, returns 200 OK and the Report as it was before deletion, in the same format as GET /api/Report/{id}. No field confirms the deletion; a subsequent GET for the Report returns 404 Not Found.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a Report in Halo. Use this endpoint to retrieve all information on one specific Report in Halo by appending that Report’s ID to the request URL.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Reports in Halo. Use this endpoint to retrieve a list of Reports in Halo. Note: By default, the response returns the first 50 Reports, sorted by name, and record_count shows the number returned. To retrieve all Reports, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Reports, and results are sorted by ID.',
	},
	'roles.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update role records (Roles). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include intent, chargerates, id_int, notes, teams, departments, clients, tickettypes, assetfields, unamecustomfields. It changes the permissions of every agent who holds the role.",
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one role record (Roles) by id.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Get one role record (Roles) by id. Fields include intent, chargerates, id_int, notes, teams, departments, clients, tickettypes, assetfields, unamecustomfields.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'List role records (Roles). Fields include intent, chargerates, id_int, notes, teams, departments, clients, tickettypes, assetfields, unamecustomfields.',
	},
	'salesMailboxes.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update sales mailbox records (SalesMailbox). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include type, name, tenantid, applicationid, halointegrator_enabled, halointegrator_lastsync, halointegrator_lasterror, redirect_uri, mailboxes, authorized. It stores the mailbox's OAuth client secret and access and refresh tokens.",
	},
	'salesMailboxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one sales mailbox record (SalesMailbox) by id.',
	},
	'salesMailboxes.get': {
		riskLevel: 'read',
		description:
			'Get one sales mailbox record (SalesMailbox) by id. Fields include type, name, tenantid, applicationid, halointegrator_enabled, halointegrator_lastsync, halointegrator_lasterror, redirect_uri, mailboxes, authorized.',
	},
	'salesMailboxes.list': {
		riskLevel: 'read',
		description:
			'List sales mailbox records (SalesMailbox). Fields include type, name, tenantid, applicationid, halointegrator_enabled, halointegrator_lastsync, halointegrator_lasterror, redirect_uri, mailboxes, authorized.',
	},
	'salesOrders.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update sales order records (SalesOrder). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Sales orders record what a client ordered. Fields include customfields, use, title, ticket_id, user_id, user_name, site_id, site_name, client_id, client_name.",
	},
	'salesOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one sales order record (SalesOrder) by id.',
	},
	'salesOrders.get': {
		riskLevel: 'read',
		description:
			'Get one sales order record (SalesOrder) by id. Sales orders record what a client ordered. Fields include customfields, use, title, ticket_id, user_id, user_name, site_id, site_name, client_id, client_name.',
	},
	'salesOrders.list': {
		riskLevel: 'read',
		description:
			'List sales order records (SalesOrder). Sales orders record what a client ordered. Fields include page_no, page_size, record_count, salesorders, columns_id, columns_tilehtml, columns. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'schedules.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update schedule records (Schedule). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include startdate, enddate, subject, hours, dailyrecurrencepattern, dailyrecurrencedays, weeklyrecurrenceweeks, endafteramount, rangeofrecurrence, requesttype.",
	},
	'schedules.get': {
		riskLevel: 'read',
		description:
			'Get one schedule record (Schedule) by id. Fields include startdate, enddate, subject, hours, dailyrecurrencepattern, dailyrecurrencedays, weeklyrecurrenceweeks, endafteramount, rangeofrecurrence, requesttype.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description:
			'List schedule records (Schedule). Fields include startdate, enddate, subject, hours, dailyrecurrencepattern, dailyrecurrencedays, weeklyrecurrenceweeks, endafteramount, rangeofrecurrence, requesttype.',
	},
	'serviceCategories.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update service category records (ServiceCategory). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, userlevel, seq, important, icon, new_icon, summary, parent_id. It changes which end users see the category's services in the portal (user_access, group_user_access).",
	},
	'serviceCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one service category record (ServiceCategory) by id.',
	},
	'serviceCategories.get': {
		riskLevel: 'read',
		description:
			'Get one service category record (ServiceCategory) by id. Fields include guid, intent, name, userlevel, seq, important, icon, new_icon, summary, parent_id.',
	},
	'serviceCategories.list': {
		riskLevel: 'read',
		description:
			'List service category records (ServiceCategory). Fields include guid, intent, name, userlevel, seq, important, icon, new_icon, summary, parent_id.',
	},
	'serviceRequestDetails.get': {
		riskLevel: 'read',
		description:
			'Get one service request details record (ServiceRequestDetails) by id.',
	},
	'serviceRequestDetails.list': {
		riskLevel: 'read',
		description:
			'List service request details records (ServiceRequestDetails).',
	},
	'serviceRestrictions.list': {
		riskLevel: 'read',
		description: 'List service restriction records (ServiceRestriction).',
	},
	'serviceStatuses.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update service status records (ServiceStatus). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include timestamp, end_date, status, message_internal, message_public, ticket_id, who, lastcheck, lastok, lastfailed. message_public is shown to end users on the portal's service status page.",
	},
	'serviceStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one service status record (ServiceStatus) by id.',
	},
	'serviceStatuses.get': {
		riskLevel: 'read',
		description:
			'Get one service status record (ServiceStatus) by id. Fields include timestamp, end_date, status, message_internal, message_public, ticket_id, who, lastcheck, lastok, lastfailed.',
	},
	'serviceStatuses.list': {
		riskLevel: 'read',
		description:
			'List service status records (ServiceStatus). Fields include timestamp, end_date, status, message_internal, message_public, ticket_id, who, lastcheck, lastok, lastfailed. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'services.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update service records (Service). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include sendemailtype, email_subscriber_count, guid, intent, name, display_name, summary, sequence, showinusercatalog, showintechcatalog. The body can email the service's subscribers (send_service_email) or text them.",
	},
	'services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one service record (Service) by id.',
	},
	'services.get': {
		riskLevel: 'read',
		description:
			'Get one service record (Service) by id. Fields include sendemailtype, email_subscriber_count, guid, intent, name, display_name, summary, sequence, showinusercatalog, showintechcatalog.',
	},
	'services.list': {
		riskLevel: 'read',
		description:
			'List service records (Service). Fields include page_no, page_size, record_count, services. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'sites.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update a Site in Halo To create a Site, send a POST request without an id in the request body. To update an existing Site, include its id. The request body is always an array, even for a single Site. Note: Fields that are left out of the request keep their current values. Halo creates a General User with each new Site. Unless they are set in the request, a new Site uses its Client’s colour and tax codes. Returns the created or updated Site as a single object, in the same format as GET /api/Site/{id}, with these differences: - Both responses include users_update, which holds the Site’s General User. - The create response does not include client, client_name, clientsite_name, colour or maincontact_name, and only includes delivery_address and fields when they are sent. - Dates set by the request are returned in UTC with a Z. Pass the array as `records`. The body can send the new site contact a welcome email (newsite_sendwelcomeemail), store a remote-access password (teamviewerpassword) and delete the site's contacts (delete_site_contacts).",
	},
	'sites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Site in Halo. Use this endpoint to delete one specific Site from Halo by appending that Site’s ID to the request URL. Note: Deleting a Site permanently deletes its Users. This cannot be undone. If it is the Client’s last Site, the Client cannot be selected when logging a Ticket until a new Site is added. If successful, returns 200 OK and the Site as it was before deletion, in the same format as GET /api/Site/{id}. The response contains no field confirming the deletion. A subsequent GET request for the Site returns 404 Not Found. Note: A Site cannot be deleted while Tickets or Assets are assigned to it. The request returns 400 Bad Request with a message stating what needs to be moved. A DELETE request for a Site that does not exist returns 500 Internal Server Error, not 404.',
	},
	'sites.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a Site in Halo. Use this endpoint to retrieve all information on one specific Site in Halo by appending that Site’s ID to the request URL. Note: The response includes the Site’s Client as a nested client object. It is left out of the example. For the Client’s fields, see GET /api/Client/{id}.',
	},
	'sites.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Sites in Halo A GET request to this endpoint will return a list of all Sites in Halo. Note: By default, the response returns the first 50 active Sites, sorted by name, and record_count shows the number returned. To retrieve all Sites, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Sites, and results are sorted by ID. The response includes Halo’s default Unknown Site (ID 1). The list returns fewer fields than GET /api/Site/{id}. For example, it does not include slastupdate or the Site’s custom fields.',
	},
	'slas.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update SLA records (SLA). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). SLAs set response and resolution targets for tickets. Fields include guid, intent, name, hoursaretechslocaltime, workday_id, workday_guid, responsereset, autoreleaseoption, workdays, priorities.",
	},
	'slas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one SLA record (SLA) by id.',
	},
	'slas.get': {
		riskLevel: 'read',
		description:
			'Get one SLA record (SLA) by id. SLAs set response and resolution targets for tickets. Fields include guid, intent, name, hoursaretechslocaltime, workday_id, workday_guid, responsereset, autoreleaseoption, workdays, priorities.',
	},
	'slas.list': {
		riskLevel: 'read',
		description:
			'List SLA records (SLA). SLAs set response and resolution targets for tickets. Fields include guid, intent, name, hoursaretechslocaltime, workday_id, workday_guid, responsereset, autoreleaseoption, workdays, priorities.',
	},
	'softwareLicenceRoles.list': {
		riskLevel: 'read',
		description: 'List software licence role records (SoftwareLicenceRole).',
	},
	'softwareLicences.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a new Licence/Subscription or update an existing one. To create a Licence/Subscription, send a POST request without an id in the request body. To update an existing Licence/Subscription, include its id. The request body is always an array, even for a single Licence/Subscription. Note: When creating a Licence/Subscription, name and client_id are the only required fields. When updating, id is the only required field, and any fields omitted from an update retain their current values. Both Licences and Subscriptions are created and accessed through this endpoint. For the difference between the two in Halo, see the guide: Licences/Subscriptions Overview. Returns the created or updated Licence/Subscription as a single object, in the same format as GET /api/SoftwareLicence/{id}. Halo returns 201 Created for both create and update. - A create response may not include client_name. Pass the array as `records`. `deleted` removes the licence.',
	},
	'softwareLicences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Licence/Subscription in Halo. Use this endpoint to delete one specific Licence/Subscription from Halo by appending that Licence/Subscription’s ID to the request URL. Note: Deleting a Licence/Subscription is permanent and cannot be undone. A Licence/Subscription assigned to Users is still deleted, and the Licence count for those Users reduces to 0; Halo does not validate this. If successful, returns 200 OK and the deleted Licence/Subscription, in the same format as GET /api/SoftwareLicence/{id}, with these differences: - deleted is true and is_active is false - licences_in_use, licences_in_use_user and licences_available are returned A subsequent GET request returns 404 Not Found. Note: Deletion fails with 400 Bad Request if the Licence/Subscription is linked to a Recurring Invoice, or does not exist (not 404).',
	},
	'softwareLicences.get': {
		riskLevel: 'read',
		description:
			'Retrieve one Licence/Subscription in Halo. Use this endpoint to retrieve one specific Licence/Subscription in Halo by appending that Licence/Subscription’s ID to the request URL. Note: Both Licences and Subscriptions are returned by this endpoint; type is 0 for a Licence and 1 for a Subscription. For the difference between the two, see the guide: Licences/Subscriptions Overview. Note on fractional counts: Halo supports fractional Licence and Subscription allocations, for example 1.5. count, licences_in_use, licences_in_use_user and licences_available can return non-whole values and are returned as doubles.',
	},
	'softwareLicences.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Licences and Subscriptions in Halo. Use this endpoint to retrieve a list of Licences and Subscriptions in Halo. Note: Both Licences and Subscriptions are returned by this endpoint. For the difference between the two in Halo, see the guide: Licences/Subscriptions Overview. Note: By default, the response returns all active Licences and Subscriptions, sorted by ID, and record_count shows the number returned. To limit the number returned, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Licences and Subscriptions. Note on fractional counts: Halo supports fractional Licence and seat allocations, for example 1.5. count can return non-whole values and is returned as a double.',
	},
	'statuses.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update status records (Status). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Ticket statuses. Fields include guid, intent, name, shortname, type, sequence, colour, slaaction, ticket_count, showonquickchange.",
	},
	'statuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one status record (Status) by id.',
	},
	'statuses.get': {
		riskLevel: 'read',
		description:
			'Get one status record (Status) by id. Ticket statuses. Fields include guid, intent, name, shortname, type, sequence, colour, slaaction, ticket_count, showonquickchange.',
	},
	'statuses.list': {
		riskLevel: 'read',
		description:
			'List status records (Status). Ticket statuses. Fields include guid, intent, name, shortname, type, sequence, colour, slaaction, ticket_count, showonquickchange.',
	},
	'supplierContracts.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update supplier contract records (SupplierContract). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include started, expired, ref, contract_description, supplier_id, supplier_name, contact_1, contact_2, contact_3, sla_id.",
	},
	'supplierContracts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one supplier contract record (SupplierContract) by id.',
	},
	'supplierContracts.get': {
		riskLevel: 'read',
		description:
			'Get one supplier contract record (SupplierContract) by id. Fields include started, expired, ref, contract_description, supplier_id, supplier_name, contact_1, contact_2, contact_3, sla_id.',
	},
	'supplierContracts.list': {
		riskLevel: 'read',
		description:
			'List supplier contract records (SupplierContract). Fields include page_no, page_size, record_count, contracts, columns_id, columns_tilehtml, columns. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'suppliers.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create a new Supplier or update an existing one To create a Supplier, send a POST request without an id in the request body. To update an existing Supplier, include its id. The request body is always an array, even for a single Supplier. Note: When creating a Supplier, name is the only required field. When updating, id is the only required field, and any fields omitted from an update retain their current values. Returns the created or updated Supplier as a single object, in the same format as GET /api/Supplier/{id}, with these differences: - A create response does not include toplevel_name or contract_count. - An update response does not include customfields. Their values are kept; use GET /api/Supplier/{id} to see them. Pass the array as `records`. It stores the supplier's credentials (portal and service desk passwords, API client secret, Jira and ServiceNow keys and webhook secrets) and can give it API access (allow_api_access).",
	},
	'suppliers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Supplier in Halo. Use this endpoint to delete one specific Supplier from Halo by appending that Supplier’s ID to the request URL. Note: If there are entities linked to that Supplier, such as Tickets, deletion will be prohibited and a 400 will be returned. Deleting a Supplier permanently deletes its Users and agreements. This cannot be undone. If successful, returns 200 OK and the deleted Supplier, in the same format as GET /api/Supplier/{id}. No field confirms the deletion; a subsequent GET for the Supplier returns 404 Not Found. Note: Deletion fails with 400 Bad Request if the Supplier has linked records, such as Tickets, or does not exist (not 404).',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific Supplier in Halo. Use this endpoint to retrieve all information on one specific Supplier in Halo by appending that Supplier’s ID to the request URL.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Suppliers in Halo. Use this endpoint to retrieve a list of Suppliers in Halo. Note: By default, the response returns the first 50 active Suppliers, sorted by name, with record_count showing the number returned. To retrieve more, use count, or paginate with pageinate, page_size and page_no together. Paginated results are sorted by ID, and record_count shows the total.',
	},
	'tags.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update tag records (Tags). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include text, add_to_kbid, add_to_ctid, add_to_stid, add_to_stdid, type.",
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one tag record (Tags) by id.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Get one tag record (Tags) by id. Fields include text, add_to_kbid, add_to_ctid, add_to_stid, add_to_stdid, type.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List tag records (Tags). Fields include text, add_to_kbid, add_to_ctid, add_to_stid, add_to_stdid, type.',
	},
	'taxes.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update tax records (Tax). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, code, value, thirdparty_tax_rates, xero_tenant_id, xero_tenant_name, third_party_desc, is_composite, linked_rates, xerotaxrate.",
	},
	'taxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one tax record (Tax) by id.',
	},
	'taxes.get': {
		riskLevel: 'read',
		description:
			'Get one tax record (Tax) by id. Fields include name, code, value, thirdparty_tax_rates, xero_tenant_id, xero_tenant_name, third_party_desc, is_composite, linked_rates, xerotaxrate.',
	},
	'taxes.list': {
		riskLevel: 'read',
		description:
			'List tax records (Tax). Fields include name, code, value, thirdparty_tax_rates, xero_tenant_id, xero_tenant_name, third_party_desc, is_composite, linked_rates, xerotaxrate.',
	},
	'teams.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create a new Team or update an existing one. To create a Team, send a POST request without an id in the request body. To update an existing Team, include its id. The request body is always an array, even for a single Team. Note: When creating a Team, name is the only required field. When updating, id is the only required field, and any fields omitted from an update retain their current values. agents is replaced in full when sent, and agents[].id changes each time. Returns the created or updated Team as a single object, in the same format as GET /api/Team/{id} with includedetails=true. Halo returns 201 Created for both create and update. Pass the array as `records`. It changes the team's members, and so which tickets they can see and are assigned.",
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Team in Halo. Use this endpoint to delete one specific Team from Halo by appending that Team’s ID to the request URL. Note: Deletion fails with 400 Bad Request if the Team has Tickets assigned, or does not exist (not 404). If successful, returns 200 OK and the deleted Team, in the same format as GET /api/Team/{id}, except that related data such as agents is not returned. No field confirms the deletion; a subsequent GET for the Team returns 404 Not Found.',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a Team in Halo. Use this endpoint to retrieve all information on one specific Team in Halo by appending that Team’s ID to the request URL.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Teams in Halo. Use this endpoint to retrieve a list of Teams in Halo. Note: By default, the response returns all active Teams as an array, sorted by sequence, without record_count. count and pagination parameters have no effect.',
	},
	'templates.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update template records (Template). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include projecttimebudget, projectmoneybudget, guid, intent, name, type, domain, group_id, restriction_type, restrictto_department_id. A template saved with _sendnow sends its email now.",
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one template record (Template) by id.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Get one template record (Template) by id. Fields include projecttimebudget, projectmoneybudget, guid, intent, name, type, domain, group_id, restriction_type, restrictto_department_id.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'List template records (Template). Fields include projecttimebudget, projectmoneybudget, guid, intent, name, type, domain, group_id, restriction_type, restrictto_department_id. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'ticketApprovals.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update ticket approval records (TicketApproval). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include ticket_id, purchase_order_id, purchase_order_ref, quote_id, quote_ref, startdate_timezone, startdate_with_timezone, targetdate_timezone, targetdate_with_timezone, invoice_id. It records an approval decision, which moves the ticket on and notifies the people involved.",
	},
	'ticketApprovals.get': {
		riskLevel: 'read',
		description:
			'Get one ticket approval record (TicketApproval) by id. Fields include ticket_id, purchase_order_id, purchase_order_ref, quote_id, quote_ref, startdate_timezone, startdate_with_timezone, targetdate_timezone, targetdate_with_timezone, invoice_id. An approval is keyed by its ticket id and seq: pass the ticket id as id (live: 400 "Seq not specified" without seq).',
	},
	'ticketApprovals.list': {
		riskLevel: 'read',
		description:
			'List ticket approval records (TicketApproval). Fields include ticket_id, purchase_order_id, purchase_order_ref, quote_id, quote_ref, startdate_timezone, startdate_with_timezone, targetdate_timezone, targetdate_with_timezone, invoice_id.',
	},
	'ticketAreas.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update ticket area records (TicketArea). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, sequence, entity_singular, entity_plural, icon, default_filter_id, default_filter_name, default_view.",
	},
	'ticketAreas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one ticket area record (TicketArea) by id.',
	},
	'ticketAreas.get': {
		riskLevel: 'read',
		description:
			'Get one ticket area record (TicketArea) by id. Fields include guid, intent, name, sequence, entity_singular, entity_plural, icon, default_filter_id, default_filter_name, default_view.',
	},
	'ticketAreas.list': {
		riskLevel: 'read',
		description:
			'List ticket area records (TicketArea). Fields include guid, intent, name, sequence, entity_singular, entity_plural, icon, default_filter_id, default_filter_name, default_view.',
	},
	'ticketForecasts.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update ticket time forecast records (FaultsForecasting). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include agent_id, ticket_id, date, hours.",
	},
	'ticketForecasts.get': {
		riskLevel: 'read',
		description:
			'Get one ticket time forecast record (FaultsForecasting) by id. Fields include agent_id, ticket_id, date, hours.',
	},
	'ticketRules.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update ticket rule records (TicketRules). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, precedence, use, stopmatching, new_agent_id, new_agent_name, new_agent_thirdparty_id, new_team.",
	},
	'ticketRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one ticket rule record (TicketRules) by id.',
	},
	'ticketRules.get': {
		riskLevel: 'read',
		description:
			'Get one ticket rule record (TicketRules) by id. Fields include guid, intent, name, precedence, use, stopmatching, new_agent_id, new_agent_name, new_agent_thirdparty_id, new_team.',
	},
	'ticketRules.list': {
		riskLevel: 'read',
		description:
			'List ticket rule records (TicketRules). Fields include guid, intent, name, precedence, use, stopmatching, new_agent_id, new_agent_name, new_agent_thirdparty_id, new_team.',
	},
	'ticketTypeFields.list': {
		riskLevel: 'read',
		description:
			'List ticket type field records (TicketTypeField). Fields include copytochildonupdate, rtid, usage, fieldid, fieldguid, seq, tableid, tableguid, groupid, groupguid.',
	},
	'ticketTypeGroups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update ticket type group records (TicketTypeGroup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, fields.",
	},
	'ticketTypeGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one ticket type group record (TicketTypeGroup) by id.',
	},
	'ticketTypeGroups.get': {
		riskLevel: 'read',
		description:
			'Get one ticket type group record (TicketTypeGroup) by id. Fields include guid, intent, name, fields.',
	},
	'ticketTypeGroups.list': {
		riskLevel: 'read',
		description:
			'List ticket type group records (TicketTypeGroup). Fields include guid, intent, name, fields.',
	},
	'ticketTypes.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create or update Ticket Types in Halo. To create a Ticket Type, send a POST request without an id in the request body. To update an existing Ticket Type, include its id. The request body is always an array, even for a single Ticket Type. Note: When creating a Ticket Type, the fields marked Required if creating in the body parameters must be included. When updating, id is the only required field, any fields omitted from an update retain their current values. Returns the created or updated Ticket Type as a single object, in the same format as GET /api/TicketType/{id}. - Halo returns 201 Created for both create and update. - Use fieldid to identify fields. - Boolean fields with a value of false, such as agentscanselect, may be omitted from the response. - See GET /api/TicketType/{id} for Ticket Type client restrictions. Pass the array as `records`. It can let anyone log tickets of this type without signing in (allow_anonymous_logging, anonymouscanlog) and changes which end-user roles can use it (enduser_role_ids).',
	},
	'ticketTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Ticket Type in Halo. Use this endpoint to delete one specific Ticket Type from Halo by appending that Ticket Type’s ID to the request URL. Note: Deletion fails with 400 Bad Request if the Ticket Type has Tickets assigned to it, or does not exist (not 404 Not Found). If successful, returns 200 OK and the deleted Ticket Type, in the same format as GET /api/TicketType/{id}. No field confirms the deletion; a subsequent GET for the Ticket Type returns 404 Not Found.',
	},
	'ticketTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific Ticket Type in Halo. Use this endpoint to retrieve one specific Ticket Type in Halo by appending that Ticket Type’s ID to the request URL.',
	},
	'ticketTypes.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Ticket Types in Halo. Use this endpoint to retrieve a list of Ticket Types in Halo. Note: Responses from this endpoint do not paginate; all Ticket Types are returned, sorted by sequence, then name. The response is an array without record_count.',
	},
	'tickets.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			'Create a completely new Ticket or update an existing one. To create a ticket, send a POST request without an id in the request body. To update an existing ticket, include its id. The request body is always an array, even for a single ticket. Note: When updating, any fields you leave out keep their current values. If you send [{}] and the default ticket type has no mandatory fields, Halo creates a ticket using that ticket type’s defaults. Returns the created or updated ticket as a single object, in the same format as GET /api/Tickets/{id}. - Fields Halo fills in on save, such as defaults from the ticket type and the calculated SLA dates, are included in the response. - "isnew" is true when the request created a ticket and false when it updated one. Pass the array as `records`. Halo runs the ticket type\'s rules and notifications on save, and the body can send the user an acknowledgement (sendack), invitations (invite_emaillist) or an SMS.',
	},
	'tickets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific Ticket in Halo. Use this endpoint to delete one specific Ticket from Halo by appending that Ticket’s ID to the request URL. Note: When deleting Tickets through the API, it is advisable to have permanent deletion turned off as a failsafe. If successful, returns 200 OK and the deleted Ticket, in the same format as GET /api/Tickets/{id}, with deleted set to true and deleted_date populated. A subsequent GET request for the Ticket returns 404 Not Found. Note: Deletion fails with 400 Bad Request if the Ticket does not exist (not 404).',
	},
	'tickets.get': {
		riskLevel: 'read',
		description:
			"Retrieve a specific Ticket in Halo. Use this endpoint to retrieve one specific Ticket in Halo by appending that Ticket's ID to the request URL.",
	},
	'tickets.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Tickets in Halo. Use this endpoint to retrieve a list of Tickets in Halo. Note: By default, the response returns the first 50 Tickets, sorted by ID in descending order, and record_count shows the number returned. To retrieve all Tickets, use count, or paginate with pageinate, page_size and page_no together. When paginating, record_count shows the total number of Tickets, and the sort order is unchanged. The response includes closed Tickets and Projects.',
	},
	'timesheetEvents.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update timesheet event records (TimesheetEvent). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include event_type, subject, start_date, end_date, timetaken, agent_id, break_type, break_note, shift_apid, ticket_id.",
	},
	'timesheetEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one timesheet event record (TimesheetEvent) by id.',
	},
	'timesheetEvents.get': {
		riskLevel: 'read',
		description:
			'Get one timesheet event record (TimesheetEvent) by id. Fields include event_type, subject, start_date, end_date, timetaken, agent_id, break_type, break_note, shift_apid, ticket_id.',
	},
	'timesheetEvents.list': {
		riskLevel: 'read',
		description:
			'List timesheet event records (TimesheetEvent). Fields include event_type, subject, start_date, end_date, timetaken, agent_id, break_type, break_note, shift_apid, ticket_id.',
	},
	'timesheets.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update timesheet records (Timesheet). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). An agent's timesheet for a day. Fields include agent_id, agent_name, colour, date, start_time, end_time, estimated_start_time, estimated_end_time, target_hours, actual_hours. It can submit, approve or revert the approval of an agent's timesheet (_submitapproval, _approve, _revertapproval), which feeds billing and pay.",
	},
	'timesheets.get': {
		riskLevel: 'read',
		description:
			"Get one timesheet record (Timesheet) by id. An agent's timesheet for a day. Fields include agent_id, agent_name, colour, date, start_time, end_time, estimated_start_time, estimated_end_time, target_hours, actual_hours.",
	},
	'timesheets.list': {
		riskLevel: 'read',
		description:
			"List timesheet records (Timesheet). An agent's timesheet for a day. Fields include agent_id, agent_name, colour, date, start_time, end_time, estimated_start_time, estimated_end_time, target_hours, actual_hours.",
	},
	'timeslots.list': {
		riskLevel: 'read',
		description: 'List timeslot records (Timeslot).',
	},
	'toDos.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update to do records (ToDo). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include ticket_id, done, done_by_id, done_by_name, text, start_date, end_date, actual_start, actual_end, sequence.",
	},
	'toDos.list': {
		riskLevel: 'read',
		description:
			'List to do records (ToDo). Fields include ticket_id, done, done_by_id, done_by_name, text, start_date, end_date, actual_start, actual_end, sequence.',
	},
	'topLevels.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update top level records (TopLevel). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Top levels group clients at the top of Halo's client tree. Fields include toplevel_mailbox_override, guid, intent, name, accounts_override_mailbox, concurrent_lic_limit, parentid, notes, kashflowurl, kashflowusername. It stores a KashFlow password (kashflowpassword) and can delete the agents and users under the top level (delete_agents, delete_users).",
	},
	'topLevels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one top level record (TopLevel) by id.',
	},
	'topLevels.get': {
		riskLevel: 'read',
		description:
			"Get one top level record (TopLevel) by id. Top levels group clients at the top of Halo's client tree. Fields include toplevel_mailbox_override, guid, intent, name, accounts_override_mailbox, concurrent_lic_limit, parentid, notes, kashflowurl, kashflowusername.",
	},
	'topLevels.list': {
		riskLevel: 'read',
		description:
			"List top level records (TopLevel). Top levels group clients at the top of Halo's client tree. Fields include toplevel_mailbox_override, guid, intent, name, accounts_override_mailbox, concurrent_lic_limit, parentid, notes, kashflowurl, kashflowusername. Page with pageinate, page_size and page_no; count caps the records returned.",
	},
	'userChanges.list': {
		riskLevel: 'read',
		description:
			'List user change records (UserChange). Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'userRoles.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update user role records (UserRoles). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, isimportantcontact2, showmeonly, ischangeapprover2, ispoapprover, web_access_level, canadd, canviewopps, allowviewsitedocs. It changes the permissions of every user who holds the role.",
	},
	'userRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one user role record (UserRoles) by id.',
	},
	'userRoles.get': {
		riskLevel: 'read',
		description:
			'Get one user role record (UserRoles) by id. Fields include guid, intent, isimportantcontact2, showmeonly, ischangeapprover2, ispoapprover, web_access_level, canadd, canviewopps, allowviewsitedocs.',
	},
	'userRoles.list': {
		riskLevel: 'read',
		description:
			'List user role records (UserRoles). Fields include guid, intent, isimportantcontact2, showmeonly, ischangeapprover2, ispoapprover, web_access_level, canadd, canviewopps, allowviewsitedocs.',
	},
	'users.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create a new User or update an existing one To create a User, send a POST request without an id in the request body. To update an existing User, include its id. The request body is always an array, even for a single User. Note: When creating a User, name and site_id are required. When updating, id is the only required field, and omitted fields keep their current values. roles is replaced in full when sent; see Updating arrays. Returns the created or updated User as a single object, in the same format as GET /api/Users/{id}, with one difference: - _isnew is true when the User is created and false when it is updated. Warning: If firstname and surname are not sent, Halo fills them from the first two words of name. Send firstname and surname to set them explicitly. Pass the array as `records`. It can change a user's email (their portal sign-in), portal access and password, and the body can send a welcome email (sendwelcomeemail).",
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific User in Halo. Use this endpoint to delete one specific User from Halo by appending that User’s ID to the request URL. Note: Deletion fails with 400 Bad Request if the User has Tickets or Assets assigned, or does not exist (not 404). If successful, returns 200 OK and the deleted User, in the same format as GET /api/Users/{id}. No field confirms the deletion; a subsequent GET for the User returns 404 Not Found.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieve all information on a User in Halo. Use this endpoint to retrieve all information on one specific User in Halo by appending that User’s ID to the request URL.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of multiple Users A GET request to this endpoint will return a list of all Users in Halo. Note: By default, the response contains the first 50 Users, with no indication that more exist, and record_count shows the number returned. To retrieve more, set count, or send pageinate, page_size and page_no together. With pagination, record_count is the total number of matching Users, and results are sorted by ID. The response includes the General User of every Site, including that of Halo’s default Unknown Site.',
	},
	'viewColumns.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update view column records (ViewColumns). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, tile_html, columns, card_html, calendar_event_title, linked_dashboard_id, use_dashboard, include_children.",
	},
	'viewColumns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one view column record (ViewColumns) by id.',
	},
	'viewColumns.get': {
		riskLevel: 'read',
		description:
			'Get one view column record (ViewColumns) by id. Fields include guid, intent, name, tile_html, columns, card_html, calendar_event_title, linked_dashboard_id, use_dashboard, include_children.',
	},
	'viewColumns.list': {
		riskLevel: 'read',
		description:
			'List view column records (ViewColumns). Fields include guid, intent, name, tile_html, columns, card_html, calendar_event_title, linked_dashboard_id, use_dashboard, include_children.',
	},
	'viewFilters.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update view filter records (ViewFilter). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, agent_id, team_id, type, type_name, sys_id, show_on_portal, filters.",
	},
	'viewFilters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one view filter record (ViewFilter) by id.',
	},
	'viewFilters.get': {
		riskLevel: 'read',
		description:
			'Get one view filter record (ViewFilter) by id. Fields include guid, intent, name, agent_id, team_id, type, type_name, sys_id, show_on_portal, filters.',
	},
	'viewFilters.list': {
		riskLevel: 'read',
		description:
			'List view filter records (ViewFilter). Fields include guid, intent, name, agent_id, team_id, type, type_name, sys_id, show_on_portal, filters.',
	},
	'viewListGroups.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update view list group records (ViewListGroup). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include name, sequence, type, collapsed, type_name.",
	},
	'viewListGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one view list group record (ViewListGroup) by id.',
	},
	'viewListGroups.get': {
		riskLevel: 'read',
		description:
			'Get one view list group record (ViewListGroup) by id. Fields include name, sequence, type, collapsed, type_name.',
	},
	'viewListGroups.list': {
		riskLevel: 'read',
		description:
			'List view list group records (ViewListGroup). Fields include name, sequence, type, collapsed, type_name.',
	},
	'viewLists.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update view list records (ViewLists). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, use, agent_id, team_id, type, type_name, sequence, showcounts.",
	},
	'viewLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one view list record (ViewLists) by id.',
	},
	'viewLists.get': {
		riskLevel: 'read',
		description:
			'Get one view list record (ViewLists) by id. Fields include guid, intent, name, use, agent_id, team_id, type, type_name, sequence, showcounts.',
	},
	'viewLists.list': {
		riskLevel: 'read',
		description:
			'List view list records (ViewLists). Fields include guid, intent, name, use, agent_id, team_id, type, type_name, sequence, showcounts.',
	},
	'webhookEvents.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update webhook event records (WebhookEvent). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include webhook_id, integration_method_id, integation_method_name, notification_id, timestamp, status, duration, requestheaders, requestbody, responsestatus.",
	},
	'webhookEvents.get': {
		riskLevel: 'read',
		description:
			'Get one webhook event record (WebhookEvent) by id. Fields include webhook_id, integration_method_id, integation_method_name, notification_id, timestamp, status, duration, requestheaders, requestbody, responsestatus.',
	},
	'webhookEvents.list': {
		riskLevel: 'read',
		description:
			'List webhook event records (WebhookEvent). Fields include webhook_id, integration_method_id, integation_method_name, notification_id, timestamp, status, duration, requestheaders, requestbody, responsestatus. Page with pageinate, page_size and page_no; count caps the records returned.',
	},
	'webhooks.createOrUpdate': {
		riskLevel: 'destructive',
		description:
			"Create or update webhook records (Webhook). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Outgoing webhooks Halo sends when events happen. Fields include intent, name, type, url, content_type, authentication_type, method, basic_username, certificate_id, certificate_name. Halo starts sending the selected events' records to the webhook's payload URL, and it stores the webhook's Basic password (basic_password).",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one webhook record (Webhook) by id.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get one webhook record (Webhook) by id. Outgoing webhooks Halo sends when events happen. Fields include intent, name, type, url, content_type, authentication_type, method, basic_username, certificate_id, certificate_name.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List webhook records (Webhook). Outgoing webhooks Halo sends when events happen. Fields include intent, name, type, url, content_type, authentication_type, method, basic_username, certificate_id, certificate_name.',
	},
	'workdays.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update workday records (Workday). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, name, summary, timezone, start, end, incmonday, inctuesday, incwednesday.",
	},
	'workdays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one workday record (Workday) by id.',
	},
	'workdays.get': {
		riskLevel: 'read',
		description:
			'Get one workday record (Workday) by id. Fields include guid, intent, name, summary, timezone, start, end, incmonday, inctuesday, incwednesday.',
	},
	'workdays.list': {
		riskLevel: 'read',
		description:
			'List workday records (Workday). Fields include guid, intent, name, summary, timezone, start, end, incmonday, inctuesday, incwednesday.',
	},
	'workflowSteps.list': {
		riskLevel: 'read',
		description: 'List workflow step records (workflowstep).',
	},
	'workflows.createOrUpdate': {
		riskLevel: 'write',
		description:
			"Create or update workflow records (Workflow). Send them as an array in `records`: a record without an id (or with id 0) is created, one with an id is updated. Fields left out keep their values, but an array field sent on an update replaces the whole list (Halo's posting rules). Fields include guid, intent, delete_targets, name, note, notinuse, flow_chart_json, steps, always_allow_actions, active.",
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one workflow record (Workflow) by id.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Get one workflow record (Workflow) by id. Fields include guid, intent, delete_targets, name, note, notinuse, flow_chart_json, steps, always_allow_actions, active.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'List workflow records (Workflow). Fields include guid, intent, delete_targets, name, note, notinuse, flow_chart_json, steps, always_allow_actions, active.',
	},
	'xtypeRoles.list': {
		riskLevel: 'read',
		description: 'List xtype role records (XtypeRole).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof halopsaEndpointsNested>;
