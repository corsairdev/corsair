// Generated with endpoints/operation-types.ts from Beehiiv's OpenAPI spec:
// one entry per operation in beehiiv-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { beehiivSchemaEntry } from './openapi-schema';
import { createBeehiivOperation as op } from './operations';

export const beehiivEndpointsNested = {
	adNetworkOffers: {
		accept: op('adNetworkOffers.accept'),
		list: op('adNetworkOffers.list'),
		listAdvertisements: op('adNetworkOffers.listAdvertisements'),
	},
	adNetworkReports: {
		getAccountSummary: op('adNetworkReports.getAccountSummary'),
		getSummary: op('adNetworkReports.getSummary'),
		list: op('adNetworkReports.list'),
	},
	advertisementOpportunities: {
		list: op('advertisementOpportunities.list'),
	},
	authors: {
		get: op('authors.get'),
		list: op('authors.list'),
	},
	automationJourneys: {
		enroll: op('automationJourneys.enroll'),
		get: op('automationJourneys.get'),
		list: op('automationJourneys.list'),
	},
	automations: {
		get: op('automations.get'),
		list: op('automations.list'),
		listEmails: op('automations.listEmails'),
	},
	bulkSubscriptionUpdates: {
		get: op('bulkSubscriptionUpdates.get'),
		list: op('bulkSubscriptionUpdates.list'),
		updateMany: op('bulkSubscriptionUpdates.updateMany'),
		updateStatus: op('bulkSubscriptionUpdates.updateStatus'),
	},
	bulkSubscriptions: {
		create: op('bulkSubscriptions.create'),
	},
	complimentaryAccess: {
		get: op('complimentaryAccess.get'),
		list: op('complimentaryAccess.list'),
	},
	conditionSets: {
		get: op('conditionSets.get'),
		list: op('conditionSets.list'),
	},
	contentTags: {
		create: op('contentTags.create'),
		delete: op('contentTags.delete'),
		list: op('contentTags.list'),
		update: op('contentTags.update'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	dataDeletion: {
		create: op('dataDeletion.create'),
		get: op('dataDeletion.get'),
		list: op('dataDeletion.list'),
	},
	engagements: {
		list: op('engagements.list'),
	},
	exports: {
		createSubscriptionExport: op('exports.createSubscriptionExport'),
		getSubscriptionExport: op('exports.getSubscriptionExport'),
		listSubscriptionExports: op('exports.listSubscriptionExports'),
	},
	newsletterListSubscriptions: {
		create: op('newsletterListSubscriptions.create'),
		get: op('newsletterListSubscriptions.get'),
		getImport: op('newsletterListSubscriptions.getImport'),
		importMany: op('newsletterListSubscriptions.importMany'),
		list: op('newsletterListSubscriptions.list'),
		update: op('newsletterListSubscriptions.update'),
		updateBySubscriptionId: op(
			'newsletterListSubscriptions.updateBySubscriptionId',
		),
	},
	newsletterLists: {
		create: op('newsletterLists.create'),
		delete: op('newsletterLists.delete'),
		get: op('newsletterLists.get'),
		list: op('newsletterLists.list'),
		update: op('newsletterLists.update'),
	},
	oauthUsers: {
		identify: op('oauthUsers.identify'),
	},
	paidRecommendationsApplications: {
		accept: op('paidRecommendationsApplications.accept'),
		get: op('paidRecommendationsApplications.get'),
		list: op('paidRecommendationsApplications.list'),
		reject: op('paidRecommendationsApplications.reject'),
	},
	paidRecommendationsAutoAcceptSettings: {
		get: op('paidRecommendationsAutoAcceptSettings.get'),
		update: op('paidRecommendationsAutoAcceptSettings.update'),
	},
	paidRecommendationsInvites: {
		create: op('paidRecommendationsInvites.create'),
		delete: op('paidRecommendationsInvites.delete'),
		list: op('paidRecommendationsInvites.list'),
	},
	paidRecommendationsOffers: {
		archive: op('paidRecommendationsOffers.archive'),
		create: op('paidRecommendationsOffers.create'),
		get: op('paidRecommendationsOffers.get'),
		list: op('paidRecommendationsOffers.list'),
		pause: op('paidRecommendationsOffers.pause'),
		resume: op('paidRecommendationsOffers.resume'),
		update: op('paidRecommendationsOffers.update'),
	},
	paidRecommendationsPartnerships: {
		end: op('paidRecommendationsPartnerships.end'),
		get: op('paidRecommendationsPartnerships.get'),
		list: op('paidRecommendationsPartnerships.list'),
		pause: op('paidRecommendationsPartnerships.pause'),
		resume: op('paidRecommendationsPartnerships.resume'),
	},
	paidRecommendationsReports: {
		get: op('paidRecommendationsReports.get'),
		list: op('paidRecommendationsReports.list'),
	},
	paidRecommendationsWallet: {
		get: op('paidRecommendationsWallet.get'),
	},
	podcasts: {
		get: op('podcasts.get'),
		getEpisode: op('podcasts.getEpisode'),
		getPrivateFeed: op('podcasts.getPrivateFeed'),
		getPrivateFeedByEmail: op('podcasts.getPrivateFeedByEmail'),
		list: op('podcasts.list'),
		listEpisodes: op('podcasts.listEpisodes'),
		sendPrivateFeedEmail: op('podcasts.sendPrivateFeedEmail'),
		sendPrivateFeedEmailByEmail: op('podcasts.sendPrivateFeedEmailByEmail'),
	},
	polls: {
		get: op('polls.get'),
		list: op('polls.list'),
		listResponses: op('polls.listResponses'),
	},
	postContentTags: {
		add: op('postContentTags.add'),
		remove: op('postContentTags.remove'),
	},
	postTemplates: {
		create: op('postTemplates.create'),
		createWorkspace: op('postTemplates.createWorkspace'),
		get: op('postTemplates.get'),
		getWorkspace: op('postTemplates.getWorkspace'),
		list: op('postTemplates.list'),
		listWorkspace: op('postTemplates.listWorkspace'),
		update: op('postTemplates.update'),
	},
	posts: {
		create: op('posts.create'),
		delete: op('posts.delete'),
		get: op('posts.get'),
		getAggregateStats: op('posts.getAggregateStats'),
		list: op('posts.list'),
		preview: op('posts.preview'),
		sendTest: op('posts.sendTest'),
		update: op('posts.update'),
	},
	publicationDuplicates: {
		create: op('publicationDuplicates.create'),
		get: op('publicationDuplicates.get'),
	},
	publicationFields: {
		create: op('publicationFields.create'),
		get: op('publicationFields.get'),
		list: op('publicationFields.list'),
		listValues: op('publicationFields.listValues'),
		update: op('publicationFields.update'),
		updateValues: op('publicationFields.updateValues'),
	},
	publications: {
		delete: op('publications.delete'),
		get: op('publications.get'),
		list: op('publications.list'),
		listTags: op('publications.listTags'),
		update: op('publications.update'),
	},
	referralProgram: {
		get: op('referralProgram.get'),
	},
	reusableBlocks: {
		create: op('reusableBlocks.create'),
		delete: op('reusableBlocks.delete'),
		get: op('reusableBlocks.get'),
		list: op('reusableBlocks.list'),
		publish: op('reusableBlocks.publish'),
		update: op('reusableBlocks.update'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		getExpandedResults: op('segments.getExpandedResults'),
		list: op('segments.list'),
		listMembers: op('segments.listMembers'),
		recalculate: op('segments.recalculate'),
	},
	subscriptionTags: {
		add: op('subscriptionTags.add'),
		remove: op('subscriptionTags.remove'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		getByEmail: op('subscriptions.getByEmail'),
		getById: op('subscriptions.getById'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
		updateByEmail: op('subscriptions.updateByEmail'),
	},
	tiers: {
		create: op('tiers.create'),
		get: op('tiers.get'),
		list: op('tiers.list'),
		update: op('tiers.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workspaces: {
		getPermissions: op('workspaces.getPermissions'),
		identify: op('workspaces.identify'),
		listPublicationsBySubscriptionEmail: op(
			'workspaces.listPublicationsBySubscriptionEmail',
		),
	},
} as const;

export const beehiivEndpointSchemas = {
	'adNetworkOffers.accept': beehiivSchemaEntry('adNetworkOffers.accept'),
	'adNetworkOffers.list': beehiivSchemaEntry('adNetworkOffers.list'),
	'adNetworkOffers.listAdvertisements': beehiivSchemaEntry(
		'adNetworkOffers.listAdvertisements',
	),
	'adNetworkReports.getAccountSummary': beehiivSchemaEntry(
		'adNetworkReports.getAccountSummary',
	),
	'adNetworkReports.getSummary': beehiivSchemaEntry(
		'adNetworkReports.getSummary',
	),
	'adNetworkReports.list': beehiivSchemaEntry('adNetworkReports.list'),
	'advertisementOpportunities.list': beehiivSchemaEntry(
		'advertisementOpportunities.list',
	),
	'authors.get': beehiivSchemaEntry('authors.get'),
	'authors.list': beehiivSchemaEntry('authors.list'),
	'automationJourneys.enroll': beehiivSchemaEntry('automationJourneys.enroll'),
	'automationJourneys.get': beehiivSchemaEntry('automationJourneys.get'),
	'automationJourneys.list': beehiivSchemaEntry('automationJourneys.list'),
	'automations.get': beehiivSchemaEntry('automations.get'),
	'automations.list': beehiivSchemaEntry('automations.list'),
	'automations.listEmails': beehiivSchemaEntry('automations.listEmails'),
	'bulkSubscriptionUpdates.get': beehiivSchemaEntry(
		'bulkSubscriptionUpdates.get',
	),
	'bulkSubscriptionUpdates.list': beehiivSchemaEntry(
		'bulkSubscriptionUpdates.list',
	),
	'bulkSubscriptionUpdates.updateMany': beehiivSchemaEntry(
		'bulkSubscriptionUpdates.updateMany',
	),
	'bulkSubscriptionUpdates.updateStatus': beehiivSchemaEntry(
		'bulkSubscriptionUpdates.updateStatus',
	),
	'bulkSubscriptions.create': beehiivSchemaEntry('bulkSubscriptions.create'),
	'complimentaryAccess.get': beehiivSchemaEntry('complimentaryAccess.get'),
	'complimentaryAccess.list': beehiivSchemaEntry('complimentaryAccess.list'),
	'conditionSets.get': beehiivSchemaEntry('conditionSets.get'),
	'conditionSets.list': beehiivSchemaEntry('conditionSets.list'),
	'contentTags.create': beehiivSchemaEntry('contentTags.create'),
	'contentTags.delete': beehiivSchemaEntry('contentTags.delete'),
	'contentTags.list': beehiivSchemaEntry('contentTags.list'),
	'contentTags.update': beehiivSchemaEntry('contentTags.update'),
	'customFields.create': beehiivSchemaEntry('customFields.create'),
	'customFields.delete': beehiivSchemaEntry('customFields.delete'),
	'customFields.get': beehiivSchemaEntry('customFields.get'),
	'customFields.list': beehiivSchemaEntry('customFields.list'),
	'customFields.update': beehiivSchemaEntry('customFields.update'),
	'dataDeletion.create': beehiivSchemaEntry('dataDeletion.create'),
	'dataDeletion.get': beehiivSchemaEntry('dataDeletion.get'),
	'dataDeletion.list': beehiivSchemaEntry('dataDeletion.list'),
	'engagements.list': beehiivSchemaEntry('engagements.list'),
	'exports.createSubscriptionExport': beehiivSchemaEntry(
		'exports.createSubscriptionExport',
	),
	'exports.getSubscriptionExport': beehiivSchemaEntry(
		'exports.getSubscriptionExport',
	),
	'exports.listSubscriptionExports': beehiivSchemaEntry(
		'exports.listSubscriptionExports',
	),
	'newsletterListSubscriptions.create': beehiivSchemaEntry(
		'newsletterListSubscriptions.create',
	),
	'newsletterListSubscriptions.get': beehiivSchemaEntry(
		'newsletterListSubscriptions.get',
	),
	'newsletterListSubscriptions.getImport': beehiivSchemaEntry(
		'newsletterListSubscriptions.getImport',
	),
	'newsletterListSubscriptions.importMany': beehiivSchemaEntry(
		'newsletterListSubscriptions.importMany',
	),
	'newsletterListSubscriptions.list': beehiivSchemaEntry(
		'newsletterListSubscriptions.list',
	),
	'newsletterListSubscriptions.update': beehiivSchemaEntry(
		'newsletterListSubscriptions.update',
	),
	'newsletterListSubscriptions.updateBySubscriptionId': beehiivSchemaEntry(
		'newsletterListSubscriptions.updateBySubscriptionId',
	),
	'newsletterLists.create': beehiivSchemaEntry('newsletterLists.create'),
	'newsletterLists.delete': beehiivSchemaEntry('newsletterLists.delete'),
	'newsletterLists.get': beehiivSchemaEntry('newsletterLists.get'),
	'newsletterLists.list': beehiivSchemaEntry('newsletterLists.list'),
	'newsletterLists.update': beehiivSchemaEntry('newsletterLists.update'),
	'oauthUsers.identify': beehiivSchemaEntry('oauthUsers.identify'),
	'paidRecommendationsApplications.accept': beehiivSchemaEntry(
		'paidRecommendationsApplications.accept',
	),
	'paidRecommendationsApplications.get': beehiivSchemaEntry(
		'paidRecommendationsApplications.get',
	),
	'paidRecommendationsApplications.list': beehiivSchemaEntry(
		'paidRecommendationsApplications.list',
	),
	'paidRecommendationsApplications.reject': beehiivSchemaEntry(
		'paidRecommendationsApplications.reject',
	),
	'paidRecommendationsAutoAcceptSettings.get': beehiivSchemaEntry(
		'paidRecommendationsAutoAcceptSettings.get',
	),
	'paidRecommendationsAutoAcceptSettings.update': beehiivSchemaEntry(
		'paidRecommendationsAutoAcceptSettings.update',
	),
	'paidRecommendationsInvites.create': beehiivSchemaEntry(
		'paidRecommendationsInvites.create',
	),
	'paidRecommendationsInvites.delete': beehiivSchemaEntry(
		'paidRecommendationsInvites.delete',
	),
	'paidRecommendationsInvites.list': beehiivSchemaEntry(
		'paidRecommendationsInvites.list',
	),
	'paidRecommendationsOffers.archive': beehiivSchemaEntry(
		'paidRecommendationsOffers.archive',
	),
	'paidRecommendationsOffers.create': beehiivSchemaEntry(
		'paidRecommendationsOffers.create',
	),
	'paidRecommendationsOffers.get': beehiivSchemaEntry(
		'paidRecommendationsOffers.get',
	),
	'paidRecommendationsOffers.list': beehiivSchemaEntry(
		'paidRecommendationsOffers.list',
	),
	'paidRecommendationsOffers.pause': beehiivSchemaEntry(
		'paidRecommendationsOffers.pause',
	),
	'paidRecommendationsOffers.resume': beehiivSchemaEntry(
		'paidRecommendationsOffers.resume',
	),
	'paidRecommendationsOffers.update': beehiivSchemaEntry(
		'paidRecommendationsOffers.update',
	),
	'paidRecommendationsPartnerships.end': beehiivSchemaEntry(
		'paidRecommendationsPartnerships.end',
	),
	'paidRecommendationsPartnerships.get': beehiivSchemaEntry(
		'paidRecommendationsPartnerships.get',
	),
	'paidRecommendationsPartnerships.list': beehiivSchemaEntry(
		'paidRecommendationsPartnerships.list',
	),
	'paidRecommendationsPartnerships.pause': beehiivSchemaEntry(
		'paidRecommendationsPartnerships.pause',
	),
	'paidRecommendationsPartnerships.resume': beehiivSchemaEntry(
		'paidRecommendationsPartnerships.resume',
	),
	'paidRecommendationsReports.get': beehiivSchemaEntry(
		'paidRecommendationsReports.get',
	),
	'paidRecommendationsReports.list': beehiivSchemaEntry(
		'paidRecommendationsReports.list',
	),
	'paidRecommendationsWallet.get': beehiivSchemaEntry(
		'paidRecommendationsWallet.get',
	),
	'podcasts.get': beehiivSchemaEntry('podcasts.get'),
	'podcasts.getEpisode': beehiivSchemaEntry('podcasts.getEpisode'),
	'podcasts.getPrivateFeed': beehiivSchemaEntry('podcasts.getPrivateFeed'),
	'podcasts.getPrivateFeedByEmail': beehiivSchemaEntry(
		'podcasts.getPrivateFeedByEmail',
	),
	'podcasts.list': beehiivSchemaEntry('podcasts.list'),
	'podcasts.listEpisodes': beehiivSchemaEntry('podcasts.listEpisodes'),
	'podcasts.sendPrivateFeedEmail': beehiivSchemaEntry(
		'podcasts.sendPrivateFeedEmail',
	),
	'podcasts.sendPrivateFeedEmailByEmail': beehiivSchemaEntry(
		'podcasts.sendPrivateFeedEmailByEmail',
	),
	'polls.get': beehiivSchemaEntry('polls.get'),
	'polls.list': beehiivSchemaEntry('polls.list'),
	'polls.listResponses': beehiivSchemaEntry('polls.listResponses'),
	'postContentTags.add': beehiivSchemaEntry('postContentTags.add'),
	'postContentTags.remove': beehiivSchemaEntry('postContentTags.remove'),
	'postTemplates.create': beehiivSchemaEntry('postTemplates.create'),
	'postTemplates.createWorkspace': beehiivSchemaEntry(
		'postTemplates.createWorkspace',
	),
	'postTemplates.get': beehiivSchemaEntry('postTemplates.get'),
	'postTemplates.getWorkspace': beehiivSchemaEntry(
		'postTemplates.getWorkspace',
	),
	'postTemplates.list': beehiivSchemaEntry('postTemplates.list'),
	'postTemplates.listWorkspace': beehiivSchemaEntry(
		'postTemplates.listWorkspace',
	),
	'postTemplates.update': beehiivSchemaEntry('postTemplates.update'),
	'posts.create': beehiivSchemaEntry('posts.create'),
	'posts.delete': beehiivSchemaEntry('posts.delete'),
	'posts.get': beehiivSchemaEntry('posts.get'),
	'posts.getAggregateStats': beehiivSchemaEntry('posts.getAggregateStats'),
	'posts.list': beehiivSchemaEntry('posts.list'),
	'posts.preview': beehiivSchemaEntry('posts.preview'),
	'posts.sendTest': beehiivSchemaEntry('posts.sendTest'),
	'posts.update': beehiivSchemaEntry('posts.update'),
	'publicationDuplicates.create': beehiivSchemaEntry(
		'publicationDuplicates.create',
	),
	'publicationDuplicates.get': beehiivSchemaEntry('publicationDuplicates.get'),
	'publicationFields.create': beehiivSchemaEntry('publicationFields.create'),
	'publicationFields.get': beehiivSchemaEntry('publicationFields.get'),
	'publicationFields.list': beehiivSchemaEntry('publicationFields.list'),
	'publicationFields.listValues': beehiivSchemaEntry(
		'publicationFields.listValues',
	),
	'publicationFields.update': beehiivSchemaEntry('publicationFields.update'),
	'publicationFields.updateValues': beehiivSchemaEntry(
		'publicationFields.updateValues',
	),
	'publications.delete': beehiivSchemaEntry('publications.delete'),
	'publications.get': beehiivSchemaEntry('publications.get'),
	'publications.list': beehiivSchemaEntry('publications.list'),
	'publications.listTags': beehiivSchemaEntry('publications.listTags'),
	'publications.update': beehiivSchemaEntry('publications.update'),
	'referralProgram.get': beehiivSchemaEntry('referralProgram.get'),
	'reusableBlocks.create': beehiivSchemaEntry('reusableBlocks.create'),
	'reusableBlocks.delete': beehiivSchemaEntry('reusableBlocks.delete'),
	'reusableBlocks.get': beehiivSchemaEntry('reusableBlocks.get'),
	'reusableBlocks.list': beehiivSchemaEntry('reusableBlocks.list'),
	'reusableBlocks.publish': beehiivSchemaEntry('reusableBlocks.publish'),
	'reusableBlocks.update': beehiivSchemaEntry('reusableBlocks.update'),
	'segments.create': beehiivSchemaEntry('segments.create'),
	'segments.delete': beehiivSchemaEntry('segments.delete'),
	'segments.get': beehiivSchemaEntry('segments.get'),
	'segments.getExpandedResults': beehiivSchemaEntry(
		'segments.getExpandedResults',
	),
	'segments.list': beehiivSchemaEntry('segments.list'),
	'segments.listMembers': beehiivSchemaEntry('segments.listMembers'),
	'segments.recalculate': beehiivSchemaEntry('segments.recalculate'),
	'subscriptionTags.add': beehiivSchemaEntry('subscriptionTags.add'),
	'subscriptionTags.remove': beehiivSchemaEntry('subscriptionTags.remove'),
	'subscriptions.create': beehiivSchemaEntry('subscriptions.create'),
	'subscriptions.delete': beehiivSchemaEntry('subscriptions.delete'),
	'subscriptions.getByEmail': beehiivSchemaEntry('subscriptions.getByEmail'),
	'subscriptions.getById': beehiivSchemaEntry('subscriptions.getById'),
	'subscriptions.list': beehiivSchemaEntry('subscriptions.list'),
	'subscriptions.update': beehiivSchemaEntry('subscriptions.update'),
	'subscriptions.updateByEmail': beehiivSchemaEntry(
		'subscriptions.updateByEmail',
	),
	'tiers.create': beehiivSchemaEntry('tiers.create'),
	'tiers.get': beehiivSchemaEntry('tiers.get'),
	'tiers.list': beehiivSchemaEntry('tiers.list'),
	'tiers.update': beehiivSchemaEntry('tiers.update'),
	'webhooks.create': beehiivSchemaEntry('webhooks.create'),
	'webhooks.delete': beehiivSchemaEntry('webhooks.delete'),
	'webhooks.get': beehiivSchemaEntry('webhooks.get'),
	'webhooks.list': beehiivSchemaEntry('webhooks.list'),
	'webhooks.update': beehiivSchemaEntry('webhooks.update'),
	'workspaces.getPermissions': beehiivSchemaEntry('workspaces.getPermissions'),
	'workspaces.identify': beehiivSchemaEntry('workspaces.identify'),
	'workspaces.listPublicationsBySubscriptionEmail': beehiivSchemaEntry(
		'workspaces.listPublicationsBySubscriptionEmail',
	),
} satisfies RequiredPluginEndpointSchemas<typeof beehiivEndpointsNested>;

export const beehiivEndpointMeta = {
	'adNetworkOffers.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accept ad offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'adNetworkOffers.list': {
		riskLevel: 'read',
		description:
			'Get ad offers <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'adNetworkOffers.listAdvertisements': {
		riskLevel: 'read',
		description:
			'Get ad offer advertisements <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'adNetworkReports.getAccountSummary': {
		riskLevel: 'read',
		description:
			'Get account ad network report summary <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'adNetworkReports.getSummary': {
		riskLevel: 'read',
		description:
			'Get ad network report summary <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'adNetworkReports.list': {
		riskLevel: 'read',
		description:
			'Get ad network reports <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'advertisementOpportunities.list': {
		riskLevel: 'read',
		description:
			'Get advertisement opportunities <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'authors.get': {
		riskLevel: 'read',
		description: 'Retrieve a single author from a publication.',
	},
	'authors.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of authors available for the publication.',
	},
	'automationJourneys.enroll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Add subscription to an automation <Badge intent="info" minimal outlined>OAuth Scope: automations:write</Badge>.',
	},
	'automationJourneys.get': {
		riskLevel: 'read',
		description:
			'Get automation journey <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>.',
	},
	'automationJourneys.list': {
		riskLevel: 'read',
		description:
			'List automation journeys <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>.',
	},
	'automations.get': {
		riskLevel: 'read',
		description:
			'Get automation <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>.',
	},
	'automations.list': {
		riskLevel: 'read',
		description:
			'List automations <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>.',
	},
	'automations.listEmails': {
		riskLevel: 'read',
		description: 'List automation emails.',
	},
	'bulkSubscriptionUpdates.get': {
		riskLevel: 'read',
		description:
			'Get subscription update <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'bulkSubscriptionUpdates.list': {
		riskLevel: 'read',
		description:
			'List subscription updates <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'bulkSubscriptionUpdates.updateMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update subscriptions <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'bulkSubscriptionUpdates.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update subscriptions\' status <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'bulkSubscriptions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Bulk create subscription <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'complimentaryAccess.get': {
		riskLevel: 'read',
		description:
			'Get complimentary access <Badge intent="info" minimal outlined>OAuth Scope: complimentary_access:read</Badge>.',
	},
	'complimentaryAccess.list': {
		riskLevel: 'read',
		description:
			'List complimentary access <Badge intent="info" minimal outlined>OAuth Scope: complimentary_access:read</Badge>.',
	},
	'conditionSets.get': {
		riskLevel: 'read',
		description:
			'Get condition set <Badge intent="info" minimal outlined>OAuth Scope: condition_sets:read</Badge>.',
	},
	'conditionSets.list': {
		riskLevel: 'read',
		description:
			'List condition sets <Badge intent="info" minimal outlined>OAuth Scope: condition_sets:read</Badge>.',
	},
	'contentTags.create': {
		riskLevel: 'write',
		description:
			'Create content tag <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'contentTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete content tag <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'contentTags.list': {
		riskLevel: 'read',
		description:
			'List content tags <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'contentTags.update': {
		riskLevel: 'write',
		description:
			'Update content tag <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Create custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:write</Badge>.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:write</Badge>.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'Get custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:read</Badge>.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'List custom fields <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:read</Badge>.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Update custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:write</Badge>.',
	},
	'dataDeletion.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create data deletion request <Badge intent="info" minimal outlined>OAuth Scope: data_deletion:write</Badge>.',
	},
	'dataDeletion.get': {
		riskLevel: 'read',
		description:
			'Get data deletion request <Badge intent="info" minimal outlined>OAuth Scope: data_deletion:read</Badge>.',
	},
	'dataDeletion.list': {
		riskLevel: 'read',
		description:
			'List data deletion requests <Badge intent="info" minimal outlined>OAuth Scope: data_deletion:read</Badge>.',
	},
	'engagements.list': {
		riskLevel: 'read',
		description:
			'Get publication engagements <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>.',
	},
	'exports.createSubscriptionExport': {
		riskLevel: 'write',
		description:
			'Create subscription export <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'exports.getSubscriptionExport': {
		riskLevel: 'read',
		description:
			'Get subscription export <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'exports.listSubscriptionExports': {
		riskLevel: 'read',
		description:
			'List subscription exports <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'newsletterListSubscriptions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create newsletter list subscription <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'newsletterListSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Get newsletter list subscription <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>.',
	},
	'newsletterListSubscriptions.getImport': {
		riskLevel: 'read',
		description:
			'Get newsletter list subscriber import <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>.',
	},
	'newsletterListSubscriptions.importMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create newsletter list subscriber import <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'newsletterListSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List newsletter list subscriptions <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>.',
	},
	'newsletterListSubscriptions.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update newsletter list subscription <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'newsletterListSubscriptions.updateBySubscriptionId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update newsletter list subscription by subscription ID <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'newsletterLists.create': {
		riskLevel: 'write',
		description:
			'Create newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'newsletterLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'newsletterLists.get': {
		riskLevel: 'read',
		description:
			'Get newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>.',
	},
	'newsletterLists.list': {
		riskLevel: 'read',
		description:
			'List newsletter lists <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>.',
	},
	'newsletterLists.update': {
		riskLevel: 'write',
		description:
			'Update newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>.',
	},
	'oauthUsers.identify': {
		riskLevel: 'read',
		description:
			'Identify user <Badge intent="info" minimal outlined>OAuth Scope: identify:read</Badge>.',
	},
	'paidRecommendationsApplications.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accept paid recommendation application <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsApplications.get': {
		riskLevel: 'read',
		description:
			'Get paid recommendation application <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsApplications.list': {
		riskLevel: 'read',
		description:
			'List paid recommendation applications <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsApplications.reject': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reject paid recommendation application <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsAutoAcceptSettings.get': {
		riskLevel: 'read',
		description:
			'Get paid recommendations auto-accept settings <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsAutoAcceptSettings.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update paid recommendations auto-accept settings <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsInvites.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a paid recommendations invite <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsInvites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Withdraw a paid recommendations invite <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsInvites.list': {
		riskLevel: 'read',
		description:
			'List paid recommendations invites <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsOffers.archive': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archive a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsOffers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsOffers.get': {
		riskLevel: 'read',
		description:
			'Get a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsOffers.list': {
		riskLevel: 'read',
		description:
			'List paid recommendations offers <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsOffers.pause': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Pause a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsOffers.resume': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Resume a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsOffers.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsPartnerships.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'End paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsPartnerships.get': {
		riskLevel: 'read',
		description:
			'Get paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsPartnerships.list': {
		riskLevel: 'read',
		description:
			'List paid recommendation partnerships <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsPartnerships.pause': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Pause paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsPartnerships.resume': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Resume paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'paidRecommendationsReports.get': {
		riskLevel: 'read',
		description:
			'Get paid recommendation partner report <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsReports.list': {
		riskLevel: 'read',
		description:
			'List paid recommendation partner reports <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'paidRecommendationsWallet.get': {
		riskLevel: 'read',
		description:
			'Get paid recommendations wallet <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'podcasts.get': {
		riskLevel: 'read',
		description:
			'Get podcast <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>.',
	},
	'podcasts.getEpisode': {
		riskLevel: 'read',
		description:
			'Get podcast episode <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>.',
	},
	'podcasts.getPrivateFeed': {
		riskLevel: 'destructive',
		description:
			'Get private feed <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>.',
	},
	'podcasts.getPrivateFeedByEmail': {
		riskLevel: 'destructive',
		description:
			'Get private feed by email <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>.',
	},
	'podcasts.list': {
		riskLevel: 'read',
		description:
			'List podcasts <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>.',
	},
	'podcasts.listEpisodes': {
		riskLevel: 'read',
		description:
			'List podcast episodes <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>.',
	},
	'podcasts.sendPrivateFeedEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send private feed email <Badge intent="info" minimal outlined>OAuth Scope: podcasts:write</Badge>.',
	},
	'podcasts.sendPrivateFeedEmailByEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send private feed email by email <Badge intent="info" minimal outlined>OAuth Scope: podcasts:write</Badge>.',
	},
	'polls.get': {
		riskLevel: 'read',
		description:
			'Get poll <Badge intent="info" minimal outlined>OAuth Scope: polls:read</Badge>.',
	},
	'polls.list': {
		riskLevel: 'read',
		description:
			'List polls <Badge intent="info" minimal outlined>OAuth Scope: polls:read</Badge>.',
	},
	'polls.listResponses': {
		riskLevel: 'read',
		description:
			'List poll responses <Badge intent="info" minimal outlined>OAuth Scope: polls:read</Badge>.',
	},
	'postContentTags.add': {
		riskLevel: 'write',
		description:
			'Add post content tags <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'postContentTags.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove post content tags <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'postTemplates.create': {
		riskLevel: 'write',
		description:
			'Create post template <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'postTemplates.createWorkspace': {
		riskLevel: 'write',
		description:
			'Create workspace post template <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'postTemplates.get': {
		riskLevel: 'read',
		description:
			'Get post template <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'postTemplates.getWorkspace': {
		riskLevel: 'read',
		description:
			'Get workspace post template <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'postTemplates.list': {
		riskLevel: 'read',
		description:
			'Get post templates <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'postTemplates.listWorkspace': {
		riskLevel: 'read',
		description:
			'List workspace post templates <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'postTemplates.update': {
		riskLevel: 'write',
		description:
			'Update post template <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create post <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete post <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Get post <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'posts.getAggregateStats': {
		riskLevel: 'read',
		description:
			'Get aggregate stats <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'List posts <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'posts.preview': {
		riskLevel: 'read',
		description:
			'Generate post preview URL <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'posts.sendTest': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send test email <Badge intent="info" minimal outlined>OAuth Scope: posts</Badge>.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update post <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'publicationDuplicates.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create publication duplicate <Badge intent="info" minimal outlined>OAuth Scope: publications:write</Badge>.',
	},
	'publicationDuplicates.get': {
		riskLevel: 'destructive',
		description:
			'Get publication duplicate <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>.',
	},
	'publicationFields.create': {
		riskLevel: 'write',
		description:
			'Create publication field <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:write</Badge>.',
	},
	'publicationFields.get': {
		riskLevel: 'read',
		description:
			'Get publication field <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:read</Badge>.',
	},
	'publicationFields.list': {
		riskLevel: 'read',
		description:
			'List publication fields <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:read</Badge>.',
	},
	'publicationFields.listValues': {
		riskLevel: 'read',
		description:
			'List publication field values <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:read</Badge>.',
	},
	'publicationFields.update': {
		riskLevel: 'write',
		description:
			'Update publication field <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:write</Badge>.',
	},
	'publicationFields.updateValues': {
		riskLevel: 'write',
		description:
			'Assign publication field values <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:write</Badge>.',
	},
	'publications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete publication <Badge intent="info" minimal outlined>OAuth Scope: publications:write</Badge>.',
	},
	'publications.get': {
		riskLevel: 'read',
		description:
			'Get publication <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>.',
	},
	'publications.list': {
		riskLevel: 'read',
		description:
			'List publications <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>.',
	},
	'publications.listTags': {
		riskLevel: 'read',
		description:
			'List publication tags <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>.',
	},
	'publications.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update publication <Badge intent="info" minimal outlined>OAuth Scope: publications:write</Badge>.',
	},
	'referralProgram.get': {
		riskLevel: 'read',
		description:
			'Get referral program <Badge intent="info" minimal outlined>OAuth Scope: referral_program:read</Badge>.',
	},
	'reusableBlocks.create': {
		riskLevel: 'write',
		description:
			'Create reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'reusableBlocks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'reusableBlocks.get': {
		riskLevel: 'read',
		description:
			'Get reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'reusableBlocks.list': {
		riskLevel: 'read',
		description:
			'List reusable blocks <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>.',
	},
	'reusableBlocks.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Publish reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'reusableBlocks.update': {
		riskLevel: 'write',
		description:
			'Update reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>.',
	},
	'segments.create': {
		riskLevel: 'write',
		description:
			'Create a new segment.<br><br> **Manual segments** — Use `subscriptions` or `emails` input to create a segment from an explicit list of subscription IDs or email addresses.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete segment <Badge intent="info" minimal outlined>OAuth Scope: segments:write</Badge>.',
	},
	'segments.get': {
		riskLevel: 'read',
		description:
			'Get segment <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>.',
	},
	'segments.getExpandedResults': {
		riskLevel: 'read',
		description:
			'List segment subscriber IDs <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'List segments <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>.',
	},
	'segments.listMembers': {
		riskLevel: 'read',
		description:
			'List segment subscribers <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>.',
	},
	'segments.recalculate': {
		riskLevel: 'write',
		description:
			'Recalculate segment <Badge intent="info" minimal outlined>OAuth Scope: segments:write</Badge>.',
	},
	'subscriptionTags.add': {
		riskLevel: 'write',
		description:
			'Add subscription tag <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'subscriptionTags.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove subscription tag <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create subscription <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete subscription <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'subscriptions.getByEmail': {
		riskLevel: 'read',
		description:
			'Get subscription by email <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'subscriptions.getById': {
		riskLevel: 'read',
		description:
			'Get subscription by ID <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List subscriptions <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>.',
	},
	'subscriptions.update': {
		riskLevel: 'write',
		description:
			'Update subscription by ID <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'subscriptions.updateByEmail': {
		riskLevel: 'write',
		description:
			'Update subscription by email <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>.',
	},
	'tiers.create': {
		riskLevel: 'write',
		description:
			'Create a tier <Badge intent="info" minimal outlined>OAuth Scope: tiers:write</Badge>.',
	},
	'tiers.get': {
		riskLevel: 'read',
		description:
			'Get tier <Badge intent="info" minimal outlined>OAuth Scope: tiers:read</Badge>.',
	},
	'tiers.list': {
		riskLevel: 'read',
		description:
			'List tiers <Badge intent="info" minimal outlined>OAuth Scope: tiers:read</Badge>.',
	},
	'tiers.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a tier <Badge intent="info" minimal outlined>OAuth Scope: tiers:write</Badge>.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Create a webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:write</Badge>.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:write</Badge>.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:read</Badge>.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List webhooks <Badge intent="info" minimal outlined>OAuth Scope: webhooks:read</Badge>.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Update webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:write</Badge>.',
	},
	'workspaces.getPermissions': {
		riskLevel: 'read',
		description:
			'Get workspace permissions <Badge intent="info" minimal outlined>OAuth Scope: identify:read</Badge>.',
	},
	'workspaces.identify': {
		riskLevel: 'read',
		description:
			'Identify workspace <Badge intent="info" minimal outlined>OAuth Scope: identify:read</Badge>.',
	},
	'workspaces.listPublicationsBySubscriptionEmail': {
		riskLevel: 'read',
		description:
			'Get publications by subscription email <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof beehiivEndpointsNested>;
