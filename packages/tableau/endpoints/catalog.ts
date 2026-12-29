// Generated with endpoints/operation-types.ts from Tableau's OpenAPI spec:
// one entry per operation in tableau-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tableauSchemaEntry } from './openapi-schema';
import { createTableauOperation as op } from './operations';

export const tableauEndpointsNested = {
	collections: {
		create: op('collections.create'),
		delete: op('collections.delete'),
		deleteMany: op('collections.deleteMany'),
		get: op('collections.get'),
		items: {
			addMany: op('collections.items.addMany'),
			list: op('collections.items.list'),
			removeMany: op('collections.items.removeMany'),
			reorder: op('collections.items.reorder'),
		},
		list: op('collections.list'),
		updateMany: op('collections.updateMany'),
	},
	content: {
		search: op('content.search'),
		suggest: op('content.suggest'),
	},
	customDomains: {
		createSettings: op('customDomains.createSettings'),
		deleteSettings: op('customDomains.deleteSettings'),
		get: op('customDomains.get'),
		getSettings: op('customDomains.getSettings'),
		updateSettings: op('customDomains.updateSettings'),
	},
	customViews: {
		delete: op('customViews.delete'),
		get: op('customViews.get'),
		list: op('customViews.list'),
		update: op('customViews.update'),
	},
	dataSources: {
		connections: {
			list: op('dataSources.connections.list'),
		},
		delete: op('dataSources.delete'),
		download: op('dataSources.download'),
		get: op('dataSources.get'),
		list: op('dataSources.list'),
		publish: op('dataSources.publish'),
		refresh: op('dataSources.refresh'),
		revisions: {
			delete: op('dataSources.revisions.delete'),
			list: op('dataSources.revisions.list'),
		},
		update: op('dataSources.update'),
	},
	extensions: {
		blockList: {
			create: op('extensions.blockList.create'),
			delete: op('extensions.blockList.delete'),
			get: op('extensions.blockList.get'),
			list: op('extensions.blockList.list'),
		},
		connections: {
			create: op('extensions.connections.create'),
			delete: op('extensions.connections.delete'),
			get: op('extensions.connections.get'),
			list: op('extensions.connections.list'),
			update: op('extensions.connections.update'),
		},
		safeList: {
			create: op('extensions.safeList.create'),
			delete: op('extensions.safeList.delete'),
			get: op('extensions.safeList.get'),
			list: op('extensions.safeList.list'),
			update: op('extensions.safeList.update'),
		},
		serverAnalytics: {
			get: op('extensions.serverAnalytics.get'),
			update: op('extensions.serverAnalytics.update'),
		},
		serverDashboard: {
			get: op('extensions.serverDashboard.get'),
			update: op('extensions.serverDashboard.update'),
		},
		siteAnalytics: {
			get: op('extensions.siteAnalytics.get'),
			update: op('extensions.siteAnalytics.update'),
		},
		siteDashboard: {
			get: op('extensions.siteDashboard.get'),
			update: op('extensions.siteDashboard.update'),
		},
		workbookConnections: {
			get: op('extensions.workbookConnections.get'),
			list: op('extensions.workbookConnections.list'),
			remove: op('extensions.workbookConnections.remove'),
			set: op('extensions.workbookConnections.set'),
		},
	},
	extractTasks: {
		get: op('extractTasks.get'),
		list: op('extractTasks.list'),
		run: op('extractTasks.run'),
	},
	flows: {
		delete: op('flows.delete'),
		download: op('flows.download'),
		get: op('flows.get'),
		list: op('flows.list'),
		publish: op('flows.publish'),
		run: op('flows.run'),
		runs: {
			get: op('flows.runs.get'),
			list: op('flows.runs.list'),
		},
		tasks: {
			get: op('flows.tasks.get'),
			list: op('flows.tasks.list'),
			run: op('flows.tasks.run'),
		},
		update: op('flows.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		list: op('groups.list'),
		members: {
			add: op('groups.members.add'),
			list: op('groups.members.list'),
			remove: op('groups.members.remove'),
		},
		update: op('groups.update'),
	},
	identityPools: {
		authentication: {
			create: op('identityPools.authentication.create'),
			delete: op('identityPools.authentication.delete'),
			list: op('identityPools.authentication.list'),
			update: op('identityPools.authentication.update'),
		},
		create: op('identityPools.create'),
		delete: op('identityPools.delete'),
		get: op('identityPools.get'),
		list: op('identityPools.list'),
		update: op('identityPools.update'),
	},
	identityStores: {
		create: op('identityStores.create'),
		delete: op('identityStores.delete'),
		list: op('identityStores.list'),
	},
	jobs: {
		cancel: op('jobs.cancel'),
		get: op('jobs.get'),
		list: op('jobs.list'),
	},
	knowledge: {
		edges: {
			search: op('knowledge.edges.search'),
		},
		graphs: {
			list: op('knowledge.graphs.list'),
		},
		nodes: {
			get: op('knowledge.nodes.get'),
			getImpact: op('knowledge.nodes.getImpact'),
			getLineage: op('knowledge.nodes.getLineage'),
			search: op('knowledge.nodes.search'),
		},
		preferences: {
			create: op('knowledge.preferences.create'),
			delete: op('knowledge.preferences.delete'),
			search: op('knowledge.preferences.search'),
			searchForNode: op('knowledge.preferences.searchForNode'),
			update: op('knowledge.preferences.update'),
		},
		sources: {
			search: op('knowledge.sources.search'),
		},
		suggestions: {
			search: op('knowledge.suggestions.search'),
		},
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	pulse: {
		alerts: {
			list: op('pulse.alerts.list'),
		},
		definitions: {
			create: op('pulse.definitions.create'),
			delete: op('pulse.definitions.delete'),
			get: op('pulse.definitions.get'),
			getMany: op('pulse.definitions.getMany'),
			list: op('pulse.definitions.list'),
			listMetrics: op('pulse.definitions.listMetrics'),
			listTags: op('pulse.definitions.listTags'),
			update: op('pulse.definitions.update'),
		},
		entitlements: {
			get: op('pulse.entitlements.get'),
		},
		images: {
			generate: op('pulse.images.generate'),
		},
		insights: {
			explore: op('pulse.insights.explore'),
			getBan: op('pulse.insights.getBan'),
			getBasic: op('pulse.insights.getBasic'),
			getBreakdown: op('pulse.insights.getBreakdown'),
			getBrief: op('pulse.insights.getBrief'),
			getDetail: op('pulse.insights.getDetail'),
			getPeriods: op('pulse.insights.getPeriods'),
			getSpringboard: op('pulse.insights.getSpringboard'),
		},
		metrics: {
			create: op('pulse.metrics.create'),
			createTag: op('pulse.metrics.createTag'),
			delete: op('pulse.metrics.delete'),
			deleteTag: op('pulse.metrics.deleteTag'),
			get: op('pulse.metrics.get'),
			getMany: op('pulse.metrics.getMany'),
			getOrCreate: op('pulse.metrics.getOrCreate'),
			listFollowed: op('pulse.metrics.listFollowed'),
			listRecommended: op('pulse.metrics.listRecommended'),
			update: op('pulse.metrics.update'),
		},
		preferences: {
			get: op('pulse.preferences.get'),
			update: op('pulse.preferences.update'),
		},
		subscriptions: {
			countFollowers: op('pulse.subscriptions.countFollowers'),
			create: op('pulse.subscriptions.create'),
			createMany: op('pulse.subscriptions.createMany'),
			delete: op('pulse.subscriptions.delete'),
			get: op('pulse.subscriptions.get'),
			getMany: op('pulse.subscriptions.getMany'),
			list: op('pulse.subscriptions.list'),
		},
	},
	schedules: {
		delete: op('schedules.delete'),
		get: op('schedules.get'),
		list: op('schedules.list'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	usage: {
		get: op('usage.get'),
		getMany: op('usage.getMany'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		groups: {
			list: op('users.groups.list'),
		},
		list: op('users.list'),
		update: op('users.update'),
	},
	views: {
		delete: op('views.delete'),
		downloadCrosstab: op('views.downloadCrosstab'),
		downloadCsv: op('views.downloadCsv'),
		downloadImage: op('views.downloadImage'),
		downloadPdf: op('views.downloadPdf'),
		get: op('views.get'),
		list: op('views.list'),
		listForWorkbook: op('views.listForWorkbook'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
	workbooks: {
		connections: {
			list: op('workbooks.connections.list'),
		},
		delete: op('workbooks.delete'),
		download: op('workbooks.download'),
		downloadPdf: op('workbooks.downloadPdf'),
		downloadPowerPoint: op('workbooks.downloadPowerPoint'),
		get: op('workbooks.get'),
		list: op('workbooks.list'),
		listForUser: op('workbooks.listForUser'),
		publish: op('workbooks.publish'),
		refresh: op('workbooks.refresh'),
		revisions: {
			list: op('workbooks.revisions.list'),
		},
		update: op('workbooks.update'),
	},
} as const;

export const tableauEndpointSchemas = {
	'collections.create': tableauSchemaEntry('collections.create'),
	'collections.delete': tableauSchemaEntry('collections.delete'),
	'collections.deleteMany': tableauSchemaEntry('collections.deleteMany'),
	'collections.get': tableauSchemaEntry('collections.get'),
	'collections.items.addMany': tableauSchemaEntry('collections.items.addMany'),
	'collections.items.list': tableauSchemaEntry('collections.items.list'),
	'collections.items.removeMany': tableauSchemaEntry(
		'collections.items.removeMany',
	),
	'collections.items.reorder': tableauSchemaEntry('collections.items.reorder'),
	'collections.list': tableauSchemaEntry('collections.list'),
	'collections.updateMany': tableauSchemaEntry('collections.updateMany'),
	'content.search': tableauSchemaEntry('content.search'),
	'content.suggest': tableauSchemaEntry('content.suggest'),
	'customDomains.createSettings': tableauSchemaEntry(
		'customDomains.createSettings',
	),
	'customDomains.deleteSettings': tableauSchemaEntry(
		'customDomains.deleteSettings',
	),
	'customDomains.get': tableauSchemaEntry('customDomains.get'),
	'customDomains.getSettings': tableauSchemaEntry('customDomains.getSettings'),
	'customDomains.updateSettings': tableauSchemaEntry(
		'customDomains.updateSettings',
	),
	'customViews.delete': tableauSchemaEntry('customViews.delete'),
	'customViews.get': tableauSchemaEntry('customViews.get'),
	'customViews.list': tableauSchemaEntry('customViews.list'),
	'customViews.update': tableauSchemaEntry('customViews.update'),
	'dataSources.connections.list': tableauSchemaEntry(
		'dataSources.connections.list',
	),
	'dataSources.delete': tableauSchemaEntry('dataSources.delete'),
	'dataSources.download': tableauSchemaEntry('dataSources.download'),
	'dataSources.get': tableauSchemaEntry('dataSources.get'),
	'dataSources.list': tableauSchemaEntry('dataSources.list'),
	'dataSources.publish': tableauSchemaEntry('dataSources.publish'),
	'dataSources.refresh': tableauSchemaEntry('dataSources.refresh'),
	'dataSources.revisions.delete': tableauSchemaEntry(
		'dataSources.revisions.delete',
	),
	'dataSources.revisions.list': tableauSchemaEntry(
		'dataSources.revisions.list',
	),
	'dataSources.update': tableauSchemaEntry('dataSources.update'),
	'extensions.blockList.create': tableauSchemaEntry(
		'extensions.blockList.create',
	),
	'extensions.blockList.delete': tableauSchemaEntry(
		'extensions.blockList.delete',
	),
	'extensions.blockList.get': tableauSchemaEntry('extensions.blockList.get'),
	'extensions.blockList.list': tableauSchemaEntry('extensions.blockList.list'),
	'extensions.connections.create': tableauSchemaEntry(
		'extensions.connections.create',
	),
	'extensions.connections.delete': tableauSchemaEntry(
		'extensions.connections.delete',
	),
	'extensions.connections.get': tableauSchemaEntry(
		'extensions.connections.get',
	),
	'extensions.connections.list': tableauSchemaEntry(
		'extensions.connections.list',
	),
	'extensions.connections.update': tableauSchemaEntry(
		'extensions.connections.update',
	),
	'extensions.safeList.create': tableauSchemaEntry(
		'extensions.safeList.create',
	),
	'extensions.safeList.delete': tableauSchemaEntry(
		'extensions.safeList.delete',
	),
	'extensions.safeList.get': tableauSchemaEntry('extensions.safeList.get'),
	'extensions.safeList.list': tableauSchemaEntry('extensions.safeList.list'),
	'extensions.safeList.update': tableauSchemaEntry(
		'extensions.safeList.update',
	),
	'extensions.serverAnalytics.get': tableauSchemaEntry(
		'extensions.serverAnalytics.get',
	),
	'extensions.serverAnalytics.update': tableauSchemaEntry(
		'extensions.serverAnalytics.update',
	),
	'extensions.serverDashboard.get': tableauSchemaEntry(
		'extensions.serverDashboard.get',
	),
	'extensions.serverDashboard.update': tableauSchemaEntry(
		'extensions.serverDashboard.update',
	),
	'extensions.siteAnalytics.get': tableauSchemaEntry(
		'extensions.siteAnalytics.get',
	),
	'extensions.siteAnalytics.update': tableauSchemaEntry(
		'extensions.siteAnalytics.update',
	),
	'extensions.siteDashboard.get': tableauSchemaEntry(
		'extensions.siteDashboard.get',
	),
	'extensions.siteDashboard.update': tableauSchemaEntry(
		'extensions.siteDashboard.update',
	),
	'extensions.workbookConnections.get': tableauSchemaEntry(
		'extensions.workbookConnections.get',
	),
	'extensions.workbookConnections.list': tableauSchemaEntry(
		'extensions.workbookConnections.list',
	),
	'extensions.workbookConnections.remove': tableauSchemaEntry(
		'extensions.workbookConnections.remove',
	),
	'extensions.workbookConnections.set': tableauSchemaEntry(
		'extensions.workbookConnections.set',
	),
	'extractTasks.get': tableauSchemaEntry('extractTasks.get'),
	'extractTasks.list': tableauSchemaEntry('extractTasks.list'),
	'extractTasks.run': tableauSchemaEntry('extractTasks.run'),
	'flows.delete': tableauSchemaEntry('flows.delete'),
	'flows.download': tableauSchemaEntry('flows.download'),
	'flows.get': tableauSchemaEntry('flows.get'),
	'flows.list': tableauSchemaEntry('flows.list'),
	'flows.publish': tableauSchemaEntry('flows.publish'),
	'flows.run': tableauSchemaEntry('flows.run'),
	'flows.runs.get': tableauSchemaEntry('flows.runs.get'),
	'flows.runs.list': tableauSchemaEntry('flows.runs.list'),
	'flows.tasks.get': tableauSchemaEntry('flows.tasks.get'),
	'flows.tasks.list': tableauSchemaEntry('flows.tasks.list'),
	'flows.tasks.run': tableauSchemaEntry('flows.tasks.run'),
	'flows.update': tableauSchemaEntry('flows.update'),
	'groups.create': tableauSchemaEntry('groups.create'),
	'groups.delete': tableauSchemaEntry('groups.delete'),
	'groups.list': tableauSchemaEntry('groups.list'),
	'groups.members.add': tableauSchemaEntry('groups.members.add'),
	'groups.members.list': tableauSchemaEntry('groups.members.list'),
	'groups.members.remove': tableauSchemaEntry('groups.members.remove'),
	'groups.update': tableauSchemaEntry('groups.update'),
	'identityPools.authentication.create': tableauSchemaEntry(
		'identityPools.authentication.create',
	),
	'identityPools.authentication.delete': tableauSchemaEntry(
		'identityPools.authentication.delete',
	),
	'identityPools.authentication.list': tableauSchemaEntry(
		'identityPools.authentication.list',
	),
	'identityPools.authentication.update': tableauSchemaEntry(
		'identityPools.authentication.update',
	),
	'identityPools.create': tableauSchemaEntry('identityPools.create'),
	'identityPools.delete': tableauSchemaEntry('identityPools.delete'),
	'identityPools.get': tableauSchemaEntry('identityPools.get'),
	'identityPools.list': tableauSchemaEntry('identityPools.list'),
	'identityPools.update': tableauSchemaEntry('identityPools.update'),
	'identityStores.create': tableauSchemaEntry('identityStores.create'),
	'identityStores.delete': tableauSchemaEntry('identityStores.delete'),
	'identityStores.list': tableauSchemaEntry('identityStores.list'),
	'jobs.cancel': tableauSchemaEntry('jobs.cancel'),
	'jobs.get': tableauSchemaEntry('jobs.get'),
	'jobs.list': tableauSchemaEntry('jobs.list'),
	'knowledge.edges.search': tableauSchemaEntry('knowledge.edges.search'),
	'knowledge.graphs.list': tableauSchemaEntry('knowledge.graphs.list'),
	'knowledge.nodes.get': tableauSchemaEntry('knowledge.nodes.get'),
	'knowledge.nodes.getImpact': tableauSchemaEntry('knowledge.nodes.getImpact'),
	'knowledge.nodes.getLineage': tableauSchemaEntry(
		'knowledge.nodes.getLineage',
	),
	'knowledge.nodes.search': tableauSchemaEntry('knowledge.nodes.search'),
	'knowledge.preferences.create': tableauSchemaEntry(
		'knowledge.preferences.create',
	),
	'knowledge.preferences.delete': tableauSchemaEntry(
		'knowledge.preferences.delete',
	),
	'knowledge.preferences.search': tableauSchemaEntry(
		'knowledge.preferences.search',
	),
	'knowledge.preferences.searchForNode': tableauSchemaEntry(
		'knowledge.preferences.searchForNode',
	),
	'knowledge.preferences.update': tableauSchemaEntry(
		'knowledge.preferences.update',
	),
	'knowledge.sources.search': tableauSchemaEntry('knowledge.sources.search'),
	'knowledge.suggestions.search': tableauSchemaEntry(
		'knowledge.suggestions.search',
	),
	'projects.create': tableauSchemaEntry('projects.create'),
	'projects.delete': tableauSchemaEntry('projects.delete'),
	'projects.list': tableauSchemaEntry('projects.list'),
	'projects.update': tableauSchemaEntry('projects.update'),
	'pulse.alerts.list': tableauSchemaEntry('pulse.alerts.list'),
	'pulse.definitions.create': tableauSchemaEntry('pulse.definitions.create'),
	'pulse.definitions.delete': tableauSchemaEntry('pulse.definitions.delete'),
	'pulse.definitions.get': tableauSchemaEntry('pulse.definitions.get'),
	'pulse.definitions.getMany': tableauSchemaEntry('pulse.definitions.getMany'),
	'pulse.definitions.list': tableauSchemaEntry('pulse.definitions.list'),
	'pulse.definitions.listMetrics': tableauSchemaEntry(
		'pulse.definitions.listMetrics',
	),
	'pulse.definitions.listTags': tableauSchemaEntry(
		'pulse.definitions.listTags',
	),
	'pulse.definitions.update': tableauSchemaEntry('pulse.definitions.update'),
	'pulse.entitlements.get': tableauSchemaEntry('pulse.entitlements.get'),
	'pulse.images.generate': tableauSchemaEntry('pulse.images.generate'),
	'pulse.insights.explore': tableauSchemaEntry('pulse.insights.explore'),
	'pulse.insights.getBan': tableauSchemaEntry('pulse.insights.getBan'),
	'pulse.insights.getBasic': tableauSchemaEntry('pulse.insights.getBasic'),
	'pulse.insights.getBreakdown': tableauSchemaEntry(
		'pulse.insights.getBreakdown',
	),
	'pulse.insights.getBrief': tableauSchemaEntry('pulse.insights.getBrief'),
	'pulse.insights.getDetail': tableauSchemaEntry('pulse.insights.getDetail'),
	'pulse.insights.getPeriods': tableauSchemaEntry('pulse.insights.getPeriods'),
	'pulse.insights.getSpringboard': tableauSchemaEntry(
		'pulse.insights.getSpringboard',
	),
	'pulse.metrics.create': tableauSchemaEntry('pulse.metrics.create'),
	'pulse.metrics.createTag': tableauSchemaEntry('pulse.metrics.createTag'),
	'pulse.metrics.delete': tableauSchemaEntry('pulse.metrics.delete'),
	'pulse.metrics.deleteTag': tableauSchemaEntry('pulse.metrics.deleteTag'),
	'pulse.metrics.get': tableauSchemaEntry('pulse.metrics.get'),
	'pulse.metrics.getMany': tableauSchemaEntry('pulse.metrics.getMany'),
	'pulse.metrics.getOrCreate': tableauSchemaEntry('pulse.metrics.getOrCreate'),
	'pulse.metrics.listFollowed': tableauSchemaEntry(
		'pulse.metrics.listFollowed',
	),
	'pulse.metrics.listRecommended': tableauSchemaEntry(
		'pulse.metrics.listRecommended',
	),
	'pulse.metrics.update': tableauSchemaEntry('pulse.metrics.update'),
	'pulse.preferences.get': tableauSchemaEntry('pulse.preferences.get'),
	'pulse.preferences.update': tableauSchemaEntry('pulse.preferences.update'),
	'pulse.subscriptions.countFollowers': tableauSchemaEntry(
		'pulse.subscriptions.countFollowers',
	),
	'pulse.subscriptions.create': tableauSchemaEntry(
		'pulse.subscriptions.create',
	),
	'pulse.subscriptions.createMany': tableauSchemaEntry(
		'pulse.subscriptions.createMany',
	),
	'pulse.subscriptions.delete': tableauSchemaEntry(
		'pulse.subscriptions.delete',
	),
	'pulse.subscriptions.get': tableauSchemaEntry('pulse.subscriptions.get'),
	'pulse.subscriptions.getMany': tableauSchemaEntry(
		'pulse.subscriptions.getMany',
	),
	'pulse.subscriptions.list': tableauSchemaEntry('pulse.subscriptions.list'),
	'schedules.delete': tableauSchemaEntry('schedules.delete'),
	'schedules.get': tableauSchemaEntry('schedules.get'),
	'schedules.list': tableauSchemaEntry('schedules.list'),
	'subscriptions.create': tableauSchemaEntry('subscriptions.create'),
	'subscriptions.delete': tableauSchemaEntry('subscriptions.delete'),
	'subscriptions.get': tableauSchemaEntry('subscriptions.get'),
	'subscriptions.list': tableauSchemaEntry('subscriptions.list'),
	'subscriptions.update': tableauSchemaEntry('subscriptions.update'),
	'usage.get': tableauSchemaEntry('usage.get'),
	'usage.getMany': tableauSchemaEntry('usage.getMany'),
	'users.create': tableauSchemaEntry('users.create'),
	'users.delete': tableauSchemaEntry('users.delete'),
	'users.get': tableauSchemaEntry('users.get'),
	'users.groups.list': tableauSchemaEntry('users.groups.list'),
	'users.list': tableauSchemaEntry('users.list'),
	'users.update': tableauSchemaEntry('users.update'),
	'views.delete': tableauSchemaEntry('views.delete'),
	'views.downloadCrosstab': tableauSchemaEntry('views.downloadCrosstab'),
	'views.downloadCsv': tableauSchemaEntry('views.downloadCsv'),
	'views.downloadImage': tableauSchemaEntry('views.downloadImage'),
	'views.downloadPdf': tableauSchemaEntry('views.downloadPdf'),
	'views.get': tableauSchemaEntry('views.get'),
	'views.list': tableauSchemaEntry('views.list'),
	'views.listForWorkbook': tableauSchemaEntry('views.listForWorkbook'),
	'webhooks.create': tableauSchemaEntry('webhooks.create'),
	'webhooks.delete': tableauSchemaEntry('webhooks.delete'),
	'webhooks.get': tableauSchemaEntry('webhooks.get'),
	'webhooks.list': tableauSchemaEntry('webhooks.list'),
	'webhooks.test': tableauSchemaEntry('webhooks.test'),
	'webhooks.update': tableauSchemaEntry('webhooks.update'),
	'workbooks.connections.list': tableauSchemaEntry(
		'workbooks.connections.list',
	),
	'workbooks.delete': tableauSchemaEntry('workbooks.delete'),
	'workbooks.download': tableauSchemaEntry('workbooks.download'),
	'workbooks.downloadPdf': tableauSchemaEntry('workbooks.downloadPdf'),
	'workbooks.downloadPowerPoint': tableauSchemaEntry(
		'workbooks.downloadPowerPoint',
	),
	'workbooks.get': tableauSchemaEntry('workbooks.get'),
	'workbooks.list': tableauSchemaEntry('workbooks.list'),
	'workbooks.listForUser': tableauSchemaEntry('workbooks.listForUser'),
	'workbooks.publish': tableauSchemaEntry('workbooks.publish'),
	'workbooks.refresh': tableauSchemaEntry('workbooks.refresh'),
	'workbooks.revisions.list': tableauSchemaEntry('workbooks.revisions.list'),
	'workbooks.update': tableauSchemaEntry('workbooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof tableauEndpointsNested>;

export const tableauEndpointMeta = {
	'collections.create': {
		riskLevel: 'write',
		description: 'Creates a new collection.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		description: 'Deletes collections.',
	},
	'collections.deleteMany': {
		riskLevel: 'destructive',
		description: 'Deletes collections.',
	},
	'collections.get': {
		riskLevel: 'read',
		description: 'Gets the details of a collection.',
	},
	'collections.items.addMany': {
		riskLevel: 'write',
		description: 'Adds items to a collection.',
	},
	'collections.items.list': {
		riskLevel: 'read',
		description: 'Lists items in a collection.',
	},
	'collections.items.removeMany': {
		riskLevel: 'destructive',
		description: 'Removes items from a collection.',
	},
	'collections.items.reorder': {
		riskLevel: 'write',
		description: 'Reorders items in a collection.',
	},
	'collections.list': {
		riskLevel: 'read',
		description: 'Lists collections in Tableau.',
	},
	'collections.updateMany': {
		riskLevel: 'write',
		description: 'Batch updates collections.',
	},
	'content.search': {
		riskLevel: 'read',
		description:
			'Searches across all supported content types for objects relevant to the search expression specified in the querystring of the request URI.',
	},
	'content.suggest': {
		riskLevel: 'read',
		description:
			'Returns a specified number of suggestions for auto-completion of user input as they type. You can specify content types of suggestions and prioritize recently viewed content.',
	},
	'customDomains.createSettings': {
		riskLevel: 'write',
		description:
			'Starts the process of custom domain setup for a Tableau site. For more information, see Setup Steps to Enable a Custom Domain.',
	},
	'customDomains.deleteSettings': {
		riskLevel: 'destructive',
		description: 'Deletes the custom domain setup for a Tableau site.',
	},
	'customDomains.get': {
		riskLevel: 'read',
		description:
			'Gets the custom domain for a Tableau site, if one is provisioned. For more information about how, see Using Custom Domains.',
	},
	'customDomains.getSettings': {
		riskLevel: 'read',
		description: 'Gets the custom domain settings for a Tableau site.',
	},
	'customDomains.updateSettings': {
		riskLevel: 'write',
		description:
			'Updates the custom domain setup for a Tableau site. For more information, see Setup Steps to Enable a Custom Domain.',
	},
	'customViews.delete': {
		riskLevel: 'destructive',
		description: 'Delete a custom view.',
	},
	'customViews.get': {
		riskLevel: 'read',
		description: 'Get the details of a custom view.',
	},
	'customViews.list': {
		riskLevel: 'read',
		description: 'List custom views on the signed-in site.',
	},
	'customViews.update': {
		riskLevel: 'write',
		description: 'Update a custom view.',
	},
	'dataSources.connections.list': {
		riskLevel: 'read',
		description: 'List the connections for a published data source.',
	},
	'dataSources.delete': {
		riskLevel: 'destructive',
		description: 'Delete a published data source.',
	},
	'dataSources.download': {
		riskLevel: 'read',
		description: 'Download a published data source.',
	},
	'dataSources.get': {
		riskLevel: 'read',
		description: 'Get the details of a published data source.',
	},
	'dataSources.list': {
		riskLevel: 'read',
		description: 'List published data sources in the signed-in site.',
	},
	'dataSources.publish': {
		riskLevel: 'destructive',
		description: 'Publish a data source file to a site project.',
	},
	'dataSources.refresh': {
		riskLevel: 'write',
		description: 'Queue a data source refresh.',
	},
	'dataSources.revisions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a saved data source revision.',
	},
	'dataSources.revisions.list': {
		riskLevel: 'read',
		description: 'List revisions for a published data source.',
	},
	'dataSources.update': {
		riskLevel: 'write',
		description: "Update a data source's metadata, owner or project.",
	},
	'extensions.blockList.create': {
		riskLevel: 'write',
		description: 'Block dashboard extension on server - Retired in API 3.21.',
	},
	'extensions.blockList.delete': {
		riskLevel: 'destructive',
		description: 'Unblock dashboard extension on server - Retired in API 3.21.',
	},
	'extensions.blockList.get': {
		riskLevel: 'read',
		description:
			'Get blocked dashboard extension on server - Retired in API 3.21.',
	},
	'extensions.blockList.list': {
		riskLevel: 'read',
		description:
			'List blocked dashboard extensions on server - Retired in API 3.21.',
	},
	'extensions.connections.create': {
		riskLevel: 'write',
		description:
			'Adds a new analytics extension connection for an external service to a site.',
	},
	'extensions.connections.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a specific analytics extension connection for an external service from a site.',
	},
	'extensions.connections.get': {
		riskLevel: 'read',
		description:
			'Get the details of a specified analytics extension connection to an external service.',
	},
	'extensions.connections.list': {
		riskLevel: 'read',
		description:
			"Lists a site's analytics extension connections for external services.",
	},
	'extensions.connections.update': {
		riskLevel: 'write',
		description:
			'Updates the details of specified analytics extension connection for an external service to a site.',
	},
	'extensions.safeList.create': {
		riskLevel: 'write',
		description: 'Allow dashboard extension on site - Retired in API 3.21.',
	},
	'extensions.safeList.delete': {
		riskLevel: 'destructive',
		description: 'Disallow dashboard extension on site - Retired in API 3.21.',
	},
	'extensions.safeList.get': {
		riskLevel: 'read',
		description:
			'Get allowed dashboard extension on site - Retired in API 3.21.',
	},
	'extensions.safeList.list': {
		riskLevel: 'read',
		description:
			'List allowed dashboard extensions on site - Retired in API 3.21.',
	},
	'extensions.safeList.update': {
		riskLevel: 'write',
		description:
			'Update settings for allowed dashboard extension on site - Retired in API 3.21.',
	},
	'extensions.serverAnalytics.get': {
		riskLevel: 'read',
		description:
			'Gets the enabled/disabled state of analytics extensions on a server.',
	},
	'extensions.serverAnalytics.update': {
		riskLevel: 'write',
		description: 'Enables or disables analytics extensions on a server.',
	},
	'extensions.serverDashboard.get': {
		riskLevel: 'read',
		description:
			'List settings for dashboard extensions on server - Retired in API 3.21.',
	},
	'extensions.serverDashboard.update': {
		riskLevel: 'write',
		description:
			'Update dashboard extensions settings of server - Retired in API 3.21.',
	},
	'extensions.siteAnalytics.get': {
		riskLevel: 'read',
		description:
			'Gets the enabled/disabled state of analytics extensions on a site.',
	},
	'extensions.siteAnalytics.update': {
		riskLevel: 'write',
		description: 'Enables or disables analytics extensions on a site.',
	},
	'extensions.siteDashboard.get': {
		riskLevel: 'read',
		description:
			'List dashboard extension settings of site - Retired in API 3.21.',
	},
	'extensions.siteDashboard.update': {
		riskLevel: 'write',
		description:
			'Update dashboard extension settings of site - Retired in API 3.21.',
	},
	'extensions.workbookConnections.get': {
		riskLevel: 'read',
		description:
			'Gets basic details, including connection type and name, of the analytics extension connection to an external service that the specified workbook is currently using.',
	},
	'extensions.workbookConnections.list': {
		riskLevel: 'read',
		description:
			'Lists basic details of each analytics extension connection available for a specified workbook, including connection type and name.',
	},
	'extensions.workbookConnections.remove': {
		riskLevel: 'destructive',
		description:
			'Remove the currently used analytics extension connection to an external service from the specified workbook. The connection remains configured, and is available for further usage by the workbook.',
	},
	'extensions.workbookConnections.set': {
		riskLevel: 'write',
		description:
			'Updates the analytics extension connection to external service currently used by a workbook.',
	},
	'extractTasks.get': {
		riskLevel: 'read',
		description: 'Get an extract refresh task.',
	},
	'extractTasks.list': {
		riskLevel: 'read',
		description: 'List extract refresh tasks on the site.',
	},
	'extractTasks.run': {
		riskLevel: 'write',
		description: 'Run an extract refresh task now.',
	},
	'flows.delete': {
		riskLevel: 'destructive',
		description: 'Delete a flow from the signed-in site.',
	},
	'flows.download': {
		riskLevel: 'read',
		description: 'Download a published flow.',
	},
	'flows.get': {
		riskLevel: 'read',
		description: 'Get the details of a flow.',
	},
	'flows.list': {
		riskLevel: 'read',
		description: 'List flows on the signed-in site.',
	},
	'flows.publish': {
		riskLevel: 'destructive',
		description: 'Publish a flow file to a site project.',
	},
	'flows.run': {
		riskLevel: 'destructive',
		description: 'Run a flow and its outputs now.',
	},
	'flows.runs.get': {
		riskLevel: 'read',
		description: 'Get the details of a flow execution.',
	},
	'flows.runs.list': {
		riskLevel: 'read',
		description: 'List executions of flows on the site.',
	},
	'flows.tasks.get': {
		riskLevel: 'read',
		description: 'Get a scheduled flow task.',
	},
	'flows.tasks.list': {
		riskLevel: 'read',
		description: 'List scheduled flow tasks on the site.',
	},
	'flows.tasks.run': {
		riskLevel: 'destructive',
		description: 'Run a scheduled flow task now.',
	},
	'flows.update': {
		riskLevel: 'write',
		description: "Update a flow's metadata, owner or project.",
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create a local group on the signed-in site.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Delete a site group in Tableau.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List groups on the signed-in site.',
	},
	'groups.members.add': {
		riskLevel: 'write',
		description: 'Add an existing assigned-site user to a group.',
	},
	'groups.members.list': {
		riskLevel: 'read',
		description: 'List the users in a group.',
	},
	'groups.members.remove': {
		riskLevel: 'destructive',
		description: 'Remove a user from a group.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: "Update a group's name or role options.",
	},
	'identityPools.authentication.create': {
		riskLevel: 'write',
		description:
			'Create an instance of OpenID Connect (OIDC) authentication. For more information, see Step 3: Set up authentication in the Tableau Server Help.',
	},
	'identityPools.authentication.delete': {
		riskLevel: 'destructive',
		description: 'Delete an authentication instance.',
	},
	'identityPools.authentication.list': {
		riskLevel: 'read',
		description:
			'List information about all authentication instances associated with identity pools.',
	},
	'identityPools.authentication.update': {
		riskLevel: 'write',
		description:
			'Update an authentication instance. **Note:** The request body must specify all the required and desired parameters, not jus the parameters you want to update.',
	},
	'identityPools.create': {
		riskLevel: 'write',
		description:
			'Create an identity pool. For more information, see Step 4: Create an identity pool in the Tableau Server Help.',
	},
	'identityPools.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an identity pool. **Important:** In Tableau Server, move users to another identity pool before deleting an identity pool. Users will no longer be able to sign in to Tableau Server unless they are a member of an identity pool.',
	},
	'identityPools.get': {
		riskLevel: 'read',
		description: 'Get information about an identity pool.',
	},
	'identityPools.list': {
		riskLevel: 'read',
		description: 'List all identity pools.',
	},
	'identityPools.update': {
		riskLevel: 'write',
		description: 'Update information about an identity pool.',
	},
	'identityStores.create': {
		riskLevel: 'write',
		description:
			'Configure a new local identity store to provision users. For more information, see Step 2: Set up an identity store in the Tableau Server Help. **Note:** This identity store is in addition to the identity store you configured during Tableau Server setup.',
	},
	'identityStores.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an identity store. **Important:** You cannot delete the identity store you configured during Tableau Server setup.',
	},
	'identityStores.list': {
		riskLevel: 'read',
		description:
			'List information about all identity store instances used to provision users.',
	},
	'jobs.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a background job.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get the details and state of a background job.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List background jobs on the signed-in site.',
	},
	'knowledge.edges.search': {
		riskLevel: 'read',
		description: 'List the edges connected to a node.',
	},
	'knowledge.graphs.list': {
		riskLevel: 'read',
		description:
			"List the knowledge graphs on the caller's Tableau site, each with its ID, name, description, status, and `is_primary` flag.",
	},
	'knowledge.nodes.get': {
		riskLevel: 'read',
		description:
			'Get a single node by its ID, including its business preferences and directly connected nodes.',
	},
	'knowledge.nodes.getImpact': {
		riskLevel: 'read',
		description:
			'Get the assets that depend on a node, to see the impact if it changes.',
	},
	'knowledge.nodes.getLineage': {
		riskLevel: 'read',
		description: 'Get the lineage neighborhood of a node.',
	},
	'knowledge.nodes.search': {
		riskLevel: 'read',
		description: 'Search graph nodes using natural-language semantic search.',
	},
	'knowledge.preferences.create': {
		riskLevel: 'write',
		description:
			'Create a business preference that applies to the whole graph and carries one or more statements.',
	},
	'knowledge.preferences.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a business preference created and managed in Tableau Knowledge, along with its statements.',
	},
	'knowledge.preferences.search': {
		riskLevel: 'read',
		description: 'Search business preferences across the graph.',
	},
	'knowledge.preferences.searchForNode': {
		riskLevel: 'read',
		description:
			'Search the business preferences that apply to the given node.',
	},
	'knowledge.preferences.update': {
		riskLevel: 'write',
		description: 'Partially update a business preference.',
	},
	'knowledge.sources.search': {
		riskLevel: 'read',
		description: 'List the data sources and workbooks connected to the graph.',
	},
	'knowledge.suggestions.search': {
		riskLevel: 'read',
		description:
			'Get a report on the health of the graph, including a score and suggested improvements.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a project on the signed-in site.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description: 'Delete a project and its content.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List projects on the signed-in site.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update a project and its content permissions.',
	},
	'pulse.alerts.list': {
		riskLevel: 'read',
		description:
			'List the alerts for the authorized user user on a specified site.',
	},
	'pulse.definitions.create': {
		riskLevel: 'write',
		description: 'Creates a metric definition.',
	},
	'pulse.definitions.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a metric definition.',
	},
	'pulse.definitions.get': {
		riskLevel: 'read',
		description: 'Gets a metric definition and optionally metrics it contains.',
	},
	'pulse.definitions.getMany': {
		riskLevel: 'read',
		description:
			'Gets the details of a batch of definitions specified in a comma delimited list of LUIDs. This method is optimized for batches with large numbers of definitions.',
	},
	'pulse.definitions.list': {
		riskLevel: 'read',
		description:
			'Lists the metric definitions configured for a site or, optionally, the details and definition for a specific metric.',
	},
	'pulse.definitions.listMetrics': {
		riskLevel: 'read',
		description: 'Lists the metrics contained in a metric definition.',
	},
	'pulse.definitions.listTags': {
		riskLevel: 'read',
		description:
			'Lists all definition tags for the site. Results can be filtered by tag value, definition name, or datasource ID. Each result includes the tag value and a count of how many definitions use it.',
	},
	'pulse.definitions.update': {
		riskLevel: 'write',
		description: 'Updates a metric definition.',
	},
	'pulse.entitlements.get': {
		riskLevel: 'read',
		description:
			'Returns entitlements available for a site. If entitlements are True, then Pulse premium features are enabled for the site.',
	},
	'pulse.images.generate': {
		riskLevel: 'read',
		description:
			'Generates a PNG image of a Pulse metric card with full visual parity to the web UI homepage.',
	},
	'pulse.insights.explore': {
		riskLevel: 'read',
		description:
			'Generates an exploration insight bundle. This provides the BAN, anchor, and followup groups of insights.',
	},
	'pulse.insights.getBan': {
		riskLevel: 'read',
		description:
			'Generates a bundle the current aggregated value for each metric. > **Version:** Available in API 3.21 (Tableau Cloud December 2023) and later. Not available for Tableau Server. *Version Overview*.',
	},
	'pulse.insights.getBasic': {
		riskLevel: 'read',
		description: 'Generates a basic insight bundle.',
	},
	'pulse.insights.getBreakdown': {
		riskLevel: 'read',
		description:
			'Generates a breakdown insight bundle. This provides the BAN and breakdown groups of insights.',
	},
	'pulse.insights.getBrief': {
		riskLevel: 'destructive',
		description:
			'Generates an insight brief based on a user utterance by gathering insights for the specified metrics. For supplemental information, see *Using Pulse Generate Insight Brief*.',
	},
	'pulse.insights.getDetail': {
		riskLevel: 'read',
		description: 'Generates a detail insight bundle.',
	},
	'pulse.insights.getPeriods': {
		riskLevel: 'read',
		description:
			'Gets the measurement periods for the specified metric definition.',
	},
	'pulse.insights.getSpringboard': {
		riskLevel: 'read',
		description: 'Generates a springboard insight bundle.',
	},
	'pulse.metrics.create': {
		riskLevel: 'write',
		description: 'Creates a metric in Tableau.',
	},
	'pulse.metrics.createTag': {
		riskLevel: 'write',
		description:
			'Creates a tag for the specified metric, for the signed in user.',
	},
	'pulse.metrics.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a metric in Tableau.',
	},
	'pulse.metrics.deleteTag': {
		riskLevel: 'destructive',
		description:
			'Deletes the specified metric tag. > **Version:** Available in API 3.25 (Tableau Cloud March 2025) and later. Not available for Tableau Server. *Version Overview*.',
	},
	'pulse.metrics.get': {
		riskLevel: 'read',
		description: 'Gets the details of the specified metric.',
	},
	'pulse.metrics.getMany': {
		riskLevel: 'read',
		description:
			'Gets batches of metrics available on a server. Only metrics a user has privileges to view will be visible. This endpoint uses POST as an alternative to GET, where long lists of URL parameters could be problematic.',
	},
	'pulse.metrics.getOrCreate': {
		riskLevel: 'write',
		description:
			"Returns the details of a metric in a definition if it exists, or creates a new metric if it does not. Also returns 'true' if a new metric was created, or 'false' if it already existed.",
	},
	'pulse.metrics.listFollowed': {
		riskLevel: 'read',
		description:
			"Gets the user's followed metrics. Optionally metrics can be grouped by characteristics like datasource, and sorted.",
	},
	'pulse.metrics.listRecommended': {
		riskLevel: 'read',
		description:
			'Gets personalized groups of metrics to recommend to a user. Only metric that the user has privileges to view will be returned.',
	},
	'pulse.metrics.update': {
		riskLevel: 'write',
		description: 'Updates the specification of a metric.',
	},
	'pulse.preferences.get': {
		riskLevel: 'read',
		description:
			"Gets the signed in user's preferences for notifications channels and cadence, and for grouping and sorting followed metrics in REST responses and UI.",
	},
	'pulse.preferences.update': {
		riskLevel: 'write',
		description:
			"Updates the signed in user's preferences for notifications channels and cadence, and for grouping and sorting followed metrics in REST responses and UI.",
	},
	'pulse.subscriptions.countFollowers': {
		riskLevel: 'read',
		description:
			'Gets the number of unique users subscribed to a set of metrics specified in a comma separated list of metric LUIDs.',
	},
	'pulse.subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a subscription to a specified metric for a specified user or group.',
	},
	'pulse.subscriptions.createMany': {
		riskLevel: 'destructive',
		description:
			'Creates multiple subscriptions to a metric for specified users and/or groups.',
	},
	'pulse.subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a specified subscription to a metric.',
	},
	'pulse.subscriptions.get': {
		riskLevel: 'read',
		description: 'Gets a specified subscription to a metric.',
	},
	'pulse.subscriptions.getMany': {
		riskLevel: 'read',
		description:
			'Looks up each supplied subscription LUID through the documented single-subscription route.',
	},
	'pulse.subscriptions.list': {
		riskLevel: 'read',
		description:
			'Lists the subscriptions to a specified metric and/or for a specified user.',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		description: 'Delete a schedule from Tableau Server.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Get a schedule on Tableau Server.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'List schedules on Tableau Server.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description: 'Subscribe a user to scheduled email reports.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Delete an email subscription.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Get the details of an email subscription.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List email subscriptions on the site.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description: 'Update email content or the schedule on a subscription.',
	},
	'usage.get': {
		riskLevel: 'read',
		description:
			'Gets the usage statistics for a Tableau content item, specified by LUID and content type, such as workbook, datasource, or flow.',
	},
	'usage.getMany': {
		riskLevel: 'read',
		description:
			'Gets usage statistics for multiple content items. The batch of can include multiple content types.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Add a user to the site and assign a role.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Remove a user from the signed-in site.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get the details of a site user.',
	},
	'users.groups.list': {
		riskLevel: 'read',
		description: 'List groups a site user belongs to.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users on the signed-in site.',
	},
	'users.update': {
		riskLevel: 'write',
		description: "Update a site user's details and role.",
	},
	'views.delete': {
		riskLevel: 'destructive',
		description: 'Delete a view from a workbook.',
	},
	'views.downloadCrosstab': {
		riskLevel: 'read',
		description: 'Download a view crosstab as an Excel file.',
	},
	'views.downloadCsv': {
		riskLevel: 'read',
		description: 'Download the data displayed in a view as CSV.',
	},
	'views.downloadImage': {
		riskLevel: 'read',
		description: 'Download an image of a view.',
	},
	'views.downloadPdf': {
		riskLevel: 'read',
		description: 'Download a PDF of a view.',
	},
	'views.get': {
		riskLevel: 'read',
		description: 'Get the details of a view.',
	},
	'views.list': {
		riskLevel: 'read',
		description: 'List views on the signed-in site.',
	},
	'views.listForWorkbook': {
		riskLevel: 'read',
		description: 'List the views in a workbook.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Register a Tableau webhook destination.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Remove a Tableau webhook subscription.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get the details of a webhook subscription.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List Tableau webhook subscriptions.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description: 'Send a test delivery to the registered webhook destination.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update a Tableau webhook destination or event.',
	},
	'workbooks.connections.list': {
		riskLevel: 'read',
		description: 'List workbook data connections.',
	},
	'workbooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a workbook and its associated views.',
	},
	'workbooks.download': {
		riskLevel: 'read',
		description: 'Download a workbook and optionally its extracts.',
	},
	'workbooks.downloadPdf': {
		riskLevel: 'read',
		description: 'Download the workbook as a PDF.',
	},
	'workbooks.downloadPowerPoint': {
		riskLevel: 'read',
		description: 'Download the workbook as a PowerPoint presentation.',
	},
	'workbooks.get': {
		riskLevel: 'read',
		description: 'Get information about a workbook.',
	},
	'workbooks.list': {
		riskLevel: 'read',
		description: 'List workbooks on the signed-in site.',
	},
	'workbooks.listForUser': {
		riskLevel: 'read',
		description: 'List workbooks available to a site user.',
	},
	'workbooks.publish': {
		riskLevel: 'destructive',
		description: 'Publish a workbook file to a site project.',
	},
	'workbooks.refresh': {
		riskLevel: 'write',
		description: 'Queue a workbook extract refresh.',
	},
	'workbooks.revisions.list': {
		riskLevel: 'read',
		description: 'List saved workbook revisions.',
	},
	'workbooks.update': {
		riskLevel: 'write',
		description: 'Update workbook metadata, owner or project.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tableauEndpointsNested>;
