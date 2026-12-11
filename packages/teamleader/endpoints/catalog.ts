// Generated with endpoints/operation-types.ts from Teamleader's API documentation:
// one entry per operation in teamleader-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { teamleaderSchemaEntry } from './openapi-schema';
import { createTeamleaderOperation as op } from './operations';

export const teamleaderEndpointsNested = {
	accounts: {
		getProjectsVersion: op('accounts.getProjectsVersion'),
	},
	activityTypes: {
		list: op('activityTypes.list'),
	},
	bookkeepingSubmissions: {
		list: op('bookkeepingSubmissions.list'),
	},
	businessTypes: {
		list: op('businessTypes.list'),
	},
	callOutcomes: {
		list: op('callOutcomes.list'),
	},
	calls: {
		complete: op('calls.complete'),
		create: op('calls.create'),
		delete: op('calls.delete'),
		get: op('calls.get'),
		list: op('calls.list'),
		update: op('calls.update'),
	},
	closingDays: {
		create: op('closingDays.create'),
		delete: op('closingDays.delete'),
		list: op('closingDays.list'),
	},
	cloudPlatforms: {
		getUrl: op('cloudPlatforms.getUrl'),
	},
	commercialDiscounts: {
		list: op('commercialDiscounts.list'),
	},
	companies: {
		create: op('companies.create'),
		delete: op('companies.delete'),
		get: op('companies.get'),
		list: op('companies.list'),
		tag: op('companies.tag'),
		untag: op('companies.untag'),
		update: op('companies.update'),
		uploadLogo: op('companies.uploadLogo'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		linkToCompany: op('contacts.linkToCompany'),
		list: op('contacts.list'),
		tag: op('contacts.tag'),
		unlinkFromCompany: op('contacts.unlinkFromCompany'),
		untag: op('contacts.untag'),
		update: op('contacts.update'),
		updateCompanyLink: op('contacts.updateCompanyLink'),
		uploadAvatar: op('contacts.uploadAvatar'),
	},
	creditNotes: {
		download: op('creditNotes.download'),
		get: op('creditNotes.get'),
		list: op('creditNotes.list'),
		sendViaPeppol: op('creditNotes.sendViaPeppol'),
	},
	currencies: {
		getExchangeRates: op('currencies.getExchangeRates'),
	},
	customFieldDefinitions: {
		create: op('customFieldDefinitions.create'),
		get: op('customFieldDefinitions.get'),
		list: op('customFieldDefinitions.list'),
	},
	dayOffTypes: {
		create: op('dayOffTypes.create'),
		delete: op('dayOffTypes.delete'),
		list: op('dayOffTypes.list'),
		update: op('dayOffTypes.update'),
	},
	daysOff: {
		deleteMany: op('daysOff.deleteMany'),
		import: op('daysOff.import'),
	},
	dealPhases: {
		create: op('dealPhases.create'),
		delete: op('dealPhases.delete'),
		list: op('dealPhases.list'),
		move: op('dealPhases.move'),
		update: op('dealPhases.update'),
	},
	dealPipelines: {
		create: op('dealPipelines.create'),
		delete: op('dealPipelines.delete'),
		duplicate: op('dealPipelines.duplicate'),
		list: op('dealPipelines.list'),
		markAsDefault: op('dealPipelines.markAsDefault'),
		update: op('dealPipelines.update'),
	},
	dealSources: {
		list: op('dealSources.list'),
	},
	deals: {
		create: op('deals.create'),
		delete: op('deals.delete'),
		get: op('deals.get'),
		list: op('deals.list'),
		lose: op('deals.lose'),
		move: op('deals.move'),
		update: op('deals.update'),
		win: op('deals.win'),
	},
	departments: {
		get: op('departments.get'),
		list: op('departments.list'),
	},
	documentTemplates: {
		list: op('documentTemplates.list'),
	},
	emailTracking: {
		create: op('emailTracking.create'),
		list: op('emailTracking.list'),
	},
	events: {
		cancel: op('events.cancel'),
		create: op('events.create'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	expenses: {
		list: op('expenses.list'),
	},
	files: {
		delete: op('files.delete'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	incomingCreditNotes: {
		approve: op('incomingCreditNotes.approve'),
		create: op('incomingCreditNotes.create'),
		delete: op('incomingCreditNotes.delete'),
		get: op('incomingCreditNotes.get'),
		listPayments: op('incomingCreditNotes.listPayments'),
		markAsPendingReview: op('incomingCreditNotes.markAsPendingReview'),
		refuse: op('incomingCreditNotes.refuse'),
		registerPayment: op('incomingCreditNotes.registerPayment'),
		removePayment: op('incomingCreditNotes.removePayment'),
		sendToBookkeeping: op('incomingCreditNotes.sendToBookkeeping'),
		update: op('incomingCreditNotes.update'),
		updatePayment: op('incomingCreditNotes.updatePayment'),
	},
	incomingInvoices: {
		approve: op('incomingInvoices.approve'),
		create: op('incomingInvoices.create'),
		delete: op('incomingInvoices.delete'),
		get: op('incomingInvoices.get'),
		listPayments: op('incomingInvoices.listPayments'),
		markAsPendingReview: op('incomingInvoices.markAsPendingReview'),
		refuse: op('incomingInvoices.refuse'),
		registerPayment: op('incomingInvoices.registerPayment'),
		removePayment: op('incomingInvoices.removePayment'),
		sendToBookkeeping: op('incomingInvoices.sendToBookkeeping'),
		update: op('incomingInvoices.update'),
		updatePayment: op('incomingInvoices.updatePayment'),
	},
	invoices: {
		book: op('invoices.book'),
		copy: op('invoices.copy'),
		credit: op('invoices.credit'),
		creditPartially: op('invoices.creditPartially'),
		delete: op('invoices.delete'),
		download: op('invoices.download'),
		draft: op('invoices.draft'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		registerPayment: op('invoices.registerPayment'),
		removePayments: op('invoices.removePayments'),
		send: op('invoices.send'),
		sendViaPeppol: op('invoices.sendViaPeppol'),
		update: op('invoices.update'),
		updateBooked: op('invoices.updateBooked'),
	},
	legacyMilestones: {
		close: op('legacyMilestones.close'),
		create: op('legacyMilestones.create'),
		delete: op('legacyMilestones.delete'),
		get: op('legacyMilestones.get'),
		list: op('legacyMilestones.list'),
		open: op('legacyMilestones.open'),
		update: op('legacyMilestones.update'),
	},
	legacyProjects: {
		addParticipant: op('legacyProjects.addParticipant'),
		close: op('legacyProjects.close'),
		create: op('legacyProjects.create'),
		delete: op('legacyProjects.delete'),
		get: op('legacyProjects.get'),
		list: op('legacyProjects.list'),
		reopen: op('legacyProjects.reopen'),
		update: op('legacyProjects.update'),
		updateParticipant: op('legacyProjects.updateParticipant'),
	},
	levelTwoAreas: {
		list: op('levelTwoAreas.list'),
	},
	lostReasons: {
		list: op('lostReasons.list'),
	},
	mailTemplates: {
		list: op('mailTemplates.list'),
	},
	meetings: {
		complete: op('meetings.complete'),
		createReport: op('meetings.createReport'),
		delete: op('meetings.delete'),
		get: op('meetings.get'),
		list: op('meetings.list'),
		schedule: op('meetings.schedule'),
		update: op('meetings.update'),
	},
	migrate: {
		getActivityTypeId: op('migrate.getActivityTypeId'),
		getId: op('migrate.getId'),
		getTaxRateId: op('migrate.getTaxRateId'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	orders: {
		get: op('orders.get'),
		list: op('orders.list'),
	},
	paymentMethods: {
		list: op('paymentMethods.list'),
	},
	paymentTerms: {
		list: op('paymentTerms.list'),
	},
	plannableItems: {
		get: op('plannableItems.get'),
		list: op('plannableItems.list'),
	},
	priceLists: {
		list: op('priceLists.list'),
	},
	productCategories: {
		list: op('productCategories.list'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	projectExternalParties: {
		addToProject: op('projectExternalParties.addToProject'),
		delete: op('projectExternalParties.delete'),
		update: op('projectExternalParties.update'),
	},
	projectGroups: {
		assign: op('projectGroups.assign'),
		create: op('projectGroups.create'),
		delete: op('projectGroups.delete'),
		duplicate: op('projectGroups.duplicate'),
		get: op('projectGroups.get'),
		list: op('projectGroups.list'),
		unassign: op('projectGroups.unassign'),
		update: op('projectGroups.update'),
	},
	projectLines: {
		addToGroup: op('projectLines.addToGroup'),
		list: op('projectLines.list'),
		removeFromGroup: op('projectLines.removeFromGroup'),
	},
	projectMaterials: {
		assign: op('projectMaterials.assign'),
		create: op('projectMaterials.create'),
		delete: op('projectMaterials.delete'),
		duplicate: op('projectMaterials.duplicate'),
		get: op('projectMaterials.get'),
		list: op('projectMaterials.list'),
		unassign: op('projectMaterials.unassign'),
		update: op('projectMaterials.update'),
	},
	projectTasks: {
		assign: op('projectTasks.assign'),
		create: op('projectTasks.create'),
		delete: op('projectTasks.delete'),
		duplicate: op('projectTasks.duplicate'),
		get: op('projectTasks.get'),
		list: op('projectTasks.list'),
		unassign: op('projectTasks.unassign'),
		update: op('projectTasks.update'),
	},
	projects: {
		addCustomer: op('projects.addCustomer'),
		addDeal: op('projects.addDeal'),
		addOwner: op('projects.addOwner'),
		addQuotation: op('projects.addQuotation'),
		assign: op('projects.assign'),
		close: op('projects.close'),
		create: op('projects.create'),
		delete: op('projects.delete'),
		duplicate: op('projects.duplicate'),
		get: op('projects.get'),
		list: op('projects.list'),
		removeCustomer: op('projects.removeCustomer'),
		removeDeal: op('projects.removeDeal'),
		removeOwner: op('projects.removeOwner'),
		removeQuotation: op('projects.removeQuotation'),
		reopen: op('projects.reopen'),
		unassign: op('projects.unassign'),
		update: op('projects.update'),
	},
	quotations: {
		accept: op('quotations.accept'),
		create: op('quotations.create'),
		delete: op('quotations.delete'),
		download: op('quotations.download'),
		get: op('quotations.get'),
		list: op('quotations.list'),
		send: op('quotations.send'),
		update: op('quotations.update'),
	},
	receipts: {
		approve: op('receipts.approve'),
		create: op('receipts.create'),
		delete: op('receipts.delete'),
		get: op('receipts.get'),
		listPayments: op('receipts.listPayments'),
		markAsPendingReview: op('receipts.markAsPendingReview'),
		refuse: op('receipts.refuse'),
		registerPayment: op('receipts.registerPayment'),
		removePayment: op('receipts.removePayment'),
		sendToBookkeeping: op('receipts.sendToBookkeeping'),
		update: op('receipts.update'),
		updatePayment: op('receipts.updatePayment'),
	},
	reservations: {
		create: op('reservations.create'),
		delete: op('reservations.delete'),
		list: op('reservations.list'),
		update: op('reservations.update'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		deactivate: op('subscriptions.deactivate'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	tags: {
		list: op('tags.list'),
	},
	tasks: {
		complete: op('tasks.complete'),
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		reopen: op('tasks.reopen'),
		schedule: op('tasks.schedule'),
		update: op('tasks.update'),
	},
	taxRates: {
		list: op('taxRates.list'),
	},
	teams: {
		list: op('teams.list'),
	},
	ticketStatus: {
		list: op('ticketStatus.list'),
	},
	tickets: {
		addInternalMessage: op('tickets.addInternalMessage'),
		addReply: op('tickets.addReply'),
		create: op('tickets.create'),
		get: op('tickets.get'),
		getMessage: op('tickets.getMessage'),
		importMessage: op('tickets.importMessage'),
		list: op('tickets.list'),
		listMessages: op('tickets.listMessages'),
		update: op('tickets.update'),
	},
	timeTracking: {
		create: op('timeTracking.create'),
		delete: op('timeTracking.delete'),
		get: op('timeTracking.get'),
		list: op('timeTracking.list'),
		resume: op('timeTracking.resume'),
		update: op('timeTracking.update'),
	},
	timers: {
		getCurrent: op('timers.getCurrent'),
		start: op('timers.start'),
		stop: op('timers.stop'),
		update: op('timers.update'),
	},
	unitsOfMeasure: {
		list: op('unitsOfMeasure.list'),
	},
	userAvailability: {
		getDaily: op('userAvailability.getDaily'),
		getTotal: op('userAvailability.getTotal'),
	},
	userSchedules: {
		list: op('userSchedules.list'),
	},
	users: {
		get: op('users.get'),
		getMe: op('users.getMe'),
		list: op('users.list'),
		listDaysOff: op('users.listDaysOff'),
	},
	webhooks: {
		list: op('webhooks.list'),
		register: op('webhooks.register'),
		unregister: op('webhooks.unregister'),
	},
	withholdingTaxRates: {
		list: op('withholdingTaxRates.list'),
	},
	workTypes: {
		list: op('workTypes.list'),
	},
} as const;

export const teamleaderEndpointSchemas = {
	'accounts.getProjectsVersion': teamleaderSchemaEntry(
		'accounts.getProjectsVersion',
	),
	'activityTypes.list': teamleaderSchemaEntry('activityTypes.list'),
	'bookkeepingSubmissions.list': teamleaderSchemaEntry(
		'bookkeepingSubmissions.list',
	),
	'businessTypes.list': teamleaderSchemaEntry('businessTypes.list'),
	'callOutcomes.list': teamleaderSchemaEntry('callOutcomes.list'),
	'calls.complete': teamleaderSchemaEntry('calls.complete'),
	'calls.create': teamleaderSchemaEntry('calls.create'),
	'calls.delete': teamleaderSchemaEntry('calls.delete'),
	'calls.get': teamleaderSchemaEntry('calls.get'),
	'calls.list': teamleaderSchemaEntry('calls.list'),
	'calls.update': teamleaderSchemaEntry('calls.update'),
	'closingDays.create': teamleaderSchemaEntry('closingDays.create'),
	'closingDays.delete': teamleaderSchemaEntry('closingDays.delete'),
	'closingDays.list': teamleaderSchemaEntry('closingDays.list'),
	'cloudPlatforms.getUrl': teamleaderSchemaEntry('cloudPlatforms.getUrl'),
	'commercialDiscounts.list': teamleaderSchemaEntry('commercialDiscounts.list'),
	'companies.create': teamleaderSchemaEntry('companies.create'),
	'companies.delete': teamleaderSchemaEntry('companies.delete'),
	'companies.get': teamleaderSchemaEntry('companies.get'),
	'companies.list': teamleaderSchemaEntry('companies.list'),
	'companies.tag': teamleaderSchemaEntry('companies.tag'),
	'companies.untag': teamleaderSchemaEntry('companies.untag'),
	'companies.update': teamleaderSchemaEntry('companies.update'),
	'companies.uploadLogo': teamleaderSchemaEntry('companies.uploadLogo'),
	'contacts.create': teamleaderSchemaEntry('contacts.create'),
	'contacts.delete': teamleaderSchemaEntry('contacts.delete'),
	'contacts.get': teamleaderSchemaEntry('contacts.get'),
	'contacts.linkToCompany': teamleaderSchemaEntry('contacts.linkToCompany'),
	'contacts.list': teamleaderSchemaEntry('contacts.list'),
	'contacts.tag': teamleaderSchemaEntry('contacts.tag'),
	'contacts.unlinkFromCompany': teamleaderSchemaEntry(
		'contacts.unlinkFromCompany',
	),
	'contacts.untag': teamleaderSchemaEntry('contacts.untag'),
	'contacts.update': teamleaderSchemaEntry('contacts.update'),
	'contacts.updateCompanyLink': teamleaderSchemaEntry(
		'contacts.updateCompanyLink',
	),
	'contacts.uploadAvatar': teamleaderSchemaEntry('contacts.uploadAvatar'),
	'creditNotes.download': teamleaderSchemaEntry('creditNotes.download'),
	'creditNotes.get': teamleaderSchemaEntry('creditNotes.get'),
	'creditNotes.list': teamleaderSchemaEntry('creditNotes.list'),
	'creditNotes.sendViaPeppol': teamleaderSchemaEntry(
		'creditNotes.sendViaPeppol',
	),
	'currencies.getExchangeRates': teamleaderSchemaEntry(
		'currencies.getExchangeRates',
	),
	'customFieldDefinitions.create': teamleaderSchemaEntry(
		'customFieldDefinitions.create',
	),
	'customFieldDefinitions.get': teamleaderSchemaEntry(
		'customFieldDefinitions.get',
	),
	'customFieldDefinitions.list': teamleaderSchemaEntry(
		'customFieldDefinitions.list',
	),
	'dayOffTypes.create': teamleaderSchemaEntry('dayOffTypes.create'),
	'dayOffTypes.delete': teamleaderSchemaEntry('dayOffTypes.delete'),
	'dayOffTypes.list': teamleaderSchemaEntry('dayOffTypes.list'),
	'dayOffTypes.update': teamleaderSchemaEntry('dayOffTypes.update'),
	'daysOff.deleteMany': teamleaderSchemaEntry('daysOff.deleteMany'),
	'daysOff.import': teamleaderSchemaEntry('daysOff.import'),
	'dealPhases.create': teamleaderSchemaEntry('dealPhases.create'),
	'dealPhases.delete': teamleaderSchemaEntry('dealPhases.delete'),
	'dealPhases.list': teamleaderSchemaEntry('dealPhases.list'),
	'dealPhases.move': teamleaderSchemaEntry('dealPhases.move'),
	'dealPhases.update': teamleaderSchemaEntry('dealPhases.update'),
	'dealPipelines.create': teamleaderSchemaEntry('dealPipelines.create'),
	'dealPipelines.delete': teamleaderSchemaEntry('dealPipelines.delete'),
	'dealPipelines.duplicate': teamleaderSchemaEntry('dealPipelines.duplicate'),
	'dealPipelines.list': teamleaderSchemaEntry('dealPipelines.list'),
	'dealPipelines.markAsDefault': teamleaderSchemaEntry(
		'dealPipelines.markAsDefault',
	),
	'dealPipelines.update': teamleaderSchemaEntry('dealPipelines.update'),
	'dealSources.list': teamleaderSchemaEntry('dealSources.list'),
	'deals.create': teamleaderSchemaEntry('deals.create'),
	'deals.delete': teamleaderSchemaEntry('deals.delete'),
	'deals.get': teamleaderSchemaEntry('deals.get'),
	'deals.list': teamleaderSchemaEntry('deals.list'),
	'deals.lose': teamleaderSchemaEntry('deals.lose'),
	'deals.move': teamleaderSchemaEntry('deals.move'),
	'deals.update': teamleaderSchemaEntry('deals.update'),
	'deals.win': teamleaderSchemaEntry('deals.win'),
	'departments.get': teamleaderSchemaEntry('departments.get'),
	'departments.list': teamleaderSchemaEntry('departments.list'),
	'documentTemplates.list': teamleaderSchemaEntry('documentTemplates.list'),
	'emailTracking.create': teamleaderSchemaEntry('emailTracking.create'),
	'emailTracking.list': teamleaderSchemaEntry('emailTracking.list'),
	'events.cancel': teamleaderSchemaEntry('events.cancel'),
	'events.create': teamleaderSchemaEntry('events.create'),
	'events.get': teamleaderSchemaEntry('events.get'),
	'events.list': teamleaderSchemaEntry('events.list'),
	'events.update': teamleaderSchemaEntry('events.update'),
	'expenses.list': teamleaderSchemaEntry('expenses.list'),
	'files.delete': teamleaderSchemaEntry('files.delete'),
	'files.download': teamleaderSchemaEntry('files.download'),
	'files.get': teamleaderSchemaEntry('files.get'),
	'files.list': teamleaderSchemaEntry('files.list'),
	'files.upload': teamleaderSchemaEntry('files.upload'),
	'incomingCreditNotes.approve': teamleaderSchemaEntry(
		'incomingCreditNotes.approve',
	),
	'incomingCreditNotes.create': teamleaderSchemaEntry(
		'incomingCreditNotes.create',
	),
	'incomingCreditNotes.delete': teamleaderSchemaEntry(
		'incomingCreditNotes.delete',
	),
	'incomingCreditNotes.get': teamleaderSchemaEntry('incomingCreditNotes.get'),
	'incomingCreditNotes.listPayments': teamleaderSchemaEntry(
		'incomingCreditNotes.listPayments',
	),
	'incomingCreditNotes.markAsPendingReview': teamleaderSchemaEntry(
		'incomingCreditNotes.markAsPendingReview',
	),
	'incomingCreditNotes.refuse': teamleaderSchemaEntry(
		'incomingCreditNotes.refuse',
	),
	'incomingCreditNotes.registerPayment': teamleaderSchemaEntry(
		'incomingCreditNotes.registerPayment',
	),
	'incomingCreditNotes.removePayment': teamleaderSchemaEntry(
		'incomingCreditNotes.removePayment',
	),
	'incomingCreditNotes.sendToBookkeeping': teamleaderSchemaEntry(
		'incomingCreditNotes.sendToBookkeeping',
	),
	'incomingCreditNotes.update': teamleaderSchemaEntry(
		'incomingCreditNotes.update',
	),
	'incomingCreditNotes.updatePayment': teamleaderSchemaEntry(
		'incomingCreditNotes.updatePayment',
	),
	'incomingInvoices.approve': teamleaderSchemaEntry('incomingInvoices.approve'),
	'incomingInvoices.create': teamleaderSchemaEntry('incomingInvoices.create'),
	'incomingInvoices.delete': teamleaderSchemaEntry('incomingInvoices.delete'),
	'incomingInvoices.get': teamleaderSchemaEntry('incomingInvoices.get'),
	'incomingInvoices.listPayments': teamleaderSchemaEntry(
		'incomingInvoices.listPayments',
	),
	'incomingInvoices.markAsPendingReview': teamleaderSchemaEntry(
		'incomingInvoices.markAsPendingReview',
	),
	'incomingInvoices.refuse': teamleaderSchemaEntry('incomingInvoices.refuse'),
	'incomingInvoices.registerPayment': teamleaderSchemaEntry(
		'incomingInvoices.registerPayment',
	),
	'incomingInvoices.removePayment': teamleaderSchemaEntry(
		'incomingInvoices.removePayment',
	),
	'incomingInvoices.sendToBookkeeping': teamleaderSchemaEntry(
		'incomingInvoices.sendToBookkeeping',
	),
	'incomingInvoices.update': teamleaderSchemaEntry('incomingInvoices.update'),
	'incomingInvoices.updatePayment': teamleaderSchemaEntry(
		'incomingInvoices.updatePayment',
	),
	'invoices.book': teamleaderSchemaEntry('invoices.book'),
	'invoices.copy': teamleaderSchemaEntry('invoices.copy'),
	'invoices.credit': teamleaderSchemaEntry('invoices.credit'),
	'invoices.creditPartially': teamleaderSchemaEntry('invoices.creditPartially'),
	'invoices.delete': teamleaderSchemaEntry('invoices.delete'),
	'invoices.download': teamleaderSchemaEntry('invoices.download'),
	'invoices.draft': teamleaderSchemaEntry('invoices.draft'),
	'invoices.get': teamleaderSchemaEntry('invoices.get'),
	'invoices.list': teamleaderSchemaEntry('invoices.list'),
	'invoices.registerPayment': teamleaderSchemaEntry('invoices.registerPayment'),
	'invoices.removePayments': teamleaderSchemaEntry('invoices.removePayments'),
	'invoices.send': teamleaderSchemaEntry('invoices.send'),
	'invoices.sendViaPeppol': teamleaderSchemaEntry('invoices.sendViaPeppol'),
	'invoices.update': teamleaderSchemaEntry('invoices.update'),
	'invoices.updateBooked': teamleaderSchemaEntry('invoices.updateBooked'),
	'legacyMilestones.close': teamleaderSchemaEntry('legacyMilestones.close'),
	'legacyMilestones.create': teamleaderSchemaEntry('legacyMilestones.create'),
	'legacyMilestones.delete': teamleaderSchemaEntry('legacyMilestones.delete'),
	'legacyMilestones.get': teamleaderSchemaEntry('legacyMilestones.get'),
	'legacyMilestones.list': teamleaderSchemaEntry('legacyMilestones.list'),
	'legacyMilestones.open': teamleaderSchemaEntry('legacyMilestones.open'),
	'legacyMilestones.update': teamleaderSchemaEntry('legacyMilestones.update'),
	'legacyProjects.addParticipant': teamleaderSchemaEntry(
		'legacyProjects.addParticipant',
	),
	'legacyProjects.close': teamleaderSchemaEntry('legacyProjects.close'),
	'legacyProjects.create': teamleaderSchemaEntry('legacyProjects.create'),
	'legacyProjects.delete': teamleaderSchemaEntry('legacyProjects.delete'),
	'legacyProjects.get': teamleaderSchemaEntry('legacyProjects.get'),
	'legacyProjects.list': teamleaderSchemaEntry('legacyProjects.list'),
	'legacyProjects.reopen': teamleaderSchemaEntry('legacyProjects.reopen'),
	'legacyProjects.update': teamleaderSchemaEntry('legacyProjects.update'),
	'legacyProjects.updateParticipant': teamleaderSchemaEntry(
		'legacyProjects.updateParticipant',
	),
	'levelTwoAreas.list': teamleaderSchemaEntry('levelTwoAreas.list'),
	'lostReasons.list': teamleaderSchemaEntry('lostReasons.list'),
	'mailTemplates.list': teamleaderSchemaEntry('mailTemplates.list'),
	'meetings.complete': teamleaderSchemaEntry('meetings.complete'),
	'meetings.createReport': teamleaderSchemaEntry('meetings.createReport'),
	'meetings.delete': teamleaderSchemaEntry('meetings.delete'),
	'meetings.get': teamleaderSchemaEntry('meetings.get'),
	'meetings.list': teamleaderSchemaEntry('meetings.list'),
	'meetings.schedule': teamleaderSchemaEntry('meetings.schedule'),
	'meetings.update': teamleaderSchemaEntry('meetings.update'),
	'migrate.getActivityTypeId': teamleaderSchemaEntry(
		'migrate.getActivityTypeId',
	),
	'migrate.getId': teamleaderSchemaEntry('migrate.getId'),
	'migrate.getTaxRateId': teamleaderSchemaEntry('migrate.getTaxRateId'),
	'notes.create': teamleaderSchemaEntry('notes.create'),
	'notes.delete': teamleaderSchemaEntry('notes.delete'),
	'notes.list': teamleaderSchemaEntry('notes.list'),
	'notes.update': teamleaderSchemaEntry('notes.update'),
	'orders.get': teamleaderSchemaEntry('orders.get'),
	'orders.list': teamleaderSchemaEntry('orders.list'),
	'paymentMethods.list': teamleaderSchemaEntry('paymentMethods.list'),
	'paymentTerms.list': teamleaderSchemaEntry('paymentTerms.list'),
	'plannableItems.get': teamleaderSchemaEntry('plannableItems.get'),
	'plannableItems.list': teamleaderSchemaEntry('plannableItems.list'),
	'priceLists.list': teamleaderSchemaEntry('priceLists.list'),
	'productCategories.list': teamleaderSchemaEntry('productCategories.list'),
	'products.create': teamleaderSchemaEntry('products.create'),
	'products.delete': teamleaderSchemaEntry('products.delete'),
	'products.get': teamleaderSchemaEntry('products.get'),
	'products.list': teamleaderSchemaEntry('products.list'),
	'products.update': teamleaderSchemaEntry('products.update'),
	'projectExternalParties.addToProject': teamleaderSchemaEntry(
		'projectExternalParties.addToProject',
	),
	'projectExternalParties.delete': teamleaderSchemaEntry(
		'projectExternalParties.delete',
	),
	'projectExternalParties.update': teamleaderSchemaEntry(
		'projectExternalParties.update',
	),
	'projectGroups.assign': teamleaderSchemaEntry('projectGroups.assign'),
	'projectGroups.create': teamleaderSchemaEntry('projectGroups.create'),
	'projectGroups.delete': teamleaderSchemaEntry('projectGroups.delete'),
	'projectGroups.duplicate': teamleaderSchemaEntry('projectGroups.duplicate'),
	'projectGroups.get': teamleaderSchemaEntry('projectGroups.get'),
	'projectGroups.list': teamleaderSchemaEntry('projectGroups.list'),
	'projectGroups.unassign': teamleaderSchemaEntry('projectGroups.unassign'),
	'projectGroups.update': teamleaderSchemaEntry('projectGroups.update'),
	'projectLines.addToGroup': teamleaderSchemaEntry('projectLines.addToGroup'),
	'projectLines.list': teamleaderSchemaEntry('projectLines.list'),
	'projectLines.removeFromGroup': teamleaderSchemaEntry(
		'projectLines.removeFromGroup',
	),
	'projectMaterials.assign': teamleaderSchemaEntry('projectMaterials.assign'),
	'projectMaterials.create': teamleaderSchemaEntry('projectMaterials.create'),
	'projectMaterials.delete': teamleaderSchemaEntry('projectMaterials.delete'),
	'projectMaterials.duplicate': teamleaderSchemaEntry(
		'projectMaterials.duplicate',
	),
	'projectMaterials.get': teamleaderSchemaEntry('projectMaterials.get'),
	'projectMaterials.list': teamleaderSchemaEntry('projectMaterials.list'),
	'projectMaterials.unassign': teamleaderSchemaEntry(
		'projectMaterials.unassign',
	),
	'projectMaterials.update': teamleaderSchemaEntry('projectMaterials.update'),
	'projectTasks.assign': teamleaderSchemaEntry('projectTasks.assign'),
	'projectTasks.create': teamleaderSchemaEntry('projectTasks.create'),
	'projectTasks.delete': teamleaderSchemaEntry('projectTasks.delete'),
	'projectTasks.duplicate': teamleaderSchemaEntry('projectTasks.duplicate'),
	'projectTasks.get': teamleaderSchemaEntry('projectTasks.get'),
	'projectTasks.list': teamleaderSchemaEntry('projectTasks.list'),
	'projectTasks.unassign': teamleaderSchemaEntry('projectTasks.unassign'),
	'projectTasks.update': teamleaderSchemaEntry('projectTasks.update'),
	'projects.addCustomer': teamleaderSchemaEntry('projects.addCustomer'),
	'projects.addDeal': teamleaderSchemaEntry('projects.addDeal'),
	'projects.addOwner': teamleaderSchemaEntry('projects.addOwner'),
	'projects.addQuotation': teamleaderSchemaEntry('projects.addQuotation'),
	'projects.assign': teamleaderSchemaEntry('projects.assign'),
	'projects.close': teamleaderSchemaEntry('projects.close'),
	'projects.create': teamleaderSchemaEntry('projects.create'),
	'projects.delete': teamleaderSchemaEntry('projects.delete'),
	'projects.duplicate': teamleaderSchemaEntry('projects.duplicate'),
	'projects.get': teamleaderSchemaEntry('projects.get'),
	'projects.list': teamleaderSchemaEntry('projects.list'),
	'projects.removeCustomer': teamleaderSchemaEntry('projects.removeCustomer'),
	'projects.removeDeal': teamleaderSchemaEntry('projects.removeDeal'),
	'projects.removeOwner': teamleaderSchemaEntry('projects.removeOwner'),
	'projects.removeQuotation': teamleaderSchemaEntry('projects.removeQuotation'),
	'projects.reopen': teamleaderSchemaEntry('projects.reopen'),
	'projects.unassign': teamleaderSchemaEntry('projects.unassign'),
	'projects.update': teamleaderSchemaEntry('projects.update'),
	'quotations.accept': teamleaderSchemaEntry('quotations.accept'),
	'quotations.create': teamleaderSchemaEntry('quotations.create'),
	'quotations.delete': teamleaderSchemaEntry('quotations.delete'),
	'quotations.download': teamleaderSchemaEntry('quotations.download'),
	'quotations.get': teamleaderSchemaEntry('quotations.get'),
	'quotations.list': teamleaderSchemaEntry('quotations.list'),
	'quotations.send': teamleaderSchemaEntry('quotations.send'),
	'quotations.update': teamleaderSchemaEntry('quotations.update'),
	'receipts.approve': teamleaderSchemaEntry('receipts.approve'),
	'receipts.create': teamleaderSchemaEntry('receipts.create'),
	'receipts.delete': teamleaderSchemaEntry('receipts.delete'),
	'receipts.get': teamleaderSchemaEntry('receipts.get'),
	'receipts.listPayments': teamleaderSchemaEntry('receipts.listPayments'),
	'receipts.markAsPendingReview': teamleaderSchemaEntry(
		'receipts.markAsPendingReview',
	),
	'receipts.refuse': teamleaderSchemaEntry('receipts.refuse'),
	'receipts.registerPayment': teamleaderSchemaEntry('receipts.registerPayment'),
	'receipts.removePayment': teamleaderSchemaEntry('receipts.removePayment'),
	'receipts.sendToBookkeeping': teamleaderSchemaEntry(
		'receipts.sendToBookkeeping',
	),
	'receipts.update': teamleaderSchemaEntry('receipts.update'),
	'receipts.updatePayment': teamleaderSchemaEntry('receipts.updatePayment'),
	'reservations.create': teamleaderSchemaEntry('reservations.create'),
	'reservations.delete': teamleaderSchemaEntry('reservations.delete'),
	'reservations.list': teamleaderSchemaEntry('reservations.list'),
	'reservations.update': teamleaderSchemaEntry('reservations.update'),
	'subscriptions.create': teamleaderSchemaEntry('subscriptions.create'),
	'subscriptions.deactivate': teamleaderSchemaEntry('subscriptions.deactivate'),
	'subscriptions.get': teamleaderSchemaEntry('subscriptions.get'),
	'subscriptions.list': teamleaderSchemaEntry('subscriptions.list'),
	'subscriptions.update': teamleaderSchemaEntry('subscriptions.update'),
	'tags.list': teamleaderSchemaEntry('tags.list'),
	'tasks.complete': teamleaderSchemaEntry('tasks.complete'),
	'tasks.create': teamleaderSchemaEntry('tasks.create'),
	'tasks.delete': teamleaderSchemaEntry('tasks.delete'),
	'tasks.get': teamleaderSchemaEntry('tasks.get'),
	'tasks.list': teamleaderSchemaEntry('tasks.list'),
	'tasks.reopen': teamleaderSchemaEntry('tasks.reopen'),
	'tasks.schedule': teamleaderSchemaEntry('tasks.schedule'),
	'tasks.update': teamleaderSchemaEntry('tasks.update'),
	'taxRates.list': teamleaderSchemaEntry('taxRates.list'),
	'teams.list': teamleaderSchemaEntry('teams.list'),
	'ticketStatus.list': teamleaderSchemaEntry('ticketStatus.list'),
	'tickets.addInternalMessage': teamleaderSchemaEntry(
		'tickets.addInternalMessage',
	),
	'tickets.addReply': teamleaderSchemaEntry('tickets.addReply'),
	'tickets.create': teamleaderSchemaEntry('tickets.create'),
	'tickets.get': teamleaderSchemaEntry('tickets.get'),
	'tickets.getMessage': teamleaderSchemaEntry('tickets.getMessage'),
	'tickets.importMessage': teamleaderSchemaEntry('tickets.importMessage'),
	'tickets.list': teamleaderSchemaEntry('tickets.list'),
	'tickets.listMessages': teamleaderSchemaEntry('tickets.listMessages'),
	'tickets.update': teamleaderSchemaEntry('tickets.update'),
	'timeTracking.create': teamleaderSchemaEntry('timeTracking.create'),
	'timeTracking.delete': teamleaderSchemaEntry('timeTracking.delete'),
	'timeTracking.get': teamleaderSchemaEntry('timeTracking.get'),
	'timeTracking.list': teamleaderSchemaEntry('timeTracking.list'),
	'timeTracking.resume': teamleaderSchemaEntry('timeTracking.resume'),
	'timeTracking.update': teamleaderSchemaEntry('timeTracking.update'),
	'timers.getCurrent': teamleaderSchemaEntry('timers.getCurrent'),
	'timers.start': teamleaderSchemaEntry('timers.start'),
	'timers.stop': teamleaderSchemaEntry('timers.stop'),
	'timers.update': teamleaderSchemaEntry('timers.update'),
	'unitsOfMeasure.list': teamleaderSchemaEntry('unitsOfMeasure.list'),
	'userAvailability.getDaily': teamleaderSchemaEntry(
		'userAvailability.getDaily',
	),
	'userAvailability.getTotal': teamleaderSchemaEntry(
		'userAvailability.getTotal',
	),
	'userSchedules.list': teamleaderSchemaEntry('userSchedules.list'),
	'users.get': teamleaderSchemaEntry('users.get'),
	'users.getMe': teamleaderSchemaEntry('users.getMe'),
	'users.list': teamleaderSchemaEntry('users.list'),
	'users.listDaysOff': teamleaderSchemaEntry('users.listDaysOff'),
	'webhooks.list': teamleaderSchemaEntry('webhooks.list'),
	'webhooks.register': teamleaderSchemaEntry('webhooks.register'),
	'webhooks.unregister': teamleaderSchemaEntry('webhooks.unregister'),
	'withholdingTaxRates.list': teamleaderSchemaEntry('withholdingTaxRates.list'),
	'workTypes.list': teamleaderSchemaEntry('workTypes.list'),
} satisfies RequiredPluginEndpointSchemas<typeof teamleaderEndpointsNested>;

export const teamleaderEndpointMeta = {
	'accounts.getProjectsVersion': {
		riskLevel: 'read',
		description:
			'Fetch which version of Projects the account is using. Takes no fields.',
	},
	'activityTypes.list': {
		riskLevel: 'read',
		description:
			'Get a list of all activity types. Takes `filter`, `page`. Filters: `ids`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'bookkeepingSubmissions.list': {
		riskLevel: 'read',
		description:
			'List all bookkeeping submissions belonging to a specific financial document id and type Takes `filter`. The filter needs `subject`. Filters: `subject`.',
	},
	'businessTypes.list': {
		riskLevel: 'read',
		description:
			'Get the names of business types (legal structures) a company can have within a certain country, sorted alphabetically. Takes `country`.',
	},
	'callOutcomes.list': {
		riskLevel: 'read',
		description:
			'Get a list of call outcomes. Takes `page`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'calls.complete': {
		riskLevel: 'write',
		description:
			'Mark a call as complete. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'calls.create': {
		riskLevel: 'write',
		description:
			"Add a new call. Needs `participant`, `due_at`, `assignee`. Answers with the new record's `id` and `type`.",
	},
	'calls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a call. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Get information about a call. Needs `id`.',
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Get a list of calls. Takes `filter`, `page`. Filters: `scheduled_after`, `scheduled_before`, `relates_to`, `call_outcome_id`. Paged with `page.size` and `page.number`.',
	},
	'calls.update': {
		riskLevel: 'write',
		description:
			'Update a new call. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'closingDays.create': {
		riskLevel: 'write',
		description:
			"Adds a closing day for the account. Needs `day`. Answers with the new record's `id` and `type`.",
	},
	'closingDays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a closing day for the account. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'closingDays.list': {
		riskLevel: 'read',
		description:
			'Returns information about closing days of the account Takes `filter`, `page`. Filters: `date_before`, `date_after`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'cloudPlatforms.getUrl': {
		riskLevel: 'read',
		description: 'Fetch cloudPlatform url for type and id. Needs `type`, `id`.',
	},
	'commercialDiscounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of commercial discounts. Takes `filter`. Filters: `department_id`.',
	},
	'companies.create': {
		riskLevel: 'write',
		description:
			"Add a new company. Needs `name`. Answers with the new record's `id` and `type`.",
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a company. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get details for a single company. Needs `id`.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Get a list of companies. Takes `filter`, `page`, `sort`, `includes`. Filters: `email`, `ids`, `term`, `updated_since`, `tags`, `vat_number`, `national_identification_number`, `status` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `name`, `added_at`, `updated_at`, order `asc` or `desc`.',
	},
	'companies.tag': {
		riskLevel: 'write',
		description:
			'Add a new or existing tag to a company. Needs `id`, `tags`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'companies.untag': {
		riskLevel: 'write',
		description:
			'Remove a tag from a company. Needs `id`, `tags`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'companies.update': {
		riskLevel: 'write',
		description:
			'Update a company. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'companies.uploadLogo': {
		riskLevel: 'write',
		description:
			'Update the logo of a company. Needs `id`, `image`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			"Add a new contact. Needs `last_name`. Answers with the new record's `id` and `type`.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a contact. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get details for a single contact. Needs `id`.',
	},
	'contacts.linkToCompany': {
		riskLevel: 'write',
		description:
			'Link a contact to a company. Needs `id`, `company_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Get a list of contacts. Takes `filter`, `page`, `sort`, `includes`. Filters: `email`, `ids`, `company_id`, `term`, `updated_since`, `tags`, `status`, `marketing_mails_consent`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `added_at`, `name`, `updated_at`, order `asc` or `desc`.',
	},
	'contacts.tag': {
		riskLevel: 'write',
		description:
			'Add a new or existing tag to a contact. Needs `id`, `tags`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.unlinkFromCompany': {
		riskLevel: 'write',
		description:
			'Unlink a contact from a company. Needs `id`, `company_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.untag': {
		riskLevel: 'write',
		description:
			'Remove a tag from a contact. Needs `id`, `tags`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Update a contact. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.updateCompanyLink': {
		riskLevel: 'write',
		description:
			'Update contact to company link. Needs `id`, `company_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'contacts.uploadAvatar': {
		riskLevel: 'write',
		description:
			'Update the avatar of a contact. Needs `id`, `image`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'creditNotes.download': {
		riskLevel: 'read',
		description:
			'Download a credit note in a specific format. Needs `id`, `format`.',
	},
	'creditNotes.get': {
		riskLevel: 'read',
		description: 'Get details for a single credit note Needs `id`.',
	},
	'creditNotes.list': {
		riskLevel: 'read',
		description:
			'List credit notes. Takes `filter`, `page`. Filters: `ids`, `department_id`, `updated_since`, `invoice_id`, `project_id`, `customer`, `credit_note_date_after`, `credit_note_date_before`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'creditNotes.sendViaPeppol': {
		riskLevel: 'destructive',
		description:
			'Send a credit note via the Peppol network. Delivers the credit note to the customer over the Peppol network. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'currencies.getExchangeRates': {
		riskLevel: 'read',
		description:
			'Get a list of exchange rates for a provided currency. Needs `base`.',
	},
	'customFieldDefinitions.create': {
		riskLevel: 'write',
		description:
			"Create a custom field definition. ***Required scopes:*** `settings` Needs `label`, `type`, `context`. Answers with the new record's `id` and `type`.",
	},
	'customFieldDefinitions.get': {
		riskLevel: 'read',
		description:
			'Get info about a specific custom field definition. Needs `id`.',
	},
	'customFieldDefinitions.list': {
		riskLevel: 'read',
		description:
			'Get a list of all the definitions of custom fields. Takes `filter`, `page`, `sort`. Filters: `ids`, `context`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `label`, `context`, order `asc` or `desc`.',
	},
	'dayOffTypes.create': {
		riskLevel: 'write',
		description:
			"Create a new day off type. Needs `name`. Answers with the new record's `id` and `type`.",
	},
	'dayOffTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a day off type. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'dayOffTypes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of day off types for the account Takes no fields.',
	},
	'dayOffTypes.update': {
		riskLevel: 'write',
		description:
			'Update a day off type. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'daysOff.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a list of days off for the given user. Needs `user_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'daysOff.import': {
		riskLevel: 'write',
		description:
			'Imports a list of days off for the given user. Each day is either timed, using `starts_at` and `ends_at`, or a full day, using `date` on its own. Needs `user_id`, `leave_type_id`, `days`.',
	},
	'dealPhases.create': {
		riskLevel: 'write',
		description:
			"Create a new deal phase. Needs `name`, `deal_pipeline_id`, `requires_attention_after`. Answers with the new record's `id` and `type`.",
	},
	'dealPhases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a phase. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'dealPhases.list': {
		riskLevel: 'read',
		description:
			'Get a list of all phases a deal can go through, sorted by their order in the flow. Takes `filter`, `page`. Filters: `ids`, `deal_pipeline_id`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'dealPhases.move': {
		riskLevel: 'write',
		description:
			'Move a phase to a new position in the pipeline. Needs `id`, `after_phase_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'dealPhases.update': {
		riskLevel: 'write',
		description:
			'Update a deal phase. Needs `id`, `requires_attention_after`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'dealPipelines.create': {
		riskLevel: 'write',
		description:
			"Create a new deal pipeline. Needs `name`. Answers with the new record's `id` and `type`.",
	},
	'dealPipelines.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a deal pipeline. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'dealPipelines.duplicate': {
		riskLevel: 'write',
		description:
			"Create a new deal pipeline by duplicating an existing one. Needs `id`. Answers with the new record's `id` and `type`.",
	},
	'dealPipelines.list': {
		riskLevel: 'read',
		description:
			'Get a list of all deal pipelines. Takes `filter`, `page`. Filters: `ids`, `status`, `term`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'dealPipelines.markAsDefault': {
		riskLevel: 'write',
		description: 'Mark a pipeline as default. Needs `id`.',
	},
	'dealPipelines.update': {
		riskLevel: 'write',
		description:
			'Update a single deal pipeline. Needs `id`, `name`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'dealSources.list': {
		riskLevel: 'read',
		description:
			'Get a list of all deal sources, sorted alphabetically (on name). Takes `filter`, `page`, `sort`. Filters: `ids`, `term`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, order `asc` or `desc`.',
	},
	'deals.create': {
		riskLevel: 'write',
		description:
			"Create a new deal for a customer. Needs `lead`, `title`. Answers with the new record's `id` and `type`.",
	},
	'deals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a deal. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'deals.get': {
		riskLevel: 'read',
		description: 'Get details for a single deal. Needs `id`.',
	},
	'deals.list': {
		riskLevel: 'read',
		description:
			'Get a list of deals. Takes `filter`, `page`, `sort`, `includes`. Filters: `ids`, `term`, `customer`, `phase_id`, `estimated_closing_date`, `estimated_closing_date_from`, `estimated_closing_date_until`, `responsible_user_id` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `created_at`, `weighted_value`, order `asc` or `desc`.',
	},
	'deals.lose': {
		riskLevel: 'write',
		description:
			'Mark a deal as lost. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'deals.move': {
		riskLevel: 'write',
		description:
			'Move the deal to a different phase. Needs `id`, `phase_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'deals.update': {
		riskLevel: 'write',
		description:
			'Update a deal. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'deals.win': {
		riskLevel: 'write',
		description:
			'Mark a deal as won. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Get details for a single department. Needs `id`.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Get a list of departments. Takes `filter`, `sort`. Filters: `ids`, `status`. Sorts with `sort: [{ field, order }]`, field one of `default_department`, `name`, `created_at`, order `asc` or `desc`.',
	},
	'documentTemplates.list': {
		riskLevel: 'read',
		description:
			'Get a list of all document templates. Needs `filter`. The filter needs `department_id`, `document_type`. Filters: `department_id`, `document_type`, `status`.',
	},
	'emailTracking.create': {
		riskLevel: 'write',
		description:
			"Create a new email tracking. Needs `subject`, `content`. Answers with the new record's `id` and `type`.",
	},
	'emailTracking.list': {
		riskLevel: 'read',
		description:
			'Get a list of all email tracking. Needs `filter`. The filter needs `subject`. Filters: `subject`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'events.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a calendar event (for all attendees). Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			"Create a new calendar event. Needs `title`, `activity_type_id`, `starts_at`, `ends_at`. Answers with the new record's `id` and `type`.",
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get details for a single calendar event. Needs `id`.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Get a list of calendar events. Takes `filter`, `page`, `sort`. Filters: `ids`, `user_id`, `activity_type_id`, `ends_after`, `starts_before`, `term`, `attendee`, `link` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `starts_at`, order `asc` or `desc`.',
	},
	'events.update': {
		riskLevel: 'write',
		description:
			'Update a calendar event. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'expenses.list': {
		riskLevel: 'read',
		description:
			'Get a list of all expenses. Takes `filter`, `page`, `sort`. Filters: `term`, `source_types`, `review_statuses`, `bookkeeping_statuses`, `payment_statuses`, `department_ids`, `supplier`, `document_date` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `document_date`, `due_date`, `supplier_name`, order `asc` or `desc`.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a file. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'files.download': {
		riskLevel: 'read',
		description: 'Request the download link for a file. Needs `id`.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get details for a single file. Needs `id`.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Get a list of files. Needs `filter`. Filters: `subject`, `ids`, `term`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `updated_at`, order `asc` or `desc`.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Request the upload link for a file. The following remarks apply to `temporary` files: - they exist for a maximum of 24 hours if not linked to an entity - do not show up in any file overview - are not included in external syncs Needs `name`, `subject`.',
	},
	'incomingCreditNotes.approve': {
		riskLevel: 'write',
		description:
			'Approve an incoming credit note. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingCreditNotes.create': {
		riskLevel: 'write',
		description:
			"Adds an incoming credit note. Needs `title`, `currency`. Answers with the new record's `id` and `type`.",
	},
	'incomingCreditNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an incoming credit note. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingCreditNotes.get': {
		riskLevel: 'read',
		description: 'Get details for a single incoming credit note. Needs `id`.',
	},
	'incomingCreditNotes.listPayments': {
		riskLevel: 'read',
		description: 'List payments for an incoming credit note. Needs `id`.',
	},
	'incomingCreditNotes.markAsPendingReview': {
		riskLevel: 'write',
		description:
			'Mark an incoming credit note as pending review. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingCreditNotes.refuse': {
		riskLevel: 'write',
		description:
			'Refuse an incoming credit note. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingCreditNotes.registerPayment': {
		riskLevel: 'destructive',
		description:
			"Register a payment for an incoming credit note. Needs `id`, `payment`, `paid_at`. Answers with the new record's `id` and `type`.",
	},
	'incomingCreditNotes.removePayment': {
		riskLevel: 'destructive',
		description:
			'Remove a payment from an incoming credit note. Needs `id`, `payment_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingCreditNotes.sendToBookkeeping': {
		riskLevel: 'destructive',
		description:
			"Send an incoming credit note to bookkeeping. Sends the document to the account's external bookkeeping platform. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'incomingCreditNotes.update': {
		riskLevel: 'write',
		description:
			'Updates an incoming credit note. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingCreditNotes.updatePayment': {
		riskLevel: 'destructive',
		description:
			'Update a payment for an incoming credit note. Needs `id`, `payment_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.approve': {
		riskLevel: 'write',
		description:
			'Approve an incoming invoice. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.create': {
		riskLevel: 'write',
		description:
			"Adds an incoming invoice. Needs `title`, `currency`. Answers with the new record's `id` and `type`.",
	},
	'incomingInvoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an incoming invoice. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.get': {
		riskLevel: 'read',
		description: 'Get details for a single incoming invoice. Needs `id`.',
	},
	'incomingInvoices.listPayments': {
		riskLevel: 'read',
		description: 'List payments for an incoming invoice. Needs `id`.',
	},
	'incomingInvoices.markAsPendingReview': {
		riskLevel: 'write',
		description:
			'Mark an incoming invoice as pending review. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.refuse': {
		riskLevel: 'write',
		description:
			'Refuse an incoming invoice. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.registerPayment': {
		riskLevel: 'destructive',
		description:
			"Register a payment for an incoming invoice. Needs `id`, `payment`, `paid_at`. Answers with the new record's `id` and `type`.",
	},
	'incomingInvoices.removePayment': {
		riskLevel: 'destructive',
		description:
			'Remove a payment from an incoming invoice. Needs `id`, `payment_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.sendToBookkeeping': {
		riskLevel: 'destructive',
		description:
			"Send an incoming invoice to bookkeeping. Sends the document to the account's external bookkeeping platform. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'incomingInvoices.update': {
		riskLevel: 'write',
		description:
			'Updates an incoming invoice. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'incomingInvoices.updatePayment': {
		riskLevel: 'destructive',
		description:
			'Update a payment for an incoming invoice. Needs `id`, `payment_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.book': {
		riskLevel: 'destructive',
		description:
			'Book a draft invoice. Booking gives the invoice its legal number; a booked invoice cannot be deleted, only credited. Needs `id`, `on`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.copy': {
		riskLevel: 'write',
		description:
			"Creates a new draft invoice based on another invoice. Needs `id`. Answers with the new record's `id` and `type`.",
	},
	'invoices.credit': {
		riskLevel: 'destructive',
		description:
			"Credit an invoice completely. Creates a credit note for the whole invoice. Needs `id`. Answers with the new record's `id` and `type`.",
	},
	'invoices.creditPartially': {
		riskLevel: 'destructive',
		description:
			"Credit an invoice partially. Creates a credit note for part of the invoice. Needs `id`, `grouped_lines`. Answers with the new record's `id` and `type`.",
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing invoice. Only possible for draft invoices or the last booked invoice. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.download': {
		riskLevel: 'read',
		description:
			'Download an invoice in a specific format. Needs `id`, `format`.',
	},
	'invoices.draft': {
		riskLevel: 'write',
		description:
			"Draft a new invoice. Needs `invoicee`, `department_id`, `payment_term`, `grouped_lines`. Answers with the new record's `id` and `type`.",
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Get details for a single invoice. Takes `id`, `includes`.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Get a list of invoices. Takes `filter`, `page`, `sort`, `includes`. Filters: `ids`, `term`, `invoice_number`, `department_id`, `deal_id`, `project_id`, `subscription_id`, `status` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `invoice_number`, `invoice_date`, order `asc` or `desc`.',
	},
	'invoices.registerPayment': {
		riskLevel: 'destructive',
		description:
			'Register a payment for an invoice. Needs `id`, `payment`, `paid_at`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.removePayments': {
		riskLevel: 'destructive',
		description:
			'Marks an invoice as unpaid and removes all linked payments. This will also trigger a re-rendering of the invoice PDF. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description:
			'Send an invoice via e-mail. Teamleader emails the invoice to the recipients given. Needs `id`, `content`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.sendViaPeppol': {
		riskLevel: 'destructive',
		description:
			'Send an invoice via the Peppol network. Delivers the booked invoice to the customer over the Peppol network. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.update': {
		riskLevel: 'write',
		description:
			'Update a draft invoice. Booked invoices cannot be updated. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'invoices.updateBooked': {
		riskLevel: 'destructive',
		description:
			'Update a booked invoice. Only available when editing booked invoices is allowed through the settings. Changes an invoice that is already booked. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyMilestones.close': {
		riskLevel: 'write',
		description:
			'Close a milestone. All open tasks will be closed, open meetings will remain open. Closing the last open milestone will also close the project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyMilestones.create': {
		riskLevel: 'write',
		description:
			"Create a new milestone. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `project_id`, `due_on`, `name`, `responsible_user_id`. Answers with the new record's `id` and `type`.",
	},
	'legacyMilestones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a milestone. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyMilestones.get': {
		riskLevel: 'read',
		description:
			'Get details for a single milestone. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`.',
	},
	'legacyMilestones.list': {
		riskLevel: 'read',
		description:
			'Get a list of project milestones. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Takes `filter`, `page`, `sort`. Filters: `ids`, `project_id`, `status`, `due_before`, `due_after`, `term`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `starts_on`, `due_on`, order `asc` or `desc`.',
	},
	'legacyMilestones.open': {
		riskLevel: 'write',
		description:
			"(Re)open a milestone. If the milestone's project is closed, the project will be reopened. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'legacyMilestones.update': {
		riskLevel: 'write',
		description:
			'Update a milestone. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyProjects.addParticipant': {
		riskLevel: 'write',
		description:
			'Add a participant to a project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`, `participant`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyProjects.close': {
		riskLevel: 'write',
		description:
			'Closes a project, all its phases, and all tasks within each phase (but not meetings). Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyProjects.create': {
		riskLevel: 'write',
		description:
			"Create a new project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `title`, `starts_on`, `milestones`, `participants`. Answers with the new record's `id` and `type`.",
	},
	'legacyProjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyProjects.get': {
		riskLevel: 'read',
		description:
			'Get details for a single project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`.',
	},
	'legacyProjects.list': {
		riskLevel: 'read',
		description:
			'Get a list of projects. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Takes `filter`, `page`, `sort`. Filters: `customer`, `status`, `participant_id`, `term`, `updated_since`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `due_on`, `title`, `created_at`, order `asc` or `desc`.',
	},
	'legacyProjects.reopen': {
		riskLevel: 'write',
		description:
			'Reopens a project, changing its status to "active". Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyProjects.update': {
		riskLevel: 'write',
		description:
			'Update a project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'legacyProjects.updateParticipant': {
		riskLevel: 'write',
		description:
			"Update a participant's role for a project. Old projects module: on an account that uses the new one (accounts.getProjectsVersion), use projects.* instead. Needs `id`, `role`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'levelTwoAreas.list': {
		riskLevel: 'read',
		description:
			'Get a list of level two areas (which correspond to provinces, departments or states in most countries). Needs `country`.',
	},
	'lostReasons.list': {
		riskLevel: 'read',
		description:
			'Get a list of lost reasons for deals. Takes `filter`, `page`, `sort`. Filters: `ids`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `name`, order `asc` or `desc`.',
	},
	'mailTemplates.list': {
		riskLevel: 'read',
		description:
			'Get a list of all mail templates. Needs `filter`. The filter needs `type`. Filters: `department_id`, `type`.',
	},
	'meetings.complete': {
		riskLevel: 'write',
		description:
			'Mark a meeting as complete. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'meetings.createReport': {
		riskLevel: 'write',
		description:
			"Creates a report for a meeting. Needs `id`, `attach_to`. Answers with the new record's `id` and `type`.",
	},
	'meetings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a meeting. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description: 'Get information about a meeting. Needs `id`.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'Get a list of meetings. Takes `filter`, `page`, `sort`, `includes`. Filters: `ids`, `employee_id`, `start_date`, `end_date`, `milestone_id`, `group_id`, `term`, `recurrence_id`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `scheduled_at`, order `asc` or `desc`.',
	},
	'meetings.schedule': {
		riskLevel: 'write',
		description:
			"Schedule a meeting. Needs `title`, `starts_at`, `ends_at`, `attendees`. Answers with the new record's `id` and `type`.",
	},
	'meetings.update': {
		riskLevel: 'write',
		description:
			'Update a meeting. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'migrate.getActivityTypeId': {
		riskLevel: 'read',
		description:
			'Translates `meeting`, `call` and `task` into their respective activity type UUID. Takes `type`.',
	},
	'migrate.getId': {
		riskLevel: 'read',
		description:
			'Translates an ID from the deprecated API into a new UUID. Takes `type`, `id`.',
	},
	'migrate.getTaxRateId': {
		riskLevel: 'read',
		description:
			'Translates tax rates from the deprecated API into a new UUID tax rate. Takes `department_id`, `tax_rate`.',
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			"Create a new note. Needs `subject`, `content`. Answers with the new record's `id` and `type`.",
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a note. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Get a list of all notes. Needs `filter`. The filter needs `subject`. Filters: `subject`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'notes.update': {
		riskLevel: 'write',
		description:
			'Update an existing note. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get details for a single order. Needs `id`.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Get a list of orders. Takes `filter`, `page`, `includes`. Filters: `ids`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description:
			'Get a list of payment methods. Takes `filter`, `page`. Filters: `ids`, `status`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'paymentTerms.list': {
		riskLevel: 'read',
		description: 'Get a list of available payment terms. Takes no fields.',
	},
	'plannableItems.get': {
		riskLevel: 'read',
		description:
			'Returns the info for a single plannable item, either by ID or source if the ID is unknown. Takes `id`, `source`.',
	},
	'plannableItems.list': {
		riskLevel: 'read',
		description:
			'Lists all plannable items that match the optional filters provided. Takes `filter`, `page`, `sort`. Filters: `ids`, `types`, `term`, `start_date`, `end_date`, `project_ids`, `assignees`, `work_type_ids` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `id`, `end_date`, `total_duration`, order `asc` or `desc`.',
	},
	'priceLists.list': {
		riskLevel: 'read',
		description: 'Get a list of priceLists. Takes `filter`. Filters: `ids`.',
	},
	'productCategories.list': {
		riskLevel: 'read',
		description:
			'Get a list of product categories. They are used as a ledger account, which is important for accounting. Takes `filter`. Filters: `department_id`.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			"Add a new product. Answers with the new record's `id` and `type`.",
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a product. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get details for a single product. Needs `id`.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Get a list of products. Takes `filter`, `page`. Filters: `ids`, `term`, `updated_since`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update a product. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectExternalParties.addToProject': {
		riskLevel: 'write',
		description:
			'Add an external party to a project. Needs `project_id`, `customer`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectExternalParties.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an external party. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectExternalParties.update': {
		riskLevel: 'write',
		description:
			'Update an external party. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectGroups.assign': {
		riskLevel: 'write',
		description:
			'Assign a user or a team to a group. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectGroups.create': {
		riskLevel: 'write',
		description:
			"Create a group. All properties except for `title` and `project_id` are optional. Needs `project_id`, `title`. Answers with the new record's `id` and `type`.",
	},
	'projectGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group. Needs `id`, `delete_strategy`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectGroups.duplicate': {
		riskLevel: 'write',
		description:
			"Duplicate a group and its entities, without any time trackings. Needs `origin_id`. Answers with the new record's `id` and `type`.",
	},
	'projectGroups.get': {
		riskLevel: 'read',
		description: 'Returns all the information for one group. Needs `id`.',
	},
	'projectGroups.list': {
		riskLevel: 'read',
		description:
			'Lists all the groups that match the optional filters provided. Takes `filter`, `page`. Filters: `ids`, `project_id`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'projectGroups.unassign': {
		riskLevel: 'write',
		description:
			'Unassign a user or a team from a group. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectGroups.update': {
		riskLevel: 'write',
		description:
			'Update a group. All attributes except for `id` are optional. Providing `null` will clear that value from the project (for properties that are nullable). Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectLines.addToGroup': {
		riskLevel: 'write',
		description:
			'Add an existing task or material to a group. Needs `line_id`, `group_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectLines.list': {
		riskLevel: 'read',
		description:
			'All line types (tasks, materials, groups) can be side-loaded. Needs `project_id`. Filters: `types`, `assignees`.',
	},
	'projectLines.removeFromGroup': {
		riskLevel: 'write',
		description:
			'Remove a task or material from the group it is currently in. Needs `line_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectMaterials.assign': {
		riskLevel: 'write',
		description:
			'Assign a user or a team to a material. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectMaterials.create': {
		riskLevel: 'write',
		description:
			"Create a material. All properties except for `title` and `project_id` are optional. Needs `project_id`, `title`. Answers with the new record's `id` and `type`.",
	},
	'projectMaterials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a material. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectMaterials.duplicate': {
		riskLevel: 'write',
		description:
			"Duplicate a material. Needs `origin_id`. Answers with the new record's `id` and `type`.",
	},
	'projectMaterials.get': {
		riskLevel: 'read',
		description: 'Returns all the information for one material. Needs `id`.',
	},
	'projectMaterials.list': {
		riskLevel: 'read',
		description:
			'Lists all the materials that match the optional filters provided. Takes `filter`, `page`. Filters: `ids`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'projectMaterials.unassign': {
		riskLevel: 'write',
		description:
			'Unassign a user or a team from a material. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectMaterials.update': {
		riskLevel: 'write',
		description:
			'Update a material. All attributes except for `id` are optional. Providing `null` will clear that value from the project (for properties that are nullable). Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectTasks.assign': {
		riskLevel: 'write',
		description:
			'Assign a user or a team to a task. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectTasks.create': {
		riskLevel: 'write',
		description:
			"Create a task. All properties except for `title` and `project_id` are optional. Needs `project_id`, `title`. Answers with the new record's `id` and `type`.",
	},
	'projectTasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a task. Needs `id`, `delete_strategy`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectTasks.duplicate': {
		riskLevel: 'write',
		description:
			"Duplicate a task, without its time trackings. Needs `origin_id`. Answers with the new record's `id` and `type`.",
	},
	'projectTasks.get': {
		riskLevel: 'read',
		description: 'Returns all the information for one task. Needs `id`.',
	},
	'projectTasks.list': {
		riskLevel: 'read',
		description:
			'Lists all the tasks that match the optional filters provided. Takes `filter`, `page`. Filters: `ids`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'projectTasks.unassign': {
		riskLevel: 'write',
		description:
			'Unassign a user or a team from a task. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projectTasks.update': {
		riskLevel: 'write',
		description:
			'Update a task. All attributes except for `id` are optional. Providing `null` will clear that value from the project (for properties that are nullable). Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projects.addCustomer': {
		riskLevel: 'write',
		description:
			"Add a customer to the project. Doesn't fail if the customer was already added. Needs `id`, `customer`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.addDeal': {
		riskLevel: 'write',
		description:
			"Add a deal to the project. Doesn't fail if the deal was already added. Needs `id`, `deal_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.addOwner': {
		riskLevel: 'write',
		description:
			"Add a user as owner. Doesn't fail if the user was already added. Needs `id`, `user_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.addQuotation': {
		riskLevel: 'write',
		description:
			"Add a quotation to the project. Doesn't fail if the quotation was already added. Needs `id`, `quotation_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.assign': {
		riskLevel: 'write',
		description:
			'Assign a user or a team to a project. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projects.close': {
		riskLevel: 'write',
		description:
			'Mark a project as closed. Needs `id`, `closing_strategy`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			"Create a new project. Only `title` is required. All the other fields are optional. Needs `title`. Answers with the new record's `id` and `type`.",
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project. Needs `id`, `delete_strategy`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projects.duplicate': {
		riskLevel: 'write',
		description:
			"Duplicate a project. Needs `id`, `title`. Answers with the new record's `id` and `type`.",
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Returns all the information of a single project. Needs `id`.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Lists all projects that match the optional filters provided. Takes `filter`, `page`, `sort`, `includes`. Filters: `ids`, `status`, `quotation_ids`, `deal_ids`, `term`, `customers`, `customer_name`, `external_party_name` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `amount_billed`, `amount_paid`, `amount_unbilled`, `cost`, `created_at`, `customer`, `end_date`, `external_budget_spent`, `external_budget`, `internal_budget` and more, order `asc` or `desc`.',
	},
	'projects.removeCustomer': {
		riskLevel: 'write',
		description:
			"Remove a customer from the project. Doesn't fail if the customer was not added. Needs `id`, `customer`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.removeDeal': {
		riskLevel: 'write',
		description:
			"Remove a deal from the project. Doesn't fail if the deal was already removed. Needs `id`, `deal_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.removeOwner': {
		riskLevel: 'write',
		description:
			"Remove a user as owner. Doesn't fail if the user wasn't linked. Needs `id`, `user_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.removeQuotation': {
		riskLevel: 'write',
		description:
			"Remove a quotation from the project. Doesn't fail if the quotation was already removed. Needs `id`, `quotation_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'projects.reopen': {
		riskLevel: 'write',
		description:
			'Reopen a closed project. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projects.unassign': {
		riskLevel: 'write',
		description:
			'Unassign a user or a team from a project. Needs `id`, `assignee`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Update a project. All attributes except for `id` are optional. Providing `null` will clear that value from the project (for properties that are nullable). Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'quotations.accept': {
		riskLevel: 'write',
		description:
			'Mark a quotation as accepted. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'quotations.create': {
		riskLevel: 'write',
		description:
			"Create a quotation. Needs `deal_id`. Answers with the new record's `id` and `type`.",
	},
	'quotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a quotation. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'quotations.download': {
		riskLevel: 'read',
		description:
			'Download a quotation in a specific format. Needs `id`, `format`.',
	},
	'quotations.get': {
		riskLevel: 'read',
		description: 'Get a quotation. Needs `id`.',
	},
	'quotations.list': {
		riskLevel: 'read',
		description:
			'Get a list of quotations. Takes `filter`, `page`. Filters: `ids`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'quotations.send': {
		riskLevel: 'destructive',
		description:
			'Send a quotation. Teamleader emails the quotation to the recipients given. Needs `quotations`, `recipients`, `subject`, `content`, `language`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'quotations.update': {
		riskLevel: 'write',
		description:
			'Update a quotation. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.approve': {
		riskLevel: 'write',
		description:
			'Approve a receipt. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.create': {
		riskLevel: 'write',
		description:
			"Adds a receipt. Needs `title`, `currency`. Answers with the new record's `id` and `type`.",
	},
	'receipts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a receipt. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.get': {
		riskLevel: 'read',
		description: 'Get details for a single receipt. Needs `id`.',
	},
	'receipts.listPayments': {
		riskLevel: 'read',
		description: 'List payments for a(n incoming) receipt. Needs `id`.',
	},
	'receipts.markAsPendingReview': {
		riskLevel: 'write',
		description:
			'Mark a receipt as pending review. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.refuse': {
		riskLevel: 'write',
		description:
			'Refuse a receipt. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.registerPayment': {
		riskLevel: 'destructive',
		description:
			"Register a payment for a(n incoming) receipt. Needs `id`, `payment`, `paid_at`. Answers with the new record's `id` and `type`.",
	},
	'receipts.removePayment': {
		riskLevel: 'destructive',
		description:
			'Remove a payment from a receipt. Needs `id`, `payment_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.sendToBookkeeping': {
		riskLevel: 'destructive',
		description:
			"Send a receipt to bookkeeping for processing. Sends the document to the account's external bookkeeping platform. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.",
	},
	'receipts.update': {
		riskLevel: 'write',
		description:
			'Updates a receipt. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'receipts.updatePayment': {
		riskLevel: 'destructive',
		description:
			'Update a payment for a(n incoming) receipt. Needs `id`, `payment_id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'reservations.create': {
		riskLevel: 'write',
		description:
			"Create a new reservation. Needs `plannable_item_id`, `date`, `duration`, `assignee`. Answers with the new record's `id` and `type`.",
	},
	'reservations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a reservation. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'reservations.list': {
		riskLevel: 'read',
		description:
			'Lists all reservations that match the optional filters provided. Takes `filter`, `page`. Filters: `plannable_item_ids`, `project_ids`, `work_type_ids`, `start_date`, `end_date`, `assignees`, `sources`, `source_types` and more. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'reservations.update': {
		riskLevel: 'write',
		description:
			'Update an existing reservation. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Create a new subscription. Teamleader then creates (and, as set, books or sends) an invoice on each billing date. Needs `invoicee`, `department_id`, `starts_on`, `billing_cycle`, `title`, `grouped_lines`, `payment_term`, `invoice_generation`. Answers with the new record's `id` and `type`.",
	},
	'subscriptions.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a subscription. Stops all future invoices of the subscription. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Get details for a single subscription. Needs `id`.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Get a list of subscriptions. Takes `filter`, `page`, `sort`. Filters: `ids`, `invoice_id`, `deal_id`, `department_id`, `customer`, `status`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `title`, `created_at`, `status`, order `asc` or `desc`.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update a subscription. Changes what future invoices of the subscription bill and to whom. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Get a list of tags. Takes `page`, `sort`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `tag`, order `asc` or `desc`.',
	},
	'tasks.complete': {
		riskLevel: 'write',
		description:
			'Mark a task as complete. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			"Create a new task. Needs `title`, `due_on`, `work_type_id`. Answers with the new record's `id` and `type`.",
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a task. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get information about a task. Needs `id`.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Get a list of tasks. Takes `filter`, `page`, `sort`. Filters: `ids`, `user_id`, `milestone_id`, `completed`, `scheduled`, `due_by`, `due_from`, `term` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `created_at`, `due_on`, order `asc` or `desc`.',
	},
	'tasks.reopen': {
		riskLevel: 'write',
		description:
			'Reopen a task that had been marked as complete. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'tasks.schedule': {
		riskLevel: 'write',
		description:
			"Schedule a task in a user's calendar. Without `assignee_id`, the task is scheduled in your own calendar. Needs `id`, `starts_at`, `ends_at`. Answers with the new record's `id` and `type`.",
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Update a task. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'taxRates.list': {
		riskLevel: 'read',
		description:
			'Get a list of available tax rates. Takes `filter`, `page`, `sort`, `includes`. Filters: `department_id`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `department_id`, `rate`, `description`, order `asc` or `desc`.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Gets a list of all teams. Takes `filter`, `sort`. Filters: `ids`, `term`, `team_lead_id`. Sorts with `sort: [{ field, order }]`, field one of `name`, order `asc` or `desc`.',
	},
	'ticketStatus.list': {
		riskLevel: 'read',
		description:
			'Get a list of ticket statuses. Takes `filter`. Filters: `ids`.',
	},
	'tickets.addInternalMessage': {
		riskLevel: 'write',
		description: 'Adds an internal message to a ticket. Needs `id`, `body`.',
	},
	'tickets.addReply': {
		riskLevel: 'destructive',
		description:
			'Adds a message to a ticket. The reply is emailed to the customer on the ticket. Needs `id`, `body`.',
	},
	'tickets.create': {
		riskLevel: 'destructive',
		description:
			"Create a ticket. With `initial_reply` left out (Teamleader's default, `automatic`), Teamleader emails the customer the autoreply set up on the account; pass `initial_reply: 'disabled'` to create the ticket without it. Needs `subject`, `customer`, `ticket_status_id`. Answers with the new record's `id` and `type`.",
	},
	'tickets.get': {
		riskLevel: 'read',
		description: 'Get details for a single ticket. Needs `id`.',
	},
	'tickets.getMessage': {
		riskLevel: 'read',
		description: 'Gets the ticket message. Takes `message_id`.',
	},
	'tickets.importMessage': {
		riskLevel: 'write',
		description:
			'Imports an existing message to a ticket. Needs `id`, `body`, `sent_by`, `sent_at`.',
	},
	'tickets.list': {
		riskLevel: 'read',
		description:
			'Get a list of tickets. Takes `filter`, `page`. Filters: `ids`, `relates_to`, `project_ids`, `assignee_ids`, `exclude`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'tickets.listMessages': {
		riskLevel: 'read',
		description:
			'Lists messages of a ticket. Takes `id`, `filter`, `page`. Filters: `type`, `created_before`, `created_after`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'tickets.update': {
		riskLevel: 'write',
		description:
			'Update a ticket. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'timeTracking.create': {
		riskLevel: 'write',
		description:
			"Add tracked time. Takes `work_type_id`, `description`, `subject`, `invoiceable`, `user_id`. Answers with the new record's `id` and `type`.",
	},
	'timeTracking.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a tracked time. Needs `id`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'timeTracking.get': {
		riskLevel: 'read',
		description: 'Get information about tracked time. Needs `id`.',
	},
	'timeTracking.list': {
		riskLevel: 'read',
		description:
			'Get a list of tracked time. Takes `filter`, `sort`, `page`, `includes`. Filters: `ids`, `user_id`, `started_after`, `started_before`, `ended_after`, `ended_before`, `subject`, `subject_types` and more. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `starts_on`, order `asc` or `desc`.',
	},
	'timeTracking.resume': {
		riskLevel: 'write',
		description:
			"Start a new timer based on previously tracked time. Needs `id`. Answers with the new record's `id` and `type`.",
	},
	'timeTracking.update': {
		riskLevel: 'write',
		description:
			'Update tracked time. Needs `id`, `duration`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'timers.getCurrent': {
		riskLevel: 'read',
		description: 'Get the current running timer. Takes no fields.',
	},
	'timers.start': {
		riskLevel: 'write',
		description:
			"Start a new timer. Takes `work_type_id`, `started_at`, `description`, `subject`, `invoiceable`. Answers with the new record's `id` and `type`.",
	},
	'timers.stop': {
		riskLevel: 'write',
		description:
			"Stop the current timer. This will add a new time tracking in the background. Takes no fields. Answers with the new record's `id` and `type`.",
	},
	'timers.update': {
		riskLevel: 'write',
		description:
			'Update the current timer. Only possible if there is a timer running. Takes `work_type_id`, `started_at`, `description`, `subject`, `invoiceable`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'unitsOfMeasure.list': {
		riskLevel: 'read',
		description: 'Get a list of units of measure. Takes no fields.',
	},
	'userAvailability.getDaily': {
		riskLevel: 'read',
		description:
			'Returns the daily availability for all users. Needs `period`. Filters: `assignees`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'userAvailability.getTotal': {
		riskLevel: 'read',
		description:
			'Returns the total availability for all users. Needs `period`. Filters: `assignees`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'userSchedules.list': {
		riskLevel: 'read',
		description:
			'Returns the working schedules of one or more users, expanded per day over a date range of at most 7 days. Only available with the *Weekly working schedule* feature. Needs `filter`. The filter needs `user_ids`, `from`, `until`. Filters: `user_ids`, `from`, `until`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get details for a single user. Needs `id`.',
	},
	'users.getMe': {
		riskLevel: 'read',
		description: 'Get the current authenticated user. Takes no fields.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Get a list of all users. Takes `filter`, `sort`, `page`. Filters: `ids`, `term`, `status`. Paged with `page.size` (20 by default) and `page.number`. Sorts with `sort: [{ field, order }]`, field one of `first_name`, `last_name`, `email`, `function`, order `asc` or `desc`.',
	},
	'users.listDaysOff': {
		riskLevel: 'read',
		description:
			'Returns information about days off of a given user. Needs `id`. Filters: `starts_after`, `ends_before`. Paged with `page.size` (20 by default) and `page.number`.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List registered webhooks ordered by URL. Takes no fields.',
	},
	'webhooks.register': {
		riskLevel: 'destructive',
		description:
			'Register a new webhook. Teamleader then posts every event of the given types to the URL, with no signature (the register body takes only `url` and `types`). Needs `url`, `types`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'webhooks.unregister': {
		riskLevel: 'destructive',
		description:
			'Unregister a webhook. Stops the deliveries for these event types to that URL. Needs `url`, `types`. Teamleader answers 204 with no body; the plugin returns `{ success: true }`.',
	},
	'withholdingTaxRates.list': {
		riskLevel: 'read',
		description:
			'Get a list of available withholding tax rates. Takes `filter`. Filters: `department_id`.',
	},
	'workTypes.list': {
		riskLevel: 'read',
		description:
			'Get a list of all work types, sorted alphabetically (on their name). Takes `filter`, `page`. Filters: `ids`, `term`. Paged with `page.size` (20 by default) and `page.number`.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof teamleaderEndpointsNested
>;
