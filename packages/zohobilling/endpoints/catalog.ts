// Generated with endpoints/operation-types.ts from ZohoBilling's OpenAPI spec:
// one entry per operation in zohobilling-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohobillingSchemaEntry } from './openapi-schema';
import { createZohoBillingOperation as op } from './operations';

export const zohobillingEndpointsNested = {
	addOns: {
		addComment: op('addOns.addComment'),
		create: op('addOns.create'),
		delete: op('addOns.delete'),
		deleteComment: op('addOns.deleteComment'),
		get: op('addOns.get'),
		list: op('addOns.list'),
		listComments: op('addOns.listComments'),
		markAsActive: op('addOns.markAsActive'),
		markAsInactive: op('addOns.markAsInactive'),
		update: op('addOns.update'),
	},
	bankAccounts: {
		getBankAccount: op('bankAccounts.getBankAccount'),
	},
	cards: {
		delete: op('cards.delete'),
		get: op('cards.get'),
		list: op('cards.list'),
	},
	contactPersons: {
		createContactPerson: op('contactPersons.createContactPerson'),
		deleteContactPerson: op('contactPersons.deleteContactPerson'),
		getContactPerson: op('contactPersons.getContactPerson'),
		listContactPersons: op('contactPersons.listContactPersons'),
		updateContactPerson: op('contactPersons.updateContactPerson'),
	},
	coupons: {
		bulkMarkSetsAsActive: op('coupons.bulkMarkSetsAsActive'),
		bulkMarkSetsAsInactive: op('coupons.bulkMarkSetsAsInactive'),
		create: op('coupons.create'),
		delete: op('coupons.delete'),
		get: op('coupons.get'),
		list: op('coupons.list'),
		markAsActive: op('coupons.markAsActive'),
		markAsInactive: op('coupons.markAsInactive'),
		markSetAsActive: op('coupons.markSetAsActive'),
		markSetAsInactive: op('coupons.markSetAsInactive'),
		update: op('coupons.update'),
	},
	creditNotes: {
		applyCreditNoteToInvoices: op('creditNotes.applyCreditNoteToInvoices'),
		convertCreditNoteToOpen: op('creditNotes.convertCreditNoteToOpen'),
		createCreditNote: op('creditNotes.createCreditNote'),
		deleteCreditNote: op('creditNotes.deleteCreditNote'),
		emailCreditNote: op('creditNotes.emailCreditNote'),
		getCreditNote: op('creditNotes.getCreditNote'),
		voidCreditNote: op('creditNotes.voidCreditNote'),
	},
	customModules: {
		createCustomModule: op('customModules.createCustomModule'),
		createCustomModuleRecord: op('customModules.createCustomModuleRecord'),
		deleteCustomModule: op('customModules.deleteCustomModule'),
		deleteCustomModuleRecord: op('customModules.deleteCustomModuleRecord'),
		deleteMultipleCustomModuleRecords: op(
			'customModules.deleteMultipleCustomModuleRecords',
		),
		getCustomModule: op('customModules.getCustomModule'),
		getCustomModuleRecord: op('customModules.getCustomModuleRecord'),
		listCustomModuleRecords: op('customModules.listCustomModuleRecords'),
		listCustomModules: op('customModules.listCustomModules'),
		updateCustomModule: op('customModules.updateCustomModule'),
		updateCustomModuleRecord: op('customModules.updateCustomModuleRecord'),
		updateMultipleCustomModuleRecords: op(
			'customModules.updateMultipleCustomModuleRecords',
		),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		getByReference: op('customers.getByReference'),
		list: op('customers.list'),
		listTransactions: op('customers.listTransactions'),
		markAsActive: op('customers.markAsActive'),
		markAsInactive: op('customers.markAsInactive'),
		update: op('customers.update'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	expenses: {
		create: op('expenses.create'),
		delete: op('expenses.delete'),
		get: op('expenses.get'),
		list: op('expenses.list'),
		update: op('expenses.update'),
	},
	hostedPages: {
		createHostedPageInvoicePayment: op(
			'hostedPages.createHostedPageInvoicePayment',
		),
		createHostedPageSubscription: op(
			'hostedPages.createHostedPageSubscription',
		),
		createHostedPageToAddPaymentMethod: op(
			'hostedPages.createHostedPageToAddPaymentMethod',
		),
		createHostedPageToBuyOneTimeAddon: op(
			'hostedPages.createHostedPageToBuyOneTimeAddon',
		),
		createHostedPageToUpdateCard: op(
			'hostedPages.createHostedPageToUpdateCard',
		),
		createHostedPageToUpdatePaymentMethod: op(
			'hostedPages.createHostedPageToUpdatePaymentMethod',
		),
		createHostedPageToUpdateSubscription: op(
			'hostedPages.createHostedPageToUpdateSubscription',
		),
		getHostedPage: op('hostedPages.getHostedPage'),
		listHostedPages: op('hostedPages.listHostedPages'),
	},
	integration: {
		importCustomerUsingCrmAccountId: op(
			'integration.importCustomerUsingCrmAccountId',
		),
		importCustomerUsingCrmContactId: op(
			'integration.importCustomerUsingCrmContactId',
		),
	},
	invoices: {
		addAttachmentTo: op('invoices.addAttachmentTo'),
		addUsageChargesTo: op('invoices.addUsageChargesTo'),
		applyCreditsTo: op('invoices.applyCreditsTo'),
		cancelWriteOff: op('invoices.cancelWriteOff'),
		collectPayment: op('invoices.collectPayment'),
		convertToOpen: op('invoices.convertToOpen'),
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		deleteLineItemFrom: op('invoices.deleteLineItemFrom'),
		email: op('invoices.email'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		markAsVoid: op('invoices.markAsVoid'),
		update: op('invoices.update'),
		updateAddress: op('invoices.updateAddress'),
		updateCustomFieldsIn: op('invoices.updateCustomFieldsIn'),
		writeOff: op('invoices.writeOff'),
	},
	items: {
		create: op('items.create'),
		delete: op('items.delete'),
		get: op('items.get'),
		list: op('items.list'),
		listDetails: op('items.listDetails'),
		markAsActive: op('items.markAsActive'),
		markAsInactive: op('items.markAsInactive'),
		update: op('items.update'),
	},
	organizations: {
		create: op('organizations.create'),
		get: op('organizations.get'),
		list: op('organizations.list'),
		update: op('organizations.update'),
	},
	paymentLinks: {
		cancelPaymentLink: op('paymentLinks.cancelPaymentLink'),
		createPaymentLink: op('paymentLinks.createPaymentLink'),
		deletePaymentLink: op('paymentLinks.deletePaymentLink'),
		getPaymentLink: op('paymentLinks.getPaymentLink'),
		listPaymentLinks: op('paymentLinks.listPaymentLinks'),
		updatePaymentLink: op('paymentLinks.updatePaymentLink'),
	},
	payments: {
		create: op('payments.create'),
		delete: op('payments.delete'),
		get: op('payments.get'),
		list: op('payments.list'),
		update: op('payments.update'),
	},
	plans: {
		addComment: op('plans.addComment'),
		create: op('plans.create'),
		delete: op('plans.delete'),
		deleteComment: op('plans.deleteComment'),
		get: op('plans.get'),
		list: op('plans.list'),
		listComments: op('plans.listComments'),
		markAsActive: op('plans.markAsActive'),
		markAsFree: op('plans.markAsFree'),
		markAsInactive: op('plans.markAsInactive'),
		markAsNonFree: op('plans.markAsNonFree'),
		update: op('plans.update'),
	},
	priceBooks: {
		createPriceList: op('priceBooks.createPriceList'),
		deletePriceList: op('priceBooks.deletePriceList'),
		deletePriceListItem: op('priceBooks.deletePriceListItem'),
		deletePriceListLineItem: op('priceBooks.deletePriceListLineItem'),
		getPriceList: op('priceBooks.getPriceList'),
		listPriceLists: op('priceBooks.listPriceLists'),
		updatePriceListItem: op('priceBooks.updatePriceListItem'),
		updatePriceListLineItem: op('priceBooks.updatePriceListLineItem'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		markAsActive: op('products.markAsActive'),
		markAsInactive: op('products.markAsInactive'),
		update: op('products.update'),
		updateEmailTemplates: op('products.updateEmailTemplates'),
	},
	projects: {
		assignUsersTo: op('projects.assignUsersTo'),
		clone: op('projects.clone'),
		create: op('projects.create'),
		createTaskIn: op('projects.createTaskIn'),
		delete: op('projects.delete'),
		deleteComment: op('projects.deleteComment'),
		deleteTask: op('projects.deleteTask'),
		get: op('projects.get'),
		getTask: op('projects.getTask'),
		getUser: op('projects.getUser'),
		inviteUserTo: op('projects.inviteUserTo'),
		list: op('projects.list'),
		listComments: op('projects.listComments'),
		listInvoices: op('projects.listInvoices'),
		listTasks: op('projects.listTasks'),
		listUsers: op('projects.listUsers'),
		markAsActive: op('projects.markAsActive'),
		markAsInactive: op('projects.markAsInactive'),
		postCommentOn: op('projects.postCommentOn'),
		removeUserFrom: op('projects.removeUserFrom'),
		update: op('projects.update'),
		updateTask: op('projects.updateTask'),
		updateUser: op('projects.updateUser'),
	},
	quotes: {
		addCommentTo: op('quotes.addCommentTo'),
		create: op('quotes.create'),
		delete: op('quotes.delete'),
		deleteComment: op('quotes.deleteComment'),
		email: op('quotes.email'),
		emailMultiple: op('quotes.emailMultiple'),
		exportAndPrint: op('quotes.exportAndPrint'),
		exportAsPdf: op('quotes.exportAsPdf'),
		get: op('quotes.get'),
		getEmailContent: op('quotes.getEmailContent'),
		list: op('quotes.list'),
		listComments: op('quotes.listComments'),
		listTemplates: op('quotes.listTemplates'),
		markAsAccepted: op('quotes.markAsAccepted'),
		markAsDeclined: op('quotes.markAsDeclined'),
		markAsSent: op('quotes.markAsSent'),
		update: op('quotes.update'),
		updateComment: op('quotes.updateComment'),
		updateTemplate: op('quotes.updateTemplate'),
	},
	recurringExpenses: {
		createRecurringExpense: op('recurringExpenses.createRecurringExpense'),
		deleteRecurringExpense: op('recurringExpenses.deleteRecurringExpense'),
		getRecurringExpense: op('recurringExpenses.getRecurringExpense'),
		listChildExpensesRecurringExpense: op(
			'recurringExpenses.listChildExpensesRecurringExpense',
		),
		listRecurringExpenseHistory: op(
			'recurringExpenses.listRecurringExpenseHistory',
		),
		listRecurringExpenses: op('recurringExpenses.listRecurringExpenses'),
		resumeRecurringExpense: op('recurringExpenses.resumeRecurringExpense'),
		stopRecurringExpense: op('recurringExpenses.stopRecurringExpense'),
		updateRecurringExpense: op('recurringExpenses.updateRecurringExpense'),
	},
	refunds: {
		get: op('refunds.get'),
		refundCreditNote: op('refunds.refundCreditNote'),
		refundPayment: op('refunds.refundPayment'),
	},
	reportingTags: {
		createReportingTag: op('reportingTags.createReportingTag'),
		deleteReportingTag: op('reportingTags.deleteReportingTag'),
		listReportingTagOptionsWithCriteria: op(
			'reportingTags.listReportingTagOptionsWithCriteria',
		),
		listReportingTags: op('reportingTags.listReportingTags'),
		markReportingTagAsActive: op('reportingTags.markReportingTagAsActive'),
		markReportingTagAsInactive: op('reportingTags.markReportingTagAsInactive'),
		markReportingTagOptionAsDefault: op(
			'reportingTags.markReportingTagOptionAsDefault',
		),
		reorderReportingTags: op('reportingTags.reorderReportingTags'),
		updateReportingTag: op('reportingTags.updateReportingTag'),
		updateReportingTagCriteria: op('reportingTags.updateReportingTagCriteria'),
		updateReportingTagOptions: op('reportingTags.updateReportingTagOptions'),
	},
	settings: {
		getChurnMessagePreferences: op('settings.getChurnMessagePreferences'),
		listTaxAuthorities: op('settings.listTaxAuthorities'),
		listTaxExemptions: op('settings.listTaxExemptions'),
		listTaxes: op('settings.listTaxes'),
	},
	subscriptions: {
		addChargeTo: op('subscriptions.addChargeTo'),
		addContactPersonTo: op('subscriptions.addContactPersonTo'),
		addNotes: op('subscriptions.addNotes'),
		applyCouponTo: op('subscriptions.applyCouponTo'),
		buyOneTimeAddon: op('subscriptions.buyOneTimeAddon'),
		cancel: op('subscriptions.cancel'),
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		deleteManyScheduledChanges: op('subscriptions.deleteManyScheduledChanges'),
		deleteNotes: op('subscriptions.deleteNotes'),
		disableMeteredBilling: op('subscriptions.disableMeteredBilling'),
		enableMeteredBilling: op('subscriptions.enableMeteredBilling'),
		extendBillingCycle: op('subscriptions.extendBillingCycle'),
		get: op('subscriptions.get'),
		getCustomFields: op('subscriptions.getCustomFields'),
		list: op('subscriptions.list'),
		listNotes: op('subscriptions.listNotes'),
		listRecentActivities: op('subscriptions.listRecentActivities'),
		pause: op('subscriptions.pause'),
		postponeRenewal: op('subscriptions.postponeRenewal'),
		reactivate: op('subscriptions.reactivate'),
		removeCard: op('subscriptions.removeCard'),
		removeCouponFrom: op('subscriptions.removeCouponFrom'),
		resume: op('subscriptions.resume'),
		setAutoCollectMode: op('subscriptions.setAutoCollectMode'),
		update: op('subscriptions.update'),
		updateCard: op('subscriptions.updateCard'),
		updateCustomFieldsIn: op('subscriptions.updateCustomFieldsIn'),
		updatePlanDescriptionIn: op('subscriptions.updatePlanDescriptionIn'),
		updateReference: op('subscriptions.updateReference'),
		updateSalesperson: op('subscriptions.updateSalesperson'),
		viewScheduledChanges: op('subscriptions.viewScheduledChanges'),
	},
	tasks: {
		add: op('tasks.add'),
		addAttachmentTo: op('tasks.addAttachmentTo'),
		addCommentTo: op('tasks.addCommentTo'),
		delete: op('tasks.delete'),
		deleteComment: op('tasks.deleteComment'),
		deleteDocument: op('tasks.deleteDocument'),
		deleteManyMultiple: op('tasks.deleteManyMultiple'),
		get: op('tasks.get'),
		getDocument: op('tasks.getDocument'),
		list: op('tasks.list'),
		listComments: op('tasks.listComments'),
		markAsCompleted: op('tasks.markAsCompleted'),
		markAsOngoing: op('tasks.markAsOngoing'),
		markAsOpen: op('tasks.markAsOpen'),
		update: op('tasks.update'),
		updateCompletionPercentage: op('tasks.updateCompletionPercentage'),
		updateMultiple: op('tasks.updateMultiple'),
	},
	timeEntries: {
		deleteManyMultipleTimeEntries: op(
			'timeEntries.deleteManyMultipleTimeEntries',
		),
		deleteTimeEntry: op('timeEntries.deleteTimeEntry'),
		getCurrentRunningTimer: op('timeEntries.getCurrentRunningTimer'),
		getTimeEntry: op('timeEntries.getTimeEntry'),
		listTimeEntries: op('timeEntries.listTimeEntries'),
		logTimeEntry: op('timeEntries.logTimeEntry'),
		startTimeEntryTimer: op('timeEntries.startTimeEntryTimer'),
		stopTimeEntryTimer: op('timeEntries.stopTimeEntryTimer'),
		updateTimeEntry: op('timeEntries.updateTimeEntry'),
	},
	unbilledCharges: {
		convertUnbilledChargeToInvoice: op(
			'unbilledCharges.convertUnbilledChargeToInvoice',
		),
		deleteUnbilledCharge: op('unbilledCharges.deleteUnbilledCharge'),
		getUnbilledCharge: op('unbilledCharges.getUnbilledCharge'),
	},
} as const;

export const zohobillingEndpointSchemas = {
	'addOns.addComment': zohobillingSchemaEntry('addOns.addComment'),
	'addOns.create': zohobillingSchemaEntry('addOns.create'),
	'addOns.delete': zohobillingSchemaEntry('addOns.delete'),
	'addOns.deleteComment': zohobillingSchemaEntry('addOns.deleteComment'),
	'addOns.get': zohobillingSchemaEntry('addOns.get'),
	'addOns.list': zohobillingSchemaEntry('addOns.list'),
	'addOns.listComments': zohobillingSchemaEntry('addOns.listComments'),
	'addOns.markAsActive': zohobillingSchemaEntry('addOns.markAsActive'),
	'addOns.markAsInactive': zohobillingSchemaEntry('addOns.markAsInactive'),
	'addOns.update': zohobillingSchemaEntry('addOns.update'),
	'bankAccounts.getBankAccount': zohobillingSchemaEntry(
		'bankAccounts.getBankAccount',
	),
	'cards.delete': zohobillingSchemaEntry('cards.delete'),
	'cards.get': zohobillingSchemaEntry('cards.get'),
	'cards.list': zohobillingSchemaEntry('cards.list'),
	'contactPersons.createContactPerson': zohobillingSchemaEntry(
		'contactPersons.createContactPerson',
	),
	'contactPersons.deleteContactPerson': zohobillingSchemaEntry(
		'contactPersons.deleteContactPerson',
	),
	'contactPersons.getContactPerson': zohobillingSchemaEntry(
		'contactPersons.getContactPerson',
	),
	'contactPersons.listContactPersons': zohobillingSchemaEntry(
		'contactPersons.listContactPersons',
	),
	'contactPersons.updateContactPerson': zohobillingSchemaEntry(
		'contactPersons.updateContactPerson',
	),
	'coupons.bulkMarkSetsAsActive': zohobillingSchemaEntry(
		'coupons.bulkMarkSetsAsActive',
	),
	'coupons.bulkMarkSetsAsInactive': zohobillingSchemaEntry(
		'coupons.bulkMarkSetsAsInactive',
	),
	'coupons.create': zohobillingSchemaEntry('coupons.create'),
	'coupons.delete': zohobillingSchemaEntry('coupons.delete'),
	'coupons.get': zohobillingSchemaEntry('coupons.get'),
	'coupons.list': zohobillingSchemaEntry('coupons.list'),
	'coupons.markAsActive': zohobillingSchemaEntry('coupons.markAsActive'),
	'coupons.markAsInactive': zohobillingSchemaEntry('coupons.markAsInactive'),
	'coupons.markSetAsActive': zohobillingSchemaEntry('coupons.markSetAsActive'),
	'coupons.markSetAsInactive': zohobillingSchemaEntry(
		'coupons.markSetAsInactive',
	),
	'coupons.update': zohobillingSchemaEntry('coupons.update'),
	'creditNotes.applyCreditNoteToInvoices': zohobillingSchemaEntry(
		'creditNotes.applyCreditNoteToInvoices',
	),
	'creditNotes.convertCreditNoteToOpen': zohobillingSchemaEntry(
		'creditNotes.convertCreditNoteToOpen',
	),
	'creditNotes.createCreditNote': zohobillingSchemaEntry(
		'creditNotes.createCreditNote',
	),
	'creditNotes.deleteCreditNote': zohobillingSchemaEntry(
		'creditNotes.deleteCreditNote',
	),
	'creditNotes.emailCreditNote': zohobillingSchemaEntry(
		'creditNotes.emailCreditNote',
	),
	'creditNotes.getCreditNote': zohobillingSchemaEntry(
		'creditNotes.getCreditNote',
	),
	'creditNotes.voidCreditNote': zohobillingSchemaEntry(
		'creditNotes.voidCreditNote',
	),
	'customModules.createCustomModule': zohobillingSchemaEntry(
		'customModules.createCustomModule',
	),
	'customModules.createCustomModuleRecord': zohobillingSchemaEntry(
		'customModules.createCustomModuleRecord',
	),
	'customModules.deleteCustomModule': zohobillingSchemaEntry(
		'customModules.deleteCustomModule',
	),
	'customModules.deleteCustomModuleRecord': zohobillingSchemaEntry(
		'customModules.deleteCustomModuleRecord',
	),
	'customModules.deleteMultipleCustomModuleRecords': zohobillingSchemaEntry(
		'customModules.deleteMultipleCustomModuleRecords',
	),
	'customModules.getCustomModule': zohobillingSchemaEntry(
		'customModules.getCustomModule',
	),
	'customModules.getCustomModuleRecord': zohobillingSchemaEntry(
		'customModules.getCustomModuleRecord',
	),
	'customModules.listCustomModuleRecords': zohobillingSchemaEntry(
		'customModules.listCustomModuleRecords',
	),
	'customModules.listCustomModules': zohobillingSchemaEntry(
		'customModules.listCustomModules',
	),
	'customModules.updateCustomModule': zohobillingSchemaEntry(
		'customModules.updateCustomModule',
	),
	'customModules.updateCustomModuleRecord': zohobillingSchemaEntry(
		'customModules.updateCustomModuleRecord',
	),
	'customModules.updateMultipleCustomModuleRecords': zohobillingSchemaEntry(
		'customModules.updateMultipleCustomModuleRecords',
	),
	'customers.create': zohobillingSchemaEntry('customers.create'),
	'customers.delete': zohobillingSchemaEntry('customers.delete'),
	'customers.get': zohobillingSchemaEntry('customers.get'),
	'customers.getByReference': zohobillingSchemaEntry(
		'customers.getByReference',
	),
	'customers.list': zohobillingSchemaEntry('customers.list'),
	'customers.listTransactions': zohobillingSchemaEntry(
		'customers.listTransactions',
	),
	'customers.markAsActive': zohobillingSchemaEntry('customers.markAsActive'),
	'customers.markAsInactive': zohobillingSchemaEntry(
		'customers.markAsInactive',
	),
	'customers.update': zohobillingSchemaEntry('customers.update'),
	'events.get': zohobillingSchemaEntry('events.get'),
	'events.list': zohobillingSchemaEntry('events.list'),
	'expenses.create': zohobillingSchemaEntry('expenses.create'),
	'expenses.delete': zohobillingSchemaEntry('expenses.delete'),
	'expenses.get': zohobillingSchemaEntry('expenses.get'),
	'expenses.list': zohobillingSchemaEntry('expenses.list'),
	'expenses.update': zohobillingSchemaEntry('expenses.update'),
	'hostedPages.createHostedPageInvoicePayment': zohobillingSchemaEntry(
		'hostedPages.createHostedPageInvoicePayment',
	),
	'hostedPages.createHostedPageSubscription': zohobillingSchemaEntry(
		'hostedPages.createHostedPageSubscription',
	),
	'hostedPages.createHostedPageToAddPaymentMethod': zohobillingSchemaEntry(
		'hostedPages.createHostedPageToAddPaymentMethod',
	),
	'hostedPages.createHostedPageToBuyOneTimeAddon': zohobillingSchemaEntry(
		'hostedPages.createHostedPageToBuyOneTimeAddon',
	),
	'hostedPages.createHostedPageToUpdateCard': zohobillingSchemaEntry(
		'hostedPages.createHostedPageToUpdateCard',
	),
	'hostedPages.createHostedPageToUpdatePaymentMethod': zohobillingSchemaEntry(
		'hostedPages.createHostedPageToUpdatePaymentMethod',
	),
	'hostedPages.createHostedPageToUpdateSubscription': zohobillingSchemaEntry(
		'hostedPages.createHostedPageToUpdateSubscription',
	),
	'hostedPages.getHostedPage': zohobillingSchemaEntry(
		'hostedPages.getHostedPage',
	),
	'hostedPages.listHostedPages': zohobillingSchemaEntry(
		'hostedPages.listHostedPages',
	),
	'integration.importCustomerUsingCrmAccountId': zohobillingSchemaEntry(
		'integration.importCustomerUsingCrmAccountId',
	),
	'integration.importCustomerUsingCrmContactId': zohobillingSchemaEntry(
		'integration.importCustomerUsingCrmContactId',
	),
	'invoices.addAttachmentTo': zohobillingSchemaEntry(
		'invoices.addAttachmentTo',
	),
	'invoices.addUsageChargesTo': zohobillingSchemaEntry(
		'invoices.addUsageChargesTo',
	),
	'invoices.applyCreditsTo': zohobillingSchemaEntry('invoices.applyCreditsTo'),
	'invoices.cancelWriteOff': zohobillingSchemaEntry('invoices.cancelWriteOff'),
	'invoices.collectPayment': zohobillingSchemaEntry('invoices.collectPayment'),
	'invoices.convertToOpen': zohobillingSchemaEntry('invoices.convertToOpen'),
	'invoices.create': zohobillingSchemaEntry('invoices.create'),
	'invoices.delete': zohobillingSchemaEntry('invoices.delete'),
	'invoices.deleteLineItemFrom': zohobillingSchemaEntry(
		'invoices.deleteLineItemFrom',
	),
	'invoices.email': zohobillingSchemaEntry('invoices.email'),
	'invoices.get': zohobillingSchemaEntry('invoices.get'),
	'invoices.list': zohobillingSchemaEntry('invoices.list'),
	'invoices.markAsVoid': zohobillingSchemaEntry('invoices.markAsVoid'),
	'invoices.update': zohobillingSchemaEntry('invoices.update'),
	'invoices.updateAddress': zohobillingSchemaEntry('invoices.updateAddress'),
	'invoices.updateCustomFieldsIn': zohobillingSchemaEntry(
		'invoices.updateCustomFieldsIn',
	),
	'invoices.writeOff': zohobillingSchemaEntry('invoices.writeOff'),
	'items.create': zohobillingSchemaEntry('items.create'),
	'items.delete': zohobillingSchemaEntry('items.delete'),
	'items.get': zohobillingSchemaEntry('items.get'),
	'items.list': zohobillingSchemaEntry('items.list'),
	'items.listDetails': zohobillingSchemaEntry('items.listDetails'),
	'items.markAsActive': zohobillingSchemaEntry('items.markAsActive'),
	'items.markAsInactive': zohobillingSchemaEntry('items.markAsInactive'),
	'items.update': zohobillingSchemaEntry('items.update'),
	'organizations.create': zohobillingSchemaEntry('organizations.create'),
	'organizations.get': zohobillingSchemaEntry('organizations.get'),
	'organizations.list': zohobillingSchemaEntry('organizations.list'),
	'organizations.update': zohobillingSchemaEntry('organizations.update'),
	'paymentLinks.cancelPaymentLink': zohobillingSchemaEntry(
		'paymentLinks.cancelPaymentLink',
	),
	'paymentLinks.createPaymentLink': zohobillingSchemaEntry(
		'paymentLinks.createPaymentLink',
	),
	'paymentLinks.deletePaymentLink': zohobillingSchemaEntry(
		'paymentLinks.deletePaymentLink',
	),
	'paymentLinks.getPaymentLink': zohobillingSchemaEntry(
		'paymentLinks.getPaymentLink',
	),
	'paymentLinks.listPaymentLinks': zohobillingSchemaEntry(
		'paymentLinks.listPaymentLinks',
	),
	'paymentLinks.updatePaymentLink': zohobillingSchemaEntry(
		'paymentLinks.updatePaymentLink',
	),
	'payments.create': zohobillingSchemaEntry('payments.create'),
	'payments.delete': zohobillingSchemaEntry('payments.delete'),
	'payments.get': zohobillingSchemaEntry('payments.get'),
	'payments.list': zohobillingSchemaEntry('payments.list'),
	'payments.update': zohobillingSchemaEntry('payments.update'),
	'plans.addComment': zohobillingSchemaEntry('plans.addComment'),
	'plans.create': zohobillingSchemaEntry('plans.create'),
	'plans.delete': zohobillingSchemaEntry('plans.delete'),
	'plans.deleteComment': zohobillingSchemaEntry('plans.deleteComment'),
	'plans.get': zohobillingSchemaEntry('plans.get'),
	'plans.list': zohobillingSchemaEntry('plans.list'),
	'plans.listComments': zohobillingSchemaEntry('plans.listComments'),
	'plans.markAsActive': zohobillingSchemaEntry('plans.markAsActive'),
	'plans.markAsFree': zohobillingSchemaEntry('plans.markAsFree'),
	'plans.markAsInactive': zohobillingSchemaEntry('plans.markAsInactive'),
	'plans.markAsNonFree': zohobillingSchemaEntry('plans.markAsNonFree'),
	'plans.update': zohobillingSchemaEntry('plans.update'),
	'priceBooks.createPriceList': zohobillingSchemaEntry(
		'priceBooks.createPriceList',
	),
	'priceBooks.deletePriceList': zohobillingSchemaEntry(
		'priceBooks.deletePriceList',
	),
	'priceBooks.deletePriceListItem': zohobillingSchemaEntry(
		'priceBooks.deletePriceListItem',
	),
	'priceBooks.deletePriceListLineItem': zohobillingSchemaEntry(
		'priceBooks.deletePriceListLineItem',
	),
	'priceBooks.getPriceList': zohobillingSchemaEntry('priceBooks.getPriceList'),
	'priceBooks.listPriceLists': zohobillingSchemaEntry(
		'priceBooks.listPriceLists',
	),
	'priceBooks.updatePriceListItem': zohobillingSchemaEntry(
		'priceBooks.updatePriceListItem',
	),
	'priceBooks.updatePriceListLineItem': zohobillingSchemaEntry(
		'priceBooks.updatePriceListLineItem',
	),
	'products.create': zohobillingSchemaEntry('products.create'),
	'products.delete': zohobillingSchemaEntry('products.delete'),
	'products.get': zohobillingSchemaEntry('products.get'),
	'products.list': zohobillingSchemaEntry('products.list'),
	'products.markAsActive': zohobillingSchemaEntry('products.markAsActive'),
	'products.markAsInactive': zohobillingSchemaEntry('products.markAsInactive'),
	'products.update': zohobillingSchemaEntry('products.update'),
	'products.updateEmailTemplates': zohobillingSchemaEntry(
		'products.updateEmailTemplates',
	),
	'projects.assignUsersTo': zohobillingSchemaEntry('projects.assignUsersTo'),
	'projects.clone': zohobillingSchemaEntry('projects.clone'),
	'projects.create': zohobillingSchemaEntry('projects.create'),
	'projects.createTaskIn': zohobillingSchemaEntry('projects.createTaskIn'),
	'projects.delete': zohobillingSchemaEntry('projects.delete'),
	'projects.deleteComment': zohobillingSchemaEntry('projects.deleteComment'),
	'projects.deleteTask': zohobillingSchemaEntry('projects.deleteTask'),
	'projects.get': zohobillingSchemaEntry('projects.get'),
	'projects.getTask': zohobillingSchemaEntry('projects.getTask'),
	'projects.getUser': zohobillingSchemaEntry('projects.getUser'),
	'projects.inviteUserTo': zohobillingSchemaEntry('projects.inviteUserTo'),
	'projects.list': zohobillingSchemaEntry('projects.list'),
	'projects.listComments': zohobillingSchemaEntry('projects.listComments'),
	'projects.listInvoices': zohobillingSchemaEntry('projects.listInvoices'),
	'projects.listTasks': zohobillingSchemaEntry('projects.listTasks'),
	'projects.listUsers': zohobillingSchemaEntry('projects.listUsers'),
	'projects.markAsActive': zohobillingSchemaEntry('projects.markAsActive'),
	'projects.markAsInactive': zohobillingSchemaEntry('projects.markAsInactive'),
	'projects.postCommentOn': zohobillingSchemaEntry('projects.postCommentOn'),
	'projects.removeUserFrom': zohobillingSchemaEntry('projects.removeUserFrom'),
	'projects.update': zohobillingSchemaEntry('projects.update'),
	'projects.updateTask': zohobillingSchemaEntry('projects.updateTask'),
	'projects.updateUser': zohobillingSchemaEntry('projects.updateUser'),
	'quotes.addCommentTo': zohobillingSchemaEntry('quotes.addCommentTo'),
	'quotes.create': zohobillingSchemaEntry('quotes.create'),
	'quotes.delete': zohobillingSchemaEntry('quotes.delete'),
	'quotes.deleteComment': zohobillingSchemaEntry('quotes.deleteComment'),
	'quotes.email': zohobillingSchemaEntry('quotes.email'),
	'quotes.emailMultiple': zohobillingSchemaEntry('quotes.emailMultiple'),
	'quotes.exportAndPrint': zohobillingSchemaEntry('quotes.exportAndPrint'),
	'quotes.exportAsPdf': zohobillingSchemaEntry('quotes.exportAsPdf'),
	'quotes.get': zohobillingSchemaEntry('quotes.get'),
	'quotes.getEmailContent': zohobillingSchemaEntry('quotes.getEmailContent'),
	'quotes.list': zohobillingSchemaEntry('quotes.list'),
	'quotes.listComments': zohobillingSchemaEntry('quotes.listComments'),
	'quotes.listTemplates': zohobillingSchemaEntry('quotes.listTemplates'),
	'quotes.markAsAccepted': zohobillingSchemaEntry('quotes.markAsAccepted'),
	'quotes.markAsDeclined': zohobillingSchemaEntry('quotes.markAsDeclined'),
	'quotes.markAsSent': zohobillingSchemaEntry('quotes.markAsSent'),
	'quotes.update': zohobillingSchemaEntry('quotes.update'),
	'quotes.updateComment': zohobillingSchemaEntry('quotes.updateComment'),
	'quotes.updateTemplate': zohobillingSchemaEntry('quotes.updateTemplate'),
	'recurringExpenses.createRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.createRecurringExpense',
	),
	'recurringExpenses.deleteRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.deleteRecurringExpense',
	),
	'recurringExpenses.getRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.getRecurringExpense',
	),
	'recurringExpenses.listChildExpensesRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.listChildExpensesRecurringExpense',
	),
	'recurringExpenses.listRecurringExpenseHistory': zohobillingSchemaEntry(
		'recurringExpenses.listRecurringExpenseHistory',
	),
	'recurringExpenses.listRecurringExpenses': zohobillingSchemaEntry(
		'recurringExpenses.listRecurringExpenses',
	),
	'recurringExpenses.resumeRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.resumeRecurringExpense',
	),
	'recurringExpenses.stopRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.stopRecurringExpense',
	),
	'recurringExpenses.updateRecurringExpense': zohobillingSchemaEntry(
		'recurringExpenses.updateRecurringExpense',
	),
	'refunds.get': zohobillingSchemaEntry('refunds.get'),
	'refunds.refundCreditNote': zohobillingSchemaEntry(
		'refunds.refundCreditNote',
	),
	'refunds.refundPayment': zohobillingSchemaEntry('refunds.refundPayment'),
	'reportingTags.createReportingTag': zohobillingSchemaEntry(
		'reportingTags.createReportingTag',
	),
	'reportingTags.deleteReportingTag': zohobillingSchemaEntry(
		'reportingTags.deleteReportingTag',
	),
	'reportingTags.listReportingTagOptionsWithCriteria': zohobillingSchemaEntry(
		'reportingTags.listReportingTagOptionsWithCriteria',
	),
	'reportingTags.listReportingTags': zohobillingSchemaEntry(
		'reportingTags.listReportingTags',
	),
	'reportingTags.markReportingTagAsActive': zohobillingSchemaEntry(
		'reportingTags.markReportingTagAsActive',
	),
	'reportingTags.markReportingTagAsInactive': zohobillingSchemaEntry(
		'reportingTags.markReportingTagAsInactive',
	),
	'reportingTags.markReportingTagOptionAsDefault': zohobillingSchemaEntry(
		'reportingTags.markReportingTagOptionAsDefault',
	),
	'reportingTags.reorderReportingTags': zohobillingSchemaEntry(
		'reportingTags.reorderReportingTags',
	),
	'reportingTags.updateReportingTag': zohobillingSchemaEntry(
		'reportingTags.updateReportingTag',
	),
	'reportingTags.updateReportingTagCriteria': zohobillingSchemaEntry(
		'reportingTags.updateReportingTagCriteria',
	),
	'reportingTags.updateReportingTagOptions': zohobillingSchemaEntry(
		'reportingTags.updateReportingTagOptions',
	),
	'settings.getChurnMessagePreferences': zohobillingSchemaEntry(
		'settings.getChurnMessagePreferences',
	),
	'settings.listTaxAuthorities': zohobillingSchemaEntry(
		'settings.listTaxAuthorities',
	),
	'settings.listTaxExemptions': zohobillingSchemaEntry(
		'settings.listTaxExemptions',
	),
	'settings.listTaxes': zohobillingSchemaEntry('settings.listTaxes'),
	'subscriptions.addChargeTo': zohobillingSchemaEntry(
		'subscriptions.addChargeTo',
	),
	'subscriptions.addContactPersonTo': zohobillingSchemaEntry(
		'subscriptions.addContactPersonTo',
	),
	'subscriptions.addNotes': zohobillingSchemaEntry('subscriptions.addNotes'),
	'subscriptions.applyCouponTo': zohobillingSchemaEntry(
		'subscriptions.applyCouponTo',
	),
	'subscriptions.buyOneTimeAddon': zohobillingSchemaEntry(
		'subscriptions.buyOneTimeAddon',
	),
	'subscriptions.cancel': zohobillingSchemaEntry('subscriptions.cancel'),
	'subscriptions.create': zohobillingSchemaEntry('subscriptions.create'),
	'subscriptions.delete': zohobillingSchemaEntry('subscriptions.delete'),
	'subscriptions.deleteManyScheduledChanges': zohobillingSchemaEntry(
		'subscriptions.deleteManyScheduledChanges',
	),
	'subscriptions.deleteNotes': zohobillingSchemaEntry(
		'subscriptions.deleteNotes',
	),
	'subscriptions.disableMeteredBilling': zohobillingSchemaEntry(
		'subscriptions.disableMeteredBilling',
	),
	'subscriptions.enableMeteredBilling': zohobillingSchemaEntry(
		'subscriptions.enableMeteredBilling',
	),
	'subscriptions.extendBillingCycle': zohobillingSchemaEntry(
		'subscriptions.extendBillingCycle',
	),
	'subscriptions.get': zohobillingSchemaEntry('subscriptions.get'),
	'subscriptions.getCustomFields': zohobillingSchemaEntry(
		'subscriptions.getCustomFields',
	),
	'subscriptions.list': zohobillingSchemaEntry('subscriptions.list'),
	'subscriptions.listNotes': zohobillingSchemaEntry('subscriptions.listNotes'),
	'subscriptions.listRecentActivities': zohobillingSchemaEntry(
		'subscriptions.listRecentActivities',
	),
	'subscriptions.pause': zohobillingSchemaEntry('subscriptions.pause'),
	'subscriptions.postponeRenewal': zohobillingSchemaEntry(
		'subscriptions.postponeRenewal',
	),
	'subscriptions.reactivate': zohobillingSchemaEntry(
		'subscriptions.reactivate',
	),
	'subscriptions.removeCard': zohobillingSchemaEntry(
		'subscriptions.removeCard',
	),
	'subscriptions.removeCouponFrom': zohobillingSchemaEntry(
		'subscriptions.removeCouponFrom',
	),
	'subscriptions.resume': zohobillingSchemaEntry('subscriptions.resume'),
	'subscriptions.setAutoCollectMode': zohobillingSchemaEntry(
		'subscriptions.setAutoCollectMode',
	),
	'subscriptions.update': zohobillingSchemaEntry('subscriptions.update'),
	'subscriptions.updateCard': zohobillingSchemaEntry(
		'subscriptions.updateCard',
	),
	'subscriptions.updateCustomFieldsIn': zohobillingSchemaEntry(
		'subscriptions.updateCustomFieldsIn',
	),
	'subscriptions.updatePlanDescriptionIn': zohobillingSchemaEntry(
		'subscriptions.updatePlanDescriptionIn',
	),
	'subscriptions.updateReference': zohobillingSchemaEntry(
		'subscriptions.updateReference',
	),
	'subscriptions.updateSalesperson': zohobillingSchemaEntry(
		'subscriptions.updateSalesperson',
	),
	'subscriptions.viewScheduledChanges': zohobillingSchemaEntry(
		'subscriptions.viewScheduledChanges',
	),
	'tasks.add': zohobillingSchemaEntry('tasks.add'),
	'tasks.addAttachmentTo': zohobillingSchemaEntry('tasks.addAttachmentTo'),
	'tasks.addCommentTo': zohobillingSchemaEntry('tasks.addCommentTo'),
	'tasks.delete': zohobillingSchemaEntry('tasks.delete'),
	'tasks.deleteComment': zohobillingSchemaEntry('tasks.deleteComment'),
	'tasks.deleteDocument': zohobillingSchemaEntry('tasks.deleteDocument'),
	'tasks.deleteManyMultiple': zohobillingSchemaEntry(
		'tasks.deleteManyMultiple',
	),
	'tasks.get': zohobillingSchemaEntry('tasks.get'),
	'tasks.getDocument': zohobillingSchemaEntry('tasks.getDocument'),
	'tasks.list': zohobillingSchemaEntry('tasks.list'),
	'tasks.listComments': zohobillingSchemaEntry('tasks.listComments'),
	'tasks.markAsCompleted': zohobillingSchemaEntry('tasks.markAsCompleted'),
	'tasks.markAsOngoing': zohobillingSchemaEntry('tasks.markAsOngoing'),
	'tasks.markAsOpen': zohobillingSchemaEntry('tasks.markAsOpen'),
	'tasks.update': zohobillingSchemaEntry('tasks.update'),
	'tasks.updateCompletionPercentage': zohobillingSchemaEntry(
		'tasks.updateCompletionPercentage',
	),
	'tasks.updateMultiple': zohobillingSchemaEntry('tasks.updateMultiple'),
	'timeEntries.deleteManyMultipleTimeEntries': zohobillingSchemaEntry(
		'timeEntries.deleteManyMultipleTimeEntries',
	),
	'timeEntries.deleteTimeEntry': zohobillingSchemaEntry(
		'timeEntries.deleteTimeEntry',
	),
	'timeEntries.getCurrentRunningTimer': zohobillingSchemaEntry(
		'timeEntries.getCurrentRunningTimer',
	),
	'timeEntries.getTimeEntry': zohobillingSchemaEntry(
		'timeEntries.getTimeEntry',
	),
	'timeEntries.listTimeEntries': zohobillingSchemaEntry(
		'timeEntries.listTimeEntries',
	),
	'timeEntries.logTimeEntry': zohobillingSchemaEntry(
		'timeEntries.logTimeEntry',
	),
	'timeEntries.startTimeEntryTimer': zohobillingSchemaEntry(
		'timeEntries.startTimeEntryTimer',
	),
	'timeEntries.stopTimeEntryTimer': zohobillingSchemaEntry(
		'timeEntries.stopTimeEntryTimer',
	),
	'timeEntries.updateTimeEntry': zohobillingSchemaEntry(
		'timeEntries.updateTimeEntry',
	),
	'unbilledCharges.convertUnbilledChargeToInvoice': zohobillingSchemaEntry(
		'unbilledCharges.convertUnbilledChargeToInvoice',
	),
	'unbilledCharges.deleteUnbilledCharge': zohobillingSchemaEntry(
		'unbilledCharges.deleteUnbilledCharge',
	),
	'unbilledCharges.getUnbilledCharge': zohobillingSchemaEntry(
		'unbilledCharges.getUnbilledCharge',
	),
} satisfies RequiredPluginEndpointSchemas<typeof zohobillingEndpointsNested>;

export const zohobillingEndpointMeta = {
	'addOns.addComment': {
		riskLevel: 'write',
		description: 'Add a comment in Zoho Billing.',
	},
	'addOns.create': {
		riskLevel: 'write',
		description: 'Create an addon in Zoho Billing.',
	},
	'addOns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an addon in Zoho Billing.',
	},
	'addOns.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment in Zoho Billing.',
	},
	'addOns.get': {
		riskLevel: 'read',
		description: 'Retrieve an addon in Zoho Billing.',
	},
	'addOns.list': {
		riskLevel: 'read',
		description: 'List all addons in Zoho Billing.',
	},
	'addOns.listComments': {
		riskLevel: 'read',
		description: 'List addon comments.',
	},
	'addOns.markAsActive': {
		riskLevel: 'write',
		description: 'Mark as active in Zoho Billing.',
	},
	'addOns.markAsInactive': {
		riskLevel: 'write',
		description: 'Mark as inactive in Zoho Billing.',
	},
	'addOns.update': {
		riskLevel: 'write',
		description: 'Update an addon in Zoho Billing.',
	},
	'bankAccounts.getBankAccount': {
		riskLevel: 'read',
		description: 'Retrieve a bank account information.',
	},
	'cards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a credit card.',
	},
	'cards.get': {
		riskLevel: 'read',
		description: 'Retrieve a credit card information.',
	},
	'cards.list': {
		riskLevel: 'read',
		description: 'List all Active Credit Cards of a Customer.',
	},
	'contactPersons.createContactPerson': {
		riskLevel: 'write',
		description: 'Create a contact person.',
	},
	'contactPersons.deleteContactPerson': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact person.',
	},
	'contactPersons.getContactPerson': {
		riskLevel: 'read',
		description: 'Retrieve a contact person.',
	},
	'contactPersons.listContactPersons': {
		riskLevel: 'read',
		description: 'List of all contact persons.',
	},
	'contactPersons.updateContactPerson': {
		riskLevel: 'write',
		description: 'Update a contact person.',
	},
	'coupons.bulkMarkSetsAsActive': {
		riskLevel: 'write',
		description: 'Bulk mark coupon sets as active.',
	},
	'coupons.bulkMarkSetsAsInactive': {
		riskLevel: 'write',
		description: 'Bulk mark coupon sets as inactive.',
	},
	'coupons.create': {
		riskLevel: 'write',
		description: 'Create an coupon in Zoho Billing.',
	},
	'coupons.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a coupon in Zoho Billing.',
	},
	'coupons.get': {
		riskLevel: 'read',
		description: 'Retrieve a coupon in Zoho Billing.',
	},
	'coupons.list': {
		riskLevel: 'read',
		description: 'List all coupons in Zoho Billing.',
	},
	'coupons.markAsActive': {
		riskLevel: 'write',
		description: 'Mark as active in Zoho Billing.',
	},
	'coupons.markAsInactive': {
		riskLevel: 'write',
		description: 'Mark as inactive in Zoho Billing.',
	},
	'coupons.markSetAsActive': {
		riskLevel: 'write',
		description: 'Mark coupon set as active.',
	},
	'coupons.markSetAsInactive': {
		riskLevel: 'write',
		description: 'Mark coupon set as inactive.',
	},
	'coupons.update': {
		riskLevel: 'write',
		description: 'Update a coupon in Zoho Billing.',
	},
	'creditNotes.applyCreditNoteToInvoices': {
		riskLevel: 'destructive',
		description: 'Apply Credits to Multiple Invoices.',
	},
	'creditNotes.convertCreditNoteToOpen': {
		riskLevel: 'destructive',
		description: 'Open a voided credit note.',
	},
	'creditNotes.createCreditNote': {
		riskLevel: 'destructive',
		description: 'Create a credit note.',
	},
	'creditNotes.deleteCreditNote': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a credit note.',
	},
	'creditNotes.emailCreditNote': {
		riskLevel: 'destructive',
		description: 'Email a credit note.',
	},
	'creditNotes.getCreditNote': {
		riskLevel: 'read',
		description: 'Retreive a credit note.',
	},
	'creditNotes.voidCreditNote': {
		riskLevel: 'destructive',
		description: 'Void a credit note in Zoho Billing.',
	},
	'customModules.createCustomModule': {
		riskLevel: 'write',
		description: 'Create a custom module.',
	},
	'customModules.createCustomModuleRecord': {
		riskLevel: 'write',
		description: 'Create a custom module record.',
	},
	'customModules.deleteCustomModule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom module.',
	},
	'customModules.deleteCustomModuleRecord': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom module record.',
	},
	'customModules.deleteMultipleCustomModuleRecords': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom module records.',
	},
	'customModules.getCustomModule': {
		riskLevel: 'read',
		description: 'Get a custom module.',
	},
	'customModules.getCustomModuleRecord': {
		riskLevel: 'read',
		description: 'Get a custom module record.',
	},
	'customModules.listCustomModuleRecords': {
		riskLevel: 'read',
		description: 'List custom module records.',
	},
	'customModules.listCustomModules': {
		riskLevel: 'read',
		description: 'List custom modules.',
	},
	'customModules.updateCustomModule': {
		riskLevel: 'write',
		description: 'Update a custom module.',
	},
	'customModules.updateCustomModuleRecord': {
		riskLevel: 'write',
		description: 'Update a custom module record.',
	},
	'customModules.updateMultipleCustomModuleRecords': {
		riskLevel: 'write',
		description: 'Bulk update custom module records.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a customer in Zoho Billing.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a customer in Zoho Billing.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieve a customer.',
	},
	'customers.getByReference': {
		riskLevel: 'read',
		description: 'Retrieve a customer Using CRM Reference.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List all customers in Zoho Billing.',
	},
	'customers.listTransactions': {
		riskLevel: 'read',
		description: 'List of transactions.',
	},
	'customers.markAsActive': {
		riskLevel: 'write',
		description: 'Mark as active in Zoho Billing.',
	},
	'customers.markAsInactive': {
		riskLevel: 'write',
		description: 'Mark as inactive in Zoho Billing.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Update a customer in Zoho Billing.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Retrieve an event in Zoho Billing.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List of events in Zoho Billing.',
	},
	'expenses.create': {
		riskLevel: 'write',
		description: 'Create an Expense in Zoho Billing.',
	},
	'expenses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Expense in Zoho Billing.',
	},
	'expenses.get': {
		riskLevel: 'read',
		description: 'Retrieve an Expense.',
	},
	'expenses.list': {
		riskLevel: 'read',
		description: 'List Expenses in Zoho Billing.',
	},
	'expenses.update': {
		riskLevel: 'write',
		description: 'Update an Expense in Zoho Billing.',
	},
	'hostedPages.createHostedPageInvoicePayment': {
		riskLevel: 'write',
		description: 'Record a Invoice Payment.',
	},
	'hostedPages.createHostedPageSubscription': {
		riskLevel: 'write',
		description: 'Create a subscription.',
	},
	'hostedPages.createHostedPageToAddPaymentMethod': {
		riskLevel: 'write',
		description: 'Associate a Payment method for a customer.',
	},
	'hostedPages.createHostedPageToBuyOneTimeAddon': {
		riskLevel: 'write',
		description: 'Buy one-time addon for a subscription.',
	},
	'hostedPages.createHostedPageToUpdateCard': {
		riskLevel: 'write',
		description: 'Update card for a subscription.',
	},
	'hostedPages.createHostedPageToUpdatePaymentMethod': {
		riskLevel: 'write',
		description: 'Update customer payment details.',
	},
	'hostedPages.createHostedPageToUpdateSubscription': {
		riskLevel: 'write',
		description: 'Update a subscription.',
	},
	'hostedPages.getHostedPage': {
		riskLevel: 'read',
		description: 'Retrieve a hosted page.',
	},
	'hostedPages.listHostedPages': {
		riskLevel: 'read',
		description: 'List of HostedPages.',
	},
	'integration.importCustomerUsingCrmAccountId': {
		riskLevel: 'write',
		description: 'Import a customer using the CRM account ID.',
	},
	'integration.importCustomerUsingCrmContactId': {
		riskLevel: 'write',
		description: 'Import a customer using the CRM contact ID.',
	},
	'invoices.addAttachmentTo': {
		riskLevel: 'write',
		description: 'Add attachment to an invoice.',
	},
	'invoices.addUsageChargesTo': {
		riskLevel: 'destructive',
		description: 'Add items to a pending invoice.',
	},
	'invoices.applyCreditsTo': {
		riskLevel: 'write',
		description: 'Apply Multiple Credits to Invoice.',
	},
	'invoices.cancelWriteOff': {
		riskLevel: 'destructive',
		description: 'Cancel write off in Zoho Billing.',
	},
	'invoices.collectPayment': {
		riskLevel: 'destructive',
		description: 'Collect charge via bank account / credit card.',
	},
	'invoices.convertToOpen': {
		riskLevel: 'write',
		description: 'Convert to open in Zoho Billing.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description: 'Create an invoice in Zoho Billing.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an invoice in Zoho Billing.',
	},
	'invoices.deleteLineItemFrom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete items from a pending invoice.',
	},
	'invoices.email': {
		riskLevel: 'destructive',
		description: 'Email an invoice in Zoho Billing.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Retrieve an invoice.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List all invoices in Zoho Billing.',
	},
	'invoices.markAsVoid': {
		riskLevel: 'destructive',
		description: 'Void an invoice in Zoho Billing.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description: 'Update an invoice in Zoho Billing.',
	},
	'invoices.updateAddress': {
		riskLevel: 'write',
		description: 'Update address in Zoho Billing.',
	},
	'invoices.updateCustomFieldsIn': {
		riskLevel: 'write',
		description: 'Update custom field in existing invoices.',
	},
	'invoices.writeOff': {
		riskLevel: 'destructive',
		description: 'Write off an invoice.',
	},
	'items.create': {
		riskLevel: 'write',
		description: 'Create an Item in Zoho Billing.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an item in Zoho Billing.',
	},
	'items.get': {
		riskLevel: 'read',
		description: 'Retrieve an item in Zoho Billing.',
	},
	'items.list': {
		riskLevel: 'read',
		description: 'List items in Zoho Billing.',
	},
	'items.listDetails': {
		riskLevel: 'read',
		description: 'Bulk fetch item details.',
	},
	'items.markAsActive': {
		riskLevel: 'write',
		description: 'Mark as active in Zoho Billing.',
	},
	'items.markAsInactive': {
		riskLevel: 'write',
		description: 'Mark as inactive in Zoho Billing.',
	},
	'items.update': {
		riskLevel: 'write',
		description: 'Update an item in Zoho Billing.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description: 'Create an organization.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get an organization.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List organizations in Zoho Billing.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description: 'Update an organization.',
	},
	'paymentLinks.cancelPaymentLink': {
		riskLevel: 'destructive',
		description: 'Cancel a payment link.',
	},
	'paymentLinks.createPaymentLink': {
		riskLevel: 'write',
		description: 'Create a payment link.',
	},
	'paymentLinks.deletePaymentLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Payment Link.',
	},
	'paymentLinks.getPaymentLink': {
		riskLevel: 'read',
		description: 'Retrieve a Payment link.',
	},
	'paymentLinks.listPaymentLinks': {
		riskLevel: 'read',
		description: 'List payment links in Zoho Billing.',
	},
	'paymentLinks.updatePaymentLink': {
		riskLevel: 'write',
		description: 'Update a Payment Link.',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description: 'Create a payment in Zoho Billing.',
	},
	'payments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a payment in Zoho Billing.',
	},
	'payments.get': {
		riskLevel: 'read',
		description: 'Retrieve a payment in Zoho Billing.',
	},
	'payments.list': {
		riskLevel: 'read',
		description: 'List payments in Zoho Billing.',
	},
	'payments.update': {
		riskLevel: 'destructive',
		description: 'Update a payment in Zoho Billing.',
	},
	'plans.addComment': {
		riskLevel: 'write',
		description: 'Add a comment in Zoho Billing.',
	},
	'plans.create': {
		riskLevel: 'write',
		description: 'Create a plan in Zoho Billing.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a plan in Zoho Billing.',
	},
	'plans.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment in Zoho Billing.',
	},
	'plans.get': {
		riskLevel: 'read',
		description: 'Retrieve a plan in Zoho Billing.',
	},
	'plans.list': {
		riskLevel: 'read',
		description: 'List all plans in Zoho Billing.',
	},
	'plans.listComments': {
		riskLevel: 'read',
		description: 'List plan comments in Zoho Billing.',
	},
	'plans.markAsActive': {
		riskLevel: 'write',
		description: 'Mark as active in Zoho Billing.',
	},
	'plans.markAsFree': {
		riskLevel: 'write',
		description: 'Mark as free in Zoho Billing.',
	},
	'plans.markAsInactive': {
		riskLevel: 'write',
		description: 'Mark as inactive in Zoho Billing.',
	},
	'plans.markAsNonFree': {
		riskLevel: 'write',
		description: 'Mark as non-free in Zoho Billing.',
	},
	'plans.update': {
		riskLevel: 'write',
		description: 'Update a plan in Zoho Billing.',
	},
	'priceBooks.createPriceList': {
		riskLevel: 'write',
		description: 'Create a pricebook in Zoho Billing.',
	},
	'priceBooks.deletePriceList': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a pricebook in Zoho Billing.',
	},
	'priceBooks.deletePriceListItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a pricebook item.',
	},
	'priceBooks.deletePriceListLineItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a pricebook line item.',
	},
	'priceBooks.getPriceList': {
		riskLevel: 'read',
		description: 'Retrieve a pricebook.',
	},
	'priceBooks.listPriceLists': {
		riskLevel: 'read',
		description: 'List pricebooks in Zoho Billing.',
	},
	'priceBooks.updatePriceListItem': {
		riskLevel: 'write',
		description: 'Update a pricebook item.',
	},
	'priceBooks.updatePriceListLineItem': {
		riskLevel: 'write',
		description: 'Update a pricebook line item.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create a product in Zoho Billing.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a product in Zoho Billing.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Retrieve a product in Zoho Billing.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List of all products.',
	},
	'products.markAsActive': {
		riskLevel: 'write',
		description: 'Mark as active in Zoho Billing.',
	},
	'products.markAsInactive': {
		riskLevel: 'write',
		description: 'Mark as inactive in Zoho Billing.',
	},
	'products.update': {
		riskLevel: 'write',
		description: 'Update a product in Zoho Billing.',
	},
	'products.updateEmailTemplates': {
		riskLevel: 'destructive',
		description: 'Update email templates.',
	},
	'projects.assignUsersTo': {
		riskLevel: 'write',
		description: 'Assign users in Zoho Billing.',
	},
	'projects.clone': {
		riskLevel: 'write',
		description: 'Clone a project in Zoho Billing.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a project in Zoho Billing.',
	},
	'projects.createTaskIn': {
		riskLevel: 'write',
		description: 'Add a project task in Zoho Billing.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete project in Zoho Billing.',
	},
	'projects.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete comment in Zoho Billing.',
	},
	'projects.deleteTask': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project Task.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get a project in Zoho Billing.',
	},
	'projects.getTask': {
		riskLevel: 'read',
		description: 'Get a project task in Zoho Billing.',
	},
	'projects.getUser': {
		riskLevel: 'read',
		description: 'Get a User in Zoho Billing.',
	},
	'projects.inviteUserTo': {
		riskLevel: 'write',
		description: 'Invite user in Zoho Billing.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List projects in Zoho Billing.',
	},
	'projects.listComments': {
		riskLevel: 'read',
		description: 'List comments in Zoho Billing.',
	},
	'projects.listInvoices': {
		riskLevel: 'read',
		description: 'List invoices in Zoho Billing.',
	},
	'projects.listTasks': {
		riskLevel: 'read',
		description: 'List project tasks in Zoho Billing.',
	},
	'projects.listUsers': {
		riskLevel: 'read',
		description: 'List Users in Zoho Billing.',
	},
	'projects.markAsActive': {
		riskLevel: 'write',
		description: 'Activate a project in Zoho Billing.',
	},
	'projects.markAsInactive': {
		riskLevel: 'write',
		description: 'Deactivate a project.',
	},
	'projects.postCommentOn': {
		riskLevel: 'write',
		description: 'Post comment in Zoho Billing.',
	},
	'projects.removeUserFrom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete user in Zoho Billing.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update a project in Zoho Billing.',
	},
	'projects.updateTask': {
		riskLevel: 'write',
		description: 'Update a project task.',
	},
	'projects.updateUser': {
		riskLevel: 'write',
		description: 'Update user in Zoho Billing.',
	},
	'quotes.addCommentTo': {
		riskLevel: 'write',
		description: 'Add Comments in Zoho Billing.',
	},
	'quotes.create': {
		riskLevel: 'write',
		description: 'Create a Quote in Zoho Billing.',
	},
	'quotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Quote in Zoho Billing.',
	},
	'quotes.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment in Zoho Billing.',
	},
	'quotes.email': {
		riskLevel: 'destructive',
		description: 'Email a quote in Zoho Billing.',
	},
	'quotes.emailMultiple': {
		riskLevel: 'destructive',
		description: 'Email multiple quotes.',
	},
	'quotes.exportAndPrint': {
		riskLevel: 'read',
		description: 'Bulk print Quotes in Zoho Billing.',
	},
	'quotes.exportAsPdf': {
		riskLevel: 'read',
		description: 'Bulk export quotes in Zoho Billing.',
	},
	'quotes.get': {
		riskLevel: 'read',
		description: 'Retrieve a Quote in Zoho Billing.',
	},
	'quotes.getEmailContent': {
		riskLevel: 'read',
		description: 'Get quote email content.',
	},
	'quotes.list': {
		riskLevel: 'read',
		description: 'List Quotes in Zoho Billing.',
	},
	'quotes.listComments': {
		riskLevel: 'read',
		description: 'List quote comments & history.',
	},
	'quotes.listTemplates': {
		riskLevel: 'read',
		description: 'List quote templates.',
	},
	'quotes.markAsAccepted': {
		riskLevel: 'write',
		description: 'Mark a Quote as accepted.',
	},
	'quotes.markAsDeclined': {
		riskLevel: 'write',
		description: 'Mark a Quote as declined.',
	},
	'quotes.markAsSent': {
		riskLevel: 'write',
		description: 'Mark a Quote as sent.',
	},
	'quotes.update': {
		riskLevel: 'write',
		description: 'Update a Quote in Zoho Billing.',
	},
	'quotes.updateComment': {
		riskLevel: 'write',
		description: 'Update comment in Zoho Billing.',
	},
	'quotes.updateTemplate': {
		riskLevel: 'write',
		description: 'Update quote template.',
	},
	'recurringExpenses.createRecurringExpense': {
		riskLevel: 'write',
		description: 'Create a recurring expense.',
	},
	'recurringExpenses.deleteRecurringExpense': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a recurring expense.',
	},
	'recurringExpenses.getRecurringExpense': {
		riskLevel: 'read',
		description: 'Retrieve a recurring expense.',
	},
	'recurringExpenses.listChildExpensesRecurringExpense': {
		riskLevel: 'read',
		description: 'List child expenses created.',
	},
	'recurringExpenses.listRecurringExpenseHistory': {
		riskLevel: 'read',
		description: 'List recurring expense history.',
	},
	'recurringExpenses.listRecurringExpenses': {
		riskLevel: 'read',
		description: 'List recurring expenses.',
	},
	'recurringExpenses.resumeRecurringExpense': {
		riskLevel: 'write',
		description: 'Resume a recurring Expense.',
	},
	'recurringExpenses.stopRecurringExpense': {
		riskLevel: 'write',
		description: 'Stop a recurring expense.',
	},
	'recurringExpenses.updateRecurringExpense': {
		riskLevel: 'write',
		description: 'Update a recurring expense.',
	},
	'refunds.get': {
		riskLevel: 'read',
		description: 'Retrieve refund details.',
	},
	'refunds.refundCreditNote': {
		riskLevel: 'destructive',
		description: 'Refund a credit note.',
	},
	'refunds.refundPayment': {
		riskLevel: 'destructive',
		description: 'Refund a payment in Zoho Billing.',
	},
	'reportingTags.createReportingTag': {
		riskLevel: 'write',
		description: 'Create Reporting Tag.',
	},
	'reportingTags.deleteReportingTag': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a reporting tag.',
	},
	'reportingTags.listReportingTagOptionsWithCriteria': {
		riskLevel: 'read',
		description: 'Get Reporting Tags Options Detail Page.',
	},
	'reportingTags.listReportingTags': {
		riskLevel: 'read',
		description: 'List of all Reporting Tags.',
	},
	'reportingTags.markReportingTagAsActive': {
		riskLevel: 'write',
		description: 'Mark Reporting Tag as active.',
	},
	'reportingTags.markReportingTagAsInactive': {
		riskLevel: 'write',
		description: 'Mark Reporting Tag as inactive.',
	},
	'reportingTags.markReportingTagOptionAsDefault': {
		riskLevel: 'write',
		description: 'Mark an option as default for a reporting tag.',
	},
	'reportingTags.reorderReportingTags': {
		riskLevel: 'write',
		description: 'Reorder Reporting Tags.',
	},
	'reportingTags.updateReportingTag': {
		riskLevel: 'write',
		description: 'Update Reporting Tag.',
	},
	'reportingTags.updateReportingTagCriteria': {
		riskLevel: 'write',
		description: 'Update Reporting Tag - Visibility Conditions.',
	},
	'reportingTags.updateReportingTagOptions': {
		riskLevel: 'write',
		description: 'Update Reporting Tag Options.',
	},
	'settings.getChurnMessagePreferences': {
		riskLevel: 'read',
		description: 'Retrieve Churn Message preferences.',
	},
	'settings.listTaxAuthorities': {
		riskLevel: 'read',
		description: 'Retrieve list of tax Authorities.',
	},
	'settings.listTaxExemptions': {
		riskLevel: 'read',
		description: 'Retrieve list of tax Exemptions.',
	},
	'settings.listTaxes': {
		riskLevel: 'read',
		description: 'Retrieve list of taxes.',
	},
	'subscriptions.addChargeTo': {
		riskLevel: 'destructive',
		description: 'Add Charge in Zoho Billing.',
	},
	'subscriptions.addContactPersonTo': {
		riskLevel: 'destructive',
		description: 'Add contact person in Zoho Billing.',
	},
	'subscriptions.addNotes': {
		riskLevel: 'destructive',
		description: 'Add a note in Zoho Billing.',
	},
	'subscriptions.applyCouponTo': {
		riskLevel: 'destructive',
		description: 'Associate a coupon in Zoho Billing.',
	},
	'subscriptions.buyOneTimeAddon': {
		riskLevel: 'destructive',
		description: 'Buy one-time addon in Zoho Billing.',
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a subscription.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description: 'Create a subscription.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a subscription.',
	},
	'subscriptions.deleteManyScheduledChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Scheduled Changes.',
	},
	'subscriptions.deleteNotes': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note in Zoho Billing.',
	},
	'subscriptions.disableMeteredBilling': {
		riskLevel: 'destructive',
		description: 'Disable Metered Billing.',
	},
	'subscriptions.enableMeteredBilling': {
		riskLevel: 'destructive',
		description: 'Enable Metered Billing.',
	},
	'subscriptions.extendBillingCycle': {
		riskLevel: 'destructive',
		description: 'Extend Billing Cycles.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieve a subscription.',
	},
	'subscriptions.getCustomFields': {
		riskLevel: 'read',
		description: 'Get Custom Fields in Zoho Billing.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List all subscriptions.',
	},
	'subscriptions.listNotes': {
		riskLevel: 'read',
		description: 'List Notes in Zoho Billing.',
	},
	'subscriptions.listRecentActivities': {
		riskLevel: 'read',
		description: 'Subscription Activities.',
	},
	'subscriptions.pause': {
		riskLevel: 'destructive',
		description: 'Pause a Subscription.',
	},
	'subscriptions.postponeRenewal': {
		riskLevel: 'destructive',
		description: 'Postpone renewal in Zoho Billing.',
	},
	'subscriptions.reactivate': {
		riskLevel: 'destructive',
		description: 'Reactivate subscription.',
	},
	'subscriptions.removeCard': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Card in Zoho Billing.',
	},
	'subscriptions.removeCouponFrom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a coupon in Zoho Billing.',
	},
	'subscriptions.resume': {
		riskLevel: 'destructive',
		description: 'Resume a Subscription.',
	},
	'subscriptions.setAutoCollectMode': {
		riskLevel: 'destructive',
		description: 'Change to Online/Offline mode.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description: 'Update a subscription.',
	},
	'subscriptions.updateCard': {
		riskLevel: 'destructive',
		description: 'Update Card in Zoho Billing.',
	},
	'subscriptions.updateCustomFieldsIn': {
		riskLevel: 'destructive',
		description: 'Update Custom Fields.',
	},
	'subscriptions.updatePlanDescriptionIn': {
		riskLevel: 'destructive',
		description: 'Add/Edit description for a item in line items list.',
	},
	'subscriptions.updateReference': {
		riskLevel: 'destructive',
		description: 'Update Reference in Zoho Billing.',
	},
	'subscriptions.updateSalesperson': {
		riskLevel: 'destructive',
		description: 'Update Sales Person.',
	},
	'subscriptions.viewScheduledChanges': {
		riskLevel: 'read',
		description: 'View Scheduled Changes.',
	},
	'tasks.add': {
		riskLevel: 'write',
		description: 'Add a task in Zoho Billing.',
	},
	'tasks.addAttachmentTo': {
		riskLevel: 'write',
		description: 'Add attachment to task.',
	},
	'tasks.addCommentTo': {
		riskLevel: 'write',
		description: 'Add comment to task.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a tasks in Zoho Billing.',
	},
	'tasks.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete comment of task.',
	},
	'tasks.deleteDocument': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete document of task.',
	},
	'tasks.deleteManyMultiple': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tasks in Zoho Billing.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get a task in Zoho Billing.',
	},
	'tasks.getDocument': {
		riskLevel: 'read',
		description: 'Get document of task.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List tasks in Zoho Billing.',
	},
	'tasks.listComments': {
		riskLevel: 'read',
		description: 'List comments of task.',
	},
	'tasks.markAsCompleted': {
		riskLevel: 'write',
		description: 'Mark task as completed.',
	},
	'tasks.markAsOngoing': {
		riskLevel: 'write',
		description: 'Mark task as ongoing.',
	},
	'tasks.markAsOpen': {
		riskLevel: 'write',
		description: 'Mark task as open in Zoho Billing.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a tasks in Zoho Billing.',
	},
	'tasks.updateCompletionPercentage': {
		riskLevel: 'write',
		description: 'Update completed percentage.',
	},
	'tasks.updateMultiple': {
		riskLevel: 'write',
		description: 'Update tasks in Zoho Billing.',
	},
	'timeEntries.deleteManyMultipleTimeEntries': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete time entries.',
	},
	'timeEntries.deleteTimeEntry': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete time entry in Zoho Billing.',
	},
	'timeEntries.getCurrentRunningTimer': {
		riskLevel: 'read',
		description: 'Get timer in Zoho Billing.',
	},
	'timeEntries.getTimeEntry': {
		riskLevel: 'read',
		description: 'Get a time entry in Zoho Billing.',
	},
	'timeEntries.listTimeEntries': {
		riskLevel: 'read',
		description: 'List time entries in Zoho Billing.',
	},
	'timeEntries.logTimeEntry': {
		riskLevel: 'write',
		description: 'Log time entries in Zoho Billing.',
	},
	'timeEntries.startTimeEntryTimer': {
		riskLevel: 'write',
		description: 'Start timer in Zoho Billing.',
	},
	'timeEntries.stopTimeEntryTimer': {
		riskLevel: 'write',
		description: 'Stop timer in Zoho Billing.',
	},
	'timeEntries.updateTimeEntry': {
		riskLevel: 'write',
		description: 'Update time entry in Zoho Billing.',
	},
	'unbilledCharges.convertUnbilledChargeToInvoice': {
		riskLevel: 'destructive',
		description: 'Convert unbilled charge to invoice.',
	},
	'unbilledCharges.deleteUnbilledCharge': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete unbilled charge.',
	},
	'unbilledCharges.getUnbilledCharge': {
		riskLevel: 'read',
		description: 'Retrieve an unbilled charge.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohobillingEndpointsNested
>;
