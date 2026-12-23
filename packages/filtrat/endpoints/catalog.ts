// Generated with endpoints/operation-types.ts from Filtrat's OpenAPI spec:
// one entry per operation in filtrat-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { filtratSchemaEntry } from './openapi-schema';
import { createFiltratOperation as op } from './operations';

export const filtratEndpointsNested = {
	activityWatchers: {
		cancel: op('activityWatchers.cancel'),
		create: op('activityWatchers.create'),
		delete: op('activityWatchers.delete'),
		list: op('activityWatchers.list'),
		listPosts: op('activityWatchers.listPosts'),
		pause: op('activityWatchers.pause'),
		refresh: op('activityWatchers.refresh'),
		resume: op('activityWatchers.resume'),
	},
	aiSettings: {
		deleteConfig: op('aiSettings.deleteConfig'),
		getConfig: op('aiSettings.getConfig'),
		getStatus: op('aiSettings.getStatus'),
		getUsage: op('aiSettings.getUsage'),
		listProviders: op('aiSettings.listProviders'),
	},
	apiKeys: {
		delete: op('apiKeys.delete'),
		list: op('apiKeys.list'),
	},
	billing: {
		getStatus: op('billing.getStatus'),
		listLedger: op('billing.listLedger'),
	},
	captureJobs: {
		cancel: op('captureJobs.cancel'),
		create: op('captureJobs.create'),
		get: op('captureJobs.get'),
		list: op('captureJobs.list'),
		pause: op('captureJobs.pause'),
		resume: op('captureJobs.resume'),
		retry: op('captureJobs.retry'),
	},
	companies: {
		findProfile: op('companies.findProfile'),
		resolve: op('companies.resolve'),
	},
	companyLists: {
		addCompanies: op('companyLists.addCompanies'),
		companyLookupEstimate: op('companyLists.companyLookupEstimate'),
		create: op('companyLists.create'),
		delete: op('companyLists.delete'),
		deleteCompanies: op('companyLists.deleteCompanies'),
		enrich: op('companyLists.enrich'),
		findDecisionMakers: op('companyLists.findDecisionMakers'),
		get: op('companyLists.get'),
		list: op('companyLists.list'),
		listCompanies: op('companyLists.listCompanies'),
		saveDmLeads: op('companyLists.saveDmLeads'),
		startEnrich: op('companyLists.startEnrich'),
		update: op('companyLists.update'),
	},
	credits: {
		getBalance: op('credits.getBalance'),
		getRateCard: op('credits.getRateCard'),
	},
	customColumns: {
		create: op('customColumns.create'),
		delete: op('customColumns.delete'),
		get: op('customColumns.get'),
		list: op('customColumns.list'),
		replace: op('customColumns.replace'),
	},
	domains: {
		exportCsv: op('domains.exportCsv'),
		inspect: op('domains.inspect'),
		inspectBatch: op('domains.inspectBatch'),
		listHistory: op('domains.listHistory'),
		lookup: op('domains.lookup'),
	},
	emails: {
		find: op('emails.find'),
		findByProfile: op('emails.findByProfile'),
		verify: op('emails.verify'),
	},
	enrichmentJobs: {
		cancel: op('enrichmentJobs.cancel'),
		create: op('enrichmentJobs.create'),
		estimate: op('enrichmentJobs.estimate'),
		get: op('enrichmentJobs.get'),
	},
	eventWatchers: {
		cancel: op('eventWatchers.cancel'),
		create: op('eventWatchers.create'),
		delete: op('eventWatchers.delete'),
		list: op('eventWatchers.list'),
		pause: op('eventWatchers.pause'),
		refresh: op('eventWatchers.refresh'),
		resume: op('eventWatchers.resume'),
	},
	exclusions: {
		check: op('exclusions.check'),
		delete: op('exclusions.delete'),
		list: op('exclusions.list'),
		listEntries: op('exclusions.listEntries'),
		update: op('exclusions.update'),
		upload: op('exclusions.upload'),
	},
	finderJobs: {
		delete: op('finderJobs.delete'),
		exportCsv: op('finderJobs.exportCsv'),
		get: op('finderJobs.get'),
		list: op('finderJobs.list'),
		listRows: op('finderJobs.listRows'),
		previewRefind: op('finderJobs.previewRefind'),
		reFind: op('finderJobs.reFind'),
		resume: op('finderJobs.resume'),
		retryRow: op('finderJobs.retryRow'),
		startFromFile: op('finderJobs.startFromFile'),
		startFromList: op('finderJobs.startFromList'),
		stop: op('finderJobs.stop'),
	},
	groupWatchers: {
		cancel: op('groupWatchers.cancel'),
		create: op('groupWatchers.create'),
		delete: op('groupWatchers.delete'),
		list: op('groupWatchers.list'),
		listPosts: op('groupWatchers.listPosts'),
		pause: op('groupWatchers.pause'),
		refresh: op('groupWatchers.refresh'),
		resume: op('groupWatchers.resume'),
	},
	icps: {
		cancelScoreJobs: op('icps.cancelScoreJobs'),
		clearScores: op('icps.clearScores'),
		create: op('icps.create'),
		delete: op('icps.delete'),
		estimateScore: op('icps.estimateScore'),
		getTest: op('icps.getTest'),
		list: op('icps.list'),
		listAll: op('icps.listAll'),
		listScoreJobs: op('icps.listScoreJobs'),
		replace: op('icps.replace'),
		resumeScoreJobs: op('icps.resumeScoreJobs'),
		score: op('icps.score'),
		scoreRow: op('icps.scoreRow'),
		test: op('icps.test'),
	},
	leadImports: {
		cancel: op('leadImports.cancel'),
		estimateFile: op('leadImports.estimateFile'),
		getProgress: op('leadImports.getProgress'),
		pause: op('leadImports.pause'),
		previewFile: op('leadImports.previewFile'),
		resume: op('leadImports.resume'),
		startFromFile: op('leadImports.startFromFile'),
		startFromRows: op('leadImports.startFromRows'),
	},
	leadLists: {
		addLeads: op('leadLists.addLeads'),
		create: op('leadLists.create'),
		delete: op('leadLists.delete'),
		deleteLeads: op('leadLists.deleteLeads'),
		exportCsv: op('leadLists.exportCsv'),
		findEmails: op('leadLists.findEmails'),
		get: op('leadLists.get'),
		getFindEmails: op('leadLists.getFindEmails'),
		list: op('leadLists.list'),
		listLeads: op('leadLists.listLeads'),
		update: op('leadLists.update'),
	},
	leads: {
		listAlsoIn: op('leads.listAlsoIn'),
		update: op('leads.update'),
	},
	linkedin: {
		getCompany: op('linkedin.getCompany'),
		getProfile: op('linkedin.getProfile'),
		getUsage: op('linkedin.getUsage'),
		listAccounts: op('linkedin.listAccounts'),
		listEventAttendees: op('linkedin.listEventAttendees'),
		listPostEngagers: op('linkedin.listPostEngagers'),
	},
	linkedinSearch: {
		companies: op('linkedinSearch.companies'),
		events: op('linkedinSearch.events'),
		groups: op('linkedinSearch.groups'),
		jobs: op('linkedinSearch.jobs'),
		listFilterValues: op('linkedinSearch.listFilterValues'),
		people: op('linkedinSearch.people'),
		posts: op('linkedinSearch.posts'),
	},
	monitors: {
		captureAuthors: op('monitors.captureAuthors'),
		captureCompanies: op('monitors.captureCompanies'),
		create: op('monitors.create'),
		createKeyword: op('monitors.createKeyword'),
		createMany: op('monitors.createMany'),
		delete: op('monitors.delete'),
		get: op('monitors.get'),
		list: op('monitors.list'),
		listPosts: op('monitors.listPosts'),
		refresh: op('monitors.refresh'),
		update: op('monitors.update'),
	},
	personas: {
		list: op('personas.list'),
	},
	postWatchers: {
		cancel: op('postWatchers.cancel'),
		create: op('postWatchers.create'),
		delete: op('postWatchers.delete'),
		list: op('postWatchers.list'),
		pause: op('postWatchers.pause'),
		refresh: op('postWatchers.refresh'),
		resume: op('postWatchers.resume'),
	},
	profileJobs: {
		changeStatus: op('profileJobs.changeStatus'),
		exportCsv: op('profileJobs.exportCsv'),
		get: op('profileJobs.get'),
		list: op('profileJobs.list'),
		listRows: op('profileJobs.listRows'),
		preview: op('profileJobs.preview'),
		saveToList: op('profileJobs.saveToList'),
		startFromFile: op('profileJobs.startFromFile'),
		startFromList: op('profileJobs.startFromList'),
	},
	profiles: {
		findByEmail: op('profiles.findByEmail'),
	},
	signalTopics: {
		create: op('signalTopics.create'),
		delete: op('signalTopics.delete'),
		list: op('signalTopics.list'),
		update: op('signalTopics.update'),
	},
	usage: {
		listHistory: op('usage.listHistory'),
	},
	verificationJobs: {
		delete: op('verificationJobs.delete'),
		exportCsv: op('verificationJobs.exportCsv'),
		get: op('verificationJobs.get'),
		list: op('verificationJobs.list'),
		listRows: op('verificationJobs.listRows'),
		previewReverification: op('verificationJobs.previewReverification'),
		reVerify: op('verificationJobs.reVerify'),
		resolveCatchalls: op('verificationJobs.resolveCatchalls'),
		resumeResolve: op('verificationJobs.resumeResolve'),
		startFromFile: op('verificationJobs.startFromFile'),
		startFromList: op('verificationJobs.startFromList'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listDeliveries: op('webhooks.listDeliveries'),
		resendDelivery: op('webhooks.resendDelivery'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
	workspaces: {
		archive: op('workspaces.archive'),
		create: op('workspaces.create'),
		getSpend: op('workspaces.getSpend'),
		list: op('workspaces.list'),
		move: op('workspaces.move'),
		restore: op('workspaces.restore'),
		scopeLinkedinAccounts: op('workspaces.scopeLinkedinAccounts'),
		update: op('workspaces.update'),
	},
} as const;

export const filtratEndpointSchemas = {
	'activityWatchers.cancel': filtratSchemaEntry('activityWatchers.cancel'),
	'activityWatchers.create': filtratSchemaEntry('activityWatchers.create'),
	'activityWatchers.delete': filtratSchemaEntry('activityWatchers.delete'),
	'activityWatchers.list': filtratSchemaEntry('activityWatchers.list'),
	'activityWatchers.listPosts': filtratSchemaEntry(
		'activityWatchers.listPosts',
	),
	'activityWatchers.pause': filtratSchemaEntry('activityWatchers.pause'),
	'activityWatchers.refresh': filtratSchemaEntry('activityWatchers.refresh'),
	'activityWatchers.resume': filtratSchemaEntry('activityWatchers.resume'),
	'aiSettings.deleteConfig': filtratSchemaEntry('aiSettings.deleteConfig'),
	'aiSettings.getConfig': filtratSchemaEntry('aiSettings.getConfig'),
	'aiSettings.getStatus': filtratSchemaEntry('aiSettings.getStatus'),
	'aiSettings.getUsage': filtratSchemaEntry('aiSettings.getUsage'),
	'aiSettings.listProviders': filtratSchemaEntry('aiSettings.listProviders'),
	'apiKeys.delete': filtratSchemaEntry('apiKeys.delete'),
	'apiKeys.list': filtratSchemaEntry('apiKeys.list'),
	'billing.getStatus': filtratSchemaEntry('billing.getStatus'),
	'billing.listLedger': filtratSchemaEntry('billing.listLedger'),
	'captureJobs.cancel': filtratSchemaEntry('captureJobs.cancel'),
	'captureJobs.create': filtratSchemaEntry('captureJobs.create'),
	'captureJobs.get': filtratSchemaEntry('captureJobs.get'),
	'captureJobs.list': filtratSchemaEntry('captureJobs.list'),
	'captureJobs.pause': filtratSchemaEntry('captureJobs.pause'),
	'captureJobs.resume': filtratSchemaEntry('captureJobs.resume'),
	'captureJobs.retry': filtratSchemaEntry('captureJobs.retry'),
	'companies.findProfile': filtratSchemaEntry('companies.findProfile'),
	'companies.resolve': filtratSchemaEntry('companies.resolve'),
	'companyLists.addCompanies': filtratSchemaEntry('companyLists.addCompanies'),
	'companyLists.companyLookupEstimate': filtratSchemaEntry(
		'companyLists.companyLookupEstimate',
	),
	'companyLists.create': filtratSchemaEntry('companyLists.create'),
	'companyLists.delete': filtratSchemaEntry('companyLists.delete'),
	'companyLists.deleteCompanies': filtratSchemaEntry(
		'companyLists.deleteCompanies',
	),
	'companyLists.enrich': filtratSchemaEntry('companyLists.enrich'),
	'companyLists.findDecisionMakers': filtratSchemaEntry(
		'companyLists.findDecisionMakers',
	),
	'companyLists.get': filtratSchemaEntry('companyLists.get'),
	'companyLists.list': filtratSchemaEntry('companyLists.list'),
	'companyLists.listCompanies': filtratSchemaEntry(
		'companyLists.listCompanies',
	),
	'companyLists.saveDmLeads': filtratSchemaEntry('companyLists.saveDmLeads'),
	'companyLists.startEnrich': filtratSchemaEntry('companyLists.startEnrich'),
	'companyLists.update': filtratSchemaEntry('companyLists.update'),
	'credits.getBalance': filtratSchemaEntry('credits.getBalance'),
	'credits.getRateCard': filtratSchemaEntry('credits.getRateCard'),
	'customColumns.create': filtratSchemaEntry('customColumns.create'),
	'customColumns.delete': filtratSchemaEntry('customColumns.delete'),
	'customColumns.get': filtratSchemaEntry('customColumns.get'),
	'customColumns.list': filtratSchemaEntry('customColumns.list'),
	'customColumns.replace': filtratSchemaEntry('customColumns.replace'),
	'domains.exportCsv': filtratSchemaEntry('domains.exportCsv'),
	'domains.inspect': filtratSchemaEntry('domains.inspect'),
	'domains.inspectBatch': filtratSchemaEntry('domains.inspectBatch'),
	'domains.listHistory': filtratSchemaEntry('domains.listHistory'),
	'domains.lookup': filtratSchemaEntry('domains.lookup'),
	'emails.find': filtratSchemaEntry('emails.find'),
	'emails.findByProfile': filtratSchemaEntry('emails.findByProfile'),
	'emails.verify': filtratSchemaEntry('emails.verify'),
	'enrichmentJobs.cancel': filtratSchemaEntry('enrichmentJobs.cancel'),
	'enrichmentJobs.create': filtratSchemaEntry('enrichmentJobs.create'),
	'enrichmentJobs.estimate': filtratSchemaEntry('enrichmentJobs.estimate'),
	'enrichmentJobs.get': filtratSchemaEntry('enrichmentJobs.get'),
	'eventWatchers.cancel': filtratSchemaEntry('eventWatchers.cancel'),
	'eventWatchers.create': filtratSchemaEntry('eventWatchers.create'),
	'eventWatchers.delete': filtratSchemaEntry('eventWatchers.delete'),
	'eventWatchers.list': filtratSchemaEntry('eventWatchers.list'),
	'eventWatchers.pause': filtratSchemaEntry('eventWatchers.pause'),
	'eventWatchers.refresh': filtratSchemaEntry('eventWatchers.refresh'),
	'eventWatchers.resume': filtratSchemaEntry('eventWatchers.resume'),
	'exclusions.check': filtratSchemaEntry('exclusions.check'),
	'exclusions.delete': filtratSchemaEntry('exclusions.delete'),
	'exclusions.list': filtratSchemaEntry('exclusions.list'),
	'exclusions.listEntries': filtratSchemaEntry('exclusions.listEntries'),
	'exclusions.update': filtratSchemaEntry('exclusions.update'),
	'exclusions.upload': filtratSchemaEntry('exclusions.upload'),
	'finderJobs.delete': filtratSchemaEntry('finderJobs.delete'),
	'finderJobs.exportCsv': filtratSchemaEntry('finderJobs.exportCsv'),
	'finderJobs.get': filtratSchemaEntry('finderJobs.get'),
	'finderJobs.list': filtratSchemaEntry('finderJobs.list'),
	'finderJobs.listRows': filtratSchemaEntry('finderJobs.listRows'),
	'finderJobs.previewRefind': filtratSchemaEntry('finderJobs.previewRefind'),
	'finderJobs.reFind': filtratSchemaEntry('finderJobs.reFind'),
	'finderJobs.resume': filtratSchemaEntry('finderJobs.resume'),
	'finderJobs.retryRow': filtratSchemaEntry('finderJobs.retryRow'),
	'finderJobs.startFromFile': filtratSchemaEntry('finderJobs.startFromFile'),
	'finderJobs.startFromList': filtratSchemaEntry('finderJobs.startFromList'),
	'finderJobs.stop': filtratSchemaEntry('finderJobs.stop'),
	'groupWatchers.cancel': filtratSchemaEntry('groupWatchers.cancel'),
	'groupWatchers.create': filtratSchemaEntry('groupWatchers.create'),
	'groupWatchers.delete': filtratSchemaEntry('groupWatchers.delete'),
	'groupWatchers.list': filtratSchemaEntry('groupWatchers.list'),
	'groupWatchers.listPosts': filtratSchemaEntry('groupWatchers.listPosts'),
	'groupWatchers.pause': filtratSchemaEntry('groupWatchers.pause'),
	'groupWatchers.refresh': filtratSchemaEntry('groupWatchers.refresh'),
	'groupWatchers.resume': filtratSchemaEntry('groupWatchers.resume'),
	'icps.cancelScoreJobs': filtratSchemaEntry('icps.cancelScoreJobs'),
	'icps.clearScores': filtratSchemaEntry('icps.clearScores'),
	'icps.create': filtratSchemaEntry('icps.create'),
	'icps.delete': filtratSchemaEntry('icps.delete'),
	'icps.estimateScore': filtratSchemaEntry('icps.estimateScore'),
	'icps.getTest': filtratSchemaEntry('icps.getTest'),
	'icps.list': filtratSchemaEntry('icps.list'),
	'icps.listAll': filtratSchemaEntry('icps.listAll'),
	'icps.listScoreJobs': filtratSchemaEntry('icps.listScoreJobs'),
	'icps.replace': filtratSchemaEntry('icps.replace'),
	'icps.resumeScoreJobs': filtratSchemaEntry('icps.resumeScoreJobs'),
	'icps.score': filtratSchemaEntry('icps.score'),
	'icps.scoreRow': filtratSchemaEntry('icps.scoreRow'),
	'icps.test': filtratSchemaEntry('icps.test'),
	'leadImports.cancel': filtratSchemaEntry('leadImports.cancel'),
	'leadImports.estimateFile': filtratSchemaEntry('leadImports.estimateFile'),
	'leadImports.getProgress': filtratSchemaEntry('leadImports.getProgress'),
	'leadImports.pause': filtratSchemaEntry('leadImports.pause'),
	'leadImports.previewFile': filtratSchemaEntry('leadImports.previewFile'),
	'leadImports.resume': filtratSchemaEntry('leadImports.resume'),
	'leadImports.startFromFile': filtratSchemaEntry('leadImports.startFromFile'),
	'leadImports.startFromRows': filtratSchemaEntry('leadImports.startFromRows'),
	'leadLists.addLeads': filtratSchemaEntry('leadLists.addLeads'),
	'leadLists.create': filtratSchemaEntry('leadLists.create'),
	'leadLists.delete': filtratSchemaEntry('leadLists.delete'),
	'leadLists.deleteLeads': filtratSchemaEntry('leadLists.deleteLeads'),
	'leadLists.exportCsv': filtratSchemaEntry('leadLists.exportCsv'),
	'leadLists.findEmails': filtratSchemaEntry('leadLists.findEmails'),
	'leadLists.get': filtratSchemaEntry('leadLists.get'),
	'leadLists.getFindEmails': filtratSchemaEntry('leadLists.getFindEmails'),
	'leadLists.list': filtratSchemaEntry('leadLists.list'),
	'leadLists.listLeads': filtratSchemaEntry('leadLists.listLeads'),
	'leadLists.update': filtratSchemaEntry('leadLists.update'),
	'leads.listAlsoIn': filtratSchemaEntry('leads.listAlsoIn'),
	'leads.update': filtratSchemaEntry('leads.update'),
	'linkedin.getCompany': filtratSchemaEntry('linkedin.getCompany'),
	'linkedin.getProfile': filtratSchemaEntry('linkedin.getProfile'),
	'linkedin.getUsage': filtratSchemaEntry('linkedin.getUsage'),
	'linkedin.listAccounts': filtratSchemaEntry('linkedin.listAccounts'),
	'linkedin.listEventAttendees': filtratSchemaEntry(
		'linkedin.listEventAttendees',
	),
	'linkedin.listPostEngagers': filtratSchemaEntry('linkedin.listPostEngagers'),
	'linkedinSearch.companies': filtratSchemaEntry('linkedinSearch.companies'),
	'linkedinSearch.events': filtratSchemaEntry('linkedinSearch.events'),
	'linkedinSearch.groups': filtratSchemaEntry('linkedinSearch.groups'),
	'linkedinSearch.jobs': filtratSchemaEntry('linkedinSearch.jobs'),
	'linkedinSearch.listFilterValues': filtratSchemaEntry(
		'linkedinSearch.listFilterValues',
	),
	'linkedinSearch.people': filtratSchemaEntry('linkedinSearch.people'),
	'linkedinSearch.posts': filtratSchemaEntry('linkedinSearch.posts'),
	'monitors.captureAuthors': filtratSchemaEntry('monitors.captureAuthors'),
	'monitors.captureCompanies': filtratSchemaEntry('monitors.captureCompanies'),
	'monitors.create': filtratSchemaEntry('monitors.create'),
	'monitors.createKeyword': filtratSchemaEntry('monitors.createKeyword'),
	'monitors.createMany': filtratSchemaEntry('monitors.createMany'),
	'monitors.delete': filtratSchemaEntry('monitors.delete'),
	'monitors.get': filtratSchemaEntry('monitors.get'),
	'monitors.list': filtratSchemaEntry('monitors.list'),
	'monitors.listPosts': filtratSchemaEntry('monitors.listPosts'),
	'monitors.refresh': filtratSchemaEntry('monitors.refresh'),
	'monitors.update': filtratSchemaEntry('monitors.update'),
	'personas.list': filtratSchemaEntry('personas.list'),
	'postWatchers.cancel': filtratSchemaEntry('postWatchers.cancel'),
	'postWatchers.create': filtratSchemaEntry('postWatchers.create'),
	'postWatchers.delete': filtratSchemaEntry('postWatchers.delete'),
	'postWatchers.list': filtratSchemaEntry('postWatchers.list'),
	'postWatchers.pause': filtratSchemaEntry('postWatchers.pause'),
	'postWatchers.refresh': filtratSchemaEntry('postWatchers.refresh'),
	'postWatchers.resume': filtratSchemaEntry('postWatchers.resume'),
	'profileJobs.changeStatus': filtratSchemaEntry('profileJobs.changeStatus'),
	'profileJobs.exportCsv': filtratSchemaEntry('profileJobs.exportCsv'),
	'profileJobs.get': filtratSchemaEntry('profileJobs.get'),
	'profileJobs.list': filtratSchemaEntry('profileJobs.list'),
	'profileJobs.listRows': filtratSchemaEntry('profileJobs.listRows'),
	'profileJobs.preview': filtratSchemaEntry('profileJobs.preview'),
	'profileJobs.saveToList': filtratSchemaEntry('profileJobs.saveToList'),
	'profileJobs.startFromFile': filtratSchemaEntry('profileJobs.startFromFile'),
	'profileJobs.startFromList': filtratSchemaEntry('profileJobs.startFromList'),
	'profiles.findByEmail': filtratSchemaEntry('profiles.findByEmail'),
	'signalTopics.create': filtratSchemaEntry('signalTopics.create'),
	'signalTopics.delete': filtratSchemaEntry('signalTopics.delete'),
	'signalTopics.list': filtratSchemaEntry('signalTopics.list'),
	'signalTopics.update': filtratSchemaEntry('signalTopics.update'),
	'usage.listHistory': filtratSchemaEntry('usage.listHistory'),
	'verificationJobs.delete': filtratSchemaEntry('verificationJobs.delete'),
	'verificationJobs.exportCsv': filtratSchemaEntry(
		'verificationJobs.exportCsv',
	),
	'verificationJobs.get': filtratSchemaEntry('verificationJobs.get'),
	'verificationJobs.list': filtratSchemaEntry('verificationJobs.list'),
	'verificationJobs.listRows': filtratSchemaEntry('verificationJobs.listRows'),
	'verificationJobs.previewReverification': filtratSchemaEntry(
		'verificationJobs.previewReverification',
	),
	'verificationJobs.reVerify': filtratSchemaEntry('verificationJobs.reVerify'),
	'verificationJobs.resolveCatchalls': filtratSchemaEntry(
		'verificationJobs.resolveCatchalls',
	),
	'verificationJobs.resumeResolve': filtratSchemaEntry(
		'verificationJobs.resumeResolve',
	),
	'verificationJobs.startFromFile': filtratSchemaEntry(
		'verificationJobs.startFromFile',
	),
	'verificationJobs.startFromList': filtratSchemaEntry(
		'verificationJobs.startFromList',
	),
	'webhooks.delete': filtratSchemaEntry('webhooks.delete'),
	'webhooks.get': filtratSchemaEntry('webhooks.get'),
	'webhooks.list': filtratSchemaEntry('webhooks.list'),
	'webhooks.listDeliveries': filtratSchemaEntry('webhooks.listDeliveries'),
	'webhooks.resendDelivery': filtratSchemaEntry('webhooks.resendDelivery'),
	'webhooks.test': filtratSchemaEntry('webhooks.test'),
	'webhooks.update': filtratSchemaEntry('webhooks.update'),
	'workspaces.archive': filtratSchemaEntry('workspaces.archive'),
	'workspaces.create': filtratSchemaEntry('workspaces.create'),
	'workspaces.getSpend': filtratSchemaEntry('workspaces.getSpend'),
	'workspaces.list': filtratSchemaEntry('workspaces.list'),
	'workspaces.move': filtratSchemaEntry('workspaces.move'),
	'workspaces.restore': filtratSchemaEntry('workspaces.restore'),
	'workspaces.scopeLinkedinAccounts': filtratSchemaEntry(
		'workspaces.scopeLinkedinAccounts',
	),
	'workspaces.update': filtratSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof filtratEndpointsNested>;

export const filtratEndpointMeta = {
	'activityWatchers.cancel': {
		riskLevel: 'destructive',
		description: 'Stop an activity watcher in the selected Filtrat workspace.',
	},
	'activityWatchers.create': {
		riskLevel: 'destructive',
		description:
			'Follows what a person comments on and reacts to; optionally adds the authors of those posts to a lead list.',
	},
	'activityWatchers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an activity watcher in the selected Filtrat workspace.',
	},
	'activityWatchers.list': {
		riskLevel: 'read',
		description: 'List activity watchers in the selected Filtrat workspace.',
	},
	'activityWatchers.listPosts': {
		riskLevel: 'read',
		description:
			"Get an activity watcher's posts in the selected Filtrat workspace.",
	},
	'activityWatchers.pause': {
		riskLevel: 'destructive',
		description: 'Pause an activity watcher in the selected Filtrat workspace.',
	},
	'activityWatchers.refresh': {
		riskLevel: 'destructive',
		description:
			'Check an activity watcher now in the selected Filtrat workspace.',
	},
	'activityWatchers.resume': {
		riskLevel: 'destructive',
		description:
			'Resume an activity watcher in the selected Filtrat workspace.',
	},
	'aiSettings.deleteConfig': {
		riskLevel: 'destructive',
		description:
			"Switches back to filtrat's AI. Rate limit: 10 requests a minute.",
	},
	'aiSettings.getConfig': {
		riskLevel: 'read',
		description:
			"Whether AI features use filtrat's AI or your own key, and which model. Rate limit: 10 requests a minute.",
	},
	'aiSettings.getStatus': {
		riskLevel: 'read',
		description: 'Rate limit: 10 requests a minute.',
	},
	'aiSettings.getUsage': {
		riskLevel: 'read',
		description:
			'Your AI calls and spend by feature. Rate limit: 10 requests a minute.',
	},
	'aiSettings.listProviders': {
		riskLevel: 'read',
		description:
			'The AI providers and models you can use with your own key. Rate limit: 10 requests a minute.',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		description: 'Rate limit: 10 requests a minute.',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description: 'Rate limit: 10 requests a minute.',
	},
	'billing.getStatus': {
		riskLevel: 'read',
		description: 'Rate limit: 30 requests a minute.',
	},
	'billing.listLedger': {
		riskLevel: 'read',
		description: 'Rate limit: 30 requests a minute.',
	},
	'captureJobs.cancel': {
		riskLevel: 'destructive',
		description: 'Stops it; leads already saved stay in the list.',
	},
	'captureJobs.create': {
		riskLevel: 'destructive',
		description:
			"Saves up to `requested_count` people from a Sales Navigator search (`search_url`), or the engagers of a post or event (`source_type` `post` / `event` with its URL), into a lead list (`list_id`, or `list_name` for a new one). Set `find_emails` to find their emails as they arrive. Send a unique `idempotency_key` so a retried request doesn't start a second capture. Rate limit: 5 requests a minute.",
	},
	'captureJobs.get': {
		riskLevel: 'read',
		description:
			'Status and progress: people found, saved, skipped and emails found.',
	},
	'captureJobs.list': {
		riskLevel: 'read',
		description: 'Your captures, newest first.',
	},
	'captureJobs.pause': {
		riskLevel: 'destructive',
		description: 'Pause a capture in the selected Filtrat workspace.',
	},
	'captureJobs.resume': {
		riskLevel: 'destructive',
		description: 'Resume a capture in the selected Filtrat workspace.',
	},
	'captureJobs.retry': {
		riskLevel: 'destructive',
		description: 'Starts it again as a new capture.',
	},
	'companies.findProfile': {
		riskLevel: 'read',
		description:
			"A company's LinkedIn page from its `name`, `domain` and/or `linkedin_url`. Add `country` (and `city`) when you know them: they rule out companies of the same name elsewhere. Each candidate's page is read and checked against what you sent (name, website, headquarters). `status` is `matched` (`confidence`: `verified` or `likely`), `possible` (the closest page, which we couldn't fully confirm: `reason` says what's missing, often a country, city or domain to tell namesakes apart) or `not_found` (free; `reason` says why). `company` has the page's `linkedin_url`, `name`, `website`, `domain`, `industry`, `size` (LinkedIn's range: `2-10`, `11-50`, `51-200`, `201-500`, `501-1,000`, `1,001-5,000`, `5,001-10,000`, `10,001+`), `employees_on_linkedin` (when known) and `headquarters`. A page that comes back (matched or possible) costs by how it was found (`matched_by`): 20 credits from your LinkedIn URL, 50 from the domain, 150 by name. A company you were charged for in the last 30 days is free again, and the same request within 30 days answers from the last result (`is_cached: true`) unless you set `fresh`. Takes 1–3 seconds by domain, 5–25 by name; a lookup still running at 25 seconds answers `not_found`, free. Rate limit: 60 requests a minute.",
	},
	'companies.resolve': {
		riskLevel: 'destructive',
		description:
			'Finds the website domain (and basic details) of companies from their names. Rate limit: 10 requests a minute.',
	},
	'companyLists.addCompanies': {
		riskLevel: 'destructive',
		description:
			'Adds companies by name, domain or LinkedIn URL. A company given by its LinkedIn page URL is saved as given (not looked up, free). Domains a search already found are charged at save (5 credits per company filled). Rate limit: 30 requests a minute.',
	},
	'companyLists.companyLookupEstimate': {
		riskLevel: 'read',
		description:
			"Before `find-decision-makers`: how many of the list's companies would be looked up from their LinkedIn page URL (up to 20 credits each) and how many have no LinkedIn page yet. Free; nothing is looked up.",
	},
	'companyLists.create': {
		riskLevel: 'write',
		description: 'Create a company list in the selected Filtrat workspace.',
	},
	'companyLists.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the list and its companies.',
	},
	'companyLists.deleteCompanies': {
		riskLevel: 'destructive',
		description: 'Remove companies in the selected Filtrat workspace.',
	},
	'companyLists.enrich': {
		riskLevel: 'destructive',
		description:
			"Fills missing domains, descriptions, industry and size for the list's companies (5 credits per company filled). Rate limit: 5 requests a minute.",
	},
	'companyLists.findDecisionMakers': {
		riskLevel: 'destructive',
		description:
			"Searches Sales Navigator for people with the given titles, seniority or function at the list's companies, and returns them. Companies with their LinkedIn id are searched free; a company given only by its LinkedIn page URL is looked up first (20 credits per company found, free again for 30 days; see `company-lookup-estimate`); companies with only a website or a name aren't searched (match them in the app first). Pass `lead_list_id` to save them to a lead list, and `find_emails` to find their emails too. Rate limit: 5 requests a minute.",
	},
	'companyLists.get': {
		riskLevel: 'read',
		description: 'Get a company list in the selected Filtrat workspace.',
	},
	'companyLists.list': {
		riskLevel: 'read',
		description: 'List company lists in the selected Filtrat workspace.',
	},
	'companyLists.listCompanies': {
		riskLevel: 'read',
		description:
			"The list's companies, paginated, with their details and ICP scores.",
	},
	'companyLists.saveDmLeads': {
		riskLevel: 'destructive',
		description:
			'Saves decision-makers you picked from `find-decision-makers` to a lead list, optionally finding their emails.',
	},
	'companyLists.startEnrich': {
		riskLevel: 'destructive',
		description: 'Rate limit: 30 requests a minute.',
	},
	'companyLists.update': {
		riskLevel: 'write',
		description: 'Rename a company list in the selected Filtrat workspace.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description: 'Your credits: subscription and pay-as-you-go.',
	},
	'credits.getRateCard': {
		riskLevel: 'read',
		description:
			'Check the Filtrat credit rates, charge conditions, and USD prices for packs and plans. Access through Corsair uses your configured Filtrat connection.',
	},
	'customColumns.create': {
		riskLevel: 'write',
		description:
			'A question answered for each lead or company, with its answer type. Rate limit: 30 requests a minute.',
	},
	'customColumns.delete': {
		riskLevel: 'destructive',
		description: 'Rate limit: 30 requests a minute.',
	},
	'customColumns.get': {
		riskLevel: 'read',
		description: 'Rate limit: 30 requests a minute.',
	},
	'customColumns.list': {
		riskLevel: 'read',
		description:
			'Your AI column definitions. Rate limit: 30 requests a minute.',
	},
	'customColumns.replace': {
		riskLevel: 'write',
		description: 'Rate limit: 30 requests a minute.',
	},
	'domains.exportCsv': {
		riskLevel: 'read',
		description:
			'Download filtered domain inspection history as CSV. Rate limit: 10 requests a minute.',
	},
	'domains.inspect': {
		riskLevel: 'read',
		description:
			"A domain's mail setup: mail provider, catch-all, security gateway. Free. Rate limit: 20 requests a minute.",
	},
	'domains.inspectBatch': {
		riskLevel: 'destructive',
		description: 'Rate limit: 10 requests a minute.',
	},
	'domains.listHistory': {
		riskLevel: 'read',
		description: 'Rate limit: 30 requests a minute.',
	},
	'domains.lookup': {
		riskLevel: 'read',
		description:
			"The pattern a domain's addresses follow (e.g. `first.last`). 15 credits, cached per domain. Rate limit: 10 requests a minute.",
	},
	'emails.find': {
		riskLevel: 'read',
		description:
			"Finds a person's work email from their name and company domain (or website URL). Also pass `company_name` and `linkedin_url` when you have them: they correct a domain that doesn't receive mail and complete a shortened last name. 20 credits when found, 25 when it needed catch-all resolution; not found is free. Answers within 175 seconds. Send an `Idempotency-Key` header to retry safely: a repeat gets the first call's answer (waiting for it while it runs) and is never charged twice. Rate limit: 200 requests a minute.",
	},
	'emails.findByProfile': {
		riskLevel: 'read',
		description:
			"Reads the person's name and current company from their LinkedIn profile, then finds their work email. 10 credits for the profile (free if we can't read it) plus 20 when an email is found. Rate limit: 100 requests a minute.",
	},
	'emails.verify': {
		riskLevel: 'read',
		description:
			"Checks one address against its mail server. Returns `status` (`verified`, `invalid`, `catchall`, `risky`, `unknown`), a confidence score, and the domain's mail setup. Set `resolve_catchall` to resolve a catch-all address to deliverable or bounce (+5 credits, only when it gets a clear answer). 1 credit for a valid or invalid result; unknown is free. Re-checking an address you already checked in the last 180 days is free when we have its result, `resolve_catchall` or not (a catch-all resolved before comes back resolved, for free). Resolving a catch-all for the first time is charged; `skip_cache=true` always runs a fresh, charged check. Answers within 175 seconds. Send an `Idempotency-Key` header to retry safely: a repeat gets the first call's answer (waiting for it while it runs) and is never charged twice. Rate limit: 200 requests a minute.",
	},
	'enrichmentJobs.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a run in the selected Filtrat workspace.',
	},
	'enrichmentJobs.create': {
		riskLevel: 'destructive',
		description:
			"Fills the given columns for a list's leads or companies in the background. Each found value can consume credits. Use enrichmentJobs.estimate to see the cost with your workspace settings. Rate limit: 20 requests a minute.",
	},
	'enrichmentJobs.estimate': {
		riskLevel: 'read',
		description:
			'How many cells a run would fill (filled cells are skipped) and what it would cost. Rate limit: 60 requests a minute.',
	},
	'enrichmentJobs.get': {
		riskLevel: 'read',
		description: 'Get a run in the selected Filtrat workspace.',
	},
	'eventWatchers.cancel': {
		riskLevel: 'destructive',
		description: 'Stop an event watcher in the selected Filtrat workspace.',
	},
	'eventWatchers.create': {
		riskLevel: 'destructive',
		description:
			"Adds an event's attendees to a lead list, now and as new ones join. Attendees are free; people who like, comment on or repost the event's post cost 10 credits each.",
	},
	'eventWatchers.delete': {
		riskLevel: 'destructive',
		description: 'Delete an event watcher in the selected Filtrat workspace.',
	},
	'eventWatchers.list': {
		riskLevel: 'read',
		description: 'List event watchers in the selected Filtrat workspace.',
	},
	'eventWatchers.pause': {
		riskLevel: 'destructive',
		description: 'Pause an event watcher in the selected Filtrat workspace.',
	},
	'eventWatchers.refresh': {
		riskLevel: 'destructive',
		description:
			'Check an event watcher now in the selected Filtrat workspace.',
	},
	'eventWatchers.resume': {
		riskLevel: 'destructive',
		description: 'Resume an event watcher in the selected Filtrat workspace.',
	},
	'exclusions.check': {
		riskLevel: 'read',
		description:
			'Whether a domain, email, company name or LinkedIn URL is on one of your active lists.',
	},
	'exclusions.delete': {
		riskLevel: 'destructive',
		description: 'Delete an exclusion list in the selected Filtrat workspace.',
	},
	'exclusions.list': {
		riskLevel: 'read',
		description: 'List exclusion lists in the selected Filtrat workspace.',
	},
	'exclusions.listEntries': {
		riskLevel: 'read',
		description: "A page of the list's values, searchable.",
	},
	'exclusions.update': {
		riskLevel: 'write',
		description: 'Rename or switch on/off in the selected Filtrat workspace.',
	},
	'exclusions.upload': {
		riskLevel: 'destructive',
		description:
			'A CSV or XLSX of domains, emails, company names or LinkedIn URLs. Imported in the background; its values are stored encrypted and only ever used for your account.',
	},
	'finderJobs.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a job and its rows.',
	},
	'finderJobs.exportCsv': {
		riskLevel: 'read',
		description:
			"The job's rows as a CSV, with your original columns. Rate limit: 10 requests a minute.",
	},
	'finderJobs.get': {
		riskLevel: 'read',
		description:
			"Status, progress and how many emails were found. Poll until `state` is `done`. With `include=rows`, a done job's answer also carries every row (jobs up to 10,000 rows; larger ones: page through `GET /bulk-finder/jobs/{job_id}/rows`). Rate limit: 60 requests a minute.",
	},
	'finderJobs.list': {
		riskLevel: 'read',
		description:
			'Your finder jobs, newest first. Rate limit: 30 requests a minute.',
	},
	'finderJobs.listRows': {
		riskLevel: 'read',
		description:
			"The job's results, one row per person, paginated and filterable. Rate limit: 60 requests a minute.",
	},
	'finderJobs.previewRefind': {
		riskLevel: 'read',
		description:
			'How many rows a re-find would search again, and what it would cost.',
	},
	'finderJobs.reFind': {
		riskLevel: 'destructive',
		description:
			'Starts a new job searching again for the not-found rows of an earlier job.',
	},
	'finderJobs.resume': {
		riskLevel: 'destructive',
		description:
			'Continues the rows a job skipped when it ran out of credits. Rate limit: 5 requests a minute.',
	},
	'finderJobs.retryRow': {
		riskLevel: 'destructive',
		description:
			'Searches again for one skipped or not-found row. Rate limit: 10 requests a minute.',
	},
	'finderJobs.startFromFile': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV (multipart) and map its name, domain and company columns. Rate limit: 5 requests a minute. Each found result costs up to 25 credits with catch-all resolution.',
	},
	'finderJobs.startFromList': {
		riskLevel: 'destructive',
		description:
			'Starts finding emails for a list of `contacts` (a name and a domain; add `company_name` and `linkedin_url` when you have them). Returns the job; poll `GET /bulk-finder/jobs/{job_id}`. 20 credits per email found (25 when it needed catch-all resolution). Contacts with a `linkedin_url` can be looked up on LinkedIn (10 credits per profile returned): `linkedin_lookup` `missing` (default, as for a file upload: only people not found on their domain), `all`, or `off` to skip the lookup and its credits. Rate limit: 5 requests a minute. Each found result costs up to 25 credits with catch-all resolution.',
	},
	'finderJobs.stop': {
		riskLevel: 'destructive',
		description: 'Stops a running job. Rows already done keep their results.',
	},
	'groupWatchers.cancel': {
		riskLevel: 'destructive',
		description: 'Stop a group watcher in the selected Filtrat workspace.',
	},
	'groupWatchers.create': {
		riskLevel: 'destructive',
		description:
			'Watches a LinkedIn group, free. `watch_type` `members` adds its new members to a lead list; `posts` keeps its new posts, read with `GET /monitors/group-watchers/{watcher_id}/posts` (no leads are added).',
	},
	'groupWatchers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a group watcher in the selected Filtrat workspace.',
	},
	'groupWatchers.list': {
		riskLevel: 'read',
		description: 'List group watchers in the selected Filtrat workspace.',
	},
	'groupWatchers.listPosts': {
		riskLevel: 'read',
		description:
			"Get a group watcher's posts in the selected Filtrat workspace.",
	},
	'groupWatchers.pause': {
		riskLevel: 'destructive',
		description: 'Pause a group watcher in the selected Filtrat workspace.',
	},
	'groupWatchers.refresh': {
		riskLevel: 'destructive',
		description: 'Check a group watcher now in the selected Filtrat workspace.',
	},
	'groupWatchers.resume': {
		riskLevel: 'destructive',
		description: 'Resume a group watcher in the selected Filtrat workspace.',
	},
	'icps.cancelScoreJobs': {
		riskLevel: 'destructive',
		description: 'Cancel a scoring run in the selected Filtrat workspace.',
	},
	'icps.clearScores': {
		riskLevel: 'destructive',
		description:
			"Removes one ICP's scores from a list. Scoring it again reuses earlier checks. Rate limit: 5 requests a minute.",
	},
	'icps.create': {
		riskLevel: 'write',
		description:
			'Describe the fit in plain words (`company_fit_text`, `person_fit_text`, `disqualify_text`): they are turned into checkable criteria, returned in the response. Rate limit: 30 requests a minute.',
	},
	'icps.delete': {
		riskLevel: 'destructive',
		description:
			'Stops its running scores and removes its scores from every list.',
	},
	'icps.estimateScore': {
		riskLevel: 'read',
		description:
			'How many rows would be scored and the most it can cost (reused results cost less).',
	},
	'icps.getTest': {
		riskLevel: 'read',
		description: 'Get the test results in the selected Filtrat workspace.',
	},
	'icps.list': {
		riskLevel: 'read',
		description: "The profile's ICPs with their criteria.",
	},
	'icps.listAll': {
		riskLevel: 'read',
		description:
			'Every ICP on your account, across profiles. Rate limit: 30 requests a minute.',
	},
	'icps.listScoreJobs': {
		riskLevel: 'read',
		description:
			"Every list scored with this ICP, with its latest run's progress.",
	},
	'icps.replace': {
		riskLevel: 'write',
		description:
			'Rescoring after an edit re-checks only the criteria that changed (half price).',
	},
	'icps.resumeScoreJobs': {
		riskLevel: 'destructive',
		description: 'Continues a run that stopped (e.g. out of credits).',
	},
	'icps.score': {
		riskLevel: 'destructive',
		description:
			'Scores a lead or company list in the background: each row gets a fit label (Strong fit, Partial, Low fit, Disqualified, Needs data), a percentage and the reason for every criterion. 15 credits per row (5 with your own AI key). Rate limit: 10 requests a minute.',
	},
	'icps.scoreRow': {
		riskLevel: 'destructive',
		description:
			'Scores a single lead or company and returns its score. Rate limit: 30 requests a minute.',
	},
	'icps.test': {
		riskLevel: 'destructive',
		description:
			'Scores a handful of leads or companies (from a list, or pasted LinkedIn URLs) without charging, so you can check the ICP judges them as you would. Rate limit: 10 requests a minute.',
	},
	'leadImports.cancel': {
		riskLevel: 'destructive',
		description: 'Stops the import; the people already added stay in the list.',
	},
	'leadImports.estimateFile': {
		riskLevel: 'read',
		description:
			'How many people (rows with a LinkedIn profile URL), repeats and emails the file has with your mapping, and the prices. Rate limit: 20 requests a minute.',
	},
	'leadImports.getProgress': {
		riskLevel: 'read',
		description:
			"The list's latest import: `status`, `phase` (`profiles`, `verify`, `find`, `done`), how many people were added, already on the list or skipped, how many of your emails were kept or found again, and the credits.",
	},
	'leadImports.pause': {
		riskLevel: 'destructive',
		description: 'Pause an import in the selected Filtrat workspace.',
	},
	'leadImports.previewFile': {
		riskLevel: 'read',
		description:
			"The file's columns, its first rows, the columns we recognised and how many people and emails it has. Rate limit: 20 requests a minute.",
	},
	'leadImports.resume': {
		riskLevel: 'destructive',
		description: 'Continues a paused import (also after topping up credits).',
	},
	'leadImports.startFromFile': {
		riskLevel: 'destructive',
		description:
			'The same as `import/rows` from a CSV or XLSX file: `mapping` (JSON) names the `linkedin_url` column (required) and optionally `email`, `name`, `first_name`, `last_name`; `options` as for `import/rows`. Every column of the file is kept and exported back. Rate limit: 10 requests a minute.',
	},
	'leadImports.startFromRows': {
		riskLevel: 'destructive',
		description:
			"Adds people to the list by their LinkedIn profile URL (`linkedin.com/in/...`), with an `email` where you have one and your own `fields` (kept with the lead and exported back). In the background, each person's profile and company are looked up (10 credits a profile found, free again for 30 days), the emails you gave are checked (kept when valid; found again when invalid, at a company they've left, or personal) and work emails are found for the rest (20 credits per email found). `options`: `verify_emails`, `find_emails`, `resolve_catchall` (all on by default). Poll `GET .../import`. Rate limit: 10 requests a minute.",
	},
	'leadLists.addLeads': {
		riskLevel: 'destructive',
		description:
			'Adds leads to the list. Leads already in it are skipped. Rate limit: 30 requests a minute.',
	},
	'leadLists.create': {
		riskLevel: 'write',
		description: 'Create a lead list in the selected Filtrat workspace.',
	},
	'leadLists.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the list and its leads.',
	},
	'leadLists.deleteLeads': {
		riskLevel: 'destructive',
		description: 'Removes the given leads from the list.',
	},
	'leadLists.exportCsv': {
		riskLevel: 'read',
		description:
			"The list's leads as a CSV, with the columns the app exports (readable names and values). Pass `format=legacy` for the earlier snake_case columns with stored values (`first_name`, `found_email`, `email_status`: `found` / `not_found`, `catch_all`, ...).",
	},
	'leadLists.findEmails': {
		riskLevel: 'destructive',
		description:
			"Finds emails for the list's leads that don't have one (or only `lead_ids`). Runs in the background; poll `find-emails/status`. 20 credits per email found (25 with catch-all resolution). Rate limit: 5 requests a minute.",
	},
	'leadLists.get': {
		riskLevel: 'read',
		description: 'Get a lead list in the selected Filtrat workspace.',
	},
	'leadLists.getFindEmails': {
		riskLevel: 'read',
		description:
			"Progress of the list's email finding: done, found, not found.",
	},
	'leadLists.list': {
		riskLevel: 'read',
		description: 'Your lead lists with their lead and email counts.',
	},
	'leadLists.listLeads': {
		riskLevel: 'read',
		description:
			"The list's leads, paginated, with their email, email status, company and ICP scores. `origins` says how each lead reached the list, newest first: the monitor, post, event or group (`kind`, `source_name`, `source_url`), the search `keywords`, the post (`post_url`, `post_text`, `posted_at`, `post_author`), how they engaged (`engagement`: posted, liked, commented, replied, reposted, attended, member) and their own `comment`.",
	},
	'leadLists.update': {
		riskLevel: 'write',
		description: 'Rename a lead list in the selected Filtrat workspace.',
	},
	'leads.listAlsoIn': {
		riskLevel: 'read',
		description:
			'Your other lead lists with the same person, each with how they came into it (`origins`).',
	},
	'leads.update': {
		riskLevel: 'destructive',
		description: "Sets or clears a lead's email and its status.",
	},
	'linkedin.getCompany': {
		riskLevel: 'read',
		description:
			"A company's LinkedIn page by slug, numeric id or URL. Rate limit: 30 requests a minute.",
	},
	'linkedin.getProfile': {
		riskLevel: 'read',
		description:
			"A person's LinkedIn profile: name, headline, current and past positions. Rate limit: 30 requests a minute.",
	},
	'linkedin.getUsage': {
		riskLevel: 'read',
		description:
			"How much of each connected account's daily LinkedIn allowance is used.",
	},
	'linkedin.listAccounts': {
		riskLevel: 'read',
		description:
			'The LinkedIn and Sales Navigator accounts you connected in the app. Searches and captures take one of their ids as `account_id` / `linkedin_account_id`.',
	},
	'linkedin.listEventAttendees': {
		riskLevel: 'destructive',
		description:
			'The people attending an event. Rate limit: 5 requests a minute.',
	},
	'linkedin.listPostEngagers': {
		riskLevel: 'destructive',
		description:
			'The people who liked, commented on or reposted a post. Rate limit: 10 requests a minute.',
	},
	'linkedinSearch.companies': {
		riskLevel: 'read',
		description:
			'Company search from a Sales Navigator URL or filters. Free. Rate limit: 10 requests a minute.',
	},
	'linkedinSearch.events': {
		riskLevel: 'destructive',
		description: 'Events matching keywords. Rate limit: 10 requests a minute.',
	},
	'linkedinSearch.groups': {
		riskLevel: 'destructive',
		description: 'Groups matching keywords. Rate limit: 10 requests a minute.',
	},
	'linkedinSearch.jobs': {
		riskLevel: 'destructive',
		description:
			'Job posts matching keywords and filters. Rate limit: 10 requests a minute.',
	},
	'linkedinSearch.listFilterValues': {
		riskLevel: 'read',
		description:
			'Finds the ids LinkedIn uses for filter values (locations, industries, companies, titles), for structured searches. Rate limit: 30 requests a minute.',
	},
	'linkedinSearch.people': {
		riskLevel: 'destructive',
		description:
			"People search from a Sales Navigator or LinkedIn search URL, or from structured filters. Free, except LinkedIn company page URLs in the `company` filter: each is looked up to its LinkedIn id (20 credits per company found, free again for 30 days; numeric ids are free); the response's `company_lookups` says what was charged. To save the results, start a capture (`POST /capture-jobs`). Rate limit: 10 requests a minute.",
	},
	'linkedinSearch.posts': {
		riskLevel: 'destructive',
		description:
			"Posts matching keywords, each with its full text, author, the post it reshares (for a repost), what is attached to it, mentions and hashtags. Ask for up to 200 posts with `limit`; continue with `next_cursor`. Narrow it with `exclude_words` (searched as NOT terms) and author titles (`author_titles`, `exclude_author_titles`, matched on the author's headline). Dates: `date_posted` `past-24h`, `past-week`, `past-month` (the default) or `any` (no date filter: older posts too), or a period with `date_from` / `date_to` (YYYY-MM-DD; only posts in it are returned). A search reaches about 250 posts per keyword (`start` up to 200, 50 at a time), whatever the dates and sort: for history over months, use `sort_by` `relevance` and several specific phrases, each with its own 250. Rate limit: 10 requests a minute.",
	},
	'monitors.captureAuthors': {
		riskLevel: 'destructive',
		description: 'Adds the authors of the given posts to a lead list.',
	},
	'monitors.captureCompanies': {
		riskLevel: 'destructive',
		description: 'Adds the companies of the given posts to a company list.',
	},
	'monitors.create': {
		riskLevel: 'destructive',
		description:
			'Watches a profile or company page for new posts (and, for people, job changes).',
	},
	'monitors.createKeyword': {
		riskLevel: 'destructive',
		description:
			'Watches LinkedIn for new posts or jobs matching keywords. A post monitor searches the past week on each check unless `date_range` says otherwise.',
	},
	'monitors.createMany': {
		riskLevel: 'destructive',
		description:
			"Watches up to 1,000 LinkedIn profiles with the same settings. Profiles you already watch, repeats and links that aren't profiles are skipped; past your plan's monitor limit, the first ones that fit are watched and the rest listed in `over_limit`. Send `dry_run: true` to only count.",
	},
	'monitors.delete': {
		riskLevel: 'destructive',
		description: 'Delete a monitor in the selected Filtrat workspace.',
	},
	'monitors.get': {
		riskLevel: 'read',
		description:
			'One monitor, with `checking` and `last_check`: poll it to follow a check started with refresh.',
	},
	'monitors.list': {
		riskLevel: 'read',
		description: 'List monitors in the selected Filtrat workspace.',
	},
	'monitors.listPosts': {
		riskLevel: 'read',
		description: "Get a monitor's posts in the selected Filtrat workspace.",
	},
	'monitors.refresh': {
		riskLevel: 'destructive',
		description:
			'Starts a check and returns at once (`{"ok": true, "status": "checking", "started": true, "new_posts": null}`; `started` is false when a check was already running). The check runs in the background, so `new_posts` is always `null` here (it is kept for clients that read it): poll `GET /monitors/{monitor_id}` until `checking` is false, then `last_check` says what it found (`last_check.new_posts`). A keyword post monitor reads deeper while most of what it finds is new, so a check can take a minute or two.',
	},
	'monitors.update': {
		riskLevel: 'destructive',
		description:
			'Change any of a monitor\'s settings; send only the ones to change: `name`, `interval_hours` (how often it checks), `signal_icp_id` (the ICP posts are judged against; `""` clears it), `linkedin_account_id`, `status`. Keyword monitors can change their `keywords` and, for posts, `date_range` and `post_filters`. Author capture: `capture_authors`, `capture_list_id`, `capture_authors_from` and `capture_icp_authors_only`; keyword post monitors also `capture_engagers` (who comments on / likes their posts).',
	},
	'personas.list': {
		riskLevel: 'read',
		description:
			"The companies you sell for (your own, or clients'), each with its ICPs. ICPs belong to a profile.",
	},
	'postWatchers.cancel': {
		riskLevel: 'destructive',
		description: 'Stop a post watcher in the selected Filtrat workspace.',
	},
	'postWatchers.create': {
		riskLevel: 'destructive',
		description:
			'Adds the people who engage with a post to a lead list, now (`include_existing`) and on every check. 10 credits per profile, up to `monthly_credit_cap` a month.',
	},
	'postWatchers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a post watcher in the selected Filtrat workspace.',
	},
	'postWatchers.list': {
		riskLevel: 'read',
		description: 'List post watchers in the selected Filtrat workspace.',
	},
	'postWatchers.pause': {
		riskLevel: 'destructive',
		description: 'Pause a post watcher in the selected Filtrat workspace.',
	},
	'postWatchers.refresh': {
		riskLevel: 'destructive',
		description: 'Check a post watcher now in the selected Filtrat workspace.',
	},
	'postWatchers.resume': {
		riskLevel: 'destructive',
		description: 'Resume a post watcher in the selected Filtrat workspace.',
	},
	'profileJobs.changeStatus': {
		riskLevel: 'destructive',
		description: '`action`: `pause`, `resume` or `cancel`.',
	},
	'profileJobs.exportCsv': {
		riskLevel: 'read',
		description: "Your file's columns, then the LinkedIn ones.",
	},
	'profileJobs.get': {
		riskLevel: 'read',
		description:
			'`status`, how many emails are done, `found` (verified), `unverified` and the credits charged.',
	},
	'profileJobs.list': {
		riskLevel: 'read',
		description: 'Your Email → LinkedIn jobs, newest first.',
	},
	'profileJobs.listRows': {
		riskLevel: 'read',
		description:
			"The job's rows (paginated with `offset` and `limit`, filter with `status`: `found`, `unverified`, `not_found`, `invalid`, `queued`), each with the profile fields; `details=true` adds `work_history` and `company`.",
	},
	'profileJobs.preview': {
		riskLevel: 'read',
		description:
			"The file's columns, first rows and the email column found. Rate limit: 20 requests a minute.",
	},
	'profileJobs.saveToList': {
		riskLevel: 'destructive',
		description:
			"Adds the people the job found to a lead list (`list_id`, or `list_name` for a new one), with the email they were looked up by, their profile and company. Their profile isn't charged again. `only_verified` (default true); `verify_emails` checks the emails (1 credit each) and finds a new one where it's invalid. Runs as a lead import: poll `GET /leads/lists/{list_id}/import`. Rate limit: 10 requests a minute.",
	},
	'profileJobs.startFromFile': {
		riskLevel: 'destructive',
		description:
			'The same as `bulk/list` from a CSV or XLSX file; `email_column` names the column (found automatically when left out). Your columns come back in the export. Rate limit: 10 requests a minute. Each verified profile costs up to 2,500 credits when deep lookup is enabled.',
	},
	'profileJobs.startFromList': {
		riskLevel: 'destructive',
		description:
			'Starts a background job for up to 50,000 `emails` (and `deep`, as for a single lookup). Returns the job; poll `GET /email-to-linkedin/bulk/{job_id}`. 30 credits per verified profile; out of credits the job pauses until you top up and call `resume`. Rate limit: 10 requests a minute. Each verified profile costs up to 2,500 credits when deep lookup is enabled.',
	},
	'profiles.findByEmail': {
		riskLevel: 'read',
		description:
			"The person's `linkedin_url`, `full_name`, `job_title`, `company_name`, `company_linkedin_url`, `industry` and `location` from their work email. `verified` is true when they work at the email's company now. 30 credits for a verified profile; not found and unverified answers are free, and the same email is free again for 30 days. Takes 5–20 seconds. `details: true` adds `work_history` (their jobs: title, company, dates) and `company` (domain, website, size, headquarters, founded, description), at no extra charge. `deep: true` (off by default) also searches a larger database when the usual lookup can't verify the person: 2500 credits when it finds and verifies them, nothing when it doesn't. Not found answers say why in `reason` (`not_found`, `ambiguous`: several people at the company fit the email, `too_short`, `personal`: a personal address like gmail.com, `invalid`, `unavailable`: the search couldn't run, try again later). Rate limit: 60 requests a minute.",
	},
	'signalTopics.create': {
		riskLevel: 'write',
		description:
			'`name`, `about` (what to be alerted about, e.g. "AI governance, AI regulation, responsible AI") and `ignore` (what never to alert on; routine social posts by default). Rate limit: 30 requests a minute.',
	},
	'signalTopics.delete': {
		riskLevel: 'destructive',
		description: 'Its monitors go back to judging for the company profile.',
	},
	'signalTopics.list': {
		riskLevel: 'read',
		description:
			"Topic alerts of the workspace's company profiles. A monitor with `signal_topic_id` flags the posts and comments about the topic (the person's own words, not a passing mention) instead of buying signals, and never the ones its `ignore` text describes or routine social posts.",
	},
	'signalTopics.update': {
		riskLevel: 'write',
		description: 'Rate limit: 120 requests a minute.',
	},
	'usage.listHistory': {
		riskLevel: 'read',
		description:
			'Everything that used credits this calendar month, newest first: one line per action, or per run for per-item charges (post engagers, company matching and enrichment, AI columns, ICP scoring), each with its `event_type`, a `label` and the credits it cost. Refunds and top-ups are in `GET /billing/ledger`. Rate limit: 30 requests a minute.',
	},
	'verificationJobs.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a job and its rows.',
	},
	'verificationJobs.exportCsv': {
		riskLevel: 'read',
		description:
			"The job's rows as a CSV, with your original columns. Rate limit: 10 requests a minute.",
	},
	'verificationJobs.get': {
		riskLevel: 'read',
		description:
			"Status, progress and the count of each result. `state` sums up the whole job, catch-all resolution included: poll until it is `done`. With `include=rows`, a done job's answer also carries every row (jobs up to 10,000 rows; larger ones: page through `GET /bulk/jobs/{job_id}/rows`). Rate limit: 60 requests a minute.",
	},
	'verificationJobs.list': {
		riskLevel: 'read',
		description:
			'Your verification jobs, newest first. Rate limit: 30 requests a minute.',
	},
	'verificationJobs.listRows': {
		riskLevel: 'read',
		description:
			"The job's results, one row per address, paginated and filterable by status. Rate limit: 60 requests a minute.",
	},
	'verificationJobs.previewReverification': {
		riskLevel: 'read',
		description:
			"How many of the job's addresses a re-verification would check, and what it would cost.",
	},
	'verificationJobs.reVerify': {
		riskLevel: 'destructive',
		description:
			'Starts a new job re-checking the selected statuses of an earlier job (e.g. `unknown` and `catchall`), for lists you verified a while ago.',
	},
	'verificationJobs.resolveCatchalls': {
		riskLevel: 'destructive',
		description:
			"Resolves the job's catch-all addresses to deliverable or bounce: +5 credits each, only when resolved. Rate limit: 5 requests a minute.",
	},
	'verificationJobs.resumeResolve': {
		riskLevel: 'destructive',
		description:
			'Continues the rows a job skipped when it ran out of credits. Rate limit: 5 requests a minute.',
	},
	'verificationJobs.startFromFile': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV (multipart) and name the column holding the emails. The other columns are kept and come back in the export. Rate limit: 5 requests a minute. Each non-cached result costs up to 6 credits with catch-all resolution.',
	},
	'verificationJobs.startFromList': {
		riskLevel: 'destructive',
		description:
			'Starts verifying a list of addresses (`emails`) in the background and returns the job. Poll `GET /bulk/jobs/{job_id}` for progress. Set `auto_resolve_catchall` to resolve catch-all addresses as part of the job. Rate limit: 5 requests a minute. Each non-cached result costs up to 6 credits with catch-all resolution.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Deletes it and its delivery log.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook in the selected Filtrat workspace.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"The workspace's webhooks and the events you can subscribe to.",
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			"Events sent to the webhook, newest first, with each one's attempts and your endpoint's last answer. Kept for 30 days.",
	},
	'webhooks.resendDelivery': {
		riskLevel: 'destructive',
		description:
			'Sends the same event (same id and body) again now, once. Rate limit: 30 requests a minute.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description:
			"Sends a `webhook.test` event now, once, and returns what your endpoint answered. Works on a webhook that's turned off, to check a fix. Rate limit: 10 requests a minute.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Change the URL, events or description, or turn it off and on (`enabled`). Turning it off cancels the deliveries waiting for a retry. Rate limit: 30 requests a minute.',
	},
	'workspaces.archive': {
		riskLevel: 'destructive',
		description:
			"Its monitors and watchers pause; its lists, signals and exclusion lists are kept. Archived workspaces don't count toward your plan's limit. The default workspace can't be archived.",
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			"A new client from its website: the name is taken from the site unless you give one, and its company profile (what it sells, to whom, suggested ICPs) is read from the website in the background, in a minute or two. Without a website, an empty profile to fill in. Refused with `WORKSPACE_LIMIT` beyond your plan's workspaces.",
	},
	'workspaces.getSpend': {
		riskLevel: 'read',
		description:
			'Credits spent per workspace in a month (default: this month), archived ones included. Spending from before workspaces existed shows as `unassigned`.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			"Your active workspaces (default first) and archived ones, each with its lists, monitors and credits spent this month; your plan's limit; and the workspace this request works in.",
	},
	'workspaces.move': {
		riskLevel: 'destructive',
		description:
			'Moves a lead or company list, a monitor or watcher (with its signals), or an exclusion list to another workspace. An exclusion list can also apply to every workspace (`to`: null).',
	},
	'workspaces.restore': {
		riskLevel: 'write',
		description:
			"Back among your active workspaces (within your plan's limit). Paused monitors stay paused: resume the ones you want.",
	},
	'workspaces.scopeLinkedinAccounts': {
		riskLevel: 'destructive',
		description:
			'Which workspaces may use a connected LinkedIn account (`workspace_ids`: null for all of them). Its daily LinkedIn limits stay one budget, shared by those workspaces.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description:
			'Rename it, change its color, or make it the default: the workspace requests without a workspace work in.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof filtratEndpointsNested>;
