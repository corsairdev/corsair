// Generated with endpoints/operation-types.ts from Smartlead's OpenAPI spec:
// one entry per operation in smartlead-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { smartleadSchemaEntry } from './openapi-schema';
import { createSmartleadOperation as op } from './operations';

export const smartleadEndpointsNested = {
	account: {
		get: op('account.get'),
		getKeyInfo: op('account.getKeyInfo'),
		sendSingleEmail: op('account.sendSingleEmail'),
	},
	analytics: {
		campaignList: op('analytics.campaignList'),
		campaignPerformance: op('analytics.campaignPerformance'),
		campaignResponseStats: op('analytics.campaignResponseStats'),
		campaignStatusStats: op('analytics.campaignStatusStats'),
		clientList: op('analytics.clientList'),
		clientPerformance: op('analytics.clientPerformance'),
		dayWisePositiveReply: op('analytics.dayWisePositiveReply'),
		dayWisePositiveSentTime: op('analytics.dayWisePositiveSentTime'),
		dayWiseSentTime: op('analytics.dayWiseSentTime'),
		dayWiseStats: op('analytics.dayWiseStats'),
		domainWiseHealth: op('analytics.domainWiseHealth'),
		emailWiseHealth: op('analytics.emailWiseHealth'),
		followupReplyRate: op('analytics.followupReplyRate'),
		leadCategoryResponse: op('analytics.leadCategoryResponse'),
		leadStats: op('analytics.leadStats'),
		leadToReplyTime: op('analytics.leadToReplyTime'),
		leadsForFirstReply: op('analytics.leadsForFirstReply'),
		mailboxHealth: op('analytics.mailboxHealth'),
		monthWiseClientCount: op('analytics.monthWiseClientCount'),
		overview: op('analytics.overview'),
		providerPerformance: op('analytics.providerPerformance'),
		teamBoardStats: op('analytics.teamBoardStats'),
	},
	blockList: {
		add: op('blockList.add'),
		delete: op('blockList.delete'),
		deleteMany: op('blockList.deleteMany'),
		export: op('blockList.export'),
		list: op('blockList.list'),
	},
	campaignLeads: {
		addMany: op('campaignLeads.addMany'),
		delete: op('campaignLeads.delete'),
		deleteMany: op('campaignLeads.deleteMany'),
		list: op('campaignLeads.list'),
		listMessageHistory: op('campaignLeads.listMessageHistory'),
		pause: op('campaignLeads.pause'),
		resume: op('campaignLeads.resume'),
		update: op('campaignLeads.update'),
	},
	campaignStats: {
		get: op('campaignStats.get'),
		getByDateRange: op('campaignStats.getByDateRange'),
		leadStatistics: op('campaignStats.leadStatistics'),
		mailboxStatistics: op('campaignStats.mailboxStatistics'),
		sequenceAnalytics: op('campaignStats.sequenceAnalytics'),
		topLevel: op('campaignStats.topLevel'),
		topLevelByDate: op('campaignStats.topLevelByDate'),
	},
	campaignWebhooks: {
		delete: op('campaignWebhooks.delete'),
	},
	campaigns: {
		addEmailAccounts: op('campaigns.addEmailAccounts'),
		addEmailAccountsByTag: op('campaigns.addEmailAccountsByTag'),
		addTags: op('campaigns.addTags'),
		allLeadsActivities: op('campaigns.allLeadsActivities'),
		assignClient: op('campaigns.assignClient'),
		bulkUpdateStatus: op('campaigns.bulkUpdateStatus'),
		create: op('campaigns.create'),
		createPromptTemplate: op('campaigns.createPromptTemplate'),
		createSubsequence: op('campaigns.createSubsequence'),
		delete: op('campaigns.delete'),
		diagnostics: op('campaigns.diagnostics'),
		duplicate: op('campaigns.duplicate'),
		exportLeads: op('campaigns.exportLeads'),
		get: op('campaigns.get'),
		getEmailAccounts: op('campaigns.getEmailAccounts'),
		getLeadHistory: op('campaigns.getLeadHistory'),
		getPromptTemplate: op('campaigns.getPromptTemplate'),
		getSequences: op('campaigns.getSequences'),
		getWebhookSummary: op('campaigns.getWebhookSummary'),
		getWebhooks: op('campaigns.getWebhooks'),
		list: op('campaigns.list'),
		markLeadComplete: op('campaigns.markLeadComplete'),
		reallocateMailboxes: op('campaigns.reallocateMailboxes'),
		removeEmailAccounts: op('campaigns.removeEmailAccounts'),
		removeTags: op('campaigns.removeTags'),
		replyEmailThread: op('campaigns.replyEmailThread'),
		retriggerWebhooks: op('campaigns.retriggerWebhooks'),
		saveWebhooks: op('campaigns.saveWebhooks'),
		searchLeads: op('campaigns.searchLeads'),
		sendTestEmail: op('campaigns.sendTestEmail'),
		unsubscribeLead: op('campaigns.unsubscribeLead'),
		updateFolder: op('campaigns.updateFolder'),
		updateLeadCategory: op('campaigns.updateLeadCategory'),
		updateLeadEmailAccount: op('campaigns.updateLeadEmailAccount'),
		updatePromptTemplate: op('campaigns.updatePromptTemplate'),
		updateSchedule: op('campaigns.updateSchedule'),
		updateSequences: op('campaigns.updateSequences'),
		updateSettings: op('campaigns.updateSettings'),
		updateSpintaxDistribution: op('campaigns.updateSpintaxDistribution'),
		updateStatus: op('campaigns.updateStatus'),
		updateTeamMember: op('campaigns.updateTeamMember'),
	},
	clients: {
		createApiKey: op('clients.createApiKey'),
		createCodeIntegration: op('clients.createCodeIntegration'),
		delete: op('clients.delete'),
		deleteApiKey: op('clients.deleteApiKey'),
		get: op('clients.get'),
		list: op('clients.list'),
		listApiKeys: op('clients.listApiKeys'),
		resetApiKey: op('clients.resetApiKey'),
		update: op('clients.update'),
	},
	emailAccounts: {
		addOauth: op('emailAccounts.addOauth'),
		addSmtp: op('emailAccounts.addSmtp'),
		bulkUpdateConfig: op('emailAccounts.bulkUpdateConfig'),
		bulkWarmup: op('emailAccounts.bulkWarmup'),
		bulkWarmupStats: op('emailAccounts.bulkWarmupStats'),
		delete: op('emailAccounts.delete'),
		dnsCheck: op('emailAccounts.dnsCheck'),
		domainDeliverability: op('emailAccounts.domainDeliverability'),
		get: op('emailAccounts.get'),
		getByEmail: op('emailAccounts.getByEmail'),
		list: op('emailAccounts.list'),
		listTags: op('emailAccounts.listTags'),
		reconnectFailed: op('emailAccounts.reconnectFailed'),
		sendWarmupUnblockOtp: op('emailAccounts.sendWarmupUnblockOtp'),
		suspend: op('emailAccounts.suspend'),
		unsuspend: op('emailAccounts.unsuspend'),
		update: op('emailAccounts.update'),
		verifyWarmupUnblockOtp: op('emailAccounts.verifyWarmupUnblockOtp'),
		warmupSettings: op('emailAccounts.warmupSettings'),
		warmupStats: op('emailAccounts.warmupStats'),
	},
	inbox: {
		associateUntrackedReply: op('inbox.associateUntrackedReply'),
		blockDomains: op('inbox.blockDomains'),
		createNote: op('inbox.createNote'),
		createSavedView: op('inbox.createSavedView'),
		createTask: op('inbox.createTask'),
		forward: op('inbox.forward'),
		get: op('inbox.get'),
		getArchived: op('inbox.getArchived'),
		getAssigned: op('inbox.getAssigned'),
		getImportant: op('inbox.getImportant'),
		getMessages: op('inbox.getMessages'),
		getReminders: op('inbox.getReminders'),
		getScheduled: op('inbox.getScheduled'),
		getSent: op('inbox.getSent'),
		getSnoozed: op('inbox.getSnoozed'),
		getUnread: op('inbox.getUnread'),
		getUnreadCount: op('inbox.getUnreadCount'),
		getUntracked: op('inbox.getUntracked'),
		getViews: op('inbox.getViews'),
		ignoreReply: op('inbox.ignoreReply'),
		markRead: op('inbox.markRead'),
		pushToSubsequence: op('inbox.pushToSubsequence'),
		replyStatus: op('inbox.replyStatus'),
		resumeLead: op('inbox.resumeLead'),
		setReminder: op('inbox.setReminder'),
		updateCategory: op('inbox.updateCategory'),
		updateRevenue: op('inbox.updateRevenue'),
		updateTeamMember: op('inbox.updateTeamMember'),
	},
	leadCategories: {
		create: op('leadCategories.create'),
		delete: op('leadCategories.delete'),
		list: op('leadCategories.list'),
		update: op('leadCategories.update'),
	},
	leadLists: {
		assignTags: op('leadLists.assignTags'),
		create: op('leadLists.create'),
		delete: op('leadLists.delete'),
		get: op('leadLists.get'),
		getLeads: op('leadLists.getLeads'),
		getStats: op('leadLists.getStats'),
		importLeads: op('leadLists.importLeads'),
		list: op('leadLists.list'),
		pushBetweenLists: op('leadLists.pushBetweenLists'),
		pushToCampaign: op('leadLists.pushToCampaign'),
		update: op('leadLists.update'),
	},
	leads: {
		bulkPauseResume: op('leads.bulkPauseResume'),
		campaignOverview: op('leads.campaignOverview'),
		deleteMany: op('leads.deleteMany'),
		get: op('leads.get'),
		getByEmail: op('leads.getByEmail'),
		resubscribe: op('leads.resubscribe'),
		sequenceDetails: op('leads.sequenceDetails'),
		unsubscribe: op('leads.unsubscribe'),
	},
	mailboxTags: {
		assign: op('mailboxTags.assign'),
		create: op('mailboxTags.create'),
		list: op('mailboxTags.list'),
		remove: op('mailboxTags.remove'),
		update: op('mailboxTags.update'),
	},
	prospecting: {
		cities: op('prospecting.cities'),
		company: op('prospecting.company'),
		countries: op('prospecting.countries'),
		departments: op('prospecting.departments'),
		domain: op('prospecting.domain'),
		fetchContacts: op('prospecting.fetchContacts'),
		fetchProgress: op('prospecting.fetchProgress'),
		fetchedSearches: op('prospecting.fetchedSearches'),
		findEmails: op('prospecting.findEmails'),
		getContacts: op('prospecting.getContacts'),
		headCounts: op('prospecting.headCounts'),
		industries: op('prospecting.industries'),
		jobTitle: op('prospecting.jobTitle'),
		keywords: op('prospecting.keywords'),
		levels: op('prospecting.levels'),
		recentSearches: op('prospecting.recentSearches'),
		replyAnalytics: op('prospecting.replyAnalytics'),
		revenue: op('prospecting.revenue'),
		reviewContacts: op('prospecting.reviewContacts'),
		saveSearch: op('prospecting.saveSearch'),
		savedSearches: op('prospecting.savedSearches'),
		searchAnalytics: op('prospecting.searchAnalytics'),
		searchContacts: op('prospecting.searchContacts'),
		states: op('prospecting.states'),
		subIndustries: op('prospecting.subIndustries'),
		topup: op('prospecting.topup'),
		updateFetchedLead: op('prospecting.updateFetchedLead'),
		updateSavedSearch: op('prospecting.updateSavedSearch'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		disableSigning: op('webhooks.disableSigning'),
		enableSigning: op('webhooks.enableSigning'),
		eventLogs: op('webhooks.eventLogs'),
		get: op('webhooks.get'),
		listDeliveries: op('webhooks.listDeliveries'),
		listEventTypes: op('webhooks.listEventTypes'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
} as const;

export const smartleadEndpointSchemas = {
	'account.get': smartleadSchemaEntry('account.get'),
	'account.getKeyInfo': smartleadSchemaEntry('account.getKeyInfo'),
	'account.sendSingleEmail': smartleadSchemaEntry('account.sendSingleEmail'),
	'analytics.campaignList': smartleadSchemaEntry('analytics.campaignList'),
	'analytics.campaignPerformance': smartleadSchemaEntry(
		'analytics.campaignPerformance',
	),
	'analytics.campaignResponseStats': smartleadSchemaEntry(
		'analytics.campaignResponseStats',
	),
	'analytics.campaignStatusStats': smartleadSchemaEntry(
		'analytics.campaignStatusStats',
	),
	'analytics.clientList': smartleadSchemaEntry('analytics.clientList'),
	'analytics.clientPerformance': smartleadSchemaEntry(
		'analytics.clientPerformance',
	),
	'analytics.dayWisePositiveReply': smartleadSchemaEntry(
		'analytics.dayWisePositiveReply',
	),
	'analytics.dayWisePositiveSentTime': smartleadSchemaEntry(
		'analytics.dayWisePositiveSentTime',
	),
	'analytics.dayWiseSentTime': smartleadSchemaEntry(
		'analytics.dayWiseSentTime',
	),
	'analytics.dayWiseStats': smartleadSchemaEntry('analytics.dayWiseStats'),
	'analytics.domainWiseHealth': smartleadSchemaEntry(
		'analytics.domainWiseHealth',
	),
	'analytics.emailWiseHealth': smartleadSchemaEntry(
		'analytics.emailWiseHealth',
	),
	'analytics.followupReplyRate': smartleadSchemaEntry(
		'analytics.followupReplyRate',
	),
	'analytics.leadCategoryResponse': smartleadSchemaEntry(
		'analytics.leadCategoryResponse',
	),
	'analytics.leadStats': smartleadSchemaEntry('analytics.leadStats'),
	'analytics.leadToReplyTime': smartleadSchemaEntry(
		'analytics.leadToReplyTime',
	),
	'analytics.leadsForFirstReply': smartleadSchemaEntry(
		'analytics.leadsForFirstReply',
	),
	'analytics.mailboxHealth': smartleadSchemaEntry('analytics.mailboxHealth'),
	'analytics.monthWiseClientCount': smartleadSchemaEntry(
		'analytics.monthWiseClientCount',
	),
	'analytics.overview': smartleadSchemaEntry('analytics.overview'),
	'analytics.providerPerformance': smartleadSchemaEntry(
		'analytics.providerPerformance',
	),
	'analytics.teamBoardStats': smartleadSchemaEntry('analytics.teamBoardStats'),
	'blockList.add': smartleadSchemaEntry('blockList.add'),
	'blockList.delete': smartleadSchemaEntry('blockList.delete'),
	'blockList.deleteMany': smartleadSchemaEntry('blockList.deleteMany'),
	'blockList.export': smartleadSchemaEntry('blockList.export'),
	'blockList.list': smartleadSchemaEntry('blockList.list'),
	'campaignLeads.addMany': smartleadSchemaEntry('campaignLeads.addMany'),
	'campaignLeads.delete': smartleadSchemaEntry('campaignLeads.delete'),
	'campaignLeads.deleteMany': smartleadSchemaEntry('campaignLeads.deleteMany'),
	'campaignLeads.list': smartleadSchemaEntry('campaignLeads.list'),
	'campaignLeads.listMessageHistory': smartleadSchemaEntry(
		'campaignLeads.listMessageHistory',
	),
	'campaignLeads.pause': smartleadSchemaEntry('campaignLeads.pause'),
	'campaignLeads.resume': smartleadSchemaEntry('campaignLeads.resume'),
	'campaignLeads.update': smartleadSchemaEntry('campaignLeads.update'),
	'campaignStats.get': smartleadSchemaEntry('campaignStats.get'),
	'campaignStats.getByDateRange': smartleadSchemaEntry(
		'campaignStats.getByDateRange',
	),
	'campaignStats.leadStatistics': smartleadSchemaEntry(
		'campaignStats.leadStatistics',
	),
	'campaignStats.mailboxStatistics': smartleadSchemaEntry(
		'campaignStats.mailboxStatistics',
	),
	'campaignStats.sequenceAnalytics': smartleadSchemaEntry(
		'campaignStats.sequenceAnalytics',
	),
	'campaignStats.topLevel': smartleadSchemaEntry('campaignStats.topLevel'),
	'campaignStats.topLevelByDate': smartleadSchemaEntry(
		'campaignStats.topLevelByDate',
	),
	'campaignWebhooks.delete': smartleadSchemaEntry('campaignWebhooks.delete'),
	'campaigns.addEmailAccounts': smartleadSchemaEntry(
		'campaigns.addEmailAccounts',
	),
	'campaigns.addEmailAccountsByTag': smartleadSchemaEntry(
		'campaigns.addEmailAccountsByTag',
	),
	'campaigns.addTags': smartleadSchemaEntry('campaigns.addTags'),
	'campaigns.allLeadsActivities': smartleadSchemaEntry(
		'campaigns.allLeadsActivities',
	),
	'campaigns.assignClient': smartleadSchemaEntry('campaigns.assignClient'),
	'campaigns.bulkUpdateStatus': smartleadSchemaEntry(
		'campaigns.bulkUpdateStatus',
	),
	'campaigns.create': smartleadSchemaEntry('campaigns.create'),
	'campaigns.createPromptTemplate': smartleadSchemaEntry(
		'campaigns.createPromptTemplate',
	),
	'campaigns.createSubsequence': smartleadSchemaEntry(
		'campaigns.createSubsequence',
	),
	'campaigns.delete': smartleadSchemaEntry('campaigns.delete'),
	'campaigns.diagnostics': smartleadSchemaEntry('campaigns.diagnostics'),
	'campaigns.duplicate': smartleadSchemaEntry('campaigns.duplicate'),
	'campaigns.exportLeads': smartleadSchemaEntry('campaigns.exportLeads'),
	'campaigns.get': smartleadSchemaEntry('campaigns.get'),
	'campaigns.getEmailAccounts': smartleadSchemaEntry(
		'campaigns.getEmailAccounts',
	),
	'campaigns.getLeadHistory': smartleadSchemaEntry('campaigns.getLeadHistory'),
	'campaigns.getPromptTemplate': smartleadSchemaEntry(
		'campaigns.getPromptTemplate',
	),
	'campaigns.getSequences': smartleadSchemaEntry('campaigns.getSequences'),
	'campaigns.getWebhookSummary': smartleadSchemaEntry(
		'campaigns.getWebhookSummary',
	),
	'campaigns.getWebhooks': smartleadSchemaEntry('campaigns.getWebhooks'),
	'campaigns.list': smartleadSchemaEntry('campaigns.list'),
	'campaigns.markLeadComplete': smartleadSchemaEntry(
		'campaigns.markLeadComplete',
	),
	'campaigns.reallocateMailboxes': smartleadSchemaEntry(
		'campaigns.reallocateMailboxes',
	),
	'campaigns.removeEmailAccounts': smartleadSchemaEntry(
		'campaigns.removeEmailAccounts',
	),
	'campaigns.removeTags': smartleadSchemaEntry('campaigns.removeTags'),
	'campaigns.replyEmailThread': smartleadSchemaEntry(
		'campaigns.replyEmailThread',
	),
	'campaigns.retriggerWebhooks': smartleadSchemaEntry(
		'campaigns.retriggerWebhooks',
	),
	'campaigns.saveWebhooks': smartleadSchemaEntry('campaigns.saveWebhooks'),
	'campaigns.searchLeads': smartleadSchemaEntry('campaigns.searchLeads'),
	'campaigns.sendTestEmail': smartleadSchemaEntry('campaigns.sendTestEmail'),
	'campaigns.unsubscribeLead': smartleadSchemaEntry(
		'campaigns.unsubscribeLead',
	),
	'campaigns.updateFolder': smartleadSchemaEntry('campaigns.updateFolder'),
	'campaigns.updateLeadCategory': smartleadSchemaEntry(
		'campaigns.updateLeadCategory',
	),
	'campaigns.updateLeadEmailAccount': smartleadSchemaEntry(
		'campaigns.updateLeadEmailAccount',
	),
	'campaigns.updatePromptTemplate': smartleadSchemaEntry(
		'campaigns.updatePromptTemplate',
	),
	'campaigns.updateSchedule': smartleadSchemaEntry('campaigns.updateSchedule'),
	'campaigns.updateSequences': smartleadSchemaEntry(
		'campaigns.updateSequences',
	),
	'campaigns.updateSettings': smartleadSchemaEntry('campaigns.updateSettings'),
	'campaigns.updateSpintaxDistribution': smartleadSchemaEntry(
		'campaigns.updateSpintaxDistribution',
	),
	'campaigns.updateStatus': smartleadSchemaEntry('campaigns.updateStatus'),
	'campaigns.updateTeamMember': smartleadSchemaEntry(
		'campaigns.updateTeamMember',
	),
	'clients.createApiKey': smartleadSchemaEntry('clients.createApiKey'),
	'clients.createCodeIntegration': smartleadSchemaEntry(
		'clients.createCodeIntegration',
	),
	'clients.delete': smartleadSchemaEntry('clients.delete'),
	'clients.deleteApiKey': smartleadSchemaEntry('clients.deleteApiKey'),
	'clients.get': smartleadSchemaEntry('clients.get'),
	'clients.list': smartleadSchemaEntry('clients.list'),
	'clients.listApiKeys': smartleadSchemaEntry('clients.listApiKeys'),
	'clients.resetApiKey': smartleadSchemaEntry('clients.resetApiKey'),
	'clients.update': smartleadSchemaEntry('clients.update'),
	'emailAccounts.addOauth': smartleadSchemaEntry('emailAccounts.addOauth'),
	'emailAccounts.addSmtp': smartleadSchemaEntry('emailAccounts.addSmtp'),
	'emailAccounts.bulkUpdateConfig': smartleadSchemaEntry(
		'emailAccounts.bulkUpdateConfig',
	),
	'emailAccounts.bulkWarmup': smartleadSchemaEntry('emailAccounts.bulkWarmup'),
	'emailAccounts.bulkWarmupStats': smartleadSchemaEntry(
		'emailAccounts.bulkWarmupStats',
	),
	'emailAccounts.delete': smartleadSchemaEntry('emailAccounts.delete'),
	'emailAccounts.dnsCheck': smartleadSchemaEntry('emailAccounts.dnsCheck'),
	'emailAccounts.domainDeliverability': smartleadSchemaEntry(
		'emailAccounts.domainDeliverability',
	),
	'emailAccounts.get': smartleadSchemaEntry('emailAccounts.get'),
	'emailAccounts.getByEmail': smartleadSchemaEntry('emailAccounts.getByEmail'),
	'emailAccounts.list': smartleadSchemaEntry('emailAccounts.list'),
	'emailAccounts.listTags': smartleadSchemaEntry('emailAccounts.listTags'),
	'emailAccounts.reconnectFailed': smartleadSchemaEntry(
		'emailAccounts.reconnectFailed',
	),
	'emailAccounts.sendWarmupUnblockOtp': smartleadSchemaEntry(
		'emailAccounts.sendWarmupUnblockOtp',
	),
	'emailAccounts.suspend': smartleadSchemaEntry('emailAccounts.suspend'),
	'emailAccounts.unsuspend': smartleadSchemaEntry('emailAccounts.unsuspend'),
	'emailAccounts.update': smartleadSchemaEntry('emailAccounts.update'),
	'emailAccounts.verifyWarmupUnblockOtp': smartleadSchemaEntry(
		'emailAccounts.verifyWarmupUnblockOtp',
	),
	'emailAccounts.warmupSettings': smartleadSchemaEntry(
		'emailAccounts.warmupSettings',
	),
	'emailAccounts.warmupStats': smartleadSchemaEntry(
		'emailAccounts.warmupStats',
	),
	'inbox.associateUntrackedReply': smartleadSchemaEntry(
		'inbox.associateUntrackedReply',
	),
	'inbox.blockDomains': smartleadSchemaEntry('inbox.blockDomains'),
	'inbox.createNote': smartleadSchemaEntry('inbox.createNote'),
	'inbox.createSavedView': smartleadSchemaEntry('inbox.createSavedView'),
	'inbox.createTask': smartleadSchemaEntry('inbox.createTask'),
	'inbox.forward': smartleadSchemaEntry('inbox.forward'),
	'inbox.get': smartleadSchemaEntry('inbox.get'),
	'inbox.getArchived': smartleadSchemaEntry('inbox.getArchived'),
	'inbox.getAssigned': smartleadSchemaEntry('inbox.getAssigned'),
	'inbox.getImportant': smartleadSchemaEntry('inbox.getImportant'),
	'inbox.getMessages': smartleadSchemaEntry('inbox.getMessages'),
	'inbox.getReminders': smartleadSchemaEntry('inbox.getReminders'),
	'inbox.getScheduled': smartleadSchemaEntry('inbox.getScheduled'),
	'inbox.getSent': smartleadSchemaEntry('inbox.getSent'),
	'inbox.getSnoozed': smartleadSchemaEntry('inbox.getSnoozed'),
	'inbox.getUnread': smartleadSchemaEntry('inbox.getUnread'),
	'inbox.getUnreadCount': smartleadSchemaEntry('inbox.getUnreadCount'),
	'inbox.getUntracked': smartleadSchemaEntry('inbox.getUntracked'),
	'inbox.getViews': smartleadSchemaEntry('inbox.getViews'),
	'inbox.ignoreReply': smartleadSchemaEntry('inbox.ignoreReply'),
	'inbox.markRead': smartleadSchemaEntry('inbox.markRead'),
	'inbox.pushToSubsequence': smartleadSchemaEntry('inbox.pushToSubsequence'),
	'inbox.replyStatus': smartleadSchemaEntry('inbox.replyStatus'),
	'inbox.resumeLead': smartleadSchemaEntry('inbox.resumeLead'),
	'inbox.setReminder': smartleadSchemaEntry('inbox.setReminder'),
	'inbox.updateCategory': smartleadSchemaEntry('inbox.updateCategory'),
	'inbox.updateRevenue': smartleadSchemaEntry('inbox.updateRevenue'),
	'inbox.updateTeamMember': smartleadSchemaEntry('inbox.updateTeamMember'),
	'leadCategories.create': smartleadSchemaEntry('leadCategories.create'),
	'leadCategories.delete': smartleadSchemaEntry('leadCategories.delete'),
	'leadCategories.list': smartleadSchemaEntry('leadCategories.list'),
	'leadCategories.update': smartleadSchemaEntry('leadCategories.update'),
	'leadLists.assignTags': smartleadSchemaEntry('leadLists.assignTags'),
	'leadLists.create': smartleadSchemaEntry('leadLists.create'),
	'leadLists.delete': smartleadSchemaEntry('leadLists.delete'),
	'leadLists.get': smartleadSchemaEntry('leadLists.get'),
	'leadLists.getLeads': smartleadSchemaEntry('leadLists.getLeads'),
	'leadLists.getStats': smartleadSchemaEntry('leadLists.getStats'),
	'leadLists.importLeads': smartleadSchemaEntry('leadLists.importLeads'),
	'leadLists.list': smartleadSchemaEntry('leadLists.list'),
	'leadLists.pushBetweenLists': smartleadSchemaEntry(
		'leadLists.pushBetweenLists',
	),
	'leadLists.pushToCampaign': smartleadSchemaEntry('leadLists.pushToCampaign'),
	'leadLists.update': smartleadSchemaEntry('leadLists.update'),
	'leads.bulkPauseResume': smartleadSchemaEntry('leads.bulkPauseResume'),
	'leads.campaignOverview': smartleadSchemaEntry('leads.campaignOverview'),
	'leads.deleteMany': smartleadSchemaEntry('leads.deleteMany'),
	'leads.get': smartleadSchemaEntry('leads.get'),
	'leads.getByEmail': smartleadSchemaEntry('leads.getByEmail'),
	'leads.resubscribe': smartleadSchemaEntry('leads.resubscribe'),
	'leads.sequenceDetails': smartleadSchemaEntry('leads.sequenceDetails'),
	'leads.unsubscribe': smartleadSchemaEntry('leads.unsubscribe'),
	'mailboxTags.assign': smartleadSchemaEntry('mailboxTags.assign'),
	'mailboxTags.create': smartleadSchemaEntry('mailboxTags.create'),
	'mailboxTags.list': smartleadSchemaEntry('mailboxTags.list'),
	'mailboxTags.remove': smartleadSchemaEntry('mailboxTags.remove'),
	'mailboxTags.update': smartleadSchemaEntry('mailboxTags.update'),
	'prospecting.cities': smartleadSchemaEntry('prospecting.cities'),
	'prospecting.company': smartleadSchemaEntry('prospecting.company'),
	'prospecting.countries': smartleadSchemaEntry('prospecting.countries'),
	'prospecting.departments': smartleadSchemaEntry('prospecting.departments'),
	'prospecting.domain': smartleadSchemaEntry('prospecting.domain'),
	'prospecting.fetchContacts': smartleadSchemaEntry(
		'prospecting.fetchContacts',
	),
	'prospecting.fetchProgress': smartleadSchemaEntry(
		'prospecting.fetchProgress',
	),
	'prospecting.fetchedSearches': smartleadSchemaEntry(
		'prospecting.fetchedSearches',
	),
	'prospecting.findEmails': smartleadSchemaEntry('prospecting.findEmails'),
	'prospecting.getContacts': smartleadSchemaEntry('prospecting.getContacts'),
	'prospecting.headCounts': smartleadSchemaEntry('prospecting.headCounts'),
	'prospecting.industries': smartleadSchemaEntry('prospecting.industries'),
	'prospecting.jobTitle': smartleadSchemaEntry('prospecting.jobTitle'),
	'prospecting.keywords': smartleadSchemaEntry('prospecting.keywords'),
	'prospecting.levels': smartleadSchemaEntry('prospecting.levels'),
	'prospecting.recentSearches': smartleadSchemaEntry(
		'prospecting.recentSearches',
	),
	'prospecting.replyAnalytics': smartleadSchemaEntry(
		'prospecting.replyAnalytics',
	),
	'prospecting.revenue': smartleadSchemaEntry('prospecting.revenue'),
	'prospecting.reviewContacts': smartleadSchemaEntry(
		'prospecting.reviewContacts',
	),
	'prospecting.saveSearch': smartleadSchemaEntry('prospecting.saveSearch'),
	'prospecting.savedSearches': smartleadSchemaEntry(
		'prospecting.savedSearches',
	),
	'prospecting.searchAnalytics': smartleadSchemaEntry(
		'prospecting.searchAnalytics',
	),
	'prospecting.searchContacts': smartleadSchemaEntry(
		'prospecting.searchContacts',
	),
	'prospecting.states': smartleadSchemaEntry('prospecting.states'),
	'prospecting.subIndustries': smartleadSchemaEntry(
		'prospecting.subIndustries',
	),
	'prospecting.topup': smartleadSchemaEntry('prospecting.topup'),
	'prospecting.updateFetchedLead': smartleadSchemaEntry(
		'prospecting.updateFetchedLead',
	),
	'prospecting.updateSavedSearch': smartleadSchemaEntry(
		'prospecting.updateSavedSearch',
	),
	'webhooks.create': smartleadSchemaEntry('webhooks.create'),
	'webhooks.delete': smartleadSchemaEntry('webhooks.delete'),
	'webhooks.disableSigning': smartleadSchemaEntry('webhooks.disableSigning'),
	'webhooks.enableSigning': smartleadSchemaEntry('webhooks.enableSigning'),
	'webhooks.eventLogs': smartleadSchemaEntry('webhooks.eventLogs'),
	'webhooks.get': smartleadSchemaEntry('webhooks.get'),
	'webhooks.listDeliveries': smartleadSchemaEntry('webhooks.listDeliveries'),
	'webhooks.listEventTypes': smartleadSchemaEntry('webhooks.listEventTypes'),
	'webhooks.test': smartleadSchemaEntry('webhooks.test'),
	'webhooks.update': smartleadSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof smartleadEndpointsNested>;

export const smartleadEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Check an API key and see which account and plan it belongs to.',
	},
	'account.getKeyInfo': {
		riskLevel: 'read',
		description:
			'See which account or client the API key you are calling with belongs to.',
	},
	'account.sendSingleEmail': {
		riskLevel: 'destructive',
		description:
			'Send one-off transactional email outside of campaigns with attachments.',
	},
	'analytics.campaignList': {
		riskLevel: 'read',
		description:
			'Retrieve list of all campaigns for building selectors and filtering.',
	},
	'analytics.campaignPerformance': {
		riskLevel: 'read',
		description:
			'Get performance metrics for each campaign with engagement rates and lead counts.',
	},
	'analytics.campaignResponseStats': {
		riskLevel: 'read',
		description:
			'Get detailed response analysis per campaign with sentiment breakdown.',
	},
	'analytics.campaignStatusStats': {
		riskLevel: 'read',
		description:
			'Get count of campaigns in each status for operational overview.',
	},
	'analytics.clientList': {
		riskLevel: 'read',
		description:
			'Get list of all clients for agency account filtering and selection.',
	},
	'analytics.clientPerformance': {
		riskLevel: 'read',
		description:
			'Get performance metrics by client for agency reporting and analysis.',
	},
	'analytics.dayWisePositiveReply': {
		riskLevel: 'read',
		description:
			'Get daily positive reply metrics filtered to interested/positive categories only.',
	},
	'analytics.dayWisePositiveSentTime': {
		riskLevel: 'read',
		description:
			'Get positive replies by sent time to optimize sending schedule.',
	},
	'analytics.dayWiseSentTime': {
		riskLevel: 'read',
		description:
			'Get daily breakdown organized by email sent time for schedule analysis.',
	},
	'analytics.dayWiseStats': {
		riskLevel: 'read',
		description:
			'Get day-by-day email engagement breakdown with daily metrics.',
	},
	'analytics.domainWiseHealth': {
		riskLevel: 'read',
		description:
			'Get performance metrics aggregated by email domain for domain analysis.',
	},
	'analytics.emailWiseHealth': {
		riskLevel: 'read',
		description:
			'Get detailed health metrics by individual email account address.',
	},
	'analytics.followupReplyRate': {
		riskLevel: 'read',
		description:
			'Analyze reply rates specifically for follow-up sequences (2, 3, 4+).',
	},
	'analytics.leadCategoryResponse': {
		riskLevel: 'read',
		description:
			'Get lead response breakdown by category type with sentiment distribution.',
	},
	'analytics.leadStats': {
		riskLevel: 'read',
		description:
			'Get comprehensive lead engagement statistics by status and category.',
	},
	'analytics.leadToReplyTime': {
		riskLevel: 'read',
		description:
			'Measure average time from first email sent to first reply received.',
	},
	'analytics.leadsForFirstReply': {
		riskLevel: 'read',
		description:
			'Calculate average leads contacted before receiving first reply.',
	},
	'analytics.mailboxHealth': {
		riskLevel: 'read',
		description:
			'Get overall health and performance statistics for all mailboxes.',
	},
	'analytics.monthWiseClientCount': {
		riskLevel: 'read',
		description:
			'Get monthly breakdown of active clients showing growth trends.',
	},
	'analytics.overview': {
		riskLevel: 'read',
		description:
			'Get account-wide overall statistics for date range with sent, opened, replied metrics.',
	},
	'analytics.providerPerformance': {
		riskLevel: 'read',
		description:
			'Compare performance across email service providers (Gmail, Outlook, SMTP).',
	},
	'analytics.teamBoardStats': {
		riskLevel: 'read',
		description:
			'Get performance metrics by team member for collaboration features.',
	},
	'blockList.add': {
		riskLevel: 'write',
		description: 'Add to Domain Block List.',
	},
	'blockList.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete from Domain Block List.',
	},
	'blockList.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove up to 1000 block list entries by ID in one request.',
	},
	'blockList.export': {
		riskLevel: 'read',
		description: 'Read your whole block list, page by page, with a cursor.',
	},
	'blockList.list': {
		riskLevel: 'read',
		description: 'Get Domain Block List.',
	},
	'campaignLeads.addMany': {
		riskLevel: 'destructive',
		description:
			'Add new leads to a campaign with validation and deduplication.',
	},
	'campaignLeads.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a lead from a campaign and optionally from your account if not used elsewhere.',
	},
	'campaignLeads.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove up to 2000 leads from up to 100 campaigns in one call, with a dry run to preview the counts.',
	},
	'campaignLeads.list': {
		riskLevel: 'read',
		description:
			'Retrieve paginated list of leads in a campaign with advanced filtering options.',
	},
	'campaignLeads.listMessageHistory': {
		riskLevel: 'read',
		description: 'Retrieve message history for multiple leads at once.',
	},
	'campaignLeads.pause': {
		riskLevel: 'write',
		description: 'Temporarily pause a specific lead in a campaign.',
	},
	'campaignLeads.resume': {
		riskLevel: 'destructive',
		description: 'Resume a paused lead with optional delay.',
	},
	'campaignLeads.update': {
		riskLevel: 'write',
		description:
			'Update lead information including contact details and custom fields.',
	},
	'campaignStats.get': {
		riskLevel: 'read',
		description: "Fetch campaign statistics using the campaign's ID.",
	},
	'campaignStats.getByDateRange': {
		riskLevel: 'read',
		description:
			"Fetch campaign statistics using the campaign's ID filtered by date range.",
	},
	'campaignStats.leadStatistics': {
		riskLevel: 'read',
		description: "Fetch campaign lead statistics using the campaign's ID.",
	},
	'campaignStats.mailboxStatistics': {
		riskLevel: 'read',
		description: 'Fetch mailbox statistics specific to a campaign.',
	},
	'campaignStats.sequenceAnalytics': {
		riskLevel: 'read',
		description:
			'Per-sequence and per-variant performance for a campaign, with rates.',
	},
	'campaignStats.topLevel': {
		riskLevel: 'read',
		description: "Fetch a campaign's top level analytics.",
	},
	'campaignStats.topLevelByDate': {
		riskLevel: 'read',
		description: 'Fetch campaign top-level analytics filtered by date range.',
	},
	'campaignWebhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a webhook from a campaign. The webhook id goes in the JSON body, not the path.',
	},
	'campaigns.addEmailAccounts': {
		riskLevel: 'destructive',
		description:
			'Associates one or more email accounts with a campaign for automatic sender rotation.',
	},
	'campaigns.addEmailAccountsByTag': {
		riskLevel: 'destructive',
		description:
			'Attach every mailbox carrying a given tag to a campaign in a single call.',
	},
	'campaigns.addTags': {
		riskLevel: 'write',
		description:
			'Attach one or more tags to one or more campaigns in a single request.',
	},
	'campaigns.allLeadsActivities': {
		riskLevel: 'read',
		description:
			'Retrieve comprehensive activity timeline for all leads across all campaigns with email interactions.',
	},
	'campaigns.assignClient': {
		riskLevel: 'write',
		description:
			"Assign a campaign to a client (or remove its client), optionally applying the client's DNC list.",
	},
	'campaigns.bulkUpdateStatus': {
		riskLevel: 'write',
		description: 'Pause or stop up to 100 campaigns in one request.',
	},
	'campaigns.create': {
		riskLevel: 'write',
		description:
			'Creates a new email campaign with default settings in DRAFTED status.',
	},
	'campaigns.createPromptTemplate': {
		riskLevel: 'write',
		description:
			'Add an AI reply-categorisation prompt and lead categories to a campaign.',
	},
	'campaigns.createSubsequence': {
		riskLevel: 'write',
		description:
			'Create a child campaign (subsequence) with conditional trigger logic.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently and irreversibly deletes a campaign and ALL associated data: sequences, lead-campaign mappings, email statis.',
	},
	'campaigns.diagnostics': {
		riskLevel: 'read',
		description:
			'One read that says whether a campaign can send: status, lead and email counts, disconnected mailboxes, recent send errors and plain-English recommendations.',
	},
	'campaigns.duplicate': {
		riskLevel: 'write',
		description:
			'Creates a copy of an existing campaign including sequences, settings, and optionally sub-sequences and client labels.',
	},
	'campaigns.exportLeads': {
		riskLevel: 'read',
		description:
			'Export all leads from a campaign as a CSV file with complete engagement metrics.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Retrieves comprehensive details for a specific campaign including all configuration settings, schedule, tracking prefere.',
	},
	'campaigns.getEmailAccounts': {
		riskLevel: 'read',
		description:
			'Retrieves all email accounts (sender accounts) associated with and actively rotating for this specific campaign.',
	},
	'campaigns.getLeadHistory': {
		riskLevel: 'read',
		description:
			'Retrieve complete email conversation history for a specific lead.',
	},
	'campaigns.getPromptTemplate': {
		riskLevel: 'read',
		description:
			'Fetch the AI reply-categorisation prompt and lead categories configured on a campaign.',
	},
	'campaigns.getSequences': {
		riskLevel: 'read',
		description:
			'Retrieves all email sequences configured for a campaign, ordered by sequence number.',
	},
	'campaigns.getWebhookSummary': {
		riskLevel: 'read',
		description: 'Get webhook execution summary and statistics for a campaign.',
	},
	'campaigns.getWebhooks': {
		riskLevel: 'read',
		description: 'Retrieve all webhooks configured for a campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Retrieves all email campaigns for the authenticated user with comprehensive campaign data including status, schedule set.',
	},
	'campaigns.markLeadComplete': {
		riskLevel: 'write',
		description: 'Manually mark a lead as completed in the campaign sequence.',
	},
	'campaigns.reallocateMailboxes': {
		riskLevel: 'destructive',
		description:
			"Move leads off mailboxes that were removed from a campaign onto the campaign's attached mailboxes.",
	},
	'campaigns.removeEmailAccounts': {
		riskLevel: 'write',
		description:
			"Disassociates email accounts from a campaign's sender rotation pool.",
	},
	'campaigns.removeTags': {
		riskLevel: 'write',
		description:
			'Detach one or more tags from one or more campaigns in a single request.',
	},
	'campaigns.replyEmailThread': {
		riskLevel: 'destructive',
		description: 'Send a reply email to a lead within campaign context.',
	},
	'campaigns.retriggerWebhooks': {
		riskLevel: 'destructive',
		description: 'Manually retry failed webhook deliveries.',
	},
	'campaigns.saveWebhooks': {
		riskLevel: 'destructive',
		description:
			'Create a new webhook or update existing webhook for campaign events.',
	},
	'campaigns.searchLeads': {
		riskLevel: 'read',
		description:
			"Search and filter a campaign's leads by name/email text, status, category, sequence and more.",
	},
	'campaigns.sendTestEmail': {
		riskLevel: 'destructive',
		description:
			'Send a test email from a specific sequence to verify content and deliverability.',
	},
	'campaigns.unsubscribeLead': {
		riskLevel: 'destructive',
		description:
			'Unsubscribe a lead from a campaign to stop all future emails.',
	},
	'campaigns.updateFolder': {
		riskLevel: 'write',
		description:
			'Move one or more campaigns into a folder, or remove them from their folder.',
	},
	'campaigns.updateLeadCategory': {
		riskLevel: 'write',
		description: 'Assign or change the category for a lead within a campaign.',
	},
	'campaigns.updateLeadEmailAccount': {
		riskLevel: 'write',
		description:
			'Change which email account is used to send to a specific lead.',
	},
	'campaigns.updatePromptTemplate': {
		riskLevel: 'write',
		description:
			"Update the AI reply-categorisation prompt, lead categories or active state of a campaign's template.",
	},
	'campaigns.updateSchedule': {
		riskLevel: 'destructive',
		description: 'Configures when and how frequently campaign emails are sent.',
	},
	'campaigns.updateSequences': {
		riskLevel: 'destructive',
		description: 'Create or update email sequences for multi-step campaigns.',
	},
	'campaigns.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Updates campaign configuration including: tracking settings (enable/disable opens and clicks - array format with DONT_EM.',
	},
	'campaigns.updateSpintaxDistribution': {
		riskLevel: 'write',
		description:
			"Set how spintax variations are distributed across a campaign's leads (incremental or random).",
	},
	'campaigns.updateStatus': {
		riskLevel: 'destructive',
		description: 'Change the status of a campaign (start, pause, stop).',
	},
	'campaigns.updateTeamMember': {
		riskLevel: 'write',
		description: 'Assign or change the team member responsible for a campaign.',
	},
	'clients.createApiKey': {
		riskLevel: 'write',
		description: 'Create an API key scoped to one Smartlead client.',
	},
	'clients.createCodeIntegration': {
		riskLevel: 'write',
		description:
			'Add a code snippet (whitelabel code integration) to a client.',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a client from your account.',
	},
	'clients.deleteApiKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Client API Key.',
	},
	'clients.get': {
		riskLevel: 'read',
		description:
			'Fetch a client, optionally with its permissions, credits, code integrations and whitelabel details.',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'Retrieve all client sub-accounts under your main account.',
	},
	'clients.listApiKeys': {
		riskLevel: 'destructive',
		description: 'List Client API Keys.',
	},
	'clients.resetApiKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reset Client API Key.',
	},
	'clients.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing client sub-account by providing the client ID.',
	},
	'emailAccounts.addOauth': {
		riskLevel: 'destructive',
		description:
			'Connect Gmail or Outlook account using OAuth 2.0 with automatic token refresh.',
	},
	'emailAccounts.addSmtp': {
		riskLevel: 'destructive',
		description:
			'Add new SMTP/IMAP email account with connection validation and optional warmup configuration.',
	},
	'emailAccounts.bulkUpdateConfig': {
		riskLevel: 'destructive',
		description:
			'Update sending settings, warmup settings, tags and client for many email accounts in one call.',
	},
	'emailAccounts.bulkWarmup': {
		riskLevel: 'destructive',
		description:
			'Turn warmup on or off for up to 1000 email accounts in one all-or-nothing request.',
	},
	'emailAccounts.bulkWarmupStats': {
		riskLevel: 'read',
		description:
			'Warmup stats of up to 50 email accounts in one request, over a window of up to 90 days.',
	},
	'emailAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email account and remove it from all campaigns.',
	},
	'emailAccounts.dnsCheck': {
		riskLevel: 'read',
		description:
			'Live MX, SPF, DKIM and DMARC lookup for up to 50 email accounts (read-only).',
	},
	'emailAccounts.domainDeliverability': {
		riskLevel: 'read',
		description:
			'Live DNS check (MX, SPF, DKIM, DMARC), blacklist check and recent bounce and reply rates for one of your sending domains.',
	},
	'emailAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve complete configuration, credentials, and warmup details for a specific email account.',
	},
	'emailAccounts.getByEmail': {
		riskLevel: 'read',
		description:
			'Look up a single email account by its email address instead of paging through every account.',
	},
	'emailAccounts.list': {
		riskLevel: 'read',
		description:
			'Retrieve all email accounts with advanced filtering and pagination options.',
	},
	'emailAccounts.listTags': {
		riskLevel: 'read',
		description: 'Retrieve all inbox tags belonging to the authenticated user.',
	},
	'emailAccounts.reconnectFailed': {
		riskLevel: 'destructive',
		description:
			'Queue a reconnect of all email accounts whose SMTP or IMAP connection has failed.',
	},
	'emailAccounts.sendWarmupUnblockOtp': {
		riskLevel: 'destructive',
		description:
			'Email a one-time password to a warmup-blocked email account so its warmup can be unblocked.',
	},
	'emailAccounts.suspend': {
		riskLevel: 'write',
		description:
			'Temporarily suspend an email account from all sending activities including campaigns and warmup.',
	},
	'emailAccounts.unsuspend': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reactivate a suspended email account and restore sending capabilities.',
	},
	'emailAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update email account settings including sending limits, tracking domain, signature, and client association.',
	},
	'emailAccounts.verifyWarmupUnblockOtp': {
		riskLevel: 'write',
		description:
			'Submit the warmup unblock OTP to unblock and re-activate warmup for an email account.',
	},
	'emailAccounts.warmupSettings': {
		riskLevel: 'destructive',
		description:
			'Configure email warmup parameters to gradually build sender reputation.',
	},
	'emailAccounts.warmupStats': {
		riskLevel: 'read',
		description:
			'Retrieve daily warmup performance statistics for the past 7 days.',
	},
	'inbox.associateUntrackedReply': {
		riskLevel: 'write',
		description:
			"Link an untracked reply to a campaign lead so it shows as that lead's reply in the Master Inbox.",
	},
	'inbox.blockDomains': {
		riskLevel: 'write',
		description: 'Block one or more email domains to prevent future outreach.',
	},
	'inbox.createNote': {
		riskLevel: 'write',
		description: 'Create a note for a specific lead in a campaign.',
	},
	'inbox.createSavedView': {
		riskLevel: 'write',
		description: 'Create a saved Master Inbox view (a named set of filters).',
	},
	'inbox.createTask': {
		riskLevel: 'write',
		description: 'Create a task for a specific lead in a campaign.',
	},
	'inbox.forward': {
		riskLevel: 'destructive',
		description: 'Forward an email to other recipients.',
	},
	'inbox.get': {
		riskLevel: 'read',
		description: 'Fetch a specific master inbox item by its unique identifier.',
	},
	'inbox.getArchived': {
		riskLevel: 'read',
		description: 'Retrieve archived conversations removed from active inbox.',
	},
	'inbox.getAssigned': {
		riskLevel: 'read',
		description:
			'Retrieve all emails and conversations assigned to the authenticated user.',
	},
	'inbox.getImportant': {
		riskLevel: 'read',
		description:
			'Retrieve emails marked as important to prioritize high-value conversations.',
	},
	'inbox.getMessages': {
		riskLevel: 'read',
		description:
			'Retrieve all lead replies across all campaigns in your unified inbox.',
	},
	'inbox.getReminders': {
		riskLevel: 'read',
		description:
			'Retrieve emails with active reminders sorted by reminder time.',
	},
	'inbox.getScheduled': {
		riskLevel: 'read',
		description:
			'Retrieve emails queued for future sending with schedule time sorting.',
	},
	'inbox.getSent': {
		riskLevel: 'read',
		description:
			'Retrieve all sent emails across campaigns with comprehensive filtering and pagination.',
	},
	'inbox.getSnoozed': {
		riskLevel: 'read',
		description: 'Retrieve emails temporarily snoozed for later follow-up.',
	},
	'inbox.getUnread': {
		riskLevel: 'read',
		description:
			'Retrieve all unread replies from leads to ensure no important responses are missed.',
	},
	'inbox.getUnreadCount': {
		riskLevel: 'read',
		description:
			'Count unread replies in the master inbox without fetching the messages.',
	},
	'inbox.getUntracked': {
		riskLevel: 'read',
		description: 'Retrieve replies not tracked by SmartLead campaigns.',
	},
	'inbox.getViews': {
		riskLevel: 'read',
		description: 'Retrieve emails based on saved custom filter views.',
	},
	'inbox.ignoreReply': {
		riskLevel: 'write',
		description:
			'Mark a reply as ignored (not counted as a reply), or count it again.',
	},
	'inbox.markRead': {
		riskLevel: 'write',
		description: 'Mark emails as read or unread.',
	},
	'inbox.pushToSubsequence': {
		riskLevel: 'destructive',
		description:
			'Move a lead to a subsequence (child campaign) for targeted follow-up.',
	},
	'inbox.replyStatus': {
		riskLevel: 'read',
		description:
			'Check the delivery status of a sent reply from the unified inbox.',
	},
	'inbox.resumeLead': {
		riskLevel: 'destructive',
		description: 'Resume a paused lead in a campaign with optional delay.',
	},
	'inbox.setReminder': {
		riskLevel: 'write',
		description: 'Set a reminder for a specific lead conversation.',
	},
	'inbox.updateCategory': {
		riskLevel: 'write',
		description:
			'Update the name, sentiment, or colour of a custom lead category.',
	},
	'inbox.updateRevenue': {
		riskLevel: 'write',
		description:
			'Update the revenue value associated with a lead for ROI tracking.',
	},
	'inbox.updateTeamMember': {
		riskLevel: 'write',
		description: 'Assign or reassign a lead to a specific team member.',
	},
	'leadCategories.create': {
		riskLevel: 'write',
		description: 'Create a custom lead category for your account.',
	},
	'leadCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom lead category that is not assigned to any lead.',
	},
	'leadCategories.list': {
		riskLevel: 'read',
		description:
			'Retrieve all available lead categories including global and user-specific categories.',
	},
	'leadCategories.update': {
		riskLevel: 'write',
		description:
			'Update the name, sentiment, or colour of a custom lead category.',
	},
	'leadLists.assignTags': {
		riskLevel: 'write',
		description: 'Add or remove tags from one or more lead lists.',
	},
	'leadLists.create': {
		riskLevel: 'write',
		description:
			'Create a new lead list for organizing and segmenting your leads.',
	},
	'leadLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a lead list by its ID.',
	},
	'leadLists.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific lead list by its ID.',
	},
	'leadLists.getLeads': {
		riskLevel: 'read',
		description:
			'Read the leads inside a lead list, newest first, with cursor paging.',
	},
	'leadLists.getStats': {
		riskLevel: 'read',
		description:
			'Count the leads in a lead list: total, active in a campaign, and not active.',
	},
	'leadLists.importLeads': {
		riskLevel: 'write',
		description: 'Import leads into a specific lead list.',
	},
	'leadLists.list': {
		riskLevel: 'read',
		description:
			'Retrieve all lead lists with optional filtering and pagination.',
	},
	'leadLists.pushBetweenLists': {
		riskLevel: 'write',
		description: 'Copy or move leads from one list to another.',
	},
	'leadLists.pushToCampaign': {
		riskLevel: 'destructive',
		description: 'Push leads from a list or by IDs to a campaign.',
	},
	'leadLists.update': {
		riskLevel: 'write',
		description: 'Update the name of an existing lead list.',
	},
	'leads.bulkPauseResume': {
		riskLevel: 'destructive',
		description:
			'Pause or resume up to 100 leads of one campaign in a single call.',
	},
	'leads.campaignOverview': {
		riskLevel: 'read',
		description:
			"Get a lead's details and every campaign it is in, with its status and current sequence step in each.",
	},
	'leads.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete up to 10,000 leads from your account, including from every campaign and list.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Retrieve detailed information about a specific lead.',
	},
	'leads.getByEmail': {
		riskLevel: 'read',
		description:
			'Search for a lead by email address and retrieve all associated campaign data.',
	},
	'leads.resubscribe': {
		riskLevel: 'destructive',
		description:
			'Undo an API unsubscribe for up to 100 leads, at account, campaign or client level.',
	},
	'leads.sequenceDetails': {
		riskLevel: 'read',
		description:
			'Get the send status of every sequence step for a lead in a campaign.',
	},
	'leads.unsubscribe': {
		riskLevel: 'destructive',
		description:
			'Globally unsubscribe a lead from all current and future campaigns.',
	},
	'mailboxTags.assign': {
		riskLevel: 'write',
		description: 'Add tags to one or more email accounts.',
	},
	'mailboxTags.create': {
		riskLevel: 'write',
		description:
			'Create a new tag that can be used across email accounts and leads.',
	},
	'mailboxTags.list': {
		riskLevel: 'read',
		description:
			'Get tags associated with specific email accounts by email address.',
	},
	'mailboxTags.remove': {
		riskLevel: 'write',
		description: 'Remove tags from one or more email accounts.',
	},
	'mailboxTags.update': {
		riskLevel: 'write',
		description: "Update an existing email account tag's name and color.",
	},
	'prospecting.cities': {
		riskLevel: 'read',
		description: 'List cities for the authenticated user - GET /cities.',
	},
	'prospecting.company': {
		riskLevel: 'read',
		description: 'List companies for the authenticated user - GET /company.',
	},
	'prospecting.countries': {
		riskLevel: 'read',
		description: 'List countries for the authenticated user - GET /countries.',
	},
	'prospecting.departments': {
		riskLevel: 'read',
		description:
			'List departments for the authenticated user - GET /departments.',
	},
	'prospecting.domain': {
		riskLevel: 'read',
		description: 'List domains for the authenticated user - GET /domain.',
	},
	'prospecting.fetchContacts': {
		riskLevel: 'destructive',
		description:
			'Fetch contact emails by filter or by IDs - POST /fetch-contacts.',
	},
	'prospecting.fetchProgress': {
		riskLevel: 'read',
		description:
			'Check the progress of an email fetch for one of your searches - GET /fetch-contacts-v2/progress/{filter_id}.',
	},
	'prospecting.fetchedSearches': {
		riskLevel: 'read',
		description:
			'Retrieve fetched leads (search filters with fetch data) for the authenticated user - GET /search-filters/fetched-searches.',
	},
	'prospecting.findEmails': {
		riskLevel: 'destructive',
		description:
			'Find email addresses for up to 10 contacts - POST /search-contacts/find-emails.',
	},
	'prospecting.getContacts': {
		riskLevel: 'read',
		description:
			'Retrieve saved contacts by filter or by adapt IDs - POST /get-contacts.',
	},
	'prospecting.headCounts': {
		riskLevel: 'read',
		description:
			'List head counts (company size ranges) for the authenticated user - GET /head-counts.',
	},
	'prospecting.industries': {
		riskLevel: 'read',
		description:
			'List industries for the authenticated user - GET /industries.',
	},
	'prospecting.jobTitle': {
		riskLevel: 'read',
		description: 'List job titles for the authenticated user - GET /job-title.',
	},
	'prospecting.keywords': {
		riskLevel: 'read',
		description: 'List keywords for the authenticated user - GET /keywords.',
	},
	'prospecting.levels': {
		riskLevel: 'read',
		description:
			'List levels (job/seniority levels) for the authenticated user - GET /levels.',
	},
	'prospecting.recentSearches': {
		riskLevel: 'read',
		description:
			'Retrieve recent searches (search filters) for the authenticated user - GET /search-filters/recent-searches.',
	},
	'prospecting.replyAnalytics': {
		riskLevel: 'read',
		description:
			'Retrieve reply analytics (replied count, trend) for the authenticated user - GET /reply-analytics.',
	},
	'prospecting.revenue': {
		riskLevel: 'read',
		description:
			'List active revenue options for the authenticated user - GET /revenue.',
	},
	'prospecting.reviewContacts': {
		riskLevel: 'write',
		description:
			'Review/update contacts for a filter (sync metrics and status) - PATCH /review-contacts/:filter_id.',
	},
	'prospecting.saveSearch': {
		riskLevel: 'write',
		description:
			'Save a search filter for the authenticated user - POST /search-filters/save-search.',
	},
	'prospecting.savedSearches': {
		riskLevel: 'read',
		description:
			'Retrieve saved searches (search filters) for the authenticated user - GET /search-filters/saved-searches.',
	},
	'prospecting.searchAnalytics': {
		riskLevel: 'read',
		description:
			'Retrieve search analytics (leads found, emails fetched, credits) for the authenticated user - GET /search-analytics.',
	},
	'prospecting.searchContacts': {
		riskLevel: 'read',
		description: 'Search for contacts with filters - POST /search-contacts.',
	},
	'prospecting.states': {
		riskLevel: 'read',
		description: 'List states for the authenticated user - GET /states.',
	},
	'prospecting.subIndustries': {
		riskLevel: 'read',
		description:
			'List sub-industries for the authenticated user - GET /sub-industries.',
	},
	'prospecting.topup': {
		riskLevel: 'destructive',
		description:
			'Buy Smart Prospect top-up credits with your saved card, safely retryable with an Idempotency-Key - POST /billing/topup.',
	},
	'prospecting.updateFetchedLead': {
		riskLevel: 'write',
		description:
			'Update a fetched lead (search string/name) by ID - PUT /search-filters/fetched-searches/:id.',
	},
	'prospecting.updateSavedSearch': {
		riskLevel: 'write',
		description:
			'Update a saved search (search string/name) by ID - PUT /search-filters/save-search/:id.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create webhook to receive real-time notifications for campaign events like opens, clicks, and replies.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a campaign webhook and stop all event notifications.',
	},
	'webhooks.disableSigning': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Turn Off Webhook Signing.',
	},
	'webhooks.enableSigning': {
		riskLevel: 'destructive',
		description:
			'Turn on, rotate or turn off Standard Webhooks signing for a webhook, so your receiver can verify each delivery came from SmartLead.',
	},
	'webhooks.eventLogs': {
		riskLevel: 'read',
		description:
			'Delivery attempts of your webhooks in the last 3 days, newest first, 100 per page.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get configuration details for a specific webhook by ID.',
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			"A webhook's delivery attempts from the last 30 days, newest first, with cursor paging.",
	},
	'webhooks.listEventTypes': {
		riskLevel: 'read',
		description: 'The event types a campaign webhook can subscribe to.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description:
			"Send one test event to a webhook's saved URL and see what the URL answered.",
	},
	'webhooks.update': {
		riskLevel: 'write',
		description: 'Update the configuration of an existing webhook.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof smartleadEndpointsNested
>;
