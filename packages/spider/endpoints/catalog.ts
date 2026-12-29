// Generated with endpoints/operation-types.ts from Spider's API reference:
// one entry per operation in spider-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { spiderSchemaEntry } from './openapi-schema';
import { createSpiderOperation as op } from './operations';

export const spiderEndpointsNested = {
	ai: {
		browse: op('ai.browse'),
		collectLinks: op('ai.collectLinks'),
		crawl: op('ai.crawl'),
		scrape: op('ai.scrape'),
		search: op('ai.search'),
	},
	credits: {
		get: op('credits.get'),
	},
	html: {
		transform: op('html.transform'),
	},
	pages: {
		fetch: op('pages.fetch'),
	},
	screenshots: {
		capture: op('screenshots.capture'),
	},
	unlimited: {
		collectLinks: op('unlimited.collectLinks'),
		crawl: op('unlimited.crawl'),
		scrape: op('unlimited.scrape'),
	},
	web: {
		collectLinks: op('web.collectLinks'),
		crawl: op('web.crawl'),
		scrape: op('web.scrape'),
		search: op('web.search'),
	},
} as const;

export const spiderEndpointSchemas = {
	'ai.browse': spiderSchemaEntry('ai.browse'),
	'ai.collectLinks': spiderSchemaEntry('ai.collectLinks'),
	'ai.crawl': spiderSchemaEntry('ai.crawl'),
	'ai.scrape': spiderSchemaEntry('ai.scrape'),
	'ai.search': spiderSchemaEntry('ai.search'),
	'credits.get': spiderSchemaEntry('credits.get'),
	'html.transform': spiderSchemaEntry('html.transform'),
	'pages.fetch': spiderSchemaEntry('pages.fetch'),
	'screenshots.capture': spiderSchemaEntry('screenshots.capture'),
	'unlimited.collectLinks': spiderSchemaEntry('unlimited.collectLinks'),
	'unlimited.crawl': spiderSchemaEntry('unlimited.crawl'),
	'unlimited.scrape': spiderSchemaEntry('unlimited.scrape'),
	'web.collectLinks': spiderSchemaEntry('web.collectLinks'),
	'web.crawl': spiderSchemaEntry('web.crawl'),
	'web.scrape': spiderSchemaEntry('web.scrape'),
	'web.search': spiderSchemaEntry('web.search'),
} satisfies RequiredPluginEndpointSchemas<typeof spiderEndpointsNested>;

export const spiderEndpointMeta = {
	'ai.browse': {
		riskLevel: 'destructive',
		description:
			'Drives a browser to carry out the prompt, so clicks and form steps happen before extraction. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account. Because the model clicks and fills forms on the target site, this is not a read: cautious mode asks first. The call waits up to 5 minutes.',
	},
	'ai.collectLinks': {
		riskLevel: 'read',
		description:
			'Returns the links on a page that match the prompt. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account.',
	},
	'ai.crawl': {
		riskLevel: 'read',
		description:
			'Crawls a site and lets the prompt decide what to extract from each page. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. The call waits up to 5 minutes for the answer; set limit on a large site. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account.',
	},
	'ai.scrape': {
		riskLevel: 'read',
		description:
			'Fetches one page and extracts what the prompt asks for. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account.',
	},
	'ai.search': {
		riskLevel: 'read',
		description:
			'Searches the web with a query built from the prompt and returns the results. Needs a key on an account with an active AI plan, see https://spider.cloud/ai/pricing. Extracted fields arrive under metadata.extracted_data. Without fetch_page_content the results come under `content` (title, description, url), as web.search answers (live 2026-12-08); with it, one object per page. Spends credits for the page and the model (`costs.ai_cost`). The docs say AI routes need an AI plan; on 2026-12-08 /ai/scrape, /ai/crawl, /ai/links and /ai/search answered 200 on a free account.',
	},
	'credits.get': {
		riskLevel: 'read',
		description:
			'Returns the credits left on the account. There is no GET /credits. Free.',
	},
	'html.transform': {
		riskLevel: 'read',
		description:
			'Converts HTML to markdown or text. It fetches nothing. Up to 10 MB per request. Spends credits for the conversion (10,000 credits are $1). The answer is { content: [...] } with no per-page `costs` (live 2026-12-08).',
	},
	'pages.fetch': {
		riskLevel: 'read',
		description:
			'Reads one page. The target is the path instead of a url field, so POST /fetch/news.ycombinator.com/newest reads https://news.ycombinator.com/newest. The settings saved for that domain and exact path apply before the fetch, and a body overrides them. The input has no url or text field and refuses one: give domain and, below the site root, path. The first call for a path with no stored settings runs discovery, which is slow and can return a retryable 503. A GET returns 400. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`.',
	},
	'screenshots.capture': {
		riskLevel: 'read',
		description:
			'Renders the page in a browser and returns the image, which the plugin hands back as a file output (`file`) instead of base64 text. One viewport of a small page was about 60 KB (live 2026-12-08); full_page is the default and can be far larger. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`.',
	},
	'unlimited.collectLinks': {
		riskLevel: 'read',
		description:
			'Needs a key on an account with an active Unlimited plan. Billing is by purchased concurrency, not credits. AI parameters are refused with a 400. With every seat busy the route answers 429 at once and queues nothing. With no key it answers 401. Without a plan Spider answers 403 unlimited_plan_required (live 2026-12-08). "The plan starts at $40 a month for 2 requests at once in http mode" (spider.cloud/pricing).',
	},
	'unlimited.crawl': {
		riskLevel: 'read',
		description:
			'Needs a key on an account with an active Unlimited plan. Billing is by purchased concurrency, not credits. AI parameters are refused with a 400. With every seat busy the route answers 429 at once and queues nothing. With no key it answers 401. Without a plan Spider answers 403 unlimited_plan_required (live 2026-12-08). "The plan starts at $40 a month for 2 requests at once in http mode" (spider.cloud/pricing). The call waits up to 5 minutes for the answer; set limit on a large site.',
	},
	'unlimited.scrape': {
		riskLevel: 'read',
		description:
			'Needs a key on an account with an active Unlimited plan. Billing is by purchased concurrency, not credits. AI parameters are refused with a 400. With every seat busy the route answers 429 at once and queues nothing. With no key it answers 401. Without a plan Spider answers 403 unlimited_plan_required (live 2026-12-08). "The plan starts at $40 a month for 2 requests at once in http mode" (spider.cloud/pricing).',
	},
	'web.collectLinks': {
		riskLevel: 'read',
		description:
			'Crawls like /crawl and returns the URLs found on each page instead of the content. Content is null on each page. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`.',
	},
	'web.crawl': {
		riskLevel: 'read',
		description:
			'Follows links from the starting URL and returns one object per page. Set limit to bound the crawl. Returns the pages in return_format. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`. The call waits up to 5 minutes for the answer; set limit on a large site.',
	},
	'web.scrape': {
		riskLevel: 'read',
		description:
			"Fetches one page with no traversal and returns it in return_format, inside a one-item array. Spider's keyless free tier (the key `free`, rate limited per IP) covers this route only. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`.",
	},
	'web.search': {
		riskLevel: 'read',
		description:
			'Returns ranked results for a query. With fetch_page_content: true it also fetches each result and returns page objects instead. Spends credits for the bandwidth and compute it uses (10,000 credits are $1), whatever status the page returns; each page reports its `costs`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof spiderEndpointsNested>;
