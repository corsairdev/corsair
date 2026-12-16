// Generated with endpoints/operation-types.ts from Walmart's OpenAPI spec:
// one entry per operation in walmart-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { walmartSchemaEntry } from './openapi-schema';
import { createWalmartOperation as op } from './operations';

export const walmartEndpointsNested = {
	feeds: {
		downloadFitmentErrors: op('feeds.downloadFitmentErrors'),
		get: op('feeds.get'),
		list: op('feeds.list'),
		submit: op('feeds.submit'),
	},
	inventory: {
		get: op('inventory.get'),
		getNodes: op('inventory.getNodes'),
		listNodes: op('inventory.listNodes'),
		listWfs: op('inventory.listWfs'),
		update: op('inventory.update'),
		updateNodes: op('inventory.updateNodes'),
	},
	items: {
		countByStatus: op('items.countByStatus'),
		get: op('items.get'),
		getSpec: op('items.getSpec'),
		getTaxonomy: op('items.getTaxonomy'),
		list: op('items.list'),
		retire: op('items.retire'),
		searchCatalog: op('items.searchCatalog'),
		searchWalmart: op('items.searchWalmart'),
	},
	orders: {
		acknowledge: op('orders.acknowledge'),
		cancelLines: op('orders.cancelLines'),
		get: op('orders.get'),
		list: op('orders.list'),
		listReleased: op('orders.listReleased'),
		refundLines: op('orders.refundLines'),
		shipLines: op('orders.shipLines'),
	},
	prices: {
		getInsights: op('prices.getInsights'),
		update: op('prices.update'),
	},
	reports: {
		download: op('reports.download'),
		get: op('reports.get'),
		list: op('reports.list'),
		request: op('reports.request'),
	},
	returns: {
		issueRefund: op('returns.issueRefund'),
		list: op('returns.list'),
	},
	subscriptions: {
		delete: op('subscriptions.delete'),
		list: op('subscriptions.list'),
		listEventTypes: op('subscriptions.listEventTypes'),
	},
} as const;

export const walmartEndpointSchemas = {
	'feeds.downloadFitmentErrors': walmartSchemaEntry(
		'feeds.downloadFitmentErrors',
	),
	'feeds.get': walmartSchemaEntry('feeds.get'),
	'feeds.list': walmartSchemaEntry('feeds.list'),
	'feeds.submit': walmartSchemaEntry('feeds.submit'),
	'inventory.get': walmartSchemaEntry('inventory.get'),
	'inventory.getNodes': walmartSchemaEntry('inventory.getNodes'),
	'inventory.listNodes': walmartSchemaEntry('inventory.listNodes'),
	'inventory.listWfs': walmartSchemaEntry('inventory.listWfs'),
	'inventory.update': walmartSchemaEntry('inventory.update'),
	'inventory.updateNodes': walmartSchemaEntry('inventory.updateNodes'),
	'items.countByStatus': walmartSchemaEntry('items.countByStatus'),
	'items.get': walmartSchemaEntry('items.get'),
	'items.getSpec': walmartSchemaEntry('items.getSpec'),
	'items.getTaxonomy': walmartSchemaEntry('items.getTaxonomy'),
	'items.list': walmartSchemaEntry('items.list'),
	'items.retire': walmartSchemaEntry('items.retire'),
	'items.searchCatalog': walmartSchemaEntry('items.searchCatalog'),
	'items.searchWalmart': walmartSchemaEntry('items.searchWalmart'),
	'orders.acknowledge': walmartSchemaEntry('orders.acknowledge'),
	'orders.cancelLines': walmartSchemaEntry('orders.cancelLines'),
	'orders.get': walmartSchemaEntry('orders.get'),
	'orders.list': walmartSchemaEntry('orders.list'),
	'orders.listReleased': walmartSchemaEntry('orders.listReleased'),
	'orders.refundLines': walmartSchemaEntry('orders.refundLines'),
	'orders.shipLines': walmartSchemaEntry('orders.shipLines'),
	'prices.getInsights': walmartSchemaEntry('prices.getInsights'),
	'prices.update': walmartSchemaEntry('prices.update'),
	'reports.download': walmartSchemaEntry('reports.download'),
	'reports.get': walmartSchemaEntry('reports.get'),
	'reports.list': walmartSchemaEntry('reports.list'),
	'reports.request': walmartSchemaEntry('reports.request'),
	'returns.issueRefund': walmartSchemaEntry('returns.issueRefund'),
	'returns.list': walmartSchemaEntry('returns.list'),
	'subscriptions.delete': walmartSchemaEntry('subscriptions.delete'),
	'subscriptions.list': walmartSchemaEntry('subscriptions.list'),
	'subscriptions.listEventTypes': walmartSchemaEntry(
		'subscriptions.listEventTypes',
	),
} satisfies RequiredPluginEndpointSchemas<typeof walmartEndpointsNested>;

export const walmartEndpointMeta = {
	'feeds.downloadFitmentErrors': {
		riskLevel: 'read',
		description: 'Download a fitment feed’s processing error report as a file.',
	},
	'feeds.get': {
		riskLevel: 'read',
		description:
			'Check a bulk feed’s status and optionally retrieve submission results for its items.',
	},
	'feeds.list': {
		riskLevel: 'read',
		description: 'List bulk feed submissions with status and time filters.',
	},
	'feeds.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a catalog, price or inventory feed file. The selected feed type determines which records the queued job changes.',
	},
	'inventory.get': {
		riskLevel: 'read',
		description:
			'Read inventory for one SKU and its specified or default ship node.',
	},
	'inventory.getNodes': {
		riskLevel: 'read',
		description:
			'Retrieve inventory balances by ship node for the requested SKU.',
	},
	'inventory.listNodes': {
		riskLevel: 'read',
		description: 'List seller inventory balances across SKUs and ship nodes.',
	},
	'inventory.listWfs': {
		riskLevel: 'read',
		description:
			'List stock data for items managed by Walmart Fulfillment Services.',
	},
	'inventory.update': {
		riskLevel: 'write',
		description:
			'Set available inventory for a SKU at the specified or default ship node.',
	},
	'inventory.updateNodes': {
		riskLevel: 'write',
		description:
			'Set inventory quantities for the specified SKU across selected ship nodes.',
	},
	'items.countByStatus': {
		riskLevel: 'read',
		description:
			'Count seller catalog records grouped or filtered by lifecycle and publishing status.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Get one Marketplace catalog item using a SKU or another supported product identifier.',
	},
	'items.getSpec': {
		riskLevel: 'read',
		description:
			'Retrieve the item setup schema for a feed type, product types and schema version.',
	},
	'items.getTaxonomy': {
		riskLevel: 'read',
		description:
			'Read the catalog taxonomy and available product types for the selected feed definition.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'List the seller catalog and filter items by SKU, GTIN, or listing status.',
	},
	'items.retire': {
		riskLevel: 'destructive',
		description:
			'Retire a Marketplace item by SKU, removing the offer from sale.',
	},
	'items.searchCatalog': {
		riskLevel: 'read',
		description:
			'Search the merchant catalog by keyword or structured catalog filters.',
	},
	'items.searchWalmart': {
		riskLevel: 'read',
		description:
			'Look up matching items in the public Walmart catalog using supported search terms.',
	},
	'orders.acknowledge': {
		riskLevel: 'write',
		description:
			'Acknowledge receipt of a released purchase order so it can be fulfilled.',
	},
	'orders.cancelLines': {
		riskLevel: 'destructive',
		description:
			'Cancel selected order lines with cancellation reasons and quantities.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Get a purchase order and its line items using the Walmart purchase order ID.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List seller orders with date and status filters. Preserve the opaque nextCursor from the order-list metadata.',
	},
	'orders.listReleased': {
		riskLevel: 'read',
		description:
			'List new orders in Released status ready for seller fulfillment.',
	},
	'orders.refundLines': {
		riskLevel: 'destructive',
		description:
			'Issue refunds for selected order lines and charges. This moves money to the customer.',
	},
	'orders.shipLines': {
		riskLevel: 'destructive',
		description:
			'Mark selected order lines shipped and record the carrier and tracking details.',
	},
	'prices.getInsights': {
		riskLevel: 'read',
		description:
			'Retrieve Walmart pricing recommendations and seller offer insights using the supplied filters.',
	},
	'prices.update': {
		riskLevel: 'destructive',
		description:
			'Replace the Marketplace price on the offer for the selected SKU.',
	},
	'reports.download': {
		riskLevel: 'read',
		description:
			'Fetch the generated report bytes using the provider’s temporary download URL.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Check a report generation request using the provider-issued request ID.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'List report requests for the selected report type and optional status and submission time filters.',
	},
	'reports.request': {
		riskLevel: 'write',
		description:
			'Queue a report of the requested type and keep the returned request ID for polling.',
	},
	'returns.issueRefund': {
		riskLevel: 'destructive',
		description:
			'Issue a refund against a return order and selected refund lines. This moves money to the customer.',
	},
	'returns.list': {
		riskLevel: 'read',
		description:
			'List Marketplace returns, with optional order, status and time filters.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Marketplace event subscription and stop delivery.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List the seller’s notification subscriptions with delivery authentication details masked.',
	},
	'subscriptions.listEventTypes': {
		riskLevel: 'read',
		description:
			'List notification event types and supported resource categories and versions.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof walmartEndpointsNested>;
