// Generated with endpoints/operation-types.ts from HighLevel's OpenAPI spec:
// one entry per operation in highlevel-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { highlevelSchemaEntry } from './openapi-schema';
import { createHighLevelOperation as op } from './operations';

export const highlevelEndpointsNested = {
	adManager: {
		adPublishingFacebookAdAccounts: {
			delete: op('adManager.adPublishingFacebookAdAccounts.delete'),
			get: op('adManager.adPublishingFacebookAdAccounts.get'),
			getByAdAccountId: op(
				'adManager.adPublishingFacebookAdAccounts.getByAdAccountId',
			),
		},
		adPublishingFacebookAds: {
			delete: op('adManager.adPublishingFacebookAds.delete'),
			duplicate: op('adManager.adPublishingFacebookAds.duplicate'),
			update: op('adManager.adPublishingFacebookAds.update'),
		},
		adPublishingFacebookAdsPause: {
			create: op('adManager.adPublishingFacebookAdsPause.create'),
		},
		adPublishingFacebookAdsResume: {
			create: op('adManager.adPublishingFacebookAdsResume.create'),
		},
		adPublishingFacebookAdsets: {
			duplicate: op('adManager.adPublishingFacebookAdsets.duplicate'),
			update: op('adManager.adPublishingFacebookAdsets.update'),
		},
		adPublishingFacebookAdsetsPause: {
			create: op('adManager.adPublishingFacebookAdsetsPause.create'),
		},
		adPublishingFacebookAdsetsResume: {
			create: op('adManager.adPublishingFacebookAdsetsResume.create'),
		},
		adPublishingFacebookCampaign: {
			get: op('adManager.adPublishingFacebookCampaign.get'),
		},
		adPublishingFacebookCampaigns: {
			delete: op('adManager.adPublishingFacebookCampaigns.delete'),
			duplicate: op('adManager.adPublishingFacebookCampaigns.duplicate'),
			publish: op('adManager.adPublishingFacebookCampaigns.publish'),
			update: op('adManager.adPublishingFacebookCampaigns.update'),
		},
		adPublishingFacebookCampaignsPause: {
			create: op('adManager.adPublishingFacebookCampaignsPause.create'),
		},
		adPublishingFacebookCampaignsResume: {
			create: op('adManager.adPublishingFacebookCampaignsResume.create'),
		},
		adPublishingFacebookConversationForms: {
			create: op('adManager.adPublishingFacebookConversationForms.create'),
			get: op('adManager.adPublishingFacebookConversationForms.get'),
		},
		adPublishingFacebookCustomAudience: {
			get: op('adManager.adPublishingFacebookCustomAudience.get'),
			update: op('adManager.adPublishingFacebookCustomAudience.update'),
		},
		adPublishingFacebookCustomAudienceMember: {
			update: op('adManager.adPublishingFacebookCustomAudienceMember.update'),
		},
		adPublishingFacebookCustomAudienceMemberBatch: {
			update: op(
				'adManager.adPublishingFacebookCustomAudienceMemberBatch.update',
			),
		},
		adPublishingFacebookEntity: {
			get: op('adManager.adPublishingFacebookEntity.get'),
		},
		adPublishingFacebookIntegration: {
			create: op('adManager.adPublishingFacebookIntegration.create'),
			deleteMany: op('adManager.adPublishingFacebookIntegration.deleteMany'),
			get: op('adManager.adPublishingFacebookIntegration.get'),
		},
		adPublishingFacebookLeadForm: {
			get: op('adManager.adPublishingFacebookLeadForm.get'),
		},
		adPublishingFacebookMe: {
			get: op('adManager.adPublishingFacebookMe.get'),
		},
		adPublishingFacebookPage: {
			delete: op('adManager.adPublishingFacebookPage.delete'),
		},
		adPublishingFacebookPageDefault: {
			update: op('adManager.adPublishingFacebookPageDefault.update'),
		},
		adPublishingFacebookPageForms: {
			create: op('adManager.adPublishingFacebookPageForms.create'),
			get: op('adManager.adPublishingFacebookPageForms.get'),
		},
		adPublishingFacebookPageInstagram: {
			get: op('adManager.adPublishingFacebookPageInstagram.get'),
		},
		adPublishingFacebookPages: {
			get: op('adManager.adPublishingFacebookPages.get'),
		},
		adPublishingFacebookPixels: {
			get: op('adManager.adPublishingFacebookPixels.get'),
			update: op('adManager.adPublishingFacebookPixels.update'),
		},
		adPublishingFacebookReporting: {
			get: op('adManager.adPublishingFacebookReporting.get'),
		},
		adPublishingFacebookReportingCampaign: {
			get: op('adManager.adPublishingFacebookReportingCampaign.get'),
		},
		adPublishingFacebookReportingList: {
			list: op('adManager.adPublishingFacebookReportingList.list'),
		},
		adPublishingFacebookTargeting: {
			search: op('adManager.adPublishingFacebookTargeting.search'),
		},
		adPublishingGoogleAdAccounts: {
			delete: op('adManager.adPublishingGoogleAdAccounts.delete'),
			get: op('adManager.adPublishingGoogleAdAccounts.get'),
			getByAdAccountId: op(
				'adManager.adPublishingGoogleAdAccounts.getByAdAccountId',
			),
		},
		adPublishingGoogleAds: {
			get: op('adManager.adPublishingGoogleAds.get'),
			publish: op('adManager.adPublishingGoogleAds.publish'),
			update: op('adManager.adPublishingGoogleAds.update'),
		},
		adPublishingGoogleAssets: {
			create: op('adManager.adPublishingGoogleAssets.create'),
			get: op('adManager.adPublishingGoogleAssets.get'),
		},
		adPublishingGoogleAudiences: {
			get: op('adManager.adPublishingGoogleAudiences.get'),
			getByAudienceId: op(
				'adManager.adPublishingGoogleAudiences.getByAudienceId',
			),
			update: op('adManager.adPublishingGoogleAudiences.update'),
		},
		adPublishingGoogleConversionGoals: {
			get: op('adManager.adPublishingGoogleConversionGoals.get'),
		},
		adPublishingGoogleConversions: {
			delete: op('adManager.adPublishingGoogleConversions.delete'),
			get: op('adManager.adPublishingGoogleConversions.get'),
			getByConversionId: op(
				'adManager.adPublishingGoogleConversions.getByConversionId',
			),
			update: op('adManager.adPublishingGoogleConversions.update'),
		},
		adPublishingGoogleEntity: {
			get: op('adManager.adPublishingGoogleEntity.get'),
		},
		adPublishingGoogleIntegration: {
			create: op('adManager.adPublishingGoogleIntegration.create'),
			get: op('adManager.adPublishingGoogleIntegration.get'),
		},
		adPublishingGoogleKeywordIdeas: {
			create: op('adManager.adPublishingGoogleKeywordIdeas.create'),
		},
		adPublishingGoogleMe: {
			get: op('adManager.adPublishingGoogleMe.get'),
		},
		adPublishingGoogleReporting: {
			get: op('adManager.adPublishingGoogleReporting.get'),
		},
		adPublishingGoogleReportingCampaign: {
			get: op('adManager.adPublishingGoogleReportingCampaign.get'),
		},
		adPublishingGoogleReportingList: {
			list: op('adManager.adPublishingGoogleReportingList.list'),
		},
		adPublishingGoogleSegments: {
			delete: op('adManager.adPublishingGoogleSegments.delete'),
			get: op('adManager.adPublishingGoogleSegments.get'),
			getBySegmentId: op('adManager.adPublishingGoogleSegments.getBySegmentId'),
			update: op('adManager.adPublishingGoogleSegments.update'),
		},
		adPublishingGoogleSegmentsOfflineUserListJob: {
			create: op(
				'adManager.adPublishingGoogleSegmentsOfflineUserListJob.create',
			),
		},
		adPublishingGoogleTargetInterests: {
			get: op('adManager.adPublishingGoogleTargetInterests.get'),
		},
		adPublishingGoogleTargeting: {
			search: op('adManager.adPublishingGoogleTargeting.search'),
		},
		adPublishingLinkedinAdAccount: {
			delete: op('adManager.adPublishingLinkedinAdAccount.delete'),
			get: op('adManager.adPublishingLinkedinAdAccount.get'),
		},
		adPublishingLinkedinAdAccounts: {
			get: op('adManager.adPublishingLinkedinAdAccounts.get'),
		},
		adPublishingLinkedinAds: {
			get: op('adManager.adPublishingLinkedinAds.get'),
			publish: op('adManager.adPublishingLinkedinAds.publish'),
			update: op('adManager.adPublishingLinkedinAds.update'),
		},
		adPublishingLinkedinForm: {
			create: op('adManager.adPublishingLinkedinForm.create'),
		},
		adPublishingLinkedinForms: {
			get: op('adManager.adPublishingLinkedinForms.get'),
		},
		adPublishingLinkedinIntegration: {
			create: op('adManager.adPublishingLinkedinIntegration.create'),
			get: op('adManager.adPublishingLinkedinIntegration.get'),
		},
		adPublishingLinkedinMe: {
			get: op('adManager.adPublishingLinkedinMe.get'),
		},
		adPublishingLinkedinReporting: {
			get: op('adManager.adPublishingLinkedinReporting.get'),
		},
		adPublishingLinkedinReportingCampaignGroup: {
			get: op('adManager.adPublishingLinkedinReportingCampaignGroup.get'),
		},
		adPublishingLinkedinReportingList: {
			list: op('adManager.adPublishingLinkedinReportingList.list'),
		},
		adPublishingLinkedinStatus: {
			update: op('adManager.adPublishingLinkedinStatus.update'),
		},
		adPublishingLinkedinTargeting: {
			search: op('adManager.adPublishingLinkedinTargeting.search'),
		},
	},
	affiliateManager: {
		affiliates: {
			get: op('affiliateManager.affiliates.get'),
			list: op('affiliateManager.affiliates.list'),
		},
		commissions: {
			list: op('affiliateManager.commissions.list'),
		},
		payouts: {
			list: op('affiliateManager.payouts.list'),
		},
	},
	agentStudio: {
		agent: {
			create: op('agentStudio.agent.create'),
			delete: op('agentStudio.agent.delete'),
			get: op('agentStudio.agent.get'),
			list: op('agentStudio.agent.list'),
			update: op('agentStudio.agent.update'),
		},
		agentExecute: {
			create: op('agentStudio.agentExecute.create'),
		},
		agentVersions: {
			publish: op('agentStudio.agentVersions.publish'),
			update: op('agentStudio.agentVersions.update'),
		},
	},
	associations: {
		create: op('associations.create'),
		delete: op('associations.delete'),
		get: op('associations.get'),
		key: {
			get: op('associations.key.get'),
		},
		list: op('associations.list'),
		objectKey: {
			get: op('associations.objectKey.get'),
		},
		relations: {
			create: op('associations.relations.create'),
			delete: op('associations.relations.delete'),
			get: op('associations.relations.get'),
		},
		update: op('associations.update'),
	},
	blogs: {
		authors: {
			list: op('blogs.authors.list'),
		},
		categories: {
			list: op('blogs.categories.list'),
		},
		posts: {
			create: op('blogs.posts.create'),
			update: op('blogs.posts.update'),
		},
		postsAll: {
			get: op('blogs.postsAll.get'),
		},
		postsUrlSlugExists: {
			get: op('blogs.postsUrlSlugExists.get'),
		},
		siteAll: {
			get: op('blogs.siteAll.get'),
		},
	},
	brandBoards: {
		create: op('brandBoards.create'),
		delete: op('brandBoards.delete'),
		getById: op('brandBoards.getById'),
		getByLocationId: op('brandBoards.getByLocationId'),
		update: op('brandBoards.update'),
	},
	businesses: {
		create: op('businesses.create'),
		delete: op('businesses.delete'),
		get: op('businesses.get'),
		list: op('businesses.list'),
		update: op('businesses.update'),
	},
	calendars: {
		appointmentsNotes: {
			create: op('calendars.appointmentsNotes.create'),
			delete: op('calendars.appointmentsNotes.delete'),
			get: op('calendars.appointmentsNotes.get'),
			update: op('calendars.appointmentsNotes.update'),
		},
		blockedSlots: {
			get: op('calendars.blockedSlots.get'),
		},
		create: op('calendars.create'),
		delete: op('calendars.delete'),
		events: {
			delete: op('calendars.events.delete'),
			get: op('calendars.events.get'),
		},
		eventsAppointments: {
			create: op('calendars.eventsAppointments.create'),
			get: op('calendars.eventsAppointments.get'),
			update: op('calendars.eventsAppointments.update'),
		},
		eventsBlockSlots: {
			create: op('calendars.eventsBlockSlots.create'),
			update: op('calendars.eventsBlockSlots.update'),
		},
		freeSlots: {
			get: op('calendars.freeSlots.get'),
		},
		get: op('calendars.get'),
		groups: {
			create: op('calendars.groups.create'),
			delete: op('calendars.groups.delete'),
			get: op('calendars.groups.get'),
			update: op('calendars.groups.update'),
		},
		groupsStatus: {
			update: op('calendars.groupsStatus.update'),
		},
		groupsValidateSlug: {
			create: op('calendars.groupsValidateSlug.create'),
		},
		list: op('calendars.list'),
		notifications: {
			create: op('calendars.notifications.create'),
			delete: op('calendars.notifications.delete'),
			getByCalendarId: op('calendars.notifications.getByCalendarId'),
			getByNotificationId: op('calendars.notifications.getByNotificationId'),
			update: op('calendars.notifications.update'),
		},
		resources: {
			create: op('calendars.resources.create'),
			delete: op('calendars.resources.delete'),
			getById: op('calendars.resources.getById'),
			getByResourceType: op('calendars.resources.getByResourceType'),
			update: op('calendars.resources.update'),
		},
		schedules: {
			create: op('calendars.schedules.create'),
			delete: op('calendars.schedules.delete'),
			get: op('calendars.schedules.get'),
			search: op('calendars.schedules.search'),
			update: op('calendars.schedules.update'),
		},
		schedulesAssociations: {
			delete: op('calendars.schedulesAssociations.delete'),
			update: op('calendars.schedulesAssociations.update'),
		},
		update: op('calendars.update'),
	},
	campaigns: {
		list: op('campaigns.list'),
	},
	companies: {
		get: op('companies.get'),
	},
	contacts: {
		appointments: {
			list: op('contacts.appointments.list'),
		},
		bulkBusiness: {
			create: op('contacts.bulkBusiness.create'),
		},
		bulkTagsUpdate: {
			create: op('contacts.bulkTagsUpdate.create'),
		},
		campaigns: {
			create: op('contacts.campaigns.create'),
			delete: op('contacts.campaigns.delete'),
			deleteAll: op('contacts.campaigns.deleteAll'),
		},
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		findDuplicate: op('contacts.findDuplicate'),
		followers: {
			create: op('contacts.followers.create'),
			deleteMany: op('contacts.followers.deleteMany'),
		},
		get: op('contacts.get'),
		listByBusiness: op('contacts.listByBusiness'),
		notes: {
			create: op('contacts.notes.create'),
			delete: op('contacts.notes.delete'),
			get: op('contacts.notes.get'),
			list: op('contacts.notes.list'),
			update: op('contacts.notes.update'),
		},
		search: op('contacts.search'),
		tags: {
			create: op('contacts.tags.create'),
			deleteMany: op('contacts.tags.deleteMany'),
		},
		tasks: {
			create: op('contacts.tasks.create'),
			delete: op('contacts.tasks.delete'),
			get: op('contacts.tasks.get'),
			list: op('contacts.tasks.list'),
			update: op('contacts.tasks.update'),
		},
		tasksCompleted: {
			update: op('contacts.tasksCompleted.update'),
		},
		update: op('contacts.update'),
		upsert: op('contacts.upsert'),
		workflow: {
			create: op('contacts.workflow.create'),
			delete: op('contacts.workflow.delete'),
		},
	},
	conversationAi: {
		agents: {
			create: op('conversationAi.agents.create'),
			get: op('conversationAi.agents.get'),
			search: op('conversationAi.agents.search'),
			update: op('conversationAi.agents.update'),
		},
		agentsActions: {
			create: op('conversationAi.agentsActions.create'),
			delete: op('conversationAi.agentsActions.delete'),
			get: op('conversationAi.agentsActions.get'),
			update: op('conversationAi.agentsActions.update'),
		},
		agentsActionsList: {
			list: op('conversationAi.agentsActionsList.list'),
		},
		agentsFollowupSettings: {
			update: op('conversationAi.agentsFollowupSettings.update'),
		},
		generations: {
			get: op('conversationAi.generations.get'),
		},
	},
	conversations: {
		create: op('conversations.create'),
		delete: op('conversations.delete'),
		get: op('conversations.get'),
		locationsMessagesTranscription: {
			get: op('conversations.locationsMessagesTranscription.get'),
		},
		locationsMessagesTranscriptionDownload: {
			get: op('conversations.locationsMessagesTranscriptionDownload.get'),
		},
		messages: {
			create: op('conversations.messages.create'),
			getByConversationId: op('conversations.messages.getByConversationId'),
			getById: op('conversations.messages.getById'),
		},
		messagesAttachments: {
			update: op('conversations.messagesAttachments.update'),
		},
		messagesEmail: {
			get: op('conversations.messagesEmail.get'),
		},
		messagesEmailSchedule: {
			delete: op('conversations.messagesEmailSchedule.delete'),
		},
		messagesExport: {
			get: op('conversations.messagesExport.get'),
		},
		messagesInbound: {
			create: op('conversations.messagesInbound.create'),
		},
		messagesLocationsRecording: {
			get: op('conversations.messagesLocationsRecording.get'),
		},
		messagesOutbound: {
			create: op('conversations.messagesOutbound.create'),
		},
		messagesReviewReply: {
			create: op('conversations.messagesReviewReply.create'),
		},
		messagesSchedule: {
			delete: op('conversations.messagesSchedule.delete'),
		},
		messagesStatus: {
			update: op('conversations.messagesStatus.update'),
		},
		messagesUpload: {
			create: op('conversations.messagesUpload.create'),
		},
		messagesUploadComplete: {
			create: op('conversations.messagesUploadComplete.create'),
		},
		messagesUploadInitiate: {
			create: op('conversations.messagesUploadInitiate.create'),
		},
		preferencesCustomSubtypes: {
			create: op('conversations.preferencesCustomSubtypes.create'),
			update: op('conversations.preferencesCustomSubtypes.update'),
		},
		preferencesUnsubscriptionsUserChange: {
			create: op('conversations.preferencesUnsubscriptionsUserChange.create'),
		},
		providersLiveChatTyping: {
			create: op('conversations.providersLiveChatTyping.create'),
		},
		search: op('conversations.search'),
		update: op('conversations.update'),
	},
	courses: {
		coursesExporterPublicImport: {
			create: op('courses.coursesExporterPublicImport.create'),
		},
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		folder: {
			create: op('customFields.folder.create'),
			delete: op('customFields.folder.delete'),
			update: op('customFields.folder.update'),
		},
		get: op('customFields.get'),
		objectKey: {
			get: op('customFields.objectKey.get'),
		},
		update: op('customFields.update'),
	},
	customMenus: {
		create: op('customMenus.create'),
		delete: op('customMenus.delete'),
		get: op('customMenus.get'),
		list: op('customMenus.list'),
		update: op('customMenus.update'),
	},
	emails: {
		builder: {
			create: op('emails.builder.create'),
			delete: op('emails.builder.delete'),
			get: op('emails.builder.get'),
		},
		builderData: {
			create: op('emails.builderData.create'),
		},
		schedule: {
			get: op('emails.schedule.get'),
		},
	},
	forms: {
		list: op('forms.list'),
		submissions: {
			list: op('forms.submissions.list'),
		},
		uploadCustomFiles: {
			create: op('forms.uploadCustomFiles.create'),
		},
	},
	funnels: {
		funnelList: {
			list: op('funnels.funnelList.list'),
		},
		lookupRedirect: {
			create: op('funnels.lookupRedirect.create'),
			delete: op('funnels.lookupRedirect.delete'),
			update: op('funnels.lookupRedirect.update'),
		},
		lookupRedirectList: {
			list: op('funnels.lookupRedirectList.list'),
		},
		page: {
			list: op('funnels.page.list'),
		},
		pageCount: {
			get: op('funnels.pageCount.get'),
		},
	},
	invoices: {
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		estimate: {
			create: op('invoices.estimate.create'),
			delete: op('invoices.estimate.delete'),
			send: op('invoices.estimate.send'),
			update: op('invoices.estimate.update'),
		},
		estimateInvoice: {
			create: op('invoices.estimateInvoice.create'),
		},
		estimateList: {
			list: op('invoices.estimateList.list'),
		},
		estimateNumberGenerate: {
			get: op('invoices.estimateNumberGenerate.get'),
		},
		estimateStatsLastVisitedAt: {
			update: op('invoices.estimateStatsLastVisitedAt.update'),
		},
		estimateTemplate: {
			create: op('invoices.estimateTemplate.create'),
			delete: op('invoices.estimateTemplate.delete'),
			list: op('invoices.estimateTemplate.list'),
			update: op('invoices.estimateTemplate.update'),
		},
		estimateTemplatePreview: {
			get: op('invoices.estimateTemplatePreview.get'),
		},
		generateInvoiceNumber: {
			get: op('invoices.generateInvoiceNumber.get'),
		},
		get: op('invoices.get'),
		lateFeesConfiguration: {
			update: op('invoices.lateFeesConfiguration.update'),
		},
		list: op('invoices.list'),
		recordPayment: {
			create: op('invoices.recordPayment.create'),
		},
		schedule: {
			cancel: op('invoices.schedule.cancel'),
			create: op('invoices.schedule.create'),
			delete: op('invoices.schedule.delete'),
			get: op('invoices.schedule.get'),
			list: op('invoices.schedule.list'),
			update: op('invoices.schedule.update'),
		},
		scheduleAutoPayment: {
			create: op('invoices.scheduleAutoPayment.create'),
		},
		scheduleSchedule: {
			create: op('invoices.scheduleSchedule.create'),
		},
		scheduleUpdateAndSchedule: {
			create: op('invoices.scheduleUpdateAndSchedule.create'),
		},
		send: op('invoices.send'),
		settings: {
			get: op('invoices.settings.get'),
		},
		statsLastVisitedAt: {
			update: op('invoices.statsLastVisitedAt.update'),
		},
		template: {
			create: op('invoices.template.create'),
			delete: op('invoices.template.delete'),
			get: op('invoices.template.get'),
			list: op('invoices.template.list'),
			update: op('invoices.template.update'),
		},
		templateLateFeesConfiguration: {
			update: op('invoices.templateLateFeesConfiguration.update'),
		},
		templatePaymentMethodsConfiguration: {
			update: op('invoices.templatePaymentMethodsConfiguration.update'),
		},
		text2pay: {
			create: op('invoices.text2pay.create'),
		},
		update: op('invoices.update'),
		void: op('invoices.void'),
	},
	knowledgeBase: {
		knowledgeBases: {
			create: op('knowledgeBase.knowledgeBases.create'),
			delete: op('knowledgeBase.knowledgeBases.delete'),
			get: op('knowledgeBase.knowledgeBases.get'),
			list: op('knowledgeBase.knowledgeBases.list'),
			update: op('knowledgeBase.knowledgeBases.update'),
		},
		knowledgeBasesCrawler: {
			create: op('knowledgeBase.knowledgeBasesCrawler.create'),
			deleteMany: op('knowledgeBase.knowledgeBasesCrawler.deleteMany'),
			list: op('knowledgeBase.knowledgeBasesCrawler.list'),
		},
		knowledgeBasesCrawlerStatus: {
			get: op('knowledgeBase.knowledgeBasesCrawlerStatus.get'),
		},
		knowledgeBasesCrawlerTrain: {
			create: op('knowledgeBase.knowledgeBasesCrawlerTrain.create'),
		},
		knowledgeBasesFaqs: {
			create: op('knowledgeBase.knowledgeBasesFaqs.create'),
			delete: op('knowledgeBase.knowledgeBasesFaqs.delete'),
			list: op('knowledgeBase.knowledgeBasesFaqs.list'),
			update: op('knowledgeBase.knowledgeBasesFaqs.update'),
		},
	},
	links: {
		create: op('links.create'),
		delete: op('links.delete'),
		id: {
			get: op('links.id.get'),
		},
		list: op('links.list'),
		search: op('links.search'),
		update: op('links.update'),
	},
	locations: {
		create: op('locations.create'),
		customFields: {
			create: op('locations.customFields.create'),
			getById: op('locations.customFields.getById'),
			getByLocationId: op('locations.customFields.getByLocationId'),
			update: op('locations.customFields.update'),
		},
		customFieldsUpload: {
			create: op('locations.customFieldsUpload.create'),
		},
		customValues: {
			create: op('locations.customValues.create'),
			delete: op('locations.customValues.delete'),
			getById: op('locations.customValues.getById'),
			getByLocationId: op('locations.customValues.getByLocationId'),
			update: op('locations.customValues.update'),
		},
		get: op('locations.get'),
		recurringTasks: {
			create: op('locations.recurringTasks.create'),
			delete: op('locations.recurringTasks.delete'),
			get: op('locations.recurringTasks.get'),
			update: op('locations.recurringTasks.update'),
		},
		search: op('locations.search'),
		tags: {
			create: op('locations.tags.create'),
			delete: op('locations.tags.delete'),
			getByLocationId: op('locations.tags.getByLocationId'),
			getByTagId: op('locations.tags.getByTagId'),
			update: op('locations.tags.update'),
		},
		tasks: {
			search: op('locations.tasks.search'),
		},
		templates: {
			delete: op('locations.templates.delete'),
			list: op('locations.templates.list'),
		},
		timezones: {
			get: op('locations.timezones.get'),
		},
		update: op('locations.update'),
	},
	media: {
		create: op('media.create'),
		delete: op('media.delete'),
		deleteFiles: {
			update: op('media.deleteFiles.update'),
		},
		files: {
			list: op('media.files.list'),
		},
		folder: {
			create: op('media.folder.create'),
		},
		updateFiles: {
			update: op('media.updateFiles.update'),
		},
		uploadFile: {
			create: op('media.uploadFile.create'),
		},
	},
	objects: {
		create: op('objects.create'),
		get: op('objects.get'),
		list: op('objects.list'),
		records: {
			create: op('objects.records.create'),
			delete: op('objects.records.delete'),
			get: op('objects.records.get'),
			search: op('objects.records.search'),
			update: op('objects.records.update'),
		},
		update: op('objects.update'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		followers: {
			create: op('opportunities.followers.create'),
			deleteMany: op('opportunities.followers.deleteMany'),
		},
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		lostReason: {
			get: op('opportunities.lostReason.get'),
		},
		pipelines: {
			list: op('opportunities.pipelines.list'),
		},
		search: op('opportunities.search'),
		status: {
			update: op('opportunities.status.update'),
		},
		update: op('opportunities.update'),
		upsert: op('opportunities.upsert'),
	},
	payments: {
		coupon: {
			create: op('payments.coupon.create'),
			deleteMany: op('payments.coupon.deleteMany'),
			get: op('payments.coupon.get'),
			update: op('payments.coupon.update'),
		},
		couponList: {
			list: op('payments.couponList.list'),
		},
		orders: {
			get: op('payments.orders.get'),
			list: op('payments.orders.list'),
		},
		ordersFulfillments: {
			create: op('payments.ordersFulfillments.create'),
			list: op('payments.ordersFulfillments.list'),
		},
		ordersNotes: {
			list: op('payments.ordersNotes.list'),
		},
		ordersRecordPayment: {
			create: op('payments.ordersRecordPayment.create'),
		},
		subscriptions: {
			get: op('payments.subscriptions.get'),
			list: op('payments.subscriptions.list'),
		},
		transactions: {
			get: op('payments.transactions.get'),
			list: op('payments.transactions.list'),
		},
	},
	phone: {
		numberPools: {
			list: op('phone.numberPools.list'),
		},
		numbersLocation: {
			get: op('phone.numbersLocation.get'),
		},
		numbersLocationPurchase: {
			create: op('phone.numbersLocationPurchase.create'),
		},
	},
	products: {
		bulkUpdate: {
			create: op('products.bulkUpdate.create'),
		},
		bulkUpdateEdit: {
			create: op('products.bulkUpdateEdit.create'),
		},
		collections: {
			create: op('products.collections.create'),
			delete: op('products.collections.delete'),
			get: op('products.collections.get'),
			getByCollectionId: op('products.collections.getByCollectionId'),
			update: op('products.collections.update'),
		},
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		inventory: {
			create: op('products.inventory.create'),
			list: op('products.inventory.list'),
		},
		price: {
			create: op('products.price.create'),
			delete: op('products.price.delete'),
			get: op('products.price.get'),
			list: op('products.price.list'),
			update: op('products.price.update'),
		},
		reviews: {
			delete: op('products.reviews.delete'),
			get: op('products.reviews.get'),
			update: op('products.reviews.update'),
		},
		reviewsBulkUpdate: {
			create: op('products.reviewsBulkUpdate.create'),
		},
		reviewsCount: {
			get: op('products.reviewsCount.get'),
		},
		store: {
			create: op('products.store.create'),
		},
		storePriority: {
			create: op('products.storePriority.create'),
		},
		storeStats: {
			get: op('products.storeStats.get'),
		},
		update: op('products.update'),
	},
	proposals: {
		document: {
			list: op('proposals.document.list'),
			send: op('proposals.document.send'),
		},
		templates: {
			list: op('proposals.templates.list'),
			send: op('proposals.templates.send'),
		},
	},
	snapshots: {
		list: op('snapshots.list'),
		shareLink: {
			create: op('snapshots.shareLink.create'),
		},
		snapshotStatus: {
			get: op('snapshots.snapshotStatus.get'),
		},
		snapshotStatusLocation: {
			get: op('snapshots.snapshotStatusLocation.get'),
		},
	},
	socialPlanner: {
		accounts: {
			delete: op('socialPlanner.accounts.delete'),
			get: op('socialPlanner.accounts.get'),
		},
		categories: {
			getById: op('socialPlanner.categories.getById'),
			getByLocationId: op('socialPlanner.categories.getByLocationId'),
		},
		csv: {
			create: op('socialPlanner.csv.create'),
			delete: op('socialPlanner.csv.delete'),
			getById: op('socialPlanner.csv.getById'),
			getByLocationId: op('socialPlanner.csv.getByLocationId'),
			update: op('socialPlanner.csv.update'),
		},
		csvPost: {
			delete: op('socialPlanner.csvPost.delete'),
		},
		oauthFacebookAccounts: {
			create: op('socialPlanner.oauthFacebookAccounts.create'),
		},
		oauthGoogleLocations: {
			create: op('socialPlanner.oauthGoogleLocations.create'),
		},
		oauthInstagramAccounts: {
			create: op('socialPlanner.oauthInstagramAccounts.create'),
		},
		oauthLinkedinAccounts: {
			create: op('socialPlanner.oauthLinkedinAccounts.create'),
		},
		oauthTiktokAccounts: {
			create: op('socialPlanner.oauthTiktokAccounts.create'),
		},
		posts: {
			create: op('socialPlanner.posts.create'),
			delete: op('socialPlanner.posts.delete'),
			get: op('socialPlanner.posts.get'),
			update: op('socialPlanner.posts.update'),
		},
		postsBulkDelete: {
			create: op('socialPlanner.postsBulkDelete.create'),
		},
		postsList: {
			create: op('socialPlanner.postsList.create'),
		},
		setAccounts: {
			create: op('socialPlanner.setAccounts.create'),
		},
		statistics: {
			create: op('socialPlanner.statistics.create'),
		},
		tags: {
			get: op('socialPlanner.tags.get'),
		},
		tagsDetails: {
			create: op('socialPlanner.tagsDetails.create'),
		},
	},
	store: {
		shippingCarrier: {
			create: op('store.shippingCarrier.create'),
			delete: op('store.shippingCarrier.delete'),
			get: op('store.shippingCarrier.get'),
			list: op('store.shippingCarrier.list'),
			update: op('store.shippingCarrier.update'),
		},
		shippingZone: {
			create: op('store.shippingZone.create'),
			delete: op('store.shippingZone.delete'),
			get: op('store.shippingZone.get'),
			list: op('store.shippingZone.list'),
			update: op('store.shippingZone.update'),
		},
		shippingZoneShippingRate: {
			create: op('store.shippingZoneShippingRate.create'),
			delete: op('store.shippingZoneShippingRate.delete'),
			get: op('store.shippingZoneShippingRate.get'),
			list: op('store.shippingZoneShippingRate.list'),
			update: op('store.shippingZoneShippingRate.update'),
		},
		shippingZoneShippingRates: {
			create: op('store.shippingZoneShippingRates.create'),
		},
		storeSetting: {
			create: op('store.storeSetting.create'),
			get: op('store.storeSetting.get'),
		},
	},
	surveys: {
		list: op('surveys.list'),
		submissions: {
			list: op('surveys.submissions.list'),
		},
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		search: op('users.search'),
		searchFilterByEmail: {
			create: op('users.searchFilterByEmail.create'),
		},
		update: op('users.update'),
	},
	voiceAi: {
		actions: {
			create: op('voiceAi.actions.create'),
			get: op('voiceAi.actions.get'),
			update: op('voiceAi.actions.update'),
		},
		agents: {
			create: op('voiceAi.agents.create'),
			update: op('voiceAi.agents.update'),
		},
		dashboardCallLogs: {
			get: op('voiceAi.dashboardCallLogs.get'),
			list: op('voiceAi.dashboardCallLogs.list'),
		},
	},
	workflows: {
		list: op('workflows.list'),
	},
} as const;

export const highlevelEndpointSchemas = {
	'adManager.adPublishingFacebookAdAccounts.delete': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdAccounts.delete',
	),
	'adManager.adPublishingFacebookAdAccounts.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdAccounts.get',
	),
	'adManager.adPublishingFacebookAdAccounts.getByAdAccountId':
		highlevelSchemaEntry(
			'adManager.adPublishingFacebookAdAccounts.getByAdAccountId',
		),
	'adManager.adPublishingFacebookAds.delete': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAds.delete',
	),
	'adManager.adPublishingFacebookAds.duplicate': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAds.duplicate',
	),
	'adManager.adPublishingFacebookAds.update': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAds.update',
	),
	'adManager.adPublishingFacebookAdsPause.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdsPause.create',
	),
	'adManager.adPublishingFacebookAdsResume.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdsResume.create',
	),
	'adManager.adPublishingFacebookAdsets.duplicate': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdsets.duplicate',
	),
	'adManager.adPublishingFacebookAdsets.update': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdsets.update',
	),
	'adManager.adPublishingFacebookAdsetsPause.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdsetsPause.create',
	),
	'adManager.adPublishingFacebookAdsetsResume.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookAdsetsResume.create',
	),
	'adManager.adPublishingFacebookCampaign.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaign.get',
	),
	'adManager.adPublishingFacebookCampaigns.delete': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaigns.delete',
	),
	'adManager.adPublishingFacebookCampaigns.duplicate': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaigns.duplicate',
	),
	'adManager.adPublishingFacebookCampaigns.publish': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaigns.publish',
	),
	'adManager.adPublishingFacebookCampaigns.update': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaigns.update',
	),
	'adManager.adPublishingFacebookCampaignsPause.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaignsPause.create',
	),
	'adManager.adPublishingFacebookCampaignsResume.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCampaignsResume.create',
	),
	'adManager.adPublishingFacebookConversationForms.create':
		highlevelSchemaEntry(
			'adManager.adPublishingFacebookConversationForms.create',
		),
	'adManager.adPublishingFacebookConversationForms.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookConversationForms.get',
	),
	'adManager.adPublishingFacebookCustomAudience.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCustomAudience.get',
	),
	'adManager.adPublishingFacebookCustomAudience.update': highlevelSchemaEntry(
		'adManager.adPublishingFacebookCustomAudience.update',
	),
	'adManager.adPublishingFacebookCustomAudienceMember.update':
		highlevelSchemaEntry(
			'adManager.adPublishingFacebookCustomAudienceMember.update',
		),
	'adManager.adPublishingFacebookCustomAudienceMemberBatch.update':
		highlevelSchemaEntry(
			'adManager.adPublishingFacebookCustomAudienceMemberBatch.update',
		),
	'adManager.adPublishingFacebookEntity.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookEntity.get',
	),
	'adManager.adPublishingFacebookIntegration.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookIntegration.create',
	),
	'adManager.adPublishingFacebookIntegration.deleteMany': highlevelSchemaEntry(
		'adManager.adPublishingFacebookIntegration.deleteMany',
	),
	'adManager.adPublishingFacebookIntegration.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookIntegration.get',
	),
	'adManager.adPublishingFacebookLeadForm.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookLeadForm.get',
	),
	'adManager.adPublishingFacebookMe.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookMe.get',
	),
	'adManager.adPublishingFacebookPage.delete': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPage.delete',
	),
	'adManager.adPublishingFacebookPageDefault.update': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPageDefault.update',
	),
	'adManager.adPublishingFacebookPageForms.create': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPageForms.create',
	),
	'adManager.adPublishingFacebookPageForms.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPageForms.get',
	),
	'adManager.adPublishingFacebookPageInstagram.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPageInstagram.get',
	),
	'adManager.adPublishingFacebookPages.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPages.get',
	),
	'adManager.adPublishingFacebookPixels.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPixels.get',
	),
	'adManager.adPublishingFacebookPixels.update': highlevelSchemaEntry(
		'adManager.adPublishingFacebookPixels.update',
	),
	'adManager.adPublishingFacebookReporting.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookReporting.get',
	),
	'adManager.adPublishingFacebookReportingCampaign.get': highlevelSchemaEntry(
		'adManager.adPublishingFacebookReportingCampaign.get',
	),
	'adManager.adPublishingFacebookReportingList.list': highlevelSchemaEntry(
		'adManager.adPublishingFacebookReportingList.list',
	),
	'adManager.adPublishingFacebookTargeting.search': highlevelSchemaEntry(
		'adManager.adPublishingFacebookTargeting.search',
	),
	'adManager.adPublishingGoogleAdAccounts.delete': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAdAccounts.delete',
	),
	'adManager.adPublishingGoogleAdAccounts.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAdAccounts.get',
	),
	'adManager.adPublishingGoogleAdAccounts.getByAdAccountId':
		highlevelSchemaEntry(
			'adManager.adPublishingGoogleAdAccounts.getByAdAccountId',
		),
	'adManager.adPublishingGoogleAds.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAds.get',
	),
	'adManager.adPublishingGoogleAds.publish': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAds.publish',
	),
	'adManager.adPublishingGoogleAds.update': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAds.update',
	),
	'adManager.adPublishingGoogleAssets.create': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAssets.create',
	),
	'adManager.adPublishingGoogleAssets.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAssets.get',
	),
	'adManager.adPublishingGoogleAudiences.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAudiences.get',
	),
	'adManager.adPublishingGoogleAudiences.getByAudienceId': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAudiences.getByAudienceId',
	),
	'adManager.adPublishingGoogleAudiences.update': highlevelSchemaEntry(
		'adManager.adPublishingGoogleAudiences.update',
	),
	'adManager.adPublishingGoogleConversionGoals.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleConversionGoals.get',
	),
	'adManager.adPublishingGoogleConversions.delete': highlevelSchemaEntry(
		'adManager.adPublishingGoogleConversions.delete',
	),
	'adManager.adPublishingGoogleConversions.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleConversions.get',
	),
	'adManager.adPublishingGoogleConversions.getByConversionId':
		highlevelSchemaEntry(
			'adManager.adPublishingGoogleConversions.getByConversionId',
		),
	'adManager.adPublishingGoogleConversions.update': highlevelSchemaEntry(
		'adManager.adPublishingGoogleConversions.update',
	),
	'adManager.adPublishingGoogleEntity.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleEntity.get',
	),
	'adManager.adPublishingGoogleIntegration.create': highlevelSchemaEntry(
		'adManager.adPublishingGoogleIntegration.create',
	),
	'adManager.adPublishingGoogleIntegration.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleIntegration.get',
	),
	'adManager.adPublishingGoogleKeywordIdeas.create': highlevelSchemaEntry(
		'adManager.adPublishingGoogleKeywordIdeas.create',
	),
	'adManager.adPublishingGoogleMe.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleMe.get',
	),
	'adManager.adPublishingGoogleReporting.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleReporting.get',
	),
	'adManager.adPublishingGoogleReportingCampaign.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleReportingCampaign.get',
	),
	'adManager.adPublishingGoogleReportingList.list': highlevelSchemaEntry(
		'adManager.adPublishingGoogleReportingList.list',
	),
	'adManager.adPublishingGoogleSegments.delete': highlevelSchemaEntry(
		'adManager.adPublishingGoogleSegments.delete',
	),
	'adManager.adPublishingGoogleSegments.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleSegments.get',
	),
	'adManager.adPublishingGoogleSegments.getBySegmentId': highlevelSchemaEntry(
		'adManager.adPublishingGoogleSegments.getBySegmentId',
	),
	'adManager.adPublishingGoogleSegments.update': highlevelSchemaEntry(
		'adManager.adPublishingGoogleSegments.update',
	),
	'adManager.adPublishingGoogleSegmentsOfflineUserListJob.create':
		highlevelSchemaEntry(
			'adManager.adPublishingGoogleSegmentsOfflineUserListJob.create',
		),
	'adManager.adPublishingGoogleTargetInterests.get': highlevelSchemaEntry(
		'adManager.adPublishingGoogleTargetInterests.get',
	),
	'adManager.adPublishingGoogleTargeting.search': highlevelSchemaEntry(
		'adManager.adPublishingGoogleTargeting.search',
	),
	'adManager.adPublishingLinkedinAdAccount.delete': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinAdAccount.delete',
	),
	'adManager.adPublishingLinkedinAdAccount.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinAdAccount.get',
	),
	'adManager.adPublishingLinkedinAdAccounts.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinAdAccounts.get',
	),
	'adManager.adPublishingLinkedinAds.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinAds.get',
	),
	'adManager.adPublishingLinkedinAds.publish': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinAds.publish',
	),
	'adManager.adPublishingLinkedinAds.update': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinAds.update',
	),
	'adManager.adPublishingLinkedinForm.create': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinForm.create',
	),
	'adManager.adPublishingLinkedinForms.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinForms.get',
	),
	'adManager.adPublishingLinkedinIntegration.create': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinIntegration.create',
	),
	'adManager.adPublishingLinkedinIntegration.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinIntegration.get',
	),
	'adManager.adPublishingLinkedinMe.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinMe.get',
	),
	'adManager.adPublishingLinkedinReporting.get': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinReporting.get',
	),
	'adManager.adPublishingLinkedinReportingCampaignGroup.get':
		highlevelSchemaEntry(
			'adManager.adPublishingLinkedinReportingCampaignGroup.get',
		),
	'adManager.adPublishingLinkedinReportingList.list': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinReportingList.list',
	),
	'adManager.adPublishingLinkedinStatus.update': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinStatus.update',
	),
	'adManager.adPublishingLinkedinTargeting.search': highlevelSchemaEntry(
		'adManager.adPublishingLinkedinTargeting.search',
	),
	'affiliateManager.affiliates.get': highlevelSchemaEntry(
		'affiliateManager.affiliates.get',
	),
	'affiliateManager.affiliates.list': highlevelSchemaEntry(
		'affiliateManager.affiliates.list',
	),
	'affiliateManager.commissions.list': highlevelSchemaEntry(
		'affiliateManager.commissions.list',
	),
	'affiliateManager.payouts.list': highlevelSchemaEntry(
		'affiliateManager.payouts.list',
	),
	'agentStudio.agent.create': highlevelSchemaEntry('agentStudio.agent.create'),
	'agentStudio.agent.delete': highlevelSchemaEntry('agentStudio.agent.delete'),
	'agentStudio.agent.get': highlevelSchemaEntry('agentStudio.agent.get'),
	'agentStudio.agent.list': highlevelSchemaEntry('agentStudio.agent.list'),
	'agentStudio.agent.update': highlevelSchemaEntry('agentStudio.agent.update'),
	'agentStudio.agentExecute.create': highlevelSchemaEntry(
		'agentStudio.agentExecute.create',
	),
	'agentStudio.agentVersions.publish': highlevelSchemaEntry(
		'agentStudio.agentVersions.publish',
	),
	'agentStudio.agentVersions.update': highlevelSchemaEntry(
		'agentStudio.agentVersions.update',
	),
	'associations.create': highlevelSchemaEntry('associations.create'),
	'associations.delete': highlevelSchemaEntry('associations.delete'),
	'associations.get': highlevelSchemaEntry('associations.get'),
	'associations.key.get': highlevelSchemaEntry('associations.key.get'),
	'associations.list': highlevelSchemaEntry('associations.list'),
	'associations.objectKey.get': highlevelSchemaEntry(
		'associations.objectKey.get',
	),
	'associations.relations.create': highlevelSchemaEntry(
		'associations.relations.create',
	),
	'associations.relations.delete': highlevelSchemaEntry(
		'associations.relations.delete',
	),
	'associations.relations.get': highlevelSchemaEntry(
		'associations.relations.get',
	),
	'associations.update': highlevelSchemaEntry('associations.update'),
	'blogs.authors.list': highlevelSchemaEntry('blogs.authors.list'),
	'blogs.categories.list': highlevelSchemaEntry('blogs.categories.list'),
	'blogs.posts.create': highlevelSchemaEntry('blogs.posts.create'),
	'blogs.posts.update': highlevelSchemaEntry('blogs.posts.update'),
	'blogs.postsAll.get': highlevelSchemaEntry('blogs.postsAll.get'),
	'blogs.postsUrlSlugExists.get': highlevelSchemaEntry(
		'blogs.postsUrlSlugExists.get',
	),
	'blogs.siteAll.get': highlevelSchemaEntry('blogs.siteAll.get'),
	'brandBoards.create': highlevelSchemaEntry('brandBoards.create'),
	'brandBoards.delete': highlevelSchemaEntry('brandBoards.delete'),
	'brandBoards.getById': highlevelSchemaEntry('brandBoards.getById'),
	'brandBoards.getByLocationId': highlevelSchemaEntry(
		'brandBoards.getByLocationId',
	),
	'brandBoards.update': highlevelSchemaEntry('brandBoards.update'),
	'businesses.create': highlevelSchemaEntry('businesses.create'),
	'businesses.delete': highlevelSchemaEntry('businesses.delete'),
	'businesses.get': highlevelSchemaEntry('businesses.get'),
	'businesses.list': highlevelSchemaEntry('businesses.list'),
	'businesses.update': highlevelSchemaEntry('businesses.update'),
	'calendars.appointmentsNotes.create': highlevelSchemaEntry(
		'calendars.appointmentsNotes.create',
	),
	'calendars.appointmentsNotes.delete': highlevelSchemaEntry(
		'calendars.appointmentsNotes.delete',
	),
	'calendars.appointmentsNotes.get': highlevelSchemaEntry(
		'calendars.appointmentsNotes.get',
	),
	'calendars.appointmentsNotes.update': highlevelSchemaEntry(
		'calendars.appointmentsNotes.update',
	),
	'calendars.blockedSlots.get': highlevelSchemaEntry(
		'calendars.blockedSlots.get',
	),
	'calendars.create': highlevelSchemaEntry('calendars.create'),
	'calendars.delete': highlevelSchemaEntry('calendars.delete'),
	'calendars.events.delete': highlevelSchemaEntry('calendars.events.delete'),
	'calendars.events.get': highlevelSchemaEntry('calendars.events.get'),
	'calendars.eventsAppointments.create': highlevelSchemaEntry(
		'calendars.eventsAppointments.create',
	),
	'calendars.eventsAppointments.get': highlevelSchemaEntry(
		'calendars.eventsAppointments.get',
	),
	'calendars.eventsAppointments.update': highlevelSchemaEntry(
		'calendars.eventsAppointments.update',
	),
	'calendars.eventsBlockSlots.create': highlevelSchemaEntry(
		'calendars.eventsBlockSlots.create',
	),
	'calendars.eventsBlockSlots.update': highlevelSchemaEntry(
		'calendars.eventsBlockSlots.update',
	),
	'calendars.freeSlots.get': highlevelSchemaEntry('calendars.freeSlots.get'),
	'calendars.get': highlevelSchemaEntry('calendars.get'),
	'calendars.groups.create': highlevelSchemaEntry('calendars.groups.create'),
	'calendars.groups.delete': highlevelSchemaEntry('calendars.groups.delete'),
	'calendars.groups.get': highlevelSchemaEntry('calendars.groups.get'),
	'calendars.groups.update': highlevelSchemaEntry('calendars.groups.update'),
	'calendars.groupsStatus.update': highlevelSchemaEntry(
		'calendars.groupsStatus.update',
	),
	'calendars.groupsValidateSlug.create': highlevelSchemaEntry(
		'calendars.groupsValidateSlug.create',
	),
	'calendars.list': highlevelSchemaEntry('calendars.list'),
	'calendars.notifications.create': highlevelSchemaEntry(
		'calendars.notifications.create',
	),
	'calendars.notifications.delete': highlevelSchemaEntry(
		'calendars.notifications.delete',
	),
	'calendars.notifications.getByCalendarId': highlevelSchemaEntry(
		'calendars.notifications.getByCalendarId',
	),
	'calendars.notifications.getByNotificationId': highlevelSchemaEntry(
		'calendars.notifications.getByNotificationId',
	),
	'calendars.notifications.update': highlevelSchemaEntry(
		'calendars.notifications.update',
	),
	'calendars.resources.create': highlevelSchemaEntry(
		'calendars.resources.create',
	),
	'calendars.resources.delete': highlevelSchemaEntry(
		'calendars.resources.delete',
	),
	'calendars.resources.getById': highlevelSchemaEntry(
		'calendars.resources.getById',
	),
	'calendars.resources.getByResourceType': highlevelSchemaEntry(
		'calendars.resources.getByResourceType',
	),
	'calendars.resources.update': highlevelSchemaEntry(
		'calendars.resources.update',
	),
	'calendars.schedules.create': highlevelSchemaEntry(
		'calendars.schedules.create',
	),
	'calendars.schedules.delete': highlevelSchemaEntry(
		'calendars.schedules.delete',
	),
	'calendars.schedules.get': highlevelSchemaEntry('calendars.schedules.get'),
	'calendars.schedules.search': highlevelSchemaEntry(
		'calendars.schedules.search',
	),
	'calendars.schedules.update': highlevelSchemaEntry(
		'calendars.schedules.update',
	),
	'calendars.schedulesAssociations.delete': highlevelSchemaEntry(
		'calendars.schedulesAssociations.delete',
	),
	'calendars.schedulesAssociations.update': highlevelSchemaEntry(
		'calendars.schedulesAssociations.update',
	),
	'calendars.update': highlevelSchemaEntry('calendars.update'),
	'campaigns.list': highlevelSchemaEntry('campaigns.list'),
	'companies.get': highlevelSchemaEntry('companies.get'),
	'contacts.appointments.list': highlevelSchemaEntry(
		'contacts.appointments.list',
	),
	'contacts.bulkBusiness.create': highlevelSchemaEntry(
		'contacts.bulkBusiness.create',
	),
	'contacts.bulkTagsUpdate.create': highlevelSchemaEntry(
		'contacts.bulkTagsUpdate.create',
	),
	'contacts.campaigns.create': highlevelSchemaEntry(
		'contacts.campaigns.create',
	),
	'contacts.campaigns.delete': highlevelSchemaEntry(
		'contacts.campaigns.delete',
	),
	'contacts.campaigns.deleteAll': highlevelSchemaEntry(
		'contacts.campaigns.deleteAll',
	),
	'contacts.create': highlevelSchemaEntry('contacts.create'),
	'contacts.delete': highlevelSchemaEntry('contacts.delete'),
	'contacts.findDuplicate': highlevelSchemaEntry('contacts.findDuplicate'),
	'contacts.followers.create': highlevelSchemaEntry(
		'contacts.followers.create',
	),
	'contacts.followers.deleteMany': highlevelSchemaEntry(
		'contacts.followers.deleteMany',
	),
	'contacts.get': highlevelSchemaEntry('contacts.get'),
	'contacts.listByBusiness': highlevelSchemaEntry('contacts.listByBusiness'),
	'contacts.notes.create': highlevelSchemaEntry('contacts.notes.create'),
	'contacts.notes.delete': highlevelSchemaEntry('contacts.notes.delete'),
	'contacts.notes.get': highlevelSchemaEntry('contacts.notes.get'),
	'contacts.notes.list': highlevelSchemaEntry('contacts.notes.list'),
	'contacts.notes.update': highlevelSchemaEntry('contacts.notes.update'),
	'contacts.search': highlevelSchemaEntry('contacts.search'),
	'contacts.tags.create': highlevelSchemaEntry('contacts.tags.create'),
	'contacts.tags.deleteMany': highlevelSchemaEntry('contacts.tags.deleteMany'),
	'contacts.tasks.create': highlevelSchemaEntry('contacts.tasks.create'),
	'contacts.tasks.delete': highlevelSchemaEntry('contacts.tasks.delete'),
	'contacts.tasks.get': highlevelSchemaEntry('contacts.tasks.get'),
	'contacts.tasks.list': highlevelSchemaEntry('contacts.tasks.list'),
	'contacts.tasks.update': highlevelSchemaEntry('contacts.tasks.update'),
	'contacts.tasksCompleted.update': highlevelSchemaEntry(
		'contacts.tasksCompleted.update',
	),
	'contacts.update': highlevelSchemaEntry('contacts.update'),
	'contacts.upsert': highlevelSchemaEntry('contacts.upsert'),
	'contacts.workflow.create': highlevelSchemaEntry('contacts.workflow.create'),
	'contacts.workflow.delete': highlevelSchemaEntry('contacts.workflow.delete'),
	'conversationAi.agents.create': highlevelSchemaEntry(
		'conversationAi.agents.create',
	),
	'conversationAi.agents.get': highlevelSchemaEntry(
		'conversationAi.agents.get',
	),
	'conversationAi.agents.search': highlevelSchemaEntry(
		'conversationAi.agents.search',
	),
	'conversationAi.agents.update': highlevelSchemaEntry(
		'conversationAi.agents.update',
	),
	'conversationAi.agentsActions.create': highlevelSchemaEntry(
		'conversationAi.agentsActions.create',
	),
	'conversationAi.agentsActions.delete': highlevelSchemaEntry(
		'conversationAi.agentsActions.delete',
	),
	'conversationAi.agentsActions.get': highlevelSchemaEntry(
		'conversationAi.agentsActions.get',
	),
	'conversationAi.agentsActions.update': highlevelSchemaEntry(
		'conversationAi.agentsActions.update',
	),
	'conversationAi.agentsActionsList.list': highlevelSchemaEntry(
		'conversationAi.agentsActionsList.list',
	),
	'conversationAi.agentsFollowupSettings.update': highlevelSchemaEntry(
		'conversationAi.agentsFollowupSettings.update',
	),
	'conversationAi.generations.get': highlevelSchemaEntry(
		'conversationAi.generations.get',
	),
	'conversations.create': highlevelSchemaEntry('conversations.create'),
	'conversations.delete': highlevelSchemaEntry('conversations.delete'),
	'conversations.get': highlevelSchemaEntry('conversations.get'),
	'conversations.locationsMessagesTranscription.get': highlevelSchemaEntry(
		'conversations.locationsMessagesTranscription.get',
	),
	'conversations.locationsMessagesTranscriptionDownload.get':
		highlevelSchemaEntry(
			'conversations.locationsMessagesTranscriptionDownload.get',
		),
	'conversations.messages.create': highlevelSchemaEntry(
		'conversations.messages.create',
	),
	'conversations.messages.getByConversationId': highlevelSchemaEntry(
		'conversations.messages.getByConversationId',
	),
	'conversations.messages.getById': highlevelSchemaEntry(
		'conversations.messages.getById',
	),
	'conversations.messagesAttachments.update': highlevelSchemaEntry(
		'conversations.messagesAttachments.update',
	),
	'conversations.messagesEmail.get': highlevelSchemaEntry(
		'conversations.messagesEmail.get',
	),
	'conversations.messagesEmailSchedule.delete': highlevelSchemaEntry(
		'conversations.messagesEmailSchedule.delete',
	),
	'conversations.messagesExport.get': highlevelSchemaEntry(
		'conversations.messagesExport.get',
	),
	'conversations.messagesInbound.create': highlevelSchemaEntry(
		'conversations.messagesInbound.create',
	),
	'conversations.messagesLocationsRecording.get': highlevelSchemaEntry(
		'conversations.messagesLocationsRecording.get',
	),
	'conversations.messagesOutbound.create': highlevelSchemaEntry(
		'conversations.messagesOutbound.create',
	),
	'conversations.messagesReviewReply.create': highlevelSchemaEntry(
		'conversations.messagesReviewReply.create',
	),
	'conversations.messagesSchedule.delete': highlevelSchemaEntry(
		'conversations.messagesSchedule.delete',
	),
	'conversations.messagesStatus.update': highlevelSchemaEntry(
		'conversations.messagesStatus.update',
	),
	'conversations.messagesUpload.create': highlevelSchemaEntry(
		'conversations.messagesUpload.create',
	),
	'conversations.messagesUploadComplete.create': highlevelSchemaEntry(
		'conversations.messagesUploadComplete.create',
	),
	'conversations.messagesUploadInitiate.create': highlevelSchemaEntry(
		'conversations.messagesUploadInitiate.create',
	),
	'conversations.preferencesCustomSubtypes.create': highlevelSchemaEntry(
		'conversations.preferencesCustomSubtypes.create',
	),
	'conversations.preferencesCustomSubtypes.update': highlevelSchemaEntry(
		'conversations.preferencesCustomSubtypes.update',
	),
	'conversations.preferencesUnsubscriptionsUserChange.create':
		highlevelSchemaEntry(
			'conversations.preferencesUnsubscriptionsUserChange.create',
		),
	'conversations.providersLiveChatTyping.create': highlevelSchemaEntry(
		'conversations.providersLiveChatTyping.create',
	),
	'conversations.search': highlevelSchemaEntry('conversations.search'),
	'conversations.update': highlevelSchemaEntry('conversations.update'),
	'courses.coursesExporterPublicImport.create': highlevelSchemaEntry(
		'courses.coursesExporterPublicImport.create',
	),
	'customFields.create': highlevelSchemaEntry('customFields.create'),
	'customFields.delete': highlevelSchemaEntry('customFields.delete'),
	'customFields.folder.create': highlevelSchemaEntry(
		'customFields.folder.create',
	),
	'customFields.folder.delete': highlevelSchemaEntry(
		'customFields.folder.delete',
	),
	'customFields.folder.update': highlevelSchemaEntry(
		'customFields.folder.update',
	),
	'customFields.get': highlevelSchemaEntry('customFields.get'),
	'customFields.objectKey.get': highlevelSchemaEntry(
		'customFields.objectKey.get',
	),
	'customFields.update': highlevelSchemaEntry('customFields.update'),
	'customMenus.create': highlevelSchemaEntry('customMenus.create'),
	'customMenus.delete': highlevelSchemaEntry('customMenus.delete'),
	'customMenus.get': highlevelSchemaEntry('customMenus.get'),
	'customMenus.list': highlevelSchemaEntry('customMenus.list'),
	'customMenus.update': highlevelSchemaEntry('customMenus.update'),
	'emails.builder.create': highlevelSchemaEntry('emails.builder.create'),
	'emails.builder.delete': highlevelSchemaEntry('emails.builder.delete'),
	'emails.builder.get': highlevelSchemaEntry('emails.builder.get'),
	'emails.builderData.create': highlevelSchemaEntry(
		'emails.builderData.create',
	),
	'emails.schedule.get': highlevelSchemaEntry('emails.schedule.get'),
	'forms.list': highlevelSchemaEntry('forms.list'),
	'forms.submissions.list': highlevelSchemaEntry('forms.submissions.list'),
	'forms.uploadCustomFiles.create': highlevelSchemaEntry(
		'forms.uploadCustomFiles.create',
	),
	'funnels.funnelList.list': highlevelSchemaEntry('funnels.funnelList.list'),
	'funnels.lookupRedirect.create': highlevelSchemaEntry(
		'funnels.lookupRedirect.create',
	),
	'funnels.lookupRedirect.delete': highlevelSchemaEntry(
		'funnels.lookupRedirect.delete',
	),
	'funnels.lookupRedirect.update': highlevelSchemaEntry(
		'funnels.lookupRedirect.update',
	),
	'funnels.lookupRedirectList.list': highlevelSchemaEntry(
		'funnels.lookupRedirectList.list',
	),
	'funnels.page.list': highlevelSchemaEntry('funnels.page.list'),
	'funnels.pageCount.get': highlevelSchemaEntry('funnels.pageCount.get'),
	'invoices.create': highlevelSchemaEntry('invoices.create'),
	'invoices.delete': highlevelSchemaEntry('invoices.delete'),
	'invoices.estimate.create': highlevelSchemaEntry('invoices.estimate.create'),
	'invoices.estimate.delete': highlevelSchemaEntry('invoices.estimate.delete'),
	'invoices.estimate.send': highlevelSchemaEntry('invoices.estimate.send'),
	'invoices.estimate.update': highlevelSchemaEntry('invoices.estimate.update'),
	'invoices.estimateInvoice.create': highlevelSchemaEntry(
		'invoices.estimateInvoice.create',
	),
	'invoices.estimateList.list': highlevelSchemaEntry(
		'invoices.estimateList.list',
	),
	'invoices.estimateNumberGenerate.get': highlevelSchemaEntry(
		'invoices.estimateNumberGenerate.get',
	),
	'invoices.estimateStatsLastVisitedAt.update': highlevelSchemaEntry(
		'invoices.estimateStatsLastVisitedAt.update',
	),
	'invoices.estimateTemplate.create': highlevelSchemaEntry(
		'invoices.estimateTemplate.create',
	),
	'invoices.estimateTemplate.delete': highlevelSchemaEntry(
		'invoices.estimateTemplate.delete',
	),
	'invoices.estimateTemplate.list': highlevelSchemaEntry(
		'invoices.estimateTemplate.list',
	),
	'invoices.estimateTemplate.update': highlevelSchemaEntry(
		'invoices.estimateTemplate.update',
	),
	'invoices.estimateTemplatePreview.get': highlevelSchemaEntry(
		'invoices.estimateTemplatePreview.get',
	),
	'invoices.generateInvoiceNumber.get': highlevelSchemaEntry(
		'invoices.generateInvoiceNumber.get',
	),
	'invoices.get': highlevelSchemaEntry('invoices.get'),
	'invoices.lateFeesConfiguration.update': highlevelSchemaEntry(
		'invoices.lateFeesConfiguration.update',
	),
	'invoices.list': highlevelSchemaEntry('invoices.list'),
	'invoices.recordPayment.create': highlevelSchemaEntry(
		'invoices.recordPayment.create',
	),
	'invoices.schedule.cancel': highlevelSchemaEntry('invoices.schedule.cancel'),
	'invoices.schedule.create': highlevelSchemaEntry('invoices.schedule.create'),
	'invoices.schedule.delete': highlevelSchemaEntry('invoices.schedule.delete'),
	'invoices.schedule.get': highlevelSchemaEntry('invoices.schedule.get'),
	'invoices.schedule.list': highlevelSchemaEntry('invoices.schedule.list'),
	'invoices.schedule.update': highlevelSchemaEntry('invoices.schedule.update'),
	'invoices.scheduleAutoPayment.create': highlevelSchemaEntry(
		'invoices.scheduleAutoPayment.create',
	),
	'invoices.scheduleSchedule.create': highlevelSchemaEntry(
		'invoices.scheduleSchedule.create',
	),
	'invoices.scheduleUpdateAndSchedule.create': highlevelSchemaEntry(
		'invoices.scheduleUpdateAndSchedule.create',
	),
	'invoices.send': highlevelSchemaEntry('invoices.send'),
	'invoices.settings.get': highlevelSchemaEntry('invoices.settings.get'),
	'invoices.statsLastVisitedAt.update': highlevelSchemaEntry(
		'invoices.statsLastVisitedAt.update',
	),
	'invoices.template.create': highlevelSchemaEntry('invoices.template.create'),
	'invoices.template.delete': highlevelSchemaEntry('invoices.template.delete'),
	'invoices.template.get': highlevelSchemaEntry('invoices.template.get'),
	'invoices.template.list': highlevelSchemaEntry('invoices.template.list'),
	'invoices.template.update': highlevelSchemaEntry('invoices.template.update'),
	'invoices.templateLateFeesConfiguration.update': highlevelSchemaEntry(
		'invoices.templateLateFeesConfiguration.update',
	),
	'invoices.templatePaymentMethodsConfiguration.update': highlevelSchemaEntry(
		'invoices.templatePaymentMethodsConfiguration.update',
	),
	'invoices.text2pay.create': highlevelSchemaEntry('invoices.text2pay.create'),
	'invoices.update': highlevelSchemaEntry('invoices.update'),
	'invoices.void': highlevelSchemaEntry('invoices.void'),
	'knowledgeBase.knowledgeBases.create': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBases.create',
	),
	'knowledgeBase.knowledgeBases.delete': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBases.delete',
	),
	'knowledgeBase.knowledgeBases.get': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBases.get',
	),
	'knowledgeBase.knowledgeBases.list': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBases.list',
	),
	'knowledgeBase.knowledgeBases.update': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBases.update',
	),
	'knowledgeBase.knowledgeBasesCrawler.create': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesCrawler.create',
	),
	'knowledgeBase.knowledgeBasesCrawler.deleteMany': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesCrawler.deleteMany',
	),
	'knowledgeBase.knowledgeBasesCrawler.list': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesCrawler.list',
	),
	'knowledgeBase.knowledgeBasesCrawlerStatus.get': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesCrawlerStatus.get',
	),
	'knowledgeBase.knowledgeBasesCrawlerTrain.create': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesCrawlerTrain.create',
	),
	'knowledgeBase.knowledgeBasesFaqs.create': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesFaqs.create',
	),
	'knowledgeBase.knowledgeBasesFaqs.delete': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesFaqs.delete',
	),
	'knowledgeBase.knowledgeBasesFaqs.list': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesFaqs.list',
	),
	'knowledgeBase.knowledgeBasesFaqs.update': highlevelSchemaEntry(
		'knowledgeBase.knowledgeBasesFaqs.update',
	),
	'links.create': highlevelSchemaEntry('links.create'),
	'links.delete': highlevelSchemaEntry('links.delete'),
	'links.id.get': highlevelSchemaEntry('links.id.get'),
	'links.list': highlevelSchemaEntry('links.list'),
	'links.search': highlevelSchemaEntry('links.search'),
	'links.update': highlevelSchemaEntry('links.update'),
	'locations.create': highlevelSchemaEntry('locations.create'),
	'locations.customFields.create': highlevelSchemaEntry(
		'locations.customFields.create',
	),
	'locations.customFields.getById': highlevelSchemaEntry(
		'locations.customFields.getById',
	),
	'locations.customFields.getByLocationId': highlevelSchemaEntry(
		'locations.customFields.getByLocationId',
	),
	'locations.customFields.update': highlevelSchemaEntry(
		'locations.customFields.update',
	),
	'locations.customFieldsUpload.create': highlevelSchemaEntry(
		'locations.customFieldsUpload.create',
	),
	'locations.customValues.create': highlevelSchemaEntry(
		'locations.customValues.create',
	),
	'locations.customValues.delete': highlevelSchemaEntry(
		'locations.customValues.delete',
	),
	'locations.customValues.getById': highlevelSchemaEntry(
		'locations.customValues.getById',
	),
	'locations.customValues.getByLocationId': highlevelSchemaEntry(
		'locations.customValues.getByLocationId',
	),
	'locations.customValues.update': highlevelSchemaEntry(
		'locations.customValues.update',
	),
	'locations.get': highlevelSchemaEntry('locations.get'),
	'locations.recurringTasks.create': highlevelSchemaEntry(
		'locations.recurringTasks.create',
	),
	'locations.recurringTasks.delete': highlevelSchemaEntry(
		'locations.recurringTasks.delete',
	),
	'locations.recurringTasks.get': highlevelSchemaEntry(
		'locations.recurringTasks.get',
	),
	'locations.recurringTasks.update': highlevelSchemaEntry(
		'locations.recurringTasks.update',
	),
	'locations.search': highlevelSchemaEntry('locations.search'),
	'locations.tags.create': highlevelSchemaEntry('locations.tags.create'),
	'locations.tags.delete': highlevelSchemaEntry('locations.tags.delete'),
	'locations.tags.getByLocationId': highlevelSchemaEntry(
		'locations.tags.getByLocationId',
	),
	'locations.tags.getByTagId': highlevelSchemaEntry(
		'locations.tags.getByTagId',
	),
	'locations.tags.update': highlevelSchemaEntry('locations.tags.update'),
	'locations.tasks.search': highlevelSchemaEntry('locations.tasks.search'),
	'locations.templates.delete': highlevelSchemaEntry(
		'locations.templates.delete',
	),
	'locations.templates.list': highlevelSchemaEntry('locations.templates.list'),
	'locations.timezones.get': highlevelSchemaEntry('locations.timezones.get'),
	'locations.update': highlevelSchemaEntry('locations.update'),
	'media.create': highlevelSchemaEntry('media.create'),
	'media.delete': highlevelSchemaEntry('media.delete'),
	'media.deleteFiles.update': highlevelSchemaEntry('media.deleteFiles.update'),
	'media.files.list': highlevelSchemaEntry('media.files.list'),
	'media.folder.create': highlevelSchemaEntry('media.folder.create'),
	'media.updateFiles.update': highlevelSchemaEntry('media.updateFiles.update'),
	'media.uploadFile.create': highlevelSchemaEntry('media.uploadFile.create'),
	'objects.create': highlevelSchemaEntry('objects.create'),
	'objects.get': highlevelSchemaEntry('objects.get'),
	'objects.list': highlevelSchemaEntry('objects.list'),
	'objects.records.create': highlevelSchemaEntry('objects.records.create'),
	'objects.records.delete': highlevelSchemaEntry('objects.records.delete'),
	'objects.records.get': highlevelSchemaEntry('objects.records.get'),
	'objects.records.search': highlevelSchemaEntry('objects.records.search'),
	'objects.records.update': highlevelSchemaEntry('objects.records.update'),
	'objects.update': highlevelSchemaEntry('objects.update'),
	'opportunities.create': highlevelSchemaEntry('opportunities.create'),
	'opportunities.delete': highlevelSchemaEntry('opportunities.delete'),
	'opportunities.followers.create': highlevelSchemaEntry(
		'opportunities.followers.create',
	),
	'opportunities.followers.deleteMany': highlevelSchemaEntry(
		'opportunities.followers.deleteMany',
	),
	'opportunities.get': highlevelSchemaEntry('opportunities.get'),
	'opportunities.list': highlevelSchemaEntry('opportunities.list'),
	'opportunities.lostReason.get': highlevelSchemaEntry(
		'opportunities.lostReason.get',
	),
	'opportunities.pipelines.list': highlevelSchemaEntry(
		'opportunities.pipelines.list',
	),
	'opportunities.search': highlevelSchemaEntry('opportunities.search'),
	'opportunities.status.update': highlevelSchemaEntry(
		'opportunities.status.update',
	),
	'opportunities.update': highlevelSchemaEntry('opportunities.update'),
	'opportunities.upsert': highlevelSchemaEntry('opportunities.upsert'),
	'payments.coupon.create': highlevelSchemaEntry('payments.coupon.create'),
	'payments.coupon.deleteMany': highlevelSchemaEntry(
		'payments.coupon.deleteMany',
	),
	'payments.coupon.get': highlevelSchemaEntry('payments.coupon.get'),
	'payments.coupon.update': highlevelSchemaEntry('payments.coupon.update'),
	'payments.couponList.list': highlevelSchemaEntry('payments.couponList.list'),
	'payments.orders.get': highlevelSchemaEntry('payments.orders.get'),
	'payments.orders.list': highlevelSchemaEntry('payments.orders.list'),
	'payments.ordersFulfillments.create': highlevelSchemaEntry(
		'payments.ordersFulfillments.create',
	),
	'payments.ordersFulfillments.list': highlevelSchemaEntry(
		'payments.ordersFulfillments.list',
	),
	'payments.ordersNotes.list': highlevelSchemaEntry(
		'payments.ordersNotes.list',
	),
	'payments.ordersRecordPayment.create': highlevelSchemaEntry(
		'payments.ordersRecordPayment.create',
	),
	'payments.subscriptions.get': highlevelSchemaEntry(
		'payments.subscriptions.get',
	),
	'payments.subscriptions.list': highlevelSchemaEntry(
		'payments.subscriptions.list',
	),
	'payments.transactions.get': highlevelSchemaEntry(
		'payments.transactions.get',
	),
	'payments.transactions.list': highlevelSchemaEntry(
		'payments.transactions.list',
	),
	'phone.numberPools.list': highlevelSchemaEntry('phone.numberPools.list'),
	'phone.numbersLocation.get': highlevelSchemaEntry(
		'phone.numbersLocation.get',
	),
	'phone.numbersLocationPurchase.create': highlevelSchemaEntry(
		'phone.numbersLocationPurchase.create',
	),
	'products.bulkUpdate.create': highlevelSchemaEntry(
		'products.bulkUpdate.create',
	),
	'products.bulkUpdateEdit.create': highlevelSchemaEntry(
		'products.bulkUpdateEdit.create',
	),
	'products.collections.create': highlevelSchemaEntry(
		'products.collections.create',
	),
	'products.collections.delete': highlevelSchemaEntry(
		'products.collections.delete',
	),
	'products.collections.get': highlevelSchemaEntry('products.collections.get'),
	'products.collections.getByCollectionId': highlevelSchemaEntry(
		'products.collections.getByCollectionId',
	),
	'products.collections.update': highlevelSchemaEntry(
		'products.collections.update',
	),
	'products.create': highlevelSchemaEntry('products.create'),
	'products.delete': highlevelSchemaEntry('products.delete'),
	'products.get': highlevelSchemaEntry('products.get'),
	'products.inventory.create': highlevelSchemaEntry(
		'products.inventory.create',
	),
	'products.inventory.list': highlevelSchemaEntry('products.inventory.list'),
	'products.price.create': highlevelSchemaEntry('products.price.create'),
	'products.price.delete': highlevelSchemaEntry('products.price.delete'),
	'products.price.get': highlevelSchemaEntry('products.price.get'),
	'products.price.list': highlevelSchemaEntry('products.price.list'),
	'products.price.update': highlevelSchemaEntry('products.price.update'),
	'products.reviews.delete': highlevelSchemaEntry('products.reviews.delete'),
	'products.reviews.get': highlevelSchemaEntry('products.reviews.get'),
	'products.reviews.update': highlevelSchemaEntry('products.reviews.update'),
	'products.reviewsBulkUpdate.create': highlevelSchemaEntry(
		'products.reviewsBulkUpdate.create',
	),
	'products.reviewsCount.get': highlevelSchemaEntry(
		'products.reviewsCount.get',
	),
	'products.store.create': highlevelSchemaEntry('products.store.create'),
	'products.storePriority.create': highlevelSchemaEntry(
		'products.storePriority.create',
	),
	'products.storeStats.get': highlevelSchemaEntry('products.storeStats.get'),
	'products.update': highlevelSchemaEntry('products.update'),
	'proposals.document.list': highlevelSchemaEntry('proposals.document.list'),
	'proposals.document.send': highlevelSchemaEntry('proposals.document.send'),
	'proposals.templates.list': highlevelSchemaEntry('proposals.templates.list'),
	'proposals.templates.send': highlevelSchemaEntry('proposals.templates.send'),
	'snapshots.list': highlevelSchemaEntry('snapshots.list'),
	'snapshots.shareLink.create': highlevelSchemaEntry(
		'snapshots.shareLink.create',
	),
	'snapshots.snapshotStatus.get': highlevelSchemaEntry(
		'snapshots.snapshotStatus.get',
	),
	'snapshots.snapshotStatusLocation.get': highlevelSchemaEntry(
		'snapshots.snapshotStatusLocation.get',
	),
	'socialPlanner.accounts.delete': highlevelSchemaEntry(
		'socialPlanner.accounts.delete',
	),
	'socialPlanner.accounts.get': highlevelSchemaEntry(
		'socialPlanner.accounts.get',
	),
	'socialPlanner.categories.getById': highlevelSchemaEntry(
		'socialPlanner.categories.getById',
	),
	'socialPlanner.categories.getByLocationId': highlevelSchemaEntry(
		'socialPlanner.categories.getByLocationId',
	),
	'socialPlanner.csv.create': highlevelSchemaEntry('socialPlanner.csv.create'),
	'socialPlanner.csv.delete': highlevelSchemaEntry('socialPlanner.csv.delete'),
	'socialPlanner.csv.getById': highlevelSchemaEntry(
		'socialPlanner.csv.getById',
	),
	'socialPlanner.csv.getByLocationId': highlevelSchemaEntry(
		'socialPlanner.csv.getByLocationId',
	),
	'socialPlanner.csv.update': highlevelSchemaEntry('socialPlanner.csv.update'),
	'socialPlanner.csvPost.delete': highlevelSchemaEntry(
		'socialPlanner.csvPost.delete',
	),
	'socialPlanner.oauthFacebookAccounts.create': highlevelSchemaEntry(
		'socialPlanner.oauthFacebookAccounts.create',
	),
	'socialPlanner.oauthGoogleLocations.create': highlevelSchemaEntry(
		'socialPlanner.oauthGoogleLocations.create',
	),
	'socialPlanner.oauthInstagramAccounts.create': highlevelSchemaEntry(
		'socialPlanner.oauthInstagramAccounts.create',
	),
	'socialPlanner.oauthLinkedinAccounts.create': highlevelSchemaEntry(
		'socialPlanner.oauthLinkedinAccounts.create',
	),
	'socialPlanner.oauthTiktokAccounts.create': highlevelSchemaEntry(
		'socialPlanner.oauthTiktokAccounts.create',
	),
	'socialPlanner.posts.create': highlevelSchemaEntry(
		'socialPlanner.posts.create',
	),
	'socialPlanner.posts.delete': highlevelSchemaEntry(
		'socialPlanner.posts.delete',
	),
	'socialPlanner.posts.get': highlevelSchemaEntry('socialPlanner.posts.get'),
	'socialPlanner.posts.update': highlevelSchemaEntry(
		'socialPlanner.posts.update',
	),
	'socialPlanner.postsBulkDelete.create': highlevelSchemaEntry(
		'socialPlanner.postsBulkDelete.create',
	),
	'socialPlanner.postsList.create': highlevelSchemaEntry(
		'socialPlanner.postsList.create',
	),
	'socialPlanner.setAccounts.create': highlevelSchemaEntry(
		'socialPlanner.setAccounts.create',
	),
	'socialPlanner.statistics.create': highlevelSchemaEntry(
		'socialPlanner.statistics.create',
	),
	'socialPlanner.tags.get': highlevelSchemaEntry('socialPlanner.tags.get'),
	'socialPlanner.tagsDetails.create': highlevelSchemaEntry(
		'socialPlanner.tagsDetails.create',
	),
	'store.shippingCarrier.create': highlevelSchemaEntry(
		'store.shippingCarrier.create',
	),
	'store.shippingCarrier.delete': highlevelSchemaEntry(
		'store.shippingCarrier.delete',
	),
	'store.shippingCarrier.get': highlevelSchemaEntry(
		'store.shippingCarrier.get',
	),
	'store.shippingCarrier.list': highlevelSchemaEntry(
		'store.shippingCarrier.list',
	),
	'store.shippingCarrier.update': highlevelSchemaEntry(
		'store.shippingCarrier.update',
	),
	'store.shippingZone.create': highlevelSchemaEntry(
		'store.shippingZone.create',
	),
	'store.shippingZone.delete': highlevelSchemaEntry(
		'store.shippingZone.delete',
	),
	'store.shippingZone.get': highlevelSchemaEntry('store.shippingZone.get'),
	'store.shippingZone.list': highlevelSchemaEntry('store.shippingZone.list'),
	'store.shippingZone.update': highlevelSchemaEntry(
		'store.shippingZone.update',
	),
	'store.shippingZoneShippingRate.create': highlevelSchemaEntry(
		'store.shippingZoneShippingRate.create',
	),
	'store.shippingZoneShippingRate.delete': highlevelSchemaEntry(
		'store.shippingZoneShippingRate.delete',
	),
	'store.shippingZoneShippingRate.get': highlevelSchemaEntry(
		'store.shippingZoneShippingRate.get',
	),
	'store.shippingZoneShippingRate.list': highlevelSchemaEntry(
		'store.shippingZoneShippingRate.list',
	),
	'store.shippingZoneShippingRate.update': highlevelSchemaEntry(
		'store.shippingZoneShippingRate.update',
	),
	'store.shippingZoneShippingRates.create': highlevelSchemaEntry(
		'store.shippingZoneShippingRates.create',
	),
	'store.storeSetting.create': highlevelSchemaEntry(
		'store.storeSetting.create',
	),
	'store.storeSetting.get': highlevelSchemaEntry('store.storeSetting.get'),
	'surveys.list': highlevelSchemaEntry('surveys.list'),
	'surveys.submissions.list': highlevelSchemaEntry('surveys.submissions.list'),
	'users.create': highlevelSchemaEntry('users.create'),
	'users.delete': highlevelSchemaEntry('users.delete'),
	'users.get': highlevelSchemaEntry('users.get'),
	'users.search': highlevelSchemaEntry('users.search'),
	'users.searchFilterByEmail.create': highlevelSchemaEntry(
		'users.searchFilterByEmail.create',
	),
	'users.update': highlevelSchemaEntry('users.update'),
	'voiceAi.actions.create': highlevelSchemaEntry('voiceAi.actions.create'),
	'voiceAi.actions.get': highlevelSchemaEntry('voiceAi.actions.get'),
	'voiceAi.actions.update': highlevelSchemaEntry('voiceAi.actions.update'),
	'voiceAi.agents.create': highlevelSchemaEntry('voiceAi.agents.create'),
	'voiceAi.agents.update': highlevelSchemaEntry('voiceAi.agents.update'),
	'voiceAi.dashboardCallLogs.get': highlevelSchemaEntry(
		'voiceAi.dashboardCallLogs.get',
	),
	'voiceAi.dashboardCallLogs.list': highlevelSchemaEntry(
		'voiceAi.dashboardCallLogs.list',
	),
	'workflows.list': highlevelSchemaEntry('workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof highlevelEndpointsNested>;

export const highlevelEndpointMeta = {
	'adManager.adPublishingFacebookAdAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete ad account (DELETE /ad-publishing/facebook/ad-accounts/{adAccountId}).',
	},
	'adManager.adPublishingFacebookAdAccounts.get': {
		riskLevel: 'read',
		description: 'Get ad accounts (GET /ad-publishing/facebook/ad-accounts).',
	},
	'adManager.adPublishingFacebookAdAccounts.getByAdAccountId': {
		riskLevel: 'read',
		description: 'Get ad account details.',
	},
	'adManager.adPublishingFacebookAds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete ad (DELETE /ad-publishing/facebook/ads/{adId}).',
	},
	'adManager.adPublishingFacebookAds.duplicate': {
		riskLevel: 'write',
		description:
			'Duplicate ad (POST /ad-publishing/facebook/ads/{adId}/duplicate).',
	},
	'adManager.adPublishingFacebookAds.update': {
		riskLevel: 'write',
		description: 'Upsert ad (PUT /ad-publishing/facebook/ads-v2).',
	},
	'adManager.adPublishingFacebookAdsPause.create': {
		riskLevel: 'write',
		description: 'Pause ad (POST /ad-publishing/facebook/ads/{adId}/pause).',
	},
	'adManager.adPublishingFacebookAdsResume.create': {
		riskLevel: 'destructive',
		description: 'Resume ad (POST /ad-publishing/facebook/ads/{adId}/resume).',
	},
	'adManager.adPublishingFacebookAdsets.duplicate': {
		riskLevel: 'write',
		description:
			'Duplicate ad set (POST /ad-publishing/facebook/adsets/{adsetId}/duplicate).',
	},
	'adManager.adPublishingFacebookAdsets.update': {
		riskLevel: 'write',
		description: 'Upsert adset (PUT /ad-publishing/facebook/adsets).',
	},
	'adManager.adPublishingFacebookAdsetsPause.create': {
		riskLevel: 'write',
		description:
			'Pause ad set (POST /ad-publishing/facebook/adsets/{adsetId}/pause).',
	},
	'adManager.adPublishingFacebookAdsetsResume.create': {
		riskLevel: 'destructive',
		description:
			'Resume ad set (POST /ad-publishing/facebook/adsets/{adsetId}/resume).',
	},
	'adManager.adPublishingFacebookCampaign.get': {
		riskLevel: 'read',
		description: 'Get campaign with linked entities.',
	},
	'adManager.adPublishingFacebookCampaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete campaign (DELETE /ad-publishing/facebook/campaigns/{campaignId}).',
	},
	'adManager.adPublishingFacebookCampaigns.duplicate': {
		riskLevel: 'write',
		description:
			'Duplicate campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/duplicate).',
	},
	'adManager.adPublishingFacebookCampaigns.publish': {
		riskLevel: 'destructive',
		description:
			'Publish campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/publish).',
	},
	'adManager.adPublishingFacebookCampaigns.update': {
		riskLevel: 'write',
		description: 'Upsert campaign (PUT /ad-publishing/facebook/campaigns).',
	},
	'adManager.adPublishingFacebookCampaignsPause.create': {
		riskLevel: 'write',
		description:
			'Pause campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/pause).',
	},
	'adManager.adPublishingFacebookCampaignsResume.create': {
		riskLevel: 'destructive',
		description:
			'Resume campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/resume).',
	},
	'adManager.adPublishingFacebookConversationForms.create': {
		riskLevel: 'write',
		description: 'Create conversation form.',
	},
	'adManager.adPublishingFacebookConversationForms.get': {
		riskLevel: 'read',
		description: 'Get conversation forms.',
	},
	'adManager.adPublishingFacebookCustomAudience.get': {
		riskLevel: 'read',
		description: 'Get custom audiences.',
	},
	'adManager.adPublishingFacebookCustomAudience.update': {
		riskLevel: 'write',
		description: 'Update custom audience.',
	},
	'adManager.adPublishingFacebookCustomAudienceMember.update': {
		riskLevel: 'write',
		description: 'Add custom audience member.',
	},
	'adManager.adPublishingFacebookCustomAudienceMemberBatch.update': {
		riskLevel: 'write',
		description: 'Batch update audience members.',
	},
	'adManager.adPublishingFacebookEntity.get': {
		riskLevel: 'read',
		description: 'Get entities (GET /ad-publishing/facebook/entity).',
	},
	'adManager.adPublishingFacebookIntegration.create': {
		riskLevel: 'write',
		description: 'Create Facebook integration.',
	},
	'adManager.adPublishingFacebookIntegration.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Facebook integration.',
	},
	'adManager.adPublishingFacebookIntegration.get': {
		riskLevel: 'read',
		description: 'Get Facebook integration.',
	},
	'adManager.adPublishingFacebookLeadForm.get': {
		riskLevel: 'read',
		description: 'Get lead form by ID.',
	},
	'adManager.adPublishingFacebookMe.get': {
		riskLevel: 'read',
		description: 'Get current Facebook user.',
	},
	'adManager.adPublishingFacebookPage.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete page connection.',
	},
	'adManager.adPublishingFacebookPageDefault.update': {
		riskLevel: 'write',
		description: 'Set default page (PUT /ad-publishing/facebook/page/default).',
	},
	'adManager.adPublishingFacebookPageForms.create': {
		riskLevel: 'write',
		description: 'Create page lead form.',
	},
	'adManager.adPublishingFacebookPageForms.get': {
		riskLevel: 'read',
		description: 'Get page lead forms.',
	},
	'adManager.adPublishingFacebookPageInstagram.get': {
		riskLevel: 'read',
		description: 'Get Instagram accounts for page.',
	},
	'adManager.adPublishingFacebookPages.get': {
		riskLevel: 'read',
		description: 'Get Facebook pages (GET /ad-publishing/facebook/pages).',
	},
	'adManager.adPublishingFacebookPixels.get': {
		riskLevel: 'read',
		description: 'Get conversion pixels.',
	},
	'adManager.adPublishingFacebookPixels.update': {
		riskLevel: 'write',
		description: 'Upsert conversion pixel.',
	},
	'adManager.adPublishingFacebookReporting.get': {
		riskLevel: 'read',
		description: 'Get reporting data (GET /ad-publishing/facebook/reporting).',
	},
	'adManager.adPublishingFacebookReportingCampaign.get': {
		riskLevel: 'read',
		description: 'Get campaign reporting.',
	},
	'adManager.adPublishingFacebookReportingList.list': {
		riskLevel: 'read',
		description:
			'Get reporting list (GET /ad-publishing/facebook/reporting/list).',
	},
	'adManager.adPublishingFacebookTargeting.search': {
		riskLevel: 'read',
		description: 'Search targeting options.',
	},
	'adManager.adPublishingGoogleAdAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete ad account (DELETE /ad-publishing/google/ad-accounts/{adAccountId}).',
	},
	'adManager.adPublishingGoogleAdAccounts.get': {
		riskLevel: 'read',
		description: 'Get Google ad accounts.',
	},
	'adManager.adPublishingGoogleAdAccounts.getByAdAccountId': {
		riskLevel: 'read',
		description: 'Get ad account details.',
	},
	'adManager.adPublishingGoogleAds.get': {
		riskLevel: 'read',
		description: 'Get Google campaign by ID.',
	},
	'adManager.adPublishingGoogleAds.publish': {
		riskLevel: 'destructive',
		description: 'Publish ad (POST /ad-publishing/google/ads/{adId}/publish).',
	},
	'adManager.adPublishingGoogleAds.update': {
		riskLevel: 'write',
		description: 'Upsert Google campaign.',
	},
	'adManager.adPublishingGoogleAssets.create': {
		riskLevel: 'write',
		description: 'Upsert assets (POST /ad-publishing/google/assets).',
	},
	'adManager.adPublishingGoogleAssets.get': {
		riskLevel: 'read',
		description: 'Get assets (GET /ad-publishing/google/assets).',
	},
	'adManager.adPublishingGoogleAudiences.get': {
		riskLevel: 'read',
		description: 'Get audiences (GET /ad-publishing/google/audiences).',
	},
	'adManager.adPublishingGoogleAudiences.getByAudienceId': {
		riskLevel: 'read',
		description:
			'Get audience by ID (GET /ad-publishing/google/audiences/{audienceId}).',
	},
	'adManager.adPublishingGoogleAudiences.update': {
		riskLevel: 'write',
		description: 'Upsert audience (PUT /ad-publishing/google/audiences).',
	},
	'adManager.adPublishingGoogleConversionGoals.get': {
		riskLevel: 'read',
		description: 'Get conversion goals.',
	},
	'adManager.adPublishingGoogleConversions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete conversion (DELETE /ad-publishing/google/conversions/{conversionId}).',
	},
	'adManager.adPublishingGoogleConversions.get': {
		riskLevel: 'read',
		description: 'Get conversions (GET /ad-publishing/google/conversions).',
	},
	'adManager.adPublishingGoogleConversions.getByConversionId': {
		riskLevel: 'read',
		description: 'Get conversion by ID.',
	},
	'adManager.adPublishingGoogleConversions.update': {
		riskLevel: 'write',
		description: 'Upsert conversion (PUT /ad-publishing/google/conversions).',
	},
	'adManager.adPublishingGoogleEntity.get': {
		riskLevel: 'read',
		description: 'Get entities (GET /ad-publishing/google/entity).',
	},
	'adManager.adPublishingGoogleIntegration.create': {
		riskLevel: 'write',
		description: 'Create Google integration.',
	},
	'adManager.adPublishingGoogleIntegration.get': {
		riskLevel: 'read',
		description: 'Get Google integration.',
	},
	'adManager.adPublishingGoogleKeywordIdeas.create': {
		riskLevel: 'read',
		description:
			'Get keyword ideas (POST /ad-publishing/google/keyword-ideas).',
	},
	'adManager.adPublishingGoogleMe.get': {
		riskLevel: 'read',
		description: 'Get current Google user.',
	},
	'adManager.adPublishingGoogleReporting.get': {
		riskLevel: 'read',
		description: 'Get reporting data (GET /ad-publishing/google/reporting).',
	},
	'adManager.adPublishingGoogleReportingCampaign.get': {
		riskLevel: 'read',
		description: 'Get campaign reporting.',
	},
	'adManager.adPublishingGoogleReportingList.list': {
		riskLevel: 'read',
		description:
			'Get reporting list (GET /ad-publishing/google/reporting/list).',
	},
	'adManager.adPublishingGoogleSegments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete segment (DELETE /ad-publishing/google/segments/{segmentId}).',
	},
	'adManager.adPublishingGoogleSegments.get': {
		riskLevel: 'read',
		description: 'Get segments (GET /ad-publishing/google/segments).',
	},
	'adManager.adPublishingGoogleSegments.getBySegmentId': {
		riskLevel: 'read',
		description:
			'Get segment by ID (GET /ad-publishing/google/segments/{segmentId}).',
	},
	'adManager.adPublishingGoogleSegments.update': {
		riskLevel: 'write',
		description: 'Upsert segment (PUT /ad-publishing/google/segments).',
	},
	'adManager.adPublishingGoogleSegmentsOfflineUserListJob.create': {
		riskLevel: 'write',
		description: 'Create offline user list job.',
	},
	'adManager.adPublishingGoogleTargetInterests.get': {
		riskLevel: 'read',
		description: 'Get target interests.',
	},
	'adManager.adPublishingGoogleTargeting.search': {
		riskLevel: 'read',
		description: 'Search targeting options.',
	},
	'adManager.adPublishingLinkedinAdAccount.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete ad account (DELETE /ad-publishing/linkedin/ad-account).',
	},
	'adManager.adPublishingLinkedinAdAccount.get': {
		riskLevel: 'read',
		description: 'Get ad account details.',
	},
	'adManager.adPublishingLinkedinAdAccounts.get': {
		riskLevel: 'read',
		description: 'Get LinkedIn ad accounts.',
	},
	'adManager.adPublishingLinkedinAds.get': {
		riskLevel: 'read',
		description: 'Get ad campaign group.',
	},
	'adManager.adPublishingLinkedinAds.publish': {
		riskLevel: 'destructive',
		description: 'Publish ad campaign group.',
	},
	'adManager.adPublishingLinkedinAds.update': {
		riskLevel: 'write',
		description: 'Upsert ad campaign group.',
	},
	'adManager.adPublishingLinkedinForm.create': {
		riskLevel: 'write',
		description:
			'Create lead form (POST /ad-publishing/linkedin/{accountId}/form).',
	},
	'adManager.adPublishingLinkedinForms.get': {
		riskLevel: 'read',
		description:
			'Get lead forms (GET /ad-publishing/linkedin/{accountId}/forms).',
	},
	'adManager.adPublishingLinkedinIntegration.create': {
		riskLevel: 'write',
		description: 'Create LinkedIn integration.',
	},
	'adManager.adPublishingLinkedinIntegration.get': {
		riskLevel: 'read',
		description: 'Get LinkedIn integration.',
	},
	'adManager.adPublishingLinkedinMe.get': {
		riskLevel: 'read',
		description: 'Get current LinkedIn user.',
	},
	'adManager.adPublishingLinkedinReporting.get': {
		riskLevel: 'read',
		description: 'Get ad analytics (GET /ad-publishing/linkedin/reporting).',
	},
	'adManager.adPublishingLinkedinReportingCampaignGroup.get': {
		riskLevel: 'read',
		description: 'Get campaign group reporting.',
	},
	'adManager.adPublishingLinkedinReportingList.list': {
		riskLevel: 'read',
		description:
			'Get reporting list (GET /ad-publishing/linkedin/reporting/list).',
	},
	'adManager.adPublishingLinkedinStatus.update': {
		riskLevel: 'write',
		description:
			'Update ad status (PATCH /ad-publishing/linkedin/{adId}/status).',
	},
	'adManager.adPublishingLinkedinTargeting.search': {
		riskLevel: 'read',
		description: 'Search targeting options.',
	},
	'affiliateManager.affiliates.get': {
		riskLevel: 'read',
		description:
			'Get Affiliate (GET /affiliate-manager/{locationId}/affiliates/{affiliateId}).',
	},
	'affiliateManager.affiliates.list': {
		riskLevel: 'read',
		description:
			'List Affiliates (GET /affiliate-manager/{locationId}/affiliates).',
	},
	'affiliateManager.commissions.list': {
		riskLevel: 'read',
		description:
			'List Commissions (GET /affiliate-manager/{locationId}/commissions).',
	},
	'affiliateManager.payouts.list': {
		riskLevel: 'read',
		description: 'List Payouts (GET /affiliate-manager/{locationId}/payouts).',
	},
	'agentStudio.agent.create': {
		riskLevel: 'write',
		description: 'Create Agent (POST /agent-studio/agent).',
	},
	'agentStudio.agent.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Agent (DELETE /agent-studio/agent/{agentId}).',
	},
	'agentStudio.agent.get': {
		riskLevel: 'read',
		description: 'Get Agent (GET /agent-studio/agent/{agentId}).',
	},
	'agentStudio.agent.list': {
		riskLevel: 'read',
		description: 'List Agents (GET /agent-studio/agent).',
	},
	'agentStudio.agent.update': {
		riskLevel: 'write',
		description: 'Update Agent Metadata.',
	},
	'agentStudio.agentExecute.create': {
		riskLevel: 'write',
		description: 'Execute Agent (POST /agent-studio/agent/{agentId}/execute).',
	},
	'agentStudio.agentVersions.publish': {
		riskLevel: 'destructive',
		description: 'Promote to Production.',
	},
	'agentStudio.agentVersions.update': {
		riskLevel: 'write',
		description:
			'Update Agent (PATCH /agent-studio/agent/versions/{versionId}).',
	},
	'associations.create': {
		riskLevel: 'write',
		description: 'Create Association (POST /associations/).',
	},
	'associations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Association (DELETE /associations/{associationId}).',
	},
	'associations.get': {
		riskLevel: 'read',
		description: 'Get association by ID.',
	},
	'associations.key.get': {
		riskLevel: 'read',
		description: 'Get association key by key name.',
	},
	'associations.list': {
		riskLevel: 'read',
		description: 'Get all associations for a sub-account / location.',
	},
	'associations.objectKey.get': {
		riskLevel: 'read',
		description: 'Get association by object keys.',
	},
	'associations.relations.create': {
		riskLevel: 'write',
		description: 'Create Relation for you associated entities.',
	},
	'associations.relations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Relation (DELETE /associations/relations/{relationId}).',
	},
	'associations.relations.get': {
		riskLevel: 'read',
		description: 'Get all relations By record Id.',
	},
	'associations.update': {
		riskLevel: 'write',
		description: 'Update Association By Id.',
	},
	'blogs.authors.list': {
		riskLevel: 'read',
		description: 'Get all blog authors.',
	},
	'blogs.categories.list': {
		riskLevel: 'read',
		description: 'Get all blog categories.',
	},
	'blogs.posts.create': {
		riskLevel: 'write',
		description: 'Create Blog Post (POST /blogs/posts).',
	},
	'blogs.posts.update': {
		riskLevel: 'write',
		description: 'Update Blog Post (PUT /blogs/posts/{postId}).',
	},
	'blogs.postsAll.get': {
		riskLevel: 'read',
		description: 'Get Blog posts by Blog ID.',
	},
	'blogs.postsUrlSlugExists.get': {
		riskLevel: 'read',
		description: 'Check url slug (GET /blogs/posts/url-slug-exists).',
	},
	'blogs.siteAll.get': {
		riskLevel: 'read',
		description: 'Get Blogs by Location ID.',
	},
	'brandBoards.create': {
		riskLevel: 'write',
		description: 'Create a new brand board.',
	},
	'brandBoards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Brand Board.',
	},
	'brandBoards.getById': {
		riskLevel: 'read',
		description: 'Get Brand Board (GET /brand-boards/{locationId}/{id}).',
	},
	'brandBoards.getByLocationId': {
		riskLevel: 'read',
		description: 'Get Brand Boards (GET /brand-boards/{locationId}).',
	},
	'brandBoards.update': {
		riskLevel: 'write',
		description: 'Update a Brand Board.',
	},
	'businesses.create': {
		riskLevel: 'write',
		description: 'Create Business (POST /businesses/).',
	},
	'businesses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Business (DELETE /businesses/{businessId}).',
	},
	'businesses.get': {
		riskLevel: 'read',
		description: 'Get Business (GET /businesses/{businessId}).',
	},
	'businesses.list': {
		riskLevel: 'read',
		description: 'Get Businesses by Location.',
	},
	'businesses.update': {
		riskLevel: 'write',
		description: 'Update Business (PUT /businesses/{businessId}).',
	},
	'calendars.appointmentsNotes.create': {
		riskLevel: 'write',
		description:
			'Create Note (POST /calendars/appointments/{appointmentId}/notes).',
	},
	'calendars.appointmentsNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Note (DELETE /calendars/appointments/{appointmentId}/notes/{noteId}).',
	},
	'calendars.appointmentsNotes.get': {
		riskLevel: 'read',
		description:
			'Get Notes (GET /calendars/appointments/{appointmentId}/notes).',
	},
	'calendars.appointmentsNotes.update': {
		riskLevel: 'write',
		description:
			'Update Note (PUT /calendars/appointments/{appointmentId}/notes/{noteId}).',
	},
	'calendars.blockedSlots.get': {
		riskLevel: 'read',
		description: 'Get Blocked Slots (GET /calendars/blocked-slots).',
	},
	'calendars.create': {
		riskLevel: 'write',
		description: 'Create Calendar (POST /calendars/).',
	},
	'calendars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Calendar (DELETE /calendars/{calendarId}).',
	},
	'calendars.events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Event (DELETE /calendars/events/{eventId}).',
	},
	'calendars.events.get': {
		riskLevel: 'read',
		description: 'Get Calendar Events.',
	},
	'calendars.eventsAppointments.create': {
		riskLevel: 'destructive',
		description: 'Create appointment (POST /calendars/events/appointments).',
	},
	'calendars.eventsAppointments.get': {
		riskLevel: 'read',
		description:
			'Get Appointment (GET /calendars/events/appointments/{eventId}).',
	},
	'calendars.eventsAppointments.update': {
		riskLevel: 'destructive',
		description:
			'Update Appointment (PUT /calendars/events/appointments/{eventId}).',
	},
	'calendars.eventsBlockSlots.create': {
		riskLevel: 'write',
		description: 'Create Block Slot (POST /calendars/events/block-slots).',
	},
	'calendars.eventsBlockSlots.update': {
		riskLevel: 'write',
		description:
			'Update Block Slot (PUT /calendars/events/block-slots/{eventId}).',
	},
	'calendars.freeSlots.get': {
		riskLevel: 'read',
		description: 'Get Free Slots (GET /calendars/{calendarId}/free-slots).',
	},
	'calendars.get': {
		riskLevel: 'read',
		description: 'Get Calendar (GET /calendars/{calendarId}).',
	},
	'calendars.groups.create': {
		riskLevel: 'write',
		description: 'Create Calendar Group.',
	},
	'calendars.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Group (DELETE /calendars/groups/{groupId}).',
	},
	'calendars.groups.get': {
		riskLevel: 'read',
		description: 'Get Groups (GET /calendars/groups).',
	},
	'calendars.groups.update': {
		riskLevel: 'write',
		description: 'Update Group (PUT /calendars/groups/{groupId}).',
	},
	'calendars.groupsStatus.update': {
		riskLevel: 'write',
		description: 'Disable Group (PUT /calendars/groups/{groupId}/status).',
	},
	'calendars.groupsValidateSlug.create': {
		riskLevel: 'write',
		description: 'Validate group slug.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description: 'Get Calendars (GET /calendars/).',
	},
	'calendars.notifications.create': {
		riskLevel: 'write',
		description: 'Create notification.',
	},
	'calendars.notifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Notification.',
	},
	'calendars.notifications.getByCalendarId': {
		riskLevel: 'read',
		description:
			'Get notifications (GET /calendars/{calendarId}/notifications).',
	},
	'calendars.notifications.getByNotificationId': {
		riskLevel: 'read',
		description:
			'Get notification (GET /calendars/{calendarId}/notifications/{notificationId}).',
	},
	'calendars.notifications.update': {
		riskLevel: 'write',
		description: 'Update notification.',
	},
	'calendars.resources.create': {
		riskLevel: 'write',
		description: 'Create Calendar Resource.',
	},
	'calendars.resources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Calendar Resource.',
	},
	'calendars.resources.getById': {
		riskLevel: 'read',
		description: 'Get Calendar Resource.',
	},
	'calendars.resources.getByResourceType': {
		riskLevel: 'read',
		description: 'List Calendar Resources.',
	},
	'calendars.resources.update': {
		riskLevel: 'write',
		description: 'Update Calendar Resource.',
	},
	'calendars.schedules.create': {
		riskLevel: 'write',
		description: 'Create user availability schedule.',
	},
	'calendars.schedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete user availability schedule.',
	},
	'calendars.schedules.get': {
		riskLevel: 'read',
		description: 'Get user availability schedule.',
	},
	'calendars.schedules.search': {
		riskLevel: 'read',
		description: 'List user availability schedule.',
	},
	'calendars.schedules.update': {
		riskLevel: 'write',
		description: 'Update user availability schedule.',
	},
	'calendars.schedulesAssociations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove user availability schedule from a calendar.',
	},
	'calendars.schedulesAssociations.update': {
		riskLevel: 'write',
		description: 'Apply user availability schedule to a calendar.',
	},
	'calendars.update': {
		riskLevel: 'write',
		description: 'Update Calendar (PUT /calendars/{calendarId}).',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'Get Campaigns (GET /campaigns/).',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get Company (GET /companies/{companyId}).',
	},
	'contacts.appointments.list': {
		riskLevel: 'read',
		description: 'Get Appointments for Contact.',
	},
	'contacts.bulkBusiness.create': {
		riskLevel: 'write',
		description: 'Add/Remove Contacts From Business.',
	},
	'contacts.bulkTagsUpdate.create': {
		riskLevel: 'write',
		description: 'Update Contacts Tags.',
	},
	'contacts.campaigns.create': {
		riskLevel: 'destructive',
		description: 'Add Contact to Campaign.',
	},
	'contacts.campaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Contact From Campaign.',
	},
	'contacts.campaigns.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Contact From Every Campaign.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create Contact (POST /contacts/).',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Contact (DELETE /contacts/{contactId}).',
	},
	'contacts.findDuplicate': {
		riskLevel: 'read',
		description: 'Get Duplicate Contact.',
	},
	'contacts.followers.create': {
		riskLevel: 'write',
		description: 'Add Followers (POST /contacts/{contactId}/followers).',
	},
	'contacts.followers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Followers (DELETE /contacts/{contactId}/followers).',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get Contact (GET /contacts/{contactId}).',
	},
	'contacts.listByBusiness': {
		riskLevel: 'read',
		description: 'Get Contacts By BusinessId.',
	},
	'contacts.notes.create': {
		riskLevel: 'write',
		description: 'Create Note (POST /contacts/{contactId}/notes).',
	},
	'contacts.notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Note (DELETE /contacts/{contactId}/notes/{id}).',
	},
	'contacts.notes.get': {
		riskLevel: 'read',
		description: 'Get Note (GET /contacts/{contactId}/notes/{id}).',
	},
	'contacts.notes.list': {
		riskLevel: 'read',
		description: 'Get All Notes (GET /contacts/{contactId}/notes).',
	},
	'contacts.notes.update': {
		riskLevel: 'write',
		description: 'Update Note (PUT /contacts/{contactId}/notes/{id}).',
	},
	'contacts.search': {
		riskLevel: 'read',
		description: 'Search Contacts (POST /contacts/search).',
	},
	'contacts.tags.create': {
		riskLevel: 'write',
		description: 'Add Tags (POST /contacts/{contactId}/tags).',
	},
	'contacts.tags.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Tags (DELETE /contacts/{contactId}/tags).',
	},
	'contacts.tasks.create': {
		riskLevel: 'write',
		description: 'Create Task (POST /contacts/{contactId}/tasks).',
	},
	'contacts.tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Task (DELETE /contacts/{contactId}/tasks/{taskId}).',
	},
	'contacts.tasks.get': {
		riskLevel: 'read',
		description: 'Get Task (GET /contacts/{contactId}/tasks/{taskId}).',
	},
	'contacts.tasks.list': {
		riskLevel: 'read',
		description: 'Get all Tasks (GET /contacts/{contactId}/tasks).',
	},
	'contacts.tasks.update': {
		riskLevel: 'write',
		description: 'Update Task (PUT /contacts/{contactId}/tasks/{taskId}).',
	},
	'contacts.tasksCompleted.update': {
		riskLevel: 'write',
		description: 'Update Task Completed.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update Contact (PUT /contacts/{contactId}).',
	},
	'contacts.upsert': {
		riskLevel: 'write',
		description: 'Upsert Contact (POST /contacts/upsert).',
	},
	'contacts.workflow.create': {
		riskLevel: 'destructive',
		description: 'Add Contact to Workflow.',
	},
	'contacts.workflow.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Contact from Workflow.',
	},
	'conversationAi.agents.create': {
		riskLevel: 'write',
		description: 'Create an Agent (POST /conversation-ai/agents).',
	},
	'conversationAi.agents.get': {
		riskLevel: 'read',
		description: 'Get Agent (GET /conversation-ai/agents/{agentId}).',
	},
	'conversationAi.agents.search': {
		riskLevel: 'read',
		description: 'Search Agents (GET /conversation-ai/agents/search).',
	},
	'conversationAi.agents.update': {
		riskLevel: 'write',
		description: 'Update Agent (PUT /conversation-ai/agents/{agentId}).',
	},
	'conversationAi.agentsActions.create': {
		riskLevel: 'write',
		description: 'Attach Action to Agent.',
	},
	'conversationAi.agentsActions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Action from Agent.',
	},
	'conversationAi.agentsActions.get': {
		riskLevel: 'read',
		description:
			'Get Action by ID (GET /conversation-ai/agents/{agentId}/actions/{actionId}).',
	},
	'conversationAi.agentsActions.update': {
		riskLevel: 'write',
		description:
			'Update Action (PUT /conversation-ai/agents/{agentId}/actions/{actionId}).',
	},
	'conversationAi.agentsActionsList.list': {
		riskLevel: 'read',
		description: 'List Actions for an Agent.',
	},
	'conversationAi.agentsFollowupSettings.update': {
		riskLevel: 'write',
		description: 'Update Followup Settings.',
	},
	'conversationAi.generations.get': {
		riskLevel: 'read',
		description: 'Get the generation details.',
	},
	'conversations.create': {
		riskLevel: 'write',
		description: 'Create Conversation.',
	},
	'conversations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Conversation.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get Conversation (GET /conversations/{conversationId}).',
	},
	'conversations.locationsMessagesTranscription.get': {
		riskLevel: 'read',
		description: 'Get transcription by Message ID.',
	},
	'conversations.locationsMessagesTranscriptionDownload.get': {
		riskLevel: 'read',
		description: 'Download transcription by Message ID.',
	},
	'conversations.messages.create': {
		riskLevel: 'destructive',
		description: 'Send a new message (POST /conversations/messages).',
	},
	'conversations.messages.getByConversationId': {
		riskLevel: 'read',
		description: 'Get messages by conversation id.',
	},
	'conversations.messages.getById': {
		riskLevel: 'read',
		description: 'Get message by message id.',
	},
	'conversations.messagesAttachments.update': {
		riskLevel: 'write',
		description: 'Add message attachments.',
	},
	'conversations.messagesEmail.get': {
		riskLevel: 'read',
		description: 'Get email by Id (GET /conversations/messages/email/{id}).',
	},
	'conversations.messagesEmailSchedule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a scheduled email message.',
	},
	'conversations.messagesExport.get': {
		riskLevel: 'read',
		description: 'Export messages by location ID.',
	},
	'conversations.messagesInbound.create': {
		riskLevel: 'write',
		description: 'Add an inbound message.',
	},
	'conversations.messagesLocationsRecording.get': {
		riskLevel: 'read',
		description: 'Get Recording by Message ID.',
	},
	'conversations.messagesOutbound.create': {
		riskLevel: 'write',
		description: 'Add an external outbound call.',
	},
	'conversations.messagesReviewReply.create': {
		riskLevel: 'destructive',
		description: 'Send a review reply to Google My Business.',
	},
	'conversations.messagesSchedule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a scheduled message.',
	},
	'conversations.messagesStatus.update': {
		riskLevel: 'write',
		description: 'Update message status.',
	},
	'conversations.messagesUpload.create': {
		riskLevel: 'write',
		description: 'Upload file attachments.',
	},
	'conversations.messagesUploadComplete.create': {
		riskLevel: 'write',
		description: 'Complete file upload.',
	},
	'conversations.messagesUploadInitiate.create': {
		riskLevel: 'write',
		description: 'Initiate file upload to GCS.',
	},
	'conversations.preferencesCustomSubtypes.create': {
		riskLevel: 'write',
		description: 'Create Custom Subtype.',
	},
	'conversations.preferencesCustomSubtypes.update': {
		riskLevel: 'write',
		description: 'Update Custom Subtype.',
	},
	'conversations.preferencesUnsubscriptionsUserChange.create': {
		riskLevel: 'write',
		description: 'User Subscription Change.',
	},
	'conversations.providersLiveChatTyping.create': {
		riskLevel: 'destructive',
		description: 'Agent/Ai-Bot is typing a message indicator for live chat.',
	},
	'conversations.search': {
		riskLevel: 'read',
		description: 'Search Conversations.',
	},
	'conversations.update': {
		riskLevel: 'write',
		description: 'Update Conversation.',
	},
	'courses.coursesExporterPublicImport.create': {
		riskLevel: 'write',
		description:
			'Import Courses (POST /courses/courses-exporter/public/import).',
	},
	'customFields.create': {
		riskLevel: 'write',
		description: 'Create Custom Field.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Field By Id.',
	},
	'customFields.folder.create': {
		riskLevel: 'write',
		description: 'Create Custom Field Folder.',
	},
	'customFields.folder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Field Folder.',
	},
	'customFields.folder.update': {
		riskLevel: 'write',
		description: 'Update Custom Field Folder Name.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Get Custom Field / Folder By Id.',
	},
	'customFields.objectKey.get': {
		riskLevel: 'read',
		description: 'Get Custom Fields By Object Key.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description: 'Update Custom Field By Id.',
	},
	'customMenus.create': {
		riskLevel: 'write',
		description: 'Create Custom Menu Link.',
	},
	'customMenus.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Menu Link.',
	},
	'customMenus.get': {
		riskLevel: 'read',
		description: 'Get Custom Menu Link.',
	},
	'customMenus.list': {
		riskLevel: 'read',
		description: 'Get Custom Menu Links.',
	},
	'customMenus.update': {
		riskLevel: 'write',
		description: 'Update Custom Menu Link.',
	},
	'emails.builder.create': {
		riskLevel: 'write',
		description: 'Create a new template.',
	},
	'emails.builder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a template (DELETE /emails/builder/{locationId}/{templateId}).',
	},
	'emails.builder.get': {
		riskLevel: 'read',
		description: 'Fetch email templates.',
	},
	'emails.builderData.create': {
		riskLevel: 'write',
		description: 'Update a template (POST /emails/builder/data).',
	},
	'emails.schedule.get': {
		riskLevel: 'read',
		description: 'Get Campaigns (GET /emails/schedule).',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'Get Forms (GET /forms/).',
	},
	'forms.submissions.list': {
		riskLevel: 'read',
		description: 'Get Forms Submissions.',
	},
	'forms.uploadCustomFiles.create': {
		riskLevel: 'write',
		description: 'Upload files to custom fields.',
	},
	'funnels.funnelList.list': {
		riskLevel: 'read',
		description: 'Fetch List of Funnels.',
	},
	'funnels.lookupRedirect.create': {
		riskLevel: 'write',
		description: 'Create Redirect (POST /funnels/lookup/redirect).',
	},
	'funnels.lookupRedirect.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Redirect By Id.',
	},
	'funnels.lookupRedirect.update': {
		riskLevel: 'write',
		description: 'Update Redirect By Id.',
	},
	'funnels.lookupRedirectList.list': {
		riskLevel: 'read',
		description: 'Fetch List of Redirects.',
	},
	'funnels.page.list': {
		riskLevel: 'read',
		description: 'Fetch list of funnel pages.',
	},
	'funnels.pageCount.get': {
		riskLevel: 'read',
		description: 'Fetch count of funnel pages.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description: 'Create Invoice (POST /invoices/).',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete invoice (DELETE /invoices/{invoiceId}).',
	},
	'invoices.estimate.create': {
		riskLevel: 'destructive',
		description: 'Create New Estimate.',
	},
	'invoices.estimate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Estimate (DELETE /invoices/estimate/{estimateId}).',
	},
	'invoices.estimate.send': {
		riskLevel: 'destructive',
		description: 'Send Estimate (POST /invoices/estimate/{estimateId}/send).',
	},
	'invoices.estimate.update': {
		riskLevel: 'destructive',
		description: 'Update Estimate (PUT /invoices/estimate/{estimateId}).',
	},
	'invoices.estimateInvoice.create': {
		riskLevel: 'write',
		description: 'Create Invoice from Estimate.',
	},
	'invoices.estimateList.list': {
		riskLevel: 'read',
		description: 'List Estimates (GET /invoices/estimate/list).',
	},
	'invoices.estimateNumberGenerate.get': {
		riskLevel: 'read',
		description: 'Generate Estimate Number.',
	},
	'invoices.estimateStatsLastVisitedAt.update': {
		riskLevel: 'write',
		description: 'Update estimate last visited at.',
	},
	'invoices.estimateTemplate.create': {
		riskLevel: 'destructive',
		description: 'Create Estimate Template.',
	},
	'invoices.estimateTemplate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Estimate Template.',
	},
	'invoices.estimateTemplate.list': {
		riskLevel: 'read',
		description: 'List Estimate Templates.',
	},
	'invoices.estimateTemplate.update': {
		riskLevel: 'destructive',
		description: 'Update Estimate Template.',
	},
	'invoices.estimateTemplatePreview.get': {
		riskLevel: 'read',
		description: 'Preview Estimate Template.',
	},
	'invoices.generateInvoiceNumber.get': {
		riskLevel: 'read',
		description: 'Generate Invoice Number.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Get invoice (GET /invoices/{invoiceId}).',
	},
	'invoices.lateFeesConfiguration.update': {
		riskLevel: 'write',
		description: 'Update invoice late fees configuration.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List invoices (GET /invoices/).',
	},
	'invoices.recordPayment.create': {
		riskLevel: 'write',
		description: 'Record a manual payment for an invoice.',
	},
	'invoices.schedule.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an scheduled invoice.',
	},
	'invoices.schedule.create': {
		riskLevel: 'destructive',
		description: 'Create Invoice Schedule.',
	},
	'invoices.schedule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete schedule (DELETE /invoices/schedule/{scheduleId}).',
	},
	'invoices.schedule.get': {
		riskLevel: 'read',
		description: 'Get an schedule (GET /invoices/schedule/{scheduleId}).',
	},
	'invoices.schedule.list': {
		riskLevel: 'read',
		description: 'List schedules (GET /invoices/schedule).',
	},
	'invoices.schedule.update': {
		riskLevel: 'destructive',
		description: 'Update schedule (PUT /invoices/schedule/{scheduleId}).',
	},
	'invoices.scheduleAutoPayment.create': {
		riskLevel: 'destructive',
		description: 'Manage Auto payment for an schedule invoice.',
	},
	'invoices.scheduleSchedule.create': {
		riskLevel: 'destructive',
		description: 'Schedule an schedule invoice.',
	},
	'invoices.scheduleUpdateAndSchedule.create': {
		riskLevel: 'destructive',
		description: 'Update scheduled recurring invoice.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description: 'Send invoice (POST /invoices/{invoiceId}/send).',
	},
	'invoices.settings.get': {
		riskLevel: 'read',
		description: 'Get Invoice Settings.',
	},
	'invoices.statsLastVisitedAt.update': {
		riskLevel: 'write',
		description: 'Update invoice last visited at.',
	},
	'invoices.template.create': {
		riskLevel: 'destructive',
		description: 'Create template (POST /invoices/template).',
	},
	'invoices.template.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete template (DELETE /invoices/template/{templateId}).',
	},
	'invoices.template.get': {
		riskLevel: 'read',
		description: 'Get an template (GET /invoices/template/{templateId}).',
	},
	'invoices.template.list': {
		riskLevel: 'read',
		description: 'List templates (GET /invoices/template).',
	},
	'invoices.template.update': {
		riskLevel: 'destructive',
		description: 'Update template (PUT /invoices/template/{templateId}).',
	},
	'invoices.templateLateFeesConfiguration.update': {
		riskLevel: 'write',
		description: 'Update template late fees configuration.',
	},
	'invoices.templatePaymentMethodsConfiguration.update': {
		riskLevel: 'write',
		description: 'Update template late fees configuration.',
	},
	'invoices.text2pay.create': {
		riskLevel: 'destructive',
		description: 'Create & Send (POST /invoices/text2pay).',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description: 'Update invoice (PUT /invoices/{invoiceId}).',
	},
	'invoices.void': {
		riskLevel: 'write',
		description: 'Void invoice (POST /invoices/{invoiceId}/void).',
	},
	'knowledgeBase.knowledgeBases.create': {
		riskLevel: 'write',
		description:
			'Create a new knowledge base (max 15 knowledge bases per location).',
	},
	'knowledgeBase.knowledgeBases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a knowledge base.',
	},
	'knowledgeBase.knowledgeBases.get': {
		riskLevel: 'read',
		description: 'Get knowledge base by ID.',
	},
	'knowledgeBase.knowledgeBases.list': {
		riskLevel: 'read',
		description:
			'Get all knowledge bases for a location by location Id (paginated).',
	},
	'knowledgeBase.knowledgeBases.update': {
		riskLevel: 'write',
		description: 'Update a knowledge base.',
	},
	'knowledgeBase.knowledgeBasesCrawler.create': {
		riskLevel: 'write',
		description: 'Start crawling and discover pages for training.',
	},
	'knowledgeBase.knowledgeBasesCrawler.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete trained pages.',
	},
	'knowledgeBase.knowledgeBasesCrawler.list': {
		riskLevel: 'read',
		description: 'Get all trained page links by knowledge base.',
	},
	'knowledgeBase.knowledgeBasesCrawlerStatus.get': {
		riskLevel: 'read',
		description: 'Get crawling status for the latest operation.',
	},
	'knowledgeBase.knowledgeBasesCrawlerTrain.create': {
		riskLevel: 'write',
		description:
			'Train discovered website pages and ingest into the knowledge base.',
	},
	'knowledgeBase.knowledgeBasesFaqs.create': {
		riskLevel: 'write',
		description: 'Create a new FAQ inside knowledge base.',
	},
	'knowledgeBase.knowledgeBasesFaqs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing knowledge base FAQ.',
	},
	'knowledgeBase.knowledgeBasesFaqs.list': {
		riskLevel: 'read',
		description: 'Get all FAQs by knowledge base with pagination support.',
	},
	'knowledgeBase.knowledgeBasesFaqs.update': {
		riskLevel: 'write',
		description: 'Update an existing knowledge base FAQ.',
	},
	'links.create': {
		riskLevel: 'write',
		description: 'Create Link (POST /links/).',
	},
	'links.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Link (DELETE /links/{linkId}).',
	},
	'links.id.get': {
		riskLevel: 'read',
		description: 'Get Link by ID (GET /links/id/{linkId}).',
	},
	'links.list': {
		riskLevel: 'read',
		description: 'Get Links (GET /links/).',
	},
	'links.search': {
		riskLevel: 'read',
		description: 'Search Trigger Links.',
	},
	'links.update': {
		riskLevel: 'write',
		description: 'Update Link (PUT /links/{linkId}).',
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Create Sub-Account (Formerly Location).',
	},
	'locations.customFields.create': {
		riskLevel: 'write',
		description: 'Create Custom Field.',
	},
	'locations.customFields.getById': {
		riskLevel: 'read',
		description:
			'Get Custom Field (GET /locations/{locationId}/customFields/{id}).',
	},
	'locations.customFields.getByLocationId': {
		riskLevel: 'read',
		description:
			'Get Custom Fields (GET /locations/{locationId}/customFields).',
	},
	'locations.customFields.update': {
		riskLevel: 'write',
		description: 'Update Custom Field.',
	},
	'locations.customFieldsUpload.create': {
		riskLevel: 'write',
		description: 'Uploads File to customFields.',
	},
	'locations.customValues.create': {
		riskLevel: 'write',
		description: 'Create Custom Value.',
	},
	'locations.customValues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Value.',
	},
	'locations.customValues.getById': {
		riskLevel: 'read',
		description:
			'Get Custom Value (GET /locations/{locationId}/customValues/{id}).',
	},
	'locations.customValues.getByLocationId': {
		riskLevel: 'read',
		description:
			'Get Custom Values (GET /locations/{locationId}/customValues).',
	},
	'locations.customValues.update': {
		riskLevel: 'write',
		description: 'Update Custom Value.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Get Sub-Account (Formerly Location).',
	},
	'locations.recurringTasks.create': {
		riskLevel: 'write',
		description: 'Create Recurring Task.',
	},
	'locations.recurringTasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Recurring Task.',
	},
	'locations.recurringTasks.get': {
		riskLevel: 'read',
		description: 'Get Recurring Task By Id.',
	},
	'locations.recurringTasks.update': {
		riskLevel: 'write',
		description: 'Update Recurring Task.',
	},
	'locations.search': {
		riskLevel: 'read',
		description: 'Search (GET /locations/search).',
	},
	'locations.tags.create': {
		riskLevel: 'write',
		description: 'Create Tag (POST /locations/{locationId}/tags).',
	},
	'locations.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tag (DELETE /locations/{locationId}/tags/{tagId}).',
	},
	'locations.tags.getByLocationId': {
		riskLevel: 'read',
		description: 'Get Tags (GET /locations/{locationId}/tags).',
	},
	'locations.tags.getByTagId': {
		riskLevel: 'read',
		description: 'Get tag by id (GET /locations/{locationId}/tags/{tagId}).',
	},
	'locations.tags.update': {
		riskLevel: 'write',
		description: 'Update tag (PUT /locations/{locationId}/tags/{tagId}).',
	},
	'locations.tasks.search': {
		riskLevel: 'write',
		description:
			'Task Search Filter (POST /locations/{locationId}/tasks/search).',
	},
	'locations.templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'DELETE an email/sms template.',
	},
	'locations.templates.list': {
		riskLevel: 'read',
		description: 'GET all or email/sms templates.',
	},
	'locations.timezones.get': {
		riskLevel: 'read',
		description: 'Fetch Timezones (GET /locations/{locationId}/timezones).',
	},
	'locations.update': {
		riskLevel: 'write',
		description: 'Put Sub-Account (Formerly Location).',
	},
	'media.create': {
		riskLevel: 'write',
		description: 'Update File/Folder (POST /medias/{id}).',
	},
	'media.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete File or Folder.',
	},
	'media.deleteFiles.update': {
		riskLevel: 'write',
		description: 'Bulk Delete / Trash Files/Folders.',
	},
	'media.files.list': {
		riskLevel: 'read',
		description: 'Get List of Files/Folders.',
	},
	'media.folder.create': {
		riskLevel: 'write',
		description: 'Create Folder (POST /medias/folder).',
	},
	'media.updateFiles.update': {
		riskLevel: 'write',
		description: 'Bulk Update Files/Folders.',
	},
	'media.uploadFile.create': {
		riskLevel: 'write',
		description: 'Upload File into Media Storage.',
	},
	'objects.create': {
		riskLevel: 'write',
		description: 'Create Custom Object.',
	},
	'objects.get': {
		riskLevel: 'read',
		description: 'Get Object Schema by key / id.',
	},
	'objects.list': {
		riskLevel: 'read',
		description: 'Get all objects for a location.',
	},
	'objects.records.create': {
		riskLevel: 'write',
		description: 'Create Record (POST /objects/{schemaKey}/records).',
	},
	'objects.records.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Record (DELETE /objects/{schemaKey}/records/{id}).',
	},
	'objects.records.get': {
		riskLevel: 'read',
		description: 'Get Record By Id (GET /objects/{schemaKey}/records/{id}).',
	},
	'objects.records.search': {
		riskLevel: 'read',
		description: 'Search Object Records.',
	},
	'objects.records.update': {
		riskLevel: 'write',
		description: 'Update Record (PUT /objects/{schemaKey}/records/{id}).',
	},
	'objects.update': {
		riskLevel: 'write',
		description: 'Update Object Schema By Key / Id.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Create Opportunity (POST /opportunities/).',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Opportunity (DELETE /opportunities/{id}).',
	},
	'opportunities.followers.create': {
		riskLevel: 'write',
		description: 'Add Followers (POST /opportunities/{id}/followers).',
	},
	'opportunities.followers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Followers (DELETE /opportunities/{id}/followers).',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Get Opportunity (GET /opportunities/{id}).',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description: 'Search Opportunity (GET /opportunities/search).',
	},
	'opportunities.lostReason.get': {
		riskLevel: 'read',
		description: 'Get lost reason (GET /opportunities/lost-reason).',
	},
	'opportunities.pipelines.list': {
		riskLevel: 'read',
		description: 'Get Pipelines (GET /opportunities/pipelines).',
	},
	'opportunities.search': {
		riskLevel: 'read',
		description: 'Search Opportunities.',
	},
	'opportunities.status.update': {
		riskLevel: 'write',
		description: 'Update Opportunity Status.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description: 'Update Opportunity (PUT /opportunities/{id}).',
	},
	'opportunities.upsert': {
		riskLevel: 'write',
		description: 'Upsert Opportunity (POST /opportunities/upsert).',
	},
	'payments.coupon.create': {
		riskLevel: 'write',
		description: 'Create Coupon (POST /payments/coupon).',
	},
	'payments.coupon.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Coupon (DELETE /payments/coupon).',
	},
	'payments.coupon.get': {
		riskLevel: 'read',
		description: 'Fetch Coupon (GET /payments/coupon).',
	},
	'payments.coupon.update': {
		riskLevel: 'write',
		description: 'Update Coupon (PUT /payments/coupon).',
	},
	'payments.couponList.list': {
		riskLevel: 'read',
		description: 'List Coupons (GET /payments/coupon/list).',
	},
	'payments.orders.get': {
		riskLevel: 'read',
		description: 'Get Order by ID (GET /payments/orders/{orderId}).',
	},
	'payments.orders.list': {
		riskLevel: 'read',
		description: 'List Orders (GET /payments/orders).',
	},
	'payments.ordersFulfillments.create': {
		riskLevel: 'destructive',
		description: 'Create order fulfillment.',
	},
	'payments.ordersFulfillments.list': {
		riskLevel: 'read',
		description:
			'List fulfillment (GET /payments/orders/{orderId}/fulfillments).',
	},
	'payments.ordersNotes.list': {
		riskLevel: 'read',
		description: 'List Order Notes (GET /payments/orders/{orderId}/notes).',
	},
	'payments.ordersRecordPayment.create': {
		riskLevel: 'write',
		description: 'Record Order Payment.',
	},
	'payments.subscriptions.get': {
		riskLevel: 'read',
		description: 'Get Subscription by ID.',
	},
	'payments.subscriptions.list': {
		riskLevel: 'read',
		description: 'List Subscriptions (GET /payments/subscriptions).',
	},
	'payments.transactions.get': {
		riskLevel: 'read',
		description: 'Get Transaction by ID.',
	},
	'payments.transactions.list': {
		riskLevel: 'read',
		description: 'List Transactions (GET /payments/transactions).',
	},
	'phone.numberPools.list': {
		riskLevel: 'read',
		description: 'List number pools (GET /phone-system/number-pools).',
	},
	'phone.numbersLocation.get': {
		riskLevel: 'read',
		description: 'List active numbers.',
	},
	'phone.numbersLocationPurchase.create': {
		riskLevel: 'destructive',
		description: 'Purchase a phone number.',
	},
	'products.bulkUpdate.create': {
		riskLevel: 'write',
		description: 'Bulk Update Products.',
	},
	'products.bulkUpdateEdit.create': {
		riskLevel: 'write',
		description: 'Bulk Edit Products and Prices.',
	},
	'products.collections.create': {
		riskLevel: 'write',
		description: 'Create Product Collection.',
	},
	'products.collections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Product Collection.',
	},
	'products.collections.get': {
		riskLevel: 'read',
		description: 'Fetch Product Collections.',
	},
	'products.collections.getByCollectionId': {
		riskLevel: 'read',
		description: 'Get Details about individual product collection.',
	},
	'products.collections.update': {
		riskLevel: 'write',
		description: 'Update Product Collection.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create Product (POST /products/).',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Product by ID.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get Product by ID (GET /products/{productId}).',
	},
	'products.inventory.create': {
		riskLevel: 'write',
		description: 'Update Inventory (POST /products/inventory).',
	},
	'products.inventory.list': {
		riskLevel: 'read',
		description: 'List Inventory (GET /products/inventory).',
	},
	'products.price.create': {
		riskLevel: 'write',
		description: 'Create Price for a Product.',
	},
	'products.price.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Price by ID for a Product.',
	},
	'products.price.get': {
		riskLevel: 'read',
		description: 'Get Price by ID for a Product.',
	},
	'products.price.list': {
		riskLevel: 'read',
		description: 'List Prices for a Product.',
	},
	'products.price.update': {
		riskLevel: 'write',
		description: 'Update Price by ID for a Product.',
	},
	'products.reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Product Review.',
	},
	'products.reviews.get': {
		riskLevel: 'read',
		description: 'Fetch Product Reviews.',
	},
	'products.reviews.update': {
		riskLevel: 'write',
		description: 'Update Product Reviews.',
	},
	'products.reviewsBulkUpdate.create': {
		riskLevel: 'write',
		description: 'Update Product Reviews.',
	},
	'products.reviewsCount.get': {
		riskLevel: 'read',
		description: 'Fetch Review Count as per status.',
	},
	'products.store.create': {
		riskLevel: 'write',
		description: 'Action to include/exclude the product in store.',
	},
	'products.storePriority.create': {
		riskLevel: 'write',
		description: 'Update product display priorities in store.',
	},
	'products.storeStats.get': {
		riskLevel: 'read',
		description: 'Fetch Product Store Stats.',
	},
	'products.update': {
		riskLevel: 'write',
		description: 'Update Product by ID.',
	},
	'proposals.document.list': {
		riskLevel: 'read',
		description: 'List documents (GET /proposals/document).',
	},
	'proposals.document.send': {
		riskLevel: 'destructive',
		description: 'Send document (POST /proposals/document/send).',
	},
	'proposals.templates.list': {
		riskLevel: 'read',
		description: 'List templates (GET /proposals/templates).',
	},
	'proposals.templates.send': {
		riskLevel: 'destructive',
		description: 'Send template (POST /proposals/templates/send).',
	},
	'snapshots.list': {
		riskLevel: 'read',
		description: 'Get Snapshots (GET /snapshots/).',
	},
	'snapshots.shareLink.create': {
		riskLevel: 'write',
		description: 'Create Snapshot Share Link.',
	},
	'snapshots.snapshotStatus.get': {
		riskLevel: 'read',
		description: 'Get Snapshot Push between Dates.',
	},
	'snapshots.snapshotStatusLocation.get': {
		riskLevel: 'read',
		description: 'Get Last Snapshot Push.',
	},
	'socialPlanner.accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Account (DELETE /social-media-posting/{locationId}/accounts/{id}).',
	},
	'socialPlanner.accounts.get': {
		riskLevel: 'read',
		description:
			'Get Accounts (GET /social-media-posting/{locationId}/accounts).',
	},
	'socialPlanner.categories.getById': {
		riskLevel: 'read',
		description:
			'Get category by ID (GET /social-media-posting/{locationId}/categories/{id}).',
	},
	'socialPlanner.categories.getByLocationId': {
		riskLevel: 'read',
		description: 'Get categories by location ID.',
	},
	'socialPlanner.csv.create': {
		riskLevel: 'write',
		description: 'Upload CSV (POST /social-media-posting/{locationId}/csv).',
	},
	'socialPlanner.csv.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete CSV (DELETE /social-media-posting/{locationId}/csv/{id}).',
	},
	'socialPlanner.csv.getById': {
		riskLevel: 'read',
		description:
			'Get CSV Post (GET /social-media-posting/{locationId}/csv/{id}).',
	},
	'socialPlanner.csv.getByLocationId': {
		riskLevel: 'read',
		description:
			'Get Upload Status (GET /social-media-posting/{locationId}/csv).',
	},
	'socialPlanner.csv.update': {
		riskLevel: 'write',
		description:
			'Start CSV Finalize (PATCH /social-media-posting/{locationId}/csv/{id}).',
	},
	'socialPlanner.csvPost.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete CSV Post (DELETE /social-media-posting/{locationId}/csv/{csvId}/post/{postId}).',
	},
	'socialPlanner.oauthFacebookAccounts.create': {
		riskLevel: 'write',
		description: 'Attach facebook pages.',
	},
	'socialPlanner.oauthGoogleLocations.create': {
		riskLevel: 'write',
		description: 'Set google business locations.',
	},
	'socialPlanner.oauthInstagramAccounts.create': {
		riskLevel: 'write',
		description: 'Attach Instagram Professional Accounts.',
	},
	'socialPlanner.oauthLinkedinAccounts.create': {
		riskLevel: 'write',
		description: 'Attach linkedin pages and profile.',
	},
	'socialPlanner.oauthTiktokAccounts.create': {
		riskLevel: 'write',
		description: 'Attach Tiktok profile.',
	},
	'socialPlanner.posts.create': {
		riskLevel: 'destructive',
		description: 'Create post (POST /social-media-posting/{locationId}/posts).',
	},
	'socialPlanner.posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Post (DELETE /social-media-posting/{locationId}/posts/{id}).',
	},
	'socialPlanner.posts.get': {
		riskLevel: 'read',
		description:
			'Get post (GET /social-media-posting/{locationId}/posts/{id}).',
	},
	'socialPlanner.posts.update': {
		riskLevel: 'destructive',
		description:
			'Edit post (PUT /social-media-posting/{locationId}/posts/{id}).',
	},
	'socialPlanner.postsBulkDelete.create': {
		riskLevel: 'write',
		description: 'Bulk Delete Social Planner Posts.',
	},
	'socialPlanner.postsList.create': {
		riskLevel: 'read',
		description:
			'Get posts (POST /social-media-posting/{locationId}/posts/list).',
	},
	'socialPlanner.setAccounts.create': {
		riskLevel: 'write',
		description:
			'Set Accounts (POST /social-media-posting/{locationId}/set-accounts).',
	},
	'socialPlanner.statistics.create': {
		riskLevel: 'read',
		description: 'Get Social Media Statistics.',
	},
	'socialPlanner.tags.get': {
		riskLevel: 'read',
		description: 'Get tags by location ID.',
	},
	'socialPlanner.tagsDetails.create': {
		riskLevel: 'read',
		description:
			'Get tags by IDs (POST /social-media-posting/{locationId}/tags/details).',
	},
	'store.shippingCarrier.create': {
		riskLevel: 'write',
		description: 'Create Shipping Carrier.',
	},
	'store.shippingCarrier.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete shipping carrier.',
	},
	'store.shippingCarrier.get': {
		riskLevel: 'read',
		description: 'Get Shipping Carrier.',
	},
	'store.shippingCarrier.list': {
		riskLevel: 'read',
		description: 'List Shipping Carriers.',
	},
	'store.shippingCarrier.update': {
		riskLevel: 'write',
		description: 'Update Shipping Carrier.',
	},
	'store.shippingZone.create': {
		riskLevel: 'write',
		description: 'Create Shipping Zone.',
	},
	'store.shippingZone.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete shipping zone.',
	},
	'store.shippingZone.get': {
		riskLevel: 'read',
		description:
			'Get Shipping Zone (GET /store/shipping-zone/{shippingZoneId}).',
	},
	'store.shippingZone.list': {
		riskLevel: 'read',
		description: 'List Shipping Zones.',
	},
	'store.shippingZone.update': {
		riskLevel: 'write',
		description: 'Update Shipping Zone.',
	},
	'store.shippingZoneShippingRate.create': {
		riskLevel: 'write',
		description: 'Create Shipping Rate.',
	},
	'store.shippingZoneShippingRate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete shipping rate.',
	},
	'store.shippingZoneShippingRate.get': {
		riskLevel: 'read',
		description:
			'Get Shipping Rate (GET /store/shipping-zone/{shippingZoneId}/shipping-rate/{shippingRateId}).',
	},
	'store.shippingZoneShippingRate.list': {
		riskLevel: 'read',
		description: 'List Shipping Rates.',
	},
	'store.shippingZoneShippingRate.update': {
		riskLevel: 'write',
		description: 'Update Shipping Rate.',
	},
	'store.shippingZoneShippingRates.create': {
		riskLevel: 'read',
		description: 'Get available shipping rates.',
	},
	'store.storeSetting.create': {
		riskLevel: 'write',
		description: 'Create/Update Store Settings.',
	},
	'store.storeSetting.get': {
		riskLevel: 'read',
		description: 'Get Store Settings (GET /store/store-setting).',
	},
	'surveys.list': {
		riskLevel: 'read',
		description: 'Get Surveys (GET /surveys/).',
	},
	'surveys.submissions.list': {
		riskLevel: 'read',
		description: 'Get Surveys Submissions.',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create User (POST /users/).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User (DELETE /users/{userId}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get User (GET /users/{userId}).',
	},
	'users.search': {
		riskLevel: 'read',
		description: 'Search Users (GET /users/search).',
	},
	'users.searchFilterByEmail.create': {
		riskLevel: 'destructive',
		description: 'Filter Users by Email.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update User (PUT /users/{userId}).',
	},
	'voiceAi.actions.create': {
		riskLevel: 'write',
		description: 'Create Agent Action.',
	},
	'voiceAi.actions.get': {
		riskLevel: 'read',
		description: 'Get Agent Action (GET /voice-ai/actions/{actionId}).',
	},
	'voiceAi.actions.update': {
		riskLevel: 'write',
		description: 'Update Agent Action.',
	},
	'voiceAi.agents.create': {
		riskLevel: 'destructive',
		description: 'Create Agent (POST /voice-ai/agents).',
	},
	'voiceAi.agents.update': {
		riskLevel: 'destructive',
		description: 'Patch Agent (PATCH /voice-ai/agents/{agentId}).',
	},
	'voiceAi.dashboardCallLogs.get': {
		riskLevel: 'read',
		description: 'Get Call Log (GET /voice-ai/dashboard/call-logs/{callId}).',
	},
	'voiceAi.dashboardCallLogs.list': {
		riskLevel: 'read',
		description: 'List Call Logs (GET /voice-ai/dashboard/call-logs).',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'Get Workflow (GET /workflows/).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof highlevelEndpointsNested
>;
