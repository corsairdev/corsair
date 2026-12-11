// Generated with endpoints/operation-types.ts from Myob's OpenAPI spec:
// one entry per operation in myob-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { myobSchemaEntry } from './openapi-schema';
import { createMyobOperation as op } from './operations';

export const myobEndpointsNested = {
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	companyFiles: {
		get: op('companyFiles.get'),
		list: op('companyFiles.list'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	itemBills: {
		create: op('itemBills.create'),
		delete: op('itemBills.delete'),
		get: op('itemBills.get'),
		list: op('itemBills.list'),
		update: op('itemBills.update'),
	},
	itemInvoices: {
		create: op('itemInvoices.create'),
		delete: op('itemInvoices.delete'),
		get: op('itemInvoices.get'),
		list: op('itemInvoices.list'),
		update: op('itemInvoices.update'),
	},
	items: {
		create: op('items.create'),
		delete: op('items.delete'),
		get: op('items.get'),
		list: op('items.list'),
		update: op('items.update'),
	},
	serviceBills: {
		create: op('serviceBills.create'),
		delete: op('serviceBills.delete'),
		get: op('serviceBills.get'),
		list: op('serviceBills.list'),
		update: op('serviceBills.update'),
	},
	serviceInvoices: {
		create: op('serviceInvoices.create'),
		delete: op('serviceInvoices.delete'),
		get: op('serviceInvoices.get'),
		list: op('serviceInvoices.list'),
		update: op('serviceInvoices.update'),
	},
	suppliers: {
		create: op('suppliers.create'),
		delete: op('suppliers.delete'),
		get: op('suppliers.get'),
		list: op('suppliers.list'),
		update: op('suppliers.update'),
	},
	taxCodes: {
		create: op('taxCodes.create'),
		delete: op('taxCodes.delete'),
		get: op('taxCodes.get'),
		list: op('taxCodes.list'),
		update: op('taxCodes.update'),
	},
} as const;

export const myobEndpointSchemas = {
	'accounts.create': myobSchemaEntry('accounts.create'),
	'accounts.delete': myobSchemaEntry('accounts.delete'),
	'accounts.get': myobSchemaEntry('accounts.get'),
	'accounts.list': myobSchemaEntry('accounts.list'),
	'accounts.update': myobSchemaEntry('accounts.update'),
	'companyFiles.get': myobSchemaEntry('companyFiles.get'),
	'companyFiles.list': myobSchemaEntry('companyFiles.list'),
	'customers.create': myobSchemaEntry('customers.create'),
	'customers.delete': myobSchemaEntry('customers.delete'),
	'customers.get': myobSchemaEntry('customers.get'),
	'customers.list': myobSchemaEntry('customers.list'),
	'customers.update': myobSchemaEntry('customers.update'),
	'itemBills.create': myobSchemaEntry('itemBills.create'),
	'itemBills.delete': myobSchemaEntry('itemBills.delete'),
	'itemBills.get': myobSchemaEntry('itemBills.get'),
	'itemBills.list': myobSchemaEntry('itemBills.list'),
	'itemBills.update': myobSchemaEntry('itemBills.update'),
	'itemInvoices.create': myobSchemaEntry('itemInvoices.create'),
	'itemInvoices.delete': myobSchemaEntry('itemInvoices.delete'),
	'itemInvoices.get': myobSchemaEntry('itemInvoices.get'),
	'itemInvoices.list': myobSchemaEntry('itemInvoices.list'),
	'itemInvoices.update': myobSchemaEntry('itemInvoices.update'),
	'items.create': myobSchemaEntry('items.create'),
	'items.delete': myobSchemaEntry('items.delete'),
	'items.get': myobSchemaEntry('items.get'),
	'items.list': myobSchemaEntry('items.list'),
	'items.update': myobSchemaEntry('items.update'),
	'serviceBills.create': myobSchemaEntry('serviceBills.create'),
	'serviceBills.delete': myobSchemaEntry('serviceBills.delete'),
	'serviceBills.get': myobSchemaEntry('serviceBills.get'),
	'serviceBills.list': myobSchemaEntry('serviceBills.list'),
	'serviceBills.update': myobSchemaEntry('serviceBills.update'),
	'serviceInvoices.create': myobSchemaEntry('serviceInvoices.create'),
	'serviceInvoices.delete': myobSchemaEntry('serviceInvoices.delete'),
	'serviceInvoices.get': myobSchemaEntry('serviceInvoices.get'),
	'serviceInvoices.list': myobSchemaEntry('serviceInvoices.list'),
	'serviceInvoices.update': myobSchemaEntry('serviceInvoices.update'),
	'suppliers.create': myobSchemaEntry('suppliers.create'),
	'suppliers.delete': myobSchemaEntry('suppliers.delete'),
	'suppliers.get': myobSchemaEntry('suppliers.get'),
	'suppliers.list': myobSchemaEntry('suppliers.list'),
	'suppliers.update': myobSchemaEntry('suppliers.update'),
	'taxCodes.create': myobSchemaEntry('taxCodes.create'),
	'taxCodes.delete': myobSchemaEntry('taxCodes.delete'),
	'taxCodes.get': myobSchemaEntry('taxCodes.get'),
	'taxCodes.list': myobSchemaEntry('taxCodes.list'),
	'taxCodes.update': myobSchemaEntry('taxCodes.update'),
} satisfies RequiredPluginEndpointSchemas<typeof myobEndpointsNested>;

export const myobEndpointMeta = {
	'accounts.create': {
		riskLevel: 'write',
		description: 'Create a record in accounts for an online company file.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from accounts by its UID.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the accounts from an online company file by its record UID.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List the accounts in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in accounts using its current RowVersion.',
	},
	'companyFiles.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details for the selected online company file. Its UI access flags identify the file product.',
	},
	'companyFiles.list': {
		riskLevel: 'read',
		description:
			'List the online company files available to the authorized MYOB user. Use a returned company file ID for accounting calls.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a record in customers for an online company file.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from customers by its UID.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the customers from an online company file by its record UID.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List the customers in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in customers using its current RowVersion.',
	},
	'itemBills.create': {
		riskLevel: 'destructive',
		description: 'Create a record in item bills for an online company file.',
	},
	'itemBills.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from item bills by its UID.',
	},
	'itemBills.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the item bills from an online company file by its record UID.',
	},
	'itemBills.list': {
		riskLevel: 'read',
		description:
			'List the item bills in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'itemBills.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in item bills using its current RowVersion.',
	},
	'itemInvoices.create': {
		riskLevel: 'destructive',
		description: 'Create a record in item invoices for an online company file.',
	},
	'itemInvoices.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from item invoices by its UID.',
	},
	'itemInvoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the item invoices from an online company file by its record UID.',
	},
	'itemInvoices.list': {
		riskLevel: 'read',
		description:
			'List the item invoices in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'itemInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in item invoices using its current RowVersion.',
	},
	'items.create': {
		riskLevel: 'write',
		description: 'Create a record in items for an online company file.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from items by its UID.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the items from an online company file by its record UID.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'List the items in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'items.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in items using its current RowVersion.',
	},
	'serviceBills.create': {
		riskLevel: 'destructive',
		description: 'Create a record in service bills for an online company file.',
	},
	'serviceBills.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from service bills by its UID.',
	},
	'serviceBills.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the service bills from an online company file by its record UID.',
	},
	'serviceBills.list': {
		riskLevel: 'read',
		description:
			'List the service bills in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'serviceBills.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in service bills using its current RowVersion.',
	},
	'serviceInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a record in service invoices for an online company file.',
	},
	'serviceInvoices.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from service invoices by its UID.',
	},
	'serviceInvoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the service invoices from an online company file by its record UID.',
	},
	'serviceInvoices.list': {
		riskLevel: 'read',
		description:
			'List the service invoices in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'serviceInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in service invoices using its current RowVersion.',
	},
	'suppliers.create': {
		riskLevel: 'write',
		description: 'Create a record in suppliers for an online company file.',
	},
	'suppliers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from suppliers by its UID.',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the suppliers from an online company file by its record UID.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'List the suppliers in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'suppliers.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in suppliers using its current RowVersion.',
	},
	'taxCodes.create': {
		riskLevel: 'write',
		description: 'Create a record in tax codes for an online company file.',
	},
	'taxCodes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from tax codes by its UID.',
	},
	'taxCodes.get': {
		riskLevel: 'read',
		description:
			'Retrieve one of the tax codes from an online company file by its record UID.',
	},
	'taxCodes.list': {
		riskLevel: 'read',
		description:
			'List the tax codes in an online company file. Follow NextPageLink or advance $skip when the page is full.',
	},
	'taxCodes.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing record in tax codes using its current RowVersion.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof myobEndpointsNested>;
