// Generated with endpoints/operation-types.ts from Zyte's API reference:
// one entry per operation in zyte-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zyteSchemaEntry } from './openapi-schema';
import { createZyteOperation as op } from './operations';

export const zyteEndpointsNested = {
	articleLists: {
		extract: op('articleLists.extract'),
	},
	articleNavigation: {
		extract: op('articleNavigation.extract'),
	},
	articles: {
		extract: op('articles.extract'),
	},
	extract: {
		run: op('extract.run'),
	},
	forumThreads: {
		extract: op('forumThreads.extract'),
	},
	jobPostingNavigation: {
		extract: op('jobPostingNavigation.extract'),
	},
	jobPostings: {
		extract: op('jobPostings.extract'),
	},
	pageContent: {
		extract: op('pageContent.extract'),
	},
	pages: {
		getBrowserHtml: op('pages.getBrowserHtml'),
		getHttpResponse: op('pages.getHttpResponse'),
		getMarkdown: op('pages.getMarkdown'),
		takeScreenshot: op('pages.takeScreenshot'),
	},
	productLists: {
		extract: op('productLists.extract'),
	},
	productNavigation: {
		extract: op('productNavigation.extract'),
	},
	products: {
		extract: op('products.extract'),
	},
	serp: {
		extract: op('serp.extract'),
	},
} as const;

export const zyteEndpointSchemas = {
	'articleLists.extract': zyteSchemaEntry('articleLists.extract'),
	'articleNavigation.extract': zyteSchemaEntry('articleNavigation.extract'),
	'articles.extract': zyteSchemaEntry('articles.extract'),
	'extract.run': zyteSchemaEntry('extract.run'),
	'forumThreads.extract': zyteSchemaEntry('forumThreads.extract'),
	'jobPostingNavigation.extract': zyteSchemaEntry(
		'jobPostingNavigation.extract',
	),
	'jobPostings.extract': zyteSchemaEntry('jobPostings.extract'),
	'pageContent.extract': zyteSchemaEntry('pageContent.extract'),
	'pages.getBrowserHtml': zyteSchemaEntry('pages.getBrowserHtml'),
	'pages.getHttpResponse': zyteSchemaEntry('pages.getHttpResponse'),
	'pages.getMarkdown': zyteSchemaEntry('pages.getMarkdown'),
	'pages.takeScreenshot': zyteSchemaEntry('pages.takeScreenshot'),
	'productLists.extract': zyteSchemaEntry('productLists.extract'),
	'productNavigation.extract': zyteSchemaEntry('productNavigation.extract'),
	'products.extract': zyteSchemaEntry('products.extract'),
	'serp.extract': zyteSchemaEntry('serp.extract'),
} satisfies RequiredPluginEndpointSchemas<typeof zyteEndpointsNested>;

export const zyteEndpointMeta = {
	'articleLists.extract': {
		riskLevel: 'read',
		description: 'Extract the list of articles from an article listing page.',
	},
	'articleNavigation.extract': {
		riskLevel: 'read',
		description:
			'Extract navigation data (subcategories, next page, article links) from an article listing page.',
	},
	'articles.extract': {
		riskLevel: 'read',
		description:
			'Extract article data (headline, body, authors, dates, ...) from an article page.',
	},
	'extract.run': {
		riskLevel: 'destructive',
		description:
			'Send any Zyte API request: HTTP or browser fetch, actions, screenshots, automatic extraction and custom attributes in one call.',
	},
	'forumThreads.extract': {
		riskLevel: 'read',
		description: 'Extract a forum thread with its topic and posts.',
	},
	'jobPostingNavigation.extract': {
		riskLevel: 'read',
		description:
			'Extract navigation data (job posting links, next page) from a job listing page.',
	},
	'jobPostings.extract': {
		riskLevel: 'read',
		description:
			'Extract job posting data (title, hiring organization, location, salary, ...) from a job page.',
	},
	'pageContent.extract': {
		riskLevel: 'read',
		description:
			'Extract the main content (title and plain text) of any web page.',
	},
	'pages.getBrowserHtml': {
		riskLevel: 'read',
		description:
			'Render a URL in a Zyte API browser and return the rendered HTML.',
	},
	'pages.getHttpResponse': {
		riskLevel: 'read',
		description:
			'Fetch a URL with an HTTP GET through Zyte API and return the response body (base64) and headers.',
	},
	'pages.getMarkdown': {
		riskLevel: 'read',
		description:
			'Fetch a URL through Zyte API and return the page as Markdown.',
	},
	'pages.takeScreenshot': {
		riskLevel: 'read',
		description:
			'Render a URL in a Zyte API browser and return a screenshot (base64 JPEG or PNG).',
	},
	'productLists.extract': {
		riskLevel: 'read',
		description:
			'Extract the list of products from a product listing or search results page.',
	},
	'productNavigation.extract': {
		riskLevel: 'read',
		description:
			'Extract navigation data (subcategories, next page, product links) from a product listing page.',
	},
	'products.extract': {
		riskLevel: 'read',
		description:
			'Extract product data (name, price, availability, images, ...) from a product detail page.',
	},
	'serp.extract': {
		riskLevel: 'read',
		description:
			'Extract the organic results of a Google search results page URL.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zyteEndpointsNested>;
