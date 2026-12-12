// Generated with endpoints/operation-types.ts from Channel3's OpenAPI spec:
// one entry per operation in channel3-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { channel3SchemaEntry } from './openapi-schema';
import { createChannel3Operation as op } from './operations';

export const channel3EndpointsNested = {
	brands: {
		get: op('brands.get'),
		list: op('brands.list'),
		search: op('brands.search'),
	},
	categories: {
		get: op('categories.get'),
		list: op('categories.list'),
		search: op('categories.search'),
	},
	collections: {
		create: op('collections.create'),
		delete: op('collections.delete'),
		get: op('collections.get'),
		list: op('collections.list'),
		update: op('collections.update'),
	},
	conversations: {
		createTurn: op('conversations.createTurn'),
		get: op('conversations.get'),
		revokeClientToken: op('conversations.revokeClientToken'),
	},
	health: {
		get: op('health.get'),
	},
	priceTracking: {
		listHistory: op('priceTracking.listHistory'),
		listSubscriptions: op('priceTracking.listSubscriptions'),
		start: op('priceTracking.start'),
		stop: op('priceTracking.stop'),
	},
	products: {
		browse: op('products.browse'),
		createSticker: op('products.createSticker'),
		findCommission: op('products.findCommission'),
		findInImage: op('products.findInImage'),
		findSimilar: op('products.findSimilar'),
		get: op('products.get'),
		lookup: op('products.lookup'),
		search: op('products.search'),
		searchByImage: op('products.searchByImage'),
	},
	reporting: {
		getUsage: op('reporting.getUsage'),
		listClicks: op('reporting.listClicks'),
		listTransactions: op('reporting.listTransactions'),
		submitFeedback: op('reporting.submitFeedback'),
	},
	reviews: {
		list: op('reviews.list'),
		submit: op('reviews.submit'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		create: op('subscriptions.create'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
	},
	ucp: {
		getBuyerProfile: op('ucp.getBuyerProfile'),
		getCatalogProfile: op('ucp.getCatalogProfile'),
		getCatalogProfileVersion: op('ucp.getCatalogProfileVersion'),
	},
	websites: {
		get: op('websites.get'),
		list: op('websites.list'),
		search: op('websites.search'),
	},
} as const;

export const channel3EndpointSchemas = {
	'brands.get': channel3SchemaEntry('brands.get'),
	'brands.list': channel3SchemaEntry('brands.list'),
	'brands.search': channel3SchemaEntry('brands.search'),
	'categories.get': channel3SchemaEntry('categories.get'),
	'categories.list': channel3SchemaEntry('categories.list'),
	'categories.search': channel3SchemaEntry('categories.search'),
	'collections.create': channel3SchemaEntry('collections.create'),
	'collections.delete': channel3SchemaEntry('collections.delete'),
	'collections.get': channel3SchemaEntry('collections.get'),
	'collections.list': channel3SchemaEntry('collections.list'),
	'collections.update': channel3SchemaEntry('collections.update'),
	'conversations.createTurn': channel3SchemaEntry('conversations.createTurn'),
	'conversations.get': channel3SchemaEntry('conversations.get'),
	'conversations.revokeClientToken': channel3SchemaEntry(
		'conversations.revokeClientToken',
	),
	'health.get': channel3SchemaEntry('health.get'),
	'priceTracking.listHistory': channel3SchemaEntry('priceTracking.listHistory'),
	'priceTracking.listSubscriptions': channel3SchemaEntry(
		'priceTracking.listSubscriptions',
	),
	'priceTracking.start': channel3SchemaEntry('priceTracking.start'),
	'priceTracking.stop': channel3SchemaEntry('priceTracking.stop'),
	'products.browse': channel3SchemaEntry('products.browse'),
	'products.createSticker': channel3SchemaEntry('products.createSticker'),
	'products.findCommission': channel3SchemaEntry('products.findCommission'),
	'products.findInImage': channel3SchemaEntry('products.findInImage'),
	'products.findSimilar': channel3SchemaEntry('products.findSimilar'),
	'products.get': channel3SchemaEntry('products.get'),
	'products.lookup': channel3SchemaEntry('products.lookup'),
	'products.search': channel3SchemaEntry('products.search'),
	'products.searchByImage': channel3SchemaEntry('products.searchByImage'),
	'reporting.getUsage': channel3SchemaEntry('reporting.getUsage'),
	'reporting.listClicks': channel3SchemaEntry('reporting.listClicks'),
	'reporting.listTransactions': channel3SchemaEntry(
		'reporting.listTransactions',
	),
	'reporting.submitFeedback': channel3SchemaEntry('reporting.submitFeedback'),
	'reviews.list': channel3SchemaEntry('reviews.list'),
	'reviews.submit': channel3SchemaEntry('reviews.submit'),
	'subscriptions.cancel': channel3SchemaEntry('subscriptions.cancel'),
	'subscriptions.create': channel3SchemaEntry('subscriptions.create'),
	'subscriptions.get': channel3SchemaEntry('subscriptions.get'),
	'subscriptions.list': channel3SchemaEntry('subscriptions.list'),
	'ucp.getBuyerProfile': channel3SchemaEntry('ucp.getBuyerProfile'),
	'ucp.getCatalogProfile': channel3SchemaEntry('ucp.getCatalogProfile'),
	'ucp.getCatalogProfileVersion': channel3SchemaEntry(
		'ucp.getCatalogProfileVersion',
	),
	'websites.get': channel3SchemaEntry('websites.get'),
	'websites.list': channel3SchemaEntry('websites.list'),
	'websites.search': channel3SchemaEntry('websites.search'),
} satisfies RequiredPluginEndpointSchemas<typeof channel3EndpointsNested>;

export const channel3EndpointMeta = {
	'brands.get': {
		riskLevel: 'read',
		description: 'Get detailed information about a specific brand by its ID.',
	},
	'brands.list': {
		riskLevel: 'read',
		description:
			'Paginated list of brands, capped at the top 5,000. With `category_ids`, lists the brands selling those categories — best first, each category contributing at most its top 1,000.',
	},
	'brands.search': {
		riskLevel: 'read',
		description:
			"Search brands by free-text query, optionally within categories. Category filtering matches within each category's top 1,000 brands.",
	},
	'categories.get': {
		riskLevel: 'read',
		description: 'Look up a category by slug.',
	},
	'categories.list': {
		riskLevel: 'read',
		description: 'Paginated list of all categories.',
	},
	'categories.search': {
		riskLevel: 'read',
		description: 'Search categories by keyword match and semantic similarity.',
	},
	'collections.create': {
		riskLevel: 'destructive',
		description:
			'Create a collection. Clauses are optional so an empty collection can be curated later. Invalid brand, website, or category ids, including ids in exclude lists, return 422.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		description: 'Delete a collection.',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			'Get a collection. Merged brand ids are rewritten to the surviving brand.',
	},
	'collections.list': {
		riskLevel: 'read',
		description: 'List collections, optionally filtered to one partner user.',
	},
	'collections.update': {
		riskLevel: 'destructive',
		description:
			'Rename a collection and/or add, replace, or remove clauses by id.',
	},
	'conversations.createTurn': {
		riskLevel: 'destructive',
		description:
			'Run one conversation turn. Omit `conversation_id` to create the thread with this turn; pass it to continue an existing thread.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Thread metadata plus one page of its message history. Paginate `items` with `limit` and `cursor`.',
	},
	'conversations.revokeClientToken': {
		riskLevel: 'destructive',
		description:
			'Revoke a client token immediately. The token travels in the request body, not the URL, so it stays out of access logs; only the minting vendor can revoke it.',
	},
	'health.get': {
		riskLevel: 'read',
		description:
			'Health check endpoint. Returns unhealthy (503) if the event loop lag exceeds 1 second, indicating the server is too busy to handle requests promptly. This endpoint also records availability metrics for status page integration.',
	},
	'priceTracking.listHistory': {
		riskLevel: 'read',
		description: 'Get price history for a canonical product.',
	},
	'priceTracking.listSubscriptions': {
		riskLevel: 'read',
		description: 'List your active price tracking subscriptions.',
	},
	'priceTracking.start': {
		riskLevel: 'destructive',
		description: 'Start tracking prices for a canonical product.',
	},
	'priceTracking.stop': {
		riskLevel: 'destructive',
		description: 'Stop tracking prices for a canonical product.',
	},
	'products.browse': {
		riskLevel: 'read',
		description:
			'List and page through products for a set of filters. Useful for a static, grid view of products for a brand, website, or category. At least one of `filters.brand_ids`, `filters.category_ids`, or `filters.website_ids` must be provided, unless `config.collection_id` is set. Pagination is capped at 5 pages per browse; `next_page_token` is null on the final page. Contact support@trychannel3.com for deeper paging.',
	},
	'products.createSticker': {
		riskLevel: 'destructive',
		description:
			"Cut a catalog product's best image into a transparent-background sticker. Takes a product page ``url`` or a ``product_id`` for a product already in the Channel3 catalog. Charges 1 credit per call.",
	},
	'products.findCommission': {
		riskLevel: 'read',
		description:
			'Return monetizable offers (with max commission rate) for a product URL. Access to this endpoint is restricted. If you think your use-case requires it, please contact us. Usually, developers actually want search. This is helpful for migrating to Channel3.',
	},
	'products.findInImage': {
		riskLevel: 'destructive',
		description:
			'Name objects in a scene image, localize them, and search the catalog per crop. Charges 5 credits per call. ``filters`` apply to every per-thing search. ``limit`` is per thing, not across the whole response.',
	},
	'products.findSimilar': {
		riskLevel: 'read',
		description:
			"Find products similar to a given product. Results are pinned to the seed product's category. Consider setting ``filters`` to narrow further (gender, brand, price). Pass ``config.collection_id`` to keep neighbors inside a saved collection.",
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get detailed information about a specific product by its ID.',
	},
	'products.lookup': {
		riskLevel: 'read',
		description:
			'Retrieve product information for any product URL. Returns the same Product model as GET /v1/products/{product_id}. The product_id in the response can be used with the Product Detail endpoint. Products from merchants outside the Channel3 catalog resolve for display purposes, but are not available to other endpoints (e.g. /v1/similar, price tracking).',
	},
	'products.search': {
		riskLevel: 'read',
		description:
			'Search for products with pagination support. At least one of `query`, `image_url`, `base64_image`, or `page_token` must be provided; requests with none of these will return 422. Conversation client tokens may only continue an existing search via `page_token`; fresh searches from a browser run as conversation turns.',
	},
	'products.searchByImage': {
		riskLevel: 'read',
		description:
			'Search the catalog by image (URL or base64), with pagination support. Provide exactly one of ``image_url`` or ``base64_image``. For text or text+image search, use ``POST /v1/search``.',
	},
	'reporting.getUsage': {
		riskLevel: 'read',
		description:
			'Daily API request counts per endpoint for your account over a datetime window. Defaults to the last 30 days ending now. Maximum window is 90 days. Counts are near real-time and bucketed by calendar day in the requested timezone, matching the usage graph in the dashboard.',
	},
	'reporting.listClicks': {
		riskLevel: 'read',
		description:
			'List clicks for your account over a datetime window. Defaults to the last 30 days ending now. Maximum window is 90 days. Pass an offset-aware ISO datetime to express local time (e.g. last 6 hours). Returns a summary plus a paginated list of click events (most recent first).',
	},
	'reporting.listTransactions': {
		riskLevel: 'read',
		description:
			'List transactions for your account over a datetime window. Defaults to the last 30 days ending now. Maximum window is 90 days. Pass an offset-aware ISO datetime to express local time (e.g. last 6 hours). Returns a summary of net commission (after take rate) and GMV plus a paginated list of transactions (most recent first). Network-approved commissions appear as pending.',
	},
	'reporting.submitFeedback': {
		riskLevel: 'destructive',
		description:
			'Report a problem or share feedback about the API or its data.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description:
			"List a product's reviews, newest first. A filtered page can hold fewer than `limit` items or none, so keep paging until `next_cursor` is null.",
	},
	'reviews.submit': {
		riskLevel: 'destructive',
		description:
			'Leave a star rating and optional written review on a product. Reviews are final and cannot be edited.',
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a product subscription. No events are sent for it after this returns.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Subscribe to a canonical product's offer events. A product with variant options takes a `selection` naming one value per option; a selection that picks another product (e.g. another color) subscribes to that product, returned as `product_id`. An identical active subscription returns the existing one.",
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Get one of your product subscriptions.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List your product subscriptions by status.',
	},
	'ucp.getBuyerProfile': {
		riskLevel: 'read',
		description:
			'Return the buyer agent profile for outbound merchant negotiation.',
	},
	'ucp.getCatalogProfile': {
		riskLevel: 'read',
		description: 'Return the catalog UCP profile.',
	},
	'ucp.getCatalogProfileVersion': {
		riskLevel: 'read',
		description:
			'Return the catalog UCP profile for a specific protocol version.',
	},
	'websites.get': {
		riskLevel: 'read',
		description:
			'Get detailed information about a specific website by its ID or domain.',
	},
	'websites.list': {
		riskLevel: 'read',
		description:
			'Paginated list of websites, capped at the top 5,000. With `category_ids`, lists the websites selling those categories — best first, each category contributing at most its top 1,000. Access to this endpoint is restricted. To request access, contact support@trychannel3.com. To check whether specific websites are covered, use Search Websites or Website Detail.',
	},
	'websites.search': {
		riskLevel: 'read',
		description:
			"Search websites by retailer name or domain, optionally within categories. Category filtering matches within each category's top 1,000 websites.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof channel3EndpointsNested>;
