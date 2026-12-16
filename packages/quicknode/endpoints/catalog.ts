// Generated with endpoints/operation-types.ts from QuickNode's OpenAPI files and REST pages:
// one entry per operation in quicknode-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { quicknodeSchemaEntry } from './openapi-schema';
import { createQuickNodeOperation as op } from './operations';

export const quicknodeEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	activityLogs: {
		get: op('activityLogs.get'),
		list: op('activityLogs.list'),
		listFilters: op('activityLogs.listFilters'),
	},
	billing: {
		listInvoices: op('billing.listInvoices'),
		listPayments: op('billing.listPayments'),
	},
	chains: {
		getCreditCosts: op('chains.getCreditCosts'),
		list: op('chains.list'),
	},
	endpoints: {
		bulkAddTag: op('endpoints.bulkAddTag'),
		bulkRemoveTag: op('endpoints.bulkRemoveTag'),
		bulkSetStatus: op('endpoints.bulkSetStatus'),
		create: op('endpoints.create'),
		delete: op('endpoints.delete'),
		deleteIpHeader: op('endpoints.deleteIpHeader'),
		disableMultichain: op('endpoints.disableMultichain'),
		enableMultichain: op('endpoints.enableMultichain'),
		get: op('endpoints.get'),
		getErrorSummary: op('endpoints.getErrorSummary'),
		getLogDetails: op('endpoints.getLogDetails'),
		getMetrics: op('endpoints.getMetrics'),
		getUrls: op('endpoints.getUrls'),
		list: op('endpoints.list'),
		listLogs: op('endpoints.listLogs'),
		methodRateLimits: {
			create: op('endpoints.methodRateLimits.create'),
			delete: op('endpoints.methodRateLimits.delete'),
			list: op('endpoints.methodRateLimits.list'),
			update: op('endpoints.methodRateLimits.update'),
		},
		rateLimits: {
			delete: op('endpoints.rateLimits.delete'),
			get: op('endpoints.rateLimits.get'),
			update: op('endpoints.rateLimits.update'),
		},
		security: {
			createDomainMask: op('endpoints.security.createDomainMask'),
			createIp: op('endpoints.security.createIp'),
			createJwt: op('endpoints.security.createJwt'),
			createReferrer: op('endpoints.security.createReferrer'),
			createRequestFilter: op('endpoints.security.createRequestFilter'),
			createToken: op('endpoints.security.createToken'),
			deleteDomainMask: op('endpoints.security.deleteDomainMask'),
			deleteIp: op('endpoints.security.deleteIp'),
			deleteJwt: op('endpoints.security.deleteJwt'),
			deleteReferrer: op('endpoints.security.deleteReferrer'),
			deleteRequestFilter: op('endpoints.security.deleteRequestFilter'),
			deleteToken: op('endpoints.security.deleteToken'),
			get: op('endpoints.security.get'),
			getOptions: op('endpoints.security.getOptions'),
			replaceRequestFilter: op('endpoints.security.replaceRequestFilter'),
			updateOptions: op('endpoints.security.updateOptions'),
		},
		setIpHeader: op('endpoints.setIpHeader'),
		setStatus: op('endpoints.setStatus'),
		tags: {
			create: op('endpoints.tags.create'),
			delete: op('endpoints.tags.delete'),
			list: op('endpoints.tags.list'),
		},
		update: op('endpoints.update'),
	},
	ipfs: {
		gateways: {
			create: op('ipfs.gateways.create'),
			delete: op('ipfs.gateways.delete'),
			get: op('ipfs.gateways.get'),
			list: op('ipfs.gateways.list'),
			update: op('ipfs.gateways.update'),
		},
		getDailyUsage: op('ipfs.getDailyUsage'),
		getUsage: op('ipfs.getUsage'),
		objects: {
			get: op('ipfs.objects.get'),
			upload: op('ipfs.objects.upload'),
		},
		pins: {
			create: op('ipfs.pins.create'),
			delete: op('ipfs.pins.delete'),
			get: op('ipfs.pins.get'),
			list: op('ipfs.pins.list'),
			update: op('ipfs.pins.update'),
		},
	},
	kv: {
		lists: {
			addItem: op('kv.lists.addItem'),
			contains: op('kv.lists.contains'),
			create: op('kv.lists.create'),
			delete: op('kv.lists.delete'),
			get: op('kv.lists.get'),
			list: op('kv.lists.list'),
			removeItem: op('kv.lists.removeItem'),
			update: op('kv.lists.update'),
		},
		values: {
			bulkUpdate: op('kv.values.bulkUpdate'),
			create: op('kv.values.create'),
			delete: op('kv.values.delete'),
			get: op('kv.values.get'),
			list: op('kv.values.list'),
		},
	},
	metrics: {
		get: op('metrics.get'),
		getErrorSummary: op('metrics.getErrorSummary'),
		getTrafficSummary: op('metrics.getTrafficSummary'),
	},
	sql: {
		getSchema: op('sql.getSchema'),
		query: op('sql.query'),
	},
	streams: {
		activate: op('streams.activate'),
		create: op('streams.create'),
		delete: op('streams.delete'),
		deleteAll: op('streams.deleteAll'),
		get: op('streams.get'),
		getEnabledCount: op('streams.getEnabledCount'),
		list: op('streams.list'),
		pause: op('streams.pause'),
		testFilter: op('streams.testFilter'),
		update: op('streams.update'),
	},
	tags: {
		delete: op('tags.delete'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		inviteMember: op('teams.inviteMember'),
		list: op('teams.list'),
		listEndpoints: op('teams.listEndpoints'),
		listKvLists: op('teams.listKvLists'),
		listKvValues: op('teams.listKvValues'),
		listStreams: op('teams.listStreams'),
		listWebhooks: op('teams.listWebhooks'),
		removeMember: op('teams.removeMember'),
		resendInvite: op('teams.resendInvite'),
		setEndpoints: op('teams.setEndpoints'),
		setKvLists: op('teams.setKvLists'),
		setKvValues: op('teams.setKvValues'),
		setStreams: op('teams.setStreams'),
		setWebhooks: op('teams.setWebhooks'),
	},
	toolingAccess: {
		createToken: op('toolingAccess.createToken'),
		get: op('toolingAccess.get'),
		update: op('toolingAccess.update'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
	},
	usage: {
		getCreditsSummary: op('usage.getCreditsSummary'),
		getRpc: op('usage.getRpc'),
		getRpcByChain: op('usage.getRpcByChain'),
		getRpcByEndpoint: op('usage.getRpcByEndpoint'),
		getRpcByMethod: op('usage.getRpcByMethod'),
		getRpcByTag: op('usage.getRpcByTag'),
		getRpcSummary: op('usage.getRpcSummary'),
		getStreamsSummary: op('usage.getStreamsSummary'),
		getWebhooksSummary: op('usage.getWebhooksSummary'),
	},
	webhooks: {
		activate: op('webhooks.activate'),
		createFromTemplate: op('webhooks.createFromTemplate'),
		delete: op('webhooks.delete'),
		deleteAll: op('webhooks.deleteAll'),
		get: op('webhooks.get'),
		getEnabledCount: op('webhooks.getEnabledCount'),
		list: op('webhooks.list'),
		pause: op('webhooks.pause'),
		update: op('webhooks.update'),
		updateTemplate: op('webhooks.updateTemplate'),
	},
} as const;

export const quicknodeEndpointSchemas = {
	'account.get': quicknodeSchemaEntry('account.get'),
	'activityLogs.get': quicknodeSchemaEntry('activityLogs.get'),
	'activityLogs.list': quicknodeSchemaEntry('activityLogs.list'),
	'activityLogs.listFilters': quicknodeSchemaEntry('activityLogs.listFilters'),
	'billing.listInvoices': quicknodeSchemaEntry('billing.listInvoices'),
	'billing.listPayments': quicknodeSchemaEntry('billing.listPayments'),
	'chains.getCreditCosts': quicknodeSchemaEntry('chains.getCreditCosts'),
	'chains.list': quicknodeSchemaEntry('chains.list'),
	'endpoints.bulkAddTag': quicknodeSchemaEntry('endpoints.bulkAddTag'),
	'endpoints.bulkRemoveTag': quicknodeSchemaEntry('endpoints.bulkRemoveTag'),
	'endpoints.bulkSetStatus': quicknodeSchemaEntry('endpoints.bulkSetStatus'),
	'endpoints.create': quicknodeSchemaEntry('endpoints.create'),
	'endpoints.delete': quicknodeSchemaEntry('endpoints.delete'),
	'endpoints.deleteIpHeader': quicknodeSchemaEntry('endpoints.deleteIpHeader'),
	'endpoints.disableMultichain': quicknodeSchemaEntry(
		'endpoints.disableMultichain',
	),
	'endpoints.enableMultichain': quicknodeSchemaEntry(
		'endpoints.enableMultichain',
	),
	'endpoints.get': quicknodeSchemaEntry('endpoints.get'),
	'endpoints.getErrorSummary': quicknodeSchemaEntry(
		'endpoints.getErrorSummary',
	),
	'endpoints.getLogDetails': quicknodeSchemaEntry('endpoints.getLogDetails'),
	'endpoints.getMetrics': quicknodeSchemaEntry('endpoints.getMetrics'),
	'endpoints.getUrls': quicknodeSchemaEntry('endpoints.getUrls'),
	'endpoints.list': quicknodeSchemaEntry('endpoints.list'),
	'endpoints.listLogs': quicknodeSchemaEntry('endpoints.listLogs'),
	'endpoints.methodRateLimits.create': quicknodeSchemaEntry(
		'endpoints.methodRateLimits.create',
	),
	'endpoints.methodRateLimits.delete': quicknodeSchemaEntry(
		'endpoints.methodRateLimits.delete',
	),
	'endpoints.methodRateLimits.list': quicknodeSchemaEntry(
		'endpoints.methodRateLimits.list',
	),
	'endpoints.methodRateLimits.update': quicknodeSchemaEntry(
		'endpoints.methodRateLimits.update',
	),
	'endpoints.rateLimits.delete': quicknodeSchemaEntry(
		'endpoints.rateLimits.delete',
	),
	'endpoints.rateLimits.get': quicknodeSchemaEntry('endpoints.rateLimits.get'),
	'endpoints.rateLimits.update': quicknodeSchemaEntry(
		'endpoints.rateLimits.update',
	),
	'endpoints.security.createDomainMask': quicknodeSchemaEntry(
		'endpoints.security.createDomainMask',
	),
	'endpoints.security.createIp': quicknodeSchemaEntry(
		'endpoints.security.createIp',
	),
	'endpoints.security.createJwt': quicknodeSchemaEntry(
		'endpoints.security.createJwt',
	),
	'endpoints.security.createReferrer': quicknodeSchemaEntry(
		'endpoints.security.createReferrer',
	),
	'endpoints.security.createRequestFilter': quicknodeSchemaEntry(
		'endpoints.security.createRequestFilter',
	),
	'endpoints.security.createToken': quicknodeSchemaEntry(
		'endpoints.security.createToken',
	),
	'endpoints.security.deleteDomainMask': quicknodeSchemaEntry(
		'endpoints.security.deleteDomainMask',
	),
	'endpoints.security.deleteIp': quicknodeSchemaEntry(
		'endpoints.security.deleteIp',
	),
	'endpoints.security.deleteJwt': quicknodeSchemaEntry(
		'endpoints.security.deleteJwt',
	),
	'endpoints.security.deleteReferrer': quicknodeSchemaEntry(
		'endpoints.security.deleteReferrer',
	),
	'endpoints.security.deleteRequestFilter': quicknodeSchemaEntry(
		'endpoints.security.deleteRequestFilter',
	),
	'endpoints.security.deleteToken': quicknodeSchemaEntry(
		'endpoints.security.deleteToken',
	),
	'endpoints.security.get': quicknodeSchemaEntry('endpoints.security.get'),
	'endpoints.security.getOptions': quicknodeSchemaEntry(
		'endpoints.security.getOptions',
	),
	'endpoints.security.replaceRequestFilter': quicknodeSchemaEntry(
		'endpoints.security.replaceRequestFilter',
	),
	'endpoints.security.updateOptions': quicknodeSchemaEntry(
		'endpoints.security.updateOptions',
	),
	'endpoints.setIpHeader': quicknodeSchemaEntry('endpoints.setIpHeader'),
	'endpoints.setStatus': quicknodeSchemaEntry('endpoints.setStatus'),
	'endpoints.tags.create': quicknodeSchemaEntry('endpoints.tags.create'),
	'endpoints.tags.delete': quicknodeSchemaEntry('endpoints.tags.delete'),
	'endpoints.tags.list': quicknodeSchemaEntry('endpoints.tags.list'),
	'endpoints.update': quicknodeSchemaEntry('endpoints.update'),
	'ipfs.gateways.create': quicknodeSchemaEntry('ipfs.gateways.create'),
	'ipfs.gateways.delete': quicknodeSchemaEntry('ipfs.gateways.delete'),
	'ipfs.gateways.get': quicknodeSchemaEntry('ipfs.gateways.get'),
	'ipfs.gateways.list': quicknodeSchemaEntry('ipfs.gateways.list'),
	'ipfs.gateways.update': quicknodeSchemaEntry('ipfs.gateways.update'),
	'ipfs.getDailyUsage': quicknodeSchemaEntry('ipfs.getDailyUsage'),
	'ipfs.getUsage': quicknodeSchemaEntry('ipfs.getUsage'),
	'ipfs.objects.get': quicknodeSchemaEntry('ipfs.objects.get'),
	'ipfs.objects.upload': quicknodeSchemaEntry('ipfs.objects.upload'),
	'ipfs.pins.create': quicknodeSchemaEntry('ipfs.pins.create'),
	'ipfs.pins.delete': quicknodeSchemaEntry('ipfs.pins.delete'),
	'ipfs.pins.get': quicknodeSchemaEntry('ipfs.pins.get'),
	'ipfs.pins.list': quicknodeSchemaEntry('ipfs.pins.list'),
	'ipfs.pins.update': quicknodeSchemaEntry('ipfs.pins.update'),
	'kv.lists.addItem': quicknodeSchemaEntry('kv.lists.addItem'),
	'kv.lists.contains': quicknodeSchemaEntry('kv.lists.contains'),
	'kv.lists.create': quicknodeSchemaEntry('kv.lists.create'),
	'kv.lists.delete': quicknodeSchemaEntry('kv.lists.delete'),
	'kv.lists.get': quicknodeSchemaEntry('kv.lists.get'),
	'kv.lists.list': quicknodeSchemaEntry('kv.lists.list'),
	'kv.lists.removeItem': quicknodeSchemaEntry('kv.lists.removeItem'),
	'kv.lists.update': quicknodeSchemaEntry('kv.lists.update'),
	'kv.values.bulkUpdate': quicknodeSchemaEntry('kv.values.bulkUpdate'),
	'kv.values.create': quicknodeSchemaEntry('kv.values.create'),
	'kv.values.delete': quicknodeSchemaEntry('kv.values.delete'),
	'kv.values.get': quicknodeSchemaEntry('kv.values.get'),
	'kv.values.list': quicknodeSchemaEntry('kv.values.list'),
	'metrics.get': quicknodeSchemaEntry('metrics.get'),
	'metrics.getErrorSummary': quicknodeSchemaEntry('metrics.getErrorSummary'),
	'metrics.getTrafficSummary': quicknodeSchemaEntry(
		'metrics.getTrafficSummary',
	),
	'sql.getSchema': quicknodeSchemaEntry('sql.getSchema'),
	'sql.query': quicknodeSchemaEntry('sql.query'),
	'streams.activate': quicknodeSchemaEntry('streams.activate'),
	'streams.create': quicknodeSchemaEntry('streams.create'),
	'streams.delete': quicknodeSchemaEntry('streams.delete'),
	'streams.deleteAll': quicknodeSchemaEntry('streams.deleteAll'),
	'streams.get': quicknodeSchemaEntry('streams.get'),
	'streams.getEnabledCount': quicknodeSchemaEntry('streams.getEnabledCount'),
	'streams.list': quicknodeSchemaEntry('streams.list'),
	'streams.pause': quicknodeSchemaEntry('streams.pause'),
	'streams.testFilter': quicknodeSchemaEntry('streams.testFilter'),
	'streams.update': quicknodeSchemaEntry('streams.update'),
	'tags.delete': quicknodeSchemaEntry('tags.delete'),
	'tags.list': quicknodeSchemaEntry('tags.list'),
	'tags.update': quicknodeSchemaEntry('tags.update'),
	'teams.create': quicknodeSchemaEntry('teams.create'),
	'teams.delete': quicknodeSchemaEntry('teams.delete'),
	'teams.get': quicknodeSchemaEntry('teams.get'),
	'teams.inviteMember': quicknodeSchemaEntry('teams.inviteMember'),
	'teams.list': quicknodeSchemaEntry('teams.list'),
	'teams.listEndpoints': quicknodeSchemaEntry('teams.listEndpoints'),
	'teams.listKvLists': quicknodeSchemaEntry('teams.listKvLists'),
	'teams.listKvValues': quicknodeSchemaEntry('teams.listKvValues'),
	'teams.listStreams': quicknodeSchemaEntry('teams.listStreams'),
	'teams.listWebhooks': quicknodeSchemaEntry('teams.listWebhooks'),
	'teams.removeMember': quicknodeSchemaEntry('teams.removeMember'),
	'teams.resendInvite': quicknodeSchemaEntry('teams.resendInvite'),
	'teams.setEndpoints': quicknodeSchemaEntry('teams.setEndpoints'),
	'teams.setKvLists': quicknodeSchemaEntry('teams.setKvLists'),
	'teams.setKvValues': quicknodeSchemaEntry('teams.setKvValues'),
	'teams.setStreams': quicknodeSchemaEntry('teams.setStreams'),
	'teams.setWebhooks': quicknodeSchemaEntry('teams.setWebhooks'),
	'toolingAccess.createToken': quicknodeSchemaEntry(
		'toolingAccess.createToken',
	),
	'toolingAccess.get': quicknodeSchemaEntry('toolingAccess.get'),
	'toolingAccess.update': quicknodeSchemaEntry('toolingAccess.update'),
	'transactions.get': quicknodeSchemaEntry('transactions.get'),
	'transactions.list': quicknodeSchemaEntry('transactions.list'),
	'usage.getCreditsSummary': quicknodeSchemaEntry('usage.getCreditsSummary'),
	'usage.getRpc': quicknodeSchemaEntry('usage.getRpc'),
	'usage.getRpcByChain': quicknodeSchemaEntry('usage.getRpcByChain'),
	'usage.getRpcByEndpoint': quicknodeSchemaEntry('usage.getRpcByEndpoint'),
	'usage.getRpcByMethod': quicknodeSchemaEntry('usage.getRpcByMethod'),
	'usage.getRpcByTag': quicknodeSchemaEntry('usage.getRpcByTag'),
	'usage.getRpcSummary': quicknodeSchemaEntry('usage.getRpcSummary'),
	'usage.getStreamsSummary': quicknodeSchemaEntry('usage.getStreamsSummary'),
	'usage.getWebhooksSummary': quicknodeSchemaEntry('usage.getWebhooksSummary'),
	'webhooks.activate': quicknodeSchemaEntry('webhooks.activate'),
	'webhooks.createFromTemplate': quicknodeSchemaEntry(
		'webhooks.createFromTemplate',
	),
	'webhooks.delete': quicknodeSchemaEntry('webhooks.delete'),
	'webhooks.deleteAll': quicknodeSchemaEntry('webhooks.deleteAll'),
	'webhooks.get': quicknodeSchemaEntry('webhooks.get'),
	'webhooks.getEnabledCount': quicknodeSchemaEntry('webhooks.getEnabledCount'),
	'webhooks.list': quicknodeSchemaEntry('webhooks.list'),
	'webhooks.pause': quicknodeSchemaEntry('webhooks.pause'),
	'webhooks.update': quicknodeSchemaEntry('webhooks.update'),
	'webhooks.updateTemplate': quicknodeSchemaEntry('webhooks.updateTemplate'),
} satisfies RequiredPluginEndpointSchemas<typeof quicknodeEndpointsNested>;

export const quicknodeEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Returns the account the API key belongs to: account id, name, creation time, billing version and subscription (plan name, status and billing interval).',
	},
	'activityLogs.get': {
		riskLevel: 'read',
		description:
			'Returns one activity log entry: when, the action and its description, what it changed (an endpoint, team or other target) and who did it (a user or API key, with name and email).',
	},
	'activityLogs.list': {
		riskLevel: 'read',
		description:
			'Lists activity log entries (who changed endpoints, teams, members, roles, billing, add-ons or API keys), newest first. q searches; actor and type (from activityLogs.listFilters), endpoint_id, from and to narrow it; pages with limit (up to 100) and offset.',
	},
	'activityLogs.listFilters': {
		riskLevel: 'read',
		description:
			'Returns the actors (users and API keys) and types of thing the activity log can be filtered by, as activityLogs.list takes them.',
	},
	'billing.listInvoices': {
		riskLevel: 'read',
		description:
			"Lists the account's invoices: id, status, billing reason, amount due, amount paid, subtotal, line items, billing period and creation time.",
	},
	'billing.listPayments': {
		riskLevel: 'read',
		description:
			"Lists the account's payments: amount, currency, status, the card's last four digits and when each was made.",
	},
	'chains.getCreditCosts': {
		riskLevel: 'read',
		description:
			"Returns the API credit cost of each RPC method on a chain (a chain slug from chains.list), under the account's billing version.",
	},
	'chains.list': {
		riskLevel: 'read',
		description:
			'Lists the chains QuickNode supports with their networks (slug and name), the values endpoints.create takes as chain and network.',
	},
	'endpoints.bulkAddTag': {
		riskLevel: 'write',
		description:
			'Adds a tag (label) to several endpoints at once by id, creating the tag when it is new. Needs an admin key.',
	},
	'endpoints.bulkRemoveTag': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a tag (tag_id) from several endpoints at once by id. Needs an admin key.',
	},
	'endpoints.bulkSetStatus': {
		riskLevel: 'destructive',
		description:
			'Pauses (paused) or unpauses (active) several endpoints at once by id. A paused endpoint refuses every request; unpausing opens them to their tokens again, so this is rated destructive. Needs an admin key.',
	},
	'endpoints.create': {
		riskLevel: 'destructive',
		description:
			'Creates an endpoint for a chain and network (from chains.list). The answer holds its URLs, which carry its auth token.',
	},
	'endpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an endpoint. Its URLs stop working at once, so every app that calls them fails.',
	},
	'endpoints.deleteIpHeader': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes an endpoint's client IP header, so it uses the connection's IP again.",
	},
	'endpoints.disableMultichain': {
		riskLevel: 'write',
		description:
			"Turns off multichain for an endpoint: it serves only its own network again, and the other networks' URLs stop working.",
	},
	'endpoints.enableMultichain': {
		riskLevel: 'destructive',
		description:
			'Turns on multichain for an endpoint, so one endpoint serves every network its chain family supports (endpoints.getUrls then lists a URL per network). Its token then works on all of them, so this is rated destructive.',
	},
	'endpoints.get': {
		riskLevel: 'destructive',
		description:
			'Returns an endpoint: label, chain, network, status, tags, security settings, rate limits and its HTTP and WebSocket URLs, which carry its auth token (so this read is rated destructive).',
	},
	'endpoints.getErrorSummary': {
		riskLevel: 'read',
		description:
			"Returns an endpoint's RPC and HTTP error counts for a time range; kind narrows to rpc or http, group_by[]=method splits RPC errors by method. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).",
	},
	'endpoints.getLogDetails': {
		riskLevel: 'destructive',
		description:
			"Returns the request and response bodies (each cut at 2 KB) of one logged call to an endpoint, by request_id from endpoints.listLogs. The logged request can carry the endpoint's token, so this read is rated destructive.",
	},
	'endpoints.getMetrics': {
		riskLevel: 'read',
		description:
			'Returns one metric of an endpoint over a period (hour, day, week or month): method calls, response statuses, response times (with percentile), metered data or credits over time.',
	},
	'endpoints.getUrls': {
		riskLevel: 'destructive',
		description:
			"Returns an endpoint's HTTP and WebSocket URLs (and, for a multichain endpoint, the URL of every network). The URLs carry the endpoint's auth token, so this read is rated destructive.",
	},
	'endpoints.list': {
		riskLevel: 'destructive',
		description:
			"Lists the account's endpoints (RPC nodes): id, label, chain, network, status, tags and their HTTP and WebSocket URLs. The URLs carry the endpoint's auth token, so this read is rated destructive. search, networks, statuses, labels, tag_ids and tag_labels filter; pages with limit and offset.",
	},
	'endpoints.listLogs': {
		riskLevel: 'destructive',
		description:
			"Lists an endpoint's request logs between from and to (ISO 8601): time, RPC method, network, HTTP method, status, error code, request id and request URL; include_details adds error details. The request URL can carry the endpoint's token, so this read is rated destructive. Pages with limit (up to 100) and next_at.",
	},
	'endpoints.methodRateLimits.create': {
		riskLevel: 'write',
		description:
			'Limits how often some RPC methods can be called on an endpoint: methods, interval (second, minute or hour) and rate; limit_by_ip counts per client IP.',
	},
	'endpoints.methodRateLimits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a per-method rate limit from an endpoint.',
	},
	'endpoints.methodRateLimits.list': {
		riskLevel: 'read',
		description:
			"Lists an endpoint's per-method rate limits: methods, interval (second, minute or hour), rate, status and whether each counts per client IP.",
	},
	'endpoints.methodRateLimits.update': {
		riskLevel: 'write',
		description:
			'Changes a per-method rate limit (status, methods, rate, limit_by_ip); fields left out keep their value.',
	},
	'endpoints.rateLimits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a rate limit you set on an endpoint (by its id from endpoints.rateLimits.get), so the plan default applies again.',
	},
	'endpoints.rateLimits.get': {
		riskLevel: 'read',
		description:
			"Returns an endpoint's rate limits (requests per second, minute and day) with the source of each: the plan default or a limit you set.",
	},
	'endpoints.rateLimits.update': {
		riskLevel: 'write',
		description:
			"Sets an endpoint's rate limits (rate_limits: rps, rpm, rpd); limits left out stay as they are. limit_by_ip applies them to each client IP.",
	},
	'endpoints.security.createDomainMask': {
		riskLevel: 'destructive',
		description:
			'Adds a domain mask: your own domain (domain_mask) that serves the endpoint in place of its QuickNode URL.',
	},
	'endpoints.security.createIp': {
		riskLevel: 'destructive',
		description:
			"Adds an IP address to an endpoint's allow-list. With the list on, other IPs are refused.",
	},
	'endpoints.security.createJwt': {
		riskLevel: 'destructive',
		description:
			'Adds a JWT public key (public_key, kid, name) to an endpoint: requests signed with the matching private key are let in.',
	},
	'endpoints.security.createReferrer': {
		riskLevel: 'destructive',
		description:
			"Adds a referrer (a site's domain) to an endpoint's allow-list. With the list on, browser requests from other sites are refused.",
	},
	'endpoints.security.createRequestFilter': {
		riskLevel: 'destructive',
		description:
			'Adds a method filter: only the listed RPC methods (method) can be called on the endpoint.',
	},
	'endpoints.security.createToken': {
		riskLevel: 'destructive',
		description:
			'Creates a new auth token for an endpoint and returns it with a URL that carries it; the token is a credential, so this is rated destructive.',
	},
	'endpoints.security.deleteDomainMask': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a domain mask from an endpoint; requests through that domain stop working.',
	},
	'endpoints.security.deleteIp': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes an IP address from an endpoint's allow-list; calls from it are refused while the list is on.",
	},
	'endpoints.security.deleteJwt': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a JWT public key from an endpoint; requests signed with its private key are refused.',
	},
	'endpoints.security.deleteReferrer': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Removes a referrer from an endpoint's allow-list.",
	},
	'endpoints.security.deleteRequestFilter': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a method filter from an endpoint.',
	},
	'endpoints.security.deleteToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an endpoint auth token. Apps that call the endpoint with it are refused from then on.',
	},
	'endpoints.security.get': {
		riskLevel: 'destructive',
		description:
			"Returns an endpoint's whole security state: its auth tokens, JWT keys, allowed IPs, referrers, domain masks, method filters and options. The tokens are credentials, so this read is rated destructive.",
	},
	'endpoints.security.getOptions': {
		riskLevel: 'read',
		description:
			'Returns which security features are on for an endpoint (tokens, JWT, IP and referrer allow-lists, domain masks, method filters, CORS, HSTS and others).',
	},
	'endpoints.security.replaceRequestFilter': {
		riskLevel: 'destructive',
		description:
			'Replaces the RPC methods a method filter allows on an endpoint.',
	},
	'endpoints.security.updateOptions': {
		riskLevel: 'destructive',
		description:
			"Turns an endpoint's security features on or off (options: tokens, jwts, ips, referrers, domainMasks, cors, hsts). Turning one on can block every client that does not meet it.",
	},
	'endpoints.setIpHeader': {
		riskLevel: 'destructive',
		description:
			'Sets the header (header_name) an endpoint reads the client IP from, for IP allow-lists and per-IP rate limits behind a proxy. The IP allow-list then trusts that header, so this is rated destructive.',
	},
	'endpoints.setStatus': {
		riskLevel: 'destructive',
		description:
			'Pauses (paused) or unpauses (active) an endpoint. A paused endpoint refuses every request; unpausing opens it to its tokens again, so this is rated destructive.',
	},
	'endpoints.tags.create': {
		riskLevel: 'write',
		description:
			'Adds a tag (label) to an endpoint, creating the account tag when it is new.',
	},
	'endpoints.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a tag from an endpoint. The account tag stays (tags.delete deletes it).',
	},
	'endpoints.tags.list': {
		riskLevel: 'read',
		description: 'Lists the tags on an endpoint: tag id and label.',
	},
	'endpoints.update': {
		riskLevel: 'write',
		description: 'Renames an endpoint (label).',
	},
	'ipfs.gateways.create': {
		riskLevel: 'destructive',
		description:
			'Creates a dedicated IPFS gateway (name; isPrivate, isEnabled). A public gateway serves any CID to anyone, a private one only your pinned content.',
	},
	'ipfs.gateways.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a dedicated IPFS gateway; links through its domain stop working.',
	},
	'ipfs.gateways.get': {
		riskLevel: 'read',
		description:
			'Returns a dedicated IPFS gateway: name, domain, whether it is private and whether it is enabled.',
	},
	'ipfs.gateways.list': {
		riskLevel: 'read',
		description:
			"Lists the account's dedicated IPFS gateways: name, domain, whether each is private and whether it is enabled.",
	},
	'ipfs.gateways.update': {
		riskLevel: 'destructive',
		description:
			'Turns a dedicated IPFS gateway on or off (isEnabled) and makes it private or public (isPrivate).',
	},
	'ipfs.getDailyUsage': {
		riskLevel: 'read',
		description:
			"Returns the account's IPFS bandwidth and storage use for today.",
	},
	'ipfs.getUsage': {
		riskLevel: 'read',
		description:
			"Returns the account's IPFS bandwidth and storage use between startDate and endDate, per day, month or year (interval).",
	},
	'ipfs.objects.get': {
		riskLevel: 'read',
		description:
			'Downloads the content of an object uploaded to IPFS through QuickNode, by its request id.',
	},
	'ipfs.objects.upload': {
		riskLevel: 'destructive',
		description:
			'Uploads a file to IPFS (Body, with Key as its name and ContentType) and pins it. Anyone with its CID can fetch it from any IPFS gateway, so this is rated destructive.',
	},
	'ipfs.pins.create': {
		riskLevel: 'destructive',
		description:
			'Pins an existing CID (with a name, optional origins and meta), so QuickNode keeps a copy on IPFS. Anyone with the CID can fetch it from any IPFS gateway, so this is rated destructive.',
	},
	'ipfs.pins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unpins an IPFS object: QuickNode stops keeping its copy.',
	},
	'ipfs.pins.get': {
		riskLevel: 'read',
		description:
			'Returns a pinned IPFS object: CID, name, content type, size, origins, pin status and metadata.',
	},
	'ipfs.pins.list': {
		riskLevel: 'read',
		description:
			"Lists the account's pinned IPFS objects: request id, CID, name, status and size; pages with pageNumber and perPage.",
	},
	'ipfs.pins.update': {
		riskLevel: 'destructive',
		description:
			"Changes a pinned object's CID, name, origins or metadata. The new CID is served by every IPFS gateway, so this is rated destructive.",
	},
	'kv.lists.addItem': {
		riskLevel: 'write',
		description: 'Adds an item to a Key-Value Store list.',
	},
	'kv.lists.contains': {
		riskLevel: 'read',
		description: 'Returns whether a Key-Value Store list holds an item.',
	},
	'kv.lists.create': {
		riskLevel: 'write',
		description: 'Creates a Key-Value Store list (key) with its first items.',
	},
	'kv.lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Key-Value Store list and its items. Webhooks and Streams filters that read it get nothing.',
	},
	'kv.lists.get': {
		riskLevel: 'read',
		description: 'Returns the items of a Key-Value Store list.',
	},
	'kv.lists.list': {
		riskLevel: 'read',
		description:
			"Lists the account's Key-Value Store lists (their keys). Webhook templates can watch a list's items (walletsListName).",
	},
	'kv.lists.removeItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes an item from a Key-Value Store list.',
	},
	'kv.lists.update': {
		riskLevel: 'write',
		description:
			'Adds items (addItems) to a Key-Value Store list and removes others (removeItems) in one call.',
	},
	'kv.values.bulkUpdate': {
		riskLevel: 'destructive',
		description:
			'Sets several Key-Value Store values (addValues) and deletes others (deleteValues) in one call.',
	},
	'kv.values.create': {
		riskLevel: 'write',
		description: 'Creates or replaces a Key-Value Store value (key, value).',
	},
	'kv.values.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Key-Value Store value.',
	},
	'kv.values.get': {
		riskLevel: 'read',
		description: 'Returns the Key-Value Store value of a key.',
	},
	'kv.values.list': {
		riskLevel: 'read',
		description:
			"Lists the account's Key-Value Store values (key and value); pages with limit and cursor.",
	},
	'metrics.get': {
		riskLevel: 'read',
		description:
			'Returns one metric across all endpoints of the account over a period (hour, day, week or month): method calls, metered data or credits over time, and others the metric field lists.',
	},
	'metrics.getErrorSummary': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC and HTTP error counts for a time range; kind narrows to rpc or http, group_by[]=method splits RPC errors by method. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).",
	},
	'metrics.getTrafficSummary': {
		riskLevel: 'read',
		description:
			"Returns the account's successful requests, transferred bytes, credits and distinct active methods for a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).",
	},
	'sql.getSchema': {
		riskLevel: 'read',
		description:
			'Returns the tables of a SQL Explorer dataset (clusterId) with their columns, types and sort keys, to write sql.query queries against.',
	},
	'sql.query': {
		riskLevel: 'read',
		description:
			'Runs a SQL query (ClickHouse SQL) on an indexed blockchain dataset (clusterId, such as hyperliquid-core-mainnet) and returns the rows with column types and stats, at most 1,000 rows per request: page with LIMIT and OFFSET. Needs a paid plan (the free trial answers 403).',
	},
	'streams.activate': {
		riskLevel: 'destructive',
		description:
			'Resumes a paused Stream: it delivers again from where it stopped, using API credits per block.',
	},
	'streams.create': {
		riskLevel: 'destructive',
		description:
			"Creates a Stream: blockchain data (network, dataset, optional filter_function, block range) delivered to a destination (webhook, s3, azure or postgres). A webhook destination is signed with the account's stored webhook secret, which the plugin adds as its security_token.",
	},
	'streams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Stream; its deliveries stop.',
	},
	'streams.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every Stream of the account; all their deliveries stop.',
	},
	'streams.get': {
		riskLevel: 'destructive',
		description:
			'Returns a Stream: network, dataset, filter function, block range, destination and its settings, reorg handling and current position. Destination settings carry the signing token (and any S3, Azure or Postgres credentials), so this read is rated destructive.',
	},
	'streams.getEnabledCount': {
		riskLevel: 'read',
		description: "Returns how many of the account's Streams are active.",
	},
	'streams.list': {
		riskLevel: 'destructive',
		description:
			"Lists the account's Streams: name, network, dataset, status, destination and its settings, block range and current position. Destination settings carry the signing token (and any S3, Azure or Postgres credentials), so this read is rated destructive. Pages with limit and offset; external_id finds one stream.",
	},
	'streams.pause': {
		riskLevel: 'write',
		description:
			'Pauses a Stream; it keeps its settings and position, and activate resumes it.',
	},
	'streams.testFilter': {
		riskLevel: 'read',
		description:
			'Runs a filter function (base64 JavaScript) on one block of a network and dataset and returns its output, without touching any Stream.',
	},
	'streams.update': {
		riskLevel: 'destructive',
		description:
			"Changes a Stream's name, filter, destination and its settings, extra destinations, batch size, reorg handling, distance from the tip or notification email. Webhook destinations are signed with the account's stored webhook secret.",
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an account tag. It must be removed from every endpoint first. Needs an admin key.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			"Lists the account's tags, with the ones no endpoint uses. Needs a Build plan or higher.",
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Renames an account tag (label); every endpoint that has it shows the new name. Needs an admin key.',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			'Creates a team (name). Needs an API key that is not assigned to a team.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a team. It must have no members first.',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Returns a team: name, member count, default role, its members (name, email, role, status) and pending invitations.',
	},
	'teams.inviteMember': {
		riskLevel: 'destructive',
		description:
			'Invites someone to a team by email (with full_name and role). QuickNode emails them an invitation.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Lists the teams the API key can see (a key assigned to a team sees only its own): id, name and member count.',
	},
	'teams.listEndpoints': {
		riskLevel: 'read',
		description: 'Lists the endpoints a team can see.',
	},
	'teams.listKvLists': {
		riskLevel: 'read',
		description: 'Lists the Key-Value Store lists a team can see.',
	},
	'teams.listKvValues': {
		riskLevel: 'read',
		description: 'Lists the Key-Value Store values a team can see.',
	},
	'teams.listStreams': {
		riskLevel: 'read',
		description: 'Lists the Streams a team can see.',
	},
	'teams.listWebhooks': {
		riskLevel: 'read',
		description: 'Lists the Webhooks a team can see.',
	},
	'teams.removeMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a member from a team; they lose access to what the team can see.',
	},
	'teams.resendInvite': {
		riskLevel: 'destructive',
		description: 'Emails a pending team member their invitation again.',
	},
	'teams.setEndpoints': {
		riskLevel: 'destructive',
		description:
			'Gives a team access to endpoints, or takes it away (endpoint_ids).',
	},
	'teams.setKvLists': {
		riskLevel: 'destructive',
		description:
			'Replaces the full list of Key-Value Store lists a team can see (keys).',
	},
	'teams.setKvValues': {
		riskLevel: 'destructive',
		description:
			'Replaces the full list of Key-Value Store values a team can see (keys).',
	},
	'teams.setStreams': {
		riskLevel: 'destructive',
		description:
			"Replaces the full list of Streams a team can see (stream_ids); Streams left out lose the team's access.",
	},
	'teams.setWebhooks': {
		riskLevel: 'destructive',
		description:
			"Replaces the full list of Webhooks a team can see (webhook_ids); Webhooks left out lose the team's access.",
	},
	'toolingAccess.createToken': {
		riskLevel: 'destructive',
		description:
			'Mints a short-lived ES256 JWT that authenticates data-plane RPC calls. The token is a credential, so this is rated destructive. Tooling Access must be on.',
	},
	'toolingAccess.get': {
		riskLevel: 'read',
		description:
			'Returns whether Tooling Access is on for the account (it lets toolingAccess.createToken mint JWTs for data-plane calls).',
	},
	'toolingAccess.update': {
		riskLevel: 'destructive',
		description:
			'Turns Tooling Access on (enabled: true) or off for the account. Off, the tokens it minted stop working. Needs an admin key.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Returns whether QuickNode recorded a submission of one transaction (by network and hash), with its state and submission attempts; include_payloads adds the request and response bodies.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'Lists the transactions the account submitted through its endpoints in a time range (network, hash, first and last submission time, state); network narrows it. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).',
	},
	'usage.getCreditsSummary': {
		riskLevel: 'read',
		description:
			"Returns the account's total API credits used in a time range. Give from and to (ISO 8601), or last (such as 1h or 7d) instead.",
	},
	'usage.getRpc': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC usage (credits used and remaining, limit, overages) between start_time and end_time (Unix seconds, up to 32 days per request).",
	},
	'usage.getRpcByChain': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC credit usage per chain between start_time and end_time (Unix seconds, up to 32 days per request).",
	},
	'usage.getRpcByEndpoint': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC credit usage per endpoint between start_time and end_time (Unix seconds, up to 32 days per request).",
	},
	'usage.getRpcByMethod': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC credit usage per method between start_time and end_time (Unix seconds, up to 32 days per request).",
	},
	'usage.getRpcByTag': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC credit usage per endpoint tag, with an untagged bucket, between start_time and end_time (Unix seconds, up to 32 days per request).",
	},
	'usage.getRpcSummary': {
		riskLevel: 'read',
		description:
			"Returns the account's RPC requests, transferred bytes and credits in a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).",
	},
	'usage.getStreamsSummary': {
		riskLevel: 'read',
		description:
			"Returns the blocks, transferred bytes and block credits of the account's Streams in a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).",
	},
	'usage.getWebhooksSummary': {
		riskLevel: 'read',
		description:
			"Returns the deliveries and credits of the account's Webhooks in a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters).",
	},
	'webhooks.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a Webhook: startFrom last resumes where it stopped, latest starts at the chain tip. Each delivered payload uses 30 API credits.',
	},
	'webhooks.createFromTemplate': {
		riskLevel: 'destructive',
		description:
			"Creates a Webhook from a template (evmWalletFilter, evmContractEvents, solanaWalletFilter and others) on a network, posting matches to destination_attributes.url. It starts active. Wallet templates also create a Key-Value Store list for the wallets (wh_<id>_wallets). Deliveries are signed with the account's stored webhook secret, which the plugin sends as its security_token.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Webhook; its deliveries stop. A Webhook made from a wallet template keeps the Key-Value Store list QuickNode made for its wallets (wh_<id>_wallets): remove it with kv.lists.delete.',
	},
	'webhooks.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every Webhook of the account; all their deliveries stop.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description:
			'Returns a Webhook: name, network, template and its settings, status and destination (its URL and signing token, so this read is rated destructive).',
	},
	'webhooks.getEnabledCount': {
		riskLevel: 'read',
		description: "Returns how many of the account's Webhooks are active.",
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			"Lists the account's Webhooks: name, network, template, status and destination (its URL and signing token, so this read is rated destructive). Pages with limit and offset.",
	},
	'webhooks.pause': {
		riskLevel: 'write',
		description:
			'Pauses a Webhook; it keeps its settings, and activate resumes it.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Changes a Webhook's name, filter function, notification email or destination (URL, compression). Deliveries stay signed with the account's stored webhook secret.",
	},
	'webhooks.updateTemplate': {
		riskLevel: 'destructive',
		description:
			"Changes a template Webhook's settings (templateArgs: wallets, contracts, event hashes, ABI or a list name), name, notification email or destination.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof quicknodeEndpointsNested
>;
