// Generated with endpoints/operation-types.ts from Rebrandly's OpenAPI spec:
// one entry per operation in rebrandly-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { rebrandlySchemaEntry } from './openapi-schema';
import { createRebrandlyOperation as op } from './operations';

export const rebrandlyEndpointsNested = {
	account: {
		countAppKeys: op('account.countAppKeys'),
		get: op('account.get'),
		getBillingData: op('account.getBillingData'),
		getStats: op('account.getStats'),
		listAppKeys: op('account.listAppKeys'),
		listFeatures: op('account.listFeatures'),
		listSubscriptions: op('account.listSubscriptions'),
		updateBillingData: op('account.updateBillingData'),
	},
	accountDomains: {
		count: op('accountDomains.count'),
		countSearch: op('accountDomains.countSearch'),
		countSubdomains: op('accountDomains.countSubdomains'),
		countWorkspaces: op('accountDomains.countWorkspaces'),
		create: op('accountDomains.create'),
		delete: op('accountDomains.delete'),
		disableAutorenew: op('accountDomains.disableAutorenew'),
		disableFallback: op('accountDomains.disableFallback'),
		disableHomepage: op('accountDomains.disableHomepage'),
		enableAutorenew: op('accountDomains.enableAutorenew'),
		get: op('accountDomains.get'),
		list: op('accountDomains.list'),
		listSubdomains: op('accountDomains.listSubdomains'),
		listWorkspaces: op('accountDomains.listWorkspaces'),
		search: op('accountDomains.search'),
		setFallback: op('accountDomains.setFallback'),
		setHomepage: op('accountDomains.setHomepage'),
		update: op('accountDomains.update'),
	},
	accountInvites: {
		count: op('accountInvites.count'),
		countWorkspaces: op('accountInvites.countWorkspaces'),
		create: op('accountInvites.create'),
		createMany: op('accountInvites.createMany'),
		delete: op('accountInvites.delete'),
		get: op('accountInvites.get'),
		list: op('accountInvites.list'),
		listWorkspaces: op('accountInvites.listWorkspaces'),
		resend: op('accountInvites.resend'),
	},
	accountWorkspaces: {
		count: op('accountWorkspaces.count'),
		create: op('accountWorkspaces.create'),
		delete: op('accountWorkspaces.delete'),
		get: op('accountWorkspaces.get'),
		invite: op('accountWorkspaces.invite'),
		list: op('accountWorkspaces.list'),
		removeTtl: op('accountWorkspaces.removeTtl'),
		update: op('accountWorkspaces.update'),
	},
	addons: {
		get: op('addons.get'),
		list: op('addons.list'),
	},
	analytics: {
		query: op('analytics.query'),
	},
	apps: {
		count: op('apps.count'),
		create: op('apps.create'),
		delete: op('apps.delete'),
		get: op('apps.get'),
		list: op('apps.list'),
		listLinks: op('apps.listLinks'),
		update: op('apps.update'),
	},
	customAttributes: {
		count: op('customAttributes.count'),
		create: op('customAttributes.create'),
		delete: op('customAttributes.delete'),
		get: op('customAttributes.get'),
		list: op('customAttributes.list'),
	},
	domains: {
		count: op('domains.count'),
		get: op('domains.get'),
		getRegistrantData: op('domains.getRegistrantData'),
		list: op('domains.list'),
		share: op('domains.share'),
		unshare: op('domains.unshare'),
	},
	entitlements: {
		countRevoked: op('entitlements.countRevoked'),
		listRevoked: op('entitlements.listRevoked'),
	},
	features: {
		list: op('features.list'),
	},
	linkRotator: {
		create: op('linkRotator.create'),
		deleteAll: op('linkRotator.deleteAll'),
		get: op('linkRotator.get'),
		list: op('linkRotator.list'),
		replaceAll: op('linkRotator.replaceAll'),
		update: op('linkRotator.update'),
	},
	linkRules: {
		count: op('linkRules.count'),
		create: op('linkRules.create'),
		delete: op('linkRules.delete'),
		get: op('linkRules.get'),
		list: op('linkRules.list'),
		update: op('linkRules.update'),
	},
	links: {
		addTag: op('links.addTag'),
		attachApp: op('links.attachApp'),
		attachScript: op('links.attachScript'),
		bulkCreate: op('links.bulkCreate'),
		bulkUpsert: op('links.bulkUpsert'),
		count: op('links.count'),
		countApps: op('links.countApps'),
		countScripts: op('links.countScripts'),
		countSearch: op('links.countSearch'),
		countSearchByBody: op('links.countSearchByBody'),
		countTags: op('links.countTags'),
		create: op('links.create'),
		delete: op('links.delete'),
		deleteOpenGraph: op('links.deleteOpenGraph'),
		detachApp: op('links.detachApp'),
		detachScript: op('links.detachScript'),
		get: op('links.get'),
		getApp: op('links.getApp'),
		getOpenGraph: op('links.getOpenGraph'),
		list: op('links.list'),
		listApps: op('links.listApps'),
		listScripts: op('links.listScripts'),
		listTags: op('links.listTags'),
		removeTag: op('links.removeTag'),
		search: op('links.search'),
		searchByBody: op('links.searchByBody'),
		setOpenGraph: op('links.setOpenGraph'),
		toggleFavourite: op('links.toggleFavourite'),
		update: op('links.update'),
	},
	plans: {
		count: op('plans.count'),
		get: op('plans.get'),
		list: op('plans.list'),
		listFeatures: op('plans.listFeatures'),
	},
	reports: {
		countExecutions: op('reports.countExecutions'),
		countTemplates: op('reports.countTemplates'),
		deleteTemplate: op('reports.deleteTemplate'),
		getSchedule: op('reports.getSchedule'),
		getTemplate: op('reports.getTemplate'),
		listExecutions: op('reports.listExecutions'),
		listResults: op('reports.listResults'),
		listTemplates: op('reports.listTemplates'),
		pauseSchedule: op('reports.pauseSchedule'),
		resumeSchedule: op('reports.resumeSchedule'),
		runSchedule: op('reports.runSchedule'),
		setSchedule: op('reports.setSchedule'),
	},
	scripts: {
		count: op('scripts.count'),
		countLinks: op('scripts.countLinks'),
		create: op('scripts.create'),
		delete: op('scripts.delete'),
		get: op('scripts.get'),
		list: op('scripts.list'),
		listLinks: op('scripts.listLinks'),
		update: op('scripts.update'),
	},
	search: {
		count: op('search.count'),
		query: op('search.query'),
	},
	tags: {
		count: op('tags.count'),
		countLinks: op('tags.countLinks'),
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		listLinks: op('tags.listLinks'),
		update: op('tags.update'),
	},
	workspaces: {
		count: op('workspaces.count'),
		countDomains: op('workspaces.countDomains'),
		countInvites: op('workspaces.countInvites'),
		countTeammates: op('workspaces.countTeammates'),
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		getConversionTracking: op('workspaces.getConversionTracking'),
		getDomain: op('workspaces.getDomain'),
		getFeatures: op('workspaces.getFeatures'),
		getTeammate: op('workspaces.getTeammate'),
		invite: op('workspaces.invite'),
		list: op('workspaces.list'),
		listDomains: op('workspaces.listDomains'),
		listInvites: op('workspaces.listInvites'),
		listTeammates: op('workspaces.listTeammates'),
		removeTeammate: op('workspaces.removeTeammate'),
		removeTtl: op('workspaces.removeTtl'),
		setTeammate: op('workspaces.setTeammate'),
		shareDomain: op('workspaces.shareDomain'),
		unshareDomain: op('workspaces.unshareDomain'),
		update: op('workspaces.update'),
		updateConversionTracking: op('workspaces.updateConversionTracking'),
	},
} as const;

export const rebrandlyEndpointSchemas = {
	'account.countAppKeys': rebrandlySchemaEntry('account.countAppKeys'),
	'account.get': rebrandlySchemaEntry('account.get'),
	'account.getBillingData': rebrandlySchemaEntry('account.getBillingData'),
	'account.getStats': rebrandlySchemaEntry('account.getStats'),
	'account.listAppKeys': rebrandlySchemaEntry('account.listAppKeys'),
	'account.listFeatures': rebrandlySchemaEntry('account.listFeatures'),
	'account.listSubscriptions': rebrandlySchemaEntry(
		'account.listSubscriptions',
	),
	'account.updateBillingData': rebrandlySchemaEntry(
		'account.updateBillingData',
	),
	'accountDomains.count': rebrandlySchemaEntry('accountDomains.count'),
	'accountDomains.countSearch': rebrandlySchemaEntry(
		'accountDomains.countSearch',
	),
	'accountDomains.countSubdomains': rebrandlySchemaEntry(
		'accountDomains.countSubdomains',
	),
	'accountDomains.countWorkspaces': rebrandlySchemaEntry(
		'accountDomains.countWorkspaces',
	),
	'accountDomains.create': rebrandlySchemaEntry('accountDomains.create'),
	'accountDomains.delete': rebrandlySchemaEntry('accountDomains.delete'),
	'accountDomains.disableAutorenew': rebrandlySchemaEntry(
		'accountDomains.disableAutorenew',
	),
	'accountDomains.disableFallback': rebrandlySchemaEntry(
		'accountDomains.disableFallback',
	),
	'accountDomains.disableHomepage': rebrandlySchemaEntry(
		'accountDomains.disableHomepage',
	),
	'accountDomains.enableAutorenew': rebrandlySchemaEntry(
		'accountDomains.enableAutorenew',
	),
	'accountDomains.get': rebrandlySchemaEntry('accountDomains.get'),
	'accountDomains.list': rebrandlySchemaEntry('accountDomains.list'),
	'accountDomains.listSubdomains': rebrandlySchemaEntry(
		'accountDomains.listSubdomains',
	),
	'accountDomains.listWorkspaces': rebrandlySchemaEntry(
		'accountDomains.listWorkspaces',
	),
	'accountDomains.search': rebrandlySchemaEntry('accountDomains.search'),
	'accountDomains.setFallback': rebrandlySchemaEntry(
		'accountDomains.setFallback',
	),
	'accountDomains.setHomepage': rebrandlySchemaEntry(
		'accountDomains.setHomepage',
	),
	'accountDomains.update': rebrandlySchemaEntry('accountDomains.update'),
	'accountInvites.count': rebrandlySchemaEntry('accountInvites.count'),
	'accountInvites.countWorkspaces': rebrandlySchemaEntry(
		'accountInvites.countWorkspaces',
	),
	'accountInvites.create': rebrandlySchemaEntry('accountInvites.create'),
	'accountInvites.createMany': rebrandlySchemaEntry(
		'accountInvites.createMany',
	),
	'accountInvites.delete': rebrandlySchemaEntry('accountInvites.delete'),
	'accountInvites.get': rebrandlySchemaEntry('accountInvites.get'),
	'accountInvites.list': rebrandlySchemaEntry('accountInvites.list'),
	'accountInvites.listWorkspaces': rebrandlySchemaEntry(
		'accountInvites.listWorkspaces',
	),
	'accountInvites.resend': rebrandlySchemaEntry('accountInvites.resend'),
	'accountWorkspaces.count': rebrandlySchemaEntry('accountWorkspaces.count'),
	'accountWorkspaces.create': rebrandlySchemaEntry('accountWorkspaces.create'),
	'accountWorkspaces.delete': rebrandlySchemaEntry('accountWorkspaces.delete'),
	'accountWorkspaces.get': rebrandlySchemaEntry('accountWorkspaces.get'),
	'accountWorkspaces.invite': rebrandlySchemaEntry('accountWorkspaces.invite'),
	'accountWorkspaces.list': rebrandlySchemaEntry('accountWorkspaces.list'),
	'accountWorkspaces.removeTtl': rebrandlySchemaEntry(
		'accountWorkspaces.removeTtl',
	),
	'accountWorkspaces.update': rebrandlySchemaEntry('accountWorkspaces.update'),
	'addons.get': rebrandlySchemaEntry('addons.get'),
	'addons.list': rebrandlySchemaEntry('addons.list'),
	'analytics.query': rebrandlySchemaEntry('analytics.query'),
	'apps.count': rebrandlySchemaEntry('apps.count'),
	'apps.create': rebrandlySchemaEntry('apps.create'),
	'apps.delete': rebrandlySchemaEntry('apps.delete'),
	'apps.get': rebrandlySchemaEntry('apps.get'),
	'apps.list': rebrandlySchemaEntry('apps.list'),
	'apps.listLinks': rebrandlySchemaEntry('apps.listLinks'),
	'apps.update': rebrandlySchemaEntry('apps.update'),
	'customAttributes.count': rebrandlySchemaEntry('customAttributes.count'),
	'customAttributes.create': rebrandlySchemaEntry('customAttributes.create'),
	'customAttributes.delete': rebrandlySchemaEntry('customAttributes.delete'),
	'customAttributes.get': rebrandlySchemaEntry('customAttributes.get'),
	'customAttributes.list': rebrandlySchemaEntry('customAttributes.list'),
	'domains.count': rebrandlySchemaEntry('domains.count'),
	'domains.get': rebrandlySchemaEntry('domains.get'),
	'domains.getRegistrantData': rebrandlySchemaEntry(
		'domains.getRegistrantData',
	),
	'domains.list': rebrandlySchemaEntry('domains.list'),
	'domains.share': rebrandlySchemaEntry('domains.share'),
	'domains.unshare': rebrandlySchemaEntry('domains.unshare'),
	'entitlements.countRevoked': rebrandlySchemaEntry(
		'entitlements.countRevoked',
	),
	'entitlements.listRevoked': rebrandlySchemaEntry('entitlements.listRevoked'),
	'features.list': rebrandlySchemaEntry('features.list'),
	'linkRotator.create': rebrandlySchemaEntry('linkRotator.create'),
	'linkRotator.deleteAll': rebrandlySchemaEntry('linkRotator.deleteAll'),
	'linkRotator.get': rebrandlySchemaEntry('linkRotator.get'),
	'linkRotator.list': rebrandlySchemaEntry('linkRotator.list'),
	'linkRotator.replaceAll': rebrandlySchemaEntry('linkRotator.replaceAll'),
	'linkRotator.update': rebrandlySchemaEntry('linkRotator.update'),
	'linkRules.count': rebrandlySchemaEntry('linkRules.count'),
	'linkRules.create': rebrandlySchemaEntry('linkRules.create'),
	'linkRules.delete': rebrandlySchemaEntry('linkRules.delete'),
	'linkRules.get': rebrandlySchemaEntry('linkRules.get'),
	'linkRules.list': rebrandlySchemaEntry('linkRules.list'),
	'linkRules.update': rebrandlySchemaEntry('linkRules.update'),
	'links.addTag': rebrandlySchemaEntry('links.addTag'),
	'links.attachApp': rebrandlySchemaEntry('links.attachApp'),
	'links.attachScript': rebrandlySchemaEntry('links.attachScript'),
	'links.bulkCreate': rebrandlySchemaEntry('links.bulkCreate'),
	'links.bulkUpsert': rebrandlySchemaEntry('links.bulkUpsert'),
	'links.count': rebrandlySchemaEntry('links.count'),
	'links.countApps': rebrandlySchemaEntry('links.countApps'),
	'links.countScripts': rebrandlySchemaEntry('links.countScripts'),
	'links.countSearch': rebrandlySchemaEntry('links.countSearch'),
	'links.countSearchByBody': rebrandlySchemaEntry('links.countSearchByBody'),
	'links.countTags': rebrandlySchemaEntry('links.countTags'),
	'links.create': rebrandlySchemaEntry('links.create'),
	'links.delete': rebrandlySchemaEntry('links.delete'),
	'links.deleteOpenGraph': rebrandlySchemaEntry('links.deleteOpenGraph'),
	'links.detachApp': rebrandlySchemaEntry('links.detachApp'),
	'links.detachScript': rebrandlySchemaEntry('links.detachScript'),
	'links.get': rebrandlySchemaEntry('links.get'),
	'links.getApp': rebrandlySchemaEntry('links.getApp'),
	'links.getOpenGraph': rebrandlySchemaEntry('links.getOpenGraph'),
	'links.list': rebrandlySchemaEntry('links.list'),
	'links.listApps': rebrandlySchemaEntry('links.listApps'),
	'links.listScripts': rebrandlySchemaEntry('links.listScripts'),
	'links.listTags': rebrandlySchemaEntry('links.listTags'),
	'links.removeTag': rebrandlySchemaEntry('links.removeTag'),
	'links.search': rebrandlySchemaEntry('links.search'),
	'links.searchByBody': rebrandlySchemaEntry('links.searchByBody'),
	'links.setOpenGraph': rebrandlySchemaEntry('links.setOpenGraph'),
	'links.toggleFavourite': rebrandlySchemaEntry('links.toggleFavourite'),
	'links.update': rebrandlySchemaEntry('links.update'),
	'plans.count': rebrandlySchemaEntry('plans.count'),
	'plans.get': rebrandlySchemaEntry('plans.get'),
	'plans.list': rebrandlySchemaEntry('plans.list'),
	'plans.listFeatures': rebrandlySchemaEntry('plans.listFeatures'),
	'reports.countExecutions': rebrandlySchemaEntry('reports.countExecutions'),
	'reports.countTemplates': rebrandlySchemaEntry('reports.countTemplates'),
	'reports.deleteTemplate': rebrandlySchemaEntry('reports.deleteTemplate'),
	'reports.getSchedule': rebrandlySchemaEntry('reports.getSchedule'),
	'reports.getTemplate': rebrandlySchemaEntry('reports.getTemplate'),
	'reports.listExecutions': rebrandlySchemaEntry('reports.listExecutions'),
	'reports.listResults': rebrandlySchemaEntry('reports.listResults'),
	'reports.listTemplates': rebrandlySchemaEntry('reports.listTemplates'),
	'reports.pauseSchedule': rebrandlySchemaEntry('reports.pauseSchedule'),
	'reports.resumeSchedule': rebrandlySchemaEntry('reports.resumeSchedule'),
	'reports.runSchedule': rebrandlySchemaEntry('reports.runSchedule'),
	'reports.setSchedule': rebrandlySchemaEntry('reports.setSchedule'),
	'scripts.count': rebrandlySchemaEntry('scripts.count'),
	'scripts.countLinks': rebrandlySchemaEntry('scripts.countLinks'),
	'scripts.create': rebrandlySchemaEntry('scripts.create'),
	'scripts.delete': rebrandlySchemaEntry('scripts.delete'),
	'scripts.get': rebrandlySchemaEntry('scripts.get'),
	'scripts.list': rebrandlySchemaEntry('scripts.list'),
	'scripts.listLinks': rebrandlySchemaEntry('scripts.listLinks'),
	'scripts.update': rebrandlySchemaEntry('scripts.update'),
	'search.count': rebrandlySchemaEntry('search.count'),
	'search.query': rebrandlySchemaEntry('search.query'),
	'tags.count': rebrandlySchemaEntry('tags.count'),
	'tags.countLinks': rebrandlySchemaEntry('tags.countLinks'),
	'tags.create': rebrandlySchemaEntry('tags.create'),
	'tags.delete': rebrandlySchemaEntry('tags.delete'),
	'tags.get': rebrandlySchemaEntry('tags.get'),
	'tags.list': rebrandlySchemaEntry('tags.list'),
	'tags.listLinks': rebrandlySchemaEntry('tags.listLinks'),
	'tags.update': rebrandlySchemaEntry('tags.update'),
	'workspaces.count': rebrandlySchemaEntry('workspaces.count'),
	'workspaces.countDomains': rebrandlySchemaEntry('workspaces.countDomains'),
	'workspaces.countInvites': rebrandlySchemaEntry('workspaces.countInvites'),
	'workspaces.countTeammates': rebrandlySchemaEntry(
		'workspaces.countTeammates',
	),
	'workspaces.create': rebrandlySchemaEntry('workspaces.create'),
	'workspaces.delete': rebrandlySchemaEntry('workspaces.delete'),
	'workspaces.get': rebrandlySchemaEntry('workspaces.get'),
	'workspaces.getConversionTracking': rebrandlySchemaEntry(
		'workspaces.getConversionTracking',
	),
	'workspaces.getDomain': rebrandlySchemaEntry('workspaces.getDomain'),
	'workspaces.getFeatures': rebrandlySchemaEntry('workspaces.getFeatures'),
	'workspaces.getTeammate': rebrandlySchemaEntry('workspaces.getTeammate'),
	'workspaces.invite': rebrandlySchemaEntry('workspaces.invite'),
	'workspaces.list': rebrandlySchemaEntry('workspaces.list'),
	'workspaces.listDomains': rebrandlySchemaEntry('workspaces.listDomains'),
	'workspaces.listInvites': rebrandlySchemaEntry('workspaces.listInvites'),
	'workspaces.listTeammates': rebrandlySchemaEntry('workspaces.listTeammates'),
	'workspaces.removeTeammate': rebrandlySchemaEntry(
		'workspaces.removeTeammate',
	),
	'workspaces.removeTtl': rebrandlySchemaEntry('workspaces.removeTtl'),
	'workspaces.setTeammate': rebrandlySchemaEntry('workspaces.setTeammate'),
	'workspaces.shareDomain': rebrandlySchemaEntry('workspaces.shareDomain'),
	'workspaces.unshareDomain': rebrandlySchemaEntry('workspaces.unshareDomain'),
	'workspaces.update': rebrandlySchemaEntry('workspaces.update'),
	'workspaces.updateConversionTracking': rebrandlySchemaEntry(
		'workspaces.updateConversionTracking',
	),
} satisfies RequiredPluginEndpointSchemas<typeof rebrandlyEndpointsNested>;

export const rebrandlyEndpointMeta = {
	'account.countAppKeys': {
		riskLevel: 'read',
		description: 'Count all app keys for the account.',
	},
	'account.get': {
		riskLevel: 'read',
		description: "Get current authenticated user's account details.",
	},
	'account.getBillingData': {
		riskLevel: 'read',
		description:
			'Get the billing data (address, tax info) for the current account. Feature: If `extra.hide_financials` feature is enabled, this returns 403.',
	},
	'account.getStats': {
		riskLevel: 'read',
		description:
			'Get account statistics (currently returns empty object - reserved for future use).',
	},
	'account.listAppKeys': {
		riskLevel: 'read',
		description: 'List all app keys (credentials) for the account.',
	},
	'account.listFeatures': {
		riskLevel: 'read',
		description:
			'Get all features available to the account (profile features, standard features, and addon features).',
	},
	'account.listSubscriptions': {
		riskLevel: 'read',
		description:
			'Get the subscription history (profile changes) for the current account.',
	},
	'account.updateBillingData': {
		riskLevel: 'destructive',
		description:
			"Update billing data for the account. Changes the billing address and tax details on the account's invoices.",
	},
	'accountDomains.count': {
		riskLevel: 'read',
		description: 'Get the count of domains owned by the account.',
	},
	'accountDomains.countSearch': {
		riskLevel: 'read',
		description: 'Get the count of domains matching search criteria.',
	},
	'accountDomains.countSubdomains': {
		riskLevel: 'read',
		description: 'Get count of subdomains for a parent domain.',
	},
	'accountDomains.countWorkspaces': {
		riskLevel: 'read',
		description: 'Count workspaces that have this domain attached.',
	},
	'accountDomains.create': {
		riskLevel: 'destructive',
		description:
			"Register a new domain for the account. Features: `domains.whitelabeled.fallback`: Required for custom404; `domains.whitelabeled.homepage`: Required for customHomepage; `domains.validation.skip`: Skip TLD validation. Registers (buys) the domain on the account: the domain answer's `price.registration` is what it costs and `price.renewal` what each renewal costs.",
	},
	'accountDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a domain from the account. Note: Only USER type domains owned by the account can be deleted. Removes the domain from the account; links on it stop working.',
	},
	'accountDomains.disableAutorenew': {
		riskLevel: 'destructive',
		description:
			'Disable automatic renewal for the domain. The domain expires at the end of its term, and its links stop working then.',
	},
	'accountDomains.disableFallback': {
		riskLevel: 'destructive',
		description:
			'Disable custom fallback routing for the domain. Feature Required: `domains.whitelabeled.fallback`. Visitors of unknown or deleted links on the domain no longer go to the fallback URL.',
	},
	'accountDomains.disableHomepage': {
		riskLevel: 'destructive',
		description:
			"Disable custom homepage routing for the domain. Feature Required: `domains.whitelabeled.homepage`. Visitors of the domain's root address no longer go to the homepage URL.",
	},
	'accountDomains.enableAutorenew': {
		riskLevel: 'destructive',
		description:
			'Enable automatic renewal for the domain. Renews the domain automatically when it expires, at the renewal price.',
	},
	'accountDomains.get': {
		riskLevel: 'read',
		description: 'Get details of a specific domain owned by the account.',
	},
	'accountDomains.list': {
		riskLevel: 'read',
		description:
			'List all domains owned by the account. Note: These are domains at the account level (purchased/registered domains), not workspace-level domain assignments.',
	},
	'accountDomains.listSubdomains': {
		riskLevel: 'read',
		description: 'List all subdomains of a parent domain.',
	},
	'accountDomains.listWorkspaces': {
		riskLevel: 'read',
		description:
			'List workspaces that have this domain attached. Purpose: View all workspaces using a specific domain.',
	},
	'accountDomains.search': {
		riskLevel: 'read',
		description: 'Search domains in the account.',
	},
	'accountDomains.setFallback': {
		riskLevel: 'destructive',
		description:
			'Configure custom 404/fallback routing for the domain. Feature Required: `domains.whitelabeled.fallback`. Sends visitors of unknown or deleted links on the domain to this URL.',
	},
	'accountDomains.setHomepage': {
		riskLevel: 'destructive',
		description:
			"Configure custom homepage routing for the domain. Feature Required: `domains.whitelabeled.homepage`. Sends visitors of the domain's root address to this URL.",
	},
	'accountDomains.update': {
		riskLevel: 'destructive',
		description:
			'Update domain settings. Entitlement Check: Domain must not be revoked. `autorenew` renews the domain at the renewal price, or lets it expire and its links stop working; `https` changes how every link on it is served.',
	},
	'accountInvites.count': {
		riskLevel: 'read',
		description: 'Count invites by status.',
	},
	'accountInvites.countWorkspaces': {
		riskLevel: 'read',
		description: 'Count workspaces the invite will grant access to.',
	},
	'accountInvites.create': {
		riskLevel: 'destructive',
		description:
			'Create a new invite to add a teammate. Requires: `collaboration.teammates` feature flag. Emails the invitee an invitation to join the account.',
	},
	'accountInvites.createMany': {
		riskLevel: 'destructive',
		description:
			'Create invites to add teammates to the account and optionally to workspaces. Emails each invitee an invitation to join the account and its workspaces.',
	},
	'accountInvites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Account Invite.',
	},
	'accountInvites.get': {
		riskLevel: 'read',
		description: 'Get details of a specific invite.',
	},
	'accountInvites.list': {
		riskLevel: 'read',
		description: 'List all invites sent from the account.',
	},
	'accountInvites.listWorkspaces': {
		riskLevel: 'read',
		description: 'List workspaces the invite will grant access to.',
	},
	'accountInvites.resend': {
		riskLevel: 'destructive',
		description:
			'Re-send the invite email to the invitee. Requires: Invites scope. Emails the invitation again.',
	},
	'accountWorkspaces.count': {
		riskLevel: 'read',
		description: 'Count workspaces owned by the account.',
	},
	'accountWorkspaces.create': {
		riskLevel: 'write',
		description:
			'Create a new workspace owned by the account. Note: Creating workspaces with `type: "gallery"` via this endpoint is deprecated and no longer supported publicly.',
	},
	'accountWorkspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Account Workspace. Deletes the workspace and its links: `trash=true` moves it to the trash (a soft delete); without it the delete is permanent.',
	},
	'accountWorkspaces.get': {
		riskLevel: 'read',
		description: 'Get details of a specific workspace.',
	},
	'accountWorkspaces.invite': {
		riskLevel: 'destructive',
		description:
			'Send invitations to join a workspace. Emails an invitation to each address.',
	},
	'accountWorkspaces.list': {
		riskLevel: 'read',
		description: 'List all workspaces owned by the account.',
	},
	'accountWorkspaces.removeTtl': {
		riskLevel: 'write',
		description: 'Remove the default TTL setting from a workspace.',
	},
	'accountWorkspaces.update': {
		riskLevel: 'write',
		description: 'Update Account Workspace.',
	},
	'addons.get': {
		riskLevel: 'read',
		description:
			'Get one add-on by id: the resource it applies to (links, domains), its lifecycle, the features it grants and its pricing deals.',
	},
	'addons.list': {
		riskLevel: 'read',
		description: 'Get available subscription addons.',
	},
	'analytics.query': {
		riskLevel: 'read',
		description:
			'Beta. Replaces the deprecated `/clicks` and `/segments` endpoints. Fields and limits can change while it is in beta. See Migrate to the analytics query endpoint for how each legacy call maps to this one. Returns click counts for one workspace, set with the `Workspace` header. For account-wide numbers, send one request per workspace and add the results.',
	},
	'apps.count': {
		riskLevel: 'read',
		description:
			'Count the mobile apps set up for deep links in the workspace, optionally matching `term`.',
	},
	'apps.create': {
		riskLevel: 'write',
		description:
			'Create a new OAuth/mobile app. Feature Required: `links.apps`.',
	},
	'apps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a mobile app set up for deep links in the workspace.',
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Get one mobile app set up for deep links in the workspace: its namespace, URL scheme, platform, store link, deep link path and fallback.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'List all OAuth/mobile apps in the workspace. Feature Required: `links.apps`.',
	},
	'apps.listLinks': {
		riskLevel: 'read',
		description: 'Get links created via this app.',
	},
	'apps.update': {
		riskLevel: 'destructive',
		description:
			'Update a mobile app used for deep links: `name`, `type` and `namespace` are required; the scheme, path and fallback change how its links open the app. Changes where mobile visitors of every link the app is attached to go (its scheme, path and fallback).',
	},
	'customAttributes.count': {
		riskLevel: 'read',
		description: 'Count Custom Attributes.',
	},
	'customAttributes.create': {
		riskLevel: 'write',
		description: 'Create Custom Attribute.',
	},
	'customAttributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Attribute.',
	},
	'customAttributes.get': {
		riskLevel: 'read',
		description: 'Get Custom Attribute.',
	},
	'customAttributes.list': {
		riskLevel: 'read',
		description: 'List Custom Attributes.',
	},
	'domains.count': {
		riskLevel: 'read',
		description: 'Get count of domains shared with the workspace.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Get details of a specific domain shared with the workspace.',
	},
	'domains.getRegistrantData': {
		riskLevel: 'read',
		description: 'Get stored WHOIS data for the account.',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'List all domains shared with the workspace.',
	},
	'domains.share': {
		riskLevel: 'destructive',
		description:
			'Add/share an existing account domain to the workspace. Blocked by: Revoked domain; System domains in extended workspaces. Lets the workspace create links on the domain.',
	},
	'domains.unshare': {
		riskLevel: 'destructive',
		description:
			'Unshare a domain from the workspace. The domain will no longer be available for creating links, but existing links are not affected. The workspace can no longer create links on the domain.',
	},
	'entitlements.countRevoked': {
		riskLevel: 'read',
		description: 'Count Revoked Items.',
	},
	'entitlements.listRevoked': {
		riskLevel: 'read',
		description: 'List revoked workspaces, domains, and features.',
	},
	'features.list': {
		riskLevel: 'read',
		description:
			'Get all available features. Note: This endpoint does not require authentication.',
	},
	'linkRotator.create': {
		riskLevel: 'destructive',
		description:
			"Create a new rotator rule for traffic distribution. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Link Type: Rotator links only. Sends a share of the live link's visitors to the rule's destination.",
	},
	'linkRotator.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all rotator rules for the link. Blocked by: Link deleted (status=3); Revoked workspace. Removes every rotator rule of the link.',
	},
	'linkRotator.get': {
		riskLevel: 'read',
		description: 'Get details of a specific rotator rule.',
	},
	'linkRotator.list': {
		riskLevel: 'read',
		description:
			'List all rotator rules for a link. Rotator rules distribute traffic across multiple destinations based on weight or round-robin. Blocked by: Link deleted (status=3). Link Type: Rotator links only.',
	},
	'linkRotator.replaceAll': {
		riskLevel: 'destructive',
		description:
			'Replace all rotator rules for the link with a new set. Blocked by: Link deleted (status=3); Revoked workspace. Replaces every rotator rule of the link with `rules`: a rule left out is removed (read them first with linkRotator.list), which changes where its visitors go.',
	},
	'linkRotator.update': {
		riskLevel: 'destructive',
		description:
			"Update a single rotator rule. Blocked by: Link deleted (status=3); Revoked workspace. Changes where a share of the live link's visitors go.",
	},
	'linkRules.count': {
		riskLevel: 'read',
		description:
			'Get the total number of routing rules for a link. Blocked by: Link deleted (status=3).',
	},
	'linkRules.create': {
		riskLevel: 'destructive',
		description:
			"Add a routing rule to a link for conditional redirects. Feature: `links.rules`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Sends the live link's visitors that match the rule to the rule's destination.",
	},
	'linkRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a routing rule from a link. Requires: Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain.',
	},
	'linkRules.get': {
		riskLevel: 'read',
		description:
			'Get a single routing rule for a link by its public ID. Blocked by: Link deleted (status=3).',
	},
	'linkRules.list': {
		riskLevel: 'read',
		description:
			'List all routing rules for a link. Rules determine conditional redirects based on device type, location, time, or platform. Blocked by: Link deleted (status=3).',
	},
	'linkRules.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing routing rule on a link. Requires: Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Changes where the live link's visitors that match the rule go.",
	},
	'links.addTag': {
		riskLevel: 'write',
		description:
			'Add a tag to a link for categorization. Feature: `links.tags`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic or Gallery workspaces only.',
	},
	'links.attachApp': {
		riskLevel: 'destructive',
		description:
			"Attach an app to a link. Requires: `links.apps` feature flag. Opens the app (its deep link) for the live link's mobile visitors instead of the destination.",
	},
	'links.attachScript': {
		riskLevel: 'destructive',
		description:
			'Attach a script/pixel to a link for tracking purposes. Feature: `links.scripts`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic or Gallery workspaces only. Fires the script (a tracking pixel) for every visitor of the live link.',
	},
	'links.bulkCreate': {
		riskLevel: 'write',
		description:
			"Create multiple links in a single request. Feature: `links.bulk`; Workspace type: Extended only. Blocked by: Revoked workspace. Limits: Up to 10 links per request (configurable). Rebrandly drops `password` and `tags` on these links (High-volume API link limitations: a password would leave the link public), so they aren't taken here; `title` and `description` are accepted but not kept.",
	},
	'links.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			"Create or update multiple links (same as POST). Feature: `links.bulk`; Workspace type: Extended only. Blocked by: Revoked workspace. Updates links that already exist (matched by domain and slashtag), changing where their visitors go. Rebrandly drops `password` and `tags` on these links (High-volume API link limitations: a password would leave the link public), so they aren't taken here; `title` and `description` are accepted but not kept. Up to 25 links a request (the Extended workspace default; Rebrandly can change it).",
	},
	'links.count': {
		riskLevel: 'read',
		description: 'Get total count of links with optional filtering.',
	},
	'links.countApps': {
		riskLevel: 'read',
		description: 'Count apps attached to a link.',
	},
	'links.countScripts': {
		riskLevel: 'read',
		description:
			'Get count of scripts attached to a link. Blocked by: Link deleted (status=3).',
	},
	'links.countSearch': {
		riskLevel: 'read',
		description:
			"Get count of links matching search criteria without returning the links. Rebrandly's Troubleshooting page says this route takes an OAuth token (Bearer), not the `apikey` header, so an API-key connection may get 401 here: use search.query or the links.list filters instead.",
	},
	'links.countSearchByBody': {
		riskLevel: 'read',
		description: 'Get count of links matching search criteria via POST body.',
	},
	'links.countTags': {
		riskLevel: 'read',
		description:
			'Get the total number of tags assigned to a link. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only.',
	},
	'links.create': {
		riskLevel: 'write',
		description:
			'Creates a new branded short link in the specified workspace; Requires `Workspace` header to specify the workspace. Validation: `destination` must be a valid URL; `domainId` must reference a verified domain shared with the workspace; `slashtag` must be unique for the domain (auto-generated if not provided); `slashtag` length must comply with domain settings. Features: `links.notes` feature allows `description` field; Link TTL is calculated based on workspace features.',
	},
	'links.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft delete a link. The link will no longer redirect. Blocked by: Link already deleted (status=3). The short link stops redirecting; Rebrandly has no route to restore it.',
	},
	'links.deleteOpenGraph': {
		riskLevel: 'destructive',
		description:
			'Remove custom OpenGraph metadata from a link. Social previews will revert to destination page metadata. Blocked by: Link deleted (status=3); Revoked workspace.',
	},
	'links.detachApp': {
		riskLevel: 'destructive',
		description: 'Detach an app from a link.',
	},
	'links.detachScript': {
		riskLevel: 'destructive',
		description:
			'Remove a script from a link. Blocked by: Link deleted (status=3); Revoked workspace.',
	},
	'links.get': {
		riskLevel: 'read',
		description: 'Get single link details by ID.',
	},
	'links.getApp': {
		riskLevel: 'read',
		description: 'Get details of a specific app attached to a link.',
	},
	'links.getOpenGraph': {
		riskLevel: 'read',
		description:
			'Get OpenGraph metadata for a link (title, description, image). Used for social media preview customization. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only.',
	},
	'links.list': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of links in the specified workspace.',
	},
	'links.listApps': {
		riskLevel: 'read',
		description: 'List apps attached to a link.',
	},
	'links.listScripts': {
		riskLevel: 'read',
		description:
			'List all scripts/pixels attached to a link. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only.',
	},
	'links.listTags': {
		riskLevel: 'read',
		description:
			'List all tags assigned to a link. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only.',
	},
	'links.removeTag': {
		riskLevel: 'write',
		description:
			'Remove a tag assignment from a link. Blocked by: Link deleted (status=3); Revoked workspace.',
	},
	'links.search': {
		riskLevel: 'read',
		description:
			"Search for links with advanced filtering by term, domain, tag, and more. Rebrandly's Troubleshooting page says this route takes an OAuth token (Bearer), not the `apikey` header, so an API-key connection may get 401 here: use search.query or the links.list filters instead.",
	},
	'links.searchByBody': {
		riskLevel: 'read',
		description:
			'Search for links with advanced filtering via POST body. Useful when filter parameters are too complex for query strings.',
	},
	'links.setOpenGraph': {
		riskLevel: 'destructive',
		description:
			'Set custom OpenGraph metadata for a link to control social media previews. Feature: `links.opengraph`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic or Gallery workspaces only. Replaces the preview (title, description, image) every share of the live link shows.',
	},
	'links.toggleFavourite': {
		riskLevel: 'write',
		description:
			'Mark or unmark a link as favourite for quick access. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic workspaces only.',
	},
	'links.update': {
		riskLevel: 'destructive',
		description:
			"Update link properties. Blocked by: Link with status=3 (deleted); Revoked workspace; Revoked domain (if changing domain); Link type change (cannot change link types). `destination` and `title` are both required and both set as sent, as Rebrandly's guide and SDK send them: read the link with links.get first and pass the current value of a field you keep. A new `destination` sends every visitor of the live link somewhere else.",
	},
	'plans.count': {
		riskLevel: 'read',
		description:
			'Get the total number of available subscription plans. Note: This endpoint does not require authentication.',
	},
	'plans.get': {
		riskLevel: 'read',
		description:
			'Get one Rebrandly plan by id: its name, description, price and features.',
	},
	'plans.list': {
		riskLevel: 'read',
		description:
			'List available subscription plans. Note: This endpoint does not require authentication.',
	},
	'plans.listFeatures': {
		riskLevel: 'read',
		description:
			'Get the resolved feature set for a plan: standard features merged with any plan-specific overrides. Note: This endpoint does not require authentication.',
	},
	'reports.countExecutions': {
		riskLevel: 'read',
		description: 'Count Template Executions.',
	},
	'reports.countTemplates': {
		riskLevel: 'read',
		description:
			'Get count of report templates in the workspace. Requires: Workspace access.',
	},
	'reports.deleteTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a report template and deactivate its schedule. Requires:.',
	},
	'reports.getSchedule': {
		riskLevel: 'read',
		description: 'Get the schedule configuration for a report template.',
	},
	'reports.getTemplate': {
		riskLevel: 'read',
		description:
			'Get details of a specific report template. Requires: Workspace access.',
	},
	'reports.listExecutions': {
		riskLevel: 'read',
		description: 'List all executions for a report template.',
	},
	'reports.listResults': {
		riskLevel: 'read',
		description: 'List all report execution results in the workspace.',
	},
	'reports.listTemplates': {
		riskLevel: 'read',
		description:
			'List all report templates in the workspace. Requires: Workspace access.',
	},
	'reports.pauseSchedule': {
		riskLevel: 'write',
		description: 'Pause a report schedule.',
	},
	'reports.resumeSchedule': {
		riskLevel: 'destructive',
		description:
			"Resume a paused report schedule. Feature Required: `reports.custom`. The schedule runs the report on its own again and emails it to the template's subscribers each time.",
	},
	'reports.runSchedule': {
		riskLevel: 'destructive',
		description:
			'Manually trigger a scheduled report execution. Feature Required: `reports.custom`. Runs the scheduled report now and delivers it to its recipients.',
	},
	'reports.setSchedule': {
		riskLevel: 'destructive',
		description:
			"Create or update the schedule for a report template. Feature Required: `reports.custom`. An active schedule runs the report on its own and emails it to the template's subscribers each time.",
	},
	'scripts.count': {
		riskLevel: 'read',
		description: 'Get total count of scripts in the workspace.',
	},
	'scripts.countLinks': {
		riskLevel: 'read',
		description: 'Count links that use a specific script.',
	},
	'scripts.create': {
		riskLevel: 'write',
		description:
			'Create a new tracking script/pixel in the workspace. Feature: `links.scripts`.',
	},
	'scripts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a script and remove it from all associated links. Removes the retargeting script from every link it is attached to.',
	},
	'scripts.get': {
		riskLevel: 'read',
		description: 'Get details of a specific script by ID.',
	},
	'scripts.list': {
		riskLevel: 'read',
		description: 'List all tracking scripts/pixels in the workspace.',
	},
	'scripts.listLinks': {
		riskLevel: 'read',
		description: 'List links that use a specific script.',
	},
	'scripts.update': {
		riskLevel: 'destructive',
		description:
			'Update script properties. Feature: `links.scripts`. Changes the code that fires for every visitor of each link the script is attached to.',
	},
	'search.count': {
		riskLevel: 'read',
		description:
			'Get the count of links and domains matching a search term in the workspace.',
	},
	'search.query': {
		riskLevel: 'read',
		description: 'Search links and domains in the workspace.',
	},
	'tags.count': {
		riskLevel: 'read',
		description: 'Get total count of tags in the workspace.',
	},
	'tags.countLinks': {
		riskLevel: 'read',
		description: 'Count links associated with a specific tag.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a new tag in the workspace for categorizing links. Feature: `links.tags`.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a tag and remove it from all associated links. Removes the tag from every link that has it.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Get details of a specific tag by ID.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List all tags in the workspace with optional filtering by name.',
	},
	'tags.listLinks': {
		riskLevel: 'read',
		description: 'List all links associated with a specific tag.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update tag properties (name, color). Feature: `links.tags`.',
	},
	'workspaces.count': {
		riskLevel: 'read',
		description: 'Get total count of workspaces matching filters.',
	},
	'workspaces.countDomains': {
		riskLevel: 'read',
		description: 'Count Workspace Domains.',
	},
	'workspaces.countInvites': {
		riskLevel: 'read',
		description: 'Count invites for a workspace filtered by status.',
	},
	'workspaces.countTeammates': {
		riskLevel: 'read',
		description: 'Count teammates in a workspace.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'Create a new workspace. Feature Flags: `links.expiration`: Required if expiration.ttl provided; `links.extended`: Required if type is "extended".',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete workspace (if owner) or leave workspace (if non-owner). Behavior: If owner: Deletes entire workspace (soft delete if `trash=true`); If non-owner: Detaches user as teammate from workspace. For the owner it deletes the workspace and its links: `trash=true` moves it to the trash (a soft delete); without it the delete is permanent. For a teammate it leaves the workspace.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Get single workspace details with click/session statistics.',
	},
	'workspaces.getConversionTracking': {
		riskLevel: 'read',
		description:
			'Get conversion tracking configuration for a workspace. Requires Feature: `extra.conversion_tracking`. Returns the current conversion tracking settings. If conversion tracking has not been configured for this workspace, returns the default disabled state.',
	},
	'workspaces.getDomain': {
		riskLevel: 'read',
		description: 'Get Workspace Domain.',
	},
	'workspaces.getFeatures': {
		riskLevel: 'read',
		description:
			"List features available to the workspace owner's account. Includes standard features, profile features, and revoked features.",
	},
	'workspaces.getTeammate': {
		riskLevel: 'read',
		description: 'Get details of a specific teammate in a workspace.',
	},
	'workspaces.invite': {
		riskLevel: 'destructive',
		description:
			'Send invites to multiple users for a workspace. Limits: 100 invites per day. Emails an invitation to each address (Rebrandly allows 100 invites a day).',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List workspaces the authenticated user has access to.',
	},
	'workspaces.listDomains': {
		riskLevel: 'read',
		description: 'List all domains available in the workspace.',
	},
	'workspaces.listInvites': {
		riskLevel: 'read',
		description: 'List all pending invites for the workspace.',
	},
	'workspaces.listTeammates': {
		riskLevel: 'read',
		description:
			'List all teammates in a workspace with their roles and account info.',
	},
	'workspaces.removeTeammate': {
		riskLevel: 'destructive',
		description:
			"Remove a teammate from the workspace. Blocked by: Workspace revoked. Takes the person's access to the workspace away.",
	},
	'workspaces.removeTtl': {
		riskLevel: 'write',
		description:
			'Remove the default TTL (time-to-live) setting from a workspace. Blocked by: Workspace revoked.',
	},
	'workspaces.setTeammate': {
		riskLevel: 'destructive',
		description:
			"Add a new teammate to workspace or update existing teammate's role. Blocked by: Workspace revoked. Adds a person to the workspace or changes their role.",
	},
	'workspaces.shareDomain': {
		riskLevel: 'destructive',
		description:
			'Add a domain to the workspace so it can be used for creating links. Restrictions: System domains cannot be added to extended workspaces. Lets the workspace create links on the domain.',
	},
	'workspaces.unshareDomain': {
		riskLevel: 'destructive',
		description:
			'Remove a domain from the workspace. The workspace can no longer create links on the domain.',
	},
	'workspaces.update': {
		riskLevel: 'destructive',
		description:
			"Update workspace details. Blocked by: Workspace revoked. `expiration.ttl` (seconds) sets the workspace's default link lifetime: links created in it from then on, by anyone, stop redirecting after that time (workspaces.removeTtl clears it).",
	},
	'workspaces.updateConversionTracking': {
		riskLevel: 'destructive',
		description:
			'Enable or disable conversion tracking and configure the attribution window for a workspace. Requires Feature: `extra.conversion_tracking`. Behavior: When `enabled=true`: Activates conversion tracking. If `attributionWindow` is not provided, defaults to 30 days; When `enabled=false`: Disables conversion tracking. The `attributionWindow` is preserved (from body if provided, otherwise from the previous DB value, otherwise `null`). Turning it on adds `rbly_click_id` to the destination URL of every link in the workspace on each click; turning it off stops conversion attribution for all of them.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof rebrandlyEndpointsNested
>;
