// Generated with endpoints/operation-types.ts from Squarespace's OpenAPI spec:
// one entry per operation in squarespace-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { squarespaceSchemaEntry } from './openapi-schema';
import { createSquarespaceOperation as op } from './operations';

export const squarespaceEndpointsNested = {
	addresses: {
		create: op('addresses.create'),
		delete: op('addresses.delete'),
		get: op('addresses.get'),
		list: op('addresses.list'),
		update: op('addresses.update'),
	},
	analytics: {
		listTransactionSummaries: op('analytics.listTransactionSummaries'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		query: op('contacts.query'),
		update: op('contacts.update'),
	},
	discounts: {
		create: op('discounts.create'),
		delete: op('discounts.delete'),
		get: op('discounts.get'),
		list: op('discounts.list'),
		update: op('discounts.update'),
	},
	fulfillmentOptions: {
		list: op('fulfillmentOptions.list'),
	},
	inventory: {
		adjust: op('inventory.adjust'),
		get: op('inventory.get'),
		list: op('inventory.list'),
	},
	orders: {
		create: op('orders.create'),
		fulfill: op('orders.fulfill'),
		get: op('orders.get'),
		list: op('orders.list'),
	},
	productImages: {
		delete: op('productImages.delete'),
		getStatus: op('productImages.getStatus'),
		reorder: op('productImages.reorder'),
		update: op('productImages.update'),
		upload: op('productImages.upload'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	profiles: {
		get: op('profiles.get'),
		list: op('profiles.list'),
	},
	storePages: {
		list: op('storePages.list'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
	},
	variants: {
		associateImage: op('variants.associateImage'),
		create: op('variants.create'),
		delete: op('variants.delete'),
		update: op('variants.update'),
	},
	websites: {
		get: op('websites.get'),
	},
} as const;

export const squarespaceEndpointSchemas = {
	'addresses.create': squarespaceSchemaEntry('addresses.create'),
	'addresses.delete': squarespaceSchemaEntry('addresses.delete'),
	'addresses.get': squarespaceSchemaEntry('addresses.get'),
	'addresses.list': squarespaceSchemaEntry('addresses.list'),
	'addresses.update': squarespaceSchemaEntry('addresses.update'),
	'analytics.listTransactionSummaries': squarespaceSchemaEntry(
		'analytics.listTransactionSummaries',
	),
	'contacts.create': squarespaceSchemaEntry('contacts.create'),
	'contacts.delete': squarespaceSchemaEntry('contacts.delete'),
	'contacts.get': squarespaceSchemaEntry('contacts.get'),
	'contacts.list': squarespaceSchemaEntry('contacts.list'),
	'contacts.query': squarespaceSchemaEntry('contacts.query'),
	'contacts.update': squarespaceSchemaEntry('contacts.update'),
	'discounts.create': squarespaceSchemaEntry('discounts.create'),
	'discounts.delete': squarespaceSchemaEntry('discounts.delete'),
	'discounts.get': squarespaceSchemaEntry('discounts.get'),
	'discounts.list': squarespaceSchemaEntry('discounts.list'),
	'discounts.update': squarespaceSchemaEntry('discounts.update'),
	'fulfillmentOptions.list': squarespaceSchemaEntry('fulfillmentOptions.list'),
	'inventory.adjust': squarespaceSchemaEntry('inventory.adjust'),
	'inventory.get': squarespaceSchemaEntry('inventory.get'),
	'inventory.list': squarespaceSchemaEntry('inventory.list'),
	'orders.create': squarespaceSchemaEntry('orders.create'),
	'orders.fulfill': squarespaceSchemaEntry('orders.fulfill'),
	'orders.get': squarespaceSchemaEntry('orders.get'),
	'orders.list': squarespaceSchemaEntry('orders.list'),
	'productImages.delete': squarespaceSchemaEntry('productImages.delete'),
	'productImages.getStatus': squarespaceSchemaEntry('productImages.getStatus'),
	'productImages.reorder': squarespaceSchemaEntry('productImages.reorder'),
	'productImages.update': squarespaceSchemaEntry('productImages.update'),
	'productImages.upload': squarespaceSchemaEntry('productImages.upload'),
	'products.create': squarespaceSchemaEntry('products.create'),
	'products.delete': squarespaceSchemaEntry('products.delete'),
	'products.get': squarespaceSchemaEntry('products.get'),
	'products.list': squarespaceSchemaEntry('products.list'),
	'products.update': squarespaceSchemaEntry('products.update'),
	'profiles.get': squarespaceSchemaEntry('profiles.get'),
	'profiles.list': squarespaceSchemaEntry('profiles.list'),
	'storePages.list': squarespaceSchemaEntry('storePages.list'),
	'transactions.get': squarespaceSchemaEntry('transactions.get'),
	'transactions.list': squarespaceSchemaEntry('transactions.list'),
	'variants.associateImage': squarespaceSchemaEntry('variants.associateImage'),
	'variants.create': squarespaceSchemaEntry('variants.create'),
	'variants.delete': squarespaceSchemaEntry('variants.delete'),
	'variants.update': squarespaceSchemaEntry('variants.update'),
	'websites.get': squarespaceSchemaEntry('websites.get'),
} satisfies RequiredPluginEndpointSchemas<typeof squarespaceEndpointsNested>;

export const squarespaceEndpointMeta = {
	'addresses.create': {
		riskLevel: 'write',
		description:
			'Create address book entry. Squarespace POST /v1/contacts/{contactId}/address-book.',
	},
	'addresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete address book entry. Squarespace DELETE /v1/contacts/{contactId}/address-book/{addressBookEntryId}.',
	},
	'addresses.get': {
		riskLevel: 'read',
		description:
			'Get address book entry. Squarespace GET /v1/contacts/{contactId}/address-book/{addressBookEntryId}.',
	},
	'addresses.list': {
		riskLevel: 'read',
		description:
			'Get address book. Squarespace GET /v1/contacts/{contactId}/address-book.',
	},
	'addresses.update': {
		riskLevel: 'write',
		description:
			'Replace address book entry. Squarespace PUT /v1/contacts/{contactId}/address-book/{addressBookEntryId}.',
	},
	'analytics.listTransactionSummaries': {
		riskLevel: 'read',
		description:
			'Retrieve transaction summaries grouped by contact. Squarespace POST /v1/analytics/transaction-summaries.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create contact. Squarespace POST /v1/contacts.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete contact. Squarespace DELETE /v1/contacts/{contactId}.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get contact. Squarespace GET /v1/contacts/{contactId}.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List contacts. Squarespace GET /v1/contacts.',
	},
	'contacts.query': {
		riskLevel: 'read',
		description: 'Query contacts. Squarespace POST /v1/contacts/query.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update contact. Squarespace PATCH /v1/contacts/{contactId}.',
	},
	'discounts.create': {
		riskLevel: 'write',
		description: 'Create discount. Squarespace POST /v1/commerce/discounts.',
	},
	'discounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete discount. Squarespace DELETE /v1/commerce/discounts/{discountId}.',
	},
	'discounts.get': {
		riskLevel: 'read',
		description:
			'Get discount. Squarespace GET /v1/commerce/discounts/{discountId}.',
	},
	'discounts.list': {
		riskLevel: 'read',
		description: 'List discounts. Squarespace GET /v1/commerce/discounts.',
	},
	'discounts.update': {
		riskLevel: 'write',
		description:
			'Update discount. Squarespace PUT /v1/commerce/discounts/{discountId}.',
	},
	'fulfillmentOptions.list': {
		riskLevel: 'read',
		description:
			'Get fulfillment options. Squarespace GET /v1/fulfillments/fulfillment-options.',
	},
	'inventory.adjust': {
		riskLevel: 'write',
		description:
			'Adjust stock quantities. Squarespace POST /1.0/commerce/inventory/adjustments.',
	},
	'inventory.get': {
		riskLevel: 'read',
		description:
			'Get inventory. Squarespace GET /1.0/commerce/inventory/{variantIdCsvs}.',
	},
	'inventory.list': {
		riskLevel: 'read',
		description: 'List inventory. Squarespace GET /1.0/commerce/inventory.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create order. Squarespace POST /1.0/commerce/orders.',
	},
	'orders.fulfill': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Fulfill order. Squarespace POST /1.0/commerce/orders/{id}/fulfillments.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get order. Squarespace GET /1.0/commerce/orders/{id}.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'List orders. Squarespace GET /1.0/commerce/orders.',
	},
	'productImages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one product image. Squarespace DELETE /v2/commerce/products/{productId}/images/{imageId}.',
	},
	'productImages.getStatus': {
		riskLevel: 'read',
		description:
			'Get image processing status. Squarespace GET /v2/commerce/products/{productId}/images/{imageId}/status.',
	},
	'productImages.reorder': {
		riskLevel: 'write',
		description:
			'Update product image order. Squarespace POST /v2/commerce/products/{productId}/images/{imageId}/order.',
	},
	'productImages.update': {
		riskLevel: 'write',
		description:
			'Update product image. Squarespace POST /v2/commerce/products/{productId}/images/{imageId}.',
	},
	'productImages.upload': {
		riskLevel: 'write',
		description:
			'Upload product image. Squarespace POST /v2/commerce/products/{productId}/images.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create product. Squarespace POST /v2/commerce/products.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete specified product. Squarespace DELETE /v2/commerce/products/{productId}.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get products. Squarespace GET /v2/commerce/products/{productIdCsvs}.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List products. Squarespace GET /v2/commerce/products.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update product. Squarespace POST /v2/commerce/products/{productId}.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Get profiles. Squarespace GET /1.0/profiles/{profileIdCsvs}.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description: 'List profiles. Squarespace GET /1.0/profiles.',
	},
	'storePages.list': {
		riskLevel: 'read',
		description: 'List store pages. Squarespace GET /1.0/commerce/store_pages.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Get transactions. Squarespace GET /1.0/commerce/transactions/{documentIds}.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'List transactions. Squarespace GET /1.0/commerce/transactions.',
	},
	'variants.associateImage': {
		riskLevel: 'write',
		description:
			'Associate variant image. Squarespace POST /v2/commerce/products/{productId}/variants/{variantId}/image.',
	},
	'variants.create': {
		riskLevel: 'write',
		description:
			'Create product variant. Squarespace POST /v2/commerce/products/{productId}/variants.',
	},
	'variants.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one product variant. Squarespace DELETE /v2/commerce/products/{productId}/variants/{variantId}.',
	},
	'variants.update': {
		riskLevel: 'write',
		description:
			'Update product variant. Squarespace POST /v2/commerce/products/{productId}/variants/{variantId}.',
	},
	'websites.get': {
		riskLevel: 'read',
		description:
			'Retrieves basic details about the website that owns the provided API key or OAuth token. Squarespace GET /1.0/authorization/website.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof squarespaceEndpointsNested
>;
