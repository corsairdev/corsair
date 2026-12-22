// Generated with endpoints/operation-types.ts from ExactOnline's OpenAPI spec:
// one entry per operation in exactonline-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { exactonlineSchemaEntry } from './openapi-schema';
import { createExactOnlineOperation as op } from './operations';

export const exactonlineEndpointsNested = {
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	glAccounts: {
		create: op('glAccounts.create'),
		delete: op('glAccounts.delete'),
		get: op('glAccounts.get'),
		list: op('glAccounts.list'),
		update: op('glAccounts.update'),
	},
	items: {
		create: op('items.create'),
		delete: op('items.delete'),
		get: op('items.get'),
		list: op('items.list'),
		update: op('items.update'),
	},
	salesInvoiceLines: {
		create: op('salesInvoiceLines.create'),
		delete: op('salesInvoiceLines.delete'),
		get: op('salesInvoiceLines.get'),
		list: op('salesInvoiceLines.list'),
		update: op('salesInvoiceLines.update'),
	},
	salesInvoices: {
		create: op('salesInvoices.create'),
		delete: op('salesInvoices.delete'),
		get: op('salesInvoices.get'),
		list: op('salesInvoices.list'),
		update: op('salesInvoices.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const exactonlineEndpointSchemas = {
	'accounts.create': exactonlineSchemaEntry('accounts.create'),
	'accounts.delete': exactonlineSchemaEntry('accounts.delete'),
	'accounts.get': exactonlineSchemaEntry('accounts.get'),
	'accounts.list': exactonlineSchemaEntry('accounts.list'),
	'accounts.update': exactonlineSchemaEntry('accounts.update'),
	'contacts.create': exactonlineSchemaEntry('contacts.create'),
	'contacts.delete': exactonlineSchemaEntry('contacts.delete'),
	'contacts.get': exactonlineSchemaEntry('contacts.get'),
	'contacts.list': exactonlineSchemaEntry('contacts.list'),
	'contacts.update': exactonlineSchemaEntry('contacts.update'),
	'glAccounts.create': exactonlineSchemaEntry('glAccounts.create'),
	'glAccounts.delete': exactonlineSchemaEntry('glAccounts.delete'),
	'glAccounts.get': exactonlineSchemaEntry('glAccounts.get'),
	'glAccounts.list': exactonlineSchemaEntry('glAccounts.list'),
	'glAccounts.update': exactonlineSchemaEntry('glAccounts.update'),
	'items.create': exactonlineSchemaEntry('items.create'),
	'items.delete': exactonlineSchemaEntry('items.delete'),
	'items.get': exactonlineSchemaEntry('items.get'),
	'items.list': exactonlineSchemaEntry('items.list'),
	'items.update': exactonlineSchemaEntry('items.update'),
	'salesInvoiceLines.create': exactonlineSchemaEntry(
		'salesInvoiceLines.create',
	),
	'salesInvoiceLines.delete': exactonlineSchemaEntry(
		'salesInvoiceLines.delete',
	),
	'salesInvoiceLines.get': exactonlineSchemaEntry('salesInvoiceLines.get'),
	'salesInvoiceLines.list': exactonlineSchemaEntry('salesInvoiceLines.list'),
	'salesInvoiceLines.update': exactonlineSchemaEntry(
		'salesInvoiceLines.update',
	),
	'salesInvoices.create': exactonlineSchemaEntry('salesInvoices.create'),
	'salesInvoices.delete': exactonlineSchemaEntry('salesInvoices.delete'),
	'salesInvoices.get': exactonlineSchemaEntry('salesInvoices.get'),
	'salesInvoices.list': exactonlineSchemaEntry('salesInvoices.list'),
	'salesInvoices.update': exactonlineSchemaEntry('salesInvoices.update'),
	'webhookSubscriptions.create': exactonlineSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': exactonlineSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': exactonlineSchemaEntry(
		'webhookSubscriptions.get',
	),
	'webhookSubscriptions.list': exactonlineSchemaEntry(
		'webhookSubscriptions.list',
	),
	'webhookSubscriptions.update': exactonlineSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof exactonlineEndpointsNested>;

export const exactonlineEndpointMeta = {
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a record in accounts within this division. Supply the required properties in the request.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from accounts in this Exact Online division.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the accounts by its resource GUID within this division.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description: 'Update a record in accounts by its Exact Online GUID.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Create a record in contacts within this division. Supply the required properties in the request.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from contacts in this Exact Online division.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the contacts by its resource GUID within this division.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update a record in contacts by its Exact Online GUID.',
	},
	'glAccounts.create': {
		riskLevel: 'write',
		description:
			'Create a record in gl accounts within this division. Supply the required properties in the request.',
	},
	'glAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from gl accounts in this Exact Online division.',
	},
	'glAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the gl accounts by its resource GUID within this division.',
	},
	'glAccounts.list': {
		riskLevel: 'read',
		description:
			'List gl accounts in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'glAccounts.update': {
		riskLevel: 'write',
		description: 'Update a record in gl accounts by its Exact Online GUID.',
	},
	'items.create': {
		riskLevel: 'write',
		description:
			'Create a record in items within this division. Supply the required properties in the request.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from items in this Exact Online division.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the items by its resource GUID within this division.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'List items in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'items.update': {
		riskLevel: 'write',
		description: 'Update a record in items by its Exact Online GUID.',
	},
	'salesInvoiceLines.create': {
		riskLevel: 'destructive',
		description:
			'Create a record in sales invoice lines within this division. Supply the required properties in the request.',
	},
	'salesInvoiceLines.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from sales invoice lines in this Exact Online division.',
	},
	'salesInvoiceLines.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the sales invoice lines by its resource GUID within this division.',
	},
	'salesInvoiceLines.list': {
		riskLevel: 'read',
		description:
			'List sales invoice lines in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'salesInvoiceLines.update': {
		riskLevel: 'destructive',
		description:
			'Update a record in sales invoice lines by its Exact Online GUID.',
	},
	'salesInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a record in sales invoices within this division. Supply the required properties in the request.',
	},
	'salesInvoices.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from sales invoices in this Exact Online division.',
	},
	'salesInvoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the sales invoices by its resource GUID within this division.',
	},
	'salesInvoices.list': {
		riskLevel: 'read',
		description:
			'List sales invoices in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'salesInvoices.update': {
		riskLevel: 'destructive',
		description: 'Update a record in sales invoices by its Exact Online GUID.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a record in webhook subscriptions within this division. Supply the required properties in the request.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected record from webhook subscriptions in this Exact Online division.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the webhook subscriptions by its resource GUID within this division.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List webhook subscriptions in the selected Exact Online division. Pass through the next page skip token to continue.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update a record in webhook subscriptions by its Exact Online GUID.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof exactonlineEndpointsNested
>;
