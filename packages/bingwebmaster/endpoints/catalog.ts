// Generated with endpoints/operation-types.ts from Bingwebmaster's OpenAPI spec:
// one entry per operation in bingwebmaster-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bingwebmasterSchemaEntry } from './openapi-schema';
import { createBingwebmasterOperation as op } from './operations';

export const bingwebmasterEndpointsNested = {
	analytics: {
		listPageQueries: op('analytics.listPageQueries'),
		listPages: op('analytics.listPages'),
		listQueries: op('analytics.listQueries'),
		listQueryPageDetails: op('analytics.listQueryPageDetails'),
		listQueryPages: op('analytics.listQueryPages'),
		listQueryTraffic: op('analytics.listQueryTraffic'),
		listRankAndTraffic: op('analytics.listRankAndTraffic'),
	},
	blockedUrls: {
		create: op('blockedUrls.create'),
		delete: op('blockedUrls.delete'),
	},
	content: {
		getSubmissionQuota: op('content.getSubmissionQuota'),
		submit: op('content.submit'),
	},
	crawlIssues: {
		list: op('crawlIssues.list'),
	},
	crawlSettings: {
		update: op('crawlSettings.update'),
	},
	crawlStats: {
		list: op('crawlStats.list'),
	},
	deepLinks: {
		get: op('deepLinks.get'),
		list: op('deepLinks.list'),
	},
	feeds: {
		delete: op('feeds.delete'),
		get: op('feeds.get'),
		list: op('feeds.list'),
		submit: op('feeds.submit'),
	},
	links: {
		listCounts: op('links.listCounts'),
		listForUrl: op('links.listForUrl'),
	},
	queryParameters: {
		create: op('queryParameters.create'),
		delete: op('queryParameters.delete'),
		list: op('queryParameters.list'),
		update: op('queryParameters.update'),
	},
	siteRoles: {
		grant: op('siteRoles.grant'),
		list: op('siteRoles.list'),
		revoke: op('siteRoles.revoke'),
	},
	sites: {
		create: op('sites.create'),
		delete: op('sites.delete'),
		list: op('sites.list'),
	},
	urls: {
		get: op('urls.get'),
		getSubmissionQuota: op('urls.getSubmissionQuota'),
		getTraffic: op('urls.getTraffic'),
		listChildTraffic: op('urls.listChildTraffic'),
		listChildren: op('urls.listChildren'),
		submit: op('urls.submit'),
		submitMany: op('urls.submitMany'),
	},
} as const;

export const bingwebmasterEndpointSchemas = {
	'analytics.listPageQueries': bingwebmasterSchemaEntry(
		'analytics.listPageQueries',
	),
	'analytics.listPages': bingwebmasterSchemaEntry('analytics.listPages'),
	'analytics.listQueries': bingwebmasterSchemaEntry('analytics.listQueries'),
	'analytics.listQueryPageDetails': bingwebmasterSchemaEntry(
		'analytics.listQueryPageDetails',
	),
	'analytics.listQueryPages': bingwebmasterSchemaEntry(
		'analytics.listQueryPages',
	),
	'analytics.listQueryTraffic': bingwebmasterSchemaEntry(
		'analytics.listQueryTraffic',
	),
	'analytics.listRankAndTraffic': bingwebmasterSchemaEntry(
		'analytics.listRankAndTraffic',
	),
	'blockedUrls.create': bingwebmasterSchemaEntry('blockedUrls.create'),
	'blockedUrls.delete': bingwebmasterSchemaEntry('blockedUrls.delete'),
	'content.getSubmissionQuota': bingwebmasterSchemaEntry(
		'content.getSubmissionQuota',
	),
	'content.submit': bingwebmasterSchemaEntry('content.submit'),
	'crawlIssues.list': bingwebmasterSchemaEntry('crawlIssues.list'),
	'crawlSettings.update': bingwebmasterSchemaEntry('crawlSettings.update'),
	'crawlStats.list': bingwebmasterSchemaEntry('crawlStats.list'),
	'deepLinks.get': bingwebmasterSchemaEntry('deepLinks.get'),
	'deepLinks.list': bingwebmasterSchemaEntry('deepLinks.list'),
	'feeds.delete': bingwebmasterSchemaEntry('feeds.delete'),
	'feeds.get': bingwebmasterSchemaEntry('feeds.get'),
	'feeds.list': bingwebmasterSchemaEntry('feeds.list'),
	'feeds.submit': bingwebmasterSchemaEntry('feeds.submit'),
	'links.listCounts': bingwebmasterSchemaEntry('links.listCounts'),
	'links.listForUrl': bingwebmasterSchemaEntry('links.listForUrl'),
	'queryParameters.create': bingwebmasterSchemaEntry('queryParameters.create'),
	'queryParameters.delete': bingwebmasterSchemaEntry('queryParameters.delete'),
	'queryParameters.list': bingwebmasterSchemaEntry('queryParameters.list'),
	'queryParameters.update': bingwebmasterSchemaEntry('queryParameters.update'),
	'siteRoles.grant': bingwebmasterSchemaEntry('siteRoles.grant'),
	'siteRoles.list': bingwebmasterSchemaEntry('siteRoles.list'),
	'siteRoles.revoke': bingwebmasterSchemaEntry('siteRoles.revoke'),
	'sites.create': bingwebmasterSchemaEntry('sites.create'),
	'sites.delete': bingwebmasterSchemaEntry('sites.delete'),
	'sites.list': bingwebmasterSchemaEntry('sites.list'),
	'urls.get': bingwebmasterSchemaEntry('urls.get'),
	'urls.getSubmissionQuota': bingwebmasterSchemaEntry(
		'urls.getSubmissionQuota',
	),
	'urls.getTraffic': bingwebmasterSchemaEntry('urls.getTraffic'),
	'urls.listChildTraffic': bingwebmasterSchemaEntry('urls.listChildTraffic'),
	'urls.listChildren': bingwebmasterSchemaEntry('urls.listChildren'),
	'urls.submit': bingwebmasterSchemaEntry('urls.submit'),
	'urls.submitMany': bingwebmasterSchemaEntry('urls.submitMany'),
} satisfies RequiredPluginEndpointSchemas<typeof bingwebmasterEndpointsNested>;

export const bingwebmasterEndpointMeta = {
	'analytics.listPageQueries': {
		riskLevel: 'read',
		description: 'Get Page Query Stats through the Bing Webmaster JSON API.',
	},
	'analytics.listPages': {
		riskLevel: 'read',
		description: 'Get Page Stats through the Bing Webmaster JSON API.',
	},
	'analytics.listQueries': {
		riskLevel: 'read',
		description: 'Get Query Stats through the Bing Webmaster JSON API.',
	},
	'analytics.listQueryPageDetails': {
		riskLevel: 'read',
		description:
			'Get Query Page Detail Stats through the Bing Webmaster JSON API.',
	},
	'analytics.listQueryPages': {
		riskLevel: 'read',
		description: 'Get Query Page Stats through the Bing Webmaster JSON API.',
	},
	'analytics.listQueryTraffic': {
		riskLevel: 'read',
		description: 'Get Query Traffic Stats through the Bing Webmaster JSON API.',
	},
	'analytics.listRankAndTraffic': {
		riskLevel: 'read',
		description:
			'Get Rank And Traffic Stats through the Bing Webmaster JSON API.',
	},
	'blockedUrls.create': {
		riskLevel: 'destructive',
		description: 'Add Blocked Url through the Bing Webmaster JSON API.',
	},
	'blockedUrls.delete': {
		riskLevel: 'destructive',
		description: 'Remove Blocked Url through the Bing Webmaster JSON API.',
	},
	'content.getSubmissionQuota': {
		riskLevel: 'read',
		description:
			'Get Content Submission Quota through the Bing Webmaster JSON API.',
	},
	'content.submit': {
		riskLevel: 'destructive',
		description: 'Submit Content through the Bing Webmaster JSON API.',
	},
	'crawlIssues.list': {
		riskLevel: 'read',
		description: 'Get Crawl Issues through the Bing Webmaster JSON API.',
	},
	'crawlSettings.update': {
		riskLevel: 'write',
		description: 'Save Crawl Settings through the Bing Webmaster JSON API.',
	},
	'crawlStats.list': {
		riskLevel: 'read',
		description: 'Get Crawl Stats through the Bing Webmaster JSON API.',
	},
	'deepLinks.get': {
		riskLevel: 'read',
		description: 'Get Deep Link through the Bing Webmaster JSON API.',
	},
	'deepLinks.list': {
		riskLevel: 'read',
		description: 'Get Deep Link Algo Urls through the Bing Webmaster JSON API.',
	},
	'feeds.delete': {
		riskLevel: 'destructive',
		description: 'Remove Feed through the Bing Webmaster JSON API.',
	},
	'feeds.get': {
		riskLevel: 'read',
		description: 'Get Feed Details through the Bing Webmaster JSON API.',
	},
	'feeds.list': {
		riskLevel: 'read',
		description: 'Get Feeds through the Bing Webmaster JSON API.',
	},
	'feeds.submit': {
		riskLevel: 'destructive',
		description: 'Submit Feed through the Bing Webmaster JSON API.',
	},
	'links.listCounts': {
		riskLevel: 'read',
		description: 'Get Link Counts through the Bing Webmaster JSON API.',
	},
	'links.listForUrl': {
		riskLevel: 'read',
		description: 'Get Url Links through the Bing Webmaster JSON API.',
	},
	'queryParameters.create': {
		riskLevel: 'write',
		description: 'Add Query Parameter through the Bing Webmaster JSON API.',
	},
	'queryParameters.delete': {
		riskLevel: 'destructive',
		description: 'Remove Query Parameter through the Bing Webmaster JSON API.',
	},
	'queryParameters.list': {
		riskLevel: 'read',
		description: 'Get Query Parameters through the Bing Webmaster JSON API.',
	},
	'queryParameters.update': {
		riskLevel: 'write',
		description:
			'Enable Disable Query Parameter through the Bing Webmaster JSON API.',
	},
	'siteRoles.grant': {
		riskLevel: 'destructive',
		description: 'Add Site Roles through the Bing Webmaster JSON API.',
	},
	'siteRoles.list': {
		riskLevel: 'read',
		description: 'Get Site Roles through the Bing Webmaster JSON API.',
	},
	'siteRoles.revoke': {
		riskLevel: 'destructive',
		description: 'Remove Site Role through the Bing Webmaster JSON API.',
	},
	'sites.create': {
		riskLevel: 'write',
		description: 'Add Site through the Bing Webmaster JSON API.',
	},
	'sites.delete': {
		riskLevel: 'destructive',
		description: 'Remove Site through the Bing Webmaster JSON API.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'Get User Sites through the Bing Webmaster JSON API.',
	},
	'urls.get': {
		riskLevel: 'read',
		description: 'Get Url Info through the Bing Webmaster JSON API.',
	},
	'urls.getSubmissionQuota': {
		riskLevel: 'read',
		description:
			'Get Url Submission Quota through the Bing Webmaster JSON API.',
	},
	'urls.getTraffic': {
		riskLevel: 'read',
		description: 'Get Url Traffic Info through the Bing Webmaster JSON API.',
	},
	'urls.listChildTraffic': {
		riskLevel: 'read',
		description:
			'Get Children Url Traffic Info through the Bing Webmaster JSON API.',
	},
	'urls.listChildren': {
		riskLevel: 'read',
		description: 'Get Children Url Info through the Bing Webmaster JSON API.',
	},
	'urls.submit': {
		riskLevel: 'destructive',
		description: 'Submit Url through the Bing Webmaster JSON API.',
	},
	'urls.submitMany': {
		riskLevel: 'destructive',
		description: 'Submit Url Batch through the Bing Webmaster JSON API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof bingwebmasterEndpointsNested
>;
