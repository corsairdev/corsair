// Generated with endpoints/operation-types.ts from Olostep's OpenAPI spec:
// one entry per operation in olostep-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { olostepSchemaEntry } from './openapi-schema';
import { createOlostepOperation as op } from './operations';

export const olostepEndpointsNested = {
	answers: {
		create: op('answers.create'),
		get: op('answers.get'),
	},
	batches: {
		cancel: op('batches.cancel'),
		create: op('batches.create'),
		get: op('batches.get'),
		items: {
			list: op('batches.items.list'),
		},
		list: op('batches.list'),
		test: op('batches.test'),
		update: op('batches.update'),
	},
	crawls: {
		create: op('crawls.create'),
		get: op('crawls.get'),
		pages: {
			list: op('crawls.pages.list'),
		},
	},
	credits: {
		get: op('credits.get'),
		purchase: op('credits.purchase'),
	},
	feedback: {
		submit: op('feedback.submit'),
	},
	files: {
		complete: op('files.complete'),
		create: op('files.create'),
		delete: op('files.delete'),
		get: op('files.get'),
		getContent: op('files.getContent'),
		list: op('files.list'),
	},
	maps: {
		create: op('maps.create'),
		get: op('maps.get'),
	},
	monitors: {
		create: op('monitors.create'),
		delete: op('monitors.delete'),
		events: {
			list: op('monitors.events.list'),
		},
		get: op('monitors.get'),
		getPlanning: op('monitors.getPlanning'),
		list: op('monitors.list'),
		pause: op('monitors.pause'),
		resume: op('monitors.resume'),
		runs: {
			get: op('monitors.runs.get'),
		},
		update: op('monitors.update'),
	},
	pages: {
		get: op('pages.get'),
	},
	schedules: {
		create: op('schedules.create'),
		delete: op('schedules.delete'),
		get: op('schedules.get'),
		list: op('schedules.list'),
	},
	scrapes: {
		create: op('scrapes.create'),
		get: op('scrapes.get'),
	},
	searches: {
		create: op('searches.create'),
		get: op('searches.get'),
	},
} as const;

export const olostepEndpointSchemas = {
	'answers.create': olostepSchemaEntry('answers.create'),
	'answers.get': olostepSchemaEntry('answers.get'),
	'batches.cancel': olostepSchemaEntry('batches.cancel'),
	'batches.create': olostepSchemaEntry('batches.create'),
	'batches.get': olostepSchemaEntry('batches.get'),
	'batches.items.list': olostepSchemaEntry('batches.items.list'),
	'batches.list': olostepSchemaEntry('batches.list'),
	'batches.test': olostepSchemaEntry('batches.test'),
	'batches.update': olostepSchemaEntry('batches.update'),
	'crawls.create': olostepSchemaEntry('crawls.create'),
	'crawls.get': olostepSchemaEntry('crawls.get'),
	'crawls.pages.list': olostepSchemaEntry('crawls.pages.list'),
	'credits.get': olostepSchemaEntry('credits.get'),
	'credits.purchase': olostepSchemaEntry('credits.purchase'),
	'feedback.submit': olostepSchemaEntry('feedback.submit'),
	'files.complete': olostepSchemaEntry('files.complete'),
	'files.create': olostepSchemaEntry('files.create'),
	'files.delete': olostepSchemaEntry('files.delete'),
	'files.get': olostepSchemaEntry('files.get'),
	'files.getContent': olostepSchemaEntry('files.getContent'),
	'files.list': olostepSchemaEntry('files.list'),
	'maps.create': olostepSchemaEntry('maps.create'),
	'maps.get': olostepSchemaEntry('maps.get'),
	'monitors.create': olostepSchemaEntry('monitors.create'),
	'monitors.delete': olostepSchemaEntry('monitors.delete'),
	'monitors.events.list': olostepSchemaEntry('monitors.events.list'),
	'monitors.get': olostepSchemaEntry('monitors.get'),
	'monitors.getPlanning': olostepSchemaEntry('monitors.getPlanning'),
	'monitors.list': olostepSchemaEntry('monitors.list'),
	'monitors.pause': olostepSchemaEntry('monitors.pause'),
	'monitors.resume': olostepSchemaEntry('monitors.resume'),
	'monitors.runs.get': olostepSchemaEntry('monitors.runs.get'),
	'monitors.update': olostepSchemaEntry('monitors.update'),
	'pages.get': olostepSchemaEntry('pages.get'),
	'schedules.create': olostepSchemaEntry('schedules.create'),
	'schedules.delete': olostepSchemaEntry('schedules.delete'),
	'schedules.get': olostepSchemaEntry('schedules.get'),
	'schedules.list': olostepSchemaEntry('schedules.list'),
	'scrapes.create': olostepSchemaEntry('scrapes.create'),
	'scrapes.get': olostepSchemaEntry('scrapes.get'),
	'searches.create': olostepSchemaEntry('searches.create'),
	'searches.get': olostepSchemaEntry('searches.get'),
} satisfies RequiredPluginEndpointSchemas<typeof olostepEndpointsNested>;

export const olostepEndpointMeta = {
	'answers.create': {
		riskLevel: 'destructive',
		description: 'Create Answer on the connected Olostep account.',
	},
	'answers.get': {
		riskLevel: 'read',
		description: 'Get Answer on the connected Olostep account.',
	},
	'batches.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a batch on the connected Olostep account.',
	},
	'batches.create': {
		riskLevel: 'destructive',
		description: 'Start a new batch on the connected Olostep account.',
	},
	'batches.get': {
		riskLevel: 'read',
		description: 'Retrieve batch information.',
	},
	'batches.items.list': {
		riskLevel: 'read',
		description: 'Retrieve completed or failed items for a specific batch.',
	},
	'batches.list': {
		riskLevel: 'read',
		description: 'List recent batches on the connected Olostep account.',
	},
	'batches.test': {
		riskLevel: 'destructive',
		description: 'Test batch on the connected Olostep account.',
	},
	'batches.update': {
		riskLevel: 'write',
		description: 'Update batch metadata.',
	},
	'crawls.create': {
		riskLevel: 'destructive',
		description: 'Start a new crawl on the connected Olostep account.',
	},
	'crawls.get': {
		riskLevel: 'read',
		description: 'Retrieve crawl information.',
	},
	'crawls.pages.list': {
		riskLevel: 'read',
		description: 'Retrieve list of crawled pages optionally with content.',
	},
	'credits.get': {
		riskLevel: 'read',
		description: 'Get credit info on the connected Olostep account.',
	},
	'credits.purchase': {
		riskLevel: 'destructive',
		description: 'Purchase top-up on the connected Olostep account.',
	},
	'feedback.submit': {
		riskLevel: 'destructive',
		description: 'Submit feedback on the connected Olostep account.',
	},
	'files.complete': {
		riskLevel: 'write',
		description: 'Complete File Upload.',
	},
	'files.create': {
		riskLevel: 'destructive',
		description: 'Create File Upload on the connected Olostep account.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description: 'Delete File on the connected Olostep account.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get File Metadata by ID.',
	},
	'files.getContent': {
		riskLevel: 'destructive',
		description: 'Get File Object by ID.',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'List Files on the connected Olostep account.',
	},
	'maps.create': {
		riskLevel: 'read',
		description: 'Get all the urls on a certain website.',
	},
	'maps.get': {
		riskLevel: 'read',
		description: 'Get Map on the connected Olostep account.',
	},
	'monitors.create': {
		riskLevel: 'destructive',
		description: 'Create Monitor on the connected Olostep account.',
	},
	'monitors.delete': {
		riskLevel: 'destructive',
		description: 'Delete Monitor on the connected Olostep account.',
	},
	'monitors.events.list': {
		riskLevel: 'read',
		description: 'List Monitor Events on the connected Olostep account.',
	},
	'monitors.get': {
		riskLevel: 'read',
		description: 'Get Monitor on the connected Olostep account.',
	},
	'monitors.getPlanning': {
		riskLevel: 'read',
		description: 'Get Monitor Planning.',
	},
	'monitors.list': {
		riskLevel: 'read',
		description: 'List Monitors on the connected Olostep account.',
	},
	'monitors.pause': {
		riskLevel: 'write',
		description: 'Pause Monitor on the connected Olostep account.',
	},
	'monitors.resume': {
		riskLevel: 'destructive',
		description: 'Resume Monitor on the connected Olostep account.',
	},
	'monitors.runs.get': {
		riskLevel: 'read',
		description: 'Get Monitor Run on the connected Olostep account.',
	},
	'monitors.update': {
		riskLevel: 'destructive',
		description: 'Update Monitor on the connected Olostep account.',
	},
	'pages.get': {
		riskLevel: 'read',
		description: 'Retrieve page content.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		description: 'Create Schedule on the connected Olostep account.',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		description: 'Delete Schedule on the connected Olostep account.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Get Schedule on the connected Olostep account.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'List Schedules on the connected Olostep account.',
	},
	'scrapes.create': {
		riskLevel: 'read',
		description: 'Initiate a web page scrape.',
	},
	'scrapes.get': {
		riskLevel: 'read',
		description: 'Retrieve scrape result.',
	},
	'searches.create': {
		riskLevel: 'read',
		description: 'Create Search on the connected Olostep account.',
	},
	'searches.get': {
		riskLevel: 'read',
		description: 'Get Search on the connected Olostep account.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof olostepEndpointsNested>;
