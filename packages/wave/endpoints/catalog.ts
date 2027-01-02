// Generated with endpoints/operation-types.ts from Wave's public GraphQL reference:
// one entry per operation in wave-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { waveSchemaEntry } from './openapi-schema';
import { createWaveOperation as op } from './operations';

export const waveEndpointsNested = {
	accounts: {
		archive: op('accounts.archive'),
		create: op('accounts.create'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		listSubtypes: op('accounts.listSubtypes'),
		listTypes: op('accounts.listTypes'),
		update: op('accounts.update'),
	},
	applications: {
		getCurrent: op('applications.getCurrent'),
	},
	businesses: {
		get: op('businesses.get'),
		list: op('businesses.list'),
	},
	countries: {
		get: op('countries.get'),
		list: op('countries.list'),
	},
	currencies: {
		get: op('currencies.get'),
		list: op('currencies.list'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	estimatePayments: {
		delete: op('estimatePayments.delete'),
		get: op('estimatePayments.get'),
		record: op('estimatePayments.record'),
		sendReceipt: op('estimatePayments.sendReceipt'),
		update: op('estimatePayments.update'),
	},
	estimates: {
		approve: op('estimates.approve'),
		clone: op('estimates.clone'),
		convertToInvoice: op('estimates.convertToInvoice'),
		create: op('estimates.create'),
		delete: op('estimates.delete'),
		get: op('estimates.get'),
		list: op('estimates.list'),
		markAccepted: op('estimates.markAccepted'),
		markSent: op('estimates.markSent'),
		notifyAcceptance: op('estimates.notifyAcceptance'),
		resetAcceptance: op('estimates.resetAcceptance'),
		send: op('estimates.send'),
		update: op('estimates.update'),
	},
	invoiceEstimateSettings: {
		get: op('invoiceEstimateSettings.get'),
	},
	invoicePayments: {
		delete: op('invoicePayments.delete'),
		get: op('invoicePayments.get'),
		record: op('invoicePayments.record'),
		sendReceipt: op('invoicePayments.sendReceipt'),
		update: op('invoicePayments.update'),
	},
	invoices: {
		approve: op('invoices.approve'),
		clone: op('invoices.clone'),
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		markSent: op('invoices.markSent'),
		send: op('invoices.send'),
		update: op('invoices.update'),
	},
	moneyTransactions: {
		create: op('moneyTransactions.create'),
		createMany: op('moneyTransactions.createMany'),
	},
	products: {
		archive: op('products.archive'),
		create: op('products.create'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	provinces: {
		get: op('provinces.get'),
	},
	salesTaxes: {
		archive: op('salesTaxes.archive'),
		create: op('salesTaxes.create'),
		get: op('salesTaxes.get'),
		list: op('salesTaxes.list'),
		update: op('salesTaxes.update'),
	},
	users: {
		getCurrent: op('users.getCurrent'),
	},
	vendors: {
		get: op('vendors.get'),
		list: op('vendors.list'),
	},
} as const;

export const waveEndpointSchemas = {
	'accounts.archive': waveSchemaEntry('accounts.archive'),
	'accounts.create': waveSchemaEntry('accounts.create'),
	'accounts.get': waveSchemaEntry('accounts.get'),
	'accounts.list': waveSchemaEntry('accounts.list'),
	'accounts.listSubtypes': waveSchemaEntry('accounts.listSubtypes'),
	'accounts.listTypes': waveSchemaEntry('accounts.listTypes'),
	'accounts.update': waveSchemaEntry('accounts.update'),
	'applications.getCurrent': waveSchemaEntry('applications.getCurrent'),
	'businesses.get': waveSchemaEntry('businesses.get'),
	'businesses.list': waveSchemaEntry('businesses.list'),
	'countries.get': waveSchemaEntry('countries.get'),
	'countries.list': waveSchemaEntry('countries.list'),
	'currencies.get': waveSchemaEntry('currencies.get'),
	'currencies.list': waveSchemaEntry('currencies.list'),
	'customers.create': waveSchemaEntry('customers.create'),
	'customers.delete': waveSchemaEntry('customers.delete'),
	'customers.get': waveSchemaEntry('customers.get'),
	'customers.list': waveSchemaEntry('customers.list'),
	'customers.update': waveSchemaEntry('customers.update'),
	'estimatePayments.delete': waveSchemaEntry('estimatePayments.delete'),
	'estimatePayments.get': waveSchemaEntry('estimatePayments.get'),
	'estimatePayments.record': waveSchemaEntry('estimatePayments.record'),
	'estimatePayments.sendReceipt': waveSchemaEntry(
		'estimatePayments.sendReceipt',
	),
	'estimatePayments.update': waveSchemaEntry('estimatePayments.update'),
	'estimates.approve': waveSchemaEntry('estimates.approve'),
	'estimates.clone': waveSchemaEntry('estimates.clone'),
	'estimates.convertToInvoice': waveSchemaEntry('estimates.convertToInvoice'),
	'estimates.create': waveSchemaEntry('estimates.create'),
	'estimates.delete': waveSchemaEntry('estimates.delete'),
	'estimates.get': waveSchemaEntry('estimates.get'),
	'estimates.list': waveSchemaEntry('estimates.list'),
	'estimates.markAccepted': waveSchemaEntry('estimates.markAccepted'),
	'estimates.markSent': waveSchemaEntry('estimates.markSent'),
	'estimates.notifyAcceptance': waveSchemaEntry('estimates.notifyAcceptance'),
	'estimates.resetAcceptance': waveSchemaEntry('estimates.resetAcceptance'),
	'estimates.send': waveSchemaEntry('estimates.send'),
	'estimates.update': waveSchemaEntry('estimates.update'),
	'invoiceEstimateSettings.get': waveSchemaEntry('invoiceEstimateSettings.get'),
	'invoicePayments.delete': waveSchemaEntry('invoicePayments.delete'),
	'invoicePayments.get': waveSchemaEntry('invoicePayments.get'),
	'invoicePayments.record': waveSchemaEntry('invoicePayments.record'),
	'invoicePayments.sendReceipt': waveSchemaEntry('invoicePayments.sendReceipt'),
	'invoicePayments.update': waveSchemaEntry('invoicePayments.update'),
	'invoices.approve': waveSchemaEntry('invoices.approve'),
	'invoices.clone': waveSchemaEntry('invoices.clone'),
	'invoices.create': waveSchemaEntry('invoices.create'),
	'invoices.delete': waveSchemaEntry('invoices.delete'),
	'invoices.get': waveSchemaEntry('invoices.get'),
	'invoices.list': waveSchemaEntry('invoices.list'),
	'invoices.markSent': waveSchemaEntry('invoices.markSent'),
	'invoices.send': waveSchemaEntry('invoices.send'),
	'invoices.update': waveSchemaEntry('invoices.update'),
	'moneyTransactions.create': waveSchemaEntry('moneyTransactions.create'),
	'moneyTransactions.createMany': waveSchemaEntry(
		'moneyTransactions.createMany',
	),
	'products.archive': waveSchemaEntry('products.archive'),
	'products.create': waveSchemaEntry('products.create'),
	'products.get': waveSchemaEntry('products.get'),
	'products.list': waveSchemaEntry('products.list'),
	'products.update': waveSchemaEntry('products.update'),
	'provinces.get': waveSchemaEntry('provinces.get'),
	'salesTaxes.archive': waveSchemaEntry('salesTaxes.archive'),
	'salesTaxes.create': waveSchemaEntry('salesTaxes.create'),
	'salesTaxes.get': waveSchemaEntry('salesTaxes.get'),
	'salesTaxes.list': waveSchemaEntry('salesTaxes.list'),
	'salesTaxes.update': waveSchemaEntry('salesTaxes.update'),
	'users.getCurrent': waveSchemaEntry('users.getCurrent'),
	'vendors.get': waveSchemaEntry('vendors.get'),
	'vendors.list': waveSchemaEntry('vendors.list'),
} satisfies RequiredPluginEndpointSchemas<typeof waveEndpointsNested>;

export const waveEndpointMeta = {
	'accounts.archive': {
		riskLevel: 'destructive',
		description:
			'Archive an account. Runs the documented Wave GraphQL mutation.',
	},
	'accounts.create': {
		riskLevel: 'write',
		description:
			'Create an account. Runs the documented Wave GraphQL mutation.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Get an account of the business. Runs the documented Wave GraphQL query.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Chart of Accounts for the business. Runs the documented Wave GraphQL query.',
	},
	'accounts.listSubtypes': {
		riskLevel: 'read',
		description:
			'List subtypes of accounts. Runs the documented Wave GraphQL query.',
	},
	'accounts.listTypes': {
		riskLevel: 'read',
		description:
			'List types of accounts. Runs the documented Wave GraphQL query.',
	},
	'accounts.update': {
		riskLevel: 'write',
		description: 'Patch an account. Runs the documented Wave GraphQL mutation.',
	},
	'applications.getCurrent': {
		riskLevel: 'read',
		description:
			'Get the current OAuth application. Runs the documented Wave GraphQL query.',
	},
	'businesses.get': {
		riskLevel: 'read',
		description: 'Get a business. Runs the documented Wave GraphQL query.',
	},
	'businesses.list': {
		riskLevel: 'read',
		description: 'List businesses. Runs the documented Wave GraphQL query.',
	},
	'countries.get': {
		riskLevel: 'read',
		description: 'Get a country. Runs the documented Wave GraphQL query.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'List countries. Runs the documented Wave GraphQL query.',
	},
	'currencies.get': {
		riskLevel: 'read',
		description: 'Get a currency. Runs the documented Wave GraphQL query.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'List currencies. Runs the documented Wave GraphQL query.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a customer. Runs the documented Wave GraphQL mutation.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description: 'Delete customer. Runs the documented Wave GraphQL mutation.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Get a customer of the business. Runs the documented Wave GraphQL query.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List of customers for the business. Runs the documented Wave GraphQL query.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Patch a customer. Runs the documented Wave GraphQL mutation.',
	},
	'estimatePayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete estimate manual payment. Runs the documented Wave GraphQL mutation.',
	},
	'estimatePayments.get': {
		riskLevel: 'read',
		description:
			'Get Estimate payment or refund Runs the documented Wave GraphQL query.',
	},
	'estimatePayments.record': {
		riskLevel: 'destructive',
		description:
			'Create manual payment for an estimate deposit. Runs the documented Wave GraphQL mutation.',
	},
	'estimatePayments.sendReceipt': {
		riskLevel: 'destructive',
		description:
			'Send a receipt for an estimate deposit payment. Runs the documented Wave GraphQL mutation.',
	},
	'estimatePayments.update': {
		riskLevel: 'destructive',
		description:
			'Update manual payment for an estimate deposit. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.approve': {
		riskLevel: 'destructive',
		description:
			'Approve an estimate. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.clone': {
		riskLevel: 'write',
		description:
			'Clone an estimate. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.convertToInvoice': {
		riskLevel: 'destructive',
		description:
			'Convert an estimate into an invoice. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.create': {
		riskLevel: 'destructive',
		description:
			'Create an estimate. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an estimate. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.get': {
		riskLevel: 'read',
		description:
			'Get a single estimate for a business. Runs the documented Wave GraphQL query.',
	},
	'estimates.list': {
		riskLevel: 'read',
		description:
			'List of estimates for the business. Runs the documented Wave GraphQL query.',
	},
	'estimates.markAccepted': {
		riskLevel: 'destructive',
		description:
			'Mark the estimate as accepted. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.markSent': {
		riskLevel: 'destructive',
		description:
			'Mark the estimate as sent. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.notifyAcceptance': {
		riskLevel: 'destructive',
		description: 'Notify customer Runs the documented Wave GraphQL mutation.',
	},
	'estimates.resetAcceptance': {
		riskLevel: 'destructive',
		description:
			'Reset the estimate acceptance. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.send': {
		riskLevel: 'destructive',
		description: 'Send an estimate. Runs the documented Wave GraphQL mutation.',
	},
	'estimates.update': {
		riskLevel: 'destructive',
		description:
			'Update an estimate. Runs the documented Wave GraphQL mutation.',
	},
	'invoiceEstimateSettings.get': {
		riskLevel: 'read',
		description:
			'Invoice and estimate settings for the business. Runs the documented Wave GraphQL query.',
	},
	'invoicePayments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete invoice manual payment. Runs the documented Wave GraphQL mutation.',
	},
	'invoicePayments.get': {
		riskLevel: 'read',
		description: 'Invoice payments Runs the documented Wave GraphQL query.',
	},
	'invoicePayments.record': {
		riskLevel: 'destructive',
		description:
			'Record manual payment. Runs the documented Wave GraphQL mutation.',
	},
	'invoicePayments.sendReceipt': {
		riskLevel: 'destructive',
		description:
			'Send Invoice Payment Receipt. Runs the documented Wave GraphQL mutation.',
	},
	'invoicePayments.update': {
		riskLevel: 'destructive',
		description:
			'Update Invoice Payment. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.approve': {
		riskLevel: 'destructive',
		description:
			'Approve an invoice. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.clone': {
		riskLevel: 'write',
		description:
			'Clones an invoice. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'Create an invoice. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an invoice. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Get an invoice of the business. Runs the documented Wave GraphQL query.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'List of invoices for the business. Runs the documented Wave GraphQL query.',
	},
	'invoices.markSent': {
		riskLevel: 'destructive',
		description:
			'Mark the invoice as sent. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description:
			'Send an invoice. Requires `Business.emailSendEnabled` to be true. Runs the documented Wave GraphQL mutation.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Change an invoice: `input` takes its `id` and only the fields to change. `items` replaces every line item, so send them all. Runs the documented Wave GraphQL mutation.',
	},
	'moneyTransactions.create': {
		riskLevel: 'destructive',
		description:
			'Create money transaction. Requires `isClassicAccounting` to be `false`. Runs the documented Wave GraphQL mutation.',
	},
	'moneyTransactions.createMany': {
		riskLevel: 'destructive',
		description:
			'Bulk create money transactions. Requires `isClassicAccounting` to be `false`. Runs the documented Wave GraphQL mutation.',
	},
	'products.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a product. Runs the documented Wave GraphQL mutation.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create a product. Runs the documented Wave GraphQL mutation.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get a product (or service) of the business. Runs the documented Wave GraphQL query.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'List of products (and services) for the business. Runs the documented Wave GraphQL query.',
	},
	'products.update': {
		riskLevel: 'write',
		description: 'Patch a product. Runs the documented Wave GraphQL mutation.',
	},
	'provinces.get': {
		riskLevel: 'read',
		description: 'Get a province. Runs the documented Wave GraphQL query.',
	},
	'salesTaxes.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a sales tax. Runs the documented Wave GraphQL mutation.',
	},
	'salesTaxes.create': {
		riskLevel: 'write',
		description:
			'Create a sales tax. Runs the documented Wave GraphQL mutation.',
	},
	'salesTaxes.get': {
		riskLevel: 'read',
		description:
			'Get a sales tax of the business. Runs the documented Wave GraphQL query.',
	},
	'salesTaxes.list': {
		riskLevel: 'read',
		description:
			'List of sales taxes for the business. Runs the documented Wave GraphQL query.',
	},
	'salesTaxes.update': {
		riskLevel: 'write',
		description:
			'Update a sales tax. Runs the documented Wave GraphQL mutation.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'The currently authenticated user. Runs the documented Wave GraphQL query.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description:
			'Get a vendor of the business. Runs the documented Wave GraphQL query.',
	},
	'vendors.list': {
		riskLevel: 'read',
		description:
			'List of vendors for the business. Runs the documented Wave GraphQL query.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof waveEndpointsNested>;
