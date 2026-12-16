// Generated with endpoints/operation-types.ts from ScrapingBee's API reference:
// one entry per operation in scrapingbee-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { scrapingbeeSchemaEntry } from './openapi-schema';
import { createScrapingbeeOperation as op } from './operations';

export const scrapingbeeEndpointsNested = {
	amazon: {
		getPricing: op('amazon.getPricing'),
		getProduct: op('amazon.getProduct'),
		search: op('amazon.search'),
	},
	chatgpt: {
		ask: op('chatgpt.ask'),
	},
	gemini: {
		ask: op('gemini.ask'),
	},
	google: {
		fastSearch: op('google.fastSearch'),
		search: op('google.search'),
	},
	usage: {
		get: op('usage.get'),
	},
	walmart: {
		getProduct: op('walmart.getProduct'),
		search: op('walmart.search'),
	},
	web: {
		post: op('web.post'),
		put: op('web.put'),
		scrape: op('web.scrape'),
	},
	youtube: {
		getMetadata: op('youtube.getMetadata'),
		getSubtitles: op('youtube.getSubtitles'),
		search: op('youtube.search'),
	},
} as const;

export const scrapingbeeEndpointSchemas = {
	'amazon.getPricing': scrapingbeeSchemaEntry('amazon.getPricing'),
	'amazon.getProduct': scrapingbeeSchemaEntry('amazon.getProduct'),
	'amazon.search': scrapingbeeSchemaEntry('amazon.search'),
	'chatgpt.ask': scrapingbeeSchemaEntry('chatgpt.ask'),
	'gemini.ask': scrapingbeeSchemaEntry('gemini.ask'),
	'google.fastSearch': scrapingbeeSchemaEntry('google.fastSearch'),
	'google.search': scrapingbeeSchemaEntry('google.search'),
	'usage.get': scrapingbeeSchemaEntry('usage.get'),
	'walmart.getProduct': scrapingbeeSchemaEntry('walmart.getProduct'),
	'walmart.search': scrapingbeeSchemaEntry('walmart.search'),
	'web.post': scrapingbeeSchemaEntry('web.post'),
	'web.put': scrapingbeeSchemaEntry('web.put'),
	'web.scrape': scrapingbeeSchemaEntry('web.scrape'),
	'youtube.getMetadata': scrapingbeeSchemaEntry('youtube.getMetadata'),
	'youtube.getSubtitles': scrapingbeeSchemaEntry('youtube.getSubtitles'),
	'youtube.search': scrapingbeeSchemaEntry('youtube.search'),
} satisfies RequiredPluginEndpointSchemas<typeof scrapingbeeEndpointsNested>;

export const scrapingbeeEndpointMeta = {
	'amazon.getPricing': {
		riskLevel: 'read',
		description:
			'Get current offers and prices for one Amazon product by ASIN.',
	},
	'amazon.getProduct': {
		riskLevel: 'read',
		description: 'Get structured details for one Amazon product by ASIN.',
	},
	'amazon.search': {
		riskLevel: 'read',
		description: 'Search Amazon products and return structured results.',
	},
	'chatgpt.ask': {
		riskLevel: 'read',
		description:
			'Ask ChatGPT a prompt through ScrapingBee, optionally with web search.',
	},
	'gemini.ask': {
		riskLevel: 'read',
		description:
			'Ask Gemini a prompt through ScrapingBee and return the answer with citations.',
	},
	'google.fastSearch': {
		riskLevel: 'read',
		description:
			'Run a fast, lightweight Google search that returns organic results and top stories.',
	},
	'google.search': {
		riskLevel: 'read',
		description:
			'Search Google and return structured results (organic, ads, maps, news, shopping, images, AI mode).',
	},
	'usage.get': {
		riskLevel: 'read',
		description: 'Get the account credit and concurrency usage.',
	},
	'walmart.getProduct': {
		riskLevel: 'read',
		description:
			'Get structured details for one Walmart product by product ID.',
	},
	'walmart.search': {
		riskLevel: 'read',
		description:
			'Search Walmart products and return structured results with facets.',
	},
	'web.post': {
		riskLevel: 'destructive',
		description:
			'Send a POST request to a web page through ScrapingBee, forwarding the body to the target.',
	},
	'web.put': {
		riskLevel: 'destructive',
		description:
			'Send a PUT request to a web page through ScrapingBee, forwarding the body to the target.',
	},
	'web.scrape': {
		riskLevel: 'read',
		description:
			'Fetch a web page through ScrapingBee with optional JavaScript rendering, proxies, screenshots and data extraction.',
	},
	'youtube.getMetadata': {
		riskLevel: 'read',
		description: 'Get metadata for one YouTube video.',
	},
	'youtube.getSubtitles': {
		riskLevel: 'read',
		description: 'Get the subtitles of one YouTube video.',
	},
	'youtube.search': {
		riskLevel: 'read',
		description: 'Search YouTube videos, channels, playlists and movies.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof scrapingbeeEndpointsNested
>;
