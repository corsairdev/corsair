// Generated with endpoints/operation-types.ts from Sellsy's OpenAPI spec:
// one entry per operation in sellsy-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sellsySchemaEntry } from './openapi-schema';
import { createSellsyOperation as op } from './operations';

export const sellsyEndpointsNested = {
	accountingCodes: {
		create: op('accountingCodes.create'),
		delete: op('accountingCodes.delete'),
		list: op('accountingCodes.list'),
		searchAccountingCodes: op('accountingCodes.searchAccountingCodes'),
	},
	accountingJournal: {
		create: op('accountingJournal.create'),
		exportAccountingJournal: op('accountingJournal.exportAccountingJournal'),
		get: op('accountingJournal.get'),
		list: op('accountingJournal.list'),
	},
	accounts: {
		activateConformities: op('accounts.activateConformities'),
		getConformities: op('accounts.getConformities'),
		getDocuments: op('accounts.getDocuments'),
	},
	activities: {
		create: op('activities.create'),
		exportCrm: op('activities.exportCrm'),
		getCrm: op('activities.getCrm'),
		metaCrmMetas: op('activities.metaCrmMetas'),
		searchCrm: op('activities.searchCrm'),
	},
	addresses: {
		list: op('addresses.list'),
	},
	ai: {
		extractExtraction: op('ai.extractExtraction'),
	},
	assignedStaffLabels: {
		list: op('assignedStaffLabels.list'),
	},
	calendarEvents: {
		create: op('calendarEvents.create'),
		delete: op('calendarEvents.delete'),
		get: op('calendarEvents.get'),
		getLabels: op('calendarEvents.getLabels'),
		list: op('calendarEvents.list'),
		searchCalendarEvents: op('calendarEvents.searchCalendarEvents'),
		update: op('calendarEvents.update'),
	},
	calendars: {
		list: op('calendars.list'),
	},
	checkLabels: {
		list: op('checkLabels.list'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		searchComments: op('comments.searchComments'),
		update: op('comments.update'),
	},
	companies: {
		convert: op('companies.convert'),
		create: op('companies.create'),
		createAddresses: op('companies.createAddresses'),
		createPayments: op('companies.createPayments'),
		delete: op('companies.delete'),
		deleteAddresses: op('companies.deleteAddresses'),
		exportCompanies: op('companies.exportCompanies'),
		get: op('companies.get'),
		getAddresses: op('companies.getAddresses'),
		getCompanyAddress: op('companies.getCompanyAddress'),
		getContacts: op('companies.getContacts'),
		getCustomFields: op('companies.getCustomFields'),
		getFavouriteFilters: op('companies.getFavouriteFilters'),
		getFiles: op('companies.getFiles'),
		getSmartTags: op('companies.getSmartTags'),
		linkContacts: op('companies.linkContacts'),
		linkSmartTags: op('companies.linkSmartTags'),
		list: op('companies.list'),
		searchCompanies: op('companies.searchCompanies'),
		setSharing: op('companies.setSharing'),
		unlinkContacts: op('companies.unlinkContacts'),
		update: op('companies.update'),
		updateAddresses: op('companies.updateAddresses'),
		updateContacts: op('companies.updateContacts'),
		updateCustomFields: op('companies.updateCustomFields'),
	},
	contacts: {
		create: op('contacts.create'),
		createAddresses: op('contacts.createAddresses'),
		delete: op('contacts.delete'),
		deleteAddresses: op('contacts.deleteAddresses'),
		exportContacts: op('contacts.exportContacts'),
		get: op('contacts.get'),
		getAddresses: op('contacts.getAddresses'),
		getCompanies: op('contacts.getCompanies'),
		getContactAddress: op('contacts.getContactAddress'),
		getCustomFields: op('contacts.getCustomFields'),
		getFavouriteFilters: op('contacts.getFavouriteFilters'),
		getFiles: op('contacts.getFiles'),
		getSmartTags: op('contacts.getSmartTags'),
		linkSmartTags: op('contacts.linkSmartTags'),
		list: op('contacts.list'),
		searchContacts: op('contacts.searchContacts'),
		setSharing: op('contacts.setSharing'),
		update: op('contacts.update'),
		updateAddresses: op('contacts.updateAddresses'),
		updateCustomFields: op('contacts.updateCustomFields'),
	},
	countries: {
		list: op('countries.list'),
	},
	creditNotes: {
		compute: op('creditNotes.compute'),
		create: op('creditNotes.create'),
		get: op('creditNotes.get'),
		getCustomFields: op('creditNotes.getCustomFields'),
		getFavouriteFilters: op('creditNotes.getFavouriteFilters'),
		getFiles: op('creditNotes.getFiles'),
		getInvoices: op('creditNotes.getInvoices'),
		getPayments: op('creditNotes.getPayments'),
		getSmartTags: op('creditNotes.getSmartTags'),
		linkDiscountInclTaxes: op('creditNotes.linkDiscountInclTaxes'),
		linkInvoices: op('creditNotes.linkInvoices'),
		linkPayments: op('creditNotes.linkPayments'),
		linkSmartTags: op('creditNotes.linkSmartTags'),
		list: op('creditNotes.list'),
		searchCreditNotes: op('creditNotes.searchCreditNotes'),
		setSharing: op('creditNotes.setSharing'),
		unlinkDiscountInclTaxes: op('creditNotes.unlinkDiscountInclTaxes'),
		unlinkInvoices: op('creditNotes.unlinkInvoices'),
		unlinkPayments: op('creditNotes.unlinkPayments'),
		update: op('creditNotes.update'),
		updateCustomFields: op('creditNotes.updateCustomFields'),
		validate: op('creditNotes.validate'),
	},
	currencies: {
		list: op('currencies.list'),
	},
	customActivities: {
		create: op('customActivities.create'),
		delete: op('customActivities.delete'),
		get: op('customActivities.get'),
		list: op('customActivities.list'),
		search: op('customActivities.search'),
		update: op('customActivities.update'),
	},
	customActivityTypes: {
		create: op('customActivityTypes.create'),
		get: op('customActivityTypes.get'),
		list: op('customActivityTypes.list'),
		update: op('customActivityTypes.update'),
	},
	customFields: {
		create: op('customFields.create'),
		get: op('customFields.get'),
		list: op('customFields.list'),
	},
	deliveries: {
		create: op('deliveries.create'),
		get: op('deliveries.get'),
		list: op('deliveries.list'),
		setSharing: op('deliveries.setSharing'),
	},
	depositInvoices: {
		compute: op('depositInvoices.compute'),
		create: op('depositInvoices.create'),
		get: op('depositInvoices.get'),
		getCreditNotes: op('depositInvoices.getCreditNotes'),
		getCustomFields: op('depositInvoices.getCustomFields'),
		getFiles: op('depositInvoices.getFiles'),
		getPayments: op('depositInvoices.getPayments'),
		getSmartTags: op('depositInvoices.getSmartTags'),
		linkPayments: op('depositInvoices.linkPayments'),
		linkSmartTags: op('depositInvoices.linkSmartTags'),
		list: op('depositInvoices.list'),
		prepare: op('depositInvoices.prepare'),
		quickCreate: op('depositInvoices.quickCreate'),
		searchDepositInvoices: op('depositInvoices.searchDepositInvoices'),
		setSharing: op('depositInvoices.setSharing'),
		unlinkPayments: op('depositInvoices.unlinkPayments'),
		update: op('depositInvoices.update'),
		updateCustomFields: op('depositInvoices.updateCustomFields'),
		validate: op('depositInvoices.validate'),
	},
	directories: {
		create: op('directories.create'),
		delete: op('directories.delete'),
		get: op('directories.get'),
		getFiles: op('directories.getFiles'),
		update: op('directories.update'),
	},
	discountInclTaxes: {
		create: op('discountInclTaxes.create'),
		delete: op('discountInclTaxes.delete'),
		get: op('discountInclTaxes.get'),
		list: op('discountInclTaxes.list'),
		update: op('discountInclTaxes.update'),
	},
	documentLayouts: {
		list: op('documentLayouts.list'),
	},
	documents: {
		convertModels: op('documents.convertModels'),
		createModels: op('documents.createModels'),
		deleteModels: op('documents.deleteModels'),
		getModel: op('documents.getModel'),
		getModels: op('documents.getModels'),
		getModelsTags: op('documents.getModelsTags'),
		searchModels: op('documents.searchModels'),
		setSharingModels: op('documents.setSharingModels'),
		updateModels: op('documents.updateModels'),
	},
	email: {
		create: op('email.create'),
		getAuthenticate: op('email.getAuthenticate'),
		getEmailTemplate: op('email.getEmailTemplate'),
		getEmailTemplateWithContent: op('email.getEmailTemplateWithContent'),
		getSystemTemplates: op('email.getSystemTemplates'),
		getTemplates: op('email.getTemplates'),
		getTemplatesTags: op('email.getTemplatesTags'),
		validateDomain: op('email.validateDomain'),
	},
	emails: {
		get: op('emails.get'),
		getThreads: op('emails.getThreads'),
	},
	estimates: {
		cancelEsignEstimate: op('estimates.cancelEsignEstimate'),
		compute: op('estimates.compute'),
		create: op('estimates.create'),
		createSignature: op('estimates.createSignature'),
		exportEstimates: op('estimates.exportEstimates'),
		get: op('estimates.get'),
		getCustomFields: op('estimates.getCustomFields'),
		getEsignEstimate: op('estimates.getEsignEstimate'),
		getFavouriteFilters: op('estimates.getFavouriteFilters'),
		getFiles: op('estimates.getFiles'),
		getPayments: op('estimates.getPayments'),
		getSmartTags: op('estimates.getSmartTags'),
		linkDiscountInclTaxes: op('estimates.linkDiscountInclTaxes'),
		linkPayments: op('estimates.linkPayments'),
		linkSmartTags: op('estimates.linkSmartTags'),
		list: op('estimates.list'),
		searchEstimates: op('estimates.searchEstimates'),
		setSharing: op('estimates.setSharing'),
		unlinkDiscountInclTaxes: op('estimates.unlinkDiscountInclTaxes'),
		unlinkPayments: op('estimates.unlinkPayments'),
		update: op('estimates.update'),
		updateCustomFields: op('estimates.updateCustomFields'),
		updateStatus: op('estimates.updateStatus'),
	},
	files: {
		delete: op('files.delete'),
		get: op('files.get'),
		update: op('files.update'),
	},
	fiscalYears: {
		list: op('fiscalYears.list'),
	},
	groups: {
		list: op('groups.list'),
	},
	individuals: {
		convert: op('individuals.convert'),
		create: op('individuals.create'),
		createAddresses: op('individuals.createAddresses'),
		createPayments: op('individuals.createPayments'),
		delete: op('individuals.delete'),
		deleteAddresses: op('individuals.deleteAddresses'),
		get: op('individuals.get'),
		getAddresses: op('individuals.getAddresses'),
		getContacts: op('individuals.getContacts'),
		getCustomFields: op('individuals.getCustomFields'),
		getFavouriteFilters: op('individuals.getFavouriteFilters'),
		getFiles: op('individuals.getFiles'),
		getIndividualAddress: op('individuals.getIndividualAddress'),
		getSmartTags: op('individuals.getSmartTags'),
		linkSmartTags: op('individuals.linkSmartTags'),
		list: op('individuals.list'),
		searchIndividuals: op('individuals.searchIndividuals'),
		setSharing: op('individuals.setSharing'),
		update: op('individuals.update'),
		updateAddresses: op('individuals.updateAddresses'),
		updateCustomFields: op('individuals.updateCustomFields'),
	},
	invoices: {
		compute: op('invoices.compute'),
		create: op('invoices.create'),
		exportInvoices: op('invoices.exportInvoices'),
		get: op('invoices.get'),
		getCreditNotes: op('invoices.getCreditNotes'),
		getCustomFields: op('invoices.getCustomFields'),
		getFavouriteFilters: op('invoices.getFavouriteFilters'),
		getFiles: op('invoices.getFiles'),
		getPayments: op('invoices.getPayments'),
		getSmartTags: op('invoices.getSmartTags'),
		linkCreditNotes: op('invoices.linkCreditNotes'),
		linkDiscountInclTaxes: op('invoices.linkDiscountInclTaxes'),
		linkPayments: op('invoices.linkPayments'),
		linkSmartTags: op('invoices.linkSmartTags'),
		list: op('invoices.list'),
		searchInvoices: op('invoices.searchInvoices'),
		setSharing: op('invoices.setSharing'),
		unlinkCreditNotes: op('invoices.unlinkCreditNotes'),
		unlinkDiscountInclTaxes: op('invoices.unlinkDiscountInclTaxes'),
		unlinkPayments: op('invoices.unlinkPayments'),
		update: op('invoices.update'),
		updateCustomFields: op('invoices.updateCustomFields'),
		validate: op('invoices.validate'),
	},
	items: {
		create: op('items.create'),
		createDeclinationsPriceExceptions: op(
			'items.createDeclinationsPriceExceptions',
		),
		createPriceExceptions: op('items.createPriceExceptions'),
		delete: op('items.delete'),
		deleteDeclinationsPriceExceptions: op(
			'items.deleteDeclinationsPriceExceptions',
		),
		deletePriceExceptions: op('items.deletePriceExceptions'),
		get: op('items.get'),
		getCustomFields: op('items.getCustomFields'),
		getDeclinations: op('items.getDeclinations'),
		getDeclinationsPriceExceptions: op('items.getDeclinationsPriceExceptions'),
		getDeclinationsPrices: op('items.getDeclinationsPrices'),
		getFavouriteFilters: op('items.getFavouriteFilters'),
		getPriceExceptions: op('items.getPriceExceptions'),
		getPrices: op('items.getPrices'),
		list: op('items.list'),
		putPrices: op('items.putPrices'),
		searchBarcodes: op('items.searchBarcodes'),
		searchDeclinations: op('items.searchDeclinations'),
		searchDeclinationsPriceExceptions: op(
			'items.searchDeclinationsPriceExceptions',
		),
		searchItems: op('items.searchItems'),
		searchPriceExceptions: op('items.searchPriceExceptions'),
		update: op('items.update'),
		updateCustomFields: op('items.updateCustomFields'),
		updateDeclinationsPriceExceptions: op(
			'items.updateDeclinationsPriceExceptions',
		),
		updatePriceExceptions: op('items.updatePriceExceptions'),
	},
	languages: {
		list: op('languages.list'),
	},
	listings: {
		exportExports: op('listings.exportExports'),
		getExports: op('listings.getExports'),
		listExports: op('listings.listExports'),
		rescheduleExports: op('listings.rescheduleExports'),
		searchExports: op('listings.searchExports'),
		updateExports: op('listings.updateExports'),
	},
	notifications: {
		create: op('notifications.create'),
		delete: op('notifications.delete'),
		getSettings: op('notifications.getSettings'),
		list: op('notifications.list'),
		markMarkAllAsRead: op('notifications.markMarkAllAsRead'),
		markMarkAsRead: op('notifications.markMarkAsRead'),
		putSettings: op('notifications.putSettings'),
	},
	ocr: {
		getPurInvoice: op('ocr.getPurInvoice'),
		getPurInvoiceMetas: op('ocr.getPurInvoiceMetas'),
		searchPurInvoice: op('ocr.searchPurInvoice'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		exportOpportunities: op('opportunities.exportOpportunities'),
		get: op('opportunities.get'),
		getCategories: op('opportunities.getCategories'),
		getCategoriesSources: op('opportunities.getCategoriesSources'),
		getCustomFields: op('opportunities.getCustomFields'),
		getFavouriteFilters: op('opportunities.getFavouriteFilters'),
		getFiles: op('opportunities.getFiles'),
		getOpportunitiesCategory: op('opportunities.getOpportunitiesCategory'),
		getPipelines: op('opportunities.getPipelines'),
		getPipelinesSteps: op('opportunities.getPipelinesSteps'),
		getSmartTags: op('opportunities.getSmartTags'),
		getSources: op('opportunities.getSources'),
		linkSmartTags: op('opportunities.linkSmartTags'),
		list: op('opportunities.list'),
		patchOpportunity: op('opportunities.patchOpportunity'),
		searchOpportunities: op('opportunities.searchOpportunities'),
		searchPipelines: op('opportunities.searchPipelines'),
		searchPipelinesSteps: op('opportunities.searchPipelinesSteps'),
		searchSources: op('opportunities.searchSources'),
		searchSteps: op('opportunities.searchSteps'),
		setSharing: op('opportunities.setSharing'),
		update: op('opportunities.update'),
		updateCustomFields: op('opportunities.updateCustomFields'),
		updateStepRank: op('opportunities.updateStepRank'),
	},
	orders: {
		cancelEsignOrder: op('orders.cancelEsignOrder'),
		compute: op('orders.compute'),
		create: op('orders.create'),
		createSignature: op('orders.createSignature'),
		get: op('orders.get'),
		getCustomFields: op('orders.getCustomFields'),
		getEsignOrder: op('orders.getEsignOrder'),
		getFavouriteFilters: op('orders.getFavouriteFilters'),
		getFiles: op('orders.getFiles'),
		getPayments: op('orders.getPayments'),
		getSmartTags: op('orders.getSmartTags'),
		linkDiscountInclTaxes: op('orders.linkDiscountInclTaxes'),
		linkPayments: op('orders.linkPayments'),
		linkSmartTags: op('orders.linkSmartTags'),
		list: op('orders.list'),
		searchOrders: op('orders.searchOrders'),
		setSharing: op('orders.setSharing'),
		unlinkDiscountInclTaxes: op('orders.unlinkDiscountInclTaxes'),
		unlinkPayments: op('orders.unlinkPayments'),
		update: op('orders.update'),
		updateCustomFields: op('orders.updateCustomFields'),
	},
	paymentTerms: {
		list: op('paymentTerms.list'),
	},
	payments: {
		create: op('payments.create'),
		delete: op('payments.delete'),
		get: op('payments.get'),
		getMethods: op('payments.getMethods'),
		getPaymentMethods: op('payments.getPaymentMethods'),
		list: op('payments.list'),
		searchMethods: op('payments.searchMethods'),
	},
	phoneCalls: {
		create: op('phoneCalls.create'),
		delete: op('phoneCalls.delete'),
		get: op('phoneCalls.get'),
		list: op('phoneCalls.list'),
		searchPhoneCalls: op('phoneCalls.searchPhoneCalls'),
		update: op('phoneCalls.update'),
	},
	profiles: {
		list: op('profiles.list'),
	},
	proformaInvoices: {
		getCustomFields: op('proformaInvoices.getCustomFields'),
		setSharing: op('proformaInvoices.setSharing'),
	},
	progressInvoices: {
		compute: op('progressInvoices.compute'),
		create: op('progressInvoices.create'),
		setSharing: op('progressInvoices.setSharing'),
		update: op('progressInvoices.update'),
	},
	proposals: {
		cancelEsignProposalDocument: op('proposals.cancelEsignProposalDocument'),
		createSignatureDocuments: op('proposals.createSignatureDocuments'),
		generateModelsGenerateDocument: op(
			'proposals.generateModelsGenerateDocument',
		),
		getDocuments: op('proposals.getDocuments'),
		getEsignProposalDocument: op('proposals.getEsignProposalDocument'),
		getModels: op('proposals.getModels'),
		getProposalModel: op('proposals.getProposalModel'),
		searchModels: op('proposals.searchModels'),
	},
	quotas: {
		get: op('quotas.get'),
	},
	rateCategories: {
		create: op('rateCategories.create'),
		delete: op('rateCategories.delete'),
		get: op('rateCategories.get'),
		list: op('rateCategories.list'),
		update: op('rateCategories.update'),
	},
	scopes: {
		getTree: op('scopes.getTree'),
		list: op('scopes.list'),
	},
	search: {
		list: op('search.list'),
	},
	settings: {
		getAccountingCharts: op('settings.getAccountingCharts'),
		getEmail: op('settings.getEmail'),
		getEmailTags: op('settings.getEmailTags'),
		getSubscription: op('settings.getSubscription'),
		putAccountingCharts: op('settings.putAccountingCharts'),
		putEmail: op('settings.putEmail'),
	},
	smartTags: {
		delete: op('smartTags.delete'),
		list: op('smartTags.list'),
	},
	staffs: {
		create: op('staffs.create'),
		deleteLicenses: op('staffs.deleteLicenses'),
		get: op('staffs.get'),
		list: op('staffs.list'),
		putLicenses: op('staffs.putLicenses'),
		searchStaffs: op('staffs.searchStaffs'),
		update: op('staffs.update'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		deletePaymentInstallments: op('subscriptions.deletePaymentInstallments'),
		get: op('subscriptions.get'),
		getPaymentInstallments: op('subscriptions.getPaymentInstallments'),
		list: op('subscriptions.list'),
		patchPaymentInstallments: op('subscriptions.patchPaymentInstallments'),
		searchPaymentInstallments: op('subscriptions.searchPaymentInstallments'),
		searchSubscriptions: op('subscriptions.searchSubscriptions'),
		update: op('subscriptions.update'),
		updatePaymentInstallments: op('subscriptions.updatePaymentInstallments'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		getLabels: op('tasks.getLabels'),
		list: op('tasks.list'),
		searchTasks: op('tasks.searchTasks'),
		update: op('tasks.update'),
	},
	taxes: {
		create: op('taxes.create'),
		delete: op('taxes.delete'),
		get: op('taxes.get'),
		getAccountingCodes: op('taxes.getAccountingCodes'),
		getTaxAccountingChart: op('taxes.getTaxAccountingChart'),
		list: op('taxes.list'),
		searchTaxes: op('taxes.searchTaxes'),
		update: op('taxes.update'),
		updateAccountingCodes: op('taxes.updateAccountingCodes'),
	},
	teams: {
		list: op('teams.list'),
	},
	timeline: {
		create: op('timeline.create'),
	},
	units: {
		list: op('units.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getEvents: op('webhooks.getEvents'),
		list: op('webhooks.list'),
		searchWebhooks: op('webhooks.searchWebhooks'),
		update: op('webhooks.update'),
	},
} as const;

export const sellsyEndpointSchemas = {
	'accountingCodes.create': sellsySchemaEntry('accountingCodes.create'),
	'accountingCodes.delete': sellsySchemaEntry('accountingCodes.delete'),
	'accountingCodes.list': sellsySchemaEntry('accountingCodes.list'),
	'accountingCodes.searchAccountingCodes': sellsySchemaEntry(
		'accountingCodes.searchAccountingCodes',
	),
	'accountingJournal.create': sellsySchemaEntry('accountingJournal.create'),
	'accountingJournal.exportAccountingJournal': sellsySchemaEntry(
		'accountingJournal.exportAccountingJournal',
	),
	'accountingJournal.get': sellsySchemaEntry('accountingJournal.get'),
	'accountingJournal.list': sellsySchemaEntry('accountingJournal.list'),
	'accounts.activateConformities': sellsySchemaEntry(
		'accounts.activateConformities',
	),
	'accounts.getConformities': sellsySchemaEntry('accounts.getConformities'),
	'accounts.getDocuments': sellsySchemaEntry('accounts.getDocuments'),
	'activities.create': sellsySchemaEntry('activities.create'),
	'activities.exportCrm': sellsySchemaEntry('activities.exportCrm'),
	'activities.getCrm': sellsySchemaEntry('activities.getCrm'),
	'activities.metaCrmMetas': sellsySchemaEntry('activities.metaCrmMetas'),
	'activities.searchCrm': sellsySchemaEntry('activities.searchCrm'),
	'addresses.list': sellsySchemaEntry('addresses.list'),
	'ai.extractExtraction': sellsySchemaEntry('ai.extractExtraction'),
	'assignedStaffLabels.list': sellsySchemaEntry('assignedStaffLabels.list'),
	'calendarEvents.create': sellsySchemaEntry('calendarEvents.create'),
	'calendarEvents.delete': sellsySchemaEntry('calendarEvents.delete'),
	'calendarEvents.get': sellsySchemaEntry('calendarEvents.get'),
	'calendarEvents.getLabels': sellsySchemaEntry('calendarEvents.getLabels'),
	'calendarEvents.list': sellsySchemaEntry('calendarEvents.list'),
	'calendarEvents.searchCalendarEvents': sellsySchemaEntry(
		'calendarEvents.searchCalendarEvents',
	),
	'calendarEvents.update': sellsySchemaEntry('calendarEvents.update'),
	'calendars.list': sellsySchemaEntry('calendars.list'),
	'checkLabels.list': sellsySchemaEntry('checkLabels.list'),
	'comments.create': sellsySchemaEntry('comments.create'),
	'comments.delete': sellsySchemaEntry('comments.delete'),
	'comments.get': sellsySchemaEntry('comments.get'),
	'comments.list': sellsySchemaEntry('comments.list'),
	'comments.searchComments': sellsySchemaEntry('comments.searchComments'),
	'comments.update': sellsySchemaEntry('comments.update'),
	'companies.convert': sellsySchemaEntry('companies.convert'),
	'companies.create': sellsySchemaEntry('companies.create'),
	'companies.createAddresses': sellsySchemaEntry('companies.createAddresses'),
	'companies.createPayments': sellsySchemaEntry('companies.createPayments'),
	'companies.delete': sellsySchemaEntry('companies.delete'),
	'companies.deleteAddresses': sellsySchemaEntry('companies.deleteAddresses'),
	'companies.exportCompanies': sellsySchemaEntry('companies.exportCompanies'),
	'companies.get': sellsySchemaEntry('companies.get'),
	'companies.getAddresses': sellsySchemaEntry('companies.getAddresses'),
	'companies.getCompanyAddress': sellsySchemaEntry(
		'companies.getCompanyAddress',
	),
	'companies.getContacts': sellsySchemaEntry('companies.getContacts'),
	'companies.getCustomFields': sellsySchemaEntry('companies.getCustomFields'),
	'companies.getFavouriteFilters': sellsySchemaEntry(
		'companies.getFavouriteFilters',
	),
	'companies.getFiles': sellsySchemaEntry('companies.getFiles'),
	'companies.getSmartTags': sellsySchemaEntry('companies.getSmartTags'),
	'companies.linkContacts': sellsySchemaEntry('companies.linkContacts'),
	'companies.linkSmartTags': sellsySchemaEntry('companies.linkSmartTags'),
	'companies.list': sellsySchemaEntry('companies.list'),
	'companies.searchCompanies': sellsySchemaEntry('companies.searchCompanies'),
	'companies.setSharing': sellsySchemaEntry('companies.setSharing'),
	'companies.unlinkContacts': sellsySchemaEntry('companies.unlinkContacts'),
	'companies.update': sellsySchemaEntry('companies.update'),
	'companies.updateAddresses': sellsySchemaEntry('companies.updateAddresses'),
	'companies.updateContacts': sellsySchemaEntry('companies.updateContacts'),
	'companies.updateCustomFields': sellsySchemaEntry(
		'companies.updateCustomFields',
	),
	'contacts.create': sellsySchemaEntry('contacts.create'),
	'contacts.createAddresses': sellsySchemaEntry('contacts.createAddresses'),
	'contacts.delete': sellsySchemaEntry('contacts.delete'),
	'contacts.deleteAddresses': sellsySchemaEntry('contacts.deleteAddresses'),
	'contacts.exportContacts': sellsySchemaEntry('contacts.exportContacts'),
	'contacts.get': sellsySchemaEntry('contacts.get'),
	'contacts.getAddresses': sellsySchemaEntry('contacts.getAddresses'),
	'contacts.getCompanies': sellsySchemaEntry('contacts.getCompanies'),
	'contacts.getContactAddress': sellsySchemaEntry('contacts.getContactAddress'),
	'contacts.getCustomFields': sellsySchemaEntry('contacts.getCustomFields'),
	'contacts.getFavouriteFilters': sellsySchemaEntry(
		'contacts.getFavouriteFilters',
	),
	'contacts.getFiles': sellsySchemaEntry('contacts.getFiles'),
	'contacts.getSmartTags': sellsySchemaEntry('contacts.getSmartTags'),
	'contacts.linkSmartTags': sellsySchemaEntry('contacts.linkSmartTags'),
	'contacts.list': sellsySchemaEntry('contacts.list'),
	'contacts.searchContacts': sellsySchemaEntry('contacts.searchContacts'),
	'contacts.setSharing': sellsySchemaEntry('contacts.setSharing'),
	'contacts.update': sellsySchemaEntry('contacts.update'),
	'contacts.updateAddresses': sellsySchemaEntry('contacts.updateAddresses'),
	'contacts.updateCustomFields': sellsySchemaEntry(
		'contacts.updateCustomFields',
	),
	'countries.list': sellsySchemaEntry('countries.list'),
	'creditNotes.compute': sellsySchemaEntry('creditNotes.compute'),
	'creditNotes.create': sellsySchemaEntry('creditNotes.create'),
	'creditNotes.get': sellsySchemaEntry('creditNotes.get'),
	'creditNotes.getCustomFields': sellsySchemaEntry(
		'creditNotes.getCustomFields',
	),
	'creditNotes.getFavouriteFilters': sellsySchemaEntry(
		'creditNotes.getFavouriteFilters',
	),
	'creditNotes.getFiles': sellsySchemaEntry('creditNotes.getFiles'),
	'creditNotes.getInvoices': sellsySchemaEntry('creditNotes.getInvoices'),
	'creditNotes.getPayments': sellsySchemaEntry('creditNotes.getPayments'),
	'creditNotes.getSmartTags': sellsySchemaEntry('creditNotes.getSmartTags'),
	'creditNotes.linkDiscountInclTaxes': sellsySchemaEntry(
		'creditNotes.linkDiscountInclTaxes',
	),
	'creditNotes.linkInvoices': sellsySchemaEntry('creditNotes.linkInvoices'),
	'creditNotes.linkPayments': sellsySchemaEntry('creditNotes.linkPayments'),
	'creditNotes.linkSmartTags': sellsySchemaEntry('creditNotes.linkSmartTags'),
	'creditNotes.list': sellsySchemaEntry('creditNotes.list'),
	'creditNotes.searchCreditNotes': sellsySchemaEntry(
		'creditNotes.searchCreditNotes',
	),
	'creditNotes.setSharing': sellsySchemaEntry('creditNotes.setSharing'),
	'creditNotes.unlinkDiscountInclTaxes': sellsySchemaEntry(
		'creditNotes.unlinkDiscountInclTaxes',
	),
	'creditNotes.unlinkInvoices': sellsySchemaEntry('creditNotes.unlinkInvoices'),
	'creditNotes.unlinkPayments': sellsySchemaEntry('creditNotes.unlinkPayments'),
	'creditNotes.update': sellsySchemaEntry('creditNotes.update'),
	'creditNotes.updateCustomFields': sellsySchemaEntry(
		'creditNotes.updateCustomFields',
	),
	'creditNotes.validate': sellsySchemaEntry('creditNotes.validate'),
	'currencies.list': sellsySchemaEntry('currencies.list'),
	'customActivities.create': sellsySchemaEntry('customActivities.create'),
	'customActivities.delete': sellsySchemaEntry('customActivities.delete'),
	'customActivities.get': sellsySchemaEntry('customActivities.get'),
	'customActivities.list': sellsySchemaEntry('customActivities.list'),
	'customActivities.search': sellsySchemaEntry('customActivities.search'),
	'customActivities.update': sellsySchemaEntry('customActivities.update'),
	'customActivityTypes.create': sellsySchemaEntry('customActivityTypes.create'),
	'customActivityTypes.get': sellsySchemaEntry('customActivityTypes.get'),
	'customActivityTypes.list': sellsySchemaEntry('customActivityTypes.list'),
	'customActivityTypes.update': sellsySchemaEntry('customActivityTypes.update'),
	'customFields.create': sellsySchemaEntry('customFields.create'),
	'customFields.get': sellsySchemaEntry('customFields.get'),
	'customFields.list': sellsySchemaEntry('customFields.list'),
	'deliveries.create': sellsySchemaEntry('deliveries.create'),
	'deliveries.get': sellsySchemaEntry('deliveries.get'),
	'deliveries.list': sellsySchemaEntry('deliveries.list'),
	'deliveries.setSharing': sellsySchemaEntry('deliveries.setSharing'),
	'depositInvoices.compute': sellsySchemaEntry('depositInvoices.compute'),
	'depositInvoices.create': sellsySchemaEntry('depositInvoices.create'),
	'depositInvoices.get': sellsySchemaEntry('depositInvoices.get'),
	'depositInvoices.getCreditNotes': sellsySchemaEntry(
		'depositInvoices.getCreditNotes',
	),
	'depositInvoices.getCustomFields': sellsySchemaEntry(
		'depositInvoices.getCustomFields',
	),
	'depositInvoices.getFiles': sellsySchemaEntry('depositInvoices.getFiles'),
	'depositInvoices.getPayments': sellsySchemaEntry(
		'depositInvoices.getPayments',
	),
	'depositInvoices.getSmartTags': sellsySchemaEntry(
		'depositInvoices.getSmartTags',
	),
	'depositInvoices.linkPayments': sellsySchemaEntry(
		'depositInvoices.linkPayments',
	),
	'depositInvoices.linkSmartTags': sellsySchemaEntry(
		'depositInvoices.linkSmartTags',
	),
	'depositInvoices.list': sellsySchemaEntry('depositInvoices.list'),
	'depositInvoices.prepare': sellsySchemaEntry('depositInvoices.prepare'),
	'depositInvoices.quickCreate': sellsySchemaEntry(
		'depositInvoices.quickCreate',
	),
	'depositInvoices.searchDepositInvoices': sellsySchemaEntry(
		'depositInvoices.searchDepositInvoices',
	),
	'depositInvoices.setSharing': sellsySchemaEntry('depositInvoices.setSharing'),
	'depositInvoices.unlinkPayments': sellsySchemaEntry(
		'depositInvoices.unlinkPayments',
	),
	'depositInvoices.update': sellsySchemaEntry('depositInvoices.update'),
	'depositInvoices.updateCustomFields': sellsySchemaEntry(
		'depositInvoices.updateCustomFields',
	),
	'depositInvoices.validate': sellsySchemaEntry('depositInvoices.validate'),
	'directories.create': sellsySchemaEntry('directories.create'),
	'directories.delete': sellsySchemaEntry('directories.delete'),
	'directories.get': sellsySchemaEntry('directories.get'),
	'directories.getFiles': sellsySchemaEntry('directories.getFiles'),
	'directories.update': sellsySchemaEntry('directories.update'),
	'discountInclTaxes.create': sellsySchemaEntry('discountInclTaxes.create'),
	'discountInclTaxes.delete': sellsySchemaEntry('discountInclTaxes.delete'),
	'discountInclTaxes.get': sellsySchemaEntry('discountInclTaxes.get'),
	'discountInclTaxes.list': sellsySchemaEntry('discountInclTaxes.list'),
	'discountInclTaxes.update': sellsySchemaEntry('discountInclTaxes.update'),
	'documentLayouts.list': sellsySchemaEntry('documentLayouts.list'),
	'documents.convertModels': sellsySchemaEntry('documents.convertModels'),
	'documents.createModels': sellsySchemaEntry('documents.createModels'),
	'documents.deleteModels': sellsySchemaEntry('documents.deleteModels'),
	'documents.getModel': sellsySchemaEntry('documents.getModel'),
	'documents.getModels': sellsySchemaEntry('documents.getModels'),
	'documents.getModelsTags': sellsySchemaEntry('documents.getModelsTags'),
	'documents.searchModels': sellsySchemaEntry('documents.searchModels'),
	'documents.setSharingModels': sellsySchemaEntry('documents.setSharingModels'),
	'documents.updateModels': sellsySchemaEntry('documents.updateModels'),
	'email.create': sellsySchemaEntry('email.create'),
	'email.getAuthenticate': sellsySchemaEntry('email.getAuthenticate'),
	'email.getEmailTemplate': sellsySchemaEntry('email.getEmailTemplate'),
	'email.getEmailTemplateWithContent': sellsySchemaEntry(
		'email.getEmailTemplateWithContent',
	),
	'email.getSystemTemplates': sellsySchemaEntry('email.getSystemTemplates'),
	'email.getTemplates': sellsySchemaEntry('email.getTemplates'),
	'email.getTemplatesTags': sellsySchemaEntry('email.getTemplatesTags'),
	'email.validateDomain': sellsySchemaEntry('email.validateDomain'),
	'emails.get': sellsySchemaEntry('emails.get'),
	'emails.getThreads': sellsySchemaEntry('emails.getThreads'),
	'estimates.cancelEsignEstimate': sellsySchemaEntry(
		'estimates.cancelEsignEstimate',
	),
	'estimates.compute': sellsySchemaEntry('estimates.compute'),
	'estimates.create': sellsySchemaEntry('estimates.create'),
	'estimates.createSignature': sellsySchemaEntry('estimates.createSignature'),
	'estimates.exportEstimates': sellsySchemaEntry('estimates.exportEstimates'),
	'estimates.get': sellsySchemaEntry('estimates.get'),
	'estimates.getCustomFields': sellsySchemaEntry('estimates.getCustomFields'),
	'estimates.getEsignEstimate': sellsySchemaEntry('estimates.getEsignEstimate'),
	'estimates.getFavouriteFilters': sellsySchemaEntry(
		'estimates.getFavouriteFilters',
	),
	'estimates.getFiles': sellsySchemaEntry('estimates.getFiles'),
	'estimates.getPayments': sellsySchemaEntry('estimates.getPayments'),
	'estimates.getSmartTags': sellsySchemaEntry('estimates.getSmartTags'),
	'estimates.linkDiscountInclTaxes': sellsySchemaEntry(
		'estimates.linkDiscountInclTaxes',
	),
	'estimates.linkPayments': sellsySchemaEntry('estimates.linkPayments'),
	'estimates.linkSmartTags': sellsySchemaEntry('estimates.linkSmartTags'),
	'estimates.list': sellsySchemaEntry('estimates.list'),
	'estimates.searchEstimates': sellsySchemaEntry('estimates.searchEstimates'),
	'estimates.setSharing': sellsySchemaEntry('estimates.setSharing'),
	'estimates.unlinkDiscountInclTaxes': sellsySchemaEntry(
		'estimates.unlinkDiscountInclTaxes',
	),
	'estimates.unlinkPayments': sellsySchemaEntry('estimates.unlinkPayments'),
	'estimates.update': sellsySchemaEntry('estimates.update'),
	'estimates.updateCustomFields': sellsySchemaEntry(
		'estimates.updateCustomFields',
	),
	'estimates.updateStatus': sellsySchemaEntry('estimates.updateStatus'),
	'files.delete': sellsySchemaEntry('files.delete'),
	'files.get': sellsySchemaEntry('files.get'),
	'files.update': sellsySchemaEntry('files.update'),
	'fiscalYears.list': sellsySchemaEntry('fiscalYears.list'),
	'groups.list': sellsySchemaEntry('groups.list'),
	'individuals.convert': sellsySchemaEntry('individuals.convert'),
	'individuals.create': sellsySchemaEntry('individuals.create'),
	'individuals.createAddresses': sellsySchemaEntry(
		'individuals.createAddresses',
	),
	'individuals.createPayments': sellsySchemaEntry('individuals.createPayments'),
	'individuals.delete': sellsySchemaEntry('individuals.delete'),
	'individuals.deleteAddresses': sellsySchemaEntry(
		'individuals.deleteAddresses',
	),
	'individuals.get': sellsySchemaEntry('individuals.get'),
	'individuals.getAddresses': sellsySchemaEntry('individuals.getAddresses'),
	'individuals.getContacts': sellsySchemaEntry('individuals.getContacts'),
	'individuals.getCustomFields': sellsySchemaEntry(
		'individuals.getCustomFields',
	),
	'individuals.getFavouriteFilters': sellsySchemaEntry(
		'individuals.getFavouriteFilters',
	),
	'individuals.getFiles': sellsySchemaEntry('individuals.getFiles'),
	'individuals.getIndividualAddress': sellsySchemaEntry(
		'individuals.getIndividualAddress',
	),
	'individuals.getSmartTags': sellsySchemaEntry('individuals.getSmartTags'),
	'individuals.linkSmartTags': sellsySchemaEntry('individuals.linkSmartTags'),
	'individuals.list': sellsySchemaEntry('individuals.list'),
	'individuals.searchIndividuals': sellsySchemaEntry(
		'individuals.searchIndividuals',
	),
	'individuals.setSharing': sellsySchemaEntry('individuals.setSharing'),
	'individuals.update': sellsySchemaEntry('individuals.update'),
	'individuals.updateAddresses': sellsySchemaEntry(
		'individuals.updateAddresses',
	),
	'individuals.updateCustomFields': sellsySchemaEntry(
		'individuals.updateCustomFields',
	),
	'invoices.compute': sellsySchemaEntry('invoices.compute'),
	'invoices.create': sellsySchemaEntry('invoices.create'),
	'invoices.exportInvoices': sellsySchemaEntry('invoices.exportInvoices'),
	'invoices.get': sellsySchemaEntry('invoices.get'),
	'invoices.getCreditNotes': sellsySchemaEntry('invoices.getCreditNotes'),
	'invoices.getCustomFields': sellsySchemaEntry('invoices.getCustomFields'),
	'invoices.getFavouriteFilters': sellsySchemaEntry(
		'invoices.getFavouriteFilters',
	),
	'invoices.getFiles': sellsySchemaEntry('invoices.getFiles'),
	'invoices.getPayments': sellsySchemaEntry('invoices.getPayments'),
	'invoices.getSmartTags': sellsySchemaEntry('invoices.getSmartTags'),
	'invoices.linkCreditNotes': sellsySchemaEntry('invoices.linkCreditNotes'),
	'invoices.linkDiscountInclTaxes': sellsySchemaEntry(
		'invoices.linkDiscountInclTaxes',
	),
	'invoices.linkPayments': sellsySchemaEntry('invoices.linkPayments'),
	'invoices.linkSmartTags': sellsySchemaEntry('invoices.linkSmartTags'),
	'invoices.list': sellsySchemaEntry('invoices.list'),
	'invoices.searchInvoices': sellsySchemaEntry('invoices.searchInvoices'),
	'invoices.setSharing': sellsySchemaEntry('invoices.setSharing'),
	'invoices.unlinkCreditNotes': sellsySchemaEntry('invoices.unlinkCreditNotes'),
	'invoices.unlinkDiscountInclTaxes': sellsySchemaEntry(
		'invoices.unlinkDiscountInclTaxes',
	),
	'invoices.unlinkPayments': sellsySchemaEntry('invoices.unlinkPayments'),
	'invoices.update': sellsySchemaEntry('invoices.update'),
	'invoices.updateCustomFields': sellsySchemaEntry(
		'invoices.updateCustomFields',
	),
	'invoices.validate': sellsySchemaEntry('invoices.validate'),
	'items.create': sellsySchemaEntry('items.create'),
	'items.createDeclinationsPriceExceptions': sellsySchemaEntry(
		'items.createDeclinationsPriceExceptions',
	),
	'items.createPriceExceptions': sellsySchemaEntry(
		'items.createPriceExceptions',
	),
	'items.delete': sellsySchemaEntry('items.delete'),
	'items.deleteDeclinationsPriceExceptions': sellsySchemaEntry(
		'items.deleteDeclinationsPriceExceptions',
	),
	'items.deletePriceExceptions': sellsySchemaEntry(
		'items.deletePriceExceptions',
	),
	'items.get': sellsySchemaEntry('items.get'),
	'items.getCustomFields': sellsySchemaEntry('items.getCustomFields'),
	'items.getDeclinations': sellsySchemaEntry('items.getDeclinations'),
	'items.getDeclinationsPriceExceptions': sellsySchemaEntry(
		'items.getDeclinationsPriceExceptions',
	),
	'items.getDeclinationsPrices': sellsySchemaEntry(
		'items.getDeclinationsPrices',
	),
	'items.getFavouriteFilters': sellsySchemaEntry('items.getFavouriteFilters'),
	'items.getPriceExceptions': sellsySchemaEntry('items.getPriceExceptions'),
	'items.getPrices': sellsySchemaEntry('items.getPrices'),
	'items.list': sellsySchemaEntry('items.list'),
	'items.putPrices': sellsySchemaEntry('items.putPrices'),
	'items.searchBarcodes': sellsySchemaEntry('items.searchBarcodes'),
	'items.searchDeclinations': sellsySchemaEntry('items.searchDeclinations'),
	'items.searchDeclinationsPriceExceptions': sellsySchemaEntry(
		'items.searchDeclinationsPriceExceptions',
	),
	'items.searchItems': sellsySchemaEntry('items.searchItems'),
	'items.searchPriceExceptions': sellsySchemaEntry(
		'items.searchPriceExceptions',
	),
	'items.update': sellsySchemaEntry('items.update'),
	'items.updateCustomFields': sellsySchemaEntry('items.updateCustomFields'),
	'items.updateDeclinationsPriceExceptions': sellsySchemaEntry(
		'items.updateDeclinationsPriceExceptions',
	),
	'items.updatePriceExceptions': sellsySchemaEntry(
		'items.updatePriceExceptions',
	),
	'languages.list': sellsySchemaEntry('languages.list'),
	'listings.exportExports': sellsySchemaEntry('listings.exportExports'),
	'listings.getExports': sellsySchemaEntry('listings.getExports'),
	'listings.listExports': sellsySchemaEntry('listings.listExports'),
	'listings.rescheduleExports': sellsySchemaEntry('listings.rescheduleExports'),
	'listings.searchExports': sellsySchemaEntry('listings.searchExports'),
	'listings.updateExports': sellsySchemaEntry('listings.updateExports'),
	'notifications.create': sellsySchemaEntry('notifications.create'),
	'notifications.delete': sellsySchemaEntry('notifications.delete'),
	'notifications.getSettings': sellsySchemaEntry('notifications.getSettings'),
	'notifications.list': sellsySchemaEntry('notifications.list'),
	'notifications.markMarkAllAsRead': sellsySchemaEntry(
		'notifications.markMarkAllAsRead',
	),
	'notifications.markMarkAsRead': sellsySchemaEntry(
		'notifications.markMarkAsRead',
	),
	'notifications.putSettings': sellsySchemaEntry('notifications.putSettings'),
	'ocr.getPurInvoice': sellsySchemaEntry('ocr.getPurInvoice'),
	'ocr.getPurInvoiceMetas': sellsySchemaEntry('ocr.getPurInvoiceMetas'),
	'ocr.searchPurInvoice': sellsySchemaEntry('ocr.searchPurInvoice'),
	'opportunities.create': sellsySchemaEntry('opportunities.create'),
	'opportunities.delete': sellsySchemaEntry('opportunities.delete'),
	'opportunities.exportOpportunities': sellsySchemaEntry(
		'opportunities.exportOpportunities',
	),
	'opportunities.get': sellsySchemaEntry('opportunities.get'),
	'opportunities.getCategories': sellsySchemaEntry(
		'opportunities.getCategories',
	),
	'opportunities.getCategoriesSources': sellsySchemaEntry(
		'opportunities.getCategoriesSources',
	),
	'opportunities.getCustomFields': sellsySchemaEntry(
		'opportunities.getCustomFields',
	),
	'opportunities.getFavouriteFilters': sellsySchemaEntry(
		'opportunities.getFavouriteFilters',
	),
	'opportunities.getFiles': sellsySchemaEntry('opportunities.getFiles'),
	'opportunities.getOpportunitiesCategory': sellsySchemaEntry(
		'opportunities.getOpportunitiesCategory',
	),
	'opportunities.getPipelines': sellsySchemaEntry('opportunities.getPipelines'),
	'opportunities.getPipelinesSteps': sellsySchemaEntry(
		'opportunities.getPipelinesSteps',
	),
	'opportunities.getSmartTags': sellsySchemaEntry('opportunities.getSmartTags'),
	'opportunities.getSources': sellsySchemaEntry('opportunities.getSources'),
	'opportunities.linkSmartTags': sellsySchemaEntry(
		'opportunities.linkSmartTags',
	),
	'opportunities.list': sellsySchemaEntry('opportunities.list'),
	'opportunities.patchOpportunity': sellsySchemaEntry(
		'opportunities.patchOpportunity',
	),
	'opportunities.searchOpportunities': sellsySchemaEntry(
		'opportunities.searchOpportunities',
	),
	'opportunities.searchPipelines': sellsySchemaEntry(
		'opportunities.searchPipelines',
	),
	'opportunities.searchPipelinesSteps': sellsySchemaEntry(
		'opportunities.searchPipelinesSteps',
	),
	'opportunities.searchSources': sellsySchemaEntry(
		'opportunities.searchSources',
	),
	'opportunities.searchSteps': sellsySchemaEntry('opportunities.searchSteps'),
	'opportunities.setSharing': sellsySchemaEntry('opportunities.setSharing'),
	'opportunities.update': sellsySchemaEntry('opportunities.update'),
	'opportunities.updateCustomFields': sellsySchemaEntry(
		'opportunities.updateCustomFields',
	),
	'opportunities.updateStepRank': sellsySchemaEntry(
		'opportunities.updateStepRank',
	),
	'orders.cancelEsignOrder': sellsySchemaEntry('orders.cancelEsignOrder'),
	'orders.compute': sellsySchemaEntry('orders.compute'),
	'orders.create': sellsySchemaEntry('orders.create'),
	'orders.createSignature': sellsySchemaEntry('orders.createSignature'),
	'orders.get': sellsySchemaEntry('orders.get'),
	'orders.getCustomFields': sellsySchemaEntry('orders.getCustomFields'),
	'orders.getEsignOrder': sellsySchemaEntry('orders.getEsignOrder'),
	'orders.getFavouriteFilters': sellsySchemaEntry('orders.getFavouriteFilters'),
	'orders.getFiles': sellsySchemaEntry('orders.getFiles'),
	'orders.getPayments': sellsySchemaEntry('orders.getPayments'),
	'orders.getSmartTags': sellsySchemaEntry('orders.getSmartTags'),
	'orders.linkDiscountInclTaxes': sellsySchemaEntry(
		'orders.linkDiscountInclTaxes',
	),
	'orders.linkPayments': sellsySchemaEntry('orders.linkPayments'),
	'orders.linkSmartTags': sellsySchemaEntry('orders.linkSmartTags'),
	'orders.list': sellsySchemaEntry('orders.list'),
	'orders.searchOrders': sellsySchemaEntry('orders.searchOrders'),
	'orders.setSharing': sellsySchemaEntry('orders.setSharing'),
	'orders.unlinkDiscountInclTaxes': sellsySchemaEntry(
		'orders.unlinkDiscountInclTaxes',
	),
	'orders.unlinkPayments': sellsySchemaEntry('orders.unlinkPayments'),
	'orders.update': sellsySchemaEntry('orders.update'),
	'orders.updateCustomFields': sellsySchemaEntry('orders.updateCustomFields'),
	'paymentTerms.list': sellsySchemaEntry('paymentTerms.list'),
	'payments.create': sellsySchemaEntry('payments.create'),
	'payments.delete': sellsySchemaEntry('payments.delete'),
	'payments.get': sellsySchemaEntry('payments.get'),
	'payments.getMethods': sellsySchemaEntry('payments.getMethods'),
	'payments.getPaymentMethods': sellsySchemaEntry('payments.getPaymentMethods'),
	'payments.list': sellsySchemaEntry('payments.list'),
	'payments.searchMethods': sellsySchemaEntry('payments.searchMethods'),
	'phoneCalls.create': sellsySchemaEntry('phoneCalls.create'),
	'phoneCalls.delete': sellsySchemaEntry('phoneCalls.delete'),
	'phoneCalls.get': sellsySchemaEntry('phoneCalls.get'),
	'phoneCalls.list': sellsySchemaEntry('phoneCalls.list'),
	'phoneCalls.searchPhoneCalls': sellsySchemaEntry(
		'phoneCalls.searchPhoneCalls',
	),
	'phoneCalls.update': sellsySchemaEntry('phoneCalls.update'),
	'profiles.list': sellsySchemaEntry('profiles.list'),
	'proformaInvoices.getCustomFields': sellsySchemaEntry(
		'proformaInvoices.getCustomFields',
	),
	'proformaInvoices.setSharing': sellsySchemaEntry(
		'proformaInvoices.setSharing',
	),
	'progressInvoices.compute': sellsySchemaEntry('progressInvoices.compute'),
	'progressInvoices.create': sellsySchemaEntry('progressInvoices.create'),
	'progressInvoices.setSharing': sellsySchemaEntry(
		'progressInvoices.setSharing',
	),
	'progressInvoices.update': sellsySchemaEntry('progressInvoices.update'),
	'proposals.cancelEsignProposalDocument': sellsySchemaEntry(
		'proposals.cancelEsignProposalDocument',
	),
	'proposals.createSignatureDocuments': sellsySchemaEntry(
		'proposals.createSignatureDocuments',
	),
	'proposals.generateModelsGenerateDocument': sellsySchemaEntry(
		'proposals.generateModelsGenerateDocument',
	),
	'proposals.getDocuments': sellsySchemaEntry('proposals.getDocuments'),
	'proposals.getEsignProposalDocument': sellsySchemaEntry(
		'proposals.getEsignProposalDocument',
	),
	'proposals.getModels': sellsySchemaEntry('proposals.getModels'),
	'proposals.getProposalModel': sellsySchemaEntry('proposals.getProposalModel'),
	'proposals.searchModels': sellsySchemaEntry('proposals.searchModels'),
	'quotas.get': sellsySchemaEntry('quotas.get'),
	'rateCategories.create': sellsySchemaEntry('rateCategories.create'),
	'rateCategories.delete': sellsySchemaEntry('rateCategories.delete'),
	'rateCategories.get': sellsySchemaEntry('rateCategories.get'),
	'rateCategories.list': sellsySchemaEntry('rateCategories.list'),
	'rateCategories.update': sellsySchemaEntry('rateCategories.update'),
	'scopes.getTree': sellsySchemaEntry('scopes.getTree'),
	'scopes.list': sellsySchemaEntry('scopes.list'),
	'search.list': sellsySchemaEntry('search.list'),
	'settings.getAccountingCharts': sellsySchemaEntry(
		'settings.getAccountingCharts',
	),
	'settings.getEmail': sellsySchemaEntry('settings.getEmail'),
	'settings.getEmailTags': sellsySchemaEntry('settings.getEmailTags'),
	'settings.getSubscription': sellsySchemaEntry('settings.getSubscription'),
	'settings.putAccountingCharts': sellsySchemaEntry(
		'settings.putAccountingCharts',
	),
	'settings.putEmail': sellsySchemaEntry('settings.putEmail'),
	'smartTags.delete': sellsySchemaEntry('smartTags.delete'),
	'smartTags.list': sellsySchemaEntry('smartTags.list'),
	'staffs.create': sellsySchemaEntry('staffs.create'),
	'staffs.deleteLicenses': sellsySchemaEntry('staffs.deleteLicenses'),
	'staffs.get': sellsySchemaEntry('staffs.get'),
	'staffs.list': sellsySchemaEntry('staffs.list'),
	'staffs.putLicenses': sellsySchemaEntry('staffs.putLicenses'),
	'staffs.searchStaffs': sellsySchemaEntry('staffs.searchStaffs'),
	'staffs.update': sellsySchemaEntry('staffs.update'),
	'subscriptions.create': sellsySchemaEntry('subscriptions.create'),
	'subscriptions.delete': sellsySchemaEntry('subscriptions.delete'),
	'subscriptions.deletePaymentInstallments': sellsySchemaEntry(
		'subscriptions.deletePaymentInstallments',
	),
	'subscriptions.get': sellsySchemaEntry('subscriptions.get'),
	'subscriptions.getPaymentInstallments': sellsySchemaEntry(
		'subscriptions.getPaymentInstallments',
	),
	'subscriptions.list': sellsySchemaEntry('subscriptions.list'),
	'subscriptions.patchPaymentInstallments': sellsySchemaEntry(
		'subscriptions.patchPaymentInstallments',
	),
	'subscriptions.searchPaymentInstallments': sellsySchemaEntry(
		'subscriptions.searchPaymentInstallments',
	),
	'subscriptions.searchSubscriptions': sellsySchemaEntry(
		'subscriptions.searchSubscriptions',
	),
	'subscriptions.update': sellsySchemaEntry('subscriptions.update'),
	'subscriptions.updatePaymentInstallments': sellsySchemaEntry(
		'subscriptions.updatePaymentInstallments',
	),
	'tasks.create': sellsySchemaEntry('tasks.create'),
	'tasks.delete': sellsySchemaEntry('tasks.delete'),
	'tasks.get': sellsySchemaEntry('tasks.get'),
	'tasks.getLabels': sellsySchemaEntry('tasks.getLabels'),
	'tasks.list': sellsySchemaEntry('tasks.list'),
	'tasks.searchTasks': sellsySchemaEntry('tasks.searchTasks'),
	'tasks.update': sellsySchemaEntry('tasks.update'),
	'taxes.create': sellsySchemaEntry('taxes.create'),
	'taxes.delete': sellsySchemaEntry('taxes.delete'),
	'taxes.get': sellsySchemaEntry('taxes.get'),
	'taxes.getAccountingCodes': sellsySchemaEntry('taxes.getAccountingCodes'),
	'taxes.getTaxAccountingChart': sellsySchemaEntry(
		'taxes.getTaxAccountingChart',
	),
	'taxes.list': sellsySchemaEntry('taxes.list'),
	'taxes.searchTaxes': sellsySchemaEntry('taxes.searchTaxes'),
	'taxes.update': sellsySchemaEntry('taxes.update'),
	'taxes.updateAccountingCodes': sellsySchemaEntry(
		'taxes.updateAccountingCodes',
	),
	'teams.list': sellsySchemaEntry('teams.list'),
	'timeline.create': sellsySchemaEntry('timeline.create'),
	'units.list': sellsySchemaEntry('units.list'),
	'webhooks.create': sellsySchemaEntry('webhooks.create'),
	'webhooks.delete': sellsySchemaEntry('webhooks.delete'),
	'webhooks.get': sellsySchemaEntry('webhooks.get'),
	'webhooks.getEvents': sellsySchemaEntry('webhooks.getEvents'),
	'webhooks.list': sellsySchemaEntry('webhooks.list'),
	'webhooks.searchWebhooks': sellsySchemaEntry('webhooks.searchWebhooks'),
	'webhooks.update': sellsySchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof sellsyEndpointsNested>;

export const sellsyEndpointMeta = {
	'accountingCodes.create': {
		riskLevel: 'write',
		description: 'Create an accounting code in the connected Sellsy account.',
	},
	'accountingCodes.delete': {
		riskLevel: 'destructive',
		description: 'Delete an accounting code in the connected Sellsy account.',
	},
	'accountingCodes.list': {
		riskLevel: 'read',
		description: 'Get list of accounting codes.',
	},
	'accountingCodes.searchAccountingCodes': {
		riskLevel: 'read',
		description: 'Search in list of accouting codes.',
	},
	'accountingJournal.create': {
		riskLevel: 'read',
		description: 'Search in list of accounting journal.',
	},
	'accountingJournal.exportAccountingJournal': {
		riskLevel: 'destructive',
		description: 'Export list of accounting journal.',
	},
	'accountingJournal.get': {
		riskLevel: 'read',
		description: 'Get list of accounting journal.',
	},
	'accountingJournal.list': {
		riskLevel: 'read',
		description:
			'Get meta informations for accounting journal in the connected Sellsy account.',
	},
	'accounts.activateConformities': {
		riskLevel: 'destructive',
		description: 'Definitively activate invoice conformity.',
	},
	'accounts.getConformities': {
		riskLevel: 'read',
		description: 'Get invoicing conformity state.',
	},
	'accounts.getDocuments': {
		riskLevel: 'read',
		description:
			'Get your invoices and credit notes in the connected Sellsy account.',
	},
	'activities.create': {
		riskLevel: 'read',
		description: 'Search in activity in the connected Sellsy account.',
	},
	'activities.exportCrm': {
		riskLevel: 'destructive',
		description: 'Export the CRM activity in the connected Sellsy account.',
	},
	'activities.getCrm': {
		riskLevel: 'read',
		description: 'Get the CRM activity in the connected Sellsy account.',
	},
	'activities.metaCrmMetas': {
		riskLevel: 'read',
		description:
			'Get metadata, ie everything you need to build the form (filter labels, static values aso..).',
	},
	'activities.searchCrm': {
		riskLevel: 'read',
		description: 'Search in CRM activity in the connected Sellsy account.',
	},
	'addresses.list': {
		riskLevel: 'read',
		description: 'List account addresses in the connected Sellsy account.',
	},
	'ai.extractExtraction': {
		riskLevel: 'destructive',
		description:
			'Send a free text to Sellsy AI, which extracts structured data according to the requested type.',
	},
	'assignedStaffLabels.list': {
		riskLevel: 'read',
		description: 'List all assigned staff labels.',
	},
	'calendarEvents.create': {
		riskLevel: 'write',
		description: 'Create a calendar event in the connected Sellsy account.',
	},
	'calendarEvents.delete': {
		riskLevel: 'destructive',
		description: 'Delete calendar event in the connected Sellsy account.',
	},
	'calendarEvents.get': {
		riskLevel: 'read',
		description: 'Get calendar event in the connected Sellsy account.',
	},
	'calendarEvents.getLabels': {
		riskLevel: 'read',
		description: 'Get all calendar events labels available.',
	},
	'calendarEvents.list': {
		riskLevel: 'read',
		description:
			'Get a list of calendar event. With an Outlook synchronized calendar, only the events of the authenticated staff are returned, and the same event appears once per synchronized calendar.',
	},
	'calendarEvents.searchCalendarEvents': {
		riskLevel: 'read',
		description:
			'Search calendar events. With an Outlook synchronized calendar, only the events of the authenticated staff are returned, and the same event appears once per synchronized calendar.',
	},
	'calendarEvents.update': {
		riskLevel: 'write',
		description: 'Update calendar event in the connected Sellsy account.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description:
			"Returns the list of calendars available on the authenticated user's synced provider (Google or Outlook). Returns an empty list when the user is on the native Sellsy agenda.",
	},
	'checkLabels.list': {
		riskLevel: 'read',
		description: 'List check labels in the connected Sellsy account.',
	},
	'comments.create': {
		riskLevel: 'write',
		description: 'Create a comment in the connected Sellsy account.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a comment in the connected Sellsy account.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Get comment details in the connected Sellsy account.',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'Comments List in the connected Sellsy account.',
	},
	'comments.searchComments': {
		riskLevel: 'read',
		description: 'Search through comments.',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Update a comment in the connected Sellsy account.',
	},
	'companies.convert': {
		riskLevel: 'destructive',
		description:
			'Convert prospect company to client company in the connected Sellsy account.',
	},
	'companies.create': {
		riskLevel: 'write',
		description:
			'Create a company Automatic enrichment from the SIRET When legal_france.siret matches a French establishment, the company is enriched with its public data (name, SIREN, VAT, APE/NAF code...). Only empty fields are filled in, the values you send are never overwritten. Enrichment is asynchronous: fetch the company afterwards to get the enriched values. See GET /companies/{id}/synchronization/fields to know which fields are synchronized.',
	},
	'companies.createAddresses': {
		riskLevel: 'write',
		description: 'Create a company address in the connected Sellsy account.',
	},
	'companies.createPayments': {
		riskLevel: 'destructive',
		description:
			'Record a payment on a company This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		description: 'Delete company in the connected Sellsy account.',
	},
	'companies.deleteAddresses': {
		riskLevel: 'destructive',
		description: 'Delete a company address in the connected Sellsy account.',
	},
	'companies.exportCompanies': {
		riskLevel: 'destructive',
		description: 'Export companies in the connected Sellsy account.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Fetch company informations.',
	},
	'companies.getAddresses': {
		riskLevel: 'read',
		description: 'Get company addresses in the connected Sellsy account.',
	},
	'companies.getCompanyAddress': {
		riskLevel: 'read',
		description: 'Get a company address in the connected Sellsy account.',
	},
	'companies.getContacts': {
		riskLevel: 'read',
		description: 'Get a company contacts in the connected Sellsy account.',
	},
	'companies.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for a company.',
	},
	'companies.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific companies > Favourite filters can be applied directly to company search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'companies.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to a company This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'companies.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart tags for a company.',
	},
	'companies.linkContacts': {
		riskLevel: 'write',
		description:
			'Link a contact at one company in the connected Sellsy account.',
	},
	'companies.linkSmartTags': {
		riskLevel: 'write',
		description: 'Link a list of smart tag to a company.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'Get a list of companies.',
	},
	'companies.searchCompanies': {
		riskLevel: 'read',
		description: 'Search companies in the connected Sellsy account.',
	},
	'companies.setSharing': {
		riskLevel: 'destructive',
		description: 'Update company sharing in the connected Sellsy account.',
	},
	'companies.unlinkContacts': {
		riskLevel: 'destructive',
		description: 'Unlink a contact of company in the connected Sellsy account.',
	},
	'companies.update': {
		riskLevel: 'write',
		description:
			'Update Company informations Automatic enrichment from the SIRET When legal_france.siret is set or changed and matches a French establishment, the company is enriched with its public data. Only empty fields are filled in, existing values are never overwritten. A field with the same value as the establishment becomes synchronized, a field with a different value becomes not synchronized. On a SIRET change, this is computed again against the new establishment, including previously synchronized fields. Enrichment is asynchronous: fetch the company afterwards to get the enriched values. See GET /companies/{id}/synchronization/fields to know which fields are synchronized.',
	},
	'companies.updateAddresses': {
		riskLevel: 'write',
		description: 'Update a company address in the connected Sellsy account.',
	},
	'companies.updateContacts': {
		riskLevel: 'write',
		description:
			'Update a contact of company link in the connected Sellsy account.',
	},
	'companies.updateCustomFields': {
		riskLevel: 'write',
		description: 'Update list of custom fields for a company.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a contact in the connected Sellsy account.',
	},
	'contacts.createAddresses': {
		riskLevel: 'write',
		description: 'Create a contact address in the connected Sellsy account.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete contact in the connected Sellsy account.',
	},
	'contacts.deleteAddresses': {
		riskLevel: 'destructive',
		description: 'Delete a contact address in the connected Sellsy account.',
	},
	'contacts.exportContacts': {
		riskLevel: 'destructive',
		description: 'Export contacts in the connected Sellsy account.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Fetch contact informations.',
	},
	'contacts.getAddresses': {
		riskLevel: 'read',
		description: 'Get contact addresses in the connected Sellsy account.',
	},
	'contacts.getCompanies': {
		riskLevel: 'read',
		description: 'Get the companies of a contact.',
	},
	'contacts.getContactAddress': {
		riskLevel: 'read',
		description: 'Get a contact address in the connected Sellsy account.',
	},
	'contacts.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for a contact.',
	},
	'contacts.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific contacts > Favourite filters can be applied directly to contact search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'contacts.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to a contact This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'contacts.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart tags for a contact.',
	},
	'contacts.linkSmartTags': {
		riskLevel: 'write',
		description: 'Link a list of smart tag to a contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Contacts List in the connected Sellsy account.',
	},
	'contacts.searchContacts': {
		riskLevel: 'read',
		description: 'Search contacts in the connected Sellsy account.',
	},
	'contacts.setSharing': {
		riskLevel: 'destructive',
		description: 'Update contact sharing in the connected Sellsy account.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update contact informations.',
	},
	'contacts.updateAddresses': {
		riskLevel: 'write',
		description: 'Update a contact address in the connected Sellsy account.',
	},
	'contacts.updateCustomFields': {
		riskLevel: 'write',
		description: 'Update list of custom fields for a contact.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'Get a list of countries.',
	},
	'creditNotes.compute': {
		riskLevel: 'read',
		description:
			'Compute a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.create': {
		riskLevel: 'destructive',
		description:
			'Create a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon.',
	},
	'creditNotes.get': {
		riskLevel: 'read',
		description:
			'Get a credit note by ID This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for a credit note.',
	},
	'creditNotes.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific credit-notes > Favourite filters can be applied directly to credit-note search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to an credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.getInvoices': {
		riskLevel: 'read',
		description:
			'Get list of invoices linked to a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.getPayments': {
		riskLevel: 'read',
		description:
			'Get list of payments for an credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart-tags for a credit note.',
	},
	'creditNotes.linkDiscountInclTaxes': {
		riskLevel: 'destructive',
		description:
			'Link a discount including taxes to a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.linkInvoices': {
		riskLevel: 'destructive',
		description:
			'Link an invoice to a credit note for a specific amount. Returns `403` when the credit note has been refused by the e-invoicing platform (lifecycle status `210`, `213` or `501`); unlinking remains possible. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.linkPayments': {
		riskLevel: 'destructive',
		description:
			'Link a payment to a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.linkSmartTags': {
		riskLevel: 'destructive',
		description: 'Link a list of smart-tags to a credit note.',
	},
	'creditNotes.list': {
		riskLevel: 'read',
		description:
			'Get a list of credit notes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.searchCreditNotes': {
		riskLevel: 'read',
		description:
			'Search credit notes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.setSharing': {
		riskLevel: 'destructive',
		description: 'Update credit note sharing in the connected Sellsy account.',
	},
	'creditNotes.unlinkDiscountInclTaxes': {
		riskLevel: 'destructive',
		description:
			'Unlink a discount including taxes from a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.unlinkInvoices': {
		riskLevel: 'destructive',
		description:
			'Unlink an invoice from a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.unlinkPayments': {
		riskLevel: 'destructive',
		description:
			'Unlink a payment from a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'creditNotes.update': {
		riskLevel: 'destructive',
		description:
			'Update a credit note This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon.',
	},
	'creditNotes.updateCustomFields': {
		riskLevel: 'destructive',
		description: 'Update list of custom fields for a credit note.',
	},
	'creditNotes.validate': {
		riskLevel: 'destructive',
		description:
			'Validate a credit note in status draft. Update the status to due. You could provide a date if you want to change the credit note date. Credit note can not be updated after validation. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'Get all currencies of the corp.',
	},
	'customActivities.create': {
		riskLevel: 'write',
		description: 'Create a custom activity.',
	},
	'customActivities.delete': {
		riskLevel: 'destructive',
		description: 'Delete a custom activity.',
	},
	'customActivities.get': {
		riskLevel: 'read',
		description: 'Fetch custom activity informations.',
	},
	'customActivities.list': {
		riskLevel: 'read',
		description: 'Get a list of custom activities.',
	},
	'customActivities.search': {
		riskLevel: 'write',
		description: 'Search Custom Activities in the connected Sellsy account.',
	},
	'customActivities.update': {
		riskLevel: 'write',
		description: 'Update Custom Activity in the connected Sellsy account.',
	},
	'customActivityTypes.create': {
		riskLevel: 'write',
		description: 'Create a custom activity type.',
	},
	'customActivityTypes.get': {
		riskLevel: 'read',
		description: 'Get a custom activity type.',
	},
	'customActivityTypes.list': {
		riskLevel: 'read',
		description: 'Get a list of custom actvity types.',
	},
	'customActivityTypes.update': {
		riskLevel: 'write',
		description: 'Update a custom activity type.',
	},
	'customFields.create': {
		riskLevel: 'read',
		description: 'Custom Fields Search in the connected Sellsy account.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Fetch a custom field informations.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'Get a list of custom fields.',
	},
	'deliveries.create': {
		riskLevel: 'read',
		description:
			'Search deliveries This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'deliveries.get': {
		riskLevel: 'read',
		description: 'Get delivery in the connected Sellsy account.',
	},
	'deliveries.list': {
		riskLevel: 'read',
		description: 'Get all deliveries in the connected Sellsy account.',
	},
	'deliveries.setSharing': {
		riskLevel: 'destructive',
		description: 'Update delivery sharing in the connected Sellsy account.',
	},
	'depositInvoices.compute': {
		riskLevel: 'read',
		description:
			'Compute a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. The field rows[x].tax_id no longer accepts non-compliant taxes. Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) A deposit invoice is rejected if its parent document is tax-inclusive and issued to a company. A deposit invoice is always tax-inclusive, so it inherits the restriction that applies to its parent.',
	},
	'depositInvoices.get': {
		riskLevel: 'read',
		description:
			'Get a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.getCreditNotes': {
		riskLevel: 'read',
		description:
			'Get credit notes linked to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.getCustomFields': {
		riskLevel: 'read',
		description:
			'Get list of custom fields for a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.getPayments': {
		riskLevel: 'read',
		description:
			'Get list of payments for an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.getSmartTags': {
		riskLevel: 'read',
		description:
			'Get smart tags for a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.linkPayments': {
		riskLevel: 'destructive',
		description:
			'Link a payment to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.linkSmartTags': {
		riskLevel: 'destructive',
		description:
			'Link a list of smart-tags to a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.list': {
		riskLevel: 'read',
		description:
			'List all deposit invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.prepare': {
		riskLevel: 'destructive',
		description:
			'Prepare a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.quickCreate': {
		riskLevel: 'destructive',
		description:
			'Create a deposit invoice quickly This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform When e-invoicing emission is active, a deposit invoice is rejected if its parent document is tax-inclusive and issued to a company. A deposit invoice is always tax-inclusive, so it inherits the restriction that applies to its parent.',
	},
	'depositInvoices.searchDepositInvoices': {
		riskLevel: 'read',
		description:
			'Search deposit invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.setSharing': {
		riskLevel: 'destructive',
		description:
			'Update deposit invoice sharing in the connected Sellsy account.',
	},
	'depositInvoices.unlinkPayments': {
		riskLevel: 'destructive',
		description:
			'Unlink a payment from a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Update a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform When e-invoicing emission is active, a deposit invoice is rejected if its parent document is tax-inclusive and issued to a company. A deposit invoice is always tax-inclusive, so it inherits the restriction that applies to its parent.',
	},
	'depositInvoices.updateCustomFields': {
		riskLevel: 'destructive',
		description:
			'Update list of custom fields for a deposit invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'depositInvoices.validate': {
		riskLevel: 'destructive',
		description:
			'Validate a deposit invoice, which is in draft status, into due status. After validation, the invoice can no longer be edited. You could provide a date if you want to change the invoice date. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'directories.create': {
		riskLevel: 'write',
		description:
			'Create a new directory and attach it to the provided parent entity This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'directories.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the directory and all items attached This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'directories.get': {
		riskLevel: 'read',
		description:
			'Fetch directory informations This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'directories.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files belonging to a directory This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'directories.update': {
		riskLevel: 'write',
		description:
			'Update a directory This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'discountInclTaxes.create': {
		riskLevel: 'write',
		description:
			'Create a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'discountInclTaxes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'discountInclTaxes.get': {
		riskLevel: 'read',
		description:
			'Get a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'discountInclTaxes.list': {
		riskLevel: 'read',
		description:
			'Get discounts including taxes list This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'discountInclTaxes.update': {
		riskLevel: 'write',
		description:
			'Update a discount including taxes This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'documentLayouts.list': {
		riskLevel: 'read',
		description: 'Get all document layouts in the connected Sellsy account.',
	},
	'documents.convertModels': {
		riskLevel: 'destructive',
		description:
			'Build the request body expected by document create endpoint with prefilled properties from the document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'documents.createModels': {
		riskLevel: 'write',
		description:
			'Create a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. The field rows[x].tax_id no longer accepts non-compliant taxes.',
	},
	'documents.deleteModels': {
		riskLevel: 'destructive',
		description:
			'Delete a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'documents.getModel': {
		riskLevel: 'read',
		description:
			'Get a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'documents.getModels': {
		riskLevel: 'read',
		description:
			'Fetch a list of document models This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'documents.getModelsTags': {
		riskLevel: 'read',
		description:
			"Get available tags that could be used on a document model, as variable, that will be replaced when compute a concrete document. Tag could be used on subject and row's descriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.",
	},
	'documents.searchModels': {
		riskLevel: 'read',
		description: 'Search document models in the connected Sellsy account.',
	},
	'documents.setSharingModels': {
		riskLevel: 'destructive',
		description:
			'Update document model sharing in the connected Sellsy account.',
	},
	'documents.updateModels': {
		riskLevel: 'write',
		description:
			'Update a document model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. The field rows[x].tax_id no longer accepts non-compliant taxes.',
	},
	'email.create': {
		riskLevel: 'destructive',
		description: 'Send an email, available upon request only.',
	},
	'email.getAuthenticate': {
		riskLevel: 'read',
		description: 'Get DNS data for the domain extracted from the email.',
	},
	'email.getEmailTemplate': {
		riskLevel: 'read',
		description:
			'Get the details of your email template. Subject, content, attachments.',
	},
	'email.getEmailTemplateWithContent': {
		riskLevel: 'read',
		description: 'Generate email content from template and context.',
	},
	'email.getSystemTemplates': {
		riskLevel: 'read',
		description:
			'Retrieve the related email template for a context identified by a string. Either the default one, or the content overloaded by the client | Context | Description | Informations | | --- | --- | --- | | `document` | Sends an email containing a document. | *Requires a document provided in `contact` or `related` properties.* | | `proposal` | Sends an email containing a proposal. | *Requires a proposal provided in `contact` or `related` properties.* | | `manual_document_reminder` | Sends a payment reminder to a user. | *Requires a document provided in `contact` or `related` properties.* | | `gocardless_mandate_request` | Invite a user to set up a direct debit mandate. | *Requires the GoCardless plugin.* |.',
	},
	'email.getTemplates': {
		riskLevel: 'read',
		description:
			'Get list of your email templates in the connected Sellsy account.',
	},
	'email.getTemplatesTags': {
		riskLevel: 'read',
		description:
			'Get available tags that could be used on an email template, as variable, that will be replaced when compute an email. Tag could be used on subject and message.',
	},
	'email.validateDomain': {
		riskLevel: 'destructive',
		description: "Validate email's DNS in the connected Sellsy account.",
	},
	'emails.get': {
		riskLevel: 'read',
		description: 'Get Email in the connected Sellsy account.',
	},
	'emails.getThreads': {
		riskLevel: 'read',
		description: 'Get the emails list of a thread.',
	},
	'estimates.cancelEsignEstimate': {
		riskLevel: 'destructive',
		description:
			'Cancel electronic signature for estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.compute': {
		riskLevel: 'read',
		description: 'Compute an estimate in the connected Sellsy account.',
	},
	'estimates.create': {
		riskLevel: 'write',
		description:
			'Create an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ).',
	},
	'estimates.createSignature': {
		riskLevel: 'destructive',
		description:
			'Create electronic signature for estimate You need to display signature on document ! This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.exportEstimates': {
		riskLevel: 'destructive',
		description: 'Export estimates in the connected Sellsy account.',
	},
	'estimates.get': {
		riskLevel: 'read',
		description: 'Get an estimate in the connected Sellsy account.',
	},
	'estimates.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for an Estimate.',
	},
	'estimates.getEsignEstimate': {
		riskLevel: 'read',
		description:
			'Get electronic signature for estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific estimates > Favourite filters can be applied directly to estimate search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.getPayments': {
		riskLevel: 'read',
		description:
			'Get list of payments for an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart-tags for an estimate.',
	},
	'estimates.linkDiscountInclTaxes': {
		riskLevel: 'write',
		description:
			'Link a discount including taxes to an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.linkPayments': {
		riskLevel: 'destructive',
		description:
			'Link a payment to an estimate This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.linkSmartTags': {
		riskLevel: 'write',
		description: 'Link a list of smart-tags to an estimate.',
	},
	'estimates.list': {
		riskLevel: 'read',
		description: 'Get all estimates in the connected Sellsy account.',
	},
	'estimates.searchEstimates': {
		riskLevel: 'read',
		description: 'Search estimates in the connected Sellsy account.',
	},
	'estimates.setSharing': {
		riskLevel: 'destructive',
		description: 'Update estimate sharing in the connected Sellsy account.',
	},
	'estimates.unlinkDiscountInclTaxes': {
		riskLevel: 'destructive',
		description:
			'Unlink a discount including taxes from an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.unlinkPayments': {
		riskLevel: 'destructive',
		description:
			'Unlink a payment from an estimate This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'estimates.update': {
		riskLevel: 'write',
		description:
			'Update an estimate This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ).',
	},
	'estimates.updateCustomFields': {
		riskLevel: 'write',
		description: 'Update list of custom fields for an estimate.',
	},
	'estimates.updateStatus': {
		riskLevel: 'write',
		description: 'Update an estimate status.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a file This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Get a file This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'files.update': {
		riskLevel: 'write',
		description:
			'Move a file to a new directory. The target specified could be as either a folder or a direct entity, such as "company". This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'fiscalYears.list': {
		riskLevel: 'read',
		description: 'Get list of fiscal years of account.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'Get the list of staff groups.',
	},
	'individuals.convert': {
		riskLevel: 'destructive',
		description:
			'Convert prospect individual to client individual in the connected Sellsy account.',
	},
	'individuals.create': {
		riskLevel: 'write',
		description: 'Create an individual in the connected Sellsy account.',
	},
	'individuals.createAddresses': {
		riskLevel: 'write',
		description:
			'Create an individual address in the connected Sellsy account.',
	},
	'individuals.createPayments': {
		riskLevel: 'destructive',
		description:
			'Record a payment on an individual This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'individuals.delete': {
		riskLevel: 'destructive',
		description: 'Delete Individual in the connected Sellsy account.',
	},
	'individuals.deleteAddresses': {
		riskLevel: 'destructive',
		description:
			'Delete an individual address in the connected Sellsy account.',
	},
	'individuals.get': {
		riskLevel: 'read',
		description: 'Fetch individual informations.',
	},
	'individuals.getAddresses': {
		riskLevel: 'read',
		description: 'Get individual addresses in the connected Sellsy account.',
	},
	'individuals.getContacts': {
		riskLevel: 'read',
		description: 'Get an individual contacts in the connected Sellsy account.',
	},
	'individuals.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for an individual.',
	},
	'individuals.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific individuals > Favourite filters can be applied directly to individual search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'individuals.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to an individual This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'individuals.getIndividualAddress': {
		riskLevel: 'read',
		description: 'Get an individual address in the connected Sellsy account.',
	},
	'individuals.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart tags for an individual.',
	},
	'individuals.linkSmartTags': {
		riskLevel: 'write',
		description: 'Link a list of smart tag to an individual.',
	},
	'individuals.list': {
		riskLevel: 'read',
		description: 'Get a list of individuals.',
	},
	'individuals.searchIndividuals': {
		riskLevel: 'read',
		description: 'Search individuals in the connected Sellsy account.',
	},
	'individuals.setSharing': {
		riskLevel: 'destructive',
		description: 'Update individual sharing in the connected Sellsy account.',
	},
	'individuals.update': {
		riskLevel: 'write',
		description: 'Update Individual informations.',
	},
	'individuals.updateAddresses': {
		riskLevel: 'write',
		description:
			'Update an individual address in the connected Sellsy account.',
	},
	'individuals.updateCustomFields': {
		riskLevel: 'write',
		description: 'Update list of custom fields for an individual.',
	},
	'invoices.compute': {
		riskLevel: 'read',
		description:
			'Compute an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'Create an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon.',
	},
	'invoices.exportInvoices': {
		riskLevel: 'destructive',
		description: 'Export invoices in the connected Sellsy account.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Get an invoice by ID This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.getCreditNotes': {
		riskLevel: 'read',
		description:
			'Get list of credit notes linked to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for an invoice.',
	},
	'invoices.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific invoices > Favourite filters can be applied directly to invoice search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.getPayments': {
		riskLevel: 'read',
		description:
			'Get list of payments for an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart-tags for an invoice.',
	},
	'invoices.linkCreditNotes': {
		riskLevel: 'destructive',
		description:
			'Link a credit note to an invoice for a specific amount. Returns `403` when the credit note has been refused by the e-invoicing platform (lifecycle status `210`, `213` or `501`); unlinking remains possible. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.linkDiscountInclTaxes': {
		riskLevel: 'destructive',
		description:
			'Link a discount including taxes to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.linkPayments': {
		riskLevel: 'destructive',
		description:
			'Link a payment to an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.linkSmartTags': {
		riskLevel: 'destructive',
		description: 'Link a list of smart-tags to an invoice.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Get a list of invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.searchInvoices': {
		riskLevel: 'read',
		description:
			'Search invoices This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.setSharing': {
		riskLevel: 'destructive',
		description: 'Update invoice sharing in the connected Sellsy account.',
	},
	'invoices.unlinkCreditNotes': {
		riskLevel: 'destructive',
		description:
			'Unlink a credit note from an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.unlinkDiscountInclTaxes': {
		riskLevel: 'destructive',
		description:
			'Unlink a discount including from an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.unlinkPayments': {
		riskLevel: 'destructive',
		description:
			'Unlink a payment from an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Update an invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ) The creation of invoice/credit note with a negative unit price will be blocked soon.',
	},
	'invoices.updateCustomFields': {
		riskLevel: 'destructive',
		description: 'Update list of custom fields for an invoice.',
	},
	'invoices.validate': {
		riskLevel: 'destructive',
		description:
			'Validate an invoice, which is in draft status, into due status. After validation, the invoice can no longer be edited. You could provide a date if you want to change the invoice date. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'items.create': {
		riskLevel: 'write',
		description: 'Create an item in the connected Sellsy account.',
	},
	'items.createDeclinationsPriceExceptions': {
		riskLevel: 'write',
		description:
			'Grant a price exception to a company or an individual on an item declination. A company or an individual can only be granted one exception per declination.',
	},
	'items.createPriceExceptions': {
		riskLevel: 'write',
		description:
			'Grant a price exception to a company or an individual on an item itself, even when the item is declined. A company or an individual can only be granted one exception on the item.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description: 'Delete item in the connected Sellsy account.',
	},
	'items.deleteDeclinationsPriceExceptions': {
		riskLevel: 'destructive',
		description:
			'Revoke a price exception granted to a company or an individual on an item declination.',
	},
	'items.deletePriceExceptions': {
		riskLevel: 'destructive',
		description:
			'Revoke a price exception granted to a company or an individual on an item itself.',
	},
	'items.get': {
		riskLevel: 'read',
		description: 'Get an item in the connected Sellsy account.',
	},
	'items.getCustomFields': {
		riskLevel: 'read',
		description:
			'Get list of custom fields for an item. Only `product` and `service` items can hold custom fields, the endpoint answers a 404 for `packaging` and `shipping` items.',
	},
	'items.getDeclinations': {
		riskLevel: 'read',
		description: "Get the declination's list.",
	},
	'items.getDeclinationsPriceExceptions': {
		riskLevel: 'read',
		description:
			'Get the list of the price exceptions granted to companies or individuals on an item declination.',
	},
	'items.getDeclinationsPrices': {
		riskLevel: 'read',
		description: 'Get prices list for an item declination.',
	},
	'items.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific items > Favourite filters can be applied directly to item search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'items.getPriceExceptions': {
		riskLevel: 'read',
		description:
			'Get the list of the price exceptions granted to companies or individuals on an item itself. The exceptions granted on its declinations are listed by the declination endpoint.',
	},
	'items.getPrices': {
		riskLevel: 'read',
		description: 'Get prices list for an item.',
	},
	'items.list': {
		riskLevel: 'read',
		description: 'Items List in the connected Sellsy account.',
	},
	'items.putPrices': {
		riskLevel: 'destructive',
		description: 'Update prices list for an item.',
	},
	'items.searchBarcodes': {
		riskLevel: 'read',
		description: 'Search barcodes in the connected Sellsy account.',
	},
	'items.searchDeclinations': {
		riskLevel: 'read',
		description: 'Search Declinations in the connected Sellsy account.',
	},
	'items.searchDeclinationsPriceExceptions': {
		riskLevel: 'read',
		description:
			'Search the price exceptions granted to companies or individuals on an item declination.',
	},
	'items.searchItems': {
		riskLevel: 'read',
		description: 'Search items in the connected Sellsy account.',
	},
	'items.searchPriceExceptions': {
		riskLevel: 'read',
		description:
			'Search the price exceptions granted to companies or individuals on an item itself.',
	},
	'items.update': {
		riskLevel: 'write',
		description: 'Update an item in the connected Sellsy account.',
	},
	'items.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update list of custom fields for an item. Only `product` and `service` items can hold custom fields, the endpoint answers a 404 for `packaging` and `shipping` items.',
	},
	'items.updateDeclinationsPriceExceptions': {
		riskLevel: 'write',
		description:
			'Update a price exception granted to a company or an individual on an item declination. The exception is fully replaced by the payload.',
	},
	'items.updatePriceExceptions': {
		riskLevel: 'write',
		description:
			'Update a price exception granted to a company or an individual on an item itself. The exception is fully replaced by the payload.',
	},
	'languages.list': {
		riskLevel: 'read',
		description: 'Get the account languages in the connected Sellsy account.',
	},
	'listings.exportExports': {
		riskLevel: 'destructive',
		description:
			'Export the exports for the current user, ordered by creation date. Warning: Highly sensitive route. This endpoint will return a list of all exports created, regardless of the data domain (invoicing, CRM, accounting, etc.). Granting access to this scope may expose confidential or broad business data. Please authorize with extreme caution and ensure you fully understand the associated risks. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'listings.getExports': {
		riskLevel: 'read',
		description:
			'Get the current status of the export by its Identifier. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'listings.listExports': {
		riskLevel: 'read',
		description:
			'List all exports for the current user, ordered by creation date. Warning: Highly sensitive route. This endpoint will return a list of all exports created, regardless of the data domain (invoicing, CRM, accounting, etc.). Granting access to this scope may expose confidential or broad business data. Please authorize with extreme caution and ensure you fully understand the associated risks. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'listings.rescheduleExports': {
		riskLevel: 'destructive',
		description:
			'Reschedule a previously failed or completed export. This creates a new export with the same configuration and triggers it. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'listings.searchExports': {
		riskLevel: 'read',
		description:
			'Search exports for the current user, ordered by creation date. Warning: Highly sensitive route. This endpoint will return a list of all exports created, regardless of the data domain (invoicing, CRM, accounting, etc.). Granting access to this scope may expose confidential or broad business data. Please authorize with extreme caution and ensure you fully understand the associated risks. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'listings.updateExports': {
		riskLevel: 'write',
		description:
			'Update the export This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'notifications.create': {
		riskLevel: 'read',
		description: 'Search notifications related to current user.',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		description: 'Delete notification in the connected Sellsy account.',
	},
	'notifications.getSettings': {
		riskLevel: 'read',
		description: 'Get Notifications settings in the connected Sellsy account.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'Get notifications related to current user.',
	},
	'notifications.markMarkAllAsRead': {
		riskLevel: 'write',
		description:
			'Mark all unread notifications as read in the connected Sellsy account.',
	},
	'notifications.markMarkAsRead': {
		riskLevel: 'write',
		description: 'Mark a notification as read or unread.',
	},
	'notifications.putSettings': {
		riskLevel: 'write',
		description:
			'Update Notifications settings in the connected Sellsy account.',
	},
	'ocr.getPurInvoice': {
		riskLevel: 'read',
		description: 'Get list of OCR documents for purchase invoices.',
	},
	'ocr.getPurInvoiceMetas': {
		riskLevel: 'read',
		description:
			'Get Metadata for purchase invoice OCR in the connected Sellsy account.',
	},
	'ocr.searchPurInvoice': {
		riskLevel: 'read',
		description: 'Search OCR document of purchase invoices.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Create an opportunity in the connected Sellsy account.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		description: 'Delete an Opportunity in the connected Sellsy account.',
	},
	'opportunities.exportOpportunities': {
		riskLevel: 'destructive',
		description: 'Export opportunities in the connected Sellsy account.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Get Opportunity in the connected Sellsy account.',
	},
	'opportunities.getCategories': {
		riskLevel: 'read',
		description: 'Get list of opportunities categories.',
	},
	'opportunities.getCategoriesSources': {
		riskLevel: 'read',
		description: 'Get list of opportunity category sources.',
	},
	'opportunities.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for an opportunity.',
	},
	'opportunities.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific opportunities > Favourite filters can be applied directly to opportunity search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'opportunities.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to an opportunity This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'opportunities.getOpportunitiesCategory': {
		riskLevel: 'read',
		description: 'Get Opportunities Category in the connected Sellsy account.',
	},
	'opportunities.getPipelines': {
		riskLevel: 'read',
		description: 'Get list of opportunity pipelines.',
	},
	'opportunities.getPipelinesSteps': {
		riskLevel: 'read',
		description: 'Get list of opportunity pipeline steps.',
	},
	'opportunities.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart-tags for an opportunity.',
	},
	'opportunities.getSources': {
		riskLevel: 'read',
		description: 'Get list of opportunity sources.',
	},
	'opportunities.linkSmartTags': {
		riskLevel: 'write',
		description: 'Link a list of smart-tags to an opportunity.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description: 'Get list of opportunities.',
	},
	'opportunities.patchOpportunity': {
		riskLevel: 'write',
		description:
			'Partially update an Opportunity on specific properties. Complex relationships (related, source, contacts, staffs, etc.) are not supported in PATCH. All fields are optional - only provided fields will be validated and updated.',
	},
	'opportunities.searchOpportunities': {
		riskLevel: 'read',
		description: 'Search Opportunities in the connected Sellsy account.',
	},
	'opportunities.searchPipelines': {
		riskLevel: 'read',
		description:
			'Search Opportunity Pipelines in the connected Sellsy account.',
	},
	'opportunities.searchPipelinesSteps': {
		riskLevel: 'read',
		description:
			'Search Opportunity Pipeline Steps in the connected Sellsy account.',
	},
	'opportunities.searchSources': {
		riskLevel: 'read',
		description: 'Search Opportunity Sources in the connected Sellsy account.',
	},
	'opportunities.searchSteps': {
		riskLevel: 'read',
		description:
			'Search All Opportunity Pipeline Steps in the connected Sellsy account.',
	},
	'opportunities.setSharing': {
		riskLevel: 'destructive',
		description: 'Update opportunity sharing in the connected Sellsy account.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description: 'Update Opportunity informations.',
	},
	'opportunities.updateCustomFields': {
		riskLevel: 'write',
		description: 'Update list of custom fields for an opportunity.',
	},
	'opportunities.updateStepRank': {
		riskLevel: 'write',
		description:
			"Update opportunity's rank in its pipeline step or in a new step > To apply new rank according to the sibling, we consider to be in the default ascending sort on opportunities rank.",
	},
	'orders.cancelEsignOrder': {
		riskLevel: 'destructive',
		description:
			'Cancel electronic signature for order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.compute': {
		riskLevel: 'read',
		description:
			'Compute an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.create': {
		riskLevel: 'write',
		description:
			'Create an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ).',
	},
	'orders.createSignature': {
		riskLevel: 'destructive',
		description:
			'Create electronic signature for order You need to display signature on document ! This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Get an order by ID This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for an order.',
	},
	'orders.getEsignOrder': {
		riskLevel: 'read',
		description:
			'Get electronic signature for order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.getFavouriteFilters': {
		riskLevel: 'read',
		description:
			'List favourite filters for faster access to specific orders > Favourite filters can be applied directly to order search endpoints This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.getFiles': {
		riskLevel: 'read',
		description:
			'List directories and files attached to an orders This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.getPayments': {
		riskLevel: 'read',
		description:
			'Get list of payments for an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.getSmartTags': {
		riskLevel: 'read',
		description: 'Get list of smart tags for an order.',
	},
	'orders.linkDiscountInclTaxes': {
		riskLevel: 'write',
		description:
			'Link a discount including taxes to an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.linkPayments': {
		riskLevel: 'destructive',
		description:
			'Link a payment to an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.linkSmartTags': {
		riskLevel: 'write',
		description: 'Link a list of smart tag to an order.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Get all orders This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.searchOrders': {
		riskLevel: 'read',
		description:
			'Search orders This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.setSharing': {
		riskLevel: 'destructive',
		description: 'Update order sharing in the connected Sellsy account.',
	},
	'orders.unlinkDiscountInclTaxes': {
		riskLevel: 'destructive',
		description:
			'Unlink a discount including taxes from an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.unlinkPayments': {
		riskLevel: 'destructive',
		description:
			'Unlink a payment from an order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'orders.update': {
		riskLevel: 'write',
		description:
			'Update a given order This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) The field rows[x].tax_id no longer accepts non-compliant taxes. ( Managing VAT for electronic invoicing ).',
	},
	'orders.updateCustomFields': {
		riskLevel: 'write',
		description: 'Update list of custom fields for an order.',
	},
	'paymentTerms.list': {
		riskLevel: 'read',
		description: 'List payment terms in the connected Sellsy account.',
	},
	'payments.create': {
		riskLevel: 'read',
		description:
			'Search through payments This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'payments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a payment that is not linked to a document This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			'Get a payment This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'payments.getMethods': {
		riskLevel: 'read',
		description: 'List of all payment methods.',
	},
	'payments.getPaymentMethods': {
		riskLevel: 'read',
		description: 'List of all payment methods in the connected Sellsy account.',
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'Get a list of payments This route is available in open beta. Please note that its specifications may be subject to significant and breaking changes in the coming weeks.',
	},
	'payments.searchMethods': {
		riskLevel: 'read',
		description: 'Search method of payment.',
	},
	'phoneCalls.create': {
		riskLevel: 'write',
		description: 'Create a phonecall in the connected Sellsy account.',
	},
	'phoneCalls.delete': {
		riskLevel: 'destructive',
		description: 'Delete a phoneCall in the connected Sellsy account.',
	},
	'phoneCalls.get': {
		riskLevel: 'read',
		description: 'Get a phoneCall in the connected Sellsy account.',
	},
	'phoneCalls.list': {
		riskLevel: 'read',
		description: 'Get a list of phoneCalls.',
	},
	'phoneCalls.searchPhoneCalls': {
		riskLevel: 'read',
		description: 'Search a list of phoneCalls.',
	},
	'phoneCalls.update': {
		riskLevel: 'write',
		description: 'Update a phoneCall in the connected Sellsy account.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description: 'Profiles list in the connected Sellsy account.',
	},
	'proformaInvoices.getCustomFields': {
		riskLevel: 'read',
		description: 'Get list of custom fields for a Proforma Invoice.',
	},
	'proformaInvoices.setSharing': {
		riskLevel: 'destructive',
		description:
			'Update proforma invoice sharing in the connected Sellsy account.',
	},
	'progressInvoices.compute': {
		riskLevel: 'read',
		description:
			'Compute progress invoices rows and totals. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'progressInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a Progress invoice This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ).',
	},
	'progressInvoices.setSharing': {
		riskLevel: 'destructive',
		description:
			'Update progress invoice sharing in the connected Sellsy account.',
	},
	'progressInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Update a progress invoice. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks. Electronic invoicing reform The field rows[x].description will become required in a future update. ( Description and trade name in sales documents ) Some settings.pdf_display fields will be forced to true and any provided value will be ignored. ( Display preferences and electronic invoicing ).',
	},
	'proposals.cancelEsignProposalDocument': {
		riskLevel: 'destructive',
		description:
			'Cancel electronic signature for proposal document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.createSignatureDocuments': {
		riskLevel: 'destructive',
		description:
			'Create electronic signature for proposal document You need to add a signature block on document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.generateModelsGenerateDocument': {
		riskLevel: 'destructive',
		description:
			'Generate a proposal document from a proposal model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.getDocuments': {
		riskLevel: 'read',
		description:
			'Get a proposal document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.getEsignProposalDocument': {
		riskLevel: 'read',
		description:
			'Get electronic signature for proposal document This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.getModels': {
		riskLevel: 'read',
		description:
			'List all proposal models This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.getProposalModel': {
		riskLevel: 'read',
		description:
			'Get a proposal model This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'proposals.searchModels': {
		riskLevel: 'read',
		description:
			'Search proposal models This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'quotas.get': {
		riskLevel: 'read',
		description: 'Get Quotas in the connected Sellsy account.',
	},
	'rateCategories.create': {
		riskLevel: 'write',
		description: 'Create rate category in the connected Sellsy account.',
	},
	'rateCategories.delete': {
		riskLevel: 'destructive',
		description: 'Delete Rate category in the connected Sellsy account.',
	},
	'rateCategories.get': {
		riskLevel: 'read',
		description: 'Get rate category in the connected Sellsy account.',
	},
	'rateCategories.list': {
		riskLevel: 'read',
		description: 'Get list of rate categories.',
	},
	'rateCategories.update': {
		riskLevel: 'write',
		description: 'Update a rate category in the connected Sellsy account.',
	},
	'scopes.getTree': {
		riskLevel: 'read',
		description: 'Get Scopes Tree in the connected Sellsy account.',
	},
	'scopes.list': {
		riskLevel: 'read',
		description: 'Scopes List in the connected Sellsy account.',
	},
	'search.list': {
		riskLevel: 'read',
		description: 'Search in the connected Sellsy account.',
	},
	'settings.getAccountingCharts': {
		riskLevel: 'read',
		description:
			'Get accounting charts settings in the connected Sellsy account.',
	},
	'settings.getEmail': {
		riskLevel: 'read',
		description: 'Get email settings in the connected Sellsy account.',
	},
	'settings.getEmailTags': {
		riskLevel: 'read',
		description:
			'Get available tags for email signature settings in the connected Sellsy account.',
	},
	'settings.getSubscription': {
		riskLevel: 'read',
		description: 'Retrieve the details of my Sellsy subscription.',
	},
	'settings.putAccountingCharts': {
		riskLevel: 'write',
		description:
			'Update accounting charts settings in the connected Sellsy account.',
	},
	'settings.putEmail': {
		riskLevel: 'write',
		description: 'Update email settings in the connected Sellsy account.',
	},
	'smartTags.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a smart tags Note that deleting a smart tags will also remove it\'s presence on any object he was linked to. To unlink a smart-tag (without deleting it), please use the "Link smart-tags to ..." endpoint.',
	},
	'smartTags.list': {
		riskLevel: 'read',
		description: 'Autocompled for smart tags.',
	},
	'staffs.create': {
		riskLevel: 'write',
		description: 'Create a staff in the connected Sellsy account.',
	},
	'staffs.deleteLicenses': {
		riskLevel: 'destructive',
		description: 'Delete licenses in the connected Sellsy account.',
	},
	'staffs.get': {
		riskLevel: 'read',
		description: 'Get Staff in the connected Sellsy account.',
	},
	'staffs.list': {
		riskLevel: 'read',
		description:
			'Get a list of staffs. The response may contain only your own staff, depending on your subscription plan.',
	},
	'staffs.putLicenses': {
		riskLevel: 'destructive',
		description:
			'Put staff licenses. Need to pass all existing licenses if you want to keep licenses.',
	},
	'staffs.searchStaffs': {
		riskLevel: 'read',
		description:
			'Search list of staffs. The response may contain only your own staff, depending on your subscription plan.',
	},
	'staffs.update': {
		riskLevel: 'write',
		description: 'Update staff informations.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a subscription This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a subscription and all future payment installments This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.deletePaymentInstallments': {
		riskLevel: 'destructive',
		description:
			'Deletes a single pending payment installment. Only payment installments that have not yet generated an invoice can be deleted. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Get a subscription This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.getPaymentInstallments': {
		riskLevel: 'read',
		description:
			'Get all payment installments of subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Fetch list of subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.patchPaymentInstallments': {
		riskLevel: 'destructive',
		description:
			'Allows to add a certain number of payment installment to an existing subscription. The new payment installment will take the frequency defined on the subscription and will follow the date of the last existing payment installment. When that date is in the past, the series is moved forward to its first future date, which revives a completed subscription. A subscription cannot exceed 500 payment installments, generated ones included. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.searchPaymentInstallments': {
		riskLevel: 'read',
		description:
			'Search payment installments of subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.searchSubscriptions': {
		riskLevel: 'read',
		description:
			'Search subscriptions This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update a subscription. The fields `model` and `conditions` cannot be modified. Only the contact of `related` can be updated: the client of the subscription cannot be changed. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'subscriptions.updatePaymentInstallments': {
		riskLevel: 'destructive',
		description:
			'Updates the date and/or the sending mode of a pending payment installment. Only payment installments that have not yet generated an invoice can be updated. This route is available in open beta. Please note that its specifications are potentially subject to significant and breaking changes in the coming weeks.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a task in the connected Sellsy account.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a task in the connected Sellsy account.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get a task in the connected Sellsy account.',
	},
	'tasks.getLabels': {
		riskLevel: 'read',
		description: 'Get all tasks labels available.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'Tasks List in the connected Sellsy account.',
	},
	'tasks.searchTasks': {
		riskLevel: 'read',
		description: 'Search Tasks in the connected Sellsy account.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a task in the connected Sellsy account.',
	},
	'taxes.create': {
		riskLevel: 'write',
		description:
			'Create a tax Important: Due to e-invoicing regulations, tax creation with rate 0 is no longer allowed. Use exempted tax types instead. ( Managing VAT for electronic invoicing ).',
	},
	'taxes.delete': {
		riskLevel: 'destructive',
		description: 'Delete tax in the connected Sellsy account.',
	},
	'taxes.get': {
		riskLevel: 'read',
		description: 'Get Tax in the connected Sellsy account.',
	},
	'taxes.getAccountingCodes': {
		riskLevel: 'read',
		description: 'Get list of accounting codes.',
	},
	'taxes.getTaxAccountingChart': {
		riskLevel: 'read',
		description: 'Get tax accounting codes.',
	},
	'taxes.list': {
		riskLevel: 'read',
		description: 'Taxes list in the connected Sellsy account.',
	},
	'taxes.searchTaxes': {
		riskLevel: 'read',
		description: 'Search taxes in the connected Sellsy account.',
	},
	'taxes.update': {
		riskLevel: 'write',
		description:
			'Update Tax informations Important: Due to e-invoicing regulations, tax creation with rate 0 is no longer allowed. Use exempted tax types instead. ( Managing VAT for electronic invoicing ).',
	},
	'taxes.updateAccountingCodes': {
		riskLevel: 'write',
		description: 'Update tax accounting codes in the connected Sellsy account.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Team List in the connected Sellsy account.',
	},
	'timeline.create': {
		riskLevel: 'read',
		description: 'Search in timeline activity of an object.',
	},
	'units.list': {
		riskLevel: 'read',
		description: 'Get all units of the corp.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Create Webhook in the connected Sellsy account.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete Webhook in the connected Sellsy account.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get Webhook in the connected Sellsy account.',
	},
	'webhooks.getEvents': {
		riskLevel: 'read',
		description: "List all events' name available for a webhook.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Get Webhooks in the connected Sellsy account.',
	},
	'webhooks.searchWebhooks': {
		riskLevel: 'read',
		description: 'Search Webhooks in the connected Sellsy account.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update Webhook informations.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof sellsyEndpointsNested>;
