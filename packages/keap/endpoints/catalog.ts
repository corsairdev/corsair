// Generated with endpoints/operation-types.ts from Keap's OpenAPI spec:
// one entry per operation in keap-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { keapSchemaEntry } from './openapi-schema';
import { createKeapOperation as op } from './operations';

export const keapEndpointsNested = {
	affiliates: {
		assignProductCommissionProgram: op(
			'affiliates.assignProductCommissionProgram',
		),
		assignSubscriptionCommissionProgram: op(
			'affiliates.assignSubscriptionCommissionProgram',
		),
		assignToProgram: op('affiliates.assignToProgram'),
		create: op('affiliates.create'),
		createCommissionProgram: op('affiliates.createCommissionProgram'),
		createCommissionProgramResource: op(
			'affiliates.createCommissionProgramResource',
		),
		createCustomField: op('affiliates.createCustomField'),
		createCustomFieldGroup: op('affiliates.createCustomFieldGroup'),
		createCustomFieldTab: op('affiliates.createCustomFieldTab'),
		createDefaultCommissionProgram: op(
			'affiliates.createDefaultCommissionProgram',
		),
		createRedirectLink: op('affiliates.createRedirectLink'),
		delete: op('affiliates.delete'),
		deleteCommissionProgram: op('affiliates.deleteCommissionProgram'),
		deleteCommissionProgramResource: op(
			'affiliates.deleteCommissionProgramResource',
		),
		deleteCustomField: op('affiliates.deleteCustomField'),
		deleteCustomFieldGroup: op('affiliates.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('affiliates.deleteCustomFieldTab'),
		deleteRedirectLink: op('affiliates.deleteRedirectLink'),
		get: op('affiliates.get'),
		getCommissionProgram: op('affiliates.getCommissionProgram'),
		getCommissionTotal: op('affiliates.getCommissionTotal'),
		getCustomFieldGroup: op('affiliates.getCustomFieldGroup'),
		getCustomFieldTab: op('affiliates.getCustomFieldTab'),
		getModel: op('affiliates.getModel'),
		getRedirectLink: op('affiliates.getRedirectLink'),
		list: op('affiliates.list'),
		listClawbacks: op('affiliates.listClawbacks'),
		listCommissionProgramResources: op(
			'affiliates.listCommissionProgramResources',
		),
		listCommissionPrograms: op('affiliates.listCommissionPrograms'),
		listCommissions: op('affiliates.listCommissions'),
		listCustomFieldGroups: op('affiliates.listCustomFieldGroups'),
		listCustomFieldTabs: op('affiliates.listCustomFieldTabs'),
		listPayments: op('affiliates.listPayments'),
		listRedirectLinks: op('affiliates.listRedirectLinks'),
		listReferrals: op('affiliates.listReferrals'),
		listSummaries: op('affiliates.listSummaries'),
		removeFromProgram: op('affiliates.removeFromProgram'),
		removeProductCommission: op('affiliates.removeProductCommission'),
		removeSubscriptionCommission: op('affiliates.removeSubscriptionCommission'),
		update: op('affiliates.update'),
		updateCommissionProgram: op('affiliates.updateCommissionProgram'),
		updateCommissionProgramResource: op(
			'affiliates.updateCommissionProgramResource',
		),
		updateCustomField: op('affiliates.updateCustomField'),
		updateCustomFieldGroup: op('affiliates.updateCustomFieldGroup'),
		updateCustomFieldTab: op('affiliates.updateCustomFieldTab'),
		updateDefaultCommissionProgram: op(
			'affiliates.updateDefaultCommissionProgram',
		),
		updateProductCommissionProgram: op(
			'affiliates.updateProductCommissionProgram',
		),
		updateRedirectLink: op('affiliates.updateRedirectLink'),
		updateSubscriptionCommissionProgram: op(
			'affiliates.updateSubscriptionCommissionProgram',
		),
	},
	appointments: {
		create: op('appointments.create'),
		createCustomField: op('appointments.createCustomField'),
		delete: op('appointments.delete'),
		get: op('appointments.get'),
		getModel: op('appointments.getModel'),
		list: op('appointments.list'),
		replace: op('appointments.replace'),
		update: op('appointments.update'),
	},
	automationCategories: {
		create: op('automationCategories.create'),
		delete: op('automationCategories.delete'),
		list: op('automationCategories.list'),
		update: op('automationCategories.update'),
	},
	automations: {
		achieveGoal: op('automations.achieveGoal'),
		addContactsToSequence: op('automations.addContactsToSequence'),
		assignCategories: op('automations.assignCategories'),
		bulkUnpublish: op('automations.bulkUnpublish'),
		delete: op('automations.delete'),
		get: op('automations.get'),
		list: op('automations.list'),
		listIds: op('automations.listIds'),
		unpublish: op('automations.unpublish'),
	},
	businessProfile: {
		get: op('businessProfile.get'),
		update: op('businessProfile.update'),
	},
	campaigns: {
		addContactsToSequence: op('campaigns.addContactsToSequence'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		listGoals: op('campaigns.listGoals'),
		listSequences: op('campaigns.listSequences'),
		removeContactsFromSequence: op('campaigns.removeContactsFromSequence'),
	},
	companies: {
		applyTag: op('companies.applyTag'),
		create: op('companies.create'),
		createCustomField: op('companies.createCustomField'),
		createCustomFieldGroup: op('companies.createCustomFieldGroup'),
		createCustomFieldTab: op('companies.createCustomFieldTab'),
		delete: op('companies.delete'),
		deleteCustomField: op('companies.deleteCustomField'),
		deleteCustomFieldGroup: op('companies.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('companies.deleteCustomFieldTab'),
		get: op('companies.get'),
		getCustomFieldGroup: op('companies.getCustomFieldGroup'),
		getCustomFieldTab: op('companies.getCustomFieldTab'),
		getModel: op('companies.getModel'),
		list: op('companies.list'),
		listCustomFieldGroups: op('companies.listCustomFieldGroups'),
		listCustomFieldTabs: op('companies.listCustomFieldTabs'),
		listTags: op('companies.listTags'),
		removeTag: op('companies.removeTag'),
		update: op('companies.update'),
		updateCustomField: op('companies.updateCustomField'),
		updateCustomFieldGroup: op('companies.updateCustomFieldGroup'),
		updateCustomFieldTab: op('companies.updateCustomFieldTab'),
	},
	contacts: {
		addUtm: op('contacts.addUtm'),
		create: op('contacts.create'),
		createCustomField: op('contacts.createCustomField'),
		createCustomFieldGroup: op('contacts.createCustomFieldGroup'),
		createCustomFieldTab: op('contacts.createCustomFieldTab'),
		createLinkType: op('contacts.createLinkType'),
		createNote: op('contacts.createNote'),
		deactivatePaymentMethod: op('contacts.deactivatePaymentMethod'),
		delete: op('contacts.delete'),
		deleteCustomField: op('contacts.deleteCustomField'),
		deleteCustomFieldGroup: op('contacts.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('contacts.deleteCustomFieldTab'),
		deleteLinkType: op('contacts.deleteLinkType'),
		deleteNote: op('contacts.deleteNote'),
		deletePaymentMethod: op('contacts.deletePaymentMethod'),
		get: op('contacts.get'),
		getCustomFieldGroup: op('contacts.getCustomFieldGroup'),
		getCustomFieldTab: op('contacts.getCustomFieldTab'),
		getLeadScore: op('contacts.getLeadScore'),
		getModel: op('contacts.getModel'),
		getNote: op('contacts.getNote'),
		link: op('contacts.link'),
		list: op('contacts.list'),
		listCustomFieldGroups: op('contacts.listCustomFieldGroups'),
		listCustomFieldTabs: op('contacts.listCustomFieldTabs'),
		listLinkTypes: op('contacts.listLinkTypes'),
		listLinks: op('contacts.listLinks'),
		listNotes: op('contacts.listNotes'),
		listPaymentMethods: op('contacts.listPaymentMethods'),
		listTagAssociations: op('contacts.listTagAssociations'),
		listTags: op('contacts.listTags'),
		merge: op('contacts.merge'),
		unlink: op('contacts.unlink'),
		update: op('contacts.update'),
		updateCustomFieldGroup: op('contacts.updateCustomFieldGroup'),
		updateCustomFieldTab: op('contacts.updateCustomFieldTab'),
		updateLinkType: op('contacts.updateLinkType'),
		updateNote: op('contacts.updateNote'),
		upsert: op('contacts.upsert'),
	},
	dateExpressions: {
		query: op('dateExpressions.query'),
	},
	dealCustomFields: {
		create: op('dealCustomFields.create'),
		delete: op('dealCustomFields.delete'),
		list: op('dealCustomFields.list'),
		update: op('dealCustomFields.update'),
	},
	deals: {
		bulkCreate: op('deals.bulkCreate'),
		bulkCreateNotes: op('deals.bulkCreateNotes'),
		bulkDelete: op('deals.bulkDelete'),
		count: op('deals.count'),
		create: op('deals.create'),
		createNote: op('deals.createNote'),
		delete: op('deals.delete'),
		deleteNote: op('deals.deleteNote'),
		get: op('deals.get'),
		getNote: op('deals.getNote'),
		list: op('deals.list'),
		listByIds: op('deals.listByIds'),
		listForContact: op('deals.listForContact'),
		listNotes: op('deals.listNotes'),
		move: op('deals.move'),
		moveForContacts: op('deals.moveForContacts'),
		update: op('deals.update'),
		updateNote: op('deals.updateNote'),
		validateCustomFields: op('deals.validateCustomFields'),
	},
	discounts: {
		createCategory: op('discounts.createCategory'),
		createCategoryCriteria: op('discounts.createCategoryCriteria'),
		createFreeTrial: op('discounts.createFreeTrial'),
		createFreeTrialCriteria: op('discounts.createFreeTrialCriteria'),
		createOrderTotal: op('discounts.createOrderTotal'),
		createOrderTotalCriteria: op('discounts.createOrderTotalCriteria'),
		createProduct: op('discounts.createProduct'),
		createProductCriteria: op('discounts.createProductCriteria'),
		createShipping: op('discounts.createShipping'),
		createShippingCriteria: op('discounts.createShippingCriteria'),
		deleteCategory: op('discounts.deleteCategory'),
		deleteCategoryCriteria: op('discounts.deleteCategoryCriteria'),
		deleteFreeTrial: op('discounts.deleteFreeTrial'),
		deleteFreeTrialCriteria: op('discounts.deleteFreeTrialCriteria'),
		deleteOrderTotal: op('discounts.deleteOrderTotal'),
		deleteOrderTotalCriteria: op('discounts.deleteOrderTotalCriteria'),
		deleteProduct: op('discounts.deleteProduct'),
		deleteProductCriteria: op('discounts.deleteProductCriteria'),
		deleteShipping: op('discounts.deleteShipping'),
		deleteShippingCriteria: op('discounts.deleteShippingCriteria'),
		getCategory: op('discounts.getCategory'),
		getFreeTrial: op('discounts.getFreeTrial'),
		getOrderTotal: op('discounts.getOrderTotal'),
		getProduct: op('discounts.getProduct'),
		getShipping: op('discounts.getShipping'),
		listCategories: op('discounts.listCategories'),
		listFreeTrials: op('discounts.listFreeTrials'),
		listOrderTotals: op('discounts.listOrderTotals'),
		listProducts: op('discounts.listProducts'),
		listShipping: op('discounts.listShipping'),
		updateCategory: op('discounts.updateCategory'),
		updateFreeTrial: op('discounts.updateFreeTrial'),
		updateOrderTotal: op('discounts.updateOrderTotal'),
		updateProduct: op('discounts.updateProduct'),
		updateShipping: op('discounts.updateShipping'),
	},
	emailAddresses: {
		getStatus: op('emailAddresses.getStatus'),
		listStatuses: op('emailAddresses.listStatuses'),
		updateStatus: op('emailAddresses.updateStatus'),
	},
	emails: {
		batchCreate: op('emails.batchCreate'),
		batchDelete: op('emails.batchDelete'),
		create: op('emails.create'),
		delete: op('emails.delete'),
		get: op('emails.get'),
		getTemplate: op('emails.getTemplate'),
		list: op('emails.list'),
		listTemplates: op('emails.listTemplates'),
		send: op('emails.send'),
		sendTemplate: op('emails.sendTemplate'),
	},
	files: {
		create: op('files.create'),
		delete: op('files.delete'),
		get: op('files.get'),
		getData: op('files.getData'),
		list: op('files.list'),
		update: op('files.update'),
	},
	formFieldTemplates: {
		get: op('formFieldTemplates.get'),
		list: op('formFieldTemplates.list'),
	},
	forms: {
		create: op('forms.create'),
		delete: op('forms.delete'),
		get: op('forms.get'),
		getStyle: op('forms.getStyle'),
		list: op('forms.list'),
		submit: op('forms.submit'),
		update: op('forms.update'),
		updateStyle: op('forms.updateStyle'),
	},
	hooks: {
		create: op('hooks.create'),
		delete: op('hooks.delete'),
		get: op('hooks.get'),
		list: op('hooks.list'),
		listEventKeys: op('hooks.listEventKeys'),
		update: op('hooks.update'),
		verify: op('hooks.verify'),
		verifyDelayed: op('hooks.verifyDelayed'),
	},
	integrations: {
		achieveWordPressOptInGoal: op('integrations.achieveWordPressOptInGoal'),
		createWordPressOptIn: op('integrations.createWordPressOptIn'),
		deleteWordPressOptIn: op('integrations.deleteWordPressOptIn'),
		listWordPressOptIns: op('integrations.listWordPressOptIns'),
	},
	leadSourceCategories: {
		create: op('leadSourceCategories.create'),
		delete: op('leadSourceCategories.delete'),
		get: op('leadSourceCategories.get'),
		list: op('leadSourceCategories.list'),
		update: op('leadSourceCategories.update'),
	},
	leadSources: {
		create: op('leadSources.create'),
		createExpense: op('leadSources.createExpense'),
		createRecurringExpense: op('leadSources.createRecurringExpense'),
		delete: op('leadSources.delete'),
		deleteExpense: op('leadSources.deleteExpense'),
		deleteRecurringExpense: op('leadSources.deleteRecurringExpense'),
		get: op('leadSources.get'),
		getExpense: op('leadSources.getExpense'),
		getRecurringExpense: op('leadSources.getRecurringExpense'),
		list: op('leadSources.list'),
		listExpenses: op('leadSources.listExpenses'),
		listExpensesOfRecurringExpense: op(
			'leadSources.listExpensesOfRecurringExpense',
		),
		listRecurringExpenses: op('leadSources.listRecurringExpenses'),
		update: op('leadSources.update'),
		updateExpense: op('leadSources.updateExpense'),
		updateRecurringExpense: op('leadSources.updateRecurringExpense'),
	},
	locales: {
		getCountry: op('locales.getCountry'),
		getDefaultOptions: op('locales.getDefaultOptions'),
		getProvince: op('locales.getProvince'),
		listCountries: op('locales.listCountries'),
		listProvinces: op('locales.listProvinces'),
	},
	merchants: {
		list: op('merchants.list'),
	},
	notes: {
		createCustomField: op('notes.createCustomField'),
		createCustomFieldGroup: op('notes.createCustomFieldGroup'),
		createCustomFieldTab: op('notes.createCustomFieldTab'),
		deleteCustomField: op('notes.deleteCustomField'),
		deleteCustomFieldGroup: op('notes.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('notes.deleteCustomFieldTab'),
		getCustomFieldGroup: op('notes.getCustomFieldGroup'),
		getCustomFieldTab: op('notes.getCustomFieldTab'),
		getModel: op('notes.getModel'),
		list: op('notes.list'),
		listCustomFieldGroups: op('notes.listCustomFieldGroups'),
		listCustomFieldTabs: op('notes.listCustomFieldTabs'),
		listTemplates: op('notes.listTemplates'),
		updateCustomField: op('notes.updateCustomField'),
		updateCustomFieldGroup: op('notes.updateCustomFieldGroup'),
		updateCustomFieldTab: op('notes.updateCustomFieldTab'),
	},
	oauth: {
		getUserInfo: op('oauth.getUserInfo'),
	},
	opportunities: {
		create: op('opportunities.create'),
		createCustomField: op('opportunities.createCustomField'),
		createCustomFieldGroup: op('opportunities.createCustomFieldGroup'),
		createCustomFieldTab: op('opportunities.createCustomFieldTab'),
		createStage: op('opportunities.createStage'),
		delete: op('opportunities.delete'),
		deleteCustomField: op('opportunities.deleteCustomField'),
		deleteCustomFieldGroup: op('opportunities.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('opportunities.deleteCustomFieldTab'),
		deleteStage: op('opportunities.deleteStage'),
		get: op('opportunities.get'),
		getCustomFieldGroup: op('opportunities.getCustomFieldGroup'),
		getCustomFieldTab: op('opportunities.getCustomFieldTab'),
		getModel: op('opportunities.getModel'),
		getStage: op('opportunities.getStage'),
		getStageMove: op('opportunities.getStageMove'),
		list: op('opportunities.list'),
		listCustomFieldGroups: op('opportunities.listCustomFieldGroups'),
		listCustomFieldTabs: op('opportunities.listCustomFieldTabs'),
		listStageMoves: op('opportunities.listStageMoves'),
		listStages: op('opportunities.listStages'),
		update: op('opportunities.update'),
		updateCustomField: op('opportunities.updateCustomField'),
		updateCustomFieldGroup: op('opportunities.updateCustomFieldGroup'),
		updateCustomFieldTab: op('opportunities.updateCustomFieldTab'),
		updateStage: op('opportunities.updateStage'),
	},
	orders: {
		applyItemCommission: op('orders.applyItemCommission'),
		applyTax: op('orders.applyTax'),
		attachFile: op('orders.attachFile'),
		create: op('orders.create'),
		createCustomField: op('orders.createCustomField'),
		createCustomFieldGroup: op('orders.createCustomFieldGroup'),
		createCustomFieldTab: op('orders.createCustomFieldTab'),
		createItem: op('orders.createItem'),
		createPayment: op('orders.createPayment'),
		delete: op('orders.delete'),
		deleteCustomField: op('orders.deleteCustomField'),
		deleteCustomFieldGroup: op('orders.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('orders.deleteCustomFieldTab'),
		deleteItem: op('orders.deleteItem'),
		detachFile: op('orders.detachFile'),
		get: op('orders.get'),
		getCustomFieldGroup: op('orders.getCustomFieldGroup'),
		getCustomFieldTab: op('orders.getCustomFieldTab'),
		getItem: op('orders.getItem'),
		getModel: op('orders.getModel'),
		list: op('orders.list'),
		listCustomFieldGroups: op('orders.listCustomFieldGroups'),
		listCustomFieldTabs: op('orders.listCustomFieldTabs'),
		listPayments: op('orders.listPayments'),
		replacePaymentPlan: op('orders.replacePaymentPlan'),
		update: op('orders.update'),
		updateCustomField: op('orders.updateCustomField'),
		updateCustomFieldGroup: op('orders.updateCustomFieldGroup'),
		updateCustomFieldTab: op('orders.updateCustomFieldTab'),
		updateItem: op('orders.updateItem'),
		updatePayment: op('orders.updatePayment'),
	},
	paymentMethodConfigs: {
		create: op('paymentMethodConfigs.create'),
	},
	paymentMethods: {
		list: op('paymentMethods.list'),
	},
	pipelineStages: {
		countDeals: op('pipelineStages.countDeals'),
		create: op('pipelineStages.create'),
		delete: op('pipelineStages.delete'),
		get: op('pipelineStages.get'),
		list: op('pipelineStages.list'),
		listDeals: op('pipelineStages.listDeals'),
		update: op('pipelineStages.update'),
	},
	pipelines: {
		bulkUpdateDeals: op('pipelines.bulkUpdateDeals'),
		countDeals: op('pipelines.countDeals'),
		create: op('pipelines.create'),
		delete: op('pipelines.delete'),
		get: op('pipelines.get'),
		getDisplayForm: op('pipelines.getDisplayForm'),
		getOutcomeLabels: op('pipelines.getOutcomeLabels'),
		list: op('pipelines.list'),
		listDeals: op('pipelines.listDeals'),
		listStages: op('pipelines.listStages'),
		listSummaries: op('pipelines.listSummaries'),
		setOutcomeLabels: op('pipelines.setOutcomeLabels'),
		update: op('pipelines.update'),
		updateDisplayForm: op('pipelines.updateDisplayForm'),
	},
	productCategories: {
		assignProducts: op('productCategories.assignProducts'),
		create: op('productCategories.create'),
		createImage: op('productCategories.createImage'),
		delete: op('productCategories.delete'),
		deleteImage: op('productCategories.deleteImage'),
		get: op('productCategories.get'),
		list: op('productCategories.list'),
		listAssignedProducts: op('productCategories.listAssignedProducts'),
		update: op('productCategories.update'),
	},
	productInterestBundles: {
		create: op('productInterestBundles.create'),
		createInterest: op('productInterestBundles.createInterest'),
		delete: op('productInterestBundles.delete'),
		deleteInterest: op('productInterestBundles.deleteInterest'),
		get: op('productInterestBundles.get'),
		list: op('productInterestBundles.list'),
		update: op('productInterestBundles.update'),
		updateInterest: op('productInterestBundles.updateInterest'),
	},
	products: {
		adjustInventory: op('products.adjustInventory'),
		create: op('products.create'),
		createImage: op('products.createImage'),
		createOption: op('products.createOption'),
		createOptionListItem: op('products.createOptionListItem'),
		createSubscriptionPlan: op('products.createSubscriptionPlan'),
		delete: op('products.delete'),
		deleteImage: op('products.deleteImage'),
		deleteOption: op('products.deleteOption'),
		deleteOptionListItem: op('products.deleteOptionListItem'),
		deleteSubscriptionPlan: op('products.deleteSubscriptionPlan'),
		get: op('products.get'),
		getLegacyImageData: op('products.getLegacyImageData'),
		getOption: op('products.getOption'),
		getSubscriptionPlan: op('products.getSubscriptionPlan'),
		list: op('products.list'),
		listOptions: op('products.listOptions'),
		listSubscriptionPlans: op('products.listSubscriptionPlans'),
		update: op('products.update'),
		updateOption: op('products.updateOption'),
		updateOptionListItem: op('products.updateOptionListItem'),
		updateSubscriptionPlan: op('products.updateSubscriptionPlan'),
	},
	referrals: {
		create: op('referrals.create'),
		list: op('referrals.list'),
	},
	reports: {
		get: op('reports.get'),
		getModel: op('reports.getModel'),
		list: op('reports.list'),
		run: op('reports.run'),
	},
	sales: {
		listPayments: op('sales.listPayments'),
		listTransactions: op('sales.listTransactions'),
		setDefaultMerchant: op('sales.setDefaultMerchant'),
	},
	settings: {
		getApplicationConfiguration: op('settings.getApplicationConfiguration'),
		getContactOptionTypes: op('settings.getContactOptionTypes'),
		isApplicationEnabled: op('settings.isApplicationEnabled'),
	},
	shipping: {
		listMethods: op('shipping.listMethods'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		create: op('subscriptions.create'),
		createCustomField: op('subscriptions.createCustomField'),
		createCustomFieldGroup: op('subscriptions.createCustomFieldGroup'),
		createCustomFieldTab: op('subscriptions.createCustomFieldTab'),
		deleteCustomField: op('subscriptions.deleteCustomField'),
		deleteCustomFieldGroup: op('subscriptions.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('subscriptions.deleteCustomFieldTab'),
		get: op('subscriptions.get'),
		getCustomFieldGroup: op('subscriptions.getCustomFieldGroup'),
		getCustomFieldTab: op('subscriptions.getCustomFieldTab'),
		getModel: op('subscriptions.getModel'),
		invoice: op('subscriptions.invoice'),
		list: op('subscriptions.list'),
		listCustomFieldGroups: op('subscriptions.listCustomFieldGroups'),
		listCustomFieldTabs: op('subscriptions.listCustomFieldTabs'),
		update: op('subscriptions.update'),
		updateCustomField: op('subscriptions.updateCustomField'),
		updateCustomFieldGroup: op('subscriptions.updateCustomFieldGroup'),
		updateCustomFieldTab: op('subscriptions.updateCustomFieldTab'),
	},
	tags: {
		applyToContacts: op('tags.applyToContacts'),
		countContacts: op('tags.countContacts'),
		create: op('tags.create'),
		createCategory: op('tags.createCategory'),
		delete: op('tags.delete'),
		deleteCategory: op('tags.deleteCategory'),
		get: op('tags.get'),
		getCategory: op('tags.getCategory'),
		list: op('tags.list'),
		listCategories: op('tags.listCategories'),
		listCompanies: op('tags.listCompanies'),
		listContactAssociations: op('tags.listContactAssociations'),
		listContacts: op('tags.listContacts'),
		removeFromContacts: op('tags.removeFromContacts'),
		update: op('tags.update'),
		updateCategory: op('tags.updateCategory'),
	},
	taskAppointments: {
		list: op('taskAppointments.list'),
	},
	tasks: {
		create: op('tasks.create'),
		createCustomField: op('tasks.createCustomField'),
		createCustomFieldGroup: op('tasks.createCustomFieldGroup'),
		createCustomFieldTab: op('tasks.createCustomFieldTab'),
		delete: op('tasks.delete'),
		deleteCustomField: op('tasks.deleteCustomField'),
		deleteCustomFieldGroup: op('tasks.deleteCustomFieldGroup'),
		deleteCustomFieldTab: op('tasks.deleteCustomFieldTab'),
		get: op('tasks.get'),
		getCustomFieldGroup: op('tasks.getCustomFieldGroup'),
		getCustomFieldTab: op('tasks.getCustomFieldTab'),
		getModel: op('tasks.getModel'),
		list: op('tasks.list'),
		listCustomFieldGroups: op('tasks.listCustomFieldGroups'),
		listCustomFieldTabs: op('tasks.listCustomFieldTabs'),
		update: op('tasks.update'),
		updateCustomField: op('tasks.updateCustomField'),
		updateCustomFieldGroup: op('tasks.updateCustomFieldGroup'),
		updateCustomFieldTab: op('tasks.updateCustomFieldTab'),
	},
	userGroups: {
		get: op('userGroups.get'),
		list: op('userGroups.list'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		getSignature: op('users.getSignature'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webforms: {
		getHtml: op('webforms.getHtml'),
		list: op('webforms.list'),
	},
} as const;

export const keapEndpointSchemas = {
	'affiliates.assignProductCommissionProgram': keapSchemaEntry(
		'affiliates.assignProductCommissionProgram',
	),
	'affiliates.assignSubscriptionCommissionProgram': keapSchemaEntry(
		'affiliates.assignSubscriptionCommissionProgram',
	),
	'affiliates.assignToProgram': keapSchemaEntry('affiliates.assignToProgram'),
	'affiliates.create': keapSchemaEntry('affiliates.create'),
	'affiliates.createCommissionProgram': keapSchemaEntry(
		'affiliates.createCommissionProgram',
	),
	'affiliates.createCommissionProgramResource': keapSchemaEntry(
		'affiliates.createCommissionProgramResource',
	),
	'affiliates.createCustomField': keapSchemaEntry(
		'affiliates.createCustomField',
	),
	'affiliates.createCustomFieldGroup': keapSchemaEntry(
		'affiliates.createCustomFieldGroup',
	),
	'affiliates.createCustomFieldTab': keapSchemaEntry(
		'affiliates.createCustomFieldTab',
	),
	'affiliates.createDefaultCommissionProgram': keapSchemaEntry(
		'affiliates.createDefaultCommissionProgram',
	),
	'affiliates.createRedirectLink': keapSchemaEntry(
		'affiliates.createRedirectLink',
	),
	'affiliates.delete': keapSchemaEntry('affiliates.delete'),
	'affiliates.deleteCommissionProgram': keapSchemaEntry(
		'affiliates.deleteCommissionProgram',
	),
	'affiliates.deleteCommissionProgramResource': keapSchemaEntry(
		'affiliates.deleteCommissionProgramResource',
	),
	'affiliates.deleteCustomField': keapSchemaEntry(
		'affiliates.deleteCustomField',
	),
	'affiliates.deleteCustomFieldGroup': keapSchemaEntry(
		'affiliates.deleteCustomFieldGroup',
	),
	'affiliates.deleteCustomFieldTab': keapSchemaEntry(
		'affiliates.deleteCustomFieldTab',
	),
	'affiliates.deleteRedirectLink': keapSchemaEntry(
		'affiliates.deleteRedirectLink',
	),
	'affiliates.get': keapSchemaEntry('affiliates.get'),
	'affiliates.getCommissionProgram': keapSchemaEntry(
		'affiliates.getCommissionProgram',
	),
	'affiliates.getCommissionTotal': keapSchemaEntry(
		'affiliates.getCommissionTotal',
	),
	'affiliates.getCustomFieldGroup': keapSchemaEntry(
		'affiliates.getCustomFieldGroup',
	),
	'affiliates.getCustomFieldTab': keapSchemaEntry(
		'affiliates.getCustomFieldTab',
	),
	'affiliates.getModel': keapSchemaEntry('affiliates.getModel'),
	'affiliates.getRedirectLink': keapSchemaEntry('affiliates.getRedirectLink'),
	'affiliates.list': keapSchemaEntry('affiliates.list'),
	'affiliates.listClawbacks': keapSchemaEntry('affiliates.listClawbacks'),
	'affiliates.listCommissionProgramResources': keapSchemaEntry(
		'affiliates.listCommissionProgramResources',
	),
	'affiliates.listCommissionPrograms': keapSchemaEntry(
		'affiliates.listCommissionPrograms',
	),
	'affiliates.listCommissions': keapSchemaEntry('affiliates.listCommissions'),
	'affiliates.listCustomFieldGroups': keapSchemaEntry(
		'affiliates.listCustomFieldGroups',
	),
	'affiliates.listCustomFieldTabs': keapSchemaEntry(
		'affiliates.listCustomFieldTabs',
	),
	'affiliates.listPayments': keapSchemaEntry('affiliates.listPayments'),
	'affiliates.listRedirectLinks': keapSchemaEntry(
		'affiliates.listRedirectLinks',
	),
	'affiliates.listReferrals': keapSchemaEntry('affiliates.listReferrals'),
	'affiliates.listSummaries': keapSchemaEntry('affiliates.listSummaries'),
	'affiliates.removeFromProgram': keapSchemaEntry(
		'affiliates.removeFromProgram',
	),
	'affiliates.removeProductCommission': keapSchemaEntry(
		'affiliates.removeProductCommission',
	),
	'affiliates.removeSubscriptionCommission': keapSchemaEntry(
		'affiliates.removeSubscriptionCommission',
	),
	'affiliates.update': keapSchemaEntry('affiliates.update'),
	'affiliates.updateCommissionProgram': keapSchemaEntry(
		'affiliates.updateCommissionProgram',
	),
	'affiliates.updateCommissionProgramResource': keapSchemaEntry(
		'affiliates.updateCommissionProgramResource',
	),
	'affiliates.updateCustomField': keapSchemaEntry(
		'affiliates.updateCustomField',
	),
	'affiliates.updateCustomFieldGroup': keapSchemaEntry(
		'affiliates.updateCustomFieldGroup',
	),
	'affiliates.updateCustomFieldTab': keapSchemaEntry(
		'affiliates.updateCustomFieldTab',
	),
	'affiliates.updateDefaultCommissionProgram': keapSchemaEntry(
		'affiliates.updateDefaultCommissionProgram',
	),
	'affiliates.updateProductCommissionProgram': keapSchemaEntry(
		'affiliates.updateProductCommissionProgram',
	),
	'affiliates.updateRedirectLink': keapSchemaEntry(
		'affiliates.updateRedirectLink',
	),
	'affiliates.updateSubscriptionCommissionProgram': keapSchemaEntry(
		'affiliates.updateSubscriptionCommissionProgram',
	),
	'appointments.create': keapSchemaEntry('appointments.create'),
	'appointments.createCustomField': keapSchemaEntry(
		'appointments.createCustomField',
	),
	'appointments.delete': keapSchemaEntry('appointments.delete'),
	'appointments.get': keapSchemaEntry('appointments.get'),
	'appointments.getModel': keapSchemaEntry('appointments.getModel'),
	'appointments.list': keapSchemaEntry('appointments.list'),
	'appointments.replace': keapSchemaEntry('appointments.replace'),
	'appointments.update': keapSchemaEntry('appointments.update'),
	'automationCategories.create': keapSchemaEntry('automationCategories.create'),
	'automationCategories.delete': keapSchemaEntry('automationCategories.delete'),
	'automationCategories.list': keapSchemaEntry('automationCategories.list'),
	'automationCategories.update': keapSchemaEntry('automationCategories.update'),
	'automations.achieveGoal': keapSchemaEntry('automations.achieveGoal'),
	'automations.addContactsToSequence': keapSchemaEntry(
		'automations.addContactsToSequence',
	),
	'automations.assignCategories': keapSchemaEntry(
		'automations.assignCategories',
	),
	'automations.bulkUnpublish': keapSchemaEntry('automations.bulkUnpublish'),
	'automations.delete': keapSchemaEntry('automations.delete'),
	'automations.get': keapSchemaEntry('automations.get'),
	'automations.list': keapSchemaEntry('automations.list'),
	'automations.listIds': keapSchemaEntry('automations.listIds'),
	'automations.unpublish': keapSchemaEntry('automations.unpublish'),
	'businessProfile.get': keapSchemaEntry('businessProfile.get'),
	'businessProfile.update': keapSchemaEntry('businessProfile.update'),
	'campaigns.addContactsToSequence': keapSchemaEntry(
		'campaigns.addContactsToSequence',
	),
	'campaigns.get': keapSchemaEntry('campaigns.get'),
	'campaigns.list': keapSchemaEntry('campaigns.list'),
	'campaigns.listGoals': keapSchemaEntry('campaigns.listGoals'),
	'campaigns.listSequences': keapSchemaEntry('campaigns.listSequences'),
	'campaigns.removeContactsFromSequence': keapSchemaEntry(
		'campaigns.removeContactsFromSequence',
	),
	'companies.applyTag': keapSchemaEntry('companies.applyTag'),
	'companies.create': keapSchemaEntry('companies.create'),
	'companies.createCustomField': keapSchemaEntry('companies.createCustomField'),
	'companies.createCustomFieldGroup': keapSchemaEntry(
		'companies.createCustomFieldGroup',
	),
	'companies.createCustomFieldTab': keapSchemaEntry(
		'companies.createCustomFieldTab',
	),
	'companies.delete': keapSchemaEntry('companies.delete'),
	'companies.deleteCustomField': keapSchemaEntry('companies.deleteCustomField'),
	'companies.deleteCustomFieldGroup': keapSchemaEntry(
		'companies.deleteCustomFieldGroup',
	),
	'companies.deleteCustomFieldTab': keapSchemaEntry(
		'companies.deleteCustomFieldTab',
	),
	'companies.get': keapSchemaEntry('companies.get'),
	'companies.getCustomFieldGroup': keapSchemaEntry(
		'companies.getCustomFieldGroup',
	),
	'companies.getCustomFieldTab': keapSchemaEntry('companies.getCustomFieldTab'),
	'companies.getModel': keapSchemaEntry('companies.getModel'),
	'companies.list': keapSchemaEntry('companies.list'),
	'companies.listCustomFieldGroups': keapSchemaEntry(
		'companies.listCustomFieldGroups',
	),
	'companies.listCustomFieldTabs': keapSchemaEntry(
		'companies.listCustomFieldTabs',
	),
	'companies.listTags': keapSchemaEntry('companies.listTags'),
	'companies.removeTag': keapSchemaEntry('companies.removeTag'),
	'companies.update': keapSchemaEntry('companies.update'),
	'companies.updateCustomField': keapSchemaEntry('companies.updateCustomField'),
	'companies.updateCustomFieldGroup': keapSchemaEntry(
		'companies.updateCustomFieldGroup',
	),
	'companies.updateCustomFieldTab': keapSchemaEntry(
		'companies.updateCustomFieldTab',
	),
	'contacts.addUtm': keapSchemaEntry('contacts.addUtm'),
	'contacts.create': keapSchemaEntry('contacts.create'),
	'contacts.createCustomField': keapSchemaEntry('contacts.createCustomField'),
	'contacts.createCustomFieldGroup': keapSchemaEntry(
		'contacts.createCustomFieldGroup',
	),
	'contacts.createCustomFieldTab': keapSchemaEntry(
		'contacts.createCustomFieldTab',
	),
	'contacts.createLinkType': keapSchemaEntry('contacts.createLinkType'),
	'contacts.createNote': keapSchemaEntry('contacts.createNote'),
	'contacts.deactivatePaymentMethod': keapSchemaEntry(
		'contacts.deactivatePaymentMethod',
	),
	'contacts.delete': keapSchemaEntry('contacts.delete'),
	'contacts.deleteCustomField': keapSchemaEntry('contacts.deleteCustomField'),
	'contacts.deleteCustomFieldGroup': keapSchemaEntry(
		'contacts.deleteCustomFieldGroup',
	),
	'contacts.deleteCustomFieldTab': keapSchemaEntry(
		'contacts.deleteCustomFieldTab',
	),
	'contacts.deleteLinkType': keapSchemaEntry('contacts.deleteLinkType'),
	'contacts.deleteNote': keapSchemaEntry('contacts.deleteNote'),
	'contacts.deletePaymentMethod': keapSchemaEntry(
		'contacts.deletePaymentMethod',
	),
	'contacts.get': keapSchemaEntry('contacts.get'),
	'contacts.getCustomFieldGroup': keapSchemaEntry(
		'contacts.getCustomFieldGroup',
	),
	'contacts.getCustomFieldTab': keapSchemaEntry('contacts.getCustomFieldTab'),
	'contacts.getLeadScore': keapSchemaEntry('contacts.getLeadScore'),
	'contacts.getModel': keapSchemaEntry('contacts.getModel'),
	'contacts.getNote': keapSchemaEntry('contacts.getNote'),
	'contacts.link': keapSchemaEntry('contacts.link'),
	'contacts.list': keapSchemaEntry('contacts.list'),
	'contacts.listCustomFieldGroups': keapSchemaEntry(
		'contacts.listCustomFieldGroups',
	),
	'contacts.listCustomFieldTabs': keapSchemaEntry(
		'contacts.listCustomFieldTabs',
	),
	'contacts.listLinkTypes': keapSchemaEntry('contacts.listLinkTypes'),
	'contacts.listLinks': keapSchemaEntry('contacts.listLinks'),
	'contacts.listNotes': keapSchemaEntry('contacts.listNotes'),
	'contacts.listPaymentMethods': keapSchemaEntry('contacts.listPaymentMethods'),
	'contacts.listTagAssociations': keapSchemaEntry(
		'contacts.listTagAssociations',
	),
	'contacts.listTags': keapSchemaEntry('contacts.listTags'),
	'contacts.merge': keapSchemaEntry('contacts.merge'),
	'contacts.unlink': keapSchemaEntry('contacts.unlink'),
	'contacts.update': keapSchemaEntry('contacts.update'),
	'contacts.updateCustomFieldGroup': keapSchemaEntry(
		'contacts.updateCustomFieldGroup',
	),
	'contacts.updateCustomFieldTab': keapSchemaEntry(
		'contacts.updateCustomFieldTab',
	),
	'contacts.updateLinkType': keapSchemaEntry('contacts.updateLinkType'),
	'contacts.updateNote': keapSchemaEntry('contacts.updateNote'),
	'contacts.upsert': keapSchemaEntry('contacts.upsert'),
	'dateExpressions.query': keapSchemaEntry('dateExpressions.query'),
	'dealCustomFields.create': keapSchemaEntry('dealCustomFields.create'),
	'dealCustomFields.delete': keapSchemaEntry('dealCustomFields.delete'),
	'dealCustomFields.list': keapSchemaEntry('dealCustomFields.list'),
	'dealCustomFields.update': keapSchemaEntry('dealCustomFields.update'),
	'deals.bulkCreate': keapSchemaEntry('deals.bulkCreate'),
	'deals.bulkCreateNotes': keapSchemaEntry('deals.bulkCreateNotes'),
	'deals.bulkDelete': keapSchemaEntry('deals.bulkDelete'),
	'deals.count': keapSchemaEntry('deals.count'),
	'deals.create': keapSchemaEntry('deals.create'),
	'deals.createNote': keapSchemaEntry('deals.createNote'),
	'deals.delete': keapSchemaEntry('deals.delete'),
	'deals.deleteNote': keapSchemaEntry('deals.deleteNote'),
	'deals.get': keapSchemaEntry('deals.get'),
	'deals.getNote': keapSchemaEntry('deals.getNote'),
	'deals.list': keapSchemaEntry('deals.list'),
	'deals.listByIds': keapSchemaEntry('deals.listByIds'),
	'deals.listForContact': keapSchemaEntry('deals.listForContact'),
	'deals.listNotes': keapSchemaEntry('deals.listNotes'),
	'deals.move': keapSchemaEntry('deals.move'),
	'deals.moveForContacts': keapSchemaEntry('deals.moveForContacts'),
	'deals.update': keapSchemaEntry('deals.update'),
	'deals.updateNote': keapSchemaEntry('deals.updateNote'),
	'deals.validateCustomFields': keapSchemaEntry('deals.validateCustomFields'),
	'discounts.createCategory': keapSchemaEntry('discounts.createCategory'),
	'discounts.createCategoryCriteria': keapSchemaEntry(
		'discounts.createCategoryCriteria',
	),
	'discounts.createFreeTrial': keapSchemaEntry('discounts.createFreeTrial'),
	'discounts.createFreeTrialCriteria': keapSchemaEntry(
		'discounts.createFreeTrialCriteria',
	),
	'discounts.createOrderTotal': keapSchemaEntry('discounts.createOrderTotal'),
	'discounts.createOrderTotalCriteria': keapSchemaEntry(
		'discounts.createOrderTotalCriteria',
	),
	'discounts.createProduct': keapSchemaEntry('discounts.createProduct'),
	'discounts.createProductCriteria': keapSchemaEntry(
		'discounts.createProductCriteria',
	),
	'discounts.createShipping': keapSchemaEntry('discounts.createShipping'),
	'discounts.createShippingCriteria': keapSchemaEntry(
		'discounts.createShippingCriteria',
	),
	'discounts.deleteCategory': keapSchemaEntry('discounts.deleteCategory'),
	'discounts.deleteCategoryCriteria': keapSchemaEntry(
		'discounts.deleteCategoryCriteria',
	),
	'discounts.deleteFreeTrial': keapSchemaEntry('discounts.deleteFreeTrial'),
	'discounts.deleteFreeTrialCriteria': keapSchemaEntry(
		'discounts.deleteFreeTrialCriteria',
	),
	'discounts.deleteOrderTotal': keapSchemaEntry('discounts.deleteOrderTotal'),
	'discounts.deleteOrderTotalCriteria': keapSchemaEntry(
		'discounts.deleteOrderTotalCriteria',
	),
	'discounts.deleteProduct': keapSchemaEntry('discounts.deleteProduct'),
	'discounts.deleteProductCriteria': keapSchemaEntry(
		'discounts.deleteProductCriteria',
	),
	'discounts.deleteShipping': keapSchemaEntry('discounts.deleteShipping'),
	'discounts.deleteShippingCriteria': keapSchemaEntry(
		'discounts.deleteShippingCriteria',
	),
	'discounts.getCategory': keapSchemaEntry('discounts.getCategory'),
	'discounts.getFreeTrial': keapSchemaEntry('discounts.getFreeTrial'),
	'discounts.getOrderTotal': keapSchemaEntry('discounts.getOrderTotal'),
	'discounts.getProduct': keapSchemaEntry('discounts.getProduct'),
	'discounts.getShipping': keapSchemaEntry('discounts.getShipping'),
	'discounts.listCategories': keapSchemaEntry('discounts.listCategories'),
	'discounts.listFreeTrials': keapSchemaEntry('discounts.listFreeTrials'),
	'discounts.listOrderTotals': keapSchemaEntry('discounts.listOrderTotals'),
	'discounts.listProducts': keapSchemaEntry('discounts.listProducts'),
	'discounts.listShipping': keapSchemaEntry('discounts.listShipping'),
	'discounts.updateCategory': keapSchemaEntry('discounts.updateCategory'),
	'discounts.updateFreeTrial': keapSchemaEntry('discounts.updateFreeTrial'),
	'discounts.updateOrderTotal': keapSchemaEntry('discounts.updateOrderTotal'),
	'discounts.updateProduct': keapSchemaEntry('discounts.updateProduct'),
	'discounts.updateShipping': keapSchemaEntry('discounts.updateShipping'),
	'emailAddresses.getStatus': keapSchemaEntry('emailAddresses.getStatus'),
	'emailAddresses.listStatuses': keapSchemaEntry('emailAddresses.listStatuses'),
	'emailAddresses.updateStatus': keapSchemaEntry('emailAddresses.updateStatus'),
	'emails.batchCreate': keapSchemaEntry('emails.batchCreate'),
	'emails.batchDelete': keapSchemaEntry('emails.batchDelete'),
	'emails.create': keapSchemaEntry('emails.create'),
	'emails.delete': keapSchemaEntry('emails.delete'),
	'emails.get': keapSchemaEntry('emails.get'),
	'emails.getTemplate': keapSchemaEntry('emails.getTemplate'),
	'emails.list': keapSchemaEntry('emails.list'),
	'emails.listTemplates': keapSchemaEntry('emails.listTemplates'),
	'emails.send': keapSchemaEntry('emails.send'),
	'emails.sendTemplate': keapSchemaEntry('emails.sendTemplate'),
	'files.create': keapSchemaEntry('files.create'),
	'files.delete': keapSchemaEntry('files.delete'),
	'files.get': keapSchemaEntry('files.get'),
	'files.getData': keapSchemaEntry('files.getData'),
	'files.list': keapSchemaEntry('files.list'),
	'files.update': keapSchemaEntry('files.update'),
	'formFieldTemplates.get': keapSchemaEntry('formFieldTemplates.get'),
	'formFieldTemplates.list': keapSchemaEntry('formFieldTemplates.list'),
	'forms.create': keapSchemaEntry('forms.create'),
	'forms.delete': keapSchemaEntry('forms.delete'),
	'forms.get': keapSchemaEntry('forms.get'),
	'forms.getStyle': keapSchemaEntry('forms.getStyle'),
	'forms.list': keapSchemaEntry('forms.list'),
	'forms.submit': keapSchemaEntry('forms.submit'),
	'forms.update': keapSchemaEntry('forms.update'),
	'forms.updateStyle': keapSchemaEntry('forms.updateStyle'),
	'hooks.create': keapSchemaEntry('hooks.create'),
	'hooks.delete': keapSchemaEntry('hooks.delete'),
	'hooks.get': keapSchemaEntry('hooks.get'),
	'hooks.list': keapSchemaEntry('hooks.list'),
	'hooks.listEventKeys': keapSchemaEntry('hooks.listEventKeys'),
	'hooks.update': keapSchemaEntry('hooks.update'),
	'hooks.verify': keapSchemaEntry('hooks.verify'),
	'hooks.verifyDelayed': keapSchemaEntry('hooks.verifyDelayed'),
	'integrations.achieveWordPressOptInGoal': keapSchemaEntry(
		'integrations.achieveWordPressOptInGoal',
	),
	'integrations.createWordPressOptIn': keapSchemaEntry(
		'integrations.createWordPressOptIn',
	),
	'integrations.deleteWordPressOptIn': keapSchemaEntry(
		'integrations.deleteWordPressOptIn',
	),
	'integrations.listWordPressOptIns': keapSchemaEntry(
		'integrations.listWordPressOptIns',
	),
	'leadSourceCategories.create': keapSchemaEntry('leadSourceCategories.create'),
	'leadSourceCategories.delete': keapSchemaEntry('leadSourceCategories.delete'),
	'leadSourceCategories.get': keapSchemaEntry('leadSourceCategories.get'),
	'leadSourceCategories.list': keapSchemaEntry('leadSourceCategories.list'),
	'leadSourceCategories.update': keapSchemaEntry('leadSourceCategories.update'),
	'leadSources.create': keapSchemaEntry('leadSources.create'),
	'leadSources.createExpense': keapSchemaEntry('leadSources.createExpense'),
	'leadSources.createRecurringExpense': keapSchemaEntry(
		'leadSources.createRecurringExpense',
	),
	'leadSources.delete': keapSchemaEntry('leadSources.delete'),
	'leadSources.deleteExpense': keapSchemaEntry('leadSources.deleteExpense'),
	'leadSources.deleteRecurringExpense': keapSchemaEntry(
		'leadSources.deleteRecurringExpense',
	),
	'leadSources.get': keapSchemaEntry('leadSources.get'),
	'leadSources.getExpense': keapSchemaEntry('leadSources.getExpense'),
	'leadSources.getRecurringExpense': keapSchemaEntry(
		'leadSources.getRecurringExpense',
	),
	'leadSources.list': keapSchemaEntry('leadSources.list'),
	'leadSources.listExpenses': keapSchemaEntry('leadSources.listExpenses'),
	'leadSources.listExpensesOfRecurringExpense': keapSchemaEntry(
		'leadSources.listExpensesOfRecurringExpense',
	),
	'leadSources.listRecurringExpenses': keapSchemaEntry(
		'leadSources.listRecurringExpenses',
	),
	'leadSources.update': keapSchemaEntry('leadSources.update'),
	'leadSources.updateExpense': keapSchemaEntry('leadSources.updateExpense'),
	'leadSources.updateRecurringExpense': keapSchemaEntry(
		'leadSources.updateRecurringExpense',
	),
	'locales.getCountry': keapSchemaEntry('locales.getCountry'),
	'locales.getDefaultOptions': keapSchemaEntry('locales.getDefaultOptions'),
	'locales.getProvince': keapSchemaEntry('locales.getProvince'),
	'locales.listCountries': keapSchemaEntry('locales.listCountries'),
	'locales.listProvinces': keapSchemaEntry('locales.listProvinces'),
	'merchants.list': keapSchemaEntry('merchants.list'),
	'notes.createCustomField': keapSchemaEntry('notes.createCustomField'),
	'notes.createCustomFieldGroup': keapSchemaEntry(
		'notes.createCustomFieldGroup',
	),
	'notes.createCustomFieldTab': keapSchemaEntry('notes.createCustomFieldTab'),
	'notes.deleteCustomField': keapSchemaEntry('notes.deleteCustomField'),
	'notes.deleteCustomFieldGroup': keapSchemaEntry(
		'notes.deleteCustomFieldGroup',
	),
	'notes.deleteCustomFieldTab': keapSchemaEntry('notes.deleteCustomFieldTab'),
	'notes.getCustomFieldGroup': keapSchemaEntry('notes.getCustomFieldGroup'),
	'notes.getCustomFieldTab': keapSchemaEntry('notes.getCustomFieldTab'),
	'notes.getModel': keapSchemaEntry('notes.getModel'),
	'notes.list': keapSchemaEntry('notes.list'),
	'notes.listCustomFieldGroups': keapSchemaEntry('notes.listCustomFieldGroups'),
	'notes.listCustomFieldTabs': keapSchemaEntry('notes.listCustomFieldTabs'),
	'notes.listTemplates': keapSchemaEntry('notes.listTemplates'),
	'notes.updateCustomField': keapSchemaEntry('notes.updateCustomField'),
	'notes.updateCustomFieldGroup': keapSchemaEntry(
		'notes.updateCustomFieldGroup',
	),
	'notes.updateCustomFieldTab': keapSchemaEntry('notes.updateCustomFieldTab'),
	'oauth.getUserInfo': keapSchemaEntry('oauth.getUserInfo'),
	'opportunities.create': keapSchemaEntry('opportunities.create'),
	'opportunities.createCustomField': keapSchemaEntry(
		'opportunities.createCustomField',
	),
	'opportunities.createCustomFieldGroup': keapSchemaEntry(
		'opportunities.createCustomFieldGroup',
	),
	'opportunities.createCustomFieldTab': keapSchemaEntry(
		'opportunities.createCustomFieldTab',
	),
	'opportunities.createStage': keapSchemaEntry('opportunities.createStage'),
	'opportunities.delete': keapSchemaEntry('opportunities.delete'),
	'opportunities.deleteCustomField': keapSchemaEntry(
		'opportunities.deleteCustomField',
	),
	'opportunities.deleteCustomFieldGroup': keapSchemaEntry(
		'opportunities.deleteCustomFieldGroup',
	),
	'opportunities.deleteCustomFieldTab': keapSchemaEntry(
		'opportunities.deleteCustomFieldTab',
	),
	'opportunities.deleteStage': keapSchemaEntry('opportunities.deleteStage'),
	'opportunities.get': keapSchemaEntry('opportunities.get'),
	'opportunities.getCustomFieldGroup': keapSchemaEntry(
		'opportunities.getCustomFieldGroup',
	),
	'opportunities.getCustomFieldTab': keapSchemaEntry(
		'opportunities.getCustomFieldTab',
	),
	'opportunities.getModel': keapSchemaEntry('opportunities.getModel'),
	'opportunities.getStage': keapSchemaEntry('opportunities.getStage'),
	'opportunities.getStageMove': keapSchemaEntry('opportunities.getStageMove'),
	'opportunities.list': keapSchemaEntry('opportunities.list'),
	'opportunities.listCustomFieldGroups': keapSchemaEntry(
		'opportunities.listCustomFieldGroups',
	),
	'opportunities.listCustomFieldTabs': keapSchemaEntry(
		'opportunities.listCustomFieldTabs',
	),
	'opportunities.listStageMoves': keapSchemaEntry(
		'opportunities.listStageMoves',
	),
	'opportunities.listStages': keapSchemaEntry('opportunities.listStages'),
	'opportunities.update': keapSchemaEntry('opportunities.update'),
	'opportunities.updateCustomField': keapSchemaEntry(
		'opportunities.updateCustomField',
	),
	'opportunities.updateCustomFieldGroup': keapSchemaEntry(
		'opportunities.updateCustomFieldGroup',
	),
	'opportunities.updateCustomFieldTab': keapSchemaEntry(
		'opportunities.updateCustomFieldTab',
	),
	'opportunities.updateStage': keapSchemaEntry('opportunities.updateStage'),
	'orders.applyItemCommission': keapSchemaEntry('orders.applyItemCommission'),
	'orders.applyTax': keapSchemaEntry('orders.applyTax'),
	'orders.attachFile': keapSchemaEntry('orders.attachFile'),
	'orders.create': keapSchemaEntry('orders.create'),
	'orders.createCustomField': keapSchemaEntry('orders.createCustomField'),
	'orders.createCustomFieldGroup': keapSchemaEntry(
		'orders.createCustomFieldGroup',
	),
	'orders.createCustomFieldTab': keapSchemaEntry('orders.createCustomFieldTab'),
	'orders.createItem': keapSchemaEntry('orders.createItem'),
	'orders.createPayment': keapSchemaEntry('orders.createPayment'),
	'orders.delete': keapSchemaEntry('orders.delete'),
	'orders.deleteCustomField': keapSchemaEntry('orders.deleteCustomField'),
	'orders.deleteCustomFieldGroup': keapSchemaEntry(
		'orders.deleteCustomFieldGroup',
	),
	'orders.deleteCustomFieldTab': keapSchemaEntry('orders.deleteCustomFieldTab'),
	'orders.deleteItem': keapSchemaEntry('orders.deleteItem'),
	'orders.detachFile': keapSchemaEntry('orders.detachFile'),
	'orders.get': keapSchemaEntry('orders.get'),
	'orders.getCustomFieldGroup': keapSchemaEntry('orders.getCustomFieldGroup'),
	'orders.getCustomFieldTab': keapSchemaEntry('orders.getCustomFieldTab'),
	'orders.getItem': keapSchemaEntry('orders.getItem'),
	'orders.getModel': keapSchemaEntry('orders.getModel'),
	'orders.list': keapSchemaEntry('orders.list'),
	'orders.listCustomFieldGroups': keapSchemaEntry(
		'orders.listCustomFieldGroups',
	),
	'orders.listCustomFieldTabs': keapSchemaEntry('orders.listCustomFieldTabs'),
	'orders.listPayments': keapSchemaEntry('orders.listPayments'),
	'orders.replacePaymentPlan': keapSchemaEntry('orders.replacePaymentPlan'),
	'orders.update': keapSchemaEntry('orders.update'),
	'orders.updateCustomField': keapSchemaEntry('orders.updateCustomField'),
	'orders.updateCustomFieldGroup': keapSchemaEntry(
		'orders.updateCustomFieldGroup',
	),
	'orders.updateCustomFieldTab': keapSchemaEntry('orders.updateCustomFieldTab'),
	'orders.updateItem': keapSchemaEntry('orders.updateItem'),
	'orders.updatePayment': keapSchemaEntry('orders.updatePayment'),
	'paymentMethodConfigs.create': keapSchemaEntry('paymentMethodConfigs.create'),
	'paymentMethods.list': keapSchemaEntry('paymentMethods.list'),
	'pipelineStages.countDeals': keapSchemaEntry('pipelineStages.countDeals'),
	'pipelineStages.create': keapSchemaEntry('pipelineStages.create'),
	'pipelineStages.delete': keapSchemaEntry('pipelineStages.delete'),
	'pipelineStages.get': keapSchemaEntry('pipelineStages.get'),
	'pipelineStages.list': keapSchemaEntry('pipelineStages.list'),
	'pipelineStages.listDeals': keapSchemaEntry('pipelineStages.listDeals'),
	'pipelineStages.update': keapSchemaEntry('pipelineStages.update'),
	'pipelines.bulkUpdateDeals': keapSchemaEntry('pipelines.bulkUpdateDeals'),
	'pipelines.countDeals': keapSchemaEntry('pipelines.countDeals'),
	'pipelines.create': keapSchemaEntry('pipelines.create'),
	'pipelines.delete': keapSchemaEntry('pipelines.delete'),
	'pipelines.get': keapSchemaEntry('pipelines.get'),
	'pipelines.getDisplayForm': keapSchemaEntry('pipelines.getDisplayForm'),
	'pipelines.getOutcomeLabels': keapSchemaEntry('pipelines.getOutcomeLabels'),
	'pipelines.list': keapSchemaEntry('pipelines.list'),
	'pipelines.listDeals': keapSchemaEntry('pipelines.listDeals'),
	'pipelines.listStages': keapSchemaEntry('pipelines.listStages'),
	'pipelines.listSummaries': keapSchemaEntry('pipelines.listSummaries'),
	'pipelines.setOutcomeLabels': keapSchemaEntry('pipelines.setOutcomeLabels'),
	'pipelines.update': keapSchemaEntry('pipelines.update'),
	'pipelines.updateDisplayForm': keapSchemaEntry('pipelines.updateDisplayForm'),
	'productCategories.assignProducts': keapSchemaEntry(
		'productCategories.assignProducts',
	),
	'productCategories.create': keapSchemaEntry('productCategories.create'),
	'productCategories.createImage': keapSchemaEntry(
		'productCategories.createImage',
	),
	'productCategories.delete': keapSchemaEntry('productCategories.delete'),
	'productCategories.deleteImage': keapSchemaEntry(
		'productCategories.deleteImage',
	),
	'productCategories.get': keapSchemaEntry('productCategories.get'),
	'productCategories.list': keapSchemaEntry('productCategories.list'),
	'productCategories.listAssignedProducts': keapSchemaEntry(
		'productCategories.listAssignedProducts',
	),
	'productCategories.update': keapSchemaEntry('productCategories.update'),
	'productInterestBundles.create': keapSchemaEntry(
		'productInterestBundles.create',
	),
	'productInterestBundles.createInterest': keapSchemaEntry(
		'productInterestBundles.createInterest',
	),
	'productInterestBundles.delete': keapSchemaEntry(
		'productInterestBundles.delete',
	),
	'productInterestBundles.deleteInterest': keapSchemaEntry(
		'productInterestBundles.deleteInterest',
	),
	'productInterestBundles.get': keapSchemaEntry('productInterestBundles.get'),
	'productInterestBundles.list': keapSchemaEntry('productInterestBundles.list'),
	'productInterestBundles.update': keapSchemaEntry(
		'productInterestBundles.update',
	),
	'productInterestBundles.updateInterest': keapSchemaEntry(
		'productInterestBundles.updateInterest',
	),
	'products.adjustInventory': keapSchemaEntry('products.adjustInventory'),
	'products.create': keapSchemaEntry('products.create'),
	'products.createImage': keapSchemaEntry('products.createImage'),
	'products.createOption': keapSchemaEntry('products.createOption'),
	'products.createOptionListItem': keapSchemaEntry(
		'products.createOptionListItem',
	),
	'products.createSubscriptionPlan': keapSchemaEntry(
		'products.createSubscriptionPlan',
	),
	'products.delete': keapSchemaEntry('products.delete'),
	'products.deleteImage': keapSchemaEntry('products.deleteImage'),
	'products.deleteOption': keapSchemaEntry('products.deleteOption'),
	'products.deleteOptionListItem': keapSchemaEntry(
		'products.deleteOptionListItem',
	),
	'products.deleteSubscriptionPlan': keapSchemaEntry(
		'products.deleteSubscriptionPlan',
	),
	'products.get': keapSchemaEntry('products.get'),
	'products.getLegacyImageData': keapSchemaEntry('products.getLegacyImageData'),
	'products.getOption': keapSchemaEntry('products.getOption'),
	'products.getSubscriptionPlan': keapSchemaEntry(
		'products.getSubscriptionPlan',
	),
	'products.list': keapSchemaEntry('products.list'),
	'products.listOptions': keapSchemaEntry('products.listOptions'),
	'products.listSubscriptionPlans': keapSchemaEntry(
		'products.listSubscriptionPlans',
	),
	'products.update': keapSchemaEntry('products.update'),
	'products.updateOption': keapSchemaEntry('products.updateOption'),
	'products.updateOptionListItem': keapSchemaEntry(
		'products.updateOptionListItem',
	),
	'products.updateSubscriptionPlan': keapSchemaEntry(
		'products.updateSubscriptionPlan',
	),
	'referrals.create': keapSchemaEntry('referrals.create'),
	'referrals.list': keapSchemaEntry('referrals.list'),
	'reports.get': keapSchemaEntry('reports.get'),
	'reports.getModel': keapSchemaEntry('reports.getModel'),
	'reports.list': keapSchemaEntry('reports.list'),
	'reports.run': keapSchemaEntry('reports.run'),
	'sales.listPayments': keapSchemaEntry('sales.listPayments'),
	'sales.listTransactions': keapSchemaEntry('sales.listTransactions'),
	'sales.setDefaultMerchant': keapSchemaEntry('sales.setDefaultMerchant'),
	'settings.getApplicationConfiguration': keapSchemaEntry(
		'settings.getApplicationConfiguration',
	),
	'settings.getContactOptionTypes': keapSchemaEntry(
		'settings.getContactOptionTypes',
	),
	'settings.isApplicationEnabled': keapSchemaEntry(
		'settings.isApplicationEnabled',
	),
	'shipping.listMethods': keapSchemaEntry('shipping.listMethods'),
	'subscriptions.cancel': keapSchemaEntry('subscriptions.cancel'),
	'subscriptions.create': keapSchemaEntry('subscriptions.create'),
	'subscriptions.createCustomField': keapSchemaEntry(
		'subscriptions.createCustomField',
	),
	'subscriptions.createCustomFieldGroup': keapSchemaEntry(
		'subscriptions.createCustomFieldGroup',
	),
	'subscriptions.createCustomFieldTab': keapSchemaEntry(
		'subscriptions.createCustomFieldTab',
	),
	'subscriptions.deleteCustomField': keapSchemaEntry(
		'subscriptions.deleteCustomField',
	),
	'subscriptions.deleteCustomFieldGroup': keapSchemaEntry(
		'subscriptions.deleteCustomFieldGroup',
	),
	'subscriptions.deleteCustomFieldTab': keapSchemaEntry(
		'subscriptions.deleteCustomFieldTab',
	),
	'subscriptions.get': keapSchemaEntry('subscriptions.get'),
	'subscriptions.getCustomFieldGroup': keapSchemaEntry(
		'subscriptions.getCustomFieldGroup',
	),
	'subscriptions.getCustomFieldTab': keapSchemaEntry(
		'subscriptions.getCustomFieldTab',
	),
	'subscriptions.getModel': keapSchemaEntry('subscriptions.getModel'),
	'subscriptions.invoice': keapSchemaEntry('subscriptions.invoice'),
	'subscriptions.list': keapSchemaEntry('subscriptions.list'),
	'subscriptions.listCustomFieldGroups': keapSchemaEntry(
		'subscriptions.listCustomFieldGroups',
	),
	'subscriptions.listCustomFieldTabs': keapSchemaEntry(
		'subscriptions.listCustomFieldTabs',
	),
	'subscriptions.update': keapSchemaEntry('subscriptions.update'),
	'subscriptions.updateCustomField': keapSchemaEntry(
		'subscriptions.updateCustomField',
	),
	'subscriptions.updateCustomFieldGroup': keapSchemaEntry(
		'subscriptions.updateCustomFieldGroup',
	),
	'subscriptions.updateCustomFieldTab': keapSchemaEntry(
		'subscriptions.updateCustomFieldTab',
	),
	'tags.applyToContacts': keapSchemaEntry('tags.applyToContacts'),
	'tags.countContacts': keapSchemaEntry('tags.countContacts'),
	'tags.create': keapSchemaEntry('tags.create'),
	'tags.createCategory': keapSchemaEntry('tags.createCategory'),
	'tags.delete': keapSchemaEntry('tags.delete'),
	'tags.deleteCategory': keapSchemaEntry('tags.deleteCategory'),
	'tags.get': keapSchemaEntry('tags.get'),
	'tags.getCategory': keapSchemaEntry('tags.getCategory'),
	'tags.list': keapSchemaEntry('tags.list'),
	'tags.listCategories': keapSchemaEntry('tags.listCategories'),
	'tags.listCompanies': keapSchemaEntry('tags.listCompanies'),
	'tags.listContactAssociations': keapSchemaEntry(
		'tags.listContactAssociations',
	),
	'tags.listContacts': keapSchemaEntry('tags.listContacts'),
	'tags.removeFromContacts': keapSchemaEntry('tags.removeFromContacts'),
	'tags.update': keapSchemaEntry('tags.update'),
	'tags.updateCategory': keapSchemaEntry('tags.updateCategory'),
	'taskAppointments.list': keapSchemaEntry('taskAppointments.list'),
	'tasks.create': keapSchemaEntry('tasks.create'),
	'tasks.createCustomField': keapSchemaEntry('tasks.createCustomField'),
	'tasks.createCustomFieldGroup': keapSchemaEntry(
		'tasks.createCustomFieldGroup',
	),
	'tasks.createCustomFieldTab': keapSchemaEntry('tasks.createCustomFieldTab'),
	'tasks.delete': keapSchemaEntry('tasks.delete'),
	'tasks.deleteCustomField': keapSchemaEntry('tasks.deleteCustomField'),
	'tasks.deleteCustomFieldGroup': keapSchemaEntry(
		'tasks.deleteCustomFieldGroup',
	),
	'tasks.deleteCustomFieldTab': keapSchemaEntry('tasks.deleteCustomFieldTab'),
	'tasks.get': keapSchemaEntry('tasks.get'),
	'tasks.getCustomFieldGroup': keapSchemaEntry('tasks.getCustomFieldGroup'),
	'tasks.getCustomFieldTab': keapSchemaEntry('tasks.getCustomFieldTab'),
	'tasks.getModel': keapSchemaEntry('tasks.getModel'),
	'tasks.list': keapSchemaEntry('tasks.list'),
	'tasks.listCustomFieldGroups': keapSchemaEntry('tasks.listCustomFieldGroups'),
	'tasks.listCustomFieldTabs': keapSchemaEntry('tasks.listCustomFieldTabs'),
	'tasks.update': keapSchemaEntry('tasks.update'),
	'tasks.updateCustomField': keapSchemaEntry('tasks.updateCustomField'),
	'tasks.updateCustomFieldGroup': keapSchemaEntry(
		'tasks.updateCustomFieldGroup',
	),
	'tasks.updateCustomFieldTab': keapSchemaEntry('tasks.updateCustomFieldTab'),
	'userGroups.get': keapSchemaEntry('userGroups.get'),
	'userGroups.list': keapSchemaEntry('userGroups.list'),
	'users.create': keapSchemaEntry('users.create'),
	'users.get': keapSchemaEntry('users.get'),
	'users.getSignature': keapSchemaEntry('users.getSignature'),
	'users.list': keapSchemaEntry('users.list'),
	'users.update': keapSchemaEntry('users.update'),
	'webforms.getHtml': keapSchemaEntry('webforms.getHtml'),
	'webforms.list': keapSchemaEntry('webforms.list'),
} satisfies RequiredPluginEndpointSchemas<typeof keapEndpointsNested>;

export const keapEndpointMeta = {
	'affiliates.assignProductCommissionProgram': {
		riskLevel: 'write',
		description: 'Assigns a Product Commission Program to a Product.',
	},
	'affiliates.assignSubscriptionCommissionProgram': {
		riskLevel: 'write',
		description: 'Assigns a Subscription Commission Program to a Subscription.',
	},
	'affiliates.assignToProgram': {
		riskLevel: 'write',
		description: 'Assigns an Affiliate to Commission Program.',
	},
	'affiliates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a single Affiliate. An affiliate signs in to the affiliate portal with the `password` set here.',
	},
	'affiliates.createCommissionProgram': {
		riskLevel: 'write',
		description: 'Creates an Affiliate Commission Program.',
	},
	'affiliates.createCommissionProgramResource': {
		riskLevel: 'write',
		description: 'Creates a resource for a commission program.',
	},
	'affiliates.createCustomField': {
		riskLevel: 'write',
		description: 'Creates a single Affiliate Custom Field.',
	},
	'affiliates.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Affiliate record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab.",
	},
	'affiliates.createCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Creates a new custom field tab for the Affiliate record type.',
	},
	'affiliates.createDefaultCommissionProgram': {
		riskLevel: 'destructive',
		description:
			'Creates a Default Commission Program. Sets what affiliates earn on every later sale under the program.',
	},
	'affiliates.createRedirectLink': {
		riskLevel: 'write',
		description: 'Creates a single Affiliate Link.',
	},
	'affiliates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Affiliate.',
	},
	'affiliates.deleteCommissionProgram': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Commission Program.',
	},
	'affiliates.deleteCommissionProgramResource': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a resource from a commission program.',
	},
	'affiliates.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Custom Field from Affiliate.',
	},
	'affiliates.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields.',
	},
	'affiliates.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups.',
	},
	'affiliates.deleteRedirectLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Affiliate Link.',
	},
	'affiliates.get': {
		riskLevel: 'read',
		description: 'Retrieves a single Affiliate.',
	},
	'affiliates.getCommissionProgram': {
		riskLevel: 'read',
		description: 'Retrieves a single Commission Program.',
	},
	'affiliates.getCommissionTotal': {
		riskLevel: 'read',
		description:
			'Get the Affiliate Commission Earned and View LedgerURl for portal.',
	},
	'affiliates.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Affiliate record type.',
	},
	'affiliates.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Affiliate record type.',
	},
	'affiliates.getModel': {
		riskLevel: 'read',
		description:
			'Get the custom fields and optional properties for the Affiliate object.',
	},
	'affiliates.getRedirectLink': {
		riskLevel: 'read',
		description: 'Retrieves information about a single Affiliate Link.',
	},
	'affiliates.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Affiliates.',
	},
	'affiliates.listClawbacks': {
		riskLevel: 'read',
		description: 'Retrieves a list of all affiliate clawbacks.',
	},
	'affiliates.listCommissionProgramResources': {
		riskLevel: 'read',
		description: 'Retrieves resources for a commission program.',
	},
	'affiliates.listCommissionPrograms': {
		riskLevel: 'read',
		description: 'Retrieves a list of Affiliate Commission Programs.',
	},
	'affiliates.listCommissions': {
		riskLevel: 'read',
		description: "Retrieve a list of Affiliate's Commissions.",
	},
	'affiliates.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Affiliate record type. Optionally filter by tab_id to scope to a specific tab.',
	},
	'affiliates.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Affiliate record type.',
	},
	'affiliates.listPayments': {
		riskLevel: 'read',
		description: 'Retrieves a list of affiliate payments.',
	},
	'affiliates.listRedirectLinks': {
		riskLevel: 'read',
		description: 'Retrieves a list of Affiliate Links.',
	},
	'affiliates.listReferrals': {
		riskLevel: 'read',
		description: 'Retrieves all referrals belonging to the given affiliate.',
	},
	'affiliates.listSummaries': {
		riskLevel: 'read',
		description: 'Retrieves a list of Affiliate Summaries.',
	},
	'affiliates.removeFromProgram': {
		riskLevel: 'write',
		description: 'Removes an Affiliate from a Commission Program.',
	},
	'affiliates.removeProductCommission': {
		riskLevel: 'write',
		description: 'Removes a Product from a Commission Program.',
	},
	'affiliates.removeSubscriptionCommission': {
		riskLevel: 'write',
		description: 'Removes a Subscription from a Commission Program.',
	},
	'affiliates.update': {
		riskLevel: 'destructive',
		description:
			'Updates a single Affiliate. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Can change the affiliate\'s portal password and status.',
	},
	'affiliates.updateCommissionProgram': {
		riskLevel: 'write',
		description:
			'Updates the properties of an Affiliate Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'affiliates.updateCommissionProgramResource': {
		riskLevel: 'destructive',
		description:
			'Updates a resource for a commission program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). It replaces the resource\'s program list: programs left out of `commission_program_ids` are taken off it when that field is in `update_mask`.',
	},
	'affiliates.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Affiliate object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'affiliates.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'affiliates.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'affiliates.updateDefaultCommissionProgram': {
		riskLevel: 'destructive',
		description:
			'Updates a Default Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Changes what affiliates earn on every later sale under the program.',
	},
	'affiliates.updateProductCommissionProgram': {
		riskLevel: 'write',
		description:
			'Updates a Product Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'affiliates.updateRedirectLink': {
		riskLevel: 'write',
		description: 'Updates an Affiliate Link.',
	},
	'affiliates.updateSubscriptionCommissionProgram': {
		riskLevel: 'write',
		description:
			'Updates a Subscription Commission Program. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'appointments.create': {
		riskLevel: 'write',
		description: 'Creates a new appointment as the authenticated user.',
	},
	'appointments.createCustomField': {
		riskLevel: 'write',
		description:
			'Adds a custom field of the specified type and options to the Appointment object.',
	},
	'appointments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified appointment.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description:
			'Retrieves a specific appointment with respect to user permissions. The authenticated user will need the "can view all records" permission for Task/Appt/Notes.',
	},
	'appointments.getModel': {
		riskLevel: 'read',
		description: 'Get the custom fields for the Appointment object.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description: 'Retrieves all appointments for the authenticated user.',
	},
	'appointments.replace': {
		riskLevel: 'write',
		description:
			'Replaces all values of a given appointment. Fields left out are cleared.',
	},
	'appointments.update': {
		riskLevel: 'write',
		description: 'Updates the provided values of a given appointment.',
	},
	'automationCategories.create': {
		riskLevel: 'write',
		description: 'Creates a single automation category.',
	},
	'automationCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one or more automation categories based on the request parameters.',
	},
	'automationCategories.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of automation categories.',
	},
	'automationCategories.update': {
		riskLevel: 'write',
		description: 'Updates part of a single automation category.',
	},
	'automations.achieveGoal': {
		riskLevel: 'destructive',
		description:
			'Achieves a goal in an automation for a contact. The contact moves on to the sequences after the goal, which can send automated emails.',
	},
	'automations.addContactsToSequence': {
		riskLevel: 'destructive',
		description:
			'Adds a list of contacts to an automation sequence Response contains a map of the provided list of Contact Ids and their individual result. Each contact starts the sequence, which runs its automated emails and steps.',
	},
	'automations.assignCategories': {
		riskLevel: 'write',
		description: 'Bulk updates the categories of one or more automations.',
	},
	'automations.bulkUnpublish': {
		riskLevel: 'destructive',
		description:
			'Bulk unpublish one or more automations. The automations stop running for every contact; the API cannot publish them again.',
	},
	'automations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the automations named in `automation_ids`.',
	},
	'automations.get': {
		riskLevel: 'read',
		description: 'Retrieves a single automation.',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of automations.',
	},
	'automations.listIds': {
		riskLevel: 'read',
		description: 'Retrieves a list of automations IDs.',
	},
	'automations.unpublish': {
		riskLevel: 'destructive',
		description:
			'Unpublishes a single automation. The automation stops running for every contact; the API cannot publish it again.',
	},
	'businessProfile.get': {
		riskLevel: 'read',
		description: 'Retrieves Business Profile information.',
	},
	'businessProfile.update': {
		riskLevel: 'destructive',
		description:
			'Updates Business Profile information. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). The business name, address and logo appear on every email, invoice and form sent after the change.',
	},
	'campaigns.addContactsToSequence': {
		riskLevel: 'destructive',
		description:
			'Adds a list of contacts to a campaign sequence Response contains a map of the provided list of Contact Ids related to their individual result. Each contact starts the sequence, which runs its automated emails and steps.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Retrieves a single campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of campaigns for the authenticated user.',
	},
	'campaigns.listGoals': {
		riskLevel: 'read',
		description: 'Retrieves a list of Goals (published) for a Campaign.',
	},
	'campaigns.listSequences': {
		riskLevel: 'read',
		description: 'Retrieves a list of Sequences (published) for a Campaign.',
	},
	'campaigns.removeContactsFromSequence': {
		riskLevel: 'write',
		description:
			'Removes a list of contacts from a campaign sequence Response contains a map of the provided list of Contact Ids related to their individual result.',
	},
	'companies.applyTag': {
		riskLevel: 'write',
		description: 'Applies a Tag to a Company.',
	},
	'companies.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Company.`country_code` is required if `region` is specified. Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. `is_opt_in` and `email_opt_status` set the same.',
	},
	'companies.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Company object.',
	},
	'companies.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Company record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab.",
	},
	'companies.createCustomFieldTab': {
		riskLevel: 'write',
		description: 'Creates a new custom field tab for the Company record type.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Company.',
	},
	'companies.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom field from the company model.',
	},
	'companies.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields.',
	},
	'companies.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Retrieves a single Company.',
	},
	'companies.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Company record type.',
	},
	'companies.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Company record type.',
	},
	'companies.getModel': {
		riskLevel: 'read',
		description: 'Get the custom fields for the Company object.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Companies.',
	},
	'companies.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Company record type. Optionally filter by tab_id to scope to a specific tab.',
	},
	'companies.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Company record type.',
	},
	'companies.listTags': {
		riskLevel: 'read',
		description: 'Retrieves a list of tags applied to the specified Company.',
	},
	'companies.removeTag': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a Tag from a Company.',
	},
	'companies.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Company with the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email. `is_opt_in` and `email_opt_status` set the same.',
	},
	'companies.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Company object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'companies.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'companies.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'contacts.addUtm': {
		riskLevel: 'write',
		description:
			'Inserts UTMs for the contact specified by the contactId. The authenticated user must have permission to modify the contact utm info.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Contact. *Note:* Contact must contain at least one item in `email_addresses`, `phone_numbers`, or `addresses` and `country_code` is required if `region` is specified. Optionally accepts a `duplicate_option` query parameter which performs duplicate checking by one of the following options: `Email`, `EmailAndName`, `EmailAndNameAndCompany`. If a match is found using the option provided, the existing contact will be updated. If an existing contact was not found using the `duplicate_option` provided, a new contact record will be created. When `duplicate_option` is not specified, a new contact is always created. Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email.',
	},
	'contacts.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Contact object.',
	},
	'contacts.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Contact record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab.",
	},
	'contacts.createCustomFieldTab': {
		riskLevel: 'write',
		description: 'Creates a new custom field tab for the Contact record type.',
	},
	'contacts.createLinkType': {
		riskLevel: 'write',
		description: 'Creates a new type of Contact Link.',
	},
	'contacts.createNote': {
		riskLevel: 'write',
		description:
			'Creates a note on a contact, with a title or type and its text.',
	},
	'contacts.deactivatePaymentMethod': {
		riskLevel: 'destructive',
		description:
			"Deactivate the specified payment method. The contact's saved card can no longer be charged.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Contact.',
	},
	'contacts.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom field from the Contacts model.',
	},
	'contacts.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields.',
	},
	'contacts.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups.',
	},
	'contacts.deleteLinkType': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified Contact Link type. The Link type cannot be deleted if it is currently applied to any Linked Contacts.',
	},
	'contacts.deleteNote': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Note.',
	},
	'contacts.deletePaymentMethod': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified payment method.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieves a single Contact.',
	},
	'contacts.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Contact record type.',
	},
	'contacts.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Contact record type.',
	},
	'contacts.getLeadScore': {
		riskLevel: 'read',
		description: 'Retrieves information about the Lead Score of a Contact.',
	},
	'contacts.getModel': {
		riskLevel: 'read',
		description:
			'Get the custom fields and optional properties for the Contact object.',
	},
	'contacts.getNote': {
		riskLevel: 'read',
		description: 'Retrieves the specified Note.',
	},
	'contacts.link': {
		riskLevel: 'write',
		description: 'Links two Contacts together using the provided Link type.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Contacts.',
	},
	'contacts.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Contact record type. Optionally filter by tab_id to scope to a specific tab.',
	},
	'contacts.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Contact record type.',
	},
	'contacts.listLinkTypes': {
		riskLevel: 'read',
		description: 'Retrieves a list of Contact Link types.',
	},
	'contacts.listLinks': {
		riskLevel: 'read',
		description: 'Retrieves a list of Linked Contacts for a given Contact.',
	},
	'contacts.listNotes': {
		riskLevel: 'read',
		description: 'Retrieves a list of Notes for a given contact.',
	},
	'contacts.listPaymentMethods': {
		riskLevel: 'read',
		description: 'Retrieves a list of Contact Payment Methods.',
	},
	'contacts.listTagAssociations': {
		riskLevel: 'read',
		description:
			'Bulk-retrieves tag-contact associations across multiple contacts in a single request. Use the `-` wildcard in place of a single contact id and pass the contact IDs in the `filter`. Returns lightweight association tuples (`contact_id`, `tag_id`, `applied_at`) — not full contact or tag entities. Results are cursor-paginated via `page_token`. **Filters** (`filter=key==value`, semicolon-separated; `contact_ids` is required): - `contact_ids` — **required**; comma-separated contact IDs, max 100 (e.g. `contact_ids==1,2,3`) - `since_applied_time` — optional; ISO-8601 datetime; associations applied at/after this time - `until_applied_time` — optional; ISO-8601 datetime; associations applied at/before this time Results are scoped to the contacts the caller is permitted to see. Example: `GET /rest/v2/contacts/-/tags?filter=contact_ids==1,2,3;since_applied_time==2024-06-01T00:00:00Z`.',
	},
	'contacts.listTags': {
		riskLevel: 'read',
		description: 'Retrieves a list of tags applied to the specified Contact.',
	},
	'contacts.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merges two Contacts together. The duplicate contact will be merged into the primary contact. The duplicate contact is merged into the primary one and cannot be split again.',
	},
	'contacts.unlink': {
		riskLevel: 'write',
		description: 'Deletes Link between two Contacts.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Contact. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email.',
	},
	'contacts.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'contacts.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'contacts.updateLinkType': {
		riskLevel: 'write',
		description:
			'Updates the specified Contact Link type. Only fields listed in `update_mask` are applied. Reducing `max_links` below the current number of Linked Contacts of this type returns 409 Conflict. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'contacts.updateNote': {
		riskLevel: 'write',
		description:
			'Updates a Note for a Contact. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'contacts.upsert': {
		riskLevel: 'destructive',
		description:
			'Creates a new contact or updates a contact as the authenticated user. NB: New Contacts must contain at least one item in `email_addresses` or `phone_numbers` and `country_code` is required if `region` is specified. Existing Contacts are updated with only the values provided in the request. Accepts a `duplicate_option` which performs duplicate checking by one of the following options: `Email`, `EmailAndName`, if a match is found using the option provided, the existing contact will be updated. If an existing contact was not found using the `duplicate_option` provided, a new contact record will be created. You may opt-in or mark a Contact as _Marketable_ by including the following field in the request JSON with an opt-in reason. (This field is also shown in the complete request body sample.) The reason you provide here will help with compliance. Example reasons: "Customer opted-in through webform", "Contact gave explicit permission." ```json "opt_in_reason": "your reason for opt-in" ``` Note that the email address status will only be updated to unconfirmed (marketable) for email addresses that are currently in the following states: Unengaged Marketable Unengaged Non-Marketable Non-Marketable Opt-Out: Manual All other existing statuses e.g. List Unsubscribe, Opt-Out System etc will remain non-marketable and in their existing state. This API only supports a subset of valid timezones. A list of the supported timezones can be found [here](https://developer.infusionsoft.com/faqs/what-timezones-do-contact-calls-accept/). Matches an existing contact by `duplicate_option` (email, or email and name). Can opt an email address in: an `opt_in_reason` marks the address marketable, even one that had opted out, so Keap may send it marketing email.',
	},
	'dateExpressions.query': {
		riskLevel: 'read',
		description:
			'Turns a date expression ("next friday", "in 3 days") into dates, in the given time zone.',
	},
	'dealCustomFields.create': {
		riskLevel: 'write',
		description:
			'Creates a custom field for deals: its name, label, type, options and validators.',
	},
	'dealCustomFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom field for deals.',
	},
	'dealCustomFields.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of custom fields in a tenant.',
	},
	'dealCustomFields.update': {
		riskLevel: 'write',
		description: 'Updates a custom field for deals.',
	},
	'deals.bulkCreate': {
		riskLevel: 'write',
		description: 'Creates multiple deals in bulk.',
	},
	'deals.bulkCreateNotes': {
		riskLevel: 'write',
		description: 'Creates new notes in bulk.',
	},
	'deals.bulkDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a list of deals by their IDs.',
	},
	'deals.count': {
		riskLevel: 'read',
		description:
			'Retrieves the count of deals based on the specified filter criteria.',
	},
	'deals.create': {
		riskLevel: 'write',
		description:
			'Creates a deal in a pipeline stage (`stage_id`) with its name, value, contacts, owners, status and custom fields.',
	},
	'deals.createNote': {
		riskLevel: 'write',
		description: 'Creates a new note for a specific deal.',
	},
	'deals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a deal from its pipeline.',
	},
	'deals.deleteNote': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specific deal note by its ID.',
	},
	'deals.get': {
		riskLevel: 'read',
		description:
			'Fetches a deal: name, value, stage, contacts, owners, status and custom fields.',
	},
	'deals.getNote': {
		riskLevel: 'read',
		description: 'Retrieves a specific deal note by its ID.',
	},
	'deals.list': {
		riskLevel: 'read',
		description: 'Lists entities based on the provided ListCommand.',
	},
	'deals.listByIds': {
		riskLevel: 'read',
		description: 'Retrieves a list of deals by their IDs.',
	},
	'deals.listForContact': {
		riskLevel: 'read',
		description: 'Lists all deals associated with a specific contact.',
	},
	'deals.listNotes': {
		riskLevel: 'read',
		description: 'Lists all notes associated with a specific deal.',
	},
	'deals.move': {
		riskLevel: 'write',
		description: 'Moves the specified deal to a specified stage.',
	},
	'deals.moveForContacts': {
		riskLevel: 'destructive',
		description:
			'Moves the active deals of specified contacts from one stage to another, in bulk. Moves every active deal of the listed contacts.',
	},
	'deals.update': {
		riskLevel: 'write',
		description:
			'Updates a deal: name, amount, stage, contacts, owners, status, close dates and custom fields (`update_mask` names the fields to change). Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'deals.updateNote': {
		riskLevel: 'write',
		description: 'Updates a specific deal note by its ID.',
	},
	'deals.validateCustomFields': {
		riskLevel: 'read',
		description: 'Validates the custom fields in a Deal.',
	},
	'discounts.createCategory': {
		riskLevel: 'write',
		description: 'Creates a Category Discount.',
	},
	'discounts.createCategoryCriteria': {
		riskLevel: 'write',
		description: 'Creates a Category Discount Criteria.',
	},
	'discounts.createFreeTrial': {
		riskLevel: 'write',
		description: 'Creates a Subscription Free Trial Discount.',
	},
	'discounts.createFreeTrialCriteria': {
		riskLevel: 'write',
		description: 'Creates a Subscription Free Trial Discount Criteria.',
	},
	'discounts.createOrderTotal': {
		riskLevel: 'write',
		description: 'Creates an Order Total Discount.',
	},
	'discounts.createOrderTotalCriteria': {
		riskLevel: 'write',
		description: 'Creates an Order Total Discount Criteria.',
	},
	'discounts.createProduct': {
		riskLevel: 'write',
		description: 'Creates a Product Discount.',
	},
	'discounts.createProductCriteria': {
		riskLevel: 'write',
		description: 'Creates a Product Discount Criteria.',
	},
	'discounts.createShipping': {
		riskLevel: 'write',
		description: 'Creates a Shipping Discount.',
	},
	'discounts.createShippingCriteria': {
		riskLevel: 'write',
		description: 'Creates a Shipping Discount Criteria.',
	},
	'discounts.deleteCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Category Discount.',
	},
	'discounts.deleteCategoryCriteria': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Category Discount Criteria.',
	},
	'discounts.deleteFreeTrial': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Subscription Free Trial Discount.',
	},
	'discounts.deleteFreeTrialCriteria': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a specified Subscription Free Trial Discount Criteria.',
	},
	'discounts.deleteOrderTotal': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Order Total Discount.',
	},
	'discounts.deleteOrderTotalCriteria': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Order Total Discount Criteria.',
	},
	'discounts.deleteProduct': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Product Discount.',
	},
	'discounts.deleteProductCriteria': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Product Discount Criteria.',
	},
	'discounts.deleteShipping': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Shipping Discount.',
	},
	'discounts.deleteShippingCriteria': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified Shipping Discount Criteria.',
	},
	'discounts.getCategory': {
		riskLevel: 'read',
		description: 'Retrieves a single Category Discount.',
	},
	'discounts.getFreeTrial': {
		riskLevel: 'read',
		description: 'Retrieves a Subscription Free Trial Discount.',
	},
	'discounts.getOrderTotal': {
		riskLevel: 'read',
		description: 'Retrieves an Order Total Discount.',
	},
	'discounts.getProduct': {
		riskLevel: 'read',
		description: 'Retrieves a Product Discount.',
	},
	'discounts.getShipping': {
		riskLevel: 'read',
		description: 'Retrieves a Shipping Discount.',
	},
	'discounts.listCategories': {
		riskLevel: 'read',
		description: 'Retrieves a list of Category Discounts.',
	},
	'discounts.listFreeTrials': {
		riskLevel: 'read',
		description: 'Retrieves a list of Subscription Free Trial Discounts.',
	},
	'discounts.listOrderTotals': {
		riskLevel: 'read',
		description: 'Retrieves a list of Order Total Discounts.',
	},
	'discounts.listProducts': {
		riskLevel: 'read',
		description: 'Retrieves a list of Product Discounts.',
	},
	'discounts.listShipping': {
		riskLevel: 'read',
		description: 'Retrieves a list of Shipping Discounts.',
	},
	'discounts.updateCategory': {
		riskLevel: 'write',
		description:
			'Updates a Category Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'discounts.updateFreeTrial': {
		riskLevel: 'write',
		description:
			'Updates a Subscription Free Trial Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'discounts.updateOrderTotal': {
		riskLevel: 'write',
		description:
			'Updates an Order Total Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'discounts.updateProduct': {
		riskLevel: 'write',
		description:
			'Updates a Product Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'discounts.updateShipping': {
		riskLevel: 'write',
		description:
			'Updates a Shipping Discount. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'emailAddresses.getStatus': {
		riskLevel: 'read',
		description: 'Retrieves the opt-in status for a given Email Address.',
	},
	'emailAddresses.listStatuses': {
		riskLevel: 'read',
		description: 'Retrieve a list of the Status of Email Addresses.',
	},
	'emailAddresses.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Updates an Email Address opt-in status You may opt-in or mark an email address as _Marketable_ by including the following field in the request JSON with an opt-in reason. (This field is also shown in the complete request body sample.) The reason you provide here will help with compliance. Example reasons: "Customer opted-in through webform", "Company gave explicit permission." ```json "opt_in_reason": "your reason for opt-in" ``` Note that the email address status will only be updated to `Unconfirmed` (marketable) for email addresses that are currently in the following states: - `Unengaged Marketable` - `Unengaged Non-Marketable` - `Non-Marketable` - `Opt-Out: Manual` All other existing statuses e.g. `List Unsubscribe`, `Opt-Out`, `System` etc will remain non-marketable and in their existing state. Decides whether Keap may send marketing email to the address; record the reason in `opt_in_reason`.',
	},
	'emails.batchCreate': {
		riskLevel: 'write',
		description:
			'Creates a set of Records of Emails sent to Contacts, maximum 1000 per transaction. It records emails sent outside Keap; nothing is sent.',
	},
	'emails.batchDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a set of Email Records. Deletes the email records.',
	},
	'emails.create': {
		riskLevel: 'write',
		description:
			'Creates a Record of an Email sent to a Contact. It records an email sent outside Keap; nothing is sent.',
	},
	'emails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specific Email Record.',
	},
	'emails.get': {
		riskLevel: 'read',
		description: 'Retrieves a single Email that has been sent.',
	},
	'emails.getTemplate': {
		riskLevel: 'read',
		description: 'Retrieve an email template.',
	},
	'emails.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of emails that have been sent.',
	},
	'emails.listTemplates': {
		riskLevel: 'read',
		description: 'Retrieves a paginated list of email templates.',
	},
	'emails.send': {
		riskLevel: 'destructive',
		description:
			'Sends an Email to a list of Contacts. Sends the email to every listed contact.',
	},
	'emails.sendTemplate': {
		riskLevel: 'destructive',
		description:
			"Send an email based on a template. Sends the template's email to every listed contact.",
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Uploads a file using multipart/form-data. The `file` part contains the binary file content; `file_name`, `is_public`, `file_association`, and optionally `contact_id` are additional text parts in the same multipart request. Sending these as URL query parameters is not supported.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specified file.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			"Fetches a file's details: name, size, type, association and whether it is public.",
	},
	'files.getData': {
		riskLevel: 'read',
		description: "Retrieves a file's data.",
	},
	'files.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of files.',
	},
	'files.update': {
		riskLevel: 'write',
		description:
			'Updates a file using multipart/form-data. Note that this endpoint uses POST instead of PATCH. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'formFieldTemplates.get': {
		riskLevel: 'read',
		description: 'Retrieves a form field template by its ID.',
	},
	'formFieldTemplates.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of form field templates.',
	},
	'forms.create': {
		riskLevel: 'write',
		description:
			'Creates a form (internal, lead, checkout or landing page) with its fields.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a form from the Keap app.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Retrieves a form by its ID.',
	},
	'forms.getStyle': {
		riskLevel: 'read',
		description: 'Retrieves the style applied to a form.',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of forms for the given tenant with optional filtering, sorting, and pagination.',
	},
	'forms.submit': {
		riskLevel: 'destructive',
		description:
			'Submits a form by creating a new form submission. A submission creates or updates the contact and runs the automations the form starts.',
	},
	'forms.update': {
		riskLevel: 'write',
		description:
			'Updates an existing form by ID. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'forms.updateStyle': {
		riskLevel: 'write',
		description:
			'Updates a form\'s style. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'hooks.create': {
		riskLevel: 'destructive',
		description:
			"To receive hooks, you'll first need to subscribe to events one at a time *and* individually verify each subscription. This operation is used to create hook subscriptions. During this process, Infusionsoft will attempt to verify your subscription. Continue reading to learn how that works. To verify or reactivate a hook subscription, Infusionsoft will make a `POST` request with a temporary secret to the `hookUrl` you provided during creation. The secret is passed as the value of a header named `X-Hook-Secret`. Your response to that `POST` *must* have a status code of `200` and return the same `X-Hook-Secret` header and value pair. Once you've done that, you'll begin receiving hooks. Don't worry if verification fails; you can always request another verification attempt. NB: You will not receive events until the subscription is verified. If the verification process seems confusing, head over to [RESTHooks.org](http://resthooks.org/docs/security/) for more on the concept. Keap checks the URL at once with an `X-Hook-Secret` header the receiver must echo; the plugin adds the tenant's webhook secret to the URL, so Corsair's webhook route answers the check. Sends Keap events to the given URL.",
	},
	'hooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stop receiving hooks by deleting an existing hook subscription.',
	},
	'hooks.get': {
		riskLevel: 'read',
		description:
			'Retrieves an existing hook subscription and its status. If your hook subscription becomes inactive, you may request an activation attempt via Verify a Hook Subscription.',
	},
	'hooks.list': {
		riskLevel: 'read',
		description:
			'Lists the REST hook subscriptions: event, URL and status (Unverified, Verified or Inactive).',
	},
	'hooks.listEventKeys': {
		riskLevel: 'read',
		description: 'List the available types of Events that can be listened to.',
	},
	'hooks.update': {
		riskLevel: 'destructive',
		description:
			'Modify an existing hook subscription using the provided values. Send both fields: the PUT replaces the subscription. Keap checks the new URL the same way as on create. Changes which event goes to which URL.',
	},
	'hooks.verify': {
		riskLevel: 'destructive',
		description:
			"This operation is used to verify or reactivate a hook subscription using RESTHooks.org's [Immediate Confirmation](http://resthooks.org/docs/security/) pattern. To verify or reactivate a hook subscription, Infusionsoft will make a `POST` request with a temporary secret to the `hookUrl` you provided during creation. The secret is passed as the value of a header named `X-Hook-Secret`. Your response to that `POST` *must* have a status code of `200` and return the same `X-Hook-Secret` header and value pair. Once you've done that, you'll begin receiving hooks. Don't worry if verification fails; you can always request another verification attempt. NB: You will not receive events until the subscription is verified. If the verification process seems confusing, head over to [RESTHooks.org](http://resthooks.org/docs/security/) for more on the concept. Turns on delivery of Keap events to the subscription's URL.",
	},
	'hooks.verifyDelayed': {
		riskLevel: 'destructive',
		description:
			"This operation is used to verify or reactivate a hook subscription out-of-band using RESTHooks.org's [Delayed Confirmation](http://resthooks.org/docs/security/) pattern. Use this verification method if you're not able to use the Immediate Confirmation provided through Create a Hook Subscription or Verify a Hook Subscription. This operation allows you to confirm a subscription by manually sending us the `X-Hook-Secret` you received. NB: **The `X-Hook-Secret` _must_ be passed as a _header_.** Don't worry if verification fails; you can always request another verification attempt. NB: You will not receive events until the subscription is verified. If the verification process seems confusing, head over to [RESTHooks.org](http://resthooks.org/docs/security/) for more on the concept. Corsair's webhook route answers Keap's check at once, so this is only for a receiver that could not. Turns on delivery of Keap events to the subscription's URL.",
	},
	'integrations.achieveWordPressOptInGoal': {
		riskLevel: 'destructive',
		description:
			'Achieves a WordPress Opt-In Option Goal. The contact moves on to the sequences after the opt-in goal, which can send automated emails.',
	},
	'integrations.createWordPressOptIn': {
		riskLevel: 'write',
		description:
			'Adds a value to the list of WordPress Opt-In Options Available.',
	},
	'integrations.deleteWordPressOptIn': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a value from the list of WordPress Opt-In Options Available.',
	},
	'integrations.listWordPressOptIns': {
		riskLevel: 'read',
		description: 'Retrieves the list of WordPress Opt-In Options available.',
	},
	'leadSourceCategories.create': {
		riskLevel: 'write',
		description: 'Creates a new Lead Source Category.',
	},
	'leadSourceCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Lead Source Category.',
	},
	'leadSourceCategories.get': {
		riskLevel: 'read',
		description: 'Retrieves a single Lead Source Category for a given ID.',
	},
	'leadSourceCategories.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Lead Source Categories.',
	},
	'leadSourceCategories.update': {
		riskLevel: 'write',
		description:
			'Updates a Lead Source Category. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'leadSources.create': {
		riskLevel: 'write',
		description: 'Creates a new Lead Source.',
	},
	'leadSources.createExpense': {
		riskLevel: 'write',
		description: 'Creates a new Lead Source Expense.',
	},
	'leadSources.createRecurringExpense': {
		riskLevel: 'write',
		description: 'Creates a new Lead Source Recurring Expense.',
	},
	'leadSources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Lead Source by ID.',
	},
	'leadSources.deleteExpense': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a lead source expense by ID.',
	},
	'leadSources.deleteRecurringExpense': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a new Lead Source Recurring Expense that belongs to a Lead Source.',
	},
	'leadSources.get': {
		riskLevel: 'read',
		description: 'Retrieves a Lead Source by ID.',
	},
	'leadSources.getExpense': {
		riskLevel: 'read',
		description: 'Retrieves a single Lead Source Expense for a given ID.',
	},
	'leadSources.getRecurringExpense': {
		riskLevel: 'read',
		description:
			'Retrieves a Lead Source Recurring Expense using leadSourceId and leadSourceRecurringExpenseId.',
	},
	'leadSources.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Lead Sources.',
	},
	'leadSources.listExpenses': {
		riskLevel: 'read',
		description: 'Retrieves a list of lead source expenses.',
	},
	'leadSources.listExpensesOfRecurringExpense': {
		riskLevel: 'read',
		description:
			'Retrieves a list of expenses incurred from a recurring expense.',
	},
	'leadSources.listRecurringExpenses': {
		riskLevel: 'read',
		description:
			"Retrieves a list of recurring expenses with lead_source_id and optional 'filter' query param.",
	},
	'leadSources.update': {
		riskLevel: 'write',
		description:
			'Updates a Lead Source with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'leadSources.updateExpense': {
		riskLevel: 'write',
		description:
			'Updates a new Lead Source Expense. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'leadSources.updateRecurringExpense': {
		riskLevel: 'write',
		description:
			'Updates a Lead Source Recurring Expense. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'locales.getCountry': {
		riskLevel: 'read',
		description: 'Gets a country by its code or name.',
	},
	'locales.getDefaultOptions': {
		riskLevel: 'read',
		description: 'List dropdown default options.',
	},
	'locales.getProvince': {
		riskLevel: 'read',
		description: 'Get a province by its code or name.',
	},
	'locales.listCountries': {
		riskLevel: 'read',
		description: 'Retrieves a list of countries.',
	},
	'locales.listProvinces': {
		riskLevel: 'read',
		description: 'Retrieves a list of provinces for a given country.',
	},
	'merchants.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Merchant accounts.',
	},
	'notes.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Note record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.",
	},
	'notes.createCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Creates a new custom field tab for the Note record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Custom Field from the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Note record type. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Note record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.getModel': {
		riskLevel: 'read',
		description:
			'Gets the custom fields for the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all notes.',
	},
	'notes.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Note record type. Optionally filter by tab_id to scope to a specific tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Note record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'notes.listTemplates': {
		riskLevel: 'read',
		description: 'Retrieves a list of Note Templates.',
	},
	'notes.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Note object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'notes.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'notes.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'oauth.getUserInfo': {
		riskLevel: 'read',
		description:
			'Retrieves information for the current authenticated end-user, as outlined by the [OpenID Connect specification](http://openid.net/specs/openid-connect-core-1_0.html#UserInfo).',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Creates a new opportunity as the authenticated user.',
	},
	'opportunities.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Opportunity object.',
	},
	'opportunities.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Opportunity record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab.",
	},
	'opportunities.createCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Creates a new custom field tab for the Opportunity record type.',
	},
	'opportunities.createStage': {
		riskLevel: 'write',
		description: 'Creates a new Opportunity Stage.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Opportunity.',
	},
	'opportunities.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Custom Field from Opportunity.',
	},
	'opportunities.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields.',
	},
	'opportunities.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups.',
	},
	'opportunities.deleteStage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Opportunity Stage.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Retrieves the specified Opportunity.',
	},
	'opportunities.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Opportunity record type.',
	},
	'opportunities.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Opportunity record type.',
	},
	'opportunities.getModel': {
		riskLevel: 'read',
		description: 'Get the custom fields for the Opportunity object.',
	},
	'opportunities.getStage': {
		riskLevel: 'read',
		description: 'Retrieves the specified Opportunity Stage.',
	},
	'opportunities.getStageMove': {
		riskLevel: 'read',
		description:
			'Retrieves a single historical record of an opportunity being moved from one pipeline stage to another.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all Opportunities.',
	},
	'opportunities.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Opportunity record type. Optionally filter by tab_id to scope to a specific tab.',
	},
	'opportunities.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Opportunity record type.',
	},
	'opportunities.listStageMoves': {
		riskLevel: 'read',
		description: 'Returns a paginated list of historical stage-move records.',
	},
	'opportunities.listStages': {
		riskLevel: 'read',
		description: 'Retrieves a list of Opportunity Stages.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description:
			'Updates specified values of a given opportunity. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'opportunities.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Opportunity object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'opportunities.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'opportunities.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'opportunities.updateStage': {
		riskLevel: 'write',
		description:
			'Updates specified values of a given Opportunity Stage. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'orders.applyItemCommission': {
		riskLevel: 'write',
		description: 'Applies commission to an order item on an existing order.',
	},
	'orders.applyTax': {
		riskLevel: 'write',
		description: 'Calculate taxes for a single Order for a given order id.',
	},
	'orders.attachFile': {
		riskLevel: 'write',
		description: 'Attaches an uploaded File to an Order Invoice.',
	},
	'orders.create': {
		riskLevel: 'write',
		description: 'Creates a one time Order with Order items.',
	},
	'orders.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Order object.',
	},
	'orders.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Order record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab.",
	},
	'orders.createCustomFieldTab': {
		riskLevel: 'write',
		description: 'Creates a new custom field tab for the Order record type.',
	},
	'orders.createItem': {
		riskLevel: 'write',
		description: 'Creates an order item on an existing order.',
	},
	'orders.createPayment': {
		riskLevel: 'destructive',
		description:
			'Creates a payment record. Alternatively, adds a record of historical or external payment of cash or credit card. With `payment_method_id` it charges that payment method now; otherwise it records a payment made outside Keap.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an Order Note: The Order must not have any transactions recorded to be available for deletion.',
	},
	'orders.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Custom Field from the Order object.',
	},
	'orders.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields.',
	},
	'orders.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups.',
	},
	'orders.deleteItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an order item on an existing order.',
	},
	'orders.detachFile': {
		riskLevel: 'write',
		description: 'Detaches a File from an Order Invoice.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieves a single Order for a given order id.',
	},
	'orders.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Order record type.',
	},
	'orders.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Order record type.',
	},
	'orders.getItem': {
		riskLevel: 'read',
		description: 'Retrieves a single order item from an existing order.',
	},
	'orders.getModel': {
		riskLevel: 'read',
		description: 'Gets the custom fields for the Order object.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of orders.',
	},
	'orders.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Order record type. Optionally filter by tab_id to scope to a specific tab.',
	},
	'orders.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Order record type.',
	},
	'orders.listPayments': {
		riskLevel: 'read',
		description:
			'Retrieves a list of payments made against a given order, including historical or external payments of cash or credit card.',
	},
	'orders.replacePaymentPlan': {
		riskLevel: 'destructive',
		description:
			"Replaces the order's payment plan with the given values. Replaces when and how the order's balance is charged.",
	},
	'orders.update': {
		riskLevel: 'write',
		description:
			'Updates an Order. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'orders.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Order object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'orders.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'orders.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'orders.updateItem': {
		riskLevel: 'write',
		description:
			'Updates an Order Item. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'orders.updatePayment': {
		riskLevel: 'write',
		description:
			'Updates a payment record with external source information and status. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'paymentMethodConfigs.create': {
		riskLevel: 'destructive',
		description:
			'Creates configuration details for rendering payment method components. Answers a session key that opens the payment method form for the contact.',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Payment Methods.',
	},
	'pipelineStages.countDeals': {
		riskLevel: 'read',
		description: 'Counts the number of deals in a specific stage.',
	},
	'pipelineStages.create': {
		riskLevel: 'write',
		description: 'Creates a stage in a deal pipeline.',
	},
	'pipelineStages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a stage by its identifier for a given tenant.',
	},
	'pipelineStages.get': {
		riskLevel: 'read',
		description: 'Fetches a stage of a deal pipeline.',
	},
	'pipelineStages.list': {
		riskLevel: 'read',
		description: 'Lists entities based on the provided ListCommand.',
	},
	'pipelineStages.listDeals': {
		riskLevel: 'read',
		description: 'Retrieves a list of deals for a specific stage.',
	},
	'pipelineStages.update': {
		riskLevel: 'write',
		description:
			'Renames a pipeline stage or moves it between two other stages. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'pipelines.bulkUpdateDeals': {
		riskLevel: 'destructive',
		description:
			"Updates a pipeline's deals in bulk. Changes the deals in `deal_ids`, or with `exclude_deal_ids_specified` every deal of the pipeline the filters match except those ids; an empty selection is refused before anything is sent.",
	},
	'pipelines.countDeals': {
		riskLevel: 'read',
		description: 'Retrieves the count of deals for a specific pipeline.',
	},
	'pipelines.create': {
		riskLevel: 'write',
		description: 'Creates a deal pipeline with its stages.',
	},
	'pipelines.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a deal pipeline; `new_stage_id` names the stage its deals move to.',
	},
	'pipelines.get': {
		riskLevel: 'read',
		description: 'Fetches a deal pipeline and its stages.',
	},
	'pipelines.getDisplayForm': {
		riskLevel: 'read',
		description: 'Retrieves a specific display form by a pipeline ID.',
	},
	'pipelines.getOutcomeLabels': {
		riskLevel: 'read',
		description: 'Gets the outcome labels for a pipeline.',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description: 'Lists entities based on the provided ListCommand.',
	},
	'pipelines.listDeals': {
		riskLevel: 'read',
		description: 'Retrieves the list of deals for a specific pipeline.',
	},
	'pipelines.listStages': {
		riskLevel: 'read',
		description: 'Retrieves a list of stages for a specific pipeline.',
	},
	'pipelines.listSummaries': {
		riskLevel: 'read',
		description: 'Retrieves a list of pipeline summaries.',
	},
	'pipelines.setOutcomeLabels': {
		riskLevel: 'write',
		description: 'Sets the outcome labels for a pipeline.',
	},
	'pipelines.update': {
		riskLevel: 'write',
		description:
			'Renames a deal pipeline. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'pipelines.updateDisplayForm': {
		riskLevel: 'write',
		description: 'Updates a display form.',
	},
	'productCategories.assignProducts': {
		riskLevel: 'destructive',
		description:
			'Updates the list of products assigned to a Product Category. **Note:** The full list of product IDs that should remain assigned must be provided; any IDs omitted are removed automatically. Products left out of `product_ids` are taken off the category.',
	},
	'productCategories.create': {
		riskLevel: 'write',
		description: 'Creates a new Product Category.',
	},
	'productCategories.createImage': {
		riskLevel: 'write',
		description:
			'Creates the product category image file and uploads it to the specified product category.',
	},
	'productCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified Product Category, its sub-categories, and removes products from it.',
	},
	'productCategories.deleteImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the image from the specified product category.',
	},
	'productCategories.get': {
		riskLevel: 'read',
		description: 'Gets a single Product Category.',
	},
	'productCategories.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Product Categories.',
	},
	'productCategories.listAssignedProducts': {
		riskLevel: 'read',
		description: 'Retrieves a list of Products assigned to Product Categories.',
	},
	'productCategories.update': {
		riskLevel: 'write',
		description:
			'Updates a single Product Category. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'productInterestBundles.create': {
		riskLevel: 'write',
		description: 'Creates a new Product Interest Bundle.',
	},
	'productInterestBundles.createInterest': {
		riskLevel: 'write',
		description: 'Creates a new Product Interest in an existing Bundle.',
	},
	'productInterestBundles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing Product Interest Bundle.',
	},
	'productInterestBundles.deleteInterest': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing Product Interest from an existing Bundle.',
	},
	'productInterestBundles.get': {
		riskLevel: 'read',
		description: 'Gets a single Product Interest Bundle.',
	},
	'productInterestBundles.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Product Interest Bundles.',
	},
	'productInterestBundles.update': {
		riskLevel: 'write',
		description:
			'Updates an existing Product Interest Bundle. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'productInterestBundles.updateInterest': {
		riskLevel: 'write',
		description:
			'Updates an existing Product Interest in an existing Bundle. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'products.adjustInventory': {
		riskLevel: 'write',
		description: 'Increase or decrease the quantity of the Product.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Creates a new product.',
	},
	'products.createImage': {
		riskLevel: 'write',
		description:
			'Creates the Product Image file and uploads it to the specified Product. With `legacy: true` the upload replaces the legacy cart image the product already has.',
	},
	'products.createOption': {
		riskLevel: 'write',
		description: 'Creates a new product option.',
	},
	'products.createOptionListItem': {
		riskLevel: 'write',
		description: 'Adds product option values to a product option of type LIST.',
	},
	'products.createSubscriptionPlan': {
		riskLevel: 'write',
		description: 'Creates a Subscription Plan.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a single product.',
	},
	'products.deleteImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the Product Image from the specified Product.',
	},
	'products.deleteOption': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a single product option.',
	},
	'products.deleteOptionListItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a single option value in a Product Option of type LIST.',
	},
	'products.deleteSubscriptionPlan': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Subscription Plan.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Gets a single Product.',
	},
	'products.getLegacyImageData': {
		riskLevel: 'read',
		description: "Retrieves the product's legacy image.",
	},
	'products.getOption': {
		riskLevel: 'read',
		description: 'Retrieves a Product Option.',
	},
	'products.getSubscriptionPlan': {
		riskLevel: 'read',
		description: 'Retrieves a Subscription Plan.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of Products.',
	},
	'products.listOptions': {
		riskLevel: 'read',
		description: 'Retrieves all options of a Product.',
	},
	'products.listSubscriptionPlans': {
		riskLevel: 'read',
		description: 'Retrieves a list of Subscription Plans.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Updates a product. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'products.updateOption': {
		riskLevel: 'write',
		description:
			'Updates a product option. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'products.updateOptionListItem': {
		riskLevel: 'write',
		description:
			'Updates a single product option value. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'products.updateSubscriptionPlan': {
		riskLevel: 'write',
		description:
			'Updates a Subscription Plan. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'referrals.create': {
		riskLevel: 'write',
		description:
			'Creates a new referral partner referral on the provided contact.',
	},
	'referrals.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all referrals with optional filtering and sorting.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about a Report as defined in the application (identified as Saved Search) Keap marks this route deprecated.',
	},
	'reports.getModel': {
		riskLevel: 'read',
		description:
			'Retrieves the list of fields available for a Report (Saved Search). The returned field `name` values can be used in the `fields` parameter when running the report.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Reports as defined in the application (identified as Saved Search) Keap marks this route deprecated.',
	},
	'reports.run': {
		riskLevel: 'read',
		description:
			'Runs a report as defined in the application (identified as Saved Search) Keap marks this route deprecated.',
	},
	'sales.listPayments': {
		riskLevel: 'read',
		description: 'Retrieves a list of payments.',
	},
	'sales.listTransactions': {
		riskLevel: 'read',
		description: 'Retrieves a list of sales transactions.',
	},
	'sales.setDefaultMerchant': {
		riskLevel: 'destructive',
		description:
			"Sets the specified Merchant Account as the default Merchant Account. Sets which merchant account takes the app's card payments.",
	},
	'settings.getApplicationConfiguration': {
		riskLevel: 'read',
		description: 'Get configuration values for the application instance.',
	},
	'settings.getContactOptionTypes': {
		riskLevel: 'read',
		description: 'Gets a list of Contact Option types.',
	},
	'settings.isApplicationEnabled': {
		riskLevel: 'read',
		description: 'Check if the application is enabled or not.',
	},
	'shipping.listMethods': {
		riskLevel: 'read',
		description: 'Retrieves a list of Shipping methods.',
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancels the specified subscription. Stops the subscription's billing.",
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a subscription with the specified product and product subscription id. Bills the contact for the plan on its schedule, charging the payment method when `auto_charge` is on.',
	},
	'subscriptions.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Subscription object.',
	},
	'subscriptions.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Subscription record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab.",
	},
	'subscriptions.createCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Creates a new custom field tab for the Subscription record type.',
	},
	'subscriptions.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom field from the Subscription object.',
	},
	'subscriptions.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields.',
	},
	'subscriptions.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieves a single subscription.',
	},
	'subscriptions.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Subscription record type.',
	},
	'subscriptions.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Subscription record type.',
	},
	'subscriptions.getModel': {
		riskLevel: 'read',
		description: 'Get the custom fields for the Subscription object.',
	},
	'subscriptions.invoice': {
		riskLevel: 'destructive',
		description:
			'Generates invoices from all cycles of a subscription that are due. Returns the most recently billed invoice. Bills every cycle of the subscription that is due.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of subscriptions using the specified search criteria.',
	},
	'subscriptions.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Subscription record type. Optionally filter by tab_id to scope to a specific tab.',
	},
	'subscriptions.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Subscription record type.',
	},
	'subscriptions.update': {
		riskLevel: 'write',
		description:
			'Updates a Subscription. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'subscriptions.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Subscription object. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'subscriptions.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'subscriptions.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'tags.applyToContacts': {
		riskLevel: 'destructive',
		description:
			'Applies a Tag to a list of Contacts. A tag can start automations and campaign goals for each contact, which can send automated emails.',
	},
	'tags.countContacts': {
		riskLevel: 'read',
		description:
			'Returns the total number of contacts associated with the given tag.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Creates a tag with a name, description and category.',
	},
	'tags.createCategory': {
		riskLevel: 'write',
		description: 'Creates a new Tag Category.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a tag and takes it off every contact that has it.',
	},
	'tags.deleteCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Tag Category.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Retrieves information about the specified Tag.',
	},
	'tags.getCategory': {
		riskLevel: 'read',
		description: 'Returns information about the specified Tag Category.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Tags defined in the application To search for `null` or empty fields use `filter==NONE`.',
	},
	'tags.listCategories': {
		riskLevel: 'read',
		description:
			'Retrieves a list of defined Tag Categories To search for `null` or empty fields use `filter==NONE`.',
	},
	'tags.listCompanies': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Companies that have the given Tag applied. To search for `null` or empty fields use `filter==NONE`.',
	},
	'tags.listContactAssociations': {
		riskLevel: 'read',
		description:
			'Bulk-retrieves tag-contact associations across multiple tags in a single request. Use the `-` wildcard in place of a single tag id and pass the tag IDs in the `filter`. Returns lightweight association tuples (`contact_id`, `tag_id`, `applied_at`) — not full contact or tag entities. Results are cursor-paginated via `page_token`. **Filters** (`filter=key==value`, semicolon-separated; `tag_ids` is required): - `tag_ids` — **required**; comma-separated tag IDs, max 100 (e.g. `tag_ids==101,102,103`) - `since_applied_time` — optional; ISO-8601 datetime; associations applied at/after this time - `until_applied_time` — optional; ISO-8601 datetime; associations applied at/before this time Results are scoped to the contacts the caller is permitted to see. Example: `GET /rest/v2/tags/-/contacts?filter=tag_ids==101,102;since_applied_time==2024-06-01T00:00:00Z`.',
	},
	'tags.listContacts': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Contacts with the specified Tag To search for `null` or empty fields use `filter==NONE`.',
	},
	'tags.removeFromContacts': {
		riskLevel: 'write',
		description: 'Removes a Tag from a list of Contacts.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Updates a Tag with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'tags.updateCategory': {
		riskLevel: 'write',
		description:
			'Updates a Tag Category with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'taskAppointments.list': {
		riskLevel: 'read',
		description: 'Retrieves a paginated list of Task Appointments.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Creates a new task as the authenticated user.',
	},
	'tasks.createCustomField': {
		riskLevel: 'write',
		description:
			'Creates a custom field of the specified type and options to the Task object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.createCustomFieldGroup': {
		riskLevel: 'write',
		description:
			"Creates a new custom field group for the Task record type. If `tab_id` is omitted, the group is added to the default 'Custom Fields' tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.",
	},
	'tasks.createCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Creates a new custom field tab for the Task record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a single task.',
	},
	'tasks.deleteCustomField': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Custom Field from the Task object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.deleteCustomFieldGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field group. Returns 409 Conflict if the group still contains custom fields. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.deleteCustomFieldTab': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field tab. Returns 409 Conflict if the tab still contains groups. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Retrieves a single task.',
	},
	'tasks.getCustomFieldGroup': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field group by id for the Task record type. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.getCustomFieldTab': {
		riskLevel: 'read',
		description:
			'Retrieves a single custom field tab by id for the Task record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.getModel': {
		riskLevel: 'read',
		description:
			'Get the custom fields for the Task object Note: Custom Fields for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of tasks based on the provided filter. Tasks which are not assigned to a User may be queried with user_id==UNASSIGNED.',
	},
	'tasks.listCustomFieldGroups': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field groups for the Task record type. Optionally filter by tab_id to scope to a specific tab. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.listCustomFieldTabs': {
		riskLevel: 'read',
		description:
			'Retrieves a list of custom field tabs for the Task record type. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Updates a task with only the values provided in the request. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'tasks.updateCustomField': {
		riskLevel: 'write',
		description:
			'Updates a custom field of the specified type and options to the Task object. Note: Custom Fields for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'tasks.updateCustomFieldGroup': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field group. Only fields listed in `update_mask` are applied. Note: Custom Field Groups for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'tasks.updateCustomFieldTab': {
		riskLevel: 'write',
		description:
			'Updates an existing custom field tab. Only fields listed in `update_mask` are applied. Note: Custom Field Tabs for Tasks, Classic Appointments and Notes are combined. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped").',
	},
	'userGroups.get': {
		riskLevel: 'read',
		description: 'Retrieves a single user group by its ID.',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of all user groups in the application.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new user record. NB: Users will be invited to the application and remain in the "Invited" status until the user accepts the invite. "Inactive" users will not take up a user license. Invites the person to sign in to the Keap app; the invite email goes out at once.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieves a specific User.',
	},
	'users.getSignature': {
		riskLevel: 'read',
		description:
			"Retrieves a HTML snippet that contains the user's email signature.",
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of users.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Updates information on a specific User. The job title is the `title` field, and `job_title` in `update_mask`. Name the fields you change in `update_mask`; a list field named there is replaced as a whole (Keap: "If set, only the provided properties will be updated and others will be skipped"). Changes a user\'s name, email, address and phone details.',
	},
	'webforms.getHtml': {
		riskLevel: 'read',
		description: "Fetches a web form's HTML.",
	},
	'webforms.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of webforms.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof keapEndpointsNested>;
