// Generated with endpoints/operation-types.ts from the BusinessCentral API reference:
// one entry per operation in businesscentral-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { businesscentralSchemaEntry } from './openapi-schema';
import { createBusinessCentralOperation as op } from './operations';

export const businesscentralEndpointsNested = {
	companies: {
		list: op('companies.list'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	items: {
		create: op('items.create'),
		delete: op('items.delete'),
		get: op('items.get'),
		list: op('items.list'),
		update: op('items.update'),
	},
	purchaseOrders: {
		create: op('purchaseOrders.create'),
		delete: op('purchaseOrders.delete'),
		get: op('purchaseOrders.get'),
		list: op('purchaseOrders.list'),
		update: op('purchaseOrders.update'),
	},
	salesInvoices: {
		create: op('salesInvoices.create'),
		delete: op('salesInvoices.delete'),
		get: op('salesInvoices.get'),
		list: op('salesInvoices.list'),
		post: op('salesInvoices.post'),
		update: op('salesInvoices.update'),
	},
	salesOrders: {
		create: op('salesOrders.create'),
		delete: op('salesOrders.delete'),
		get: op('salesOrders.get'),
		list: op('salesOrders.list'),
		shipAndInvoice: op('salesOrders.shipAndInvoice'),
		update: op('salesOrders.update'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		renew: op('subscriptions.renew'),
	},
	vendors: {
		create: op('vendors.create'),
		delete: op('vendors.delete'),
		get: op('vendors.get'),
		list: op('vendors.list'),
		update: op('vendors.update'),
	},
} as const;

export const businesscentralEndpointSchemas = {
	'companies.list': businesscentralSchemaEntry('companies.list'),
	'customers.create': businesscentralSchemaEntry('customers.create'),
	'customers.delete': businesscentralSchemaEntry('customers.delete'),
	'customers.get': businesscentralSchemaEntry('customers.get'),
	'customers.list': businesscentralSchemaEntry('customers.list'),
	'customers.update': businesscentralSchemaEntry('customers.update'),
	'items.create': businesscentralSchemaEntry('items.create'),
	'items.delete': businesscentralSchemaEntry('items.delete'),
	'items.get': businesscentralSchemaEntry('items.get'),
	'items.list': businesscentralSchemaEntry('items.list'),
	'items.update': businesscentralSchemaEntry('items.update'),
	'purchaseOrders.create': businesscentralSchemaEntry('purchaseOrders.create'),
	'purchaseOrders.delete': businesscentralSchemaEntry('purchaseOrders.delete'),
	'purchaseOrders.get': businesscentralSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.list': businesscentralSchemaEntry('purchaseOrders.list'),
	'purchaseOrders.update': businesscentralSchemaEntry('purchaseOrders.update'),
	'salesInvoices.create': businesscentralSchemaEntry('salesInvoices.create'),
	'salesInvoices.delete': businesscentralSchemaEntry('salesInvoices.delete'),
	'salesInvoices.get': businesscentralSchemaEntry('salesInvoices.get'),
	'salesInvoices.list': businesscentralSchemaEntry('salesInvoices.list'),
	'salesInvoices.post': businesscentralSchemaEntry('salesInvoices.post'),
	'salesInvoices.update': businesscentralSchemaEntry('salesInvoices.update'),
	'salesOrders.create': businesscentralSchemaEntry('salesOrders.create'),
	'salesOrders.delete': businesscentralSchemaEntry('salesOrders.delete'),
	'salesOrders.get': businesscentralSchemaEntry('salesOrders.get'),
	'salesOrders.list': businesscentralSchemaEntry('salesOrders.list'),
	'salesOrders.shipAndInvoice': businesscentralSchemaEntry(
		'salesOrders.shipAndInvoice',
	),
	'salesOrders.update': businesscentralSchemaEntry('salesOrders.update'),
	'subscriptions.create': businesscentralSchemaEntry('subscriptions.create'),
	'subscriptions.delete': businesscentralSchemaEntry('subscriptions.delete'),
	'subscriptions.renew': businesscentralSchemaEntry('subscriptions.renew'),
	'vendors.create': businesscentralSchemaEntry('vendors.create'),
	'vendors.delete': businesscentralSchemaEntry('vendors.delete'),
	'vendors.get': businesscentralSchemaEntry('vendors.get'),
	'vendors.list': businesscentralSchemaEntry('vendors.list'),
	'vendors.update': businesscentralSchemaEntry('vendors.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof businesscentralEndpointsNested
>;

export const businesscentralEndpointMeta = {
	'companies.list': {
		riskLevel: 'read',
		description: 'List companies in Business Central using the documented API.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create customers in Business Central using the documented API.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete customers in Business Central using the documented API.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Get customers in Business Central using the documented API.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List customers in Business Central using the documented API.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update customers in Business Central using the documented API.',
	},
	'items.create': {
		riskLevel: 'write',
		description: 'Create items in Business Central using the documented API.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete items in Business Central using the documented API.',
	},
	'items.get': {
		riskLevel: 'read',
		description: 'Get items in Business Central using the documented API.',
	},
	'items.list': {
		riskLevel: 'read',
		description: 'List items in Business Central using the documented API.',
	},
	'items.update': {
		riskLevel: 'write',
		description: 'Update items in Business Central using the documented API.',
	},
	'purchaseOrders.create': {
		riskLevel: 'destructive',
		description: 'Create purchase orders.',
	},
	'purchaseOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete purchase orders.',
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description:
			'Get purchase orders in Business Central using the documented API.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description: 'List purchase orders.',
	},
	'purchaseOrders.update': {
		riskLevel: 'destructive',
		description: 'Update purchase orders.',
	},
	'salesInvoices.create': {
		riskLevel: 'write',
		description: 'Create sales invoices.',
	},
	'salesInvoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete sales invoices.',
	},
	'salesInvoices.get': {
		riskLevel: 'read',
		description:
			'Get sales invoices in Business Central using the documented API.',
	},
	'salesInvoices.list': {
		riskLevel: 'read',
		description:
			'List sales invoices in Business Central using the documented API.',
	},
	'salesInvoices.post': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Post sales invoices in Business Central using the documented API.',
	},
	'salesInvoices.update': {
		riskLevel: 'write',
		description: 'Update sales invoices.',
	},
	'salesOrders.create': {
		riskLevel: 'write',
		description:
			'Create sales orders in Business Central using the documented API.',
	},
	'salesOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete sales orders in Business Central using the documented API.',
	},
	'salesOrders.get': {
		riskLevel: 'read',
		description:
			'Get sales orders in Business Central using the documented API.',
	},
	'salesOrders.list': {
		riskLevel: 'read',
		description:
			'List sales orders in Business Central using the documented API.',
	},
	'salesOrders.shipAndInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Shipandinvoice sales orders.',
	},
	'salesOrders.update': {
		riskLevel: 'write',
		description:
			'Update sales orders in Business Central using the documented API.',
	},
	'subscriptions.create': {
		riskLevel: 'write',
		description: 'Create subscriptions.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete subscriptions.',
	},
	'subscriptions.renew': {
		riskLevel: 'write',
		description:
			'Renew subscriptions in Business Central using the documented API.',
	},
	'vendors.create': {
		riskLevel: 'write',
		description: 'Create vendors in Business Central using the documented API.',
	},
	'vendors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete vendors in Business Central using the documented API.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description: 'Get vendors in Business Central using the documented API.',
	},
	'vendors.list': {
		riskLevel: 'read',
		description: 'List vendors in Business Central using the documented API.',
	},
	'vendors.update': {
		riskLevel: 'write',
		description: 'Update vendors in Business Central using the documented API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof businesscentralEndpointsNested
>;
