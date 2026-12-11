// Generated with endpoints/operation-types.ts from AdafruitIO's OpenAPI spec:
// one entry per operation in adafruitio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { adafruitioSchemaEntry } from './openapi-schema';
import { createAdafruitIOOperation as op } from './operations';

export const adafruitioEndpointsNested = {
	account: {
		get: op('account.get'),
		getThrottle: op('account.getThrottle'),
	},
	dashboards: {
		create: op('dashboards.create'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
		update: op('dashboards.update'),
	},
	data: {
		chart: op('data.chart'),
		create: op('data.create'),
		createBatch: op('data.createBatch'),
		delete: op('data.delete'),
		get: op('data.get'),
		getLatest: op('data.getLatest'),
		getOldest: op('data.getOldest'),
		list: op('data.list'),
		update: op('data.update'),
	},
	feeds: {
		create: op('feeds.create'),
		delete: op('feeds.delete'),
		get: op('feeds.get'),
		getDetails: op('feeds.getDetails'),
		list: op('feeds.list'),
		update: op('feeds.update'),
	},
	groups: {
		addFeed: op('groups.addFeed'),
		create: op('groups.create'),
		createData: op('groups.createData'),
		createFeed: op('groups.createFeed'),
		createFeedData: op('groups.createFeedData'),
		createFeedDataBatch: op('groups.createFeedDataBatch'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		listFeedData: op('groups.listFeedData'),
		listFeeds: op('groups.listFeeds'),
		removeFeed: op('groups.removeFeed'),
		update: op('groups.update'),
	},
} as const;

export const adafruitioEndpointSchemas = {
	'account.get': adafruitioSchemaEntry('account.get'),
	'account.getThrottle': adafruitioSchemaEntry('account.getThrottle'),
	'dashboards.create': adafruitioSchemaEntry('dashboards.create'),
	'dashboards.delete': adafruitioSchemaEntry('dashboards.delete'),
	'dashboards.get': adafruitioSchemaEntry('dashboards.get'),
	'dashboards.list': adafruitioSchemaEntry('dashboards.list'),
	'dashboards.update': adafruitioSchemaEntry('dashboards.update'),
	'data.chart': adafruitioSchemaEntry('data.chart'),
	'data.create': adafruitioSchemaEntry('data.create'),
	'data.createBatch': adafruitioSchemaEntry('data.createBatch'),
	'data.delete': adafruitioSchemaEntry('data.delete'),
	'data.get': adafruitioSchemaEntry('data.get'),
	'data.getLatest': adafruitioSchemaEntry('data.getLatest'),
	'data.getOldest': adafruitioSchemaEntry('data.getOldest'),
	'data.list': adafruitioSchemaEntry('data.list'),
	'data.update': adafruitioSchemaEntry('data.update'),
	'feeds.create': adafruitioSchemaEntry('feeds.create'),
	'feeds.delete': adafruitioSchemaEntry('feeds.delete'),
	'feeds.get': adafruitioSchemaEntry('feeds.get'),
	'feeds.getDetails': adafruitioSchemaEntry('feeds.getDetails'),
	'feeds.list': adafruitioSchemaEntry('feeds.list'),
	'feeds.update': adafruitioSchemaEntry('feeds.update'),
	'groups.addFeed': adafruitioSchemaEntry('groups.addFeed'),
	'groups.create': adafruitioSchemaEntry('groups.create'),
	'groups.createData': adafruitioSchemaEntry('groups.createData'),
	'groups.createFeed': adafruitioSchemaEntry('groups.createFeed'),
	'groups.createFeedData': adafruitioSchemaEntry('groups.createFeedData'),
	'groups.createFeedDataBatch': adafruitioSchemaEntry(
		'groups.createFeedDataBatch',
	),
	'groups.delete': adafruitioSchemaEntry('groups.delete'),
	'groups.get': adafruitioSchemaEntry('groups.get'),
	'groups.list': adafruitioSchemaEntry('groups.list'),
	'groups.listFeedData': adafruitioSchemaEntry('groups.listFeedData'),
	'groups.listFeeds': adafruitioSchemaEntry('groups.listFeeds'),
	'groups.removeFeed': adafruitioSchemaEntry('groups.removeFeed'),
	'groups.update': adafruitioSchemaEntry('groups.update'),
} satisfies RequiredPluginEndpointSchemas<typeof adafruitioEndpointsNested>;

export const adafruitioEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Get information about the current user. Uses the connected Adafruit IO account.',
	},
	'account.getThrottle': {
		riskLevel: 'read',
		description:
			"Get the user's data rate limit and current activity level. Uses the connected Adafruit IO account.",
	},
	'dashboards.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Dashboard. Uses the connected Adafruit IO account.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Dashboard. Uses the connected Adafruit IO account.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description:
			'Returns Dashboard based on ID. Uses the connected Adafruit IO account.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description:
			"The Dashboards endpoint returns information about the user's dashboards. . Uses the connected Adafruit IO account.",
	},
	'dashboards.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing Dashboard. Uses the connected Adafruit IO account.',
	},
	'data.chart': {
		riskLevel: 'read',
		description:
			'The Chart API is what we use on io.adafruit.com to populate charts over varying timespans with a consistent number of data points. The maximum number of points returned is 480. This API works by aggregating slices of time into a single value by averaging. All time-based parameters are optional, if none are given it will default to 1 hour at the finest-grained resolution possible. Uses the connected Adafruit IO account.',
	},
	'data.create': {
		riskLevel: 'destructive',
		description:
			'Publish a reading to a feed. This can trigger configured automations or connected devices.',
	},
	'data.createBatch': {
		riskLevel: 'destructive',
		description:
			'Publish multiple readings to one feed with history enabled. Each value counts toward the data rate and may trigger automations.',
	},
	'data.delete': {
		riskLevel: 'destructive',
		description:
			'Delete existing Data. Uses the connected Adafruit IO account.',
	},
	'data.get': {
		riskLevel: 'read',
		description:
			'Returns data based on feed key. Uses the connected Adafruit IO account.',
	},
	'data.getLatest': {
		riskLevel: 'destructive',
		description:
			'Return the latest reading and move the feed queue pointer to the end.',
	},
	'data.getOldest': {
		riskLevel: 'destructive',
		description:
			'Return the oldest reading and move the feed queue pointer to the beginning.',
	},
	'data.list': {
		riskLevel: 'read',
		description:
			'List feed readings. The default is 100 records, with a maximum of 1000. Pass nextBefore as before and nextEndTime as end_time to continue with the same start_time and limit.',
	},
	'data.update': {
		riskLevel: 'destructive',
		description:
			'Replace existing Data. Uses the connected Adafruit IO account.',
	},
	'feeds.create': {
		riskLevel: 'destructive',
		description: 'Create a new Feed. Uses the connected Adafruit IO account.',
	},
	'feeds.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Feed. Uses the connected Adafruit IO account.',
	},
	'feeds.get': {
		riskLevel: 'read',
		description:
			'Returns feed based on the feed key. Uses the connected Adafruit IO account.',
	},
	'feeds.getDetails': {
		riskLevel: 'read',
		description:
			'Returns more detailed feed record based on the feed key. Uses the connected Adafruit IO account.',
	},
	'feeds.list': {
		riskLevel: 'read',
		description:
			"The Feeds endpoint returns information about the user's feeds. The response includes the latest value of each feed, and other metadata about each feed. Uses the connected Adafruit IO account.",
	},
	'feeds.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing Feed. Uses the connected Adafruit IO account.',
	},
	'groups.addFeed': {
		riskLevel: 'destructive',
		description:
			'Add an existing Feed to a Group. Uses the connected Adafruit IO account.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Create a new Group. Uses the connected Adafruit IO account.',
	},
	'groups.createData': {
		riskLevel: 'destructive',
		description:
			'Publish readings to several feeds in one group. Missing feeds can be created automatically, inaccessible feeds can be skipped, and writes may trigger automations.',
	},
	'groups.createFeed': {
		riskLevel: 'destructive',
		description:
			'Create a new Feed in a Group. Uses the connected Adafruit IO account.',
	},
	'groups.createFeedData': {
		riskLevel: 'destructive',
		description:
			'Publish a reading to a feed in the named group. This can trigger configured automations or connected devices.',
	},
	'groups.createFeedDataBatch': {
		riskLevel: 'destructive',
		description:
			'Publish multiple readings to a feed in the named group. Each value counts toward the data rate and may trigger automations.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the group, and permanently delete its data and feeds that belong exclusively to this group. The default group cannot be deleted.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Returns Group based on ID. Uses the connected Adafruit IO account.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			"The Groups endpoint returns information about the user's groups. The response includes the latest value of each feed in the group, and other metadata about the group. . Uses the connected Adafruit IO account.",
	},
	'groups.listFeedData': {
		riskLevel: 'read',
		description:
			'List readings by group and feed key. Pass nextBefore as before and nextEndTime as end_time to continue with the same start_time and limit.',
	},
	'groups.listFeeds': {
		riskLevel: 'read',
		description:
			"The Group Feeds endpoint returns information about the user's feeds. The response includes the latest value of each feed, and other metadata about each feed, but only for feeds within the given group. Uses the connected Adafruit IO account.",
	},
	'groups.removeFeed': {
		riskLevel: 'destructive',
		description:
			'Remove an existing feed from a group. This may change its group-scoped key and break callers using that key.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Replace an existing Group. Uses the connected Adafruit IO account.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof adafruitioEndpointsNested
>;
