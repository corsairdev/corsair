// Generated with endpoints/operation-types.ts from Clover's OpenAPI spec:
// one entry per operation in clover-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { cloverSchemaEntry } from './openapi-schema';
import { createCloverOperation as op } from './operations';

export const cloverEndpointsNested = {
	activate: {
		create: op('activate.create'),
	},
	address: {
		get: op('address.get'),
	},
	atomicOrders: {
		createCheckouts: op('atomicOrders.createCheckouts'),
		createOrders: op('atomicOrders.createOrders'),
	},
	attributes: {
		create: op('attributes.create'),
		createOptions: op('attributes.createOptions'),
		delete: op('attributes.delete'),
		deleteOption: op('attributes.deleteOption'),
		get: op('attributes.get'),
		getOption: op('attributes.getOption'),
		list: op('attributes.list'),
		listOptions: op('attributes.listOptions'),
		update: op('attributes.update'),
		updateOption: op('attributes.updateOption'),
	},
	authorizations: {
		create: op('authorizations.create'),
		delete: op('authorizations.delete'),
		get: op('authorizations.get'),
		list: op('authorizations.list'),
		update: op('authorizations.update'),
	},
	balanceInquiry: {
		create: op('balanceInquiry.create'),
	},
	bulkItems: {
		create: op('bulkItems.create'),
		update: op('bulkItems.update'),
	},
	cashEvents: {
		list: op('cashEvents.list'),
	},
	cashout: {
		create: op('cashout.create'),
	},
	categories: {
		create: op('categories.create'),
		createBulkSortOrders: op('categories.createBulkSortOrders'),
		createSubCategories: op('categories.createSubCategories'),
		delete: op('categories.delete'),
		deleteMany: op('categories.deleteMany'),
		deleteSubcategory: op('categories.deleteSubcategory'),
		get: op('categories.get'),
		getCategoryDetailsWithSubcategories: op(
			'categories.getCategoryDetailsWithSubcategories',
		),
		list: op('categories.list'),
		listItems: op('categories.listItems'),
		update: op('categories.update'),
		updateSubCategorie: op('categories.updateSubCategorie'),
	},
	categoryItems: {
		create: op('categoryItems.create'),
	},
	charges: {
		capture: op('charges.capture'),
		create: op('charges.create'),
		get: op('charges.get'),
		list: op('charges.list'),
	},
	checkoutCustomers: {
		create: op('checkoutCustomers.create'),
		deleteSource: op('checkoutCustomers.deleteSource'),
		update: op('checkoutCustomers.update'),
	},
	checkoutOrders: {
		create: op('checkoutOrders.create'),
		createReturns: op('checkoutOrders.createReturns'),
		get: op('checkoutOrders.get'),
		list: op('checkoutOrders.list'),
		pay: op('checkoutOrders.pay'),
	},
	checkouts: {
		create: op('checkouts.create'),
	},
	creditRefunds: {
		get: op('creditRefunds.get'),
		list: op('creditRefunds.list'),
	},
	customers: {
		create: op('customers.create'),
		createAddresses: op('customers.createAddresses'),
		createCards: op('customers.createCards'),
		createEmailAddresses: op('customers.createEmailAddresses'),
		createMetadata: op('customers.createMetadata'),
		createPhoneNumbers: op('customers.createPhoneNumbers'),
		delete: op('customers.delete'),
		deleteAddress: op('customers.deleteAddress'),
		deleteCard: op('customers.deleteCard'),
		deleteEmailAddresse: op('customers.deleteEmailAddresse'),
		deletePhoneNumber: op('customers.deletePhoneNumber'),
		exportCsv: op('customers.exportCsv'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
		updateAddress: op('customers.updateAddress'),
		updateCard: op('customers.updateCard'),
		updateEmailAddresse: op('customers.updateEmailAddresse'),
		updatePhoneNumber: op('customers.updatePhoneNumber'),
	},
	devices: {
		get: op('devices.get'),
		list: op('devices.list'),
		listCashEvents: op('devices.listCashEvents'),
	},
	discounts: {
		create: op('discounts.create'),
		delete: op('discounts.delete'),
		get: op('discounts.get'),
		list: op('discounts.list'),
		update: op('discounts.update'),
	},
	employees: {
		create: op('employees.create'),
		createShifts: op('employees.createShifts'),
		delete: op('employees.delete'),
		deleteShift: op('employees.deleteShift'),
		get: op('employees.get'),
		getShift: op('employees.getShift'),
		list: op('employees.list'),
		listCashEvents: op('employees.listCashEvents'),
		listOrders: op('employees.listOrders'),
		listPayments: op('employees.listPayments'),
		listShifts: op('employees.listShifts'),
		update: op('employees.update'),
		updateShift: op('employees.updateShift'),
	},
	gateway: {
		get: op('gateway.get'),
	},
	itemGroups: {
		create: op('itemGroups.create'),
		delete: op('itemGroups.delete'),
		get: op('itemGroups.get'),
		list: op('itemGroups.list'),
		update: op('itemGroups.update'),
	},
	itemModifierGroups: {
		create: op('itemModifierGroups.create'),
	},
	itemStocks: {
		delete: op('itemStocks.delete'),
		get: op('itemStocks.get'),
		list: op('itemStocks.list'),
		update: op('itemStocks.update'),
		updateItemStock: op('itemStocks.updateItemStock'),
	},
	items: {
		create: op('items.create'),
		delete: op('items.delete'),
		deleteMany: op('items.deleteMany'),
		get: op('items.get'),
		getItem: op('items.getItem'),
		getTags: op('items.getTags'),
		list: op('items.list'),
		listCategories: op('items.listCategories'),
		listWithoutRevenueClass: op('items.listWithoutRevenueClass'),
		update: op('items.update'),
	},
	merchants: {
		get: op('merchants.get'),
		update: op('merchants.update'),
	},
	modifierGroupSortOrders: {
		create: op('modifierGroupSortOrders.create'),
	},
	modifierGroups: {
		create: op('modifierGroups.create'),
		createModifiers: op('modifierGroups.createModifiers'),
		delete: op('modifierGroups.delete'),
		deleteMany: op('modifierGroups.deleteMany'),
		deleteModifier: op('modifierGroups.deleteModifier'),
		get: op('modifierGroups.get'),
		getModifier: op('modifierGroups.getModifier'),
		list: op('modifierGroups.list'),
		listItems: op('modifierGroups.listItems'),
		listModifiers: op('modifierGroups.listModifiers'),
		update: op('modifierGroups.update'),
		updateLayoutAdd: op('modifierGroups.updateLayoutAdd'),
		updateLayoutRemove: op('modifierGroups.updateLayoutRemove'),
		updateModifier: op('modifierGroups.updateModifier'),
	},
	modifiers: {
		list: op('modifiers.list'),
	},
	openingHours: {
		create: op('openingHours.create'),
		delete: op('openingHours.delete'),
		get: op('openingHours.get'),
		list: op('openingHours.list'),
		update: op('openingHours.update'),
	},
	optionItems: {
		create: op('optionItems.create'),
	},
	options: {
		list: op('options.list'),
	},
	orderTypeCategories: {
		create: op('orderTypeCategories.create'),
	},
	orderTypes: {
		create: op('orderTypes.create'),
		delete: op('orderTypes.delete'),
		get: op('orderTypes.get'),
		list: op('orderTypes.list'),
		listSystem: op('orderTypes.listSystem'),
		update: op('orderTypes.update'),
	},
	orders: {
		create: op('orders.create'),
		createBulkLineItems: op('orders.createBulkLineItems'),
		createDiscounts: op('orders.createDiscounts'),
		createLineItemDiscount: op('orders.createLineItemDiscount'),
		createLineItems: op('orders.createLineItems'),
		createModifications: op('orders.createModifications'),
		createPayments: op('orders.createPayments'),
		createServiceCharge: op('orders.createServiceCharge'),
		createVoidedLineItems: op('orders.createVoidedLineItems'),
		delete: op('orders.delete'),
		deleteAllLineItems: op('orders.deleteAllLineItems'),
		deleteDiscount: op('orders.deleteDiscount'),
		deleteLineItem: op('orders.deleteLineItem'),
		deleteModification: op('orders.deleteModification'),
		deleteServiceCharge: op('orders.deleteServiceCharge'),
		get: op('orders.get'),
		getLineItem: op('orders.getLineItem'),
		list: op('orders.list'),
		listDiscounts: op('orders.listDiscounts'),
		listLineItems: op('orders.listLineItems'),
		listPayments: op('orders.listPayments'),
		removeOrderDiscount: op('orders.removeOrderDiscount'),
		update: op('orders.update'),
		updateExchange: op('orders.updateExchange'),
		updateLineItem: op('orders.updateLineItem'),
	},
	payments: {
		get: op('payments.get'),
		list: op('payments.list'),
		update: op('payments.update'),
	},
	plans: {
		create: op('plans.create'),
		createSubscriptions: op('plans.createSubscriptions'),
		delete: op('plans.delete'),
		get: op('plans.get'),
		getSubscriptions: op('plans.getSubscriptions'),
		list: op('plans.list'),
		update: op('plans.update'),
	},
	printEvents: {
		create: op('printEvents.create'),
		get: op('printEvents.get'),
	},
	properties: {
		create: op('properties.create'),
		get: op('properties.get'),
	},
	refunds: {
		create: op('refunds.create'),
		get: op('refunds.get'),
		getRefund: op('refunds.getRefund'),
		getRefunds: op('refunds.getRefunds'),
		list: op('refunds.list'),
	},
	reload: {
		create: op('reload.create'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	serviceCharge: {
		get: op('serviceCharge.get'),
	},
	shifts: {
		exportCsv: op('shifts.exportCsv'),
		get: op('shifts.get'),
		list: op('shifts.list'),
	},
	subscriptions: {
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	tags: {
		create: op('tags.create'),
		createTag: op('tags.createTag'),
		delete: op('tags.delete'),
		deleteMany: op('tags.deleteMany'),
		get: op('tags.get'),
		getTags: op('tags.getTags'),
		list: op('tags.list'),
		listItems: op('tags.listItems'),
		update: op('tags.update'),
	},
	taxRateItems: {
		create: op('taxRateItems.create'),
	},
	taxRates: {
		create: op('taxRates.create'),
		delete: op('taxRates.delete'),
		get: op('taxRates.get'),
		getItems: op('taxRates.getItems'),
		list: op('taxRates.list'),
		update: op('taxRates.update'),
	},
	taxRules: {
		get: op('taxRules.get'),
		list: op('taxRules.list'),
	},
	tenders: {
		create: op('tenders.create'),
		delete: op('tenders.delete'),
		get: op('tenders.get'),
		list: op('tenders.list'),
		update: op('tenders.update'),
	},
	tipSuggestions: {
		get: op('tipSuggestions.get'),
		list: op('tipSuggestions.list'),
		update: op('tipSuggestions.update'),
	},
	voidedLineItems: {
		getTotals: op('voidedLineItems.getTotals'),
	},
} as const;

export const cloverEndpointSchemas = {
	'activate.create': cloverSchemaEntry('activate.create'),
	'address.get': cloverSchemaEntry('address.get'),
	'atomicOrders.createCheckouts': cloverSchemaEntry(
		'atomicOrders.createCheckouts',
	),
	'atomicOrders.createOrders': cloverSchemaEntry('atomicOrders.createOrders'),
	'attributes.create': cloverSchemaEntry('attributes.create'),
	'attributes.createOptions': cloverSchemaEntry('attributes.createOptions'),
	'attributes.delete': cloverSchemaEntry('attributes.delete'),
	'attributes.deleteOption': cloverSchemaEntry('attributes.deleteOption'),
	'attributes.get': cloverSchemaEntry('attributes.get'),
	'attributes.getOption': cloverSchemaEntry('attributes.getOption'),
	'attributes.list': cloverSchemaEntry('attributes.list'),
	'attributes.listOptions': cloverSchemaEntry('attributes.listOptions'),
	'attributes.update': cloverSchemaEntry('attributes.update'),
	'attributes.updateOption': cloverSchemaEntry('attributes.updateOption'),
	'authorizations.create': cloverSchemaEntry('authorizations.create'),
	'authorizations.delete': cloverSchemaEntry('authorizations.delete'),
	'authorizations.get': cloverSchemaEntry('authorizations.get'),
	'authorizations.list': cloverSchemaEntry('authorizations.list'),
	'authorizations.update': cloverSchemaEntry('authorizations.update'),
	'balanceInquiry.create': cloverSchemaEntry('balanceInquiry.create'),
	'bulkItems.create': cloverSchemaEntry('bulkItems.create'),
	'bulkItems.update': cloverSchemaEntry('bulkItems.update'),
	'cashEvents.list': cloverSchemaEntry('cashEvents.list'),
	'cashout.create': cloverSchemaEntry('cashout.create'),
	'categories.create': cloverSchemaEntry('categories.create'),
	'categories.createBulkSortOrders': cloverSchemaEntry(
		'categories.createBulkSortOrders',
	),
	'categories.createSubCategories': cloverSchemaEntry(
		'categories.createSubCategories',
	),
	'categories.delete': cloverSchemaEntry('categories.delete'),
	'categories.deleteMany': cloverSchemaEntry('categories.deleteMany'),
	'categories.deleteSubcategory': cloverSchemaEntry(
		'categories.deleteSubcategory',
	),
	'categories.get': cloverSchemaEntry('categories.get'),
	'categories.getCategoryDetailsWithSubcategories': cloverSchemaEntry(
		'categories.getCategoryDetailsWithSubcategories',
	),
	'categories.list': cloverSchemaEntry('categories.list'),
	'categories.listItems': cloverSchemaEntry('categories.listItems'),
	'categories.update': cloverSchemaEntry('categories.update'),
	'categories.updateSubCategorie': cloverSchemaEntry(
		'categories.updateSubCategorie',
	),
	'categoryItems.create': cloverSchemaEntry('categoryItems.create'),
	'charges.capture': cloverSchemaEntry('charges.capture'),
	'charges.create': cloverSchemaEntry('charges.create'),
	'charges.get': cloverSchemaEntry('charges.get'),
	'charges.list': cloverSchemaEntry('charges.list'),
	'checkoutCustomers.create': cloverSchemaEntry('checkoutCustomers.create'),
	'checkoutCustomers.deleteSource': cloverSchemaEntry(
		'checkoutCustomers.deleteSource',
	),
	'checkoutCustomers.update': cloverSchemaEntry('checkoutCustomers.update'),
	'checkoutOrders.create': cloverSchemaEntry('checkoutOrders.create'),
	'checkoutOrders.createReturns': cloverSchemaEntry(
		'checkoutOrders.createReturns',
	),
	'checkoutOrders.get': cloverSchemaEntry('checkoutOrders.get'),
	'checkoutOrders.list': cloverSchemaEntry('checkoutOrders.list'),
	'checkoutOrders.pay': cloverSchemaEntry('checkoutOrders.pay'),
	'checkouts.create': cloverSchemaEntry('checkouts.create'),
	'creditRefunds.get': cloverSchemaEntry('creditRefunds.get'),
	'creditRefunds.list': cloverSchemaEntry('creditRefunds.list'),
	'customers.create': cloverSchemaEntry('customers.create'),
	'customers.createAddresses': cloverSchemaEntry('customers.createAddresses'),
	'customers.createCards': cloverSchemaEntry('customers.createCards'),
	'customers.createEmailAddresses': cloverSchemaEntry(
		'customers.createEmailAddresses',
	),
	'customers.createMetadata': cloverSchemaEntry('customers.createMetadata'),
	'customers.createPhoneNumbers': cloverSchemaEntry(
		'customers.createPhoneNumbers',
	),
	'customers.delete': cloverSchemaEntry('customers.delete'),
	'customers.deleteAddress': cloverSchemaEntry('customers.deleteAddress'),
	'customers.deleteCard': cloverSchemaEntry('customers.deleteCard'),
	'customers.deleteEmailAddresse': cloverSchemaEntry(
		'customers.deleteEmailAddresse',
	),
	'customers.deletePhoneNumber': cloverSchemaEntry(
		'customers.deletePhoneNumber',
	),
	'customers.exportCsv': cloverSchemaEntry('customers.exportCsv'),
	'customers.get': cloverSchemaEntry('customers.get'),
	'customers.list': cloverSchemaEntry('customers.list'),
	'customers.update': cloverSchemaEntry('customers.update'),
	'customers.updateAddress': cloverSchemaEntry('customers.updateAddress'),
	'customers.updateCard': cloverSchemaEntry('customers.updateCard'),
	'customers.updateEmailAddresse': cloverSchemaEntry(
		'customers.updateEmailAddresse',
	),
	'customers.updatePhoneNumber': cloverSchemaEntry(
		'customers.updatePhoneNumber',
	),
	'devices.get': cloverSchemaEntry('devices.get'),
	'devices.list': cloverSchemaEntry('devices.list'),
	'devices.listCashEvents': cloverSchemaEntry('devices.listCashEvents'),
	'discounts.create': cloverSchemaEntry('discounts.create'),
	'discounts.delete': cloverSchemaEntry('discounts.delete'),
	'discounts.get': cloverSchemaEntry('discounts.get'),
	'discounts.list': cloverSchemaEntry('discounts.list'),
	'discounts.update': cloverSchemaEntry('discounts.update'),
	'employees.create': cloverSchemaEntry('employees.create'),
	'employees.createShifts': cloverSchemaEntry('employees.createShifts'),
	'employees.delete': cloverSchemaEntry('employees.delete'),
	'employees.deleteShift': cloverSchemaEntry('employees.deleteShift'),
	'employees.get': cloverSchemaEntry('employees.get'),
	'employees.getShift': cloverSchemaEntry('employees.getShift'),
	'employees.list': cloverSchemaEntry('employees.list'),
	'employees.listCashEvents': cloverSchemaEntry('employees.listCashEvents'),
	'employees.listOrders': cloverSchemaEntry('employees.listOrders'),
	'employees.listPayments': cloverSchemaEntry('employees.listPayments'),
	'employees.listShifts': cloverSchemaEntry('employees.listShifts'),
	'employees.update': cloverSchemaEntry('employees.update'),
	'employees.updateShift': cloverSchemaEntry('employees.updateShift'),
	'gateway.get': cloverSchemaEntry('gateway.get'),
	'itemGroups.create': cloverSchemaEntry('itemGroups.create'),
	'itemGroups.delete': cloverSchemaEntry('itemGroups.delete'),
	'itemGroups.get': cloverSchemaEntry('itemGroups.get'),
	'itemGroups.list': cloverSchemaEntry('itemGroups.list'),
	'itemGroups.update': cloverSchemaEntry('itemGroups.update'),
	'itemModifierGroups.create': cloverSchemaEntry('itemModifierGroups.create'),
	'itemStocks.delete': cloverSchemaEntry('itemStocks.delete'),
	'itemStocks.get': cloverSchemaEntry('itemStocks.get'),
	'itemStocks.list': cloverSchemaEntry('itemStocks.list'),
	'itemStocks.update': cloverSchemaEntry('itemStocks.update'),
	'itemStocks.updateItemStock': cloverSchemaEntry('itemStocks.updateItemStock'),
	'items.create': cloverSchemaEntry('items.create'),
	'items.delete': cloverSchemaEntry('items.delete'),
	'items.deleteMany': cloverSchemaEntry('items.deleteMany'),
	'items.get': cloverSchemaEntry('items.get'),
	'items.getItem': cloverSchemaEntry('items.getItem'),
	'items.getTags': cloverSchemaEntry('items.getTags'),
	'items.list': cloverSchemaEntry('items.list'),
	'items.listCategories': cloverSchemaEntry('items.listCategories'),
	'items.listWithoutRevenueClass': cloverSchemaEntry(
		'items.listWithoutRevenueClass',
	),
	'items.update': cloverSchemaEntry('items.update'),
	'merchants.get': cloverSchemaEntry('merchants.get'),
	'merchants.update': cloverSchemaEntry('merchants.update'),
	'modifierGroupSortOrders.create': cloverSchemaEntry(
		'modifierGroupSortOrders.create',
	),
	'modifierGroups.create': cloverSchemaEntry('modifierGroups.create'),
	'modifierGroups.createModifiers': cloverSchemaEntry(
		'modifierGroups.createModifiers',
	),
	'modifierGroups.delete': cloverSchemaEntry('modifierGroups.delete'),
	'modifierGroups.deleteMany': cloverSchemaEntry('modifierGroups.deleteMany'),
	'modifierGroups.deleteModifier': cloverSchemaEntry(
		'modifierGroups.deleteModifier',
	),
	'modifierGroups.get': cloverSchemaEntry('modifierGroups.get'),
	'modifierGroups.getModifier': cloverSchemaEntry('modifierGroups.getModifier'),
	'modifierGroups.list': cloverSchemaEntry('modifierGroups.list'),
	'modifierGroups.listItems': cloverSchemaEntry('modifierGroups.listItems'),
	'modifierGroups.listModifiers': cloverSchemaEntry(
		'modifierGroups.listModifiers',
	),
	'modifierGroups.update': cloverSchemaEntry('modifierGroups.update'),
	'modifierGroups.updateLayoutAdd': cloverSchemaEntry(
		'modifierGroups.updateLayoutAdd',
	),
	'modifierGroups.updateLayoutRemove': cloverSchemaEntry(
		'modifierGroups.updateLayoutRemove',
	),
	'modifierGroups.updateModifier': cloverSchemaEntry(
		'modifierGroups.updateModifier',
	),
	'modifiers.list': cloverSchemaEntry('modifiers.list'),
	'openingHours.create': cloverSchemaEntry('openingHours.create'),
	'openingHours.delete': cloverSchemaEntry('openingHours.delete'),
	'openingHours.get': cloverSchemaEntry('openingHours.get'),
	'openingHours.list': cloverSchemaEntry('openingHours.list'),
	'openingHours.update': cloverSchemaEntry('openingHours.update'),
	'optionItems.create': cloverSchemaEntry('optionItems.create'),
	'options.list': cloverSchemaEntry('options.list'),
	'orderTypeCategories.create': cloverSchemaEntry('orderTypeCategories.create'),
	'orderTypes.create': cloverSchemaEntry('orderTypes.create'),
	'orderTypes.delete': cloverSchemaEntry('orderTypes.delete'),
	'orderTypes.get': cloverSchemaEntry('orderTypes.get'),
	'orderTypes.list': cloverSchemaEntry('orderTypes.list'),
	'orderTypes.listSystem': cloverSchemaEntry('orderTypes.listSystem'),
	'orderTypes.update': cloverSchemaEntry('orderTypes.update'),
	'orders.create': cloverSchemaEntry('orders.create'),
	'orders.createBulkLineItems': cloverSchemaEntry('orders.createBulkLineItems'),
	'orders.createDiscounts': cloverSchemaEntry('orders.createDiscounts'),
	'orders.createLineItemDiscount': cloverSchemaEntry(
		'orders.createLineItemDiscount',
	),
	'orders.createLineItems': cloverSchemaEntry('orders.createLineItems'),
	'orders.createModifications': cloverSchemaEntry('orders.createModifications'),
	'orders.createPayments': cloverSchemaEntry('orders.createPayments'),
	'orders.createServiceCharge': cloverSchemaEntry('orders.createServiceCharge'),
	'orders.createVoidedLineItems': cloverSchemaEntry(
		'orders.createVoidedLineItems',
	),
	'orders.delete': cloverSchemaEntry('orders.delete'),
	'orders.deleteAllLineItems': cloverSchemaEntry('orders.deleteAllLineItems'),
	'orders.deleteDiscount': cloverSchemaEntry('orders.deleteDiscount'),
	'orders.deleteLineItem': cloverSchemaEntry('orders.deleteLineItem'),
	'orders.deleteModification': cloverSchemaEntry('orders.deleteModification'),
	'orders.deleteServiceCharge': cloverSchemaEntry('orders.deleteServiceCharge'),
	'orders.get': cloverSchemaEntry('orders.get'),
	'orders.getLineItem': cloverSchemaEntry('orders.getLineItem'),
	'orders.list': cloverSchemaEntry('orders.list'),
	'orders.listDiscounts': cloverSchemaEntry('orders.listDiscounts'),
	'orders.listLineItems': cloverSchemaEntry('orders.listLineItems'),
	'orders.listPayments': cloverSchemaEntry('orders.listPayments'),
	'orders.removeOrderDiscount': cloverSchemaEntry('orders.removeOrderDiscount'),
	'orders.update': cloverSchemaEntry('orders.update'),
	'orders.updateExchange': cloverSchemaEntry('orders.updateExchange'),
	'orders.updateLineItem': cloverSchemaEntry('orders.updateLineItem'),
	'payments.get': cloverSchemaEntry('payments.get'),
	'payments.list': cloverSchemaEntry('payments.list'),
	'payments.update': cloverSchemaEntry('payments.update'),
	'plans.create': cloverSchemaEntry('plans.create'),
	'plans.createSubscriptions': cloverSchemaEntry('plans.createSubscriptions'),
	'plans.delete': cloverSchemaEntry('plans.delete'),
	'plans.get': cloverSchemaEntry('plans.get'),
	'plans.getSubscriptions': cloverSchemaEntry('plans.getSubscriptions'),
	'plans.list': cloverSchemaEntry('plans.list'),
	'plans.update': cloverSchemaEntry('plans.update'),
	'printEvents.create': cloverSchemaEntry('printEvents.create'),
	'printEvents.get': cloverSchemaEntry('printEvents.get'),
	'properties.create': cloverSchemaEntry('properties.create'),
	'properties.get': cloverSchemaEntry('properties.get'),
	'refunds.create': cloverSchemaEntry('refunds.create'),
	'refunds.get': cloverSchemaEntry('refunds.get'),
	'refunds.getRefund': cloverSchemaEntry('refunds.getRefund'),
	'refunds.getRefunds': cloverSchemaEntry('refunds.getRefunds'),
	'refunds.list': cloverSchemaEntry('refunds.list'),
	'reload.create': cloverSchemaEntry('reload.create'),
	'roles.create': cloverSchemaEntry('roles.create'),
	'roles.delete': cloverSchemaEntry('roles.delete'),
	'roles.get': cloverSchemaEntry('roles.get'),
	'roles.list': cloverSchemaEntry('roles.list'),
	'roles.update': cloverSchemaEntry('roles.update'),
	'serviceCharge.get': cloverSchemaEntry('serviceCharge.get'),
	'shifts.exportCsv': cloverSchemaEntry('shifts.exportCsv'),
	'shifts.get': cloverSchemaEntry('shifts.get'),
	'shifts.list': cloverSchemaEntry('shifts.list'),
	'subscriptions.delete': cloverSchemaEntry('subscriptions.delete'),
	'subscriptions.get': cloverSchemaEntry('subscriptions.get'),
	'subscriptions.list': cloverSchemaEntry('subscriptions.list'),
	'subscriptions.update': cloverSchemaEntry('subscriptions.update'),
	'tags.create': cloverSchemaEntry('tags.create'),
	'tags.createTag': cloverSchemaEntry('tags.createTag'),
	'tags.delete': cloverSchemaEntry('tags.delete'),
	'tags.deleteMany': cloverSchemaEntry('tags.deleteMany'),
	'tags.get': cloverSchemaEntry('tags.get'),
	'tags.getTags': cloverSchemaEntry('tags.getTags'),
	'tags.list': cloverSchemaEntry('tags.list'),
	'tags.listItems': cloverSchemaEntry('tags.listItems'),
	'tags.update': cloverSchemaEntry('tags.update'),
	'taxRateItems.create': cloverSchemaEntry('taxRateItems.create'),
	'taxRates.create': cloverSchemaEntry('taxRates.create'),
	'taxRates.delete': cloverSchemaEntry('taxRates.delete'),
	'taxRates.get': cloverSchemaEntry('taxRates.get'),
	'taxRates.getItems': cloverSchemaEntry('taxRates.getItems'),
	'taxRates.list': cloverSchemaEntry('taxRates.list'),
	'taxRates.update': cloverSchemaEntry('taxRates.update'),
	'taxRules.get': cloverSchemaEntry('taxRules.get'),
	'taxRules.list': cloverSchemaEntry('taxRules.list'),
	'tenders.create': cloverSchemaEntry('tenders.create'),
	'tenders.delete': cloverSchemaEntry('tenders.delete'),
	'tenders.get': cloverSchemaEntry('tenders.get'),
	'tenders.list': cloverSchemaEntry('tenders.list'),
	'tenders.update': cloverSchemaEntry('tenders.update'),
	'tipSuggestions.get': cloverSchemaEntry('tipSuggestions.get'),
	'tipSuggestions.list': cloverSchemaEntry('tipSuggestions.list'),
	'tipSuggestions.update': cloverSchemaEntry('tipSuggestions.update'),
	'voidedLineItems.getTotals': cloverSchemaEntry('voidedLineItems.getTotals'),
} satisfies RequiredPluginEndpointSchemas<typeof cloverEndpointsNested>;

export const cloverEndpointMeta = {
	'activate.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create and activate physical and virtual gift card. Clover POST /v1/activate.',
	},
	'address.get': {
		riskLevel: 'read',
		description:
			"Get a merchant's address. Clover GET /v3/merchants/{mId}/address.",
	},
	'atomicOrders.createCheckouts': {
		riskLevel: 'write',
		description:
			'Checkout an atomic order. Clover POST /v3/merchants/{mId}/atomic_order/checkouts.',
	},
	'atomicOrders.createOrders': {
		riskLevel: 'write',
		description:
			'Create an atomic order. Clover POST /v3/merchants/{mId}/atomic_order/orders.',
	},
	'attributes.create': {
		riskLevel: 'write',
		description:
			'Create an attribute. Clover POST /v3/merchants/{mId}/attributes.',
	},
	'attributes.createOptions': {
		riskLevel: 'write',
		description:
			'Create an option. Clover POST /v3/merchants/{mId}/attributes/{attributeId}/options.',
	},
	'attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single attribute. Clover DELETE /v3/merchants/{mId}/attributes/{attributeId}.',
	},
	'attributes.deleteOption': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an option. Clover DELETE /v3/merchants/{mId}/attributes/{attributeId}/options/{optionId}.',
	},
	'attributes.get': {
		riskLevel: 'read',
		description:
			'Get a single attribute. Clover GET /v3/merchants/{mId}/attributes/{attributeId}.',
	},
	'attributes.getOption': {
		riskLevel: 'read',
		description:
			'Get an attribute and option by ID. Clover GET /v3/merchants/{mId}/attributes/{attributeId}/options/{optionId}.',
	},
	'attributes.list': {
		riskLevel: 'read',
		description:
			'Get all attributes. Clover GET /v3/merchants/{mId}/attributes.',
	},
	'attributes.listOptions': {
		riskLevel: 'read',
		description:
			'Get all options for an attribute. Clover GET /v3/merchants/{mId}/attributes/{attributeId}/options.',
	},
	'attributes.update': {
		riskLevel: 'write',
		description:
			'Update a single attribute. Clover POST /v3/merchants/{mId}/attributes/{attributeId}.',
	},
	'attributes.updateOption': {
		riskLevel: 'write',
		description:
			'Update an option. Clover POST /v3/merchants/{mId}/attributes/{attributeId}/options/{optionId}.',
	},
	'authorizations.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create an authorization on a Payment. Clover POST /v3/merchants/{mId}/authorizations.',
	},
	'authorizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an authorization. Clover DELETE /v3/merchants/{mId}/authorizations/{authId}.',
	},
	'authorizations.get': {
		riskLevel: 'read',
		description:
			'Get a single authorization. Clover GET /v3/merchants/{mId}/authorizations/{authId}.',
	},
	'authorizations.list': {
		riskLevel: 'read',
		description:
			'Get all authorizations. Clover GET /v3/merchants/{mId}/authorizations.',
	},
	'authorizations.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update an authorization. Clover POST /v3/merchants/{mId}/authorizations/{authId}.',
	},
	'balanceInquiry.create': {
		riskLevel: 'read',
		description: 'Request gift card balance. Clover POST /v1/balance_inquiry.',
	},
	'bulkItems.create': {
		riskLevel: 'write',
		description:
			'Create multiple inventory items. Clover POST /v3/merchants/{mId}/bulk_items.',
	},
	'bulkItems.update': {
		riskLevel: 'write',
		description:
			'Update existing inventory items. Clover PUT /v3/merchants/{mId}/bulk_items.',
	},
	'cashEvents.list': {
		riskLevel: 'read',
		description:
			'Get all cash events. Clover GET /v3/merchants/{mId}/cash_events.',
	},
	'cashout.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Request cashout of gift card balance. Clover POST /v1/cashout.',
	},
	'categories.create': {
		riskLevel: 'write',
		description:
			'Create an item category. Clover POST /v3/merchants/{mId}/categories.',
	},
	'categories.createBulkSortOrders': {
		riskLevel: 'write',
		description:
			'Update the order for categories on the menu at a time, up to 1000 categories. Clover POST /v3/merchants/{mId}/categories/bulk_sort_orders.',
	},
	'categories.createSubCategories': {
		riskLevel: 'write',
		description:
			'Create a Subcategory. Clover POST /v3/merchants/{mId}/categories/{categoryId}/sub_categories.',
	},
	'categories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single item category. Clover DELETE /v3/merchants/{mId}/categories/{catId}.',
	},
	'categories.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete categories. Clover DELETE /v3/merchants/{mId}/categories.',
	},
	'categories.deleteSubcategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Subcategory. Clover DELETE /v3/merchants/{mId}/categories/{subcatid}.',
	},
	'categories.get': {
		riskLevel: 'read',
		description:
			'Get a category. Clover GET /v3/merchants/{mId}/categories/{catId}.',
	},
	'categories.getCategoryDetailsWithSubcategories': {
		riskLevel: 'read',
		description:
			'View subcategories in a category. Clover GET /v3/merchants/{mId}/categories/{categoryId}.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Get all categories. Clover GET /v3/merchants/{mId}/categories.',
	},
	'categories.listItems': {
		riskLevel: 'read',
		description:
			'Get all items in a single category. Clover GET /v3/merchants/{mId}/categories/{catId}/items.',
	},
	'categories.update': {
		riskLevel: 'write',
		description:
			'Update a category. Clover POST /v3/merchants/{mId}/categories/{catId}.',
	},
	'categories.updateSubCategorie': {
		riskLevel: 'write',
		description:
			'Update Subcategory Information. Clover PUT /v3/merchants/{mId}/categories/{categoryId}/sub_categories/{subcategoryId}.',
	},
	'categoryItems.create': {
		riskLevel: 'write',
		description:
			'Create or delete associations between items and categories. Clover POST /v3/merchants/{mId}/category_items.',
	},
	'charges.capture': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Capture a charge. Clover POST /v1/charges/{chargeId}/capture.',
	},
	'charges.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a charge. Clover POST /v1/charges.',
	},
	'charges.get': {
		riskLevel: 'read',
		description: 'Get a charge. Clover GET /v1/charges/{chargeId}.',
	},
	'charges.list': {
		riskLevel: 'read',
		description: 'Get charges. Clover GET /v1/charges.',
	},
	'checkoutCustomers.create': {
		riskLevel: 'write',
		description: 'Create a card-on-file customer. Clover POST /v1/customers.',
	},
	'checkoutCustomers.deleteSource': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a payment source. Clover DELETE /v1/customers/{customerId}/sources/{sourceId}.',
	},
	'checkoutCustomers.update': {
		riskLevel: 'write',
		description: 'Update a customer. Clover PUT /v1/customers/{customerId}.',
	},
	'checkoutOrders.create': {
		riskLevel: 'write',
		description: 'Create an order. Clover POST /v1/orders.',
	},
	'checkoutOrders.createReturns': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Return an order. Clover POST /v1/orders/{orderId}/returns.',
	},
	'checkoutOrders.get': {
		riskLevel: 'read',
		description: 'Get an order. Clover GET /v1/orders/{orderId}.',
	},
	'checkoutOrders.list': {
		riskLevel: 'read',
		description: 'Get orders. Clover GET /v1/orders.',
	},
	'checkoutOrders.pay': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Pay for an order. Clover POST /v1/orders/{orderId}/pay.',
	},
	'checkouts.create': {
		riskLevel: 'write',
		description:
			'Create checkout. Clover POST /invoicingcheckoutservice/v1/checkouts.',
	},
	'creditRefunds.get': {
		riskLevel: 'read',
		description:
			'Get a credit refund. Clover GET /v3/merchants/{mId}/credit_refunds/{crId}.',
	},
	'creditRefunds.list': {
		riskLevel: 'read',
		description:
			'Get a list of credit refunds. Clover GET /v3/merchants/{mId}/credit_refunds.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a customer. Clover POST /v3/merchants/{mId}/customers.',
	},
	'customers.createAddresses': {
		riskLevel: 'write',
		description:
			'Create an address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/addresses.',
	},
	'customers.createCards': {
		riskLevel: 'write',
		description:
			'Create a credit/debit card entry for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/cards.',
	},
	'customers.createEmailAddresses': {
		riskLevel: 'write',
		description:
			'Create an email address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/email_addresses.',
	},
	'customers.createMetadata': {
		riskLevel: 'write',
		description:
			'Create note, birthday, business name for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/metadata.',
	},
	'customers.createPhoneNumbers': {
		riskLevel: 'write',
		description:
			'Create a phone number for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/phone_numbers.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer. Clover DELETE /v3/merchants/{mId}/customers/{customerId}.',
	},
	'customers.deleteAddress': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer address. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/addresses/{addressId}.',
	},
	'customers.deleteCard': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer card. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/cards/{cardId}.',
	},
	'customers.deleteEmailAddresse': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer email address. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/email_addresses/{emailId}.',
	},
	'customers.deletePhoneNumber': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer phone number. Clover DELETE /v3/merchants/{mId}/customers/{customerId}/phone_numbers/{phoneId}.',
	},
	'customers.exportCsv': {
		riskLevel: 'read',
		description:
			'Get a list of customers in CSV format. Clover GET /v3/merchants/{mId}/customers.csv.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Get a single customer. Clover GET /v3/merchants/{mId}/customers/{customerId}.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'Get a list of customers. Clover GET /v3/merchants/{mId}/customers.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}.',
	},
	'customers.updateAddress': {
		riskLevel: 'write',
		description:
			'Update an address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/addresses/{addressId}.',
	},
	'customers.updateCard': {
		riskLevel: 'write',
		description:
			'Update a credit/debit card record for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/cards/{cardId}.',
	},
	'customers.updateEmailAddresse': {
		riskLevel: 'write',
		description:
			'Update an email address for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/email_addresses/{emailId}.',
	},
	'customers.updatePhoneNumber': {
		riskLevel: 'write',
		description:
			'Update a phone number for a customer. Clover POST /v3/merchants/{mId}/customers/{customerId}/phone_numbers/{phoneId}.',
	},
	'devices.get': {
		riskLevel: 'read',
		description:
			'Get a single device provisioned to a merchant. Clover GET /v3/merchants/{mId}/devices/{deviceId}.',
	},
	'devices.list': {
		riskLevel: 'read',
		description:
			'Get all devices provisioned to a merchant. Clover GET /v3/merchants/{mId}/devices.',
	},
	'devices.listCashEvents': {
		riskLevel: 'read',
		description:
			'Get all cash events for a device. Clover GET /v3/merchants/{mId}/devices/{deviceId}/cash_events.',
	},
	'discounts.create': {
		riskLevel: 'write',
		description:
			'Create a discount. Clover POST /v3/merchants/{mId}/discounts.',
	},
	'discounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a discount. Clover DELETE /v3/merchants/{mId}/discounts/{discountId}.',
	},
	'discounts.get': {
		riskLevel: 'read',
		description:
			'Get a single discount. Clover GET /v3/merchants/{mId}/discounts/{discountId}.',
	},
	'discounts.list': {
		riskLevel: 'read',
		description: 'Get all discounts. Clover GET /v3/merchants/{mId}/discounts.',
	},
	'discounts.update': {
		riskLevel: 'write',
		description:
			'Update an discount. Clover POST /v3/merchants/{mId}/discounts/{discountId}.',
	},
	'employees.create': {
		riskLevel: 'write',
		description:
			'Create an employee. Clover POST /v3/merchants/{mId}/employees.',
	},
	'employees.createShifts': {
		riskLevel: 'write',
		description:
			'Create shift for an employee. Clover POST /v3/merchants/{mId}/employees/{empId}/shifts.',
	},
	'employees.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an employee. Clover DELETE /v3/merchants/{mId}/employees/{empId}.',
	},
	'employees.deleteShift': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single shift. Clover DELETE /v3/merchants/{mId}/employees/{empId}/shifts/{shiftId}.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			'Get a single employee. Clover GET /v3/merchants/{mId}/employees/{empId}.',
	},
	'employees.getShift': {
		riskLevel: 'read',
		description:
			'Get a single shift. Clover GET /v3/merchants/{mId}/employees/{empId}/shifts/{shiftId}.',
	},
	'employees.list': {
		riskLevel: 'read',
		description: 'Get all employees. Clover GET /v3/merchants/{mId}/employees.',
	},
	'employees.listCashEvents': {
		riskLevel: 'read',
		description:
			'Get all cash events for an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/cash_events.',
	},
	'employees.listOrders': {
		riskLevel: 'read',
		description:
			'Get all orders for an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/orders.',
	},
	'employees.listPayments': {
		riskLevel: 'read',
		description:
			'Get all payments under an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/payments.',
	},
	'employees.listShifts': {
		riskLevel: 'read',
		description:
			'Get all shifts for an employee. Clover GET /v3/merchants/{mId}/employees/{empId}/shifts.',
	},
	'employees.update': {
		riskLevel: 'write',
		description:
			'Update an employee. Clover POST /v3/merchants/{mId}/employees/{empId}.',
	},
	'employees.updateShift': {
		riskLevel: 'write',
		description:
			'Update a single shift. Clover POST /v3/merchants/{mId}/employees/{empId}/shifts/{shiftId}.',
	},
	'gateway.get': {
		riskLevel: 'read',
		description:
			"Get a merchant's payment gateway configuration. Clover GET /v3/merchants/{mId}/gateway.",
	},
	'itemGroups.create': {
		riskLevel: 'write',
		description:
			'Create an item group. Clover POST /v3/merchants/{mId}/item_groups.',
	},
	'itemGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an item group. Clover DELETE /v3/merchants/{mId}/item_groups/{itemGroupId}.',
	},
	'itemGroups.get': {
		riskLevel: 'read',
		description:
			'Get a single item group. Clover GET /v3/merchants/{mId}/item_groups/{itemGroupId}.',
	},
	'itemGroups.list': {
		riskLevel: 'read',
		description:
			'Get all item groups. Clover GET /v3/merchants/{mId}/item_groups.',
	},
	'itemGroups.update': {
		riskLevel: 'write',
		description:
			'Update an item group. Clover POST /v3/merchants/{mId}/item_groups/{itemGroupId}.',
	},
	'itemModifierGroups.create': {
		riskLevel: 'write',
		description:
			'Create or delete associations between inventory items and modifier groups. Clover POST /v3/merchants/{mId}/item_modifier_groups.',
	},
	'itemStocks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the stock of an inventory item. Clover DELETE /v3/merchants/{mId}/item_stocks/{itemId}.',
	},
	'itemStocks.get': {
		riskLevel: 'read',
		description:
			'Get the stock of an inventory item. Clover GET /v3/merchants/{mId}/item_stocks/{itemId}.',
	},
	'itemStocks.list': {
		riskLevel: 'read',
		description:
			'Get the stock of all inventory items. Clover GET /v3/merchants/{mId}/item_stocks.',
	},
	'itemStocks.update': {
		riskLevel: 'write',
		description:
			'Create item stock. Clover POST /v3/merchants/{mId}/item_stocks/{itemId}.',
	},
	'itemStocks.updateItemStock': {
		riskLevel: 'write',
		description:
			'Update the stock of an inventory item. Clover PUT /v3/merchants/{mId}/item_stocks/{itemId}.',
	},
	'items.create': {
		riskLevel: 'write',
		description:
			'Create an inventory item. Clover POST /v3/merchants/{mId}/items.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an inventory item. Clover DELETE /v3/merchants/{mId}/items/{itemId}.',
	},
	'items.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete multiple inventory items. Clover DELETE /v3/merchants/{mId}/items.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'View items in a subcategory. Clover GET /v3/merchants/{mId}/items/{subcategoryitemId}.',
	},
	'items.getItem': {
		riskLevel: 'read',
		description:
			'Get a single inventory item. Clover GET /v3/merchants/{mId}/items/{itemId}.',
	},
	'items.getTags': {
		riskLevel: 'read',
		description:
			'Get tags for a single item. Clover GET /v3/merchants/{mId}/items/{itemId}/tags.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'Get all inventory items. Clover GET /v3/merchants/{mId}/items.',
	},
	'items.listCategories': {
		riskLevel: 'read',
		description:
			'Get all categories of a single item. Clover GET /v3/merchants/{mId}/items/{itemId}/categories.',
	},
	'items.listWithoutRevenueClass': {
		riskLevel: 'read',
		description:
			'Get all inventory without a revenue class. Clover GET /v3/merchants/{mId}/items_no_revenue_class.',
	},
	'items.update': {
		riskLevel: 'write',
		description:
			'Update an existing inventory item. Clover POST /v3/merchants/{mId}/items/{itemId}.',
	},
	'merchants.get': {
		riskLevel: 'read',
		description: 'Get a single merchant. Clover GET /v3/merchants/{mId}.',
	},
	'merchants.update': {
		riskLevel: 'write',
		description: 'Update a merchant. Clover POST /v3/merchants/{mId}.',
	},
	'modifierGroupSortOrders.create': {
		riskLevel: 'write',
		description:
			'Update the priorities for a collection of up to 200 modifier groups at a time. Clover POST /v3/merchants/{mId}/modifier_group_sort_orders.',
	},
	'modifierGroups.create': {
		riskLevel: 'write',
		description:
			'Create a modifier group. Clover POST /v3/merchants/{mId}/modifier_groups.',
	},
	'modifierGroups.createModifiers': {
		riskLevel: 'write',
		description:
			'Create a modifier. Clover POST /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers.',
	},
	'modifierGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a modifier group. Clover DELETE /v3/merchants/{mId}/modifier_groups/{modGroupId}.',
	},
	'modifierGroups.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete modifier groups. Clover DELETE /v3/merchants/{mId}/modifier_groups.',
	},
	'modifierGroups.deleteModifier': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single modifier. Clover DELETE /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers/{modId}.',
	},
	'modifierGroups.get': {
		riskLevel: 'read',
		description:
			'Get a modifier group. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}.',
	},
	'modifierGroups.getModifier': {
		riskLevel: 'read',
		description:
			'Get a single modifier. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers/{modId}.',
	},
	'modifierGroups.list': {
		riskLevel: 'read',
		description:
			'Get all modifier groups. Clover GET /v3/merchants/{mId}/modifier_groups.',
	},
	'modifierGroups.listItems': {
		riskLevel: 'read',
		description:
			'Get all items in a single modifier group. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}/items.',
	},
	'modifierGroups.listModifiers': {
		riskLevel: 'read',
		description:
			'Get all modifiers in a single modifier group. Clover GET /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers.',
	},
	'modifierGroups.update': {
		riskLevel: 'write',
		description:
			'Update a modifier group. Clover POST /v3/merchants/{mId}/modifier_groups/{modGroupId}.',
	},
	'modifierGroups.updateLayoutAdd': {
		riskLevel: 'write',
		description:
			'Add Modifiers to a Group. Clover PUT /v3/merchants/{mId}/modifier_groups/{modGroupId}/layout_add.',
	},
	'modifierGroups.updateLayoutRemove': {
		riskLevel: 'write',
		description:
			'Remove Modifiers from a Group. Clover PUT /v3/merchants/{mId}/modifier_groups/{modGroupId}/layout_remove.',
	},
	'modifierGroups.updateModifier': {
		riskLevel: 'write',
		description:
			'Update a single modifier. Clover POST /v3/merchants/{mId}/modifier_groups/{modGroupId}/modifiers/{modId}.',
	},
	'modifiers.list': {
		riskLevel: 'read',
		description: 'Get all modifiers. Clover GET /v3/merchants/{mId}/modifiers.',
	},
	'openingHours.create': {
		riskLevel: 'write',
		description:
			'Create a set of merchant opening hours. Clover POST /v3/merchants/{mId}/opening_hours.',
	},
	'openingHours.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a set of merchant opening hours. Clover DELETE /v3/merchants/{mId}/opening_hours/{hId}.',
	},
	'openingHours.get': {
		riskLevel: 'read',
		description:
			'Get a specific set of merchant opening hours. Clover GET /v3/merchants/{mId}/opening_hours/{hId}.',
	},
	'openingHours.list': {
		riskLevel: 'read',
		description:
			'Get a list this merchant opening hours. Clover GET /v3/merchants/{mId}/opening_hours.',
	},
	'openingHours.update': {
		riskLevel: 'write',
		description:
			'Update a set of merchant opening hours. Clover POST /v3/merchants/{mId}/opening_hours/{hId}.',
	},
	'optionItems.create': {
		riskLevel: 'write',
		description:
			'Create or delete item/option association. Clover POST /v3/merchants/{mId}/option_items.',
	},
	'options.list': {
		riskLevel: 'read',
		description: 'Get all options. Clover GET /v3/merchants/{mId}/options.',
	},
	'orderTypeCategories.create': {
		riskLevel: 'write',
		description:
			'Create or delete associations between order types and categories. Clover POST /v3/merchants/{mId}/order_type_categories.',
	},
	'orderTypes.create': {
		riskLevel: 'write',
		description:
			'Create Order Type For Merchant. Clover POST /v3/merchants/{mId}/order_types.',
	},
	'orderTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an order type. Clover DELETE /v3/merchants/{mId}/order_types/{orderTypeId}.',
	},
	'orderTypes.get': {
		riskLevel: 'read',
		description:
			'Get a single order type. Clover GET /v3/merchants/{mId}/order_types/{orderTypeId}.',
	},
	'orderTypes.list': {
		riskLevel: 'read',
		description:
			'Get all order types for a merchant. Clover GET /v3/merchants/{mId}/order_types.',
	},
	'orderTypes.listSystem': {
		riskLevel: 'read',
		description:
			'Return a list of system order types. Clover GET /v3/merchants/{mId}/system_order_types.',
	},
	'orderTypes.update': {
		riskLevel: 'write',
		description:
			'Update a single order type. Clover POST /v3/merchants/{mId}/order_types/{orderTypeId}.',
	},
	'orders.create': {
		riskLevel: 'write',
		description:
			'Create custom orders. Clover POST /v3/merchants/{mId}/orders.',
	},
	'orders.createBulkLineItems': {
		riskLevel: 'write',
		description:
			'Create multiple line items. Clover POST /v3/merchants/{mId}/orders/{orderId}/bulk_line_items.',
	},
	'orders.createDiscounts': {
		riskLevel: 'write',
		description:
			'Create a discount on an order. Clover POST /v3/merchants/{mId}/orders/{orderId}/discounts.',
	},
	'orders.createLineItemDiscount': {
		riskLevel: 'write',
		description:
			'Create a discount on a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/discounts.',
	},
	'orders.createLineItems': {
		riskLevel: 'write',
		description:
			'Create a new line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items.',
	},
	'orders.createModifications': {
		riskLevel: 'write',
		description:
			'Apply a modification to a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/modifications.',
	},
	'orders.createPayments': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a payment record on an order. Clover POST /v3/merchants/{mId}/orders/{orderId}/payments.',
	},
	'orders.createServiceCharge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Apply a service charge to an order. Clover POST /v3/merchants/{mId}/orders/{orderId}/service_charge/.',
	},
	'orders.createVoidedLineItems': {
		riskLevel: 'write',
		description:
			'Create a list of voided line items. Clover POST /v3/merchants/{mId}/orders/{orderId}/voided_line_items.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an order. Clover DELETE /v3/merchants/{mId}/orders/{orderId}.',
	},
	'orders.deleteAllLineItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all the line items in an order. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items.',
	},
	'orders.deleteDiscount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a discount. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/discounts/{discountId}.',
	},
	'orders.deleteLineItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void a line item. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}.',
	},
	'orders.deleteModification': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a modification from a line item. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}/modifications/{modificationId}.',
	},
	'orders.deleteServiceCharge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove service charge from an order. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/service_charge/{chargeId}.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Get a single order. Clover GET /v3/merchants/{mId}/orders/{orderId}.',
	},
	'orders.getLineItem': {
		riskLevel: 'read',
		description:
			'Get a line item. Clover GET /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Gets a list of orders. Clover GET /v3/merchants/{mId}/orders.',
	},
	'orders.listDiscounts': {
		riskLevel: 'read',
		description:
			'Get all discounts for an order. Clover GET /v3/merchants/{mId}/orders/{orderId}/discounts.',
	},
	'orders.listLineItems': {
		riskLevel: 'read',
		description:
			'Get all line items for an order. Clover GET /v3/merchants/{mId}/orders/{orderId}/line_items.',
	},
	'orders.listPayments': {
		riskLevel: 'read',
		description:
			'Get all payments for an order. Clover GET /v3/merchants/{mId}/orders/{orderId}/payments.',
	},
	'orders.removeOrderDiscount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an order discount. Clover DELETE /v3/merchants/{mId}/orders/{orderId}/discounts/{discountId}.',
	},
	'orders.update': {
		riskLevel: 'write',
		description:
			'Update an order. Clover POST /v3/merchants/{mId}/orders/{orderId}.',
	},
	'orders.updateExchange': {
		riskLevel: 'write',
		description:
			'Create or exchange a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{oldLineItemId}/exchange/{lineItemId}.',
	},
	'orders.updateLineItem': {
		riskLevel: 'write',
		description:
			'Update a line item. Clover POST /v3/merchants/{mId}/orders/{orderId}/line_items/{lineItemId}.',
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			'Get a single payment. Clover GET /v3/merchants/{mId}/payments/{payId}.',
	},
	'payments.list': {
		riskLevel: 'read',
		description: 'Get all payments. Clover GET /v3/merchants/{mId}/payments.',
	},
	'payments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a payment. Clover POST /v3/merchants/{mId}/payments/{payId}.',
	},
	'plans.create': {
		riskLevel: 'write',
		description: 'Create a plan. Clover POST /recurring/v1/plans.',
	},
	'plans.createSubscriptions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a subscription under a plan. Clover POST /recurring/v1/plans/{planId}/subscriptions.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a plan. Clover DELETE /recurring/v1/plans/{planId}.',
	},
	'plans.get': {
		riskLevel: 'read',
		description: 'Get a plan. Clover GET /recurring/v1/plans/{planId}.',
	},
	'plans.getSubscriptions': {
		riskLevel: 'read',
		description:
			'Get subscriptions under a plan. Clover GET /recurring/v1/plans/{planId}/subscriptions.',
	},
	'plans.list': {
		riskLevel: 'read',
		description: 'Get all plans. Clover GET /recurring/v1/plans.',
	},
	'plans.update': {
		riskLevel: 'write',
		description: 'Update a plan. Clover PUT /recurring/v1/plans/{planId}.',
	},
	'printEvents.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Submit a print request to the merchant's default order printer. Clover POST /v3/merchants/{mId}/print_event.",
	},
	'printEvents.get': {
		riskLevel: 'read',
		description:
			'Get a print event by its ID. Clover GET /v3/merchants/{mId}/print_event/{eventId}.',
	},
	'properties.create': {
		riskLevel: 'write',
		description:
			'Update merchant properties. Clover POST /v3/merchants/{mId}/properties.',
	},
	'properties.get': {
		riskLevel: 'read',
		description:
			"Get a merchant's properties. Clover GET /v3/merchants/{mId}/properties.",
	},
	'refunds.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a refund. Clover POST /v1/refunds.',
	},
	'refunds.get': {
		riskLevel: 'read',
		description: 'Get a refund. Clover GET /v1/refunds/{refundId}.',
	},
	'refunds.getRefund': {
		riskLevel: 'read',
		description:
			'Get a single refund. Clover GET /v3/merchants/{mId}/refunds/{refundId}.',
	},
	'refunds.getRefunds': {
		riskLevel: 'read',
		description:
			'Get all refunds for a merchant. Clover GET /v3/merchants/{mId}/refunds.',
	},
	'refunds.list': {
		riskLevel: 'read',
		description: 'Get refunds list. Clover GET /v1/refunds.',
	},
	'reload.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reload gift card. Clover POST /v1/reload.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create a role. Clover POST /v3/merchants/{mId}/roles.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a role. Clover DELETE /v3/merchants/{mId}/roles/{roleId}.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Get a single role. Clover GET /v3/merchants/{mId}/roles/{roleId}.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'Get all roles for a merchant. Clover GET /v3/merchants/{mId}/roles.',
	},
	'roles.update': {
		riskLevel: 'write',
		description:
			'Update a single role. Clover POST /v3/merchants/{mId}/roles/{roleId}.',
	},
	'serviceCharge.get': {
		riskLevel: 'read',
		description:
			'Get default service charge for a merchant. Clover GET /v3/merchants/{mId}/default_service_charge.',
	},
	'shifts.exportCsv': {
		riskLevel: 'read',
		description:
			'Get .csv of all shifts. Clover GET /v3/merchants/{mId}/shifts.csv.',
	},
	'shifts.get': {
		riskLevel: 'read',
		description:
			'Get a single shift. Clover GET /v3/merchants/{mId}/shifts/{shiftId}.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description: 'Get all shifts. Clover GET /v3/merchants/{mId}/shifts.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a subscription. Clover DELETE /recurring/v1/subscriptions/{subscriptionId}.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Get a subscription. Clover GET /recurring/v1/subscriptions/{subscriptionId}.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Get all subscriptions. Clover GET /recurring/v1/subscriptions.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a subscription. Clover PUT /recurring/v1/subscriptions/{subscriptionId}.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create or delete associations between tags and items. Clover POST /v3/merchants/{mId}/tag_items.',
	},
	'tags.createTag': {
		riskLevel: 'write',
		description: 'Create a tag. Clover POST /v3/merchants/{mId}/tags.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a tag. Clover DELETE /v3/merchants/{mId}/tags/{tagId}.',
	},
	'tags.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tags. Clover DELETE /v3/merchants/{mId}/tags.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Get a single tag. Clover GET /v3/merchants/{mId}/tags/{tagId}.',
	},
	'tags.getTags': {
		riskLevel: 'read',
		description: 'Get all tags. Clover GET /v3/merchants/{mId}/tags.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Get a list of all tag to item mappings. Clover GET /v3/merchants/{mId}/tag_items.',
	},
	'tags.listItems': {
		riskLevel: 'read',
		description:
			'Get all items for a single tag. Clover GET /v3/merchants/{mId}/tags/{tagId}/items.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update a single tag. Clover POST /v3/merchants/{mId}/tags/{tagId}.',
	},
	'taxRateItems.create': {
		riskLevel: 'write',
		description:
			'Create or delete association between items and tax rates. Clover POST /v3/merchants/{mId}/tax_rate_items.',
	},
	'taxRates.create': {
		riskLevel: 'write',
		description:
			'Create a tax rate for a merchant. Clover POST /v3/merchants/{mId}/tax_rates.',
	},
	'taxRates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single tax rate. Clover DELETE /v3/merchants/{mId}/tax_rates/{taxId}.',
	},
	'taxRates.get': {
		riskLevel: 'read',
		description:
			'Get a single tax rate. Clover GET /v3/merchants/{mId}/tax_rates/{taxId}.',
	},
	'taxRates.getItems': {
		riskLevel: 'read',
		description:
			'Get items by tax rate. Clover GET /v3/merchants/{mId}/tax_rates/{taxId}/items.',
	},
	'taxRates.list': {
		riskLevel: 'read',
		description: 'Get all tax rates. Clover GET /v3/merchants/{mId}/tax_rates.',
	},
	'taxRates.update': {
		riskLevel: 'write',
		description:
			'Update a single tax rate. Clover POST /v3/merchants/{mId}/tax_rates/{taxId}.',
	},
	'taxRules.get': {
		riskLevel: 'read',
		description:
			'Get an individual tax exemption rule. Clover GET /v3/merchants/{mId}/tax_rules/{taxRuleId}.',
	},
	'taxRules.list': {
		riskLevel: 'read',
		description:
			'Get all tax exemption rules. Clover GET /v3/merchants/{mId}/tax_rules.',
	},
	'tenders.create': {
		riskLevel: 'write',
		description: 'Adds a new tender. Clover POST /v3/merchants/{mId}/tenders.',
	},
	'tenders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing tender. Clover DELETE /v3/merchants/{mId}/tenders/{tenderId}.',
	},
	'tenders.get': {
		riskLevel: 'read',
		description:
			'Get a single merchant tender. Clover GET /v3/merchants/{mId}/tenders/{tenderId}.',
	},
	'tenders.list': {
		riskLevel: 'read',
		description:
			'Get all tenders for a merchant. Clover GET /v3/merchants/{mId}/tenders.',
	},
	'tenders.update': {
		riskLevel: 'write',
		description:
			'Updates an existing tender. Clover POST /v3/merchants/{mId}/tenders/{tenderId}.',
	},
	'tipSuggestions.get': {
		riskLevel: 'read',
		description:
			'Get a single tip suggestion. Clover GET /v3/merchants/{mId}/tip_suggestions/{tId}.',
	},
	'tipSuggestions.list': {
		riskLevel: 'read',
		description:
			'Get all tip suggestions for a merchant. Clover GET /v3/merchants/{mId}/tip_suggestions.',
	},
	'tipSuggestions.update': {
		riskLevel: 'write',
		description:
			'Update a single tip suggestion. Clover POST /v3/merchants/{mId}/tip_suggestions/{tId}.',
	},
	'voidedLineItems.getTotals': {
		riskLevel: 'read',
		description:
			'Get summary about line items and orders which were deleted. Clover GET /v3/merchants/{mId}/voided_line_items/totals.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof cloverEndpointsNested>;
