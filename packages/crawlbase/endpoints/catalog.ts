// Generated with endpoints/operation-types.ts from Crawlbase's API reference:
// one entry per operation in crawlbase-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { crawlbaseSchemaEntry } from './openapi-schema';
import { createCrawlbaseOperation as op } from './operations';

export const crawlbaseEndpointsNested = {
	account: {
		getUsage: op('account.getUsage'),
	},
	crawlers: {
		create: op('crawlers.create'),
		delete: op('crawlers.delete'),
		get: op('crawlers.get'),
		getStats: op('crawlers.getStats'),
		pause: op('crawlers.pause'),
		purge: op('crawlers.purge'),
		push: op('crawlers.push'),
		unpause: op('crawlers.unpause'),
		update: op('crawlers.update'),
	},
	pages: {
		get: op('pages.get'),
		post: op('pages.post'),
		put: op('pages.put'),
		queue: op('pages.queue'),
	},
	storage: {
		count: op('storage.count'),
		delete: op('storage.delete'),
		deleteMany: op('storage.deleteMany'),
		get: op('storage.get'),
		getMany: op('storage.getMany'),
		list: op('storage.list'),
	},
	userAgents: {
		getRandom: op('userAgents.getRandom'),
	},
} as const;

export const crawlbaseEndpointSchemas = {
	'account.getUsage': crawlbaseSchemaEntry('account.getUsage'),
	'crawlers.create': crawlbaseSchemaEntry('crawlers.create'),
	'crawlers.delete': crawlbaseSchemaEntry('crawlers.delete'),
	'crawlers.get': crawlbaseSchemaEntry('crawlers.get'),
	'crawlers.getStats': crawlbaseSchemaEntry('crawlers.getStats'),
	'crawlers.pause': crawlbaseSchemaEntry('crawlers.pause'),
	'crawlers.purge': crawlbaseSchemaEntry('crawlers.purge'),
	'crawlers.push': crawlbaseSchemaEntry('crawlers.push'),
	'crawlers.unpause': crawlbaseSchemaEntry('crawlers.unpause'),
	'crawlers.update': crawlbaseSchemaEntry('crawlers.update'),
	'pages.get': crawlbaseSchemaEntry('pages.get'),
	'pages.post': crawlbaseSchemaEntry('pages.post'),
	'pages.put': crawlbaseSchemaEntry('pages.put'),
	'pages.queue': crawlbaseSchemaEntry('pages.queue'),
	'storage.count': crawlbaseSchemaEntry('storage.count'),
	'storage.delete': crawlbaseSchemaEntry('storage.delete'),
	'storage.deleteMany': crawlbaseSchemaEntry('storage.deleteMany'),
	'storage.get': crawlbaseSchemaEntry('storage.get'),
	'storage.getMany': crawlbaseSchemaEntry('storage.getMany'),
	'storage.list': crawlbaseSchemaEntry('storage.list'),
	'userAgents.getRandom': crawlbaseSchemaEntry('userAgents.getRandom'),
} satisfies RequiredPluginEndpointSchemas<typeof crawlbaseEndpointsNested>;

export const crawlbaseEndpointMeta = {
	'account.getUsage': {
		riskLevel: 'read',
		description:
			'Monthly usage for one product, optionally with the previous month. Limited to 1 request per 5 minutes: a second call inside the window answers 429 with the reset time (X-RateLimit-Reset) and is not retried.',
	},
	'crawlers.create': {
		riskLevel: 'write',
		description:
			"Create a named crawler for the connected token's type (Normal or JavaScript). Without callback_url its results go to Cloud Storage; with one, Crawlbase POSTs each result there, gzip-compressed. The delivery mode is fixed at creation.",
	},
	'crawlers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a crawler and everything still queued in it; there is no undo.',
	},
	'crawlers.get': {
		riskLevel: 'read',
		description:
			"A crawler's delivery target (callback_url), token type, status (active or paused) and the number of pages waiting in it. For a Storage-mode crawler, callback_url is Crawlbase's storage webhook, which ends with the account token: it is returned as ***. An unknown name answers 404.",
	},
	'crawlers.getStats': {
		riskLevel: 'read',
		description:
			'Queue depth, concurrency and crawl counts across all crawlers, per crawler and with a daily history (optionally limited to a date range). An account with no crawlers gets an empty object (live 2026-12-08).',
	},
	'crawlers.pause': {
		riskLevel: 'write',
		description:
			'Pause a crawler: pushed URLs keep queueing but are not crawled until it is unpaused.',
	},
	'crawlers.purge': {
		riskLevel: 'destructive',
		description:
			'Empty a crawler\'s queue: every pending URL is dropped, with no undo; the crawler stays. A crawler name that does not exist answers 400 "Invalid Crawler" (live 2026-12-08), not 404.',
	},
	'crawlers.push': {
		riskLevel: 'destructive',
		description:
			'Enqueue one URL in an Enterprise Crawler and return its rid. The crawler crawls it in the background at its own concurrency and delivers the result to its delivery target (its webhook, or Cloud Storage for a crawler created without callback_url). Each crawl is charged. At most 30 pushes per second per token; a crawler holds up to 100,000 waiting URLs.',
	},
	'crawlers.unpause': {
		riskLevel: 'destructive',
		description:
			'Unpause a crawler so it resumes crawling (and spending credits on) its queue.',
	},
	'crawlers.update': {
		riskLevel: 'write',
		description:
			"Change a crawler's webhook URL. Results crawled after the change go to the new URL.",
	},
	'pages.get': {
		riskLevel: 'read',
		description:
			'Crawl a page through Crawlbase proxies, optionally rendering JavaScript, and return its body with the crawl metadata (cb_status, original_status, url). Charged only when cb_status is 200 or 207 and the target answered a success (or a status listed in custom_success_codes); failed crawls (HTTP 520) are free and are retried twice.',
	},
	'pages.post': {
		riskLevel: 'destructive',
		description:
			'Forward a form or JSON body to the target with POST and return its answer. Normal token only: the JavaScript token and rendering options do not apply to POST. The target decides whether to accept the body; its answer shows in originalStatus.',
	},
	'pages.put': {
		riskLevel: 'destructive',
		description:
			'Forward a body to the target with PUT and return its answer; the same rules as pages.post (Normal token only).',
	},
	'pages.queue': {
		riskLevel: 'read',
		description:
			'Async mode: Crawlbase queues the crawl and answers at once with its rid; the result is stored in Cloud Storage, where storage.get reads it by rid once the crawl finishes (seconds for a plain page). Charged like pages.get. The webhook callback is left out.',
	},
	'storage.count': {
		riskLevel: 'read',
		description: 'Count the pages currently in Cloud Storage.',
	},
	'storage.delete': {
		riskLevel: 'destructive',
		description: 'Delete one page from Cloud Storage by rid; there is no undo.',
	},
	'storage.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete stored pages by rid. Each rid gets its own result: status true with "Deleted", or status false with "Not Found" or "Failed" (a rid that was never stored answered "Failed" live on 2026-12-08).',
	},
	'storage.get': {
		riskLevel: 'read',
		description:
			'Read a stored page (stored with store=true, pages.queue or a Storage-mode crawler) by rid, or the most recent one stored for a URL. Free. Pass exactly one of rid and url. A rid that is not in storage answers 404 Not Found.',
	},
	'storage.getMany': {
		riskLevel: 'read',
		description:
			'Read up to 100 stored pages by rid, decoded. A rid that is not in storage is left out of the answer. Free. The auto_delete flag is left out: use storage.deleteMany.',
	},
	'storage.list': {
		riskLevel: 'read',
		description:
			'Page through the rids in storage. Start with scroll=true and replay the returned scroll_id (without scroll) for the next page; a scroll_id expires after about 15 seconds of inactivity.',
	},
	'userAgents.getRandom': {
		riskLevel: 'read',
		description:
			'Random User-Agent strings weighted to match real traffic. Free; limited to 1 request per second.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof crawlbaseEndpointsNested
>;
