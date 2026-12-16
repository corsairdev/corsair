// Generated with endpoints/operation-types.ts from Scrapfly's API reference:
// one entry per operation in scrapfly-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { scrapflySchemaEntry } from './openapi-schema';
import { createScrapflyOperation as op } from './operations';

export const scrapflyEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	alerts: {
		get: op('alerts.get'),
		listMetricFamilies: op('alerts.listMetricFamilies'),
		test: op('alerts.test'),
	},
	crawlSchedules: {
		cancel: op('crawlSchedules.cancel'),
		create: op('crawlSchedules.create'),
		execute: op('crawlSchedules.execute'),
		get: op('crawlSchedules.get'),
		list: op('crawlSchedules.list'),
		pause: op('crawlSchedules.pause'),
		resume: op('crawlSchedules.resume'),
		update: op('crawlSchedules.update'),
	},
	crawls: {
		cancel: op('crawls.cancel'),
		create: op('crawls.create'),
		extract: op('crawls.extract'),
		getArtifact: op('crawls.getArtifact'),
		getContents: op('crawls.getContents'),
		getStatus: op('crawls.getStatus'),
		listRefreshHistory: op('crawls.listRefreshHistory'),
		listUrls: op('crawls.listUrls'),
		prompt: op('crawls.prompt'),
		promptOne: op('crawls.promptOne'),
		refresh: op('crawls.refresh'),
		search: op('crawls.search'),
		searchOne: op('crawls.searchOne'),
		updateRefresh: op('crawls.updateRefresh'),
	},
	extraction: {
		extract: op('extraction.extract'),
	},
	schedules: {
		list: op('schedules.list'),
	},
	scrape: {
		classify: op('scrape.classify'),
		get: op('scrape.get'),
		patch: op('scrape.patch'),
		post: op('scrape.post'),
		put: op('scrape.put'),
	},
	scrapeSchedules: {
		cancel: op('scrapeSchedules.cancel'),
		create: op('scrapeSchedules.create'),
		execute: op('scrapeSchedules.execute'),
		get: op('scrapeSchedules.get'),
		list: op('scrapeSchedules.list'),
		pause: op('scrapeSchedules.pause'),
		resume: op('scrapeSchedules.resume'),
		update: op('scrapeSchedules.update'),
	},
	screenshotSchedules: {
		cancel: op('screenshotSchedules.cancel'),
		create: op('screenshotSchedules.create'),
		execute: op('screenshotSchedules.execute'),
		get: op('screenshotSchedules.get'),
		list: op('screenshotSchedules.list'),
		pause: op('screenshotSchedules.pause'),
		resume: op('screenshotSchedules.resume'),
		update: op('screenshotSchedules.update'),
	},
	screenshots: {
		capture: op('screenshots.capture'),
	},
} as const;

export const scrapflyEndpointSchemas = {
	'account.get': scrapflySchemaEntry('account.get'),
	'alerts.get': scrapflySchemaEntry('alerts.get'),
	'alerts.listMetricFamilies': scrapflySchemaEntry('alerts.listMetricFamilies'),
	'alerts.test': scrapflySchemaEntry('alerts.test'),
	'crawlSchedules.cancel': scrapflySchemaEntry('crawlSchedules.cancel'),
	'crawlSchedules.create': scrapflySchemaEntry('crawlSchedules.create'),
	'crawlSchedules.execute': scrapflySchemaEntry('crawlSchedules.execute'),
	'crawlSchedules.get': scrapflySchemaEntry('crawlSchedules.get'),
	'crawlSchedules.list': scrapflySchemaEntry('crawlSchedules.list'),
	'crawlSchedules.pause': scrapflySchemaEntry('crawlSchedules.pause'),
	'crawlSchedules.resume': scrapflySchemaEntry('crawlSchedules.resume'),
	'crawlSchedules.update': scrapflySchemaEntry('crawlSchedules.update'),
	'crawls.cancel': scrapflySchemaEntry('crawls.cancel'),
	'crawls.create': scrapflySchemaEntry('crawls.create'),
	'crawls.extract': scrapflySchemaEntry('crawls.extract'),
	'crawls.getArtifact': scrapflySchemaEntry('crawls.getArtifact'),
	'crawls.getContents': scrapflySchemaEntry('crawls.getContents'),
	'crawls.getStatus': scrapflySchemaEntry('crawls.getStatus'),
	'crawls.listRefreshHistory': scrapflySchemaEntry('crawls.listRefreshHistory'),
	'crawls.listUrls': scrapflySchemaEntry('crawls.listUrls'),
	'crawls.prompt': scrapflySchemaEntry('crawls.prompt'),
	'crawls.promptOne': scrapflySchemaEntry('crawls.promptOne'),
	'crawls.refresh': scrapflySchemaEntry('crawls.refresh'),
	'crawls.search': scrapflySchemaEntry('crawls.search'),
	'crawls.searchOne': scrapflySchemaEntry('crawls.searchOne'),
	'crawls.updateRefresh': scrapflySchemaEntry('crawls.updateRefresh'),
	'extraction.extract': scrapflySchemaEntry('extraction.extract'),
	'schedules.list': scrapflySchemaEntry('schedules.list'),
	'scrape.classify': scrapflySchemaEntry('scrape.classify'),
	'scrape.get': scrapflySchemaEntry('scrape.get'),
	'scrape.patch': scrapflySchemaEntry('scrape.patch'),
	'scrape.post': scrapflySchemaEntry('scrape.post'),
	'scrape.put': scrapflySchemaEntry('scrape.put'),
	'scrapeSchedules.cancel': scrapflySchemaEntry('scrapeSchedules.cancel'),
	'scrapeSchedules.create': scrapflySchemaEntry('scrapeSchedules.create'),
	'scrapeSchedules.execute': scrapflySchemaEntry('scrapeSchedules.execute'),
	'scrapeSchedules.get': scrapflySchemaEntry('scrapeSchedules.get'),
	'scrapeSchedules.list': scrapflySchemaEntry('scrapeSchedules.list'),
	'scrapeSchedules.pause': scrapflySchemaEntry('scrapeSchedules.pause'),
	'scrapeSchedules.resume': scrapflySchemaEntry('scrapeSchedules.resume'),
	'scrapeSchedules.update': scrapflySchemaEntry('scrapeSchedules.update'),
	'screenshotSchedules.cancel': scrapflySchemaEntry(
		'screenshotSchedules.cancel',
	),
	'screenshotSchedules.create': scrapflySchemaEntry(
		'screenshotSchedules.create',
	),
	'screenshotSchedules.execute': scrapflySchemaEntry(
		'screenshotSchedules.execute',
	),
	'screenshotSchedules.get': scrapflySchemaEntry('screenshotSchedules.get'),
	'screenshotSchedules.list': scrapflySchemaEntry('screenshotSchedules.list'),
	'screenshotSchedules.pause': scrapflySchemaEntry('screenshotSchedules.pause'),
	'screenshotSchedules.resume': scrapflySchemaEntry(
		'screenshotSchedules.resume',
	),
	'screenshotSchedules.update': scrapflySchemaEntry(
		'screenshotSchedules.update',
	),
	'screenshots.capture': scrapflySchemaEntry('screenshots.capture'),
} satisfies RequiredPluginEndpointSchemas<typeof scrapflyEndpointsNested>;

export const scrapflyEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Get the account, project and subscription details, with the credits used and left.',
	},
	'alerts.get': {
		riskLevel: 'destructive',
		description:
			'Get one alert definition, including its webhook signing secret (hmac_key).',
	},
	'alerts.listMetricFamilies': {
		riskLevel: 'read',
		description:
			'List the metrics an alert can watch, with their unit, product and allowed dimensions.',
	},
	'alerts.test': {
		riskLevel: 'destructive',
		description:
			'Send a test notification (transition test_fire) to every channel configured on an alert.',
	},
	'crawlSchedules.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a crawl schedule for good (it cannot be resumed).',
	},
	'crawlSchedules.create': {
		riskLevel: 'destructive',
		description:
			'Create a recurring crawl schedule that posts each result to a webhook.',
	},
	'crawlSchedules.execute': {
		riskLevel: 'destructive',
		description: 'Fire a crawl schedule now, outside its recurrence.',
	},
	'crawlSchedules.get': {
		riskLevel: 'read',
		description: 'Get one crawl schedule.',
	},
	'crawlSchedules.list': {
		riskLevel: 'read',
		description:
			"List the crawl schedules of the key's project and environment.",
	},
	'crawlSchedules.pause': {
		riskLevel: 'write',
		description: 'Pause a crawl schedule; missed fires are not replayed.',
	},
	'crawlSchedules.resume': {
		riskLevel: 'destructive',
		description: 'Resume a paused crawl schedule.',
	},
	'crawlSchedules.update': {
		riskLevel: 'destructive',
		description:
			"Change an active crawl schedule's recurrence, configuration, retries or notes.",
	},
	'crawls.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a running crawl; the pages already crawled stay available.',
	},
	'crawls.create': {
		riskLevel: 'destructive',
		description:
			'Start a crawl of a website from a seed URL or a URL list, with content formats, extraction and limits.',
	},
	'crawls.extract': {
		riskLevel: 'read',
		description:
			'Extract structured data matching a JSON Schema from the pages of one or more crawls.',
	},
	'crawls.getArtifact': {
		riskLevel: 'read',
		description: 'Download a finished crawl as a WARC or HAR archive file.',
	},
	'crawls.getContents': {
		riskLevel: 'read',
		description:
			"Get the extracted content of a crawl's pages, one page by URL or every page in pages of up to 50.",
	},
	'crawls.getStatus': {
		riskLevel: 'read',
		description:
			'Get the status, counters, stop reason, search index and refresh state of a crawl.',
	},
	'crawls.listRefreshHistory': {
		riskLevel: 'read',
		description:
			"List a crawl's refresh runs, oldest first, with URLs added, updated, removed and failed.",
	},
	'crawls.listUrls': {
		riskLevel: 'read',
		description:
			'List the URLs of a crawl, one per line, filtered by status (first 50).',
	},
	'crawls.prompt': {
		riskLevel: 'read',
		description:
			'Ask a question answered from the pages of one or more crawls, with citations.',
	},
	'crawls.promptOne': {
		riskLevel: 'read',
		description:
			'Ask a question answered from the pages of one crawl, with citations.',
	},
	'crawls.refresh': {
		riskLevel: 'destructive',
		description:
			"Re-crawl a crawl's URLs now (needs refresh enabled), spending credits like the first run.",
	},
	'crawls.search': {
		riskLevel: 'read',
		description:
			'Search the pages of one or more crawls created with search enabled (semantic and full-text).',
	},
	'crawls.searchOne': {
		riskLevel: 'read',
		description:
			'Search the pages of one crawl that was created with search enabled (semantic and full-text).',
	},
	'crawls.updateRefresh': {
		riskLevel: 'destructive',
		description:
			"Turn a crawl's automatic refresh on or off, or change its interval.",
	},
	'extraction.extract': {
		riskLevel: 'read',
		description:
			'Extract structured data from a document you send, with a template, an LLM prompt or an AI model.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description:
			"List every schedule (scrape, screenshot and crawl) of the key's project and environment.",
	},
	'scrape.classify': {
		riskLevel: 'read',
		description:
			'Check whether an HTTP response you already have is a block page, and which anti-bot sent it.',
	},
	'scrape.get': {
		riskLevel: 'read',
		description:
			'Scrape a web page with optional JavaScript rendering, proxies, the Unblocker, screenshots and data extraction.',
	},
	'scrape.patch': {
		riskLevel: 'destructive',
		description:
			'Send a PATCH request to a web page through Scrapfly, forwarding a body to the target.',
	},
	'scrape.post': {
		riskLevel: 'destructive',
		description:
			'Send a POST request to a web page through Scrapfly, forwarding a body to the target.',
	},
	'scrape.put': {
		riskLevel: 'destructive',
		description:
			'Send a PUT request to a web page through Scrapfly, forwarding a body to the target.',
	},
	'scrapeSchedules.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a scrape schedule for good (it cannot be resumed).',
	},
	'scrapeSchedules.create': {
		riskLevel: 'destructive',
		description:
			'Create a recurring scrape schedule that posts each result to a webhook.',
	},
	'scrapeSchedules.execute': {
		riskLevel: 'destructive',
		description: 'Fire a scrape schedule now, outside its recurrence.',
	},
	'scrapeSchedules.get': {
		riskLevel: 'read',
		description: 'Get one scrape schedule.',
	},
	'scrapeSchedules.list': {
		riskLevel: 'read',
		description:
			"List the scrape schedules of the key's project and environment.",
	},
	'scrapeSchedules.pause': {
		riskLevel: 'write',
		description: 'Pause a scrape schedule; missed fires are not replayed.',
	},
	'scrapeSchedules.resume': {
		riskLevel: 'destructive',
		description: 'Resume a paused scrape schedule.',
	},
	'scrapeSchedules.update': {
		riskLevel: 'destructive',
		description:
			"Change an active scrape schedule's recurrence, configuration, retries or notes.",
	},
	'screenshotSchedules.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a screenshot schedule for good (it cannot be resumed).',
	},
	'screenshotSchedules.create': {
		riskLevel: 'destructive',
		description:
			'Create a recurring screenshot schedule that posts each result to a webhook.',
	},
	'screenshotSchedules.execute': {
		riskLevel: 'destructive',
		description: 'Fire a screenshot schedule now, outside its recurrence.',
	},
	'screenshotSchedules.get': {
		riskLevel: 'read',
		description: 'Get one screenshot schedule.',
	},
	'screenshotSchedules.list': {
		riskLevel: 'read',
		description:
			"List the screenshot schedules of the key's project and environment.",
	},
	'screenshotSchedules.pause': {
		riskLevel: 'write',
		description: 'Pause a screenshot schedule; missed fires are not replayed.',
	},
	'screenshotSchedules.resume': {
		riskLevel: 'destructive',
		description: 'Resume a paused screenshot schedule.',
	},
	'screenshotSchedules.update': {
		riskLevel: 'destructive',
		description:
			"Change an active screenshot schedule's recurrence, configuration, retries or notes.",
	},
	'screenshots.capture': {
		riskLevel: 'read',
		description:
			'Take a screenshot of a web page (viewport, full page or one element) and return the image.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof scrapflyEndpointsNested>;
