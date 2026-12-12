// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import {
	account,
	callback,
	callbackEvent,
	callbackInput,
	cardCreate,
	cardUpdate,
	catalog,
	catalogItem,
	customer,
	customerInput,
	customerList,
	dateTime,
	delivery,
	deliveryInput,
	deliveryQuote,
	id,
	location,
	locationUpdate,
	loyaltyCard,
	loyaltyOperation,
	loyaltyOperationInput,
	nameInput,
	order,
	orderInput,
	orderUpdate,
	pageOf,
	stockInput,
	stockResult,
	user,
} from './shapes';

const operations = {
	'locations.current': define('GET', '/v1/location', {}, location, {}),
	'locations.get': define(
		'GET',
		'/v1/locations/{location_id}',
		{ location_id: id },
		location,
		{},
	),
	'locations.list': define(
		'GET',
		'/v1/locations',
		{
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(location),
		{ query: ['count', 'cursor'], paged: true },
	),
	'locations.update': define(
		'PATCH',
		'/v1/locations/{location_id}',
		{ location_id: id, body: locationUpdate },
		location,
		{ body: 'body' },
	),
	'accounts.current': define('GET', '/v1/account', {}, account, {}),
	'accounts.get': define(
		'GET',
		'/v1/accounts/{account_id}',
		{ account_id: id },
		account,
		{},
	),
	'users.getMe': define('GET', '/v1/user', {}, user, {}),
	'orders.get': define(
		'GET',
		'/v1/locations/{location_id}/orders/{order_id}',
		{ location_id: id, order_id: id },
		order,
		{},
	),
	'orders.getCurrent': define(
		'GET',
		'/v1/location/orders/{order_id}',
		{ order_id: id },
		order,
		{},
	),
	'orders.list': define(
		'GET',
		'/v1/location/orders',
		{
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			status: z.string().optional(),
			private_ref: z.string().optional(),
			customer_id: z.string().optional(),
			created_by: z.string().optional(),
			after: dateTime.optional(),
			before: dateTime.optional(),
		},
		pageOf(order),
		{
			query: [
				'count',
				'cursor',
				'status',
				'private_ref',
				'customer_id',
				'created_by',
				'after',
				'before',
			],
			paged: true,
		},
	),
	'orders.listForLocation': define(
		'GET',
		'/v1/locations/{location_id}/orders',
		{
			location_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			status: z.string().optional(),
			private_ref: z.string().optional(),
			customer_id: z.string().optional(),
			created_by: z.string().optional(),
			after: dateTime.optional(),
			before: dateTime.optional(),
		},
		pageOf(order),
		{
			query: [
				'count',
				'cursor',
				'status',
				'private_ref',
				'customer_id',
				'created_by',
				'after',
				'before',
			],
			paged: true,
		},
	),
	'orders.listForAccount': define(
		'GET',
		'/v1/account/orders',
		{
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			status: z.string().optional(),
			private_ref: z.string().optional(),
			customer_id: z.string().optional(),
			created_by: z.string().optional(),
			after: dateTime.optional(),
			before: dateTime.optional(),
		},
		pageOf(order),
		{
			query: [
				'count',
				'cursor',
				'status',
				'private_ref',
				'customer_id',
				'created_by',
				'after',
				'before',
			],
			paged: true,
		},
	),
	'orders.create': define(
		'POST',
		'/v1/location/orders',
		{ body: orderInput },
		order,
		{ body: 'body' },
	),
	'orders.update': define(
		'PATCH',
		'/v1/locations/{location_id}/orders/{order_id}',
		{ location_id: id, order_id: id, body: orderUpdate },
		order,
		{ body: 'body' },
	),
	'deliveries.get': define(
		'GET',
		'/v1/locations/{location_id}/orders/{order_id}/delivery',
		{ location_id: id, order_id: id },
		delivery,
		{},
	),
	'deliveries.create': define(
		'POST',
		'/v1/locations/{location_id}/orders/{order_id}/delivery',
		{ location_id: id, order_id: id, body: deliveryInput },
		delivery,
		{ body: 'body' },
	),
	'deliveries.update': define(
		'PATCH',
		'/v1/locations/{location_id}/orders/{order_id}/delivery',
		{ location_id: id, order_id: id, body: deliveryInput.partial() },
		delivery,
		{ body: 'body' },
	),
	'deliveryQuotes.list': define(
		'GET',
		'/v1/locations/{location_id}/orders/{order_id}/delivery_quotes',
		{ location_id: id, order_id: id },
		z.array(deliveryQuote),
		{},
	),
	'deliveryQuotes.get': define(
		'GET',
		'/v1/locations/{location_id}/orders/{order_id}/delivery_quotes/{id}',
		{ location_id: id, order_id: id, id: id },
		deliveryQuote,
		{},
	),
	'deliveryQuotes.accept': define(
		'POST',
		'/v1/locations/{location_id}/orders/{order_id}/delivery_quotes/{id}/accept',
		{ location_id: id, order_id: id, id: id },
		deliveryQuote,
		{},
	),
	'catalogs.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}',
		{ catalog_id: id },
		catalog,
		{},
	),
	'catalogs.listForLocation': define(
		'GET',
		'/v1/locations/{location_id}/catalogs',
		{ location_id: id },
		z.array(catalog),
		{},
	),
	'catalogs.listForAccount': define(
		'GET',
		'/v1/accounts/{account_id}/catalogs',
		{ account_id: id },
		z.array(catalog),
		{},
	),
	'catalogCategories.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/categories',
		{
			catalog_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogCategories.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/categories/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogProducts.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/products',
		{
			catalog_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogProducts.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/products/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogOptionLists.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/option_lists',
		{
			catalog_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogOptionLists.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/option_lists/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogDiscounts.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/discounts',
		{
			catalog_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogDiscounts.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/discounts/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogCharges.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/charges',
		{
			catalog_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogCharges.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/charges/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogDeals.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/deals',
		{
			catalog_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogDeals.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/deals/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogImages.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/images',
		{ catalog_id: id, private_ref: z.string().optional() },
		z.array(catalogItem),
		{ query: ['private_ref'] },
	),
	'catalogImages.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/images/{id}',
		{ catalog_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogSkus.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/products/{product_id}/skus',
		{
			catalog_id: id,
			product_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogSkus.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/products/{product_id}/skus/{id}',
		{ catalog_id: id, product_id: id, id: id },
		catalogItem,
		{},
	),
	'catalogOptions.list': define(
		'GET',
		'/v1/catalogs/{catalog_id}/option_lists/{option_list_id}/options',
		{
			catalog_id: id,
			option_list_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(catalogItem),
		{ query: ['count', 'cursor'], paged: true },
	),
	'catalogOptions.get': define(
		'GET',
		'/v1/catalogs/{catalog_id}/option_lists/{option_list_id}/options/{id}',
		{ catalog_id: id, option_list_id: id, id: id },
		catalogItem,
		{},
	),
	'inventory.list': define(
		'GET',
		'/v1/location/inventory',
		{},
		z.array(stockResult),
		{},
	),
	'inventory.listForCatalog': define(
		'GET',
		'/v1/catalogs/{catalog_id}/locations/{location_id}/inventory',
		{ catalog_id: id, location_id: id },
		z.array(stockResult),
		{},
	),
	'inventory.patch': define(
		'PATCH',
		'/v1/location/inventory',
		{ body: z.array(stockInput).min(1) },
		z.array(stockResult),
		{ body: 'body' },
	),
	'inventory.replace': define(
		'PUT',
		'/v1/location/inventory',
		{ body: z.array(stockInput) },
		z.array(stockResult),
		{ body: 'body' },
	),
	'inventory.patchForCatalog': define(
		'PATCH',
		'/v1/catalogs/{catalog_id}/locations/{location_id}/inventory',
		{ catalog_id: id, location_id: id, body: z.array(stockInput).min(1) },
		z.array(stockResult),
		{ body: 'body' },
	),
	'inventory.replaceForCatalog': define(
		'PUT',
		'/v1/catalogs/{catalog_id}/locations/{location_id}/inventory',
		{ catalog_id: id, location_id: id, body: z.array(stockInput) },
		z.array(stockResult),
		{ body: 'body' },
	),
	'customerLists.get': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}',
		{ customer_list_id: id },
		customerList,
		{},
	),
	'customerLists.listForLocation': define(
		'GET',
		'/v1/locations/{location_id}/customer_lists',
		{
			location_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(customerList),
		{ query: ['count', 'cursor'], paged: true },
	),
	'customerLists.listForAccount': define(
		'GET',
		'/v1/accounts/{account_id}/customer_lists',
		{
			account_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(customerList),
		{ query: ['count', 'cursor'], paged: true },
	),
	'customerLists.createForLocation': define(
		'POST',
		'/v1/locations/{location_id}/customer_lists',
		{ location_id: id, body: nameInput },
		customerList,
		{ body: 'body' },
	),
	'customerLists.update': define(
		'PATCH',
		'/v1/customer_lists/{customer_list_id}',
		{ customer_list_id: id, body: nameInput },
		customerList,
		{ body: 'body' },
	),
	'customerLists.delete': define(
		'DELETE',
		'/v1/customer_lists/{customer_list_id}',
		{ customer_list_id: id },
		z.never(),
		{},
	),
	'customers.get': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}/customers/{customer_id}',
		{ customer_list_id: id, customer_id: id },
		customer,
		{},
	),
	'customers.list': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}/customers',
		{
			customer_list_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			private_ref: z.string().optional(),
			email: z.string().optional(),
			phone: z.string().optional(),
		},
		pageOf(customer),
		{
			query: ['count', 'cursor', 'private_ref', 'email', 'phone'],
			paged: true,
		},
	),
	'customers.create': define(
		'POST',
		'/v1/customer_lists/{customer_list_id}/customers',
		{ customer_list_id: id, body: customerInput },
		customer,
		{ body: 'body' },
	),
	'customers.update': define(
		'PATCH',
		'/v1/customer_lists/{customer_list_id}/customers/{customer_id}',
		{ customer_list_id: id, customer_id: id, body: customerInput },
		customer,
		{ body: 'body' },
	),
	'customers.anonymise': define(
		'POST',
		'/v1/customer_lists/{customer_list_id}/customers/{customer_id}/anonymise',
		{ customer_list_id: id, customer_id: id },
		customer,
		{},
	),
	'loyaltyCards.get': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards/{loyalty_card_id}',
		{ customer_list_id: id, loyalty_card_id: id },
		loyaltyCard,
		{},
	),
	'loyaltyCards.list': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards',
		{
			customer_list_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(loyaltyCard),
		{ query: ['count', 'cursor'], paged: true },
	),
	'loyaltyCards.create': define(
		'POST',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards',
		{ customer_list_id: id, body: cardCreate },
		loyaltyCard,
		{ body: 'body' },
	),
	'loyaltyCards.update': define(
		'PATCH',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards/{loyalty_card_id}',
		{ customer_list_id: id, loyalty_card_id: id, body: cardUpdate },
		loyaltyCard,
		{ body: 'body' },
	),
	'loyaltyOperations.list': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards/{loyalty_card_id}/operations',
		{
			customer_list_id: id,
			loyalty_card_id: id,
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(loyaltyOperation),
		{ query: ['count', 'cursor'], paged: true },
	),
	'loyaltyOperations.get': define(
		'GET',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards/{loyalty_card_id}/operations/{operation_id}',
		{ customer_list_id: id, loyalty_card_id: id, operation_id: id },
		loyaltyOperation,
		{},
	),
	'loyaltyOperations.create': define(
		'POST',
		'/v1/customer_lists/{customer_list_id}/loyalty_cards/{loyalty_card_id}/operations',
		{ customer_list_id: id, loyalty_card_id: id, body: loyaltyOperationInput },
		loyaltyOperation,
		{ body: 'body' },
	),
	'callbacks.get': define('GET', '/v1/callback', {}, callback, {}),
	'callbacks.upsert': define(
		'POST',
		'/v1/callback',
		{ body: callbackInput },
		callback,
		{ body: 'body' },
	),
	'callbacks.delete': define('DELETE', '/v1/callback', {}, z.never(), {}),
	'callbackEvents.list': define(
		'GET',
		'/v1/callback/events',
		{
			count: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		},
		pageOf(callbackEvent),
		{ query: ['count', 'cursor'], paged: true },
	),
	'callbackEvents.get': define(
		'GET',
		'/v1/callback/events/{event_id}',
		{ event_id: id },
		callbackEvent,
		{},
	),
	'callbackEvents.acknowledge': define(
		'DELETE',
		'/v1/callback/events/{event_id}',
		{ event_id: id },
		z.never(),
		{},
	),
} as const;
export const endpoints = {
	locations: {
		current: operations['locations.current'].endpoint,
		get: operations['locations.get'].endpoint,
		list: operations['locations.list'].endpoint,
		update: operations['locations.update'].endpoint,
	},
	accounts: {
		current: operations['accounts.current'].endpoint,
		get: operations['accounts.get'].endpoint,
	},
	users: {
		getMe: operations['users.getMe'].endpoint,
	},
	orders: {
		get: operations['orders.get'].endpoint,
		getCurrent: operations['orders.getCurrent'].endpoint,
		list: operations['orders.list'].endpoint,
		listForLocation: operations['orders.listForLocation'].endpoint,
		listForAccount: operations['orders.listForAccount'].endpoint,
		create: operations['orders.create'].endpoint,
		update: operations['orders.update'].endpoint,
	},
	deliveries: {
		get: operations['deliveries.get'].endpoint,
		create: operations['deliveries.create'].endpoint,
		update: operations['deliveries.update'].endpoint,
	},
	deliveryQuotes: {
		list: operations['deliveryQuotes.list'].endpoint,
		get: operations['deliveryQuotes.get'].endpoint,
		accept: operations['deliveryQuotes.accept'].endpoint,
	},
	catalogs: {
		get: operations['catalogs.get'].endpoint,
		listForLocation: operations['catalogs.listForLocation'].endpoint,
		listForAccount: operations['catalogs.listForAccount'].endpoint,
	},
	catalogCategories: {
		list: operations['catalogCategories.list'].endpoint,
		get: operations['catalogCategories.get'].endpoint,
	},
	catalogProducts: {
		list: operations['catalogProducts.list'].endpoint,
		get: operations['catalogProducts.get'].endpoint,
	},
	catalogOptionLists: {
		list: operations['catalogOptionLists.list'].endpoint,
		get: operations['catalogOptionLists.get'].endpoint,
	},
	catalogDiscounts: {
		list: operations['catalogDiscounts.list'].endpoint,
		get: operations['catalogDiscounts.get'].endpoint,
	},
	catalogCharges: {
		list: operations['catalogCharges.list'].endpoint,
		get: operations['catalogCharges.get'].endpoint,
	},
	catalogDeals: {
		list: operations['catalogDeals.list'].endpoint,
		get: operations['catalogDeals.get'].endpoint,
	},
	catalogImages: {
		list: operations['catalogImages.list'].endpoint,
		get: operations['catalogImages.get'].endpoint,
	},
	catalogSkus: {
		list: operations['catalogSkus.list'].endpoint,
		get: operations['catalogSkus.get'].endpoint,
	},
	catalogOptions: {
		list: operations['catalogOptions.list'].endpoint,
		get: operations['catalogOptions.get'].endpoint,
	},
	inventory: {
		list: operations['inventory.list'].endpoint,
		listForCatalog: operations['inventory.listForCatalog'].endpoint,
		patch: operations['inventory.patch'].endpoint,
		replace: operations['inventory.replace'].endpoint,
		patchForCatalog: operations['inventory.patchForCatalog'].endpoint,
		replaceForCatalog: operations['inventory.replaceForCatalog'].endpoint,
	},
	customerLists: {
		get: operations['customerLists.get'].endpoint,
		listForLocation: operations['customerLists.listForLocation'].endpoint,
		listForAccount: operations['customerLists.listForAccount'].endpoint,
		createForLocation: operations['customerLists.createForLocation'].endpoint,
		update: operations['customerLists.update'].endpoint,
		delete: operations['customerLists.delete'].endpoint,
	},
	customers: {
		get: operations['customers.get'].endpoint,
		list: operations['customers.list'].endpoint,
		create: operations['customers.create'].endpoint,
		update: operations['customers.update'].endpoint,
		anonymise: operations['customers.anonymise'].endpoint,
	},
	loyaltyCards: {
		get: operations['loyaltyCards.get'].endpoint,
		list: operations['loyaltyCards.list'].endpoint,
		create: operations['loyaltyCards.create'].endpoint,
		update: operations['loyaltyCards.update'].endpoint,
	},
	loyaltyOperations: {
		list: operations['loyaltyOperations.list'].endpoint,
		get: operations['loyaltyOperations.get'].endpoint,
		create: operations['loyaltyOperations.create'].endpoint,
	},
	callbacks: {
		get: operations['callbacks.get'].endpoint,
		upsert: operations['callbacks.upsert'].endpoint,
		delete: operations['callbacks.delete'].endpoint,
	},
	callbackEvents: {
		list: operations['callbackEvents.list'].endpoint,
		get: operations['callbackEvents.get'].endpoint,
		acknowledge: operations['callbackEvents.acknowledge'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'locations.current': {
		input: operations['locations.current'].input,
		output: operations['locations.current'].output,
	},
	'locations.get': {
		input: operations['locations.get'].input,
		output: operations['locations.get'].output,
	},
	'locations.list': {
		input: operations['locations.list'].input,
		output: operations['locations.list'].output,
	},
	'locations.update': {
		input: operations['locations.update'].input,
		output: operations['locations.update'].output,
	},
	'accounts.current': {
		input: operations['accounts.current'].input,
		output: operations['accounts.current'].output,
	},
	'accounts.get': {
		input: operations['accounts.get'].input,
		output: operations['accounts.get'].output,
	},
	'users.getMe': {
		input: operations['users.getMe'].input,
		output: operations['users.getMe'].output,
	},
	'orders.get': {
		input: operations['orders.get'].input,
		output: operations['orders.get'].output,
	},
	'orders.getCurrent': {
		input: operations['orders.getCurrent'].input,
		output: operations['orders.getCurrent'].output,
	},
	'orders.list': {
		input: operations['orders.list'].input,
		output: operations['orders.list'].output,
	},
	'orders.listForLocation': {
		input: operations['orders.listForLocation'].input,
		output: operations['orders.listForLocation'].output,
	},
	'orders.listForAccount': {
		input: operations['orders.listForAccount'].input,
		output: operations['orders.listForAccount'].output,
	},
	'orders.create': {
		input: operations['orders.create'].input,
		output: operations['orders.create'].output,
	},
	'orders.update': {
		input: operations['orders.update'].input,
		output: operations['orders.update'].output,
	},
	'deliveries.get': {
		input: operations['deliveries.get'].input,
		output: operations['deliveries.get'].output,
	},
	'deliveries.create': {
		input: operations['deliveries.create'].input,
		output: operations['deliveries.create'].output,
	},
	'deliveries.update': {
		input: operations['deliveries.update'].input,
		output: operations['deliveries.update'].output,
	},
	'deliveryQuotes.list': {
		input: operations['deliveryQuotes.list'].input,
		output: operations['deliveryQuotes.list'].output,
	},
	'deliveryQuotes.get': {
		input: operations['deliveryQuotes.get'].input,
		output: operations['deliveryQuotes.get'].output,
	},
	'deliveryQuotes.accept': {
		input: operations['deliveryQuotes.accept'].input,
		output: operations['deliveryQuotes.accept'].output,
	},
	'catalogs.get': {
		input: operations['catalogs.get'].input,
		output: operations['catalogs.get'].output,
	},
	'catalogs.listForLocation': {
		input: operations['catalogs.listForLocation'].input,
		output: operations['catalogs.listForLocation'].output,
	},
	'catalogs.listForAccount': {
		input: operations['catalogs.listForAccount'].input,
		output: operations['catalogs.listForAccount'].output,
	},
	'catalogCategories.list': {
		input: operations['catalogCategories.list'].input,
		output: operations['catalogCategories.list'].output,
	},
	'catalogCategories.get': {
		input: operations['catalogCategories.get'].input,
		output: operations['catalogCategories.get'].output,
	},
	'catalogProducts.list': {
		input: operations['catalogProducts.list'].input,
		output: operations['catalogProducts.list'].output,
	},
	'catalogProducts.get': {
		input: operations['catalogProducts.get'].input,
		output: operations['catalogProducts.get'].output,
	},
	'catalogOptionLists.list': {
		input: operations['catalogOptionLists.list'].input,
		output: operations['catalogOptionLists.list'].output,
	},
	'catalogOptionLists.get': {
		input: operations['catalogOptionLists.get'].input,
		output: operations['catalogOptionLists.get'].output,
	},
	'catalogDiscounts.list': {
		input: operations['catalogDiscounts.list'].input,
		output: operations['catalogDiscounts.list'].output,
	},
	'catalogDiscounts.get': {
		input: operations['catalogDiscounts.get'].input,
		output: operations['catalogDiscounts.get'].output,
	},
	'catalogCharges.list': {
		input: operations['catalogCharges.list'].input,
		output: operations['catalogCharges.list'].output,
	},
	'catalogCharges.get': {
		input: operations['catalogCharges.get'].input,
		output: operations['catalogCharges.get'].output,
	},
	'catalogDeals.list': {
		input: operations['catalogDeals.list'].input,
		output: operations['catalogDeals.list'].output,
	},
	'catalogDeals.get': {
		input: operations['catalogDeals.get'].input,
		output: operations['catalogDeals.get'].output,
	},
	'catalogImages.list': {
		input: operations['catalogImages.list'].input,
		output: operations['catalogImages.list'].output,
	},
	'catalogImages.get': {
		input: operations['catalogImages.get'].input,
		output: operations['catalogImages.get'].output,
	},
	'catalogSkus.list': {
		input: operations['catalogSkus.list'].input,
		output: operations['catalogSkus.list'].output,
	},
	'catalogSkus.get': {
		input: operations['catalogSkus.get'].input,
		output: operations['catalogSkus.get'].output,
	},
	'catalogOptions.list': {
		input: operations['catalogOptions.list'].input,
		output: operations['catalogOptions.list'].output,
	},
	'catalogOptions.get': {
		input: operations['catalogOptions.get'].input,
		output: operations['catalogOptions.get'].output,
	},
	'inventory.list': {
		input: operations['inventory.list'].input,
		output: operations['inventory.list'].output,
	},
	'inventory.listForCatalog': {
		input: operations['inventory.listForCatalog'].input,
		output: operations['inventory.listForCatalog'].output,
	},
	'inventory.patch': {
		input: operations['inventory.patch'].input,
		output: operations['inventory.patch'].output,
	},
	'inventory.replace': {
		input: operations['inventory.replace'].input,
		output: operations['inventory.replace'].output,
	},
	'inventory.patchForCatalog': {
		input: operations['inventory.patchForCatalog'].input,
		output: operations['inventory.patchForCatalog'].output,
	},
	'inventory.replaceForCatalog': {
		input: operations['inventory.replaceForCatalog'].input,
		output: operations['inventory.replaceForCatalog'].output,
	},
	'customerLists.get': {
		input: operations['customerLists.get'].input,
		output: operations['customerLists.get'].output,
	},
	'customerLists.listForLocation': {
		input: operations['customerLists.listForLocation'].input,
		output: operations['customerLists.listForLocation'].output,
	},
	'customerLists.listForAccount': {
		input: operations['customerLists.listForAccount'].input,
		output: operations['customerLists.listForAccount'].output,
	},
	'customerLists.createForLocation': {
		input: operations['customerLists.createForLocation'].input,
		output: operations['customerLists.createForLocation'].output,
	},
	'customerLists.update': {
		input: operations['customerLists.update'].input,
		output: operations['customerLists.update'].output,
	},
	'customerLists.delete': {
		input: operations['customerLists.delete'].input,
		output: operations['customerLists.delete'].output,
	},
	'customers.get': {
		input: operations['customers.get'].input,
		output: operations['customers.get'].output,
	},
	'customers.list': {
		input: operations['customers.list'].input,
		output: operations['customers.list'].output,
	},
	'customers.create': {
		input: operations['customers.create'].input,
		output: operations['customers.create'].output,
	},
	'customers.update': {
		input: operations['customers.update'].input,
		output: operations['customers.update'].output,
	},
	'customers.anonymise': {
		input: operations['customers.anonymise'].input,
		output: operations['customers.anonymise'].output,
	},
	'loyaltyCards.get': {
		input: operations['loyaltyCards.get'].input,
		output: operations['loyaltyCards.get'].output,
	},
	'loyaltyCards.list': {
		input: operations['loyaltyCards.list'].input,
		output: operations['loyaltyCards.list'].output,
	},
	'loyaltyCards.create': {
		input: operations['loyaltyCards.create'].input,
		output: operations['loyaltyCards.create'].output,
	},
	'loyaltyCards.update': {
		input: operations['loyaltyCards.update'].input,
		output: operations['loyaltyCards.update'].output,
	},
	'loyaltyOperations.list': {
		input: operations['loyaltyOperations.list'].input,
		output: operations['loyaltyOperations.list'].output,
	},
	'loyaltyOperations.get': {
		input: operations['loyaltyOperations.get'].input,
		output: operations['loyaltyOperations.get'].output,
	},
	'loyaltyOperations.create': {
		input: operations['loyaltyOperations.create'].input,
		output: operations['loyaltyOperations.create'].output,
	},
	'callbacks.get': {
		input: operations['callbacks.get'].input,
		output: operations['callbacks.get'].output,
	},
	'callbacks.upsert': {
		input: operations['callbacks.upsert'].input,
		output: operations['callbacks.upsert'].output,
	},
	'callbacks.delete': {
		input: operations['callbacks.delete'].input,
		output: operations['callbacks.delete'].output,
	},
	'callbackEvents.list': {
		input: operations['callbackEvents.list'].input,
		output: operations['callbackEvents.list'].output,
	},
	'callbackEvents.get': {
		input: operations['callbackEvents.get'].input,
		output: operations['callbackEvents.get'].output,
	},
	'callbackEvents.acknowledge': {
		input: operations['callbackEvents.acknowledge'].input,
		output: operations['callbackEvents.acknowledge'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'locations.current': {
		riskLevel: 'read',
		description: 'Read the location attached to the connection.',
	},
	'locations.get': { riskLevel: 'read', description: 'Read a location by ID.' },
	'locations.list': {
		riskLevel: 'read',
		description: 'List locations visible to the account connection.',
	},
	'locations.update': {
		riskLevel: 'destructive',
		description:
			'Change location hours, preparation time, or order acceptance.',
	},
	'accounts.current': {
		riskLevel: 'read',
		description: 'Read the account attached to the connection.',
	},
	'accounts.get': { riskLevel: 'read', description: 'Read an account by ID.' },
	'users.getMe': {
		riskLevel: 'read',
		description: 'Read the OAuth user profile. Requires profile scope.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Read an order at a location.',
	},
	'orders.getCurrent': {
		riskLevel: 'read',
		description: 'Read an order at the connected location.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'List orders for the connected location.',
	},
	'orders.listForLocation': {
		riskLevel: 'read',
		description: 'List orders at a location.',
	},
	'orders.listForAccount': {
		riskLevel: 'read',
		description: 'List orders across the connected account.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description: 'Create an order at the connected location.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			'Update an order and its items, charges, discounts, or payments.',
	},
	'deliveries.get': {
		riskLevel: 'read',
		description: 'Read a delivery attached to an order.',
	},
	'deliveries.create': {
		riskLevel: 'destructive',
		description: 'Attach a delivery to an order.',
	},
	'deliveries.update': {
		riskLevel: 'destructive',
		description: 'Update a delivery and its carrier status.',
	},
	'deliveryQuotes.list': {
		riskLevel: 'read',
		description: 'Read the delivery quotes for an order.',
	},
	'deliveryQuotes.get': {
		riskLevel: 'read',
		description: 'Read a delivery quote.',
	},
	'deliveryQuotes.accept': {
		riskLevel: 'destructive',
		description: 'Accept a delivery quote for an order.',
	},
	'catalogs.get': { riskLevel: 'read', description: 'Read the full catalog.' },
	'catalogs.listForLocation': {
		riskLevel: 'read',
		description: 'List catalogs available to a location.',
	},
	'catalogs.listForAccount': {
		riskLevel: 'read',
		description: 'List catalogs available to an account.',
	},
	'catalogCategories.list': {
		riskLevel: 'read',
		description: 'List catalog categorys.',
	},
	'catalogCategories.get': {
		riskLevel: 'read',
		description: 'Read one catalog category.',
	},
	'catalogProducts.list': {
		riskLevel: 'read',
		description: 'List catalog products.',
	},
	'catalogProducts.get': {
		riskLevel: 'read',
		description: 'Read one catalog product.',
	},
	'catalogOptionLists.list': {
		riskLevel: 'read',
		description: 'List catalog option lists.',
	},
	'catalogOptionLists.get': {
		riskLevel: 'read',
		description: 'Read one catalog option list.',
	},
	'catalogDiscounts.list': {
		riskLevel: 'read',
		description: 'List catalog discounts.',
	},
	'catalogDiscounts.get': {
		riskLevel: 'read',
		description: 'Read one catalog discount.',
	},
	'catalogCharges.list': {
		riskLevel: 'read',
		description: 'List catalog charges.',
	},
	'catalogCharges.get': {
		riskLevel: 'read',
		description: 'Read one catalog charge.',
	},
	'catalogDeals.list': {
		riskLevel: 'read',
		description: 'List catalog deals.',
	},
	'catalogDeals.get': {
		riskLevel: 'read',
		description: 'Read one catalog deal.',
	},
	'catalogImages.list': {
		riskLevel: 'read',
		description: 'List catalog images.',
	},
	'catalogImages.get': {
		riskLevel: 'read',
		description: 'Read one catalog image.',
	},
	'catalogSkus.list': {
		riskLevel: 'read',
		description: 'List entries for the parent catalog resource.',
	},
	'catalogSkus.get': {
		riskLevel: 'read',
		description: 'Read one entry for the parent catalog resource.',
	},
	'catalogOptions.list': {
		riskLevel: 'read',
		description: 'List entries for the parent catalog resource.',
	},
	'catalogOptions.get': {
		riskLevel: 'read',
		description: 'Read one entry for the parent catalog resource.',
	},
	'inventory.list': {
		riskLevel: 'read',
		description: 'Read stock at the connected location.',
	},
	'inventory.listForCatalog': {
		riskLevel: 'read',
		description: 'Read stock for a catalog at a location.',
	},
	'inventory.patch': {
		riskLevel: 'write',
		description: 'Update only the specified stock entries.',
	},
	'inventory.replace': {
		riskLevel: 'destructive',
		description:
			'Replace this inventory and reset entries omitted from the request.',
	},
	'inventory.patchForCatalog': {
		riskLevel: 'write',
		description: 'Update only the specified stock entries.',
	},
	'inventory.replaceForCatalog': {
		riskLevel: 'destructive',
		description:
			'Replace this inventory and reset entries omitted from the request.',
	},
	'customerLists.get': {
		riskLevel: 'read',
		description: 'Read a customer list.',
	},
	'customerLists.listForLocation': {
		riskLevel: 'read',
		description: 'List customer lists visible to a location.',
	},
	'customerLists.listForAccount': {
		riskLevel: 'read',
		description: 'List customer lists visible to an account.',
	},
	'customerLists.createForLocation': {
		riskLevel: 'write',
		description: 'Create a customer list at a location.',
	},
	'customerLists.update': {
		riskLevel: 'write',
		description: 'Rename a customer list.',
	},
	'customerLists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a customer list and the customers and loyalty cards it contains.',
	},
	'customers.get': { riskLevel: 'read', description: 'Read a customer by ID.' },
	'customers.list': {
		riskLevel: 'read',
		description: 'List customers by private ref, email or phone.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a customer in a customer list.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description: 'Update a customer.',
	},
	'customers.anonymise': {
		riskLevel: 'destructive',
		description: 'Anonymise a customer and their identifying details.',
	},
	'loyaltyCards.get': {
		riskLevel: 'read',
		description: 'Read a customer loyalty card.',
	},
	'loyaltyCards.list': {
		riskLevel: 'read',
		description: 'List loyalty cards in a customer list.',
	},
	'loyaltyCards.create': {
		riskLevel: 'write',
		description: 'Issue a loyalty card to a customer.',
	},
	'loyaltyCards.update': {
		riskLevel: 'write',
		description: 'Edit a loyalty card name or reference.',
	},
	'loyaltyOperations.list': {
		riskLevel: 'read',
		description: 'List a loyalty card’s balance operations.',
	},
	'loyaltyOperations.get': {
		riskLevel: 'read',
		description: 'Read a loyalty balance operation.',
	},
	'loyaltyOperations.create': {
		riskLevel: 'destructive',
		description: 'Record a positive or negative loyalty points adjustment.',
	},
	'callbacks.get': {
		riskLevel: 'read',
		description: 'Read the callback endpoint and events for this connection.',
	},
	'callbacks.upsert': {
		riskLevel: 'destructive',
		description:
			'Replace the callback and the event subscriptions for this connection.',
	},
	'callbacks.delete': {
		riskLevel: 'destructive',
		description: 'Unregister the callback and its subscribed events.',
	},
	'callbackEvents.list': {
		riskLevel: 'read',
		description: 'List unacknowledged callback events.',
	},
	'callbackEvents.get': {
		riskLevel: 'read',
		description: 'Read a callback event and its recorded state.',
	},
	'callbackEvents.acknowledge': {
		riskLevel: 'destructive',
		description: 'Acknowledge and delete a callback event.',
	},
} as const;
