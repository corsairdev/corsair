// Generated with endpoints/operation-types.ts from the ZohoSalesIQ API reference:
// one entry per operation in zohosalesiq-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohosalesiqSchemaEntry } from './openapi-schema';
import { createZohoSalesIQOperation as op } from './operations';

export const zohosalesiqEndpointsNested = {
	aiBots: {
		getAnswerbot: op('aiBots.getAnswerbot'),
		previewAnswerbotMessagehandler: op('aiBots.previewAnswerbotMessagehandler'),
	},
	articleCategories: {
		createArticleCategory: op('articleCategories.createArticleCategory'),
		getArticleCategory: op('articleCategories.getArticleCategory'),
		updateArticleCategory: op('articleCategories.updateArticleCategory'),
	},
	articleLanguages: {
		updateArticleLanguage: op('articleLanguages.updateArticleLanguage'),
	},
	articles: {
		create: op('articles.create'),
		createTranslation: op('articles.createTranslation'),
		createTranslationTitles: op('articles.createTranslationTitles'),
		delete: op('articles.delete'),
		deleteMany: op('articles.deleteMany'),
		get: op('articles.get'),
		list: op('articles.list'),
		updateTranslation: op('articles.updateTranslation'),
		updateTranslations: op('articles.updateTranslations'),
	},
	blockedIps: {
		addBlockedIpComment: op('blockedIps.addBlockedIpComment'),
		blockIp: op('blockedIps.blockIp'),
		getBlockedIp: op('blockedIps.getBlockedIp'),
		getBlockedIpActivities: op('blockedIps.getBlockedIpActivities'),
		getBlockedIpComment: op('blockedIps.getBlockedIpComment'),
		updateBlockedIpComment: op('blockedIps.updateBlockedIpComment'),
		updateBlockedIpStatus: op('blockedIps.updateBlockedIpStatus'),
	},
	bots: {
		create: op('bots.create'),
		generateWebhookKey: op('bots.generateWebhookKey'),
		get: op('bots.get'),
		getContextHandler: op('bots.getContextHandler'),
		getExecutionLogConversation: op('bots.getExecutionLogConversation'),
		getExecutionLogData: op('bots.getExecutionLogData'),
		getFailureHandler: op('bots.getFailureHandler'),
		getMessageHandler: op('bots.getMessageHandler'),
		getPreviewExecutionLogData: op('bots.getPreviewExecutionLogData'),
		getTriggerHandler: op('bots.getTriggerHandler'),
		invokeMessageHandler: op('bots.invokeMessageHandler'),
		invokeTriggerHandler: op('bots.invokeTriggerHandler'),
		list: op('bots.list'),
		update: op('bots.update'),
		updateHandlers: op('bots.updateHandlers'),
		uploadPreviewFile: op('bots.uploadPreviewFile'),
	},
	calls: {
		get: op('calls.get'),
		list: op('calls.list'),
	},
	chatMonitors: {
		create: op('chatMonitors.create'),
		delete: op('chatMonitors.delete'),
		get: op('chatMonitors.get'),
		list: op('chatMonitors.list'),
		update: op('chatMonitors.update'),
	},
	companies: {
		createCompany: op('companies.createCompany'),
		get: op('companies.get'),
		updateCompany: op('companies.updateCompany'),
	},
	contacts: {
		createNew: op('contacts.createNew'),
		createView: op('contacts.createView'),
		get: op('contacts.get'),
		update: op('contacts.update'),
		updateView: op('contacts.updateView'),
	},
	conversationTags: {
		associateConversationTags: op('conversationTags.associateConversationTags'),
		conversationTags: {
			delete: op('conversationTags.conversationTags.delete'),
		},
		getConversationTags: op('conversationTags.getConversationTags'),
		updateConversationTags: op('conversationTags.updateConversationTags'),
	},
	conversations: {
		assignMissed: op('conversations.assignMissed'),
		blockIpFrom: op('conversations.blockIpFrom'),
		bulkTagAssociate: op('conversations.bulkTagAssociate'),
		close: op('conversations.close'),
		closeMissed: op('conversations.closeMissed'),
		convertCallToChat: op('conversations.convertCallToChat'),
		deleteMany: op('conversations.deleteMany'),
		emailTranscript: op('conversations.emailTranscript'),
		export: op('conversations.export'),
		exportList: op('conversations.exportList'),
		getTranslatedMessages: op('conversations.getTranslatedMessages'),
		initiateProactive: op('conversations.initiateProactive'),
		inviteOperatorTo: op('conversations.inviteOperatorTo'),
		reassign: op('conversations.reassign'),
		reopen: op('conversations.reopen'),
		scheduleClose: op('conversations.scheduleClose'),
		shareFile: op('conversations.shareFile'),
		translateMessages: op('conversations.translateMessages'),
		updateCustomInfo: op('conversations.updateCustomInfo'),
		updateVisitorIn: op('conversations.updateVisitorIn'),
	},
	departments: {
		addOperatorsTo: op('departments.addOperatorsTo'),
		create: op('departments.create'),
		delete: op('departments.delete'),
		disable: op('departments.disable'),
		enable: op('departments.enable'),
		get: op('departments.get'),
		getPresence: op('departments.getPresence'),
		list: op('departments.list'),
		operators: {
			remove: op('departments.operators.remove'),
		},
		update: op('departments.update'),
	},
	emailTemplates: {
		createEmailTemplate: op('emailTemplates.createEmailTemplate'),
		getEmailTemplate: op('emailTemplates.getEmailTemplate'),
		updateEmailTemplate: op('emailTemplates.updateEmailTemplate'),
	},
	faq: {
		addTranslationFollowup: op('faq.addTranslationFollowup'),
		create: op('faq.create'),
		createTranslationQuestion: op('faq.createTranslationQuestion'),
		deleteMany: op('faq.deleteMany'),
		downloadTranslationAttachment: op('faq.downloadTranslationAttachment'),
		getFaqdetails: op('faq.getFaqdetails'),
		updateTranslation: op('faq.updateTranslation'),
		uploadTranslationAttachment: op('faq.uploadTranslationAttachment'),
	},
	faqCategories: {
		createFaqCategory: op('faqCategories.createFaqCategory'),
		getFaqCategory: op('faqCategories.getFaqCategory'),
		updateFaqCategory: op('faqCategories.updateFaqCategory'),
	},
	faqLanguages: {
		getFaqLanguages: op('faqLanguages.getFaqLanguages'),
		updateFaqLanguage: op('faqLanguages.updateFaqLanguage'),
	},
	feedback: {
		exportsFeedbacks: op('feedback.exportsFeedbacks'),
		get: op('feedback.get'),
		getFeedBackChat: op('feedback.getFeedBackChat'),
		listFeedbacks: op('feedback.listFeedbacks'),
	},
	integrations: {
		addTicket: op('integrations.addTicket'),
		associateTicket: op('integrations.associateTicket'),
		authenticate: op('integrations.authenticate'),
		get: op('integrations.get'),
		getAccounts: op('integrations.getAccounts'),
		getAppFields: op('integrations.getAppFields'),
		getAppUsers: op('integrations.getAppUsers'),
		getAppointment: op('integrations.getAppointment'),
		getConversation: op('integrations.getConversation'),
		getConversationData: op('integrations.getConversationData'),
		getDepartments: op('integrations.getDepartments'),
		getTicket: op('integrations.getTicket'),
		getWorkspaces: op('integrations.getWorkspaces'),
		updateApp: op('integrations.updateApp'),
		updateBrandOrgMapping: op('integrations.updateBrandOrgMapping'),
		updateConfig: op('integrations.updateConfig'),
		updateConversationAction: op('integrations.updateConversationAction'),
		updateConversationSubAction: op('integrations.updateConversationSubAction'),
		updateDepartment: op('integrations.updateDepartment'),
		updateMailingList: op('integrations.updateMailingList'),
		updateOperator: op('integrations.updateOperator'),
		updateTicket: op('integrations.updateTicket'),
	},
	leads: {
		createCustomView: op('leads.createCustomView'),
		createNew: op('leads.createNew'),
		get: op('leads.get'),
		update: op('leads.update'),
		updateViews: op('leads.updateViews'),
	},
	line: {
		connectAccountToApp: op('line.connectAccountToApp'),
		createChannelConfiguration: op('line.createChannelConfiguration'),
		getChannelConfiguration: op('line.getChannelConfiguration'),
		updateChannelConfiguration: op('line.updateChannelConfiguration'),
	},
	messages: {
		downloadConversationAttachment: op(
			'messages.downloadConversationAttachment',
		),
		editInConversation: op('messages.editInConversation'),
		getConversation: op('messages.getConversation'),
		getSpecific: op('messages.getSpecific'),
		inConversation: {
			delete: op('messages.inConversation.delete'),
		},
		markAsRead: op('messages.markAsRead'),
		markAsReadBulk: op('messages.markAsReadBulk'),
		replyTo: op('messages.replyTo'),
		resend: op('messages.resend'),
		sendInConversation: op('messages.sendInConversation'),
	},
	notes: {
		addConversations: op('notes.addConversations'),
		conversations: {
			delete: op('notes.conversations.delete'),
		},
		getConversations: op('notes.getConversations'),
		listConversations: op('notes.listConversations'),
		updateConversations: op('notes.updateConversations'),
	},
	operators: {
		addDepartmentsTo: op('operators.addDepartmentsTo'),
		create: op('operators.create'),
		delete: op('operators.delete'),
		departments: {
			remove: op('operators.departments.remove'),
		},
		disable: op('operators.disable'),
		enable: op('operators.enable'),
		get: op('operators.get'),
		getStatus: op('operators.getStatus'),
		list: op('operators.list'),
		me: op('operators.me'),
		update: op('operators.update'),
		updateStatus: op('operators.updateStatus'),
	},
	participants: {
		acceptTransferRequestInconversation: op(
			'participants.acceptTransferRequestInconversation',
		),
		activeWhishperModeInConversation: op(
			'participants.activeWhishperModeInConversation',
		),
		addOperatorInConversation: op('participants.addOperatorInConversation'),
		joinInConversation: op('participants.joinInConversation'),
		operatorInConversation: {
			delete: op('participants.operatorInConversation.delete'),
		},
		pickupConversation: op('participants.pickupConversation'),
		rejectTrasferRequestInConversation: op(
			'participants.rejectTrasferRequestInConversation',
		),
		takeoverBotConversation: op('participants.takeoverBotConversation'),
		transferConversation: op('participants.transferConversation'),
	},
	plugs: {
		create: op('plugs.create'),
		generateExecutionKey: op('plugs.generateExecutionKey'),
		generateWebhookKey: op('plugs.generateWebhookKey'),
		get: op('plugs.get'),
		getExecutors: op('plugs.getExecutors'),
		update: op('plugs.update'),
		updateExecutors: op('plugs.updateExecutors'),
	},
	portals: {
		create: op('portals.create'),
		get: op('portals.get'),
		getProfile: op('portals.getProfile'),
		join: op('portals.join'),
		list: op('portals.list'),
		toggle: op('portals.toggle'),
		update: op('portals.update'),
		updateOwner: op('portals.updateOwner'),
		updateProfile: op('portals.updateProfile'),
	},
	resourceCategories: {
		createResourceCategory: op('resourceCategories.createResourceCategory'),
		getResourceCategory: op('resourceCategories.getResourceCategory'),
		updateResourceCategory: op('resourceCategories.updateResourceCategory'),
	},
	resourceImports: {
		toExportResourcesImportRow: op(
			'resourceImports.toExportResourcesImportRow',
		),
		toGetImportHistory: op('resourceImports.toGetImportHistory'),
		toGetOngoingStatusResou: op('resourceImports.toGetOngoingStatusResou'),
		toGetRowImportResources: op('resourceImports.toGetRowImportResources'),
		toGetSheetMetaInformations: op(
			'resourceImports.toGetSheetMetaInformations',
		),
		toValidateAgainOrImportRe: op('resourceImports.toValidateAgainOrImportRe'),
		toValidateResources: op('resourceImports.toValidateResources'),
		toValidateRowResources: op('resourceImports.toValidateRowResources'),
	},
	resourceLanguages: {
		updateResourceLanguage: op('resourceLanguages.updateResourceLanguage'),
	},
	routingRules: {
		createVisitorRoutingRule: op('routingRules.createVisitorRoutingRule'),
		getVisitorRoutingCommonRule: op('routingRules.getVisitorRoutingCommonRule'),
		getVisitorRoutingRule: op('routingRules.getVisitorRoutingRule'),
		getVisitorRoutingRules: op('routingRules.getVisitorRoutingRules'),
		updateVisitorRoutingCommonRule: op(
			'routingRules.updateVisitorRoutingCommonRule',
		),
		updateVisitorRoutingRule: op('routingRules.updateVisitorRoutingRule'),
		visitorRoutingRule: {
			delete: op('routingRules.visitorRoutingRule.delete'),
		},
	},
	settings: {
		getPortal: op('settings.getPortal'),
		resendEmailConfirmation: op('settings.resendEmailConfirmation'),
		updatePortal: op('settings.updatePortal'),
	},
	spammers: {
		addComment: op('spammers.addComment'),
		block: op('spammers.block'),
		blockFromChat: op('spammers.blockFromChat'),
		get: op('spammers.get'),
		getActivities: op('spammers.getActivities'),
		getComment: op('spammers.getComment'),
		getHistory: op('spammers.getHistory'),
		updateComment: op('spammers.updateComment'),
		updateStatus: op('spammers.updateStatus'),
	},
	tags: {
		delete: {
			delete: op('tags.delete.delete'),
		},
		deleteSpecific: {
			delete: op('tags.deleteSpecific.delete'),
		},
		disassociateWithC: {
			delete: op('tags.disassociateWithC.delete'),
		},
		toArchiveSpecific: op('tags.toArchiveSpecific'),
		toAssociateWithComp: op('tags.toAssociateWithComp'),
		toAssociateWithCont: op('tags.toAssociateWithCont'),
		toAssociateWithConv: op('tags.toAssociateWithConv'),
		toAssociateWithVisi: op('tags.toAssociateWithVisi'),
		toCreate: op('tags.toCreate'),
		toGet: op('tags.toGet'),
		toGetForSpecif: op('tags.toGetForSpecif'),
		toGetForSpecif1: op('tags.toGetForSpecif1'),
		toGetForSpecif2: op('tags.toGetForSpecif2'),
		toGetForSpecif3: op('tags.toGetForSpecif3'),
		toGetNamesFromOpen: op('tags.toGetNamesFromOpen'),
		toPerformBulkAssociati: op('tags.toPerformBulkAssociati'),
		toPerformBulkAssociati1: op('tags.toPerformBulkAssociati1'),
		toUpdate: op('tags.toUpdate'),
		toUpdateAssociateDisasso: op('tags.toUpdateAssociateDisasso'),
		toUpdateAssociateDisasso1: op('tags.toUpdateAssociateDisasso1'),
		toUpdateAssociateDisasso2: op('tags.toUpdateAssociateDisasso2'),
		toUpdateAssociateDisasso3: op('tags.toUpdateAssociateDisasso3'),
	},
	telegram: {
		connectBotToApp: op('telegram.connectBotToApp'),
		createChannelConfiguration: op('telegram.createChannelConfiguration'),
		getChannelConfiguration: op('telegram.getChannelConfiguration'),
		updateChannelConfiguration: op('telegram.updateChannelConfiguration'),
	},
	tracking: {
		addDoNotTrackComment: op('tracking.addDoNotTrackComment'),
		addDoNotTrackIp: op('tracking.addDoNotTrackIp'),
		getDoNotTrackActivities: op('tracking.getDoNotTrackActivities'),
		getDoNotTrackComment: op('tracking.getDoNotTrackComment'),
		getDoNotTrackIp: op('tracking.getDoNotTrackIp'),
		updateDoNotTrackComment: op('tracking.updateDoNotTrackComment'),
		updateDoNotTrackStatus: op('tracking.updateDoNotTrackStatus'),
	},
	trackingPresets: {
		createTrackingPreset: op('trackingPresets.createTrackingPreset'),
		getTrackingPreset: op('trackingPresets.getTrackingPreset'),
		trackingPreset: {
			delete: op('trackingPresets.trackingPreset.delete'),
		},
		updateTrackingPreset: op('trackingPresets.updateTrackingPreset'),
	},
	triggers: {
		createRules: op('triggers.createRules'),
		getRule: op('triggers.getRule'),
		getRules: op('triggers.getRules'),
		rule: {
			delete: op('triggers.rule.delete'),
		},
		updateRule: op('triggers.updateRule'),
	},
	users: {
		createView: op('users.createView'),
		get: op('users.get'),
		update: op('users.update'),
		updateViews: op('users.updateViews'),
	},
	weChat: {
		connectAccountToApp: op('weChat.connectAccountToApp'),
		createChannelConfiguration: op('weChat.createChannelConfiguration'),
		getChannelConfiguration: op('weChat.getChannelConfiguration'),
		getServerIpAddresses: op('weChat.getServerIpAddresses'),
		updateChannelConfiguration: op('weChat.updateChannelConfiguration'),
	},
	webpages: {
		create: op('webpages.create'),
		generateTitle: op('webpages.generateTitle'),
		get: op('webpages.get'),
		getSyncStatus: op('webpages.getSyncStatus'),
		sync: op('webpages.sync'),
		syncSelected: op('webpages.syncSelected'),
		update: op('webpages.update'),
	},
	whatsApp: {
		connectPhoneNumberToApp: op('whatsApp.connectPhoneNumberToApp'),
		createChannelConfiguration: op('whatsApp.createChannelConfiguration'),
		createMessageTemplate: op('whatsApp.createMessageTemplate'),
		createTemplateTranslation: op('whatsApp.createTemplateTranslation'),
		getChannelConfiguration: op('whatsApp.getChannelConfiguration'),
		getFacebookManagerStatus: op('whatsApp.getFacebookManagerStatus'),
		getMessageTemplate: op('whatsApp.getMessageTemplate'),
		getTemplateTranslation: op('whatsApp.getTemplateTranslation'),
		getWalletCredits: op('whatsApp.getWalletCredits'),
		initiatePhoneOtp: op('whatsApp.initiatePhoneOtp'),
		purchaseWalletCredits: op('whatsApp.purchaseWalletCredits'),
		updateChannelConfiguration: op('whatsApp.updateChannelConfiguration'),
		updateMessageTemplate: op('whatsApp.updateMessageTemplate'),
		updateTemplateTranslation: op('whatsApp.updateTemplateTranslation'),
		verifyPhoneNumberOtp: op('whatsApp.verifyPhoneNumberOtp'),
	},
} as const;

export const zohosalesiqEndpointSchemas = {
	'aiBots.getAnswerbot': zohosalesiqSchemaEntry('aiBots.getAnswerbot'),
	'aiBots.previewAnswerbotMessagehandler': zohosalesiqSchemaEntry(
		'aiBots.previewAnswerbotMessagehandler',
	),
	'articleCategories.createArticleCategory': zohosalesiqSchemaEntry(
		'articleCategories.createArticleCategory',
	),
	'articleCategories.getArticleCategory': zohosalesiqSchemaEntry(
		'articleCategories.getArticleCategory',
	),
	'articleCategories.updateArticleCategory': zohosalesiqSchemaEntry(
		'articleCategories.updateArticleCategory',
	),
	'articleLanguages.updateArticleLanguage': zohosalesiqSchemaEntry(
		'articleLanguages.updateArticleLanguage',
	),
	'articles.create': zohosalesiqSchemaEntry('articles.create'),
	'articles.createTranslation': zohosalesiqSchemaEntry(
		'articles.createTranslation',
	),
	'articles.createTranslationTitles': zohosalesiqSchemaEntry(
		'articles.createTranslationTitles',
	),
	'articles.delete': zohosalesiqSchemaEntry('articles.delete'),
	'articles.deleteMany': zohosalesiqSchemaEntry('articles.deleteMany'),
	'articles.get': zohosalesiqSchemaEntry('articles.get'),
	'articles.list': zohosalesiqSchemaEntry('articles.list'),
	'articles.updateTranslation': zohosalesiqSchemaEntry(
		'articles.updateTranslation',
	),
	'articles.updateTranslations': zohosalesiqSchemaEntry(
		'articles.updateTranslations',
	),
	'blockedIps.addBlockedIpComment': zohosalesiqSchemaEntry(
		'blockedIps.addBlockedIpComment',
	),
	'blockedIps.blockIp': zohosalesiqSchemaEntry('blockedIps.blockIp'),
	'blockedIps.getBlockedIp': zohosalesiqSchemaEntry('blockedIps.getBlockedIp'),
	'blockedIps.getBlockedIpActivities': zohosalesiqSchemaEntry(
		'blockedIps.getBlockedIpActivities',
	),
	'blockedIps.getBlockedIpComment': zohosalesiqSchemaEntry(
		'blockedIps.getBlockedIpComment',
	),
	'blockedIps.updateBlockedIpComment': zohosalesiqSchemaEntry(
		'blockedIps.updateBlockedIpComment',
	),
	'blockedIps.updateBlockedIpStatus': zohosalesiqSchemaEntry(
		'blockedIps.updateBlockedIpStatus',
	),
	'bots.create': zohosalesiqSchemaEntry('bots.create'),
	'bots.generateWebhookKey': zohosalesiqSchemaEntry('bots.generateWebhookKey'),
	'bots.get': zohosalesiqSchemaEntry('bots.get'),
	'bots.getContextHandler': zohosalesiqSchemaEntry('bots.getContextHandler'),
	'bots.getExecutionLogConversation': zohosalesiqSchemaEntry(
		'bots.getExecutionLogConversation',
	),
	'bots.getExecutionLogData': zohosalesiqSchemaEntry(
		'bots.getExecutionLogData',
	),
	'bots.getFailureHandler': zohosalesiqSchemaEntry('bots.getFailureHandler'),
	'bots.getMessageHandler': zohosalesiqSchemaEntry('bots.getMessageHandler'),
	'bots.getPreviewExecutionLogData': zohosalesiqSchemaEntry(
		'bots.getPreviewExecutionLogData',
	),
	'bots.getTriggerHandler': zohosalesiqSchemaEntry('bots.getTriggerHandler'),
	'bots.invokeMessageHandler': zohosalesiqSchemaEntry(
		'bots.invokeMessageHandler',
	),
	'bots.invokeTriggerHandler': zohosalesiqSchemaEntry(
		'bots.invokeTriggerHandler',
	),
	'bots.list': zohosalesiqSchemaEntry('bots.list'),
	'bots.update': zohosalesiqSchemaEntry('bots.update'),
	'bots.updateHandlers': zohosalesiqSchemaEntry('bots.updateHandlers'),
	'bots.uploadPreviewFile': zohosalesiqSchemaEntry('bots.uploadPreviewFile'),
	'calls.get': zohosalesiqSchemaEntry('calls.get'),
	'calls.list': zohosalesiqSchemaEntry('calls.list'),
	'chatMonitors.create': zohosalesiqSchemaEntry('chatMonitors.create'),
	'chatMonitors.delete': zohosalesiqSchemaEntry('chatMonitors.delete'),
	'chatMonitors.get': zohosalesiqSchemaEntry('chatMonitors.get'),
	'chatMonitors.list': zohosalesiqSchemaEntry('chatMonitors.list'),
	'chatMonitors.update': zohosalesiqSchemaEntry('chatMonitors.update'),
	'companies.createCompany': zohosalesiqSchemaEntry('companies.createCompany'),
	'companies.get': zohosalesiqSchemaEntry('companies.get'),
	'companies.updateCompany': zohosalesiqSchemaEntry('companies.updateCompany'),
	'contacts.createNew': zohosalesiqSchemaEntry('contacts.createNew'),
	'contacts.createView': zohosalesiqSchemaEntry('contacts.createView'),
	'contacts.get': zohosalesiqSchemaEntry('contacts.get'),
	'contacts.update': zohosalesiqSchemaEntry('contacts.update'),
	'contacts.updateView': zohosalesiqSchemaEntry('contacts.updateView'),
	'conversationTags.associateConversationTags': zohosalesiqSchemaEntry(
		'conversationTags.associateConversationTags',
	),
	'conversationTags.conversationTags.delete': zohosalesiqSchemaEntry(
		'conversationTags.conversationTags.delete',
	),
	'conversationTags.getConversationTags': zohosalesiqSchemaEntry(
		'conversationTags.getConversationTags',
	),
	'conversationTags.updateConversationTags': zohosalesiqSchemaEntry(
		'conversationTags.updateConversationTags',
	),
	'conversations.assignMissed': zohosalesiqSchemaEntry(
		'conversations.assignMissed',
	),
	'conversations.blockIpFrom': zohosalesiqSchemaEntry(
		'conversations.blockIpFrom',
	),
	'conversations.bulkTagAssociate': zohosalesiqSchemaEntry(
		'conversations.bulkTagAssociate',
	),
	'conversations.close': zohosalesiqSchemaEntry('conversations.close'),
	'conversations.closeMissed': zohosalesiqSchemaEntry(
		'conversations.closeMissed',
	),
	'conversations.convertCallToChat': zohosalesiqSchemaEntry(
		'conversations.convertCallToChat',
	),
	'conversations.deleteMany': zohosalesiqSchemaEntry(
		'conversations.deleteMany',
	),
	'conversations.emailTranscript': zohosalesiqSchemaEntry(
		'conversations.emailTranscript',
	),
	'conversations.export': zohosalesiqSchemaEntry('conversations.export'),
	'conversations.exportList': zohosalesiqSchemaEntry(
		'conversations.exportList',
	),
	'conversations.getTranslatedMessages': zohosalesiqSchemaEntry(
		'conversations.getTranslatedMessages',
	),
	'conversations.initiateProactive': zohosalesiqSchemaEntry(
		'conversations.initiateProactive',
	),
	'conversations.inviteOperatorTo': zohosalesiqSchemaEntry(
		'conversations.inviteOperatorTo',
	),
	'conversations.reassign': zohosalesiqSchemaEntry('conversations.reassign'),
	'conversations.reopen': zohosalesiqSchemaEntry('conversations.reopen'),
	'conversations.scheduleClose': zohosalesiqSchemaEntry(
		'conversations.scheduleClose',
	),
	'conversations.shareFile': zohosalesiqSchemaEntry('conversations.shareFile'),
	'conversations.translateMessages': zohosalesiqSchemaEntry(
		'conversations.translateMessages',
	),
	'conversations.updateCustomInfo': zohosalesiqSchemaEntry(
		'conversations.updateCustomInfo',
	),
	'conversations.updateVisitorIn': zohosalesiqSchemaEntry(
		'conversations.updateVisitorIn',
	),
	'departments.addOperatorsTo': zohosalesiqSchemaEntry(
		'departments.addOperatorsTo',
	),
	'departments.create': zohosalesiqSchemaEntry('departments.create'),
	'departments.delete': zohosalesiqSchemaEntry('departments.delete'),
	'departments.disable': zohosalesiqSchemaEntry('departments.disable'),
	'departments.enable': zohosalesiqSchemaEntry('departments.enable'),
	'departments.get': zohosalesiqSchemaEntry('departments.get'),
	'departments.getPresence': zohosalesiqSchemaEntry('departments.getPresence'),
	'departments.list': zohosalesiqSchemaEntry('departments.list'),
	'departments.operators.remove': zohosalesiqSchemaEntry(
		'departments.operators.remove',
	),
	'departments.update': zohosalesiqSchemaEntry('departments.update'),
	'emailTemplates.createEmailTemplate': zohosalesiqSchemaEntry(
		'emailTemplates.createEmailTemplate',
	),
	'emailTemplates.getEmailTemplate': zohosalesiqSchemaEntry(
		'emailTemplates.getEmailTemplate',
	),
	'emailTemplates.updateEmailTemplate': zohosalesiqSchemaEntry(
		'emailTemplates.updateEmailTemplate',
	),
	'faq.addTranslationFollowup': zohosalesiqSchemaEntry(
		'faq.addTranslationFollowup',
	),
	'faq.create': zohosalesiqSchemaEntry('faq.create'),
	'faq.createTranslationQuestion': zohosalesiqSchemaEntry(
		'faq.createTranslationQuestion',
	),
	'faq.deleteMany': zohosalesiqSchemaEntry('faq.deleteMany'),
	'faq.downloadTranslationAttachment': zohosalesiqSchemaEntry(
		'faq.downloadTranslationAttachment',
	),
	'faq.getFaqdetails': zohosalesiqSchemaEntry('faq.getFaqdetails'),
	'faq.updateTranslation': zohosalesiqSchemaEntry('faq.updateTranslation'),
	'faq.uploadTranslationAttachment': zohosalesiqSchemaEntry(
		'faq.uploadTranslationAttachment',
	),
	'faqCategories.createFaqCategory': zohosalesiqSchemaEntry(
		'faqCategories.createFaqCategory',
	),
	'faqCategories.getFaqCategory': zohosalesiqSchemaEntry(
		'faqCategories.getFaqCategory',
	),
	'faqCategories.updateFaqCategory': zohosalesiqSchemaEntry(
		'faqCategories.updateFaqCategory',
	),
	'faqLanguages.getFaqLanguages': zohosalesiqSchemaEntry(
		'faqLanguages.getFaqLanguages',
	),
	'faqLanguages.updateFaqLanguage': zohosalesiqSchemaEntry(
		'faqLanguages.updateFaqLanguage',
	),
	'feedback.exportsFeedbacks': zohosalesiqSchemaEntry(
		'feedback.exportsFeedbacks',
	),
	'feedback.get': zohosalesiqSchemaEntry('feedback.get'),
	'feedback.getFeedBackChat': zohosalesiqSchemaEntry(
		'feedback.getFeedBackChat',
	),
	'feedback.listFeedbacks': zohosalesiqSchemaEntry('feedback.listFeedbacks'),
	'integrations.addTicket': zohosalesiqSchemaEntry('integrations.addTicket'),
	'integrations.associateTicket': zohosalesiqSchemaEntry(
		'integrations.associateTicket',
	),
	'integrations.authenticate': zohosalesiqSchemaEntry(
		'integrations.authenticate',
	),
	'integrations.get': zohosalesiqSchemaEntry('integrations.get'),
	'integrations.getAccounts': zohosalesiqSchemaEntry(
		'integrations.getAccounts',
	),
	'integrations.getAppFields': zohosalesiqSchemaEntry(
		'integrations.getAppFields',
	),
	'integrations.getAppUsers': zohosalesiqSchemaEntry(
		'integrations.getAppUsers',
	),
	'integrations.getAppointment': zohosalesiqSchemaEntry(
		'integrations.getAppointment',
	),
	'integrations.getConversation': zohosalesiqSchemaEntry(
		'integrations.getConversation',
	),
	'integrations.getConversationData': zohosalesiqSchemaEntry(
		'integrations.getConversationData',
	),
	'integrations.getDepartments': zohosalesiqSchemaEntry(
		'integrations.getDepartments',
	),
	'integrations.getTicket': zohosalesiqSchemaEntry('integrations.getTicket'),
	'integrations.getWorkspaces': zohosalesiqSchemaEntry(
		'integrations.getWorkspaces',
	),
	'integrations.updateApp': zohosalesiqSchemaEntry('integrations.updateApp'),
	'integrations.updateBrandOrgMapping': zohosalesiqSchemaEntry(
		'integrations.updateBrandOrgMapping',
	),
	'integrations.updateConfig': zohosalesiqSchemaEntry(
		'integrations.updateConfig',
	),
	'integrations.updateConversationAction': zohosalesiqSchemaEntry(
		'integrations.updateConversationAction',
	),
	'integrations.updateConversationSubAction': zohosalesiqSchemaEntry(
		'integrations.updateConversationSubAction',
	),
	'integrations.updateDepartment': zohosalesiqSchemaEntry(
		'integrations.updateDepartment',
	),
	'integrations.updateMailingList': zohosalesiqSchemaEntry(
		'integrations.updateMailingList',
	),
	'integrations.updateOperator': zohosalesiqSchemaEntry(
		'integrations.updateOperator',
	),
	'integrations.updateTicket': zohosalesiqSchemaEntry(
		'integrations.updateTicket',
	),
	'leads.createCustomView': zohosalesiqSchemaEntry('leads.createCustomView'),
	'leads.createNew': zohosalesiqSchemaEntry('leads.createNew'),
	'leads.get': zohosalesiqSchemaEntry('leads.get'),
	'leads.update': zohosalesiqSchemaEntry('leads.update'),
	'leads.updateViews': zohosalesiqSchemaEntry('leads.updateViews'),
	'line.connectAccountToApp': zohosalesiqSchemaEntry(
		'line.connectAccountToApp',
	),
	'line.createChannelConfiguration': zohosalesiqSchemaEntry(
		'line.createChannelConfiguration',
	),
	'line.getChannelConfiguration': zohosalesiqSchemaEntry(
		'line.getChannelConfiguration',
	),
	'line.updateChannelConfiguration': zohosalesiqSchemaEntry(
		'line.updateChannelConfiguration',
	),
	'messages.downloadConversationAttachment': zohosalesiqSchemaEntry(
		'messages.downloadConversationAttachment',
	),
	'messages.editInConversation': zohosalesiqSchemaEntry(
		'messages.editInConversation',
	),
	'messages.getConversation': zohosalesiqSchemaEntry(
		'messages.getConversation',
	),
	'messages.getSpecific': zohosalesiqSchemaEntry('messages.getSpecific'),
	'messages.inConversation.delete': zohosalesiqSchemaEntry(
		'messages.inConversation.delete',
	),
	'messages.markAsRead': zohosalesiqSchemaEntry('messages.markAsRead'),
	'messages.markAsReadBulk': zohosalesiqSchemaEntry('messages.markAsReadBulk'),
	'messages.replyTo': zohosalesiqSchemaEntry('messages.replyTo'),
	'messages.resend': zohosalesiqSchemaEntry('messages.resend'),
	'messages.sendInConversation': zohosalesiqSchemaEntry(
		'messages.sendInConversation',
	),
	'notes.addConversations': zohosalesiqSchemaEntry('notes.addConversations'),
	'notes.conversations.delete': zohosalesiqSchemaEntry(
		'notes.conversations.delete',
	),
	'notes.getConversations': zohosalesiqSchemaEntry('notes.getConversations'),
	'notes.listConversations': zohosalesiqSchemaEntry('notes.listConversations'),
	'notes.updateConversations': zohosalesiqSchemaEntry(
		'notes.updateConversations',
	),
	'operators.addDepartmentsTo': zohosalesiqSchemaEntry(
		'operators.addDepartmentsTo',
	),
	'operators.create': zohosalesiqSchemaEntry('operators.create'),
	'operators.delete': zohosalesiqSchemaEntry('operators.delete'),
	'operators.departments.remove': zohosalesiqSchemaEntry(
		'operators.departments.remove',
	),
	'operators.disable': zohosalesiqSchemaEntry('operators.disable'),
	'operators.enable': zohosalesiqSchemaEntry('operators.enable'),
	'operators.get': zohosalesiqSchemaEntry('operators.get'),
	'operators.getStatus': zohosalesiqSchemaEntry('operators.getStatus'),
	'operators.list': zohosalesiqSchemaEntry('operators.list'),
	'operators.me': zohosalesiqSchemaEntry('operators.me'),
	'operators.update': zohosalesiqSchemaEntry('operators.update'),
	'operators.updateStatus': zohosalesiqSchemaEntry('operators.updateStatus'),
	'participants.acceptTransferRequestInconversation': zohosalesiqSchemaEntry(
		'participants.acceptTransferRequestInconversation',
	),
	'participants.activeWhishperModeInConversation': zohosalesiqSchemaEntry(
		'participants.activeWhishperModeInConversation',
	),
	'participants.addOperatorInConversation': zohosalesiqSchemaEntry(
		'participants.addOperatorInConversation',
	),
	'participants.joinInConversation': zohosalesiqSchemaEntry(
		'participants.joinInConversation',
	),
	'participants.operatorInConversation.delete': zohosalesiqSchemaEntry(
		'participants.operatorInConversation.delete',
	),
	'participants.pickupConversation': zohosalesiqSchemaEntry(
		'participants.pickupConversation',
	),
	'participants.rejectTrasferRequestInConversation': zohosalesiqSchemaEntry(
		'participants.rejectTrasferRequestInConversation',
	),
	'participants.takeoverBotConversation': zohosalesiqSchemaEntry(
		'participants.takeoverBotConversation',
	),
	'participants.transferConversation': zohosalesiqSchemaEntry(
		'participants.transferConversation',
	),
	'plugs.create': zohosalesiqSchemaEntry('plugs.create'),
	'plugs.generateExecutionKey': zohosalesiqSchemaEntry(
		'plugs.generateExecutionKey',
	),
	'plugs.generateWebhookKey': zohosalesiqSchemaEntry(
		'plugs.generateWebhookKey',
	),
	'plugs.get': zohosalesiqSchemaEntry('plugs.get'),
	'plugs.getExecutors': zohosalesiqSchemaEntry('plugs.getExecutors'),
	'plugs.update': zohosalesiqSchemaEntry('plugs.update'),
	'plugs.updateExecutors': zohosalesiqSchemaEntry('plugs.updateExecutors'),
	'portals.create': zohosalesiqSchemaEntry('portals.create'),
	'portals.get': zohosalesiqSchemaEntry('portals.get'),
	'portals.getProfile': zohosalesiqSchemaEntry('portals.getProfile'),
	'portals.join': zohosalesiqSchemaEntry('portals.join'),
	'portals.list': zohosalesiqSchemaEntry('portals.list'),
	'portals.toggle': zohosalesiqSchemaEntry('portals.toggle'),
	'portals.update': zohosalesiqSchemaEntry('portals.update'),
	'portals.updateOwner': zohosalesiqSchemaEntry('portals.updateOwner'),
	'portals.updateProfile': zohosalesiqSchemaEntry('portals.updateProfile'),
	'resourceCategories.createResourceCategory': zohosalesiqSchemaEntry(
		'resourceCategories.createResourceCategory',
	),
	'resourceCategories.getResourceCategory': zohosalesiqSchemaEntry(
		'resourceCategories.getResourceCategory',
	),
	'resourceCategories.updateResourceCategory': zohosalesiqSchemaEntry(
		'resourceCategories.updateResourceCategory',
	),
	'resourceImports.toExportResourcesImportRow': zohosalesiqSchemaEntry(
		'resourceImports.toExportResourcesImportRow',
	),
	'resourceImports.toGetImportHistory': zohosalesiqSchemaEntry(
		'resourceImports.toGetImportHistory',
	),
	'resourceImports.toGetOngoingStatusResou': zohosalesiqSchemaEntry(
		'resourceImports.toGetOngoingStatusResou',
	),
	'resourceImports.toGetRowImportResources': zohosalesiqSchemaEntry(
		'resourceImports.toGetRowImportResources',
	),
	'resourceImports.toGetSheetMetaInformations': zohosalesiqSchemaEntry(
		'resourceImports.toGetSheetMetaInformations',
	),
	'resourceImports.toValidateAgainOrImportRe': zohosalesiqSchemaEntry(
		'resourceImports.toValidateAgainOrImportRe',
	),
	'resourceImports.toValidateResources': zohosalesiqSchemaEntry(
		'resourceImports.toValidateResources',
	),
	'resourceImports.toValidateRowResources': zohosalesiqSchemaEntry(
		'resourceImports.toValidateRowResources',
	),
	'resourceLanguages.updateResourceLanguage': zohosalesiqSchemaEntry(
		'resourceLanguages.updateResourceLanguage',
	),
	'routingRules.createVisitorRoutingRule': zohosalesiqSchemaEntry(
		'routingRules.createVisitorRoutingRule',
	),
	'routingRules.getVisitorRoutingCommonRule': zohosalesiqSchemaEntry(
		'routingRules.getVisitorRoutingCommonRule',
	),
	'routingRules.getVisitorRoutingRule': zohosalesiqSchemaEntry(
		'routingRules.getVisitorRoutingRule',
	),
	'routingRules.getVisitorRoutingRules': zohosalesiqSchemaEntry(
		'routingRules.getVisitorRoutingRules',
	),
	'routingRules.updateVisitorRoutingCommonRule': zohosalesiqSchemaEntry(
		'routingRules.updateVisitorRoutingCommonRule',
	),
	'routingRules.updateVisitorRoutingRule': zohosalesiqSchemaEntry(
		'routingRules.updateVisitorRoutingRule',
	),
	'routingRules.visitorRoutingRule.delete': zohosalesiqSchemaEntry(
		'routingRules.visitorRoutingRule.delete',
	),
	'settings.getPortal': zohosalesiqSchemaEntry('settings.getPortal'),
	'settings.resendEmailConfirmation': zohosalesiqSchemaEntry(
		'settings.resendEmailConfirmation',
	),
	'settings.updatePortal': zohosalesiqSchemaEntry('settings.updatePortal'),
	'spammers.addComment': zohosalesiqSchemaEntry('spammers.addComment'),
	'spammers.block': zohosalesiqSchemaEntry('spammers.block'),
	'spammers.blockFromChat': zohosalesiqSchemaEntry('spammers.blockFromChat'),
	'spammers.get': zohosalesiqSchemaEntry('spammers.get'),
	'spammers.getActivities': zohosalesiqSchemaEntry('spammers.getActivities'),
	'spammers.getComment': zohosalesiqSchemaEntry('spammers.getComment'),
	'spammers.getHistory': zohosalesiqSchemaEntry('spammers.getHistory'),
	'spammers.updateComment': zohosalesiqSchemaEntry('spammers.updateComment'),
	'spammers.updateStatus': zohosalesiqSchemaEntry('spammers.updateStatus'),
	'tags.delete.delete': zohosalesiqSchemaEntry('tags.delete.delete'),
	'tags.deleteSpecific.delete': zohosalesiqSchemaEntry(
		'tags.deleteSpecific.delete',
	),
	'tags.disassociateWithC.delete': zohosalesiqSchemaEntry(
		'tags.disassociateWithC.delete',
	),
	'tags.toArchiveSpecific': zohosalesiqSchemaEntry('tags.toArchiveSpecific'),
	'tags.toAssociateWithComp': zohosalesiqSchemaEntry(
		'tags.toAssociateWithComp',
	),
	'tags.toAssociateWithCont': zohosalesiqSchemaEntry(
		'tags.toAssociateWithCont',
	),
	'tags.toAssociateWithConv': zohosalesiqSchemaEntry(
		'tags.toAssociateWithConv',
	),
	'tags.toAssociateWithVisi': zohosalesiqSchemaEntry(
		'tags.toAssociateWithVisi',
	),
	'tags.toCreate': zohosalesiqSchemaEntry('tags.toCreate'),
	'tags.toGet': zohosalesiqSchemaEntry('tags.toGet'),
	'tags.toGetForSpecif': zohosalesiqSchemaEntry('tags.toGetForSpecif'),
	'tags.toGetForSpecif1': zohosalesiqSchemaEntry('tags.toGetForSpecif1'),
	'tags.toGetForSpecif2': zohosalesiqSchemaEntry('tags.toGetForSpecif2'),
	'tags.toGetForSpecif3': zohosalesiqSchemaEntry('tags.toGetForSpecif3'),
	'tags.toGetNamesFromOpen': zohosalesiqSchemaEntry('tags.toGetNamesFromOpen'),
	'tags.toPerformBulkAssociati': zohosalesiqSchemaEntry(
		'tags.toPerformBulkAssociati',
	),
	'tags.toPerformBulkAssociati1': zohosalesiqSchemaEntry(
		'tags.toPerformBulkAssociati1',
	),
	'tags.toUpdate': zohosalesiqSchemaEntry('tags.toUpdate'),
	'tags.toUpdateAssociateDisasso': zohosalesiqSchemaEntry(
		'tags.toUpdateAssociateDisasso',
	),
	'tags.toUpdateAssociateDisasso1': zohosalesiqSchemaEntry(
		'tags.toUpdateAssociateDisasso1',
	),
	'tags.toUpdateAssociateDisasso2': zohosalesiqSchemaEntry(
		'tags.toUpdateAssociateDisasso2',
	),
	'tags.toUpdateAssociateDisasso3': zohosalesiqSchemaEntry(
		'tags.toUpdateAssociateDisasso3',
	),
	'telegram.connectBotToApp': zohosalesiqSchemaEntry(
		'telegram.connectBotToApp',
	),
	'telegram.createChannelConfiguration': zohosalesiqSchemaEntry(
		'telegram.createChannelConfiguration',
	),
	'telegram.getChannelConfiguration': zohosalesiqSchemaEntry(
		'telegram.getChannelConfiguration',
	),
	'telegram.updateChannelConfiguration': zohosalesiqSchemaEntry(
		'telegram.updateChannelConfiguration',
	),
	'tracking.addDoNotTrackComment': zohosalesiqSchemaEntry(
		'tracking.addDoNotTrackComment',
	),
	'tracking.addDoNotTrackIp': zohosalesiqSchemaEntry(
		'tracking.addDoNotTrackIp',
	),
	'tracking.getDoNotTrackActivities': zohosalesiqSchemaEntry(
		'tracking.getDoNotTrackActivities',
	),
	'tracking.getDoNotTrackComment': zohosalesiqSchemaEntry(
		'tracking.getDoNotTrackComment',
	),
	'tracking.getDoNotTrackIp': zohosalesiqSchemaEntry(
		'tracking.getDoNotTrackIp',
	),
	'tracking.updateDoNotTrackComment': zohosalesiqSchemaEntry(
		'tracking.updateDoNotTrackComment',
	),
	'tracking.updateDoNotTrackStatus': zohosalesiqSchemaEntry(
		'tracking.updateDoNotTrackStatus',
	),
	'trackingPresets.createTrackingPreset': zohosalesiqSchemaEntry(
		'trackingPresets.createTrackingPreset',
	),
	'trackingPresets.getTrackingPreset': zohosalesiqSchemaEntry(
		'trackingPresets.getTrackingPreset',
	),
	'trackingPresets.trackingPreset.delete': zohosalesiqSchemaEntry(
		'trackingPresets.trackingPreset.delete',
	),
	'trackingPresets.updateTrackingPreset': zohosalesiqSchemaEntry(
		'trackingPresets.updateTrackingPreset',
	),
	'triggers.createRules': zohosalesiqSchemaEntry('triggers.createRules'),
	'triggers.getRule': zohosalesiqSchemaEntry('triggers.getRule'),
	'triggers.getRules': zohosalesiqSchemaEntry('triggers.getRules'),
	'triggers.rule.delete': zohosalesiqSchemaEntry('triggers.rule.delete'),
	'triggers.updateRule': zohosalesiqSchemaEntry('triggers.updateRule'),
	'users.createView': zohosalesiqSchemaEntry('users.createView'),
	'users.get': zohosalesiqSchemaEntry('users.get'),
	'users.update': zohosalesiqSchemaEntry('users.update'),
	'users.updateViews': zohosalesiqSchemaEntry('users.updateViews'),
	'weChat.connectAccountToApp': zohosalesiqSchemaEntry(
		'weChat.connectAccountToApp',
	),
	'weChat.createChannelConfiguration': zohosalesiqSchemaEntry(
		'weChat.createChannelConfiguration',
	),
	'weChat.getChannelConfiguration': zohosalesiqSchemaEntry(
		'weChat.getChannelConfiguration',
	),
	'weChat.getServerIpAddresses': zohosalesiqSchemaEntry(
		'weChat.getServerIpAddresses',
	),
	'weChat.updateChannelConfiguration': zohosalesiqSchemaEntry(
		'weChat.updateChannelConfiguration',
	),
	'webpages.create': zohosalesiqSchemaEntry('webpages.create'),
	'webpages.generateTitle': zohosalesiqSchemaEntry('webpages.generateTitle'),
	'webpages.get': zohosalesiqSchemaEntry('webpages.get'),
	'webpages.getSyncStatus': zohosalesiqSchemaEntry('webpages.getSyncStatus'),
	'webpages.sync': zohosalesiqSchemaEntry('webpages.sync'),
	'webpages.syncSelected': zohosalesiqSchemaEntry('webpages.syncSelected'),
	'webpages.update': zohosalesiqSchemaEntry('webpages.update'),
	'whatsApp.connectPhoneNumberToApp': zohosalesiqSchemaEntry(
		'whatsApp.connectPhoneNumberToApp',
	),
	'whatsApp.createChannelConfiguration': zohosalesiqSchemaEntry(
		'whatsApp.createChannelConfiguration',
	),
	'whatsApp.createMessageTemplate': zohosalesiqSchemaEntry(
		'whatsApp.createMessageTemplate',
	),
	'whatsApp.createTemplateTranslation': zohosalesiqSchemaEntry(
		'whatsApp.createTemplateTranslation',
	),
	'whatsApp.getChannelConfiguration': zohosalesiqSchemaEntry(
		'whatsApp.getChannelConfiguration',
	),
	'whatsApp.getFacebookManagerStatus': zohosalesiqSchemaEntry(
		'whatsApp.getFacebookManagerStatus',
	),
	'whatsApp.getMessageTemplate': zohosalesiqSchemaEntry(
		'whatsApp.getMessageTemplate',
	),
	'whatsApp.getTemplateTranslation': zohosalesiqSchemaEntry(
		'whatsApp.getTemplateTranslation',
	),
	'whatsApp.getWalletCredits': zohosalesiqSchemaEntry(
		'whatsApp.getWalletCredits',
	),
	'whatsApp.initiatePhoneOtp': zohosalesiqSchemaEntry(
		'whatsApp.initiatePhoneOtp',
	),
	'whatsApp.purchaseWalletCredits': zohosalesiqSchemaEntry(
		'whatsApp.purchaseWalletCredits',
	),
	'whatsApp.updateChannelConfiguration': zohosalesiqSchemaEntry(
		'whatsApp.updateChannelConfiguration',
	),
	'whatsApp.updateMessageTemplate': zohosalesiqSchemaEntry(
		'whatsApp.updateMessageTemplate',
	),
	'whatsApp.updateTemplateTranslation': zohosalesiqSchemaEntry(
		'whatsApp.updateTemplateTranslation',
	),
	'whatsApp.verifyPhoneNumberOtp': zohosalesiqSchemaEntry(
		'whatsApp.verifyPhoneNumberOtp',
	),
} satisfies RequiredPluginEndpointSchemas<typeof zohosalesiqEndpointsNested>;

export const zohosalesiqEndpointMeta = {
	'aiBots.getAnswerbot': {
		riskLevel: 'read',
		description: 'Get Answerbot.',
	},
	'aiBots.previewAnswerbotMessagehandler': {
		riskLevel: 'write',
		description: 'Preview Answerbot message handler.',
	},
	'articleCategories.createArticleCategory': {
		riskLevel: 'write',
		description: 'Create an article category.',
	},
	'articleCategories.getArticleCategory': {
		riskLevel: 'read',
		description: 'Get an article category.',
	},
	'articleCategories.updateArticleCategory': {
		riskLevel: 'write',
		description: 'Update an article category.',
	},
	'articleLanguages.updateArticleLanguage': {
		riskLevel: 'write',
		description: 'Update an article language.',
	},
	'articles.create': {
		riskLevel: 'write',
		description: 'Create an article.',
	},
	'articles.createTranslation': {
		riskLevel: 'write',
		description: 'Create an article translation.',
	},
	'articles.createTranslationTitles': {
		riskLevel: 'write',
		description: 'Create article translation titles.',
	},
	'articles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an article.',
	},
	'articles.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple articles.',
	},
	'articles.get': {
		riskLevel: 'read',
		description: 'Get an article translation.',
	},
	'articles.list': {
		riskLevel: 'read',
		description: 'List articles.',
	},
	'articles.updateTranslation': {
		riskLevel: 'write',
		description: 'Update an article translation.',
	},
	'articles.updateTranslations': {
		riskLevel: 'write',
		description: 'Update article translations.',
	},
	'blockedIps.addBlockedIpComment': {
		riskLevel: 'write',
		description: 'Add comment to a blocked IP.',
	},
	'blockedIps.blockIp': {
		riskLevel: 'write',
		description: 'Block an IP address.',
	},
	'blockedIps.getBlockedIp': {
		riskLevel: 'read',
		description: 'Get blocked IP details.',
	},
	'blockedIps.getBlockedIpActivities': {
		riskLevel: 'read',
		description: 'Get blocked IP activity log.',
	},
	'blockedIps.getBlockedIpComment': {
		riskLevel: 'read',
		description: 'Get a specific blocked IP comment.',
	},
	'blockedIps.updateBlockedIpComment': {
		riskLevel: 'write',
		description: 'Update a blocked IP comment.',
	},
	'blockedIps.updateBlockedIpStatus': {
		riskLevel: 'write',
		description: 'Update blocked IP status.',
	},
	'bots.create': {
		riskLevel: 'write',
		description: 'Create Bot (Scripts or Webhook).',
	},
	'bots.generateWebhookKey': {
		riskLevel: 'write',
		description: 'Generate Webhook Bot Key.',
	},
	'bots.get': {
		riskLevel: 'read',
		description: 'Get Bot.',
	},
	'bots.getContextHandler': {
		riskLevel: 'read',
		description: 'Get Context Handler.',
	},
	'bots.getExecutionLogConversation': {
		riskLevel: 'read',
		description: 'Get Logged Conversation Details.',
	},
	'bots.getExecutionLogData': {
		riskLevel: 'read',
		description: 'Get Execution Log Details.',
	},
	'bots.getFailureHandler': {
		riskLevel: 'read',
		description: 'Get Failure Handler.',
	},
	'bots.getMessageHandler': {
		riskLevel: 'read',
		description: 'Get Message Handler.',
	},
	'bots.getPreviewExecutionLogData': {
		riskLevel: 'read',
		description: 'Get Preview Execution Log Details.',
	},
	'bots.getTriggerHandler': {
		riskLevel: 'read',
		description: 'Get Trigger Handler.',
	},
	'bots.invokeMessageHandler': {
		riskLevel: 'write',
		description: 'Invoke Message Handler.',
	},
	'bots.invokeTriggerHandler': {
		riskLevel: 'write',
		description: 'Invoke Trigger Handler.',
	},
	'bots.list': {
		riskLevel: 'read',
		description: 'List Bots.',
	},
	'bots.update': {
		riskLevel: 'write',
		description: 'Update Bot.',
	},
	'bots.updateHandlers': {
		riskLevel: 'write',
		description: 'Update Handlers (Scripts or Webhook).',
	},
	'bots.uploadPreviewFile': {
		riskLevel: 'write',
		description: 'Upload Preview Conversation File.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific call by its ID.',
	},
	'calls.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all calls.',
	},
	'chatMonitors.create': {
		riskLevel: 'write',
		description: 'Create a new chat monitor rule to observe conversations.',
	},
	'chatMonitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a chat monitor rule by its unique identifier.',
	},
	'chatMonitors.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific chat monitor rule by its unique identifier.',
	},
	'chatMonitors.list': {
		riskLevel: 'read',
		description: 'Retrieve a paginated list of all chat monitor rules.',
	},
	'chatMonitors.update': {
		riskLevel: 'write',
		description: 'Update the configuration of an existing chat monitor rule.',
	},
	'companies.createCompany': {
		riskLevel: 'write',
		description: 'Create a new company record with firmographic details.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Fetch the complete firmographic profile of a company by its ID.',
	},
	'companies.updateCompany': {
		riskLevel: 'write',
		description:
			'Update one or more firmographic fields of an existing company.',
	},
	'contacts.createNew': {
		riskLevel: 'write',
		description: 'Create a new contact record in the People module.',
	},
	'contacts.createView': {
		riskLevel: 'write',
		description:
			'Create a new custom contact view with filter and sort criteria.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Fetch the complete profile of a contact by its ID.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update one or more profile fields of an existing contact.',
	},
	'contacts.updateView': {
		riskLevel: 'write',
		description:
			'Update the name, filters, or sort order of a custom contact view.',
	},
	'conversationTags.associateConversationTags': {
		riskLevel: 'write',
		description: 'Associate tags with conversation.',
	},
	'conversationTags.conversationTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate tags from conversation.',
	},
	'conversationTags.getConversationTags': {
		riskLevel: 'read',
		description: 'Get conversation tags.',
	},
	'conversationTags.updateConversationTags': {
		riskLevel: 'write',
		description: 'Update conversation tags.',
	},
	'conversations.assignMissed': {
		riskLevel: 'write',
		description: 'Bulk Assign Missed Conversations.',
	},
	'conversations.blockIpFrom': {
		riskLevel: 'write',
		description: 'Block the visitor IP address associated with a conversation.',
	},
	'conversations.bulkTagAssociate': {
		riskLevel: 'write',
		description:
			'Perform bulk tag association for multiple conversations at once.',
	},
	'conversations.close': {
		riskLevel: 'write',
		description: 'Close an active conversation and end the chat session.',
	},
	'conversations.closeMissed': {
		riskLevel: 'write',
		description: 'Bulk Close Missed Conversations.',
	},
	'conversations.convertCallToChat': {
		riskLevel: 'write',
		description: 'Convert call to chat.',
	},
	'conversations.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Bulk Delete Conversations.',
	},
	'conversations.emailTranscript': {
		riskLevel: 'destructive',
		description: 'Email conversation transcript.',
	},
	'conversations.export': {
		riskLevel: 'write',
		description: 'export the conversation data.',
	},
	'conversations.exportList': {
		riskLevel: 'read',
		description: 'Export conversations list.',
	},
	'conversations.getTranslatedMessages': {
		riskLevel: 'read',
		description: 'to get translated message.',
	},
	'conversations.initiateProactive': {
		riskLevel: 'write',
		description: 'Initiate a proactive conversation.',
	},
	'conversations.inviteOperatorTo': {
		riskLevel: 'destructive',
		description:
			'Invite another operator to join and collaborate on an active conversation.',
	},
	'conversations.reassign': {
		riskLevel: 'write',
		description:
			'Reassign an active conversation to a different operator or department with an optional note.',
	},
	'conversations.reopen': {
		riskLevel: 'write',
		description:
			'Reopen a previously closed conversation with an optional message or file attachment.',
	},
	'conversations.scheduleClose': {
		riskLevel: 'write',
		description:
			'Schedule an automatic close timer for a conversation after a specified duration.',
	},
	'conversations.shareFile': {
		riskLevel: 'write',
		description: 'Share a file in a conversation.',
	},
	'conversations.translateMessages': {
		riskLevel: 'write',
		description: 'Translate conversation messages.',
	},
	'conversations.updateCustomInfo': {
		riskLevel: 'write',
		description: 'Update basic detail in conversation.',
	},
	'conversations.updateVisitorIn': {
		riskLevel: 'write',
		description: 'Update visitor details in a conversation.',
	},
	'departments.addOperatorsTo': {
		riskLevel: 'write',
		description: 'Add Operators to Department.',
	},
	'departments.create': {
		riskLevel: 'write',
		description: 'Create Department.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Department.',
	},
	'departments.disable': {
		riskLevel: 'write',
		description: 'Disable Department.',
	},
	'departments.enable': {
		riskLevel: 'write',
		description: 'Enable Department.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Get Department Details.',
	},
	'departments.getPresence': {
		riskLevel: 'read',
		description: 'Get Department Presence Status.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: 'List Departments.',
	},
	'departments.operators.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Operators from Department.',
	},
	'departments.update': {
		riskLevel: 'write',
		description: 'Update Department.',
	},
	'emailTemplates.createEmailTemplate': {
		riskLevel: 'write',
		description: 'Create Email Template.',
	},
	'emailTemplates.getEmailTemplate': {
		riskLevel: 'read',
		description: 'Get Email Template.',
	},
	'emailTemplates.updateEmailTemplate': {
		riskLevel: 'write',
		description: 'Update Email Template.',
	},
	'faq.addTranslationFollowup': {
		riskLevel: 'write',
		description: 'Add FAQ translation follow-up.',
	},
	'faq.create': {
		riskLevel: 'write',
		description: 'Create an FAQ.',
	},
	'faq.createTranslationQuestion': {
		riskLevel: 'write',
		description: 'Create FAQ translation question.',
	},
	'faq.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple FAQs.',
	},
	'faq.downloadTranslationAttachment': {
		riskLevel: 'read',
		description: 'Download FAQ translation attachment.',
	},
	'faq.getFaqdetails': {
		riskLevel: 'read',
		description: 'Get an FAQ translation.',
	},
	'faq.updateTranslation': {
		riskLevel: 'write',
		description: 'Update an FAQ translation.',
	},
	'faq.uploadTranslationAttachment': {
		riskLevel: 'write',
		description: 'Upload FAQ translation attachment.',
	},
	'faqCategories.createFaqCategory': {
		riskLevel: 'write',
		description: 'Create an FAQ category.',
	},
	'faqCategories.getFaqCategory': {
		riskLevel: 'read',
		description: 'Get an FAQ category.',
	},
	'faqCategories.updateFaqCategory': {
		riskLevel: 'write',
		description: 'Update an FAQ category.',
	},
	'faqLanguages.getFaqLanguages': {
		riskLevel: 'read',
		description: 'List FAQ languages.',
	},
	'faqLanguages.updateFaqLanguage': {
		riskLevel: 'write',
		description: 'Update an FAQ language.',
	},
	'feedback.exportsFeedbacks': {
		riskLevel: 'read',
		description: 'Export feedback data as CSV or XLSX.',
	},
	'feedback.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific feedback entry by its unique feedback ID.',
	},
	'feedback.getFeedBackChat': {
		riskLevel: 'read',
		description: 'Retrieve feedback for a specific conversation.',
	},
	'feedback.listFeedbacks': {
		riskLevel: 'read',
		description: 'Retrieve a paginated list of feedback entries.',
	},
	'integrations.addTicket': {
		riskLevel: 'write',
		description: 'Add Integration Ticket.',
	},
	'integrations.associateTicket': {
		riskLevel: 'write',
		description: 'Associate Ticket.',
	},
	'integrations.authenticate': {
		riskLevel: 'write',
		description: 'Authenticate Integration.',
	},
	'integrations.get': {
		riskLevel: 'read',
		description: 'Get Integration Details.',
	},
	'integrations.getAccounts': {
		riskLevel: 'read',
		description: 'Get Integration Accounts.',
	},
	'integrations.getAppFields': {
		riskLevel: 'read',
		description: 'Get Integration App Fields.',
	},
	'integrations.getAppUsers': {
		riskLevel: 'read',
		description: 'Get Integration App Users.',
	},
	'integrations.getAppointment': {
		riskLevel: 'read',
		description: 'Get Integration Appointment.',
	},
	'integrations.getConversation': {
		riskLevel: 'read',
		description: 'Get Conversation Integration.',
	},
	'integrations.getConversationData': {
		riskLevel: 'read',
		description: 'Get Conversation Integration Data.',
	},
	'integrations.getDepartments': {
		riskLevel: 'read',
		description: 'Get Integration Departments.',
	},
	'integrations.getTicket': {
		riskLevel: 'read',
		description: 'Get Integration Ticket.',
	},
	'integrations.getWorkspaces': {
		riskLevel: 'read',
		description: 'Get Integration Workspaces.',
	},
	'integrations.updateApp': {
		riskLevel: 'write',
		description: 'Update Integration App Status.',
	},
	'integrations.updateBrandOrgMapping': {
		riskLevel: 'write',
		description: 'Update Brand Org Mapping.',
	},
	'integrations.updateConfig': {
		riskLevel: 'write',
		description: 'Update Integration Configuration.',
	},
	'integrations.updateConversationAction': {
		riskLevel: 'write',
		description: 'Update Conversation Integration Action.',
	},
	'integrations.updateConversationSubAction': {
		riskLevel: 'write',
		description: 'Update Conversation Integration Sub-Action.',
	},
	'integrations.updateDepartment': {
		riskLevel: 'write',
		description: 'Update Integration Department Status.',
	},
	'integrations.updateMailingList': {
		riskLevel: 'write',
		description: 'Update Integration Mailing List.',
	},
	'integrations.updateOperator': {
		riskLevel: 'write',
		description: 'Update Integration Operator Status.',
	},
	'integrations.updateTicket': {
		riskLevel: 'write',
		description: 'Update Integration Ticket.',
	},
	'leads.createCustomView': {
		riskLevel: 'write',
		description: 'Create a new custom lead view with filter and sort criteria.',
	},
	'leads.createNew': {
		riskLevel: 'write',
		description: 'Create a new lead record in the People module.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Fetch the complete profile of a lead by its ID.',
	},
	'leads.update': {
		riskLevel: 'write',
		description: 'Update one or more profile fields of an existing lead.',
	},
	'leads.updateViews': {
		riskLevel: 'write',
		description:
			'Update the name, filters, or sort order of a custom lead view.',
	},
	'line.connectAccountToApp': {
		riskLevel: 'write',
		description: 'Connect a Line Official Account to an app.',
	},
	'line.createChannelConfiguration': {
		riskLevel: 'write',
		description: 'Create Line channel configuration for an app.',
	},
	'line.getChannelConfiguration': {
		riskLevel: 'read',
		description: 'Get Line channel configuration of an app.',
	},
	'line.updateChannelConfiguration': {
		riskLevel: 'write',
		description: 'Update Line channel configuration for an app.',
	},
	'messages.downloadConversationAttachment': {
		riskLevel: 'read',
		description: 'Download a file attachment from a conversation message.',
	},
	'messages.editInConversation': {
		riskLevel: 'write',
		description: 'Edit an existing message in a conversation.',
	},
	'messages.getConversation': {
		riskLevel: 'read',
		description:
			'Retrieve all messages in a conversation with pagination and filtering options.',
	},
	'messages.getSpecific': {
		riskLevel: 'read',
		description:
			'Retrieve a specific message from a conversation by its message ID.',
	},
	'messages.inConversation.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific message from a conversation.',
	},
	'messages.markAsRead': {
		riskLevel: 'write',
		description: 'Mark a specific message as read by the operator.',
	},
	'messages.markAsReadBulk': {
		riskLevel: 'write',
		description: 'Mark multiple messages as read using message IDs or a range.',
	},
	'messages.replyTo': {
		riskLevel: 'destructive',
		description:
			'Reply to a specific message in a conversation with text, files, or templates.',
	},
	'messages.resend': {
		riskLevel: 'destructive',
		description: 'Resend a previously failed channel message.',
	},
	'messages.sendInConversation': {
		riskLevel: 'destructive',
		description:
			'Send a new message in a conversation with optional file attachments and templates.',
	},
	'notes.addConversations': {
		riskLevel: 'write',
		description: 'Add a note to a conversation.',
	},
	'notes.conversations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note.',
	},
	'notes.getConversations': {
		riskLevel: 'read',
		description: 'Get a specific note.',
	},
	'notes.listConversations': {
		riskLevel: 'read',
		description: 'List all notes in a conversation.',
	},
	'notes.updateConversations': {
		riskLevel: 'write',
		description: 'Update a note.',
	},
	'operators.addDepartmentsTo': {
		riskLevel: 'write',
		description: 'Add Departments to Operator.',
	},
	'operators.create': {
		riskLevel: 'destructive',
		description: 'Create Operator.',
	},
	'operators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Operator.',
	},
	'operators.departments.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Departments from Operator.',
	},
	'operators.disable': {
		riskLevel: 'write',
		description: 'Disable Operator.',
	},
	'operators.enable': {
		riskLevel: 'write',
		description: 'Enable Operator.',
	},
	'operators.get': {
		riskLevel: 'read',
		description: 'Get Operator Details.',
	},
	'operators.getStatus': {
		riskLevel: 'read',
		description: 'Get Operator Status.',
	},
	'operators.list': {
		riskLevel: 'read',
		description: 'List Operators.',
	},
	'operators.me': {
		riskLevel: 'read',
		description: 'Get Current Operator.',
	},
	'operators.update': {
		riskLevel: 'write',
		description: 'Update Operator.',
	},
	'operators.updateStatus': {
		riskLevel: 'write',
		description: 'Update Operator Status.',
	},
	'participants.acceptTransferRequestInconversation': {
		riskLevel: 'destructive',
		description:
			'Accept an incoming transfer request and take ownership of the conversation.',
	},
	'participants.activeWhishperModeInConversation': {
		riskLevel: 'write',
		description:
			'Activate whisper mode (assist) in a conversation to privately guide the attending operator in real time.',
	},
	'participants.addOperatorInConversation': {
		riskLevel: 'write',
		description:
			'Add a new operator as a participant to an ongoing conversation for collaborative support.',
	},
	'participants.joinInConversation': {
		riskLevel: 'write',
		description:
			'Join an active conversation as a participant to monitor or collaborate alongside the current operator.',
	},
	'participants.operatorInConversation.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove a specific operator from the conversation's participant list by their operator ID.",
	},
	'participants.pickupConversation': {
		riskLevel: 'write',
		description:
			'Pickup a waiting or queued conversation and assign it to an operator for handling.',
	},
	'participants.rejectTrasferRequestInConversation': {
		riskLevel: 'destructive',
		description:
			'Reject an incoming transfer request and return the conversation to the original operator.',
	},
	'participants.takeoverBotConversation': {
		riskLevel: 'destructive',
		description:
			'Take over an active bot conversation and transfer control to a human operator.',
	},
	'participants.transferConversation': {
		riskLevel: 'destructive',
		description:
			'Transfer the current conversation to another operator or department, with optional note and queue support.',
	},
	'plugs.create': {
		riskLevel: 'write',
		description: 'Create Plug (Scripts or Webhook).',
	},
	'plugs.generateExecutionKey': {
		riskLevel: 'write',
		description: 'Generate Execution Key.',
	},
	'plugs.generateWebhookKey': {
		riskLevel: 'write',
		description: 'Generate Webhook Signing Key.',
	},
	'plugs.get': {
		riskLevel: 'read',
		description: 'Get Plug.',
	},
	'plugs.getExecutors': {
		riskLevel: 'read',
		description: 'Get Plug Executors.',
	},
	'plugs.update': {
		riskLevel: 'write',
		description: 'Update Plug.',
	},
	'plugs.updateExecutors': {
		riskLevel: 'write',
		description: 'Update Plug Executors.',
	},
	'portals.create': {
		riskLevel: 'write',
		description: 'Create Portal.',
	},
	'portals.get': {
		riskLevel: 'read',
		description: 'Get Portal Details.',
	},
	'portals.getProfile': {
		riskLevel: 'read',
		description: 'Get Portal Profile.',
	},
	'portals.join': {
		riskLevel: 'write',
		description: 'Join Portal.',
	},
	'portals.list': {
		riskLevel: 'read',
		description: 'List Portals.',
	},
	'portals.toggle': {
		riskLevel: 'write',
		description: 'Toggle Portal.',
	},
	'portals.update': {
		riskLevel: 'destructive',
		description: 'Update Portal.',
	},
	'portals.updateOwner': {
		riskLevel: 'destructive',
		description: 'Update Portal Owner.',
	},
	'portals.updateProfile': {
		riskLevel: 'destructive',
		description: 'Update Portal Profile.',
	},
	'resourceCategories.createResourceCategory': {
		riskLevel: 'write',
		description: 'Create a resource category.',
	},
	'resourceCategories.getResourceCategory': {
		riskLevel: 'read',
		description: 'Get a resource category.',
	},
	'resourceCategories.updateResourceCategory': {
		riskLevel: 'write',
		description: 'Update a resource category.',
	},
	'resourceImports.toExportResourcesImportRow': {
		riskLevel: 'read',
		description: 'To export resources import rows.',
	},
	'resourceImports.toGetImportHistory': {
		riskLevel: 'read',
		description: 'To get import history.',
	},
	'resourceImports.toGetOngoingStatusResou': {
		riskLevel: 'read',
		description: 'To get ongoing status of resources import.',
	},
	'resourceImports.toGetRowImportResources': {
		riskLevel: 'read',
		description: 'To get row of import resources.',
	},
	'resourceImports.toGetSheetMetaInformations': {
		riskLevel: 'read',
		description: 'To get sheet meta informations.',
	},
	'resourceImports.toValidateAgainOrImportRe': {
		riskLevel: 'write',
		description: 'To validate again or import resources.',
	},
	'resourceImports.toValidateResources': {
		riskLevel: 'write',
		description: 'To validate resources.',
	},
	'resourceImports.toValidateRowResources': {
		riskLevel: 'write',
		description: 'To validate row of resources.',
	},
	'resourceLanguages.updateResourceLanguage': {
		riskLevel: 'write',
		description: 'Update a resource language.',
	},
	'routingRules.createVisitorRoutingRule': {
		riskLevel: 'write',
		description: 'Create Visitor Routing Rule.',
	},
	'routingRules.getVisitorRoutingCommonRule': {
		riskLevel: 'read',
		description: 'Get Common Visitor Routing Rule.',
	},
	'routingRules.getVisitorRoutingRule': {
		riskLevel: 'read',
		description: 'Get Visitor Routing Rule.',
	},
	'routingRules.getVisitorRoutingRules': {
		riskLevel: 'read',
		description: 'List Visitor Routing Rules.',
	},
	'routingRules.updateVisitorRoutingCommonRule': {
		riskLevel: 'write',
		description: 'Update Common Visitor Routing Rule.',
	},
	'routingRules.updateVisitorRoutingRule': {
		riskLevel: 'write',
		description: 'Update Visitor Routing Rule.',
	},
	'routingRules.visitorRoutingRule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Visitor Routing Rule.',
	},
	'settings.getPortal': {
		riskLevel: 'read',
		description: 'Get portal settings.',
	},
	'settings.resendEmailConfirmation': {
		riskLevel: 'destructive',
		description: 'Resend email confirmation.',
	},
	'settings.updatePortal': {
		riskLevel: 'write',
		description: 'Update portal settings.',
	},
	'spammers.addComment': {
		riskLevel: 'write',
		description: 'Add comment to a spammer.',
	},
	'spammers.block': {
		riskLevel: 'write',
		description: 'Block a visitor as spammer.',
	},
	'spammers.blockFromChat': {
		riskLevel: 'write',
		description: 'Block a spammer from chat.',
	},
	'spammers.get': {
		riskLevel: 'read',
		description: 'Get spammer details.',
	},
	'spammers.getActivities': {
		riskLevel: 'read',
		description: 'Get spammer activity log.',
	},
	'spammers.getComment': {
		riskLevel: 'read',
		description: 'Get a specific spammer comment.',
	},
	'spammers.getHistory': {
		riskLevel: 'read',
		description: 'Get spammer history.',
	},
	'spammers.updateComment': {
		riskLevel: 'write',
		description: 'Update a spammer comment.',
	},
	'spammers.updateStatus': {
		riskLevel: 'write',
		description: 'Update spammer status.',
	},
	'tags.delete.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'To delete the tags.',
	},
	'tags.deleteSpecific.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'To delete the specific tag.',
	},
	'tags.disassociateWithC.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'To disassociate the tag with conversation.',
	},
	'tags.toArchiveSpecific': {
		riskLevel: 'write',
		description: 'To archive the specific tag.',
	},
	'tags.toAssociateWithComp': {
		riskLevel: 'write',
		description: 'To associate the tag with company.',
	},
	'tags.toAssociateWithCont': {
		riskLevel: 'write',
		description: 'To associate the tag with contact.',
	},
	'tags.toAssociateWithConv': {
		riskLevel: 'write',
		description: 'To associate the tag with conversation.',
	},
	'tags.toAssociateWithVisi': {
		riskLevel: 'write',
		description: 'To associate the tag with visitor.',
	},
	'tags.toCreate': {
		riskLevel: 'write',
		description: 'To create the tag.',
	},
	'tags.toGet': {
		riskLevel: 'read',
		description: 'To get all the Tag details.',
	},
	'tags.toGetForSpecif': {
		riskLevel: 'read',
		description: 'To get tags details for specific conversation.',
	},
	'tags.toGetForSpecif1': {
		riskLevel: 'read',
		description: 'To get tags details for specific visitor.',
	},
	'tags.toGetForSpecif2': {
		riskLevel: 'read',
		description: 'To get tags details for specific company.',
	},
	'tags.toGetForSpecif3': {
		riskLevel: 'read',
		description: 'To get tags details for specific contact.',
	},
	'tags.toGetNamesFromOpen': {
		riskLevel: 'read',
		description: 'To get the tag names from OpenAI.',
	},
	'tags.toPerformBulkAssociati': {
		riskLevel: 'write',
		description: 'To perform bulk tags association for multiple conversations.',
	},
	'tags.toPerformBulkAssociati1': {
		riskLevel: 'write',
		description: 'To perform bulk tags association for multiple visitors.',
	},
	'tags.toUpdate': {
		riskLevel: 'write',
		description: 'To update the tag.',
	},
	'tags.toUpdateAssociateDisasso': {
		riskLevel: 'write',
		description:
			'To update by associate/disassociate the tag with conversation.',
	},
	'tags.toUpdateAssociateDisasso1': {
		riskLevel: 'write',
		description: 'To update by associate/disassociate the tag with visitor.',
	},
	'tags.toUpdateAssociateDisasso2': {
		riskLevel: 'write',
		description: 'To update by associate/disassociate the tag with company.',
	},
	'tags.toUpdateAssociateDisasso3': {
		riskLevel: 'write',
		description: 'To update by associate/disassociate the tag with contact.',
	},
	'telegram.connectBotToApp': {
		riskLevel: 'write',
		description: 'Connect a Telegram bot to an app.',
	},
	'telegram.createChannelConfiguration': {
		riskLevel: 'write',
		description: 'Create Telegram bot channel configuration for an app.',
	},
	'telegram.getChannelConfiguration': {
		riskLevel: 'read',
		description: 'Get Telegram bot channel configuration of an app.',
	},
	'telegram.updateChannelConfiguration': {
		riskLevel: 'write',
		description: 'Update Telegram bot channel configuration for an app.',
	},
	'tracking.addDoNotTrackComment': {
		riskLevel: 'write',
		description: 'Add comment to a Do Not Track entry.',
	},
	'tracking.addDoNotTrackIp': {
		riskLevel: 'write',
		description: 'Add IP to Do Not Track list.',
	},
	'tracking.getDoNotTrackActivities': {
		riskLevel: 'read',
		description: 'Get Do Not Track activity log.',
	},
	'tracking.getDoNotTrackComment': {
		riskLevel: 'read',
		description: 'Get a specific Do Not Track comment.',
	},
	'tracking.getDoNotTrackIp': {
		riskLevel: 'read',
		description: 'Get Do Not Track IP details.',
	},
	'tracking.updateDoNotTrackComment': {
		riskLevel: 'write',
		description: 'Update a Do Not Track comment.',
	},
	'tracking.updateDoNotTrackStatus': {
		riskLevel: 'write',
		description: 'Update Do Not Track status.',
	},
	'trackingPresets.createTrackingPreset': {
		riskLevel: 'write',
		description: 'CreateTrackingPreset.',
	},
	'trackingPresets.getTrackingPreset': {
		riskLevel: 'read',
		description: 'GetTrackingPreset.',
	},
	'trackingPresets.trackingPreset.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DeleteTrackingPresetById.',
	},
	'trackingPresets.updateTrackingPreset': {
		riskLevel: 'write',
		description: 'UpdateTrackingPresetById.',
	},
	'triggers.createRules': {
		riskLevel: 'write',
		description: 'CreateTriggerRules.',
	},
	'triggers.getRule': {
		riskLevel: 'read',
		description: '/api/v2/{screenname}/triggerrules/{resource_id}.',
	},
	'triggers.getRules': {
		riskLevel: 'read',
		description: 'GetTriggerRules.',
	},
	'triggers.rule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '/api/v2/{screenname}/triggerrules/{resource_id}.',
	},
	'triggers.updateRule': {
		riskLevel: 'write',
		description: '/api/v2/{screenname}/triggerrules/{resource_id}.',
	},
	'users.createView': {
		riskLevel: 'write',
		description: 'Create a new custom user view with filter and sort criteria.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Fetch the core profile of an authenticated user by its ID.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update one or more profile fields of an existing user.',
	},
	'users.updateViews': {
		riskLevel: 'write',
		description:
			'Update the name, filters, or sort order of a custom user view.',
	},
	'weChat.connectAccountToApp': {
		riskLevel: 'write',
		description: 'Connect a WeChat Official Account to an app.',
	},
	'weChat.createChannelConfiguration': {
		riskLevel: 'write',
		description:
			'Create WeChat Official Account channel configuration for an app.',
	},
	'weChat.getChannelConfiguration': {
		riskLevel: 'read',
		description: 'Get WeChat Official Account channel configuration of an app.',
	},
	'weChat.getServerIpAddresses': {
		riskLevel: 'read',
		description:
			'Get SalesIQ server IP addresses for WeChat whitelist configuration.',
	},
	'weChat.updateChannelConfiguration': {
		riskLevel: 'write',
		description:
			'Update WeChat Official Account channel configuration for an app.',
	},
	'webpages.create': {
		riskLevel: 'write',
		description: 'Create webpages.',
	},
	'webpages.generateTitle': {
		riskLevel: 'write',
		description: 'Generate webpage titles.',
	},
	'webpages.get': {
		riskLevel: 'read',
		description: 'Get a webpage.',
	},
	'webpages.getSyncStatus': {
		riskLevel: 'read',
		description: 'Get webpage sync status.',
	},
	'webpages.sync': {
		riskLevel: 'write',
		description: 'Sync all webpages.',
	},
	'webpages.syncSelected': {
		riskLevel: 'write',
		description: 'Sync selected webpages.',
	},
	'webpages.update': {
		riskLevel: 'write',
		description: 'Update a webpage.',
	},
	'whatsApp.connectPhoneNumberToApp': {
		riskLevel: 'write',
		description: 'Connect a WhatsApp phone number to an app.',
	},
	'whatsApp.createChannelConfiguration': {
		riskLevel: 'write',
		description: 'Create WhatsApp Business channel configuration for an app.',
	},
	'whatsApp.createMessageTemplate': {
		riskLevel: 'write',
		description: 'Create a new WhatsApp message template.',
	},
	'whatsApp.createTemplateTranslation': {
		riskLevel: 'write',
		description:
			'Create a language translation for a WhatsApp message template.',
	},
	'whatsApp.getChannelConfiguration': {
		riskLevel: 'read',
		description: 'Get WhatsApp Business channel configuration of an app.',
	},
	'whatsApp.getFacebookManagerStatus': {
		riskLevel: 'read',
		description:
			'Get Facebook Business Manager connection status for WhatsApp channel.',
	},
	'whatsApp.getMessageTemplate': {
		riskLevel: 'read',
		description: 'Get details of a specific WhatsApp message template.',
	},
	'whatsApp.getTemplateTranslation': {
		riskLevel: 'read',
		description:
			'Get a specific language translation of a WhatsApp message template.',
	},
	'whatsApp.getWalletCredits': {
		riskLevel: 'read',
		description: 'Get available WhatsApp wallet credit balance.',
	},
	'whatsApp.initiatePhoneOtp': {
		riskLevel: 'write',
		description: 'Initiate OTP verification for a WhatsApp phone number.',
	},
	'whatsApp.purchaseWalletCredits': {
		riskLevel: 'destructive',
		description: 'Purchase additional WhatsApp wallet credits.',
	},
	'whatsApp.updateChannelConfiguration': {
		riskLevel: 'write',
		description: 'Update WhatsApp Business channel configuration for an app.',
	},
	'whatsApp.updateMessageTemplate': {
		riskLevel: 'write',
		description: 'Update a specific WhatsApp message template.',
	},
	'whatsApp.updateTemplateTranslation': {
		riskLevel: 'write',
		description:
			'Update a specific language translation of a WhatsApp message template.',
	},
	'whatsApp.verifyPhoneNumberOtp': {
		riskLevel: 'write',
		description: 'Verify OTP for WhatsApp phone number registration.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohosalesiqEndpointsNested
>;
